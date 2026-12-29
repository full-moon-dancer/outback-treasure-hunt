/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var ub=Object.defineProperty;var hb=(n,e)=>{for(var t in e)ub(n,t,{get:e[t],enumerable:!0})};var vx=0,Qm=1,_x=2;var Ch=1,bx=2,du=3,al=0,Gs=1,to=2,Gl=0,pu=1,eg=2,tg=3,ng=4,c0=5;var Xl=100,wx=101,Sx=102,Mx=103,Ex=104,Ih=200,u0=201,h0=202,Tx=203,ig=204,sg=205,Ax=206,Rx=207,Cx=208,Ix=209,Px=210,Lx=211,Dx=212,Nx=213,kx=214,Id=0,Pd=1,Ld=2,ru=3,Dd=4,Nd=5,kd=6,Ud=7,rg=0,Ux=1,Fx=2,Wo=0,og=1,ag=2,lg=3,cg=4,ug=5,hg=6,fg=7;var dg=300,Sa=301,ll=302,Ph=303,Lh=304,nl=1e3,zo=1001,Fd=1002,Fi=1003,f0=1004;var pg=1005;var ss=1006,Ox=1007;var no=1008;var Ur=1009,mg=1010,gg=1011,mu=1012,d0=1013,_o=1014,Fr=1015,bo=1016,p0=1017,m0=1018,Yl=1020,yg=35902,xg=35899,vg=1021,_g=1022,hr=1023,Ho=1026,qo=1027,gu=1028,g0=1029,cl=1030,y0=1031;var x0=1033,Dh=33776,Nh=33777,kh=33778,Uh=33779,v0=35840,_0=35841,b0=35842,w0=35843,S0=36196,M0=37492,E0=37496,T0=37488,A0=37489,Fh=37490,R0=37491,C0=37808,I0=37809,P0=37810,L0=37811,D0=37812,N0=37813,k0=37814,U0=37815,F0=37816,O0=37817,z0=37818,B0=37819,H0=37820,V0=37821,W0=36492,q0=36494,G0=36495,X0=36283,Y0=36284,Oh=36285,$0=36286;var hh=2300,Od=2301,Ad=2302,Ym=2303,$m=2400,Jm=2401,Zm=2402;var zx=3200;var bg=0,Bx=1,Ma="",Dr="srgb",Hl="srgb-linear",fh="linear",ki="srgb";var Rd=7680;var Hx=519,Vx=512,Wx=513,qx=514,wg=515,Gx=516,Xx=517,Sg=518,Mg=519,Yx=35044,Ea=35048;var Eg="300 es",jr=2e3,dh=2001;function fb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var db={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(db.Float16Array=Float16Array);function pb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ou(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $x(){let n=ou("canvas");return n.style.display="block",n}var Xy={},au=null;function Tg(...n){let e="THREE."+n.shift();au?au("log",e,...n):console.log(e,...n)}function Jx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vn(...n){n=Jx(n);let e="THREE."+n.shift();if(au)au("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function On(...n){n=Jx(n);let e="THREE."+n.shift();if(au)au("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Bo(...n){let e=n.join(" ");e in Xy||(Xy[e]=!0,Vn(...n))}function Zx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Kx={[Id]:Id,[Ld]:kd,[Dd]:Dd,[ru]:Nd,[Pd]:Pd,[kd]:Ld,[Ud]:Ud,[Nd]:ru},Vo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zs=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mm=Math.PI/180,zd=180/Math.PI;function zh(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zs[n&255]+Zs[n>>8&255]+Zs[n>>16&255]+Zs[n>>24&255]+"-"+Zs[e&255]+Zs[e>>8&255]+"-"+Zs[e>>16&15|64]+Zs[e>>24&255]+"-"+Zs[t&63|128]+Zs[t>>8&255]+"-"+Zs[t>>16&255]+Zs[t>>24&255]+Zs[i&255]+Zs[i>>8&255]+Zs[i>>16&255]+Zs[i>>24&255]).toLowerCase()}function hi(n,e,t){return Math.max(e,Math.min(t,n))}function mb(n,e){return(n%e+e)%e}function Em(n,e,t){return(1-t)*n+t*e}function J0(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ag(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ag(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function yb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ag(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Lg=class Lg{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(hi(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(hi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lg.prototype.isVector2=!0;var ti=Lg,oi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,c){let l=i[s+0],h=i[s+1],g=i[s+2],y=i[s+3],p=r[o+0],x=r[o+1],v=r[o+2],T=r[o+3];if(y!==T||l!==p||h!==x||g!==v){let f=l*p+h*x+g*v+y*T;f<0&&(p=-p,x=-x,v=-v,T=-T,f=-f);let m=1-c;if(f<.9995){let _=Math.acos(f),E=Math.sin(_);m=Math.sin(m*_)/E,c=Math.sin(c*_)/E,l=l*m+p*c,h=h*m+x*c,g=g*m+v*c,y=y*m+T*c}else{l=l*m+p*c,h=h*m+x*c,g=g*m+v*c,y=y*m+T*c;let _=1/Math.sqrt(l*l+h*h+g*g+y*y);l*=_,h*=_,g*=_,y*=_}}e[t]=l,e[t+1]=h,e[t+2]=g,e[t+3]=y}static multiplyQuaternionsFlat(e,t,i,s,r,o){let c=i[s],l=i[s+1],h=i[s+2],g=i[s+3],y=r[o],p=r[o+1],x=r[o+2],v=r[o+3];return e[t]=c*v+g*y+l*x-h*p,e[t+1]=l*v+g*p+h*y-c*x,e[t+2]=h*v+g*x+c*p-l*y,e[t+3]=g*v-c*y-l*p-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,c=Math.cos,l=Math.sin,h=c(i/2),g=c(s/2),y=c(r/2),p=l(i/2),x=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=p*g*y+h*x*v,this._y=h*x*y-p*g*v,this._z=h*g*v+p*x*y,this._w=h*g*y-p*x*v;break;case"YXZ":this._x=p*g*y+h*x*v,this._y=h*x*y-p*g*v,this._z=h*g*v-p*x*y,this._w=h*g*y+p*x*v;break;case"ZXY":this._x=p*g*y-h*x*v,this._y=h*x*y+p*g*v,this._z=h*g*v+p*x*y,this._w=h*g*y-p*x*v;break;case"ZYX":this._x=p*g*y-h*x*v,this._y=h*x*y+p*g*v,this._z=h*g*v-p*x*y,this._w=h*g*y+p*x*v;break;case"YZX":this._x=p*g*y+h*x*v,this._y=h*x*y+p*g*v,this._z=h*g*v-p*x*y,this._w=h*g*y-p*x*v;break;case"XZY":this._x=p*g*y-h*x*v,this._y=h*x*y-p*g*v,this._z=h*g*v+p*x*y,this._w=h*g*y+p*x*v;break;default:Vn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],c=t[5],l=t[9],h=t[2],g=t[6],y=t[10],p=i+c+y;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(g-l)*x,this._y=(r-h)*x,this._z=(o-s)*x}else if(i>c&&i>y){let x=2*Math.sqrt(1+i-c-y);this._w=(g-l)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+h)/x}else if(c>y){let x=2*Math.sqrt(1+c-i-y);this._w=(r-h)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(l+g)/x}else{let x=2*Math.sqrt(1+y-i-c);this._w=(o-s)/x,this._x=(r+h)/x,this._y=(l+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hi(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,c=t._x,l=t._y,h=t._z,g=t._w;return this._x=i*g+o*c+s*h-r*l,this._y=s*g+o*l+r*c-i*h,this._z=r*g+o*h+i*l-s*c,this._w=o*g-i*c-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,c=this.dot(e);c<0&&(i=-i,s=-s,r=-r,o=-o,c=-c);let l=1-t;if(c<.9995){let h=Math.acos(c),g=Math.sin(h);l=Math.sin(l*h)/g,t=Math.sin(t*h)/g,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dg=class Dg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yy.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yy.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,c=e.z,l=e.w,h=2*(o*s-c*i),g=2*(c*t-r*s),y=2*(r*i-o*t);return this.x=t+l*h+o*y-c*g,this.y=i+l*g+c*h-r*y,this.z=s+l*y+r*g-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(hi(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,c=t.y,l=t.z;return this.x=s*l-r*c,this.y=r*o-i*l,this.z=i*c-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tm.copy(this).projectOnVector(e),this.sub(Tm)}reflect(e){return this.sub(Tm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(hi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dg.prototype.isVector3=!0;var de=Dg,Tm=new de,Yy=new oi,Ng=class Ng{constructor(e,t,i,s,r,o,c,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,c,l,h)}set(e,t,i,s,r,o,c,l,h){let g=this.elements;return g[0]=e,g[1]=s,g[2]=c,g[3]=t,g[4]=r,g[5]=l,g[6]=i,g[7]=o,g[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],c=i[3],l=i[6],h=i[1],g=i[4],y=i[7],p=i[2],x=i[5],v=i[8],T=s[0],f=s[3],m=s[6],_=s[1],E=s[4],S=s[7],A=s[2],M=s[5],d=s[8];return r[0]=o*T+c*_+l*A,r[3]=o*f+c*E+l*M,r[6]=o*m+c*S+l*d,r[1]=h*T+g*_+y*A,r[4]=h*f+g*E+y*M,r[7]=h*m+g*S+y*d,r[2]=p*T+x*_+v*A,r[5]=p*f+x*E+v*M,r[8]=p*m+x*S+v*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],h=e[7],g=e[8];return t*o*g-t*c*h-i*r*g+i*c*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],h=e[7],g=e[8],y=g*o-c*h,p=c*l-g*r,x=h*r-o*l,v=t*y+i*p+s*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/v;return e[0]=y*T,e[1]=(s*h-g*i)*T,e[2]=(c*i-s*o)*T,e[3]=p*T,e[4]=(g*t-s*l)*T,e[5]=(s*r-c*t)*T,e[6]=x*T,e[7]=(i*l-h*t)*T,e[8]=(o*t-i*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,c){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*c)+o+e,-s*h,s*l,-s*(-h*o+l*c)+c+t,0,0,1),this}scale(e,t){return Bo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Am.makeScale(e,t)),this}rotate(e){return Bo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Am.makeRotation(-e)),this}translate(e,t){return Bo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Am.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ng.prototype.isMatrix3=!0;var Xn=Ng,Am=new Xn,$y=new Xn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jy=new Xn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xb(){let n={enabled:!0,workingColorSpace:Hl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ki&&(s.r=_a(s.r),s.g=_a(s.g),s.b=_a(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ki&&(s.r=su(s.r),s.g=su(s.g),s.b=su(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ma?fh:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hl]:{primaries:e,whitePoint:i,transfer:fh,toXYZ:$y,fromXYZ:Jy,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dr},outputColorSpaceConfig:{drawingBufferColorSpace:Dr}},[Dr]:{primaries:e,whitePoint:i,transfer:ki,toXYZ:$y,fromXYZ:Jy,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dr}}}),n}var ui=xb();function _a(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function su(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wc,Bd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wc===void 0&&(Wc=ou("canvas")),Wc.width=e.width,Wc.height=e.height;let s=Wc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Wc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ou("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_a(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_a(t[i]/255)*255):t[i]=_a(t[i]);return{data:t,width:e.width,height:e.height}}else return Vn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vb=0,lu=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=zh(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(Rm(s[o].image)):r.push(Rm(s[o]))}else r=Rm(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Rm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vn("Texture: Unable to serialize Texture."),{})}var _b=0,Cm=new de,ur=class n extends Vo{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zo,s=zo,r=ss,o=no,c=hr,l=Ur,h=n.DEFAULT_ANISOTROPY,g=Ma){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=zh(),this.name="",this.source=new lu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=l,this.offset=new ti(0,0),this.repeat=new ti(1,1),this.center=new ti(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cm).x}get height(){return this.source.getSize(Cm).y}get depth(){return this.source.getSize(Cm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Vn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Vn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nl:e.x=e.x-Math.floor(e.x);break;case zo:e.x=e.x<0?0:1;break;case Fd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nl:e.y=e.y-Math.floor(e.y);break;case zo:e.y=e.y<0?0:1;break;case Fd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ur.DEFAULT_IMAGE=null;ur.DEFAULT_MAPPING=dg;ur.DEFAULT_ANISOTROPY=1;var kg=class kg{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=hi(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],g=l[4],y=l[8],p=l[1],x=l[5],v=l[9],T=l[2],f=l[6],m=l[10];if(Math.abs(g-p)<.01&&Math.abs(y-T)<.01&&Math.abs(v-f)<.01){if(Math.abs(g+p)<.1&&Math.abs(y+T)<.1&&Math.abs(v+f)<.1&&Math.abs(h+x+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(h+1)/2,S=(x+1)/2,A=(m+1)/2,M=(g+p)/4,d=(y+T)/4,b=(v+f)/4;return E>S&&E>A?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=M/i,r=d/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=M/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=d/r,s=b/r),this.set(i,s,r,t),this}let _=Math.sqrt((f-v)*(f-v)+(y-T)*(y-T)+(p-g)*(p-g));return Math.abs(_)<.001&&(_=1),this.x=(f-v)/_,this.y=(y-T)/_,this.z=(p-g)/_,this.w=Math.acos((h+x+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this.w=hi(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this.w=hi(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(hi(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kg.prototype.isVector4=!0;var Pi=kg,Hd=class extends Vo{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ss,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pi(0,0,e,t),this.scissorTest=!1,this.viewport=new Pi(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ur({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ss,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let c=this.textures[r],l=c.images?c.images[0]:c.image;l.width=e,l.height=t,l.depth=i,c.isData3DTexture!==!0&&(c.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qs=class extends Hd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ph=class extends ur{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=zo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vd=class extends ur{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=zo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var l0=class l0{constructor(e,t,i,s,r,o,c,l,h,g,y,p,x,v,T,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,c,l,h,g,y,p,x,v,T,f)}set(e,t,i,s,r,o,c,l,h,g,y,p,x,v,T,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=c,m[13]=l,m[2]=h,m[6]=g,m[10]=y,m[14]=p,m[3]=x,m[7]=v,m[11]=T,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new l0().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/qc.setFromMatrixColumn(e,0).length(),r=1/qc.setFromMatrixColumn(e,1).length(),o=1/qc.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s),g=Math.cos(r),y=Math.sin(r);if(e.order==="XYZ"){let p=o*g,x=o*y,v=c*g,T=c*y;t[0]=l*g,t[4]=-l*y,t[8]=h,t[1]=x+v*h,t[5]=p-T*h,t[9]=-c*l,t[2]=T-p*h,t[6]=v+x*h,t[10]=o*l}else if(e.order==="YXZ"){let p=l*g,x=l*y,v=h*g,T=h*y;t[0]=p+T*c,t[4]=v*c-x,t[8]=o*h,t[1]=o*y,t[5]=o*g,t[9]=-c,t[2]=x*c-v,t[6]=T+p*c,t[10]=o*l}else if(e.order==="ZXY"){let p=l*g,x=l*y,v=h*g,T=h*y;t[0]=p-T*c,t[4]=-o*y,t[8]=v+x*c,t[1]=x+v*c,t[5]=o*g,t[9]=T-p*c,t[2]=-o*h,t[6]=c,t[10]=o*l}else if(e.order==="ZYX"){let p=o*g,x=o*y,v=c*g,T=c*y;t[0]=l*g,t[4]=v*h-x,t[8]=p*h+T,t[1]=l*y,t[5]=T*h+p,t[9]=x*h-v,t[2]=-h,t[6]=c*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,x=o*h,v=c*l,T=c*h;t[0]=l*g,t[4]=T-p*y,t[8]=v*y+x,t[1]=y,t[5]=o*g,t[9]=-c*g,t[2]=-h*g,t[6]=x*y+v,t[10]=p-T*y}else if(e.order==="XZY"){let p=o*l,x=o*h,v=c*l,T=c*h;t[0]=l*g,t[4]=-y,t[8]=h*g,t[1]=p*y+T,t[5]=o*g,t[9]=x*y-v,t[2]=v*y-x,t[6]=c*g,t[10]=T*y+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bb,e,wb)}lookAt(e,t,i){let s=this.elements;return Pr.subVectors(e,t),Pr.lengthSq()===0&&(Pr.z=1),Pr.normalize(),ja.crossVectors(i,Pr),ja.lengthSq()===0&&(Math.abs(i.z)===1?Pr.x+=1e-4:Pr.z+=1e-4,Pr.normalize(),ja.crossVectors(i,Pr)),ja.normalize(),td.crossVectors(Pr,ja),s[0]=ja.x,s[4]=td.x,s[8]=Pr.x,s[1]=ja.y,s[5]=td.y,s[9]=Pr.y,s[2]=ja.z,s[6]=td.z,s[10]=Pr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],c=i[4],l=i[8],h=i[12],g=i[1],y=i[5],p=i[9],x=i[13],v=i[2],T=i[6],f=i[10],m=i[14],_=i[3],E=i[7],S=i[11],A=i[15],M=s[0],d=s[4],b=s[8],L=s[12],R=s[1],I=s[5],D=s[9],P=s[13],C=s[2],F=s[6],Y=s[10],H=s[14],q=s[3],z=s[7],O=s[11],$=s[15];return r[0]=o*M+c*R+l*C+h*q,r[4]=o*d+c*I+l*F+h*z,r[8]=o*b+c*D+l*Y+h*O,r[12]=o*L+c*P+l*H+h*$,r[1]=g*M+y*R+p*C+x*q,r[5]=g*d+y*I+p*F+x*z,r[9]=g*b+y*D+p*Y+x*O,r[13]=g*L+y*P+p*H+x*$,r[2]=v*M+T*R+f*C+m*q,r[6]=v*d+T*I+f*F+m*z,r[10]=v*b+T*D+f*Y+m*O,r[14]=v*L+T*P+f*H+m*$,r[3]=_*M+E*R+S*C+A*q,r[7]=_*d+E*I+S*F+A*z,r[11]=_*b+E*D+S*Y+A*O,r[15]=_*L+E*P+S*H+A*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],c=e[5],l=e[9],h=e[13],g=e[2],y=e[6],p=e[10],x=e[14],v=e[3],T=e[7],f=e[11],m=e[15],_=l*x-h*p,E=c*x-h*y,S=c*p-l*y,A=o*x-h*g,M=o*p-l*g,d=o*y-c*g;return t*(T*_-f*E+m*S)-i*(v*_-f*A+m*M)+s*(v*E-T*A+m*d)-r*(v*S-T*M+f*d)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],g=e[10];return t*(o*g-c*h)-i*(r*g-c*l)+s*(r*h-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],h=e[7],g=e[8],y=e[9],p=e[10],x=e[11],v=e[12],T=e[13],f=e[14],m=e[15],_=t*c-i*o,E=t*l-s*o,S=t*h-r*o,A=i*l-s*c,M=i*h-r*c,d=s*h-r*l,b=g*T-y*v,L=g*f-p*v,R=g*m-x*v,I=y*f-p*T,D=y*m-x*T,P=p*m-x*f,C=_*P-E*D+S*I+A*R-M*L+d*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/C;return e[0]=(c*P-l*D+h*I)*F,e[1]=(s*D-i*P-r*I)*F,e[2]=(T*d-f*M+m*A)*F,e[3]=(p*M-y*d-x*A)*F,e[4]=(l*R-o*P-h*L)*F,e[5]=(t*P-s*R+r*L)*F,e[6]=(f*S-v*d-m*E)*F,e[7]=(g*d-p*S+x*E)*F,e[8]=(o*D-c*R+h*b)*F,e[9]=(i*R-t*D-r*b)*F,e[10]=(v*M-T*S+m*_)*F,e[11]=(y*S-g*M-x*_)*F,e[12]=(c*L-o*I-l*b)*F,e[13]=(t*I-i*L+s*b)*F,e[14]=(T*E-v*A-f*_)*F,e[15]=(g*A-y*E+p*_)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,c=e.y,l=e.z,h=r*o,g=r*c;return this.set(h*o+i,h*c-s*l,h*l+s*c,0,h*c+s*l,g*c+i,g*l-s*o,0,h*l-s*c,g*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,c=t._z,l=t._w,h=r+r,g=o+o,y=c+c,p=r*h,x=r*g,v=r*y,T=o*g,f=o*y,m=c*y,_=l*h,E=l*g,S=l*y,A=i.x,M=i.y,d=i.z;return s[0]=(1-(T+m))*A,s[1]=(x+S)*A,s[2]=(v-E)*A,s[3]=0,s[4]=(x-S)*M,s[5]=(1-(p+m))*M,s[6]=(f+_)*M,s[7]=0,s[8]=(v+E)*d,s[9]=(f-_)*d,s[10]=(1-(p+T))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=qc.set(s[0],s[1],s[2]).length(),c=qc.set(s[4],s[5],s[6]).length(),l=qc.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mo.copy(this);let h=1/o,g=1/c,y=1/l;return mo.elements[0]*=h,mo.elements[1]*=h,mo.elements[2]*=h,mo.elements[4]*=g,mo.elements[5]*=g,mo.elements[6]*=g,mo.elements[8]*=y,mo.elements[9]*=y,mo.elements[10]*=y,t.setFromRotationMatrix(mo),i.x=o,i.y=c,i.z=l,this}makePerspective(e,t,i,s,r,o,c=jr,l=!1){let h=this.elements,g=2*r/(t-e),y=2*r/(i-s),p=(t+e)/(t-e),x=(i+s)/(i-s),v,T;if(l)v=r/(o-r),T=o*r/(o-r);else if(c===jr)v=-(o+r)/(o-r),T=-2*o*r/(o-r);else if(c===dh)v=-o/(o-r),T=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=g,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=y,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,o,c=jr,l=!1){let h=this.elements,g=2/(t-e),y=2/(i-s),p=-(t+e)/(t-e),x=-(i+s)/(i-s),v,T;if(l)v=1/(o-r),T=o/(o-r);else if(c===jr)v=-2/(o-r),T=-(o+r)/(o-r);else if(c===dh)v=-1/(o-r),T=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=g,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=y,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=v,h[14]=T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};l0.prototype.isMatrix4=!0;var $n=l0,qc=new de,mo=new $n,bb=new de(0,0,0),wb=new de(1,1,1),ja=new de,td=new de,Pr=new de,Zy=new $n,Ky=new oi,Ts=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],c=s[8],l=s[1],h=s[5],g=s[9],y=s[2],p=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(hi(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-hi(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(c,x),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-y,r),this._z=0);break;case"ZXY":this._x=Math.asin(hi(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-y,x),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-hi(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(hi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-g,h),this._y=Math.atan2(-y,r)):(this._x=0,this._y=Math.atan2(c,x));break;case"XZY":this._z=Math.asin(-hi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-g,x),this._y=0);break;default:Vn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zy,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ky.setFromEuler(this),this.setFromQuaternion(Ky,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ts.DEFAULT_ORDER="XYZ";var mh=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sb=0,jy=new de,Gc=new oi,ma=new $n,nd=new de,rh=new de,Mb=new de,Eb=new oi,Qy=new de(1,0,0),ex=new de(0,1,0),tx=new de(0,0,1),nx={type:"added"},Tb={type:"removed"},Xc={type:"childadded",child:null},Im={type:"childremoved",child:null},Pm=!0,Lm=!0,Qr=class n extends Vo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=zh(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new de,t=new Ts,i=new oi,s=new de(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $n},normalMatrix:{value:new Xn}}),this.matrix=new $n,this.matrixWorld=new $n,this.matrixAutoUpdate=Pm,this.matrixWorldAutoUpdate=Lm,this.matrixWorldNeedsUpdate=!1,this.layers=new mh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gc.setFromAxisAngle(e,t),this.quaternion.multiply(Gc),this}rotateOnWorldAxis(e,t){return Gc.setFromAxisAngle(e,t),this.quaternion.premultiply(Gc),this}rotateX(e){return this.rotateOnAxis(Qy,e)}rotateY(e){return this.rotateOnAxis(ex,e)}rotateZ(e){return this.rotateOnAxis(tx,e)}translateOnAxis(e,t){return jy.copy(e).applyQuaternion(this.quaternion),this.position.add(jy.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qy,e)}translateY(e){return this.translateOnAxis(ex,e)}translateZ(e){return this.translateOnAxis(tx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ma.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nd.copy(e):nd.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),rh.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ma.lookAt(rh,nd,this.up):ma.lookAt(nd,rh,this.up),this.quaternion.setFromRotationMatrix(ma),s&&(ma.extractRotation(s.matrixWorld),Gc.setFromRotationMatrix(ma),this.quaternion.premultiply(Gc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(On("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nx),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null):On("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tb),Im.child=e,this.dispatchEvent(Im),Im.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ma.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ma.multiply(e.parent.matrixWorld)),e.applyMatrix4(ma),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nx),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rh,e,Mb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rh,Eb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let h=0,g=l.length;h<g;h++){let y=l[h];r(e.shapes,y)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,h=this.material.length;l<h;l++)c.push(r(e.materials,this.material[l]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(r(e.animations,l))}}if(t){let c=o(e.geometries),l=o(e.materials),h=o(e.textures),g=o(e.images),y=o(e.shapes),p=o(e.skeletons),x=o(e.animations),v=o(e.nodes);c.length>0&&(i.geometries=c),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),g.length>0&&(i.images=g),y.length>0&&(i.shapes=y),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(c){let l=[];for(let h in c){let g=c[h];delete g.metadata,l.push(g)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bo('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bo('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bo('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bo('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lm=e}};Qr.DEFAULT_UP=new de(0,1,0);var It=class extends Qr{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ab={type:"move"},cu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new de,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new de),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new de,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new de,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,c=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let T of e.hand.values()){let f=t.getJointPose(T,i),m=this._getHandJoint(h,T);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let g=h.joints["index-finger-tip"],y=h.joints["thumb-tip"],p=g.position.distanceTo(y.position),x=.02,v=.005;h.inputState.pinching&&p>x+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=x-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Ab)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},jx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},go={h:0,s:0,l:0},Ul={h:0,s:0,l:0};function Dm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var yi=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ui.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ui.workingColorSpace){return this.r=e,this.g=t,this.b=i,ui.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ui.workingColorSpace){if(e=mb(e,1),t=hi(t,0,1),i=hi(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Dm(o,r,e+1/3),this.g=Dm(o,r,e),this.b=Dm(o,r,e-1/3)}return ui.colorSpaceToWorking(this,s),this}setStyle(e,t=Dr){function i(r){r!==void 0&&parseFloat(r)<1&&Vn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Vn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Vn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dr){let i=jx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Vn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}copyLinearToSRGB(e){return this.r=su(e.r),this.g=su(e.g),this.b=su(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dr){return ui.workingToColorSpace(Ks.copy(this),e),Math.round(hi(Ks.r*255,0,255))*65536+Math.round(hi(Ks.g*255,0,255))*256+Math.round(hi(Ks.b*255,0,255))}getHexString(e=Dr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ui.workingColorSpace){ui.workingToColorSpace(Ks.copy(this),t);let i=Ks.r,s=Ks.g,r=Ks.b,o=Math.max(i,s,r),c=Math.min(i,s,r),l,h,g=(c+o)/2;if(c===o)l=0,h=0;else{let y=o-c;switch(h=g<=.5?y/(o+c):y/(2-o-c),o){case i:l=(s-r)/y+(s<r?6:0);break;case s:l=(r-i)/y+2;break;case r:l=(i-s)/y+4;break}l/=6}return e.h=l,e.s=h,e.l=g,e}getRGB(e,t=ui.workingColorSpace){return ui.workingToColorSpace(Ks.copy(this),t),e.r=Ks.r,e.g=Ks.g,e.b=Ks.b,e}getStyle(e=Dr){ui.workingToColorSpace(Ks.copy(this),e);let t=Ks.r,i=Ks.g,s=Ks.b;return e!==Dr?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(go),this.setHSL(go.h+e,go.s+t,go.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(go),e.getHSL(Ul),go.s===0&&(go.h=Ul.h),Ul.s===0&&(Ul.h=go.h);let i=Em(go.h,Ul.h,t),s=Em(go.s,Ul.s,t),r=Em(go.l,Ul.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ks=new yi;yi.NAMES=jx;var ba=class extends Qr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ts,this.environmentIntensity=1,this.environmentRotation=new Ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yo=new de,ga=new de,Nm=new de,ya=new de,Yc=new de,$c=new de,ix=new de,km=new de,Um=new de,Fm=new de,Om=new Pi,zm=new Pi,Bm=new Pi,gh=class n{constructor(e=new de,t=new de,i=new de){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yo.subVectors(e,t),s.cross(yo);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){yo.subVectors(s,t),ga.subVectors(i,t),Nm.subVectors(e,t);let o=yo.dot(yo),c=yo.dot(ga),l=yo.dot(Nm),h=ga.dot(ga),g=ga.dot(Nm),y=o*h-c*c;if(y===0)return r.set(0,0,0),null;let p=1/y,x=(h*l-c*g)*p,v=(o*g-c*l)*p;return r.set(1-x-v,v,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ya)===null?!1:ya.x>=0&&ya.y>=0&&ya.x+ya.y<=1}static getInterpolation(e,t,i,s,r,o,c,l){return this.getBarycoord(e,t,i,s,ya)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ya.x),l.addScaledVector(o,ya.y),l.addScaledVector(c,ya.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Om.setScalar(0),zm.setScalar(0),Bm.setScalar(0),Om.fromBufferAttribute(e,t),zm.fromBufferAttribute(e,i),Bm.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Om,r.x),o.addScaledVector(zm,r.y),o.addScaledVector(Bm,r.z),o}static isFrontFacing(e,t,i,s){return yo.subVectors(i,t),ga.subVectors(e,t),yo.cross(ga).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yo.subVectors(this.c,this.b),ga.subVectors(this.a,this.b),yo.cross(ga).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,c;Yc.subVectors(s,i),$c.subVectors(r,i),km.subVectors(e,i);let l=Yc.dot(km),h=$c.dot(km);if(l<=0&&h<=0)return t.copy(i);Um.subVectors(e,s);let g=Yc.dot(Um),y=$c.dot(Um);if(g>=0&&y<=g)return t.copy(s);let p=l*y-g*h;if(p<=0&&l>=0&&g<=0&&l-g>0)return o=l/(l-g),t.copy(i).addScaledVector(Yc,o);Fm.subVectors(e,r);let x=Yc.dot(Fm),v=$c.dot(Fm);if(v>=0&&x<=v)return t.copy(r);let T=x*h-l*v;if(T<=0&&h>=0&&v<=0)return c=h/(h-v),t.copy(i).addScaledVector($c,c);let f=g*v-x*y;if(f<=0&&y-g>=0&&x-v>=0)return ix.subVectors(r,s),c=(y-g)/(y-g+(x-v)),t.copy(s).addScaledVector(ix,c);let m=1/(f+T+p);return o=T*m,c=p*m,t.copy(i).addScaledVector(Yc,o).addScaledVector($c,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eo=class{constructor(e=new de(1/0,1/0,1/0),t=new de(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,xo):xo.fromBufferAttribute(r,o),xo.applyMatrix4(e.matrixWorld),this.expandByPoint(xo);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),id.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),id.copy(i.boundingBox)),id.applyMatrix4(e.matrixWorld),this.union(id)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xo),xo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oh),sd.subVectors(this.max,oh),Jc.subVectors(e.a,oh),Zc.subVectors(e.b,oh),Kc.subVectors(e.c,oh),!Hm(Rb,Jc,Zc,Kc,sd)))return!1;Qa.subVectors(Zc,Jc),el.subVectors(Kc,Zc),Fl.subVectors(Jc,Kc);let t=[0,-Qa.z,Qa.y,0,-el.z,el.y,0,-Fl.z,Fl.y,Qa.z,0,-Qa.x,el.z,0,-el.x,Fl.z,0,-Fl.x,-Qa.y,Qa.x,0,-el.y,el.x,0,-Fl.y,Fl.x,0];return Hm(t,Jc,Zc,Kc,sd)?(rd.crossVectors(Qa,el),t=[rd.x,rd.y,rd.z],Hm(t,Jc,Zc,Kc,sd)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xa=[new de,new de,new de,new de,new de,new de,new de,new de],xo=new de,id=new eo,Jc=new de,Zc=new de,Kc=new de,Qa=new de,el=new de,Fl=new de,oh=new de,sd=new de,rd=new de,Ol=new de,Rb=[1,0,0,0,1,0,0,0,1];function Hm(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ol.fromArray(n,r);let c=s.x*Math.abs(Ol.x)+s.y*Math.abs(Ol.y)+s.z*Math.abs(Ol.z),l=e.dot(Ol),h=t.dot(Ol),g=i.dot(Ol);if(Math.max(-Math.max(l,h,g),Math.min(l,h,g))>c)return!1}return!0}var ys=new de,od=new ti,Cb=0,wi=class extends Vo{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yx,this.updateRanges=[],this.gpuType=Fr,this.version=0,this._normalizationScale=e!==void 0?Ag(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)od.fromBufferAttribute(this,t),od.applyMatrix3(e),this.setXY(t,od.x,od.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix3(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix4(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.applyNormalMatrix(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.transformDirection(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gb(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yb(e,this.array)}};var yh=class extends wi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xh=class extends wi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var hs=class extends wi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ib=new eo,ah=new de,Vm=new de,il=class{constructor(e=new de,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ib.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ah.subVectors(e,this.center);let t=ah.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ah,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ah.copy(e.center).add(Vm)),this.expandByPoint(ah.copy(e.center).sub(Vm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pb=0,Kr=new $n,Wm=new Qr,jc=new de,Lr=new eo,lh=new eo,Fo=new de,ad=new de,ld=new de,Zi=class n extends Vo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=zh(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fb(e)?xh:yh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xn().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kr.makeRotationFromQuaternion(e),this.applyMatrix4(Kr),this}rotateX(e){return Kr.makeRotationX(e),this.applyMatrix4(Kr),this}rotateY(e){return Kr.makeRotationY(e),this.applyMatrix4(Kr),this}rotateZ(e){return Kr.makeRotationZ(e),this.applyMatrix4(Kr),this}translate(e,t,i){return Kr.makeTranslation(e,t,i),this.applyMatrix4(Kr),this}scale(e,t,i){return Kr.makeScale(e,t,i),this.applyMatrix4(Kr),this}lookAt(e){return Wm.lookAt(e),Wm.updateMatrix(),this.applyMatrix4(Wm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jc).negate(),this.translate(jc.x,jc.y,jc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new hs(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Vn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new eo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){On("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new de(-1/0,-1/0,-1/0),new de(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Lr.setFromBufferAttribute(r),this.morphTargetsRelative?(ad.addVectors(this.boundingBox.min,Lr.min),ld.addVectors(this.boundingBox.max,Lr.max),this.boundingBox.expandByPoint(ad),this.boundingBox.expandByPoint(ld)):(this.boundingBox.expandByPoint(Lr.min),this.boundingBox.expandByPoint(Lr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&On('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new il);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){On("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new de,1/0);return}if(e){let i=this.boundingSphere.center;if(Lr.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let c=t[r];lh.setFromBufferAttribute(c),this.morphTargetsRelative?(ad.addVectors(Lr.min,lh.min),ld.addVectors(Lr.max,lh.max),Lr.expandByPoint(ad),Lr.expandByPoint(ld)):(Lr.expandByPoint(lh.min),Lr.expandByPoint(lh.max))}Lr.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Fo.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Fo));if(t)for(let r=0,o=t.length;r<o;r++){let c=t[r],l=this.morphTargetsRelative;for(let h=0,g=c.count;h<g;h++)Fo.fromBufferAttribute(c,h),l&&(jc.fromBufferAttribute(e,h),Fo.add(jc)),s=Math.max(s,i.distanceToSquared(Fo))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&On('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){On("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new wi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let c=[],l=[],h=new Uint8Array(i.count);for(let L=0;L<i.count;L++)c[L]=new de,l[L]=new de;let g=new de,y=new de,p=new de,x=new ti,v=new ti,T=new ti,f=new de,m=new de;function _(L,R,I){h[L]=h[R]=h[I]=1,g.fromBufferAttribute(i,L),y.fromBufferAttribute(i,R),p.fromBufferAttribute(i,I),x.fromBufferAttribute(r,L),v.fromBufferAttribute(r,R),T.fromBufferAttribute(r,I),y.sub(g),p.sub(g),v.sub(x),T.sub(x);let D=1/(v.x*T.y-T.x*v.y);isFinite(D)&&(f.copy(y).multiplyScalar(T.y).addScaledVector(p,-v.y).multiplyScalar(D),m.copy(p).multiplyScalar(v.x).addScaledVector(y,-T.x).multiplyScalar(D),c[L].add(f),c[R].add(f),c[I].add(f),l[L].add(m),l[R].add(m),l[I].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,R=E.length;L<R;++L){let I=E[L],D=I.start,P=I.count;for(let C=D,F=Math.min(e.count,D+P);C<F;C+=3)_(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let S=new de,A=new de,M=new de,d=new de;function b(L){M.fromBufferAttribute(s,L),d.copy(M);let R=c[L];S.copy(R),S.sub(M.multiplyScalar(M.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(d.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(d,S).normalize()),A.crossVectors(d,R);let D=A.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,D)}for(let L=0,R=i.count;L<R;++L)h[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new wi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let s=new de,r=new de,o=new de,c=new de,l=new de,h=new de,g=new de,y=new de;if(e)for(let p=0,x=e.count;p<x;p+=3){let v=e.getX(p+0),T=e.getX(p+1),f=e.getX(p+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,T),o.fromBufferAttribute(t,f),g.subVectors(o,r),y.subVectors(s,r),g.cross(y),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,f),c.add(g),l.add(g),h.add(g),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(T,l.x,l.y,l.z),i.setXYZ(f,h.x,h.y,h.z)}else for(let p=0,x=t.count;p<x;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),g.subVectors(o,r),y.subVectors(s,r),g.cross(y),i.setXYZ(p+0,g.x,g.y,g.z),i.setXYZ(p+1,g.x,g.y,g.z),i.setXYZ(p+2,g.x,g.y,g.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Fo.fromBufferAttribute(e,t),Fo.normalize(),e.setXYZ(t,Fo.x,Fo.y,Fo.z)}toNonIndexed(){function e(c,l){let h=c.array,g=c.itemSize,y=c.normalized,p=new h.constructor(l.length*g),x=0,v=0;for(let T=0,f=l.length;T<f;T++){c.isInterleavedBufferAttribute?x=l[T]*c.data.stride+c.offset:x=l[T]*g;for(let m=0;m<g;m++)p[v++]=h[x++]}return new wi(p,g,y)}if(this.index===null)return Vn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let c in s){let l=s[c],h=e(l,i);t.setAttribute(c,h)}let r=this.morphAttributes;for(let c in r){let l=[],h=r[c];for(let g=0,y=h.length;g<y;g++){let p=h[g],x=e(p,i);l.push(x)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,l=o.length;c<l;c++){let h=o[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],g=[];for(let y=0,p=h.length;y<p;y++){let x=h[y];g.push(x.toJSON(e.data))}g.length>0&&(s[l]=g,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let g=s[h];this.setAttribute(h,g.clone(t))}let r=e.morphAttributes;for(let h in r){let g=[],y=r[h];for(let p=0,x=y.length;p<x;p++)g.push(y[p].clone(t));this.morphAttributes[h]=g}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,g=o.length;h<g;h++){let y=o[h];this.addGroup(y.start,y.count,y.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qm=new de,Lb=new de,Db=new Xn,vo=class{constructor(e=new de(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=qm.subVectors(i,t).cross(Lb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(qm),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Db.getNormalMatrix(e),s=this.coplanarPoint(qm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nb=0,Vl=class extends Vo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nb++}),this.uuid=zh(),this.name="",this.type="Material",this.blending=pu,this.side=al,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ig,this.blendDst=sg,this.blendEquation=Xl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yi(0,0,0),this.blendAlpha=0,this.depthFunc=ru,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rd,this.stencilZFail=Rd,this.stencilZPass=Rd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Vn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Vn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let c in r){let l=r[c];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vo().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ti().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ti().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var va=new de,Gm=new de,cd=new de,ud=new de,Wd=class{constructor(e=new de,t=new de(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,va)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=va.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(va.copy(this.origin).addScaledVector(this.direction,t),va.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Gm.copy(e).add(t).multiplyScalar(.5),cd.copy(t).sub(e).normalize(),ud.copy(this.origin).sub(Gm);let r=e.distanceTo(t)*.5,o=-this.direction.dot(cd),c=ud.dot(this.direction),l=-ud.dot(cd),h=ud.lengthSq(),g=Math.abs(1-o*o),y,p,x,v;if(g>0)if(y=o*l-c,p=o*c-l,v=r*g,y>=0)if(p>=-v)if(p<=v){let T=1/g;y*=T,p*=T,x=y*(y+o*p+2*c)+p*(o*y+p+2*l)+h}else p=r,y=Math.max(0,-(o*p+c)),x=-y*y+p*(p+2*l)+h;else p=-r,y=Math.max(0,-(o*p+c)),x=-y*y+p*(p+2*l)+h;else p<=-v?(y=Math.max(0,-(-o*r+c)),p=y>0?-r:Math.min(Math.max(-r,-l),r),x=-y*y+p*(p+2*l)+h):p<=v?(y=0,p=Math.min(Math.max(-r,-l),r),x=p*(p+2*l)+h):(y=Math.max(0,-(o*r+c)),p=y>0?r:Math.min(Math.max(-r,-l),r),x=-y*y+p*(p+2*l)+h);else p=o>0?-r:r,y=Math.max(0,-(o*p+c)),x=-y*y+p*(p+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,y),s&&s.copy(Gm).addScaledVector(cd,p),x}intersectSphere(e,t){if(e.radius<0)return null;va.subVectors(e.center,this.origin);let i=va.dot(this.direction),s=va.dot(va)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=i-o,l=i+o;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,c,l,h=1/this.direction.x,g=1/this.direction.y,y=1/this.direction.z,p=this.origin;return h>=0?(i=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(i=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),g>=0?(r=(e.min.y-p.y)*g,o=(e.max.y-p.y)*g):(r=(e.max.y-p.y)*g,o=(e.min.y-p.y)*g),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),y>=0?(c=(e.min.z-p.z)*y,l=(e.max.z-p.z)*y):(c=(e.max.z-p.z)*y,l=(e.min.z-p.z)*y),i>l||c>s)||((c>i||i!==i)&&(i=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,va)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,c=this.direction,l=c.x,h=c.y,g=c.z,y=e.x-o.x,p=e.y-o.y,x=e.z-o.z,v=t.x-o.x,T=t.y-o.y,f=t.z-o.z,m=i.x-o.x,_=i.y-o.y,E=i.z-o.z,S=Math.abs(l),A=Math.abs(h),M=Math.abs(g),d,b,L,R,I,D,P,C,F,Y,H,q;if(S>=A&&S>=M?(L=l,D=y,F=v,q=m,l>=0?(d=h,b=g,R=p,I=x,P=T,C=f,Y=_,H=E):(d=g,b=h,R=x,I=p,P=f,C=T,Y=E,H=_)):A>=M?(L=h,D=p,F=T,q=_,h>=0?(d=g,b=l,R=x,I=y,P=f,C=v,Y=E,H=m):(d=l,b=g,R=y,I=x,P=v,C=f,Y=m,H=E)):(L=g,D=x,F=f,q=E,g>=0?(d=l,b=h,R=y,I=p,P=v,C=T,Y=m,H=_):(d=h,b=l,R=p,I=y,P=T,C=v,Y=_,H=m)),L===0)return null;let z=d/L,O=b/L,$=1/L,V=R-z*D,Q=I-O*D,X=P-z*F,he=C-O*F,fe=Y-z*q,u=H-O*q,j=fe*he-u*X,Be=V*u-Q*fe,He=X*Q-he*V;if(s){if(j<0||Be<0||He<0)return null}else if((j<0||Be<0||He<0)&&(j>0||Be>0||He>0))return null;let We=j+Be+He;if(We===0)return null;let tt=$*(j*D+Be*F+He*q);return(We>0?tt<0:tt>0)?null:this.at(tt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qd=class extends Vl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yi(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=rg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sx=new $n,zl=new Wd,hd=new il,rx=new de,fd=new de,dd=new de,pd=new de,ox=new de,ax=new de,lx=new de,md=new ti,gd=new ti,yd=new ti,Xm=new Pi,xd=new Pi,cx=new de,vd=new de,wt=class extends Qr{constructor(e=new Zi,t=new qd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],c=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){xd.setScalar(0);for(let h=0,g=o.length;h<g;h++){let y=l[h];y!==0&&(Xm.fromBufferAttribute(o[h],t),c?xd.addScaledVector(Xm,y):xd.addScaledVector(Xm.sub(i),y))}i.add(xd)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hd.copy(i.boundingSphere),hd.applyMatrix4(r),zl.copy(e.ray).recast(e.near),!(hd.containsPoint(zl.origin)===!1&&(zl.intersectSphere(hd,rx)===null||zl.origin.distanceToSquared(rx)>(e.far-e.near)**2))&&(sx.copy(r).invert(),zl.copy(e.ray).applyMatrix4(sx),!(i.boundingBox!==null&&zl.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zl)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,c=r.index,l=r.attributes.position,h=r.attributes.uv,g=r.attributes.uv1,y=r.attributes.normal,p=r.groups,x=r.drawRange;if(c!==null)if(Array.isArray(o))for(let v=0,T=p.length;v<T;v++){let f=p[v],m=o[f.materialIndex],_=Math.max(f.start,x.start),E=Math.min(c.count,Math.min(f.start+f.count,x.start+x.count));for(let S=_,A=E;S<A;S+=3){let M=c.getX(S),d=c.getX(S+1),b=c.getX(S+2);s=_d(this,m,e,i,h,g,y,M,d,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let v=Math.max(0,x.start),T=Math.min(c.count,x.start+x.count);for(let f=v,m=T;f<m;f+=3){let _=c.getX(f),E=c.getX(f+1),S=c.getX(f+2);s=_d(this,o,e,i,h,g,y,_,E,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,T=p.length;v<T;v++){let f=p[v],m=o[f.materialIndex],_=Math.max(f.start,x.start),E=Math.min(l.count,Math.min(f.start+f.count,x.start+x.count));for(let S=_,A=E;S<A;S+=3){let M=S,d=S+1,b=S+2;s=_d(this,m,e,i,h,g,y,M,d,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let v=Math.max(0,x.start),T=Math.min(l.count,x.start+x.count);for(let f=v,m=T;f<m;f+=3){let _=f,E=f+1,S=f+2;s=_d(this,o,e,i,h,g,y,_,E,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function kb(n,e,t,i,s,r,o,c){let l;if(e.side===Gs?l=i.intersectTriangle(o,r,s,!0,c):l=i.intersectTriangle(s,r,o,e.side===al,c),l===null)return null;vd.copy(c),vd.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(vd);return h<t.near||h>t.far?null:{distance:h,point:vd.clone(),object:n}}function _d(n,e,t,i,s,r,o,c,l,h){n.getVertexAttribute("position",c,fd),n.getVertexAttribute("position",l,dd),n.getVertexAttribute("position",h,pd);let g=kb(n,e,t,i,fd,dd,pd,cx);if(g){let y=new de;gh.getBarycoord(cx,fd,dd,pd,y),s&&(n.getVertexAttribute("uv",c,md),n.getVertexAttribute("uv",l,gd),n.getVertexAttribute("uv",h,yd),g.uv=new ti().addScaledVector(md,y.x).addScaledVector(gd,y.y).addScaledVector(yd,y.z)),r&&(n.getVertexAttribute("uv1",c,md),n.getVertexAttribute("uv1",l,gd),n.getVertexAttribute("uv1",h,yd),g.uv1=new ti().addScaledVector(md,y.x).addScaledVector(gd,y.y).addScaledVector(yd,y.z)),o&&(n.getVertexAttribute("normal",c,ox),n.getVertexAttribute("normal",l,ax),n.getVertexAttribute("normal",h,lx),g.normal=new de().addScaledVector(ox,y.x).addScaledVector(ax,y.y).addScaledVector(lx,y.z),g.normal.dot(i.direction)>0&&g.normal.multiplyScalar(-1));let p={a:c,b:l,c:h,normal:new de,materialIndex:0};gh.getNormal(fd,dd,pd,p.normal),g.face=p,g.barycoord=y}return g}var Nr=class extends ur{constructor(e=null,t=1,i=1,s,r,o,c,l,h=Fi,g=Fi,y,p){super(null,o,c,l,h,g,s,r,y,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wl=class extends wi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qc=new $n,ux=new $n,bd=[],hx=new eo,Ub=new $n,ch=new wt,uh=new il,xs=class extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ub)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new eo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qc),hx.copy(e.boundingBox).applyMatrix4(Qc),this.boundingBox.union(hx)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new il),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qc),uh.copy(e.boundingSphere).applyMatrix4(Qc),this.boundingSphere.union(uh)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let c=0;c<i.length;c++)i[c]=s[o+c]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ch.geometry=this.geometry,ch.material=this.material,ch.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uh.copy(this.boundingSphere),uh.applyMatrix4(i),e.ray.intersectsSphere(uh)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qc),ux.multiplyMatrices(i,Qc),ch.matrixWorld=ux,ch.raycast(e,bd);for(let o=0,c=bd.length;o<c;o++){let l=bd[o];l.instanceId=r,l.object=this,t.push(l)}bd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Nr(new Float32Array(s*this.count),s,this.count,gu,Fr));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let c=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=c,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bl=new il,Fb=new ti(.5,.5),wd=new de,ql=class{constructor(e=new vo,t=new vo,i=new vo,s=new vo,r=new vo,o=new vo){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jr,i=!1){let s=this.planes,r=e.elements,o=r[0],c=r[1],l=r[2],h=r[3],g=r[4],y=r[5],p=r[6],x=r[7],v=r[8],T=r[9],f=r[10],m=r[11],_=r[12],E=r[13],S=r[14],A=r[15];if(s[0].setComponents(h-o,x-g,m-v,A-_).normalize(),s[1].setComponents(h+o,x+g,m+v,A+_).normalize(),s[2].setComponents(h+c,x+y,m+T,A+E).normalize(),s[3].setComponents(h-c,x-y,m-T,A-E).normalize(),i)s[4].setComponents(l,p,f,S).normalize(),s[5].setComponents(h-l,x-p,m-f,A-S).normalize();else if(s[4].setComponents(h-l,x-p,m-f,A-S).normalize(),t===jr)s[5].setComponents(h+l,x+p,m+f,A+S).normalize();else if(t===dh)s[5].setComponents(l,p,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bl)}intersectsSprite(e){Bl.center.set(0,0,0);let t=Fb.distanceTo(e.center);return Bl.radius=.7071067811865476+t,Bl.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bl)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(wd.x=s.normal.x>0?e.max.x:e.min.x,wd.y=s.normal.y>0?e.max.y:e.min.y,wd.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fx=new $n,Gd=class n{constructor(){this.coordinateSystem=jr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ql),i[s].setFromProjectionMatrix(fx,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ql),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var vh=class extends ur{constructor(e=[],t=Sa,i,s,r,o,c,l,h,g){super(e,t,i,s,r,o,c,l,h,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var wa=class extends ur{constructor(e,t,i=_o,s,r,o,c=Fi,l=Fi,h,g=Ho,y=1){if(g!==Ho&&g!==qo)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:y};super(p,s,r,o,c,l,g,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_h=class extends wa{constructor(e,t=_o,i=Sa,s,r,o=Fi,c=Fi,l,h=Ho){let g={width:e,height:e,depth:1},y=[g,g,g,g,g,g];super(e,e,t,i,s,r,o,c,l,h),this.image=y,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bh=class extends ur{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},uu=class n extends Zi{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],g=[],y=[],p=0,x=0;v("z","y","x",-1,-1,i,t,e,o,r,0),v("z","y","x",1,-1,i,t,-e,o,r,1),v("x","z","y",1,1,e,i,t,s,o,2),v("x","z","y",1,-1,e,i,-t,s,o,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new hs(h,3)),this.setAttribute("normal",new hs(g,3)),this.setAttribute("uv",new hs(y,2));function v(T,f,m,_,E,S,A,M,d,b,L){let R=S/d,I=A/b,D=S/2,P=A/2,C=M/2,F=d+1,Y=b+1,H=0,q=0,z=new de;for(let O=0;O<Y;O++){let $=O*I-P;for(let V=0;V<F;V++){let Q=V*R-D;z[T]=Q*_,z[f]=$*E,z[m]=C,h.push(z.x,z.y,z.z),z[T]=0,z[f]=0,z[m]=M>0?1:-1,g.push(z.x,z.y,z.z),y.push(V/d),y.push(1-O/b),H+=1}}for(let O=0;O<b;O++)for(let $=0;$<d;$++){let V=p+$+F*O,Q=p+$+F*(O+1),X=p+($+1)+F*(O+1),he=p+($+1)+F*O;l.push(V,Q,he),l.push(Q,X,he),q+=6}c.addGroup(x,q,L),x+=q,p+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wh=class n extends Zi{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],c=[],l=[],h=new de,g=new ti;o.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let y=0,p=3;y<=t;y++,p+=3){let x=i+y/t*s;h.x=e*Math.cos(x),h.y=e*Math.sin(x),o.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(o[p]/e+1)/2,g.y=(o[p+1]/e+1)/2,l.push(g.x,g.y)}for(let y=1;y<=t;y++)r.push(y,y+1,0);this.setIndex(r),this.setAttribute("position",new hs(o,3)),this.setAttribute("normal",new hs(c,3)),this.setAttribute("uv",new hs(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Xd=class n extends Zi{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];c(s),h(i),g(),this.setAttribute("position",new hs(r,3)),this.setAttribute("normal",new hs(r.slice(),3)),this.setAttribute("uv",new hs(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(_){let E=new de,S=new de,A=new de;for(let M=0;M<t.length;M+=3)x(t[M+0],E),x(t[M+1],S),x(t[M+2],A),l(E,S,A,_)}function l(_,E,S,A){let M=A+1,d=[];for(let b=0;b<=M;b++){d[b]=[];let L=_.clone().lerp(S,b/M),R=E.clone().lerp(S,b/M),I=M-b;for(let D=0;D<=I;D++)D===0&&b===M?d[b][D]=L:d[b][D]=L.clone().lerp(R,D/I)}for(let b=0;b<M;b++)for(let L=0;L<2*(M-b)-1;L++){let R=Math.floor(L/2);L%2===0?(p(d[b][R+1]),p(d[b+1][R]),p(d[b][R])):(p(d[b][R+1]),p(d[b+1][R+1]),p(d[b+1][R]))}}function h(_){let E=new de;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(_),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function g(){let _=new de;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let S=f(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;o.push(S,1-A)}v(),y()}function y(){for(let _=0;_<o.length;_+=6){let E=o[_+0],S=o[_+2],A=o[_+4],M=Math.max(E,S,A),d=Math.min(E,S,A);M>.9&&d<.1&&(E<.2&&(o[_+0]+=1),S<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function x(_,E){let S=_*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function v(){let _=new de,E=new de,S=new de,A=new de,M=new ti,d=new ti,b=new ti;for(let L=0,R=0;L<r.length;L+=9,R+=6){_.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),S.set(r[L+6],r[L+7],r[L+8]),M.set(o[R+0],o[R+1]),d.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),A.copy(_).add(E).add(S).divideScalar(3);let I=f(A);T(M,R+0,_,I),T(d,R+2,E,I),T(b,R+4,S,I)}}function T(_,E,S,A){A<0&&_.x===1&&(o[E]=_.x-1),S.x===0&&S.z===0&&(o[E]=A/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Sh=class n extends Xd{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Yi=class n extends Zi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,c=Math.floor(i),l=Math.floor(s),h=c+1,g=l+1,y=e/c,p=t/l,x=[],v=[],T=[],f=[];for(let m=0;m<g;m++){let _=m*p-o;for(let E=0;E<h;E++){let S=E*y-r;v.push(S,-_,0),T.push(0,0,1),f.push(E/c),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<c;_++){let E=_+h*m,S=_+h*(m+1),A=_+1+h*(m+1),M=_+1+h*m;x.push(E,S,M),x.push(S,A,M)}this.setIndex(x),this.setAttribute("position",new hs(v,3)),this.setAttribute("normal",new hs(T,3)),this.setAttribute("uv",new hs(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Mh=class n extends Zi{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+c,Math.PI),h=0,g=[],y=new de,p=new de,x=[],v=[],T=[],f=[];for(let m=0;m<=i;m++){let _=[],E=m/i,S=o+E*c,A=e*Math.cos(S),M=Math.sqrt(e*e-A*A),d=0;m===0&&o===0?d=.5/t:m===i&&l===Math.PI&&(d=-.5/t);for(let b=0;b<=t;b++){let L=b/t,R=s+L*r;y.x=-M*Math.cos(R),y.y=A,y.z=M*Math.sin(R),v.push(y.x,y.y,y.z),p.copy(y).normalize(),T.push(p.x,p.y,p.z),f.push(L+d,1-E),_.push(h++)}g.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let E=g[m][_+1],S=g[m][_],A=g[m+1][_],M=g[m+1][_+1];(m!==0||o>0)&&x.push(E,S,M),(m!==i-1||l<Math.PI)&&x.push(S,A,M)}this.setIndex(x),this.setAttribute("position",new hs(v,3)),this.setAttribute("normal",new hs(T,3)),this.setAttribute("uv",new hs(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function $l(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(dx(s))s.isRenderTargetTexture?(Vn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(dx(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function js(n){let e={};for(let t=0;t<n.length;t++){let i=$l(n[t]);for(let s in i)e[s]=i[s]}return e}function dx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ob(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Rg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ui.workingColorSpace}var Qx={clone:$l,merge:js},zb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fs=class extends Vl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zb,this.fragmentShader=Bb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$l(e.uniforms),this.uniformsGroups=Ob(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new yi().setHex(s.value);break;case"v2":this.uniforms[i].value=new ti().fromArray(s.value);break;case"v3":this.uniforms[i].value=new de().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pi().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xn().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $n().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yd=class extends fs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $d=class extends Vl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jd=class extends Vl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function eu(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Sd(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var sl=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let c=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(i=2,r=c);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let c=i+o>>>1;e<t[c]?o=c:i=c+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zd=class extends sl{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$m,endingEnd:$m}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,c=s[r],l=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case Jm:r=e,c=2*t-i;break;case Zm:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jm:o=e,l=2*i-t;break;case Zm:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let h=(i-t)*.5,g=this.valueSize;this._weightPrev=h/(t-c),this._weightNext=h/(l-i),this._offsetPrev=r*g,this._offsetNext=o*g}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,g=this._offsetPrev,y=this._offsetNext,p=this._weightPrev,x=this._weightNext,v=(i-t)/(s-t),T=v*v,f=T*v,m=-p*f+2*p*T-p*v,_=(1+p)*f+(-1.5-2*p)*T+(-.5+p)*v+1,E=(-1-x)*f+(1.5+x)*T+.5*v,S=x*f-x*T;for(let A=0;A!==c;++A)r[A]=m*o[g+A]+_*o[h+A]+E*o[l+A]+S*o[y+A];return r}},Kd=class extends sl{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,g=(i-t)/(s-t),y=1-g;for(let p=0;p!==c;++p)r[p]=o[h+p]*y+o[l+p]*g;return r}},jd=class extends sl{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qd=class extends sl{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,g=this.inTangents,y=this.outTangents;if(!g||!y){let v=(i-t)/(s-t),T=1-v;for(let f=0;f!==c;++f)r[f]=o[h+f]*T+o[l+f]*v;return r}let p=c*2,x=e-1;for(let v=0;v!==c;++v){let T=o[h+v],f=o[l+v],m=x*p+v*2,_=y[m],E=y[m+1],S=e*p+v*2,A=g[S],M=g[S+1],d=Vb(i,t,_,A,s);r[v]=ev(d,T,E,M,f)}return r}};function ev(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Hb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Vb(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let c=ev(r,e,t,i,s)-n;if(Math.abs(c)<1e-10)break;let l=Hb(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-c/l))}return r}var kr=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=eu(t,this.TimeBufferType),this.values=eu(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:eu(e.times,Array),values:eu(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Sd(e.settings)&&(i.settings={inTangents:eu(e.settings.inTangents,Array),outTangents:eu(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new jd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hh:t=this.InterpolantFactoryMethodDiscrete;break;case Od:t=this.InterpolantFactoryMethodLinear;break;case Ad:t=this.InterpolantFactoryMethodSmooth;break;case Ym:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vn("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hh;case this.InterpolantFactoryMethodLinear:return Od;case this.InterpolantFactoryMethodSmooth:return Ad;case this.InterpolantFactoryMethodBezier:return Ym}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Sd(this.settings)&&(px(this.settings.inTangents,e),px(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Sd(this.settings)&&(mx(this.settings.inTangents,e),mx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(On("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(On("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==r;c++){let l=i[c];if(typeof l=="number"&&isNaN(l)){On("KeyframeTrack: Time is not a valid number.",this,c,l),e=!1;break}if(o!==null&&o>l){On("KeyframeTrack: Out of order keys.",this,c,l,o),e=!1;break}o=l}if(s!==void 0&&pb(s))for(let c=0,l=s.length;c!==l;++c){let h=s[c];if(isNaN(h)){On("KeyframeTrack: Value is not a valid number.",this,c,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ad,r=e.length-1,o=1;for(let c=1;c<r;++c){let l=!1,h=e[c],g=e[c+1];if(h!==g&&(c!==1||h!==e[0]))if(s)l=!0;else{let y=c*i,p=y-i,x=y+i;for(let v=0;v!==i;++v){let T=t[y+v];if(T!==t[p+v]||T!==t[x+v]){l=!0;break}}}if(l){if(c!==o){e[o]=e[c];let y=c*i,p=o*i;for(let x=0;x!==i;++x)t[p+x]=t[y+x]}++o}}if(r>0){e[o]=e[r];for(let c=r*i,l=o*i,h=0;h!==i;++h)t[l+h]=t[c+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function px(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function mx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}kr.prototype.ValueTypeName="";kr.prototype.TimeBufferType=Float32Array;kr.prototype.ValueBufferType=Float32Array;kr.prototype.DefaultInterpolation=Od;var rl=class extends kr{constructor(e,t,i){super(e,t,i)}};rl.prototype.ValueTypeName="bool";rl.prototype.ValueBufferType=Array;rl.prototype.DefaultInterpolation=hh;rl.prototype.InterpolantFactoryMethodLinear=void 0;rl.prototype.InterpolantFactoryMethodSmooth=void 0;var e0=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}};e0.prototype.ValueTypeName="color";var t0=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}};t0.prototype.ValueTypeName="number";var n0=class extends sl{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=(i-t)/(s-t),h=e*c;for(let g=h+c;h!==g;h+=4)oi.slerpFlat(r,0,o,h-c,o,h,l);return r}},Eh=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new n0(this.times,this.values,this.getValueSize(),e)}};Eh.prototype.ValueTypeName="quaternion";Eh.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends kr{constructor(e,t,i){super(e,t,i)}};ol.prototype.ValueTypeName="string";ol.prototype.ValueBufferType=Array;ol.prototype.DefaultInterpolation=hh;ol.prototype.InterpolantFactoryMethodLinear=void 0;ol.prototype.InterpolantFactoryMethodSmooth=void 0;var i0=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}};i0.prototype.ValueTypeName="vector";var Cd={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(gx(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!gx(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function gx(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var s0=class{constructor(e,t,i){let s=this,r=!1,o=0,c=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(g){c++,r===!1&&s.onStart!==void 0&&s.onStart(g,o,c),r=!0},this.itemEnd=function(g){o++,s.onProgress!==void 0&&s.onProgress(g,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),l?l(g):g},this.setURLModifier=function(g){return l=g,this},this.addHandler=function(g,y){return h.push(g,y),this},this.removeHandler=function(g){let y=h.indexOf(g);return y!==-1&&h.splice(y,2),this},this.getHandler=function(g){for(let y=0,p=h.length;y<p;y+=2){let x=h[y],v=h[y+1];if(x.global&&(x.lastIndex=0),x.test(g))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tv=new s0,hu=class{constructor(e){this.manager=e!==void 0?e:tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hu.DEFAULT_MATERIAL_NAME="__DEFAULT";var tu=new WeakMap,r0=class extends hu{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Cd.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let y=tu.get(o);y===void 0&&(y=[],tu.set(o,y)),y.push({onLoad:t,onError:s})}return o}let c=ou("img");function l(){g(),t&&t(this);let y=tu.get(this)||[];for(let p=0;p<y.length;p++){let x=y[p];x.onLoad&&x.onLoad(this)}tu.delete(this),r.manager.itemEnd(e)}function h(y){g(),s&&s(y),Cd.remove(`image:${e}`);let p=tu.get(this)||[];for(let x=0;x<p.length;x++){let v=p[x];v.onError&&v.onError(y)}tu.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function g(){c.removeEventListener("load",l,!1),c.removeEventListener("error",h,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Cd.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Th=class extends hu{constructor(e){super(e)}load(e,t,i,s){let r=new ur,o=new r0(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var Md=new de,Ed=new oi,Oo=new de,Ah=class extends Qr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $n,this.projectionMatrix=new $n,this.projectionMatrixInverse=new $n,this.coordinateSystem=jr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Md,Ed,Oo),Oo.x===1&&Oo.y===1&&Oo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Md,Ed,Oo.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Md,Ed,Oo),Oo.x===1&&Oo.y===1&&Oo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Md,Ed,Oo.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},tl=new de,yx=new ti,xx=new ti,Es=class extends Ah{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zd*2*Math.atan(Math.tan(Mm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){tl.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tl.x,tl.y).multiplyScalar(-e/tl.z),tl.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tl.x,tl.y).multiplyScalar(-e/tl.z)}getViewSize(e,t){return this.getViewBounds(e,yx,xx),t.subVectors(xx,yx)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mm*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var o0=class extends Ah{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,c=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,c-=g*this.view.offsetY,l=c-g*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Rh=class extends Zi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var nu=-90,iu=1,fu=class extends Qr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Es(nu,iu,e,t);s.layers=this.layers,this.add(s);let r=new Es(nu,iu,e,t);r.layers=this.layers,this.add(r);let o=new Es(nu,iu,e,t);o.layers=this.layers,this.add(o);let c=new Es(nu,iu,e,t);c.layers=this.layers,this.add(c);let l=new Es(nu,iu,e,t);l.layers=this.layers,this.add(l);let h=new Es(nu,iu,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,c,l]=t;for(let h of t)this.remove(h);if(e===jr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dh)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,l,h,g]=this.children,y=e.getRenderTarget(),p=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let T=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=T,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(y,p,x),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},a0=class extends Es{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cg="\\[\\]\\.:\\/",Wb=new RegExp("["+Cg+"]","g"),Ig="[^"+Cg+"]",qb="[^"+Cg.replace("\\.","")+"]",Gb=/((?:WC+[\/:])*)/.source.replace("WC",Ig),Xb=/(WCOD+)?/.source.replace("WCOD",qb),Yb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ig),$b=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ig),Jb=new RegExp("^"+Gb+Xb+Yb+$b+"$"),Zb=["material","materials","bones","map"],Td=["__proto__","constructor","prototype"],Km=class{constructor(e,t,i){let s=i||Ji.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ji=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wb,"")}static parseTrackName(e){let t=Jb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===t||c.uuid===t)return c;let l=i(c.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Vn("PropertyBinding: No target node found for track: "+this.path+".");return}if(Td.includes(i)||Td.includes(t.objectIndex)||Td.includes(s)||Td.includes(r)){On("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){On("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){On("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){On("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===h){h=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){On("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){On("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){On("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){On("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;On("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){On("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){On("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){On("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ji.Composite=Km;Ji.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ji.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ji.prototype.GetterByBindingType=[Ji.prototype._getValue_direct,Ji.prototype._getValue_array,Ji.prototype._getValue_arrayElement,Ji.prototype._getValue_toArray];Ji.prototype.SetterByBindingTypeAndVersioning=[[Ji.prototype._setValue_direct,Ji.prototype._setValue_direct_setNeedsUpdate,Ji.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ji.prototype._setValue_array,Ji.prototype._setValue_array_setNeedsUpdate,Ji.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ji.prototype._setValue_arrayElement,Ji.prototype._setValue_arrayElement_setNeedsUpdate,Ji.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ji.prototype._setValue_fromArray,Ji.prototype._setValue_fromArray_setNeedsUpdate,Ji.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NA=new Float32Array(1);var Ug=class Ug{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ug.prototype.isMatrix2=!0;var jm=Ug;function Pg(n,e,t,i){let s=Kb(i);switch(t){case vg:return n*e;case gu:return n*e/s.components*s.byteLength;case g0:return n*e/s.components*s.byteLength;case cl:return n*e*2/s.components*s.byteLength;case y0:return n*e*2/s.components*s.byteLength;case _g:return n*e*3/s.components*s.byteLength;case hr:return n*e*4/s.components*s.byteLength;case x0:return n*e*4/s.components*s.byteLength;case Dh:case Nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kh:case Uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _0:case w0:return Math.max(n,16)*Math.max(e,8)/4;case v0:case b0:return Math.max(n,8)*Math.max(e,8)/2;case S0:case M0:case T0:case A0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case E0:case Fh:case R0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case C0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case I0:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case P0:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case L0:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case D0:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case N0:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case k0:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case U0:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case F0:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case O0:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case z0:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case B0:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case H0:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case V0:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case W0:case q0:case G0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case X0:case Y0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Oh:case $0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kb(n){switch(n){case Ur:case mg:return{byteLength:1,components:1};case mu:case gg:case bo:return{byteLength:2,components:1};case p0:case m0:return{byteLength:2,components:4};case _o:case d0:case Fr:return{byteLength:4,components:1};case yg:case xg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sv(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Qb(n){let e=new WeakMap;function t(l,h){let g=l.array,y=l.usage,p=g.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,g,y),l.onUploadCallback();let v;if(g instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)v=n.HALF_FLOAT;else if(g instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(g instanceof Int16Array)v=n.SHORT;else if(g instanceof Uint32Array)v=n.UNSIGNED_INT;else if(g instanceof Int32Array)v=n.INT;else if(g instanceof Int8Array)v=n.BYTE;else if(g instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:v,bytesPerElement:g.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,h,g){let y=h.array,p=h.updateRanges;if(n.bindBuffer(g,l),p.length===0)n.bufferSubData(g,0,y);else{p.sort(s);let x=0;for(let v=1;v<p.length;v++){let T=p[x],f=p[v];f.start<=T.start+T.count+1?T.count=Math.max(T.count,f.start+f.count-T.start):(++x,p[x]=f)}p.length=x+1;for(let v=0,T=p.length;v<T;v++){let f=p[v];n.bufferSubData(g,f.start*y.BYTES_PER_ELEMENT,y,f.start,f.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(n.deleteBuffer(h.buffer),e.delete(l))}function c(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let y=e.get(l);(!y||y.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let g=e.get(l);if(g===void 0)e.set(l,t(l,h));else if(g.version<l.version){if(g.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(g.buffer,l,h),g.version=l.version}}return{get:r,remove:o,update:c}}var ew=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tw=`#ifdef USE_ALPHAHASH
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
#endif`,nw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ow=`#ifdef USE_AOMAP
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
#endif`,aw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lw=`#ifdef USE_BATCHING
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
#endif`,cw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dw=`#ifdef USE_IRIDESCENCE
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
#endif`,pw=`#ifdef USE_BUMPMAP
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
#endif`,mw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_w=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ww=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sw=`#define PI 3.141592653589793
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
} // validated`,Mw=`vec3 transformedNormal = objectNormal;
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
#endif`,Ew=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Aw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pw=`#ifdef USE_ENVMAP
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
#endif`,Lw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dw=`#ifdef USE_ENVMAP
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
#endif`,Nw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kw=`#ifdef USE_ENVMAP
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
#endif`,Uw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ow=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bw=`#ifdef USE_GRADIENTMAP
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
}`,Hw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ww=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gw=`#ifdef USE_ANISOTROPY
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
#endif`,Xw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$w=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zw=`PhysicalMaterial material;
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
#endif`,Kw=`uniform sampler2D dfgLUT;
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
}`,jw=`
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
#endif`,Qw=`#if defined( RE_IndirectDiffuse )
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
#endif`,eS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cS=`#if defined( USE_POINTS_UV )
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
#endif`,uS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dS=`#if defined( USE_MORPHCOLORS )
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
#endif`,pS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mS=`#ifdef USE_MORPHTARGETS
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
#endif`,gS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_S=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wS=`#ifdef USE_NORMALMAP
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
#endif`,SS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,MS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ES=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,TS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,AS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,US=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,OS=`float getShadowMask() {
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
}`,zS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BS=`#ifdef USE_SKINNING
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
#endif`,HS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VS=`#ifdef USE_SKINNING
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
#endif`,WS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,GS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,YS=`#ifdef USE_TRANSMISSION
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
#endif`,$S=`#ifdef USE_TRANSMISSION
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
#endif`,JS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,QS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eM=`uniform sampler2D t2D;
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
}`,tM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nM=`uniform float backgroundBlurriness;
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
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`#include <common>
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
}`,oM=`#if DEPTH_PACKING == 3200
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
}`,aM=`#define DISTANCE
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
}`,lM=`#define DISTANCE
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
}`,cM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hM=`uniform float scale;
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
}`,fM=`uniform vec3 diffuse;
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
}`,dM=`#include <common>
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#define LAMBERT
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
}`,gM=`#define LAMBERT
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
}`,yM=`#define MATCAP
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
}`,xM=`#define MATCAP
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
}`,vM=`#define NORMAL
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
}`,_M=`#define NORMAL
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
}`,bM=`#define PHONG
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
}`,wM=`#define PHONG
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
}`,SM=`#define STANDARD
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
}`,MM=`#define STANDARD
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
}`,EM=`#define TOON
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
}`,TM=`#define TOON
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
}`,AM=`uniform float size;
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
}`,RM=`uniform vec3 diffuse;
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
}`,CM=`#include <common>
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
}`,IM=`uniform vec3 color;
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
}`,PM=`uniform float rotation;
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
}`,LM=`uniform vec3 diffuse;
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
}`,ii={alphahash_fragment:ew,alphahash_pars_fragment:tw,alphamap_fragment:nw,alphamap_pars_fragment:iw,alphatest_fragment:sw,alphatest_pars_fragment:rw,aomap_fragment:ow,aomap_pars_fragment:aw,batching_pars_vertex:lw,batching_vertex:cw,begin_vertex:uw,beginnormal_vertex:hw,bsdfs:fw,iridescence_fragment:dw,bumpmap_pars_fragment:pw,clipping_planes_fragment:mw,clipping_planes_pars_fragment:gw,clipping_planes_pars_vertex:yw,clipping_planes_vertex:xw,color_fragment:vw,color_pars_fragment:_w,color_pars_vertex:bw,color_vertex:ww,common:Sw,defaultnormal_vertex:Mw,displacementmap_pars_vertex:Ew,displacementmap_vertex:Tw,emissivemap_fragment:Aw,emissivemap_pars_fragment:Rw,colorspace_fragment:Cw,colorspace_pars_fragment:Iw,envmap_fragment:Pw,envmap_common_pars_fragment:Lw,envmap_pars_fragment:Dw,envmap_pars_vertex:Nw,envmap_physical_pars_fragment:Gw,envmap_vertex:kw,fog_vertex:Uw,fog_pars_vertex:Fw,fog_fragment:Ow,fog_pars_fragment:zw,gradientmap_pars_fragment:Bw,lightmap_pars_fragment:Hw,lights_lambert_fragment:Vw,lights_lambert_pars_fragment:Ww,lights_pars_begin:qw,lights_toon_fragment:Xw,lights_toon_pars_fragment:Yw,lights_phong_fragment:$w,lights_phong_pars_fragment:Jw,lights_physical_fragment:Zw,lights_physical_pars_fragment:Kw,lights_fragment_begin:jw,lights_fragment_maps:Qw,lights_fragment_end:eS,lightprobes_pars_fragment:tS,logdepthbuf_fragment:nS,logdepthbuf_pars_fragment:iS,logdepthbuf_pars_vertex:sS,logdepthbuf_vertex:rS,map_fragment:oS,map_pars_fragment:aS,map_particle_fragment:lS,map_particle_pars_fragment:cS,metalnessmap_fragment:uS,metalnessmap_pars_fragment:hS,morphinstance_vertex:fS,morphcolor_vertex:dS,morphnormal_vertex:pS,morphtarget_pars_vertex:mS,morphtarget_vertex:gS,normal_fragment_begin:yS,normal_fragment_maps:xS,normal_pars_fragment:vS,normal_pars_vertex:_S,normal_vertex:bS,normalmap_pars_fragment:wS,clearcoat_normal_fragment_begin:SS,clearcoat_normal_fragment_maps:MS,clearcoat_pars_fragment:ES,iridescence_pars_fragment:TS,opaque_fragment:AS,packing:RS,premultiplied_alpha_fragment:CS,project_vertex:IS,dithering_fragment:PS,dithering_pars_fragment:LS,roughnessmap_fragment:DS,roughnessmap_pars_fragment:NS,shadowmap_pars_fragment:kS,shadowmap_pars_vertex:US,shadowmap_vertex:FS,shadowmask_pars_fragment:OS,skinbase_vertex:zS,skinning_pars_vertex:BS,skinning_vertex:HS,skinnormal_vertex:VS,specularmap_fragment:WS,specularmap_pars_fragment:qS,tonemapping_fragment:GS,tonemapping_pars_fragment:XS,transmission_fragment:YS,transmission_pars_fragment:$S,uv_pars_fragment:JS,uv_pars_vertex:ZS,uv_vertex:KS,worldpos_vertex:jS,background_vert:QS,background_frag:eM,backgroundCube_vert:tM,backgroundCube_frag:nM,cube_vert:iM,cube_frag:sM,depth_vert:rM,depth_frag:oM,distance_vert:aM,distance_frag:lM,equirect_vert:cM,equirect_frag:uM,linedashed_vert:hM,linedashed_frag:fM,meshbasic_vert:dM,meshbasic_frag:pM,meshlambert_vert:mM,meshlambert_frag:gM,meshmatcap_vert:yM,meshmatcap_frag:xM,meshnormal_vert:vM,meshnormal_frag:_M,meshphong_vert:bM,meshphong_frag:wM,meshphysical_vert:SM,meshphysical_frag:MM,meshtoon_vert:EM,meshtoon_frag:TM,points_vert:AM,points_frag:RM,shadow_vert:CM,shadow_frag:IM,sprite_vert:PM,sprite_frag:LM},Vh=class extends qs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new uu(5,5,5),r=new fs({name:"CubemapFromEquirect",uniforms:$l(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gs,blending:Gl});r.uniforms.tEquirect.value=t;let o=new wt(s,r),c=t.minFilter;return t.minFilter===no&&(t.minFilter=ss),new fu(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},j0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fu(1,10,null),this._boxMesh=new wt(new uu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Sa||e.mapping===ll?(this._cubemapMaterial===null&&(this._cubemapMaterial=iv(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nv(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Q0(n,e,t){return new Vh(n,{minFilter:no,generateMipmaps:e,type:bo,colorSpace:Hl,depthBuffer:t})}function xu(n,e,t){return new fs({name:n,uniforms:e,vertexShader:ii.cube_vert,fragmentShader:t,side:Gs,blending:Gl,depthTest:!1,depthWrite:!1})}function nv(n){return xu(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function iv(n){return xu(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var DM=256,sv=256,NM=512,zg=class{constructor(e){this._cubeMapGenerator=new j0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(J0(6/r),16),DM),c=Math.min(2*o,sv),l=2/c,h=2/o,g=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Q0(o,!1,!1),i.texture.minFilter=ss);let y=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=kM());let p=this._blurMaterial.uniforms;return p.envMap.value=y.texture,p.falloff.value=-.5/(g*g),p.level.value=Math.log2(y.width/c),p.sourceSize.value=c,p.radius.value=o>16?Math.ceil(4*g/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Sa||e.mapping===ll?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(J0(s),sv),NM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Q0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function kM(){return xu("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Qt={common:{diffuse:{value:new yi(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xn},alphaMap:{value:null},alphaMapTransform:{value:new Xn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xn}},envmap:{envMap:{value:null},envMapRotation:{value:new Xn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xn},normalScale:{value:new ti(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yi(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new yi(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xn},alphaTest:{value:0},uvTransform:{value:new Xn}},sprite:{diffuse:{value:new yi(16777215)},opacity:{value:1},center:{value:new ti(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xn},alphaMap:{value:null},alphaMapTransform:{value:new Xn},alphaTest:{value:0}}},Xo={basic:{uniforms:js([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.fog]),vertexShader:ii.meshbasic_vert,fragmentShader:ii.meshbasic_frag},lambert:{uniforms:js([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new yi(0)},envMapIntensity:{value:1}}]),vertexShader:ii.meshlambert_vert,fragmentShader:ii.meshlambert_frag},phong:{uniforms:js([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new yi(0)},specular:{value:new yi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ii.meshphong_vert,fragmentShader:ii.meshphong_frag},standard:{uniforms:js([Qt.common,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.roughnessmap,Qt.metalnessmap,Qt.fog,Qt.lights,{emissive:{value:new yi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ii.meshphysical_vert,fragmentShader:ii.meshphysical_frag},toon:{uniforms:js([Qt.common,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.gradientmap,Qt.fog,Qt.lights,{emissive:{value:new yi(0)}}]),vertexShader:ii.meshtoon_vert,fragmentShader:ii.meshtoon_frag},matcap:{uniforms:js([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,{matcap:{value:null}}]),vertexShader:ii.meshmatcap_vert,fragmentShader:ii.meshmatcap_frag},points:{uniforms:js([Qt.points,Qt.fog]),vertexShader:ii.points_vert,fragmentShader:ii.points_frag},dashed:{uniforms:js([Qt.common,Qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ii.linedashed_vert,fragmentShader:ii.linedashed_frag},depth:{uniforms:js([Qt.common,Qt.displacementmap]),vertexShader:ii.depth_vert,fragmentShader:ii.depth_frag},normal:{uniforms:js([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,{opacity:{value:1}}]),vertexShader:ii.meshnormal_vert,fragmentShader:ii.meshnormal_frag},sprite:{uniforms:js([Qt.sprite,Qt.fog]),vertexShader:ii.sprite_vert,fragmentShader:ii.sprite_frag},background:{uniforms:{uvTransform:{value:new Xn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ii.background_vert,fragmentShader:ii.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xn}},vertexShader:ii.backgroundCube_vert,fragmentShader:ii.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ii.cube_vert,fragmentShader:ii.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ii.equirect_vert,fragmentShader:ii.equirect_frag},distance:{uniforms:js([Qt.common,Qt.displacementmap,{referencePosition:{value:new de},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ii.distance_vert,fragmentShader:ii.distance_frag},shadow:{uniforms:js([Qt.lights,Qt.fog,{color:{value:new yi(0)},opacity:{value:1}}]),vertexShader:ii.shadow_vert,fragmentShader:ii.shadow_frag}};Xo.physical={uniforms:js([Xo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xn},clearcoatNormalScale:{value:new ti(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xn},sheen:{value:0},sheenColor:{value:new yi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xn},transmissionSamplerSize:{value:new ti},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xn},attenuationDistance:{value:0},attenuationColor:{value:new yi(0)},specularColor:{value:new yi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xn},anisotropyVector:{value:new ti},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xn}}]),vertexShader:ii.meshphysical_vert,fragmentShader:ii.meshphysical_frag};var Z0={r:0,b:0,g:0},UM=new $n,Mv=new Xn;Mv.set(-1,0,0,0,1,0,0,0,1);function FM(n,e,t,i,s,r){let o=new yi(0),c=s===!0?0:1,l,h,g=null,y=0,p=null,x=new WeakMap,v=null;function T(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let d=M.mapping;(d===Sa||d===ll||d===Ph||d===Lh)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(A):M=e.get(M)}return M}function f(A){let M=A.background,d=x.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},x.set(A,d));let b=A.backgroundBlurriness;if(d.texture!==M||d.version!==M.pmremVersion||d.blurriness!==b){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;v===null&&(v=new zg(n)),d.renderTarget=v.fromTexture(M,b,d.renderTarget),d.texture!==M&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),M.addEventListener("dispose",d.onTextureDispose),d.texture=M),d.version=M.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function m(A){let M=!1,d=T(A);d===null?E(o,c):d&&d.isColor&&(E(d,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,M){let d=T(M);d&&d.isCubeTexture?(h===void 0&&(h=new wt(new uu(1,1,1),new fs({name:"BackgroundCubeMaterial",uniforms:$l(Xo.backgroundCube.uniforms),vertexShader:Xo.backgroundCube.vertexShader,fragmentShader:Xo.backgroundCube.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=d,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(UM.makeRotationFromEuler(M.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Mv),h.material.toneMapped=ui.getTransfer(d.colorSpace)!==ki,(g!==d||y!==d.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,g=d,y=d.version,p=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new wt(new Yi(2,2),new fs({name:"BackgroundMaterial",uniforms:$l(Xo.background.uniforms),vertexShader:Xo.background.vertexShader,fragmentShader:Xo.background.fragmentShader,side:al,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ui.getTransfer(d.colorSpace)!==ki,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(g!==d||y!==d.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,g=d,y=d.version,p=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,M){A.getRGB(Z0,Rg(n)),t.buffers.color.setClear(Z0.r,Z0.g,Z0.b,M,r)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),c=M,E(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,E(o,c)},render:m,addToRenderList:_,dispose:S}}function OM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function c(I,D,P,C,F){let Y=!1,H=y(I,C,P,D);r!==H&&(r=H,h(r.object)),Y=x(I,C,P,F),Y&&v(I,C,P,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,S(I,D,P,C),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function h(I){return n.bindVertexArray(I)}function g(I){return n.deleteVertexArray(I)}function y(I,D,P,C){let F=C.wireframe===!0,Y=i[D.id];Y===void 0&&(Y={},i[D.id]=Y);let H=I.isInstancedMesh===!0?I.id:0,q=Y[H];q===void 0&&(q={},Y[H]=q);let z=q[P.id];z===void 0&&(z={},q[P.id]=z);let O=z[F];return O===void 0&&(O=p(l()),z[F]=O),O}function p(I){let D=[],P=[],C=[];for(let F=0;F<t;F++)D[F]=0,P[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:C,object:I,attributes:{},index:null}}function x(I,D,P,C){let F=r.attributes,Y=D.attributes,H=0,q=P.getAttributes();for(let z in q)if(q[z].location>=0){let $=F[z],V=Y[z];if(V===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),$===void 0||$.attribute!==V||V&&$.data!==V.data)return!0;H++}return r.attributesNum!==H||r.index!==C}function v(I,D,P,C){let F={},Y=D.attributes,H=0,q=P.getAttributes();for(let z in q)if(q[z].location>=0){let $=Y[z];$===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&($=I.instanceColor));let V={};V.attribute=$,$&&$.data&&(V.data=$.data),F[z]=V,H++}r.attributes=F,r.attributesNum=H,r.index=C}function T(){let I=r.newAttributes;for(let D=0,P=I.length;D<P;D++)I[D]=0}function f(I){m(I,0)}function m(I,D){let P=r.newAttributes,C=r.enabledAttributes,F=r.attributeDivisors;P[I]=1,C[I]===0&&(n.enableVertexAttribArray(I),C[I]=1),F[I]!==D&&(n.vertexAttribDivisor(I,D),F[I]=D)}function _(){let I=r.newAttributes,D=r.enabledAttributes;for(let P=0,C=D.length;P<C;P++)D[P]!==I[P]&&(n.disableVertexAttribArray(P),D[P]=0)}function E(I,D,P,C,F,Y,H){H===!0?n.vertexAttribIPointer(I,D,P,F,Y):n.vertexAttribPointer(I,D,P,C,F,Y)}function S(I,D,P,C){T();let F=C.attributes,Y=P.getAttributes(),H=D.defaultAttributeValues;for(let q in Y){let z=Y[q];if(z.location>=0){let O=F[q];if(O===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(O=I.instanceColor)),O!==void 0){let $=O.normalized,V=O.itemSize,Q=e.get(O);if(Q===void 0)continue;let X=Q.buffer,he=Q.type,fe=Q.bytesPerElement,u=he===n.INT||he===n.UNSIGNED_INT||O.gpuType===d0;if(O.isInterleavedBufferAttribute){let j=O.data,Be=j.isInterleavedBuffer===!0?j.stride:j.itemSize,He=O.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let We=0;We<z.locationSize;We++)m(z.location+We,j.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let We=0;We<z.locationSize;We++)f(z.location+We);n.bindBuffer(n.ARRAY_BUFFER,X);for(let We=0;We<z.locationSize;We++)E(z.location+We,V/z.locationSize,he,$,Be*fe,(He+V/z.locationSize*We)*fe,u)}else{if(O.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)m(z.location+j,O.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let j=0;j<z.locationSize;j++)f(z.location+j);n.bindBuffer(n.ARRAY_BUFFER,X);for(let j=0;j<z.locationSize;j++)E(z.location+j,V/z.locationSize,he,$,V*fe,V/z.locationSize*j*fe,u)}}else if(H!==void 0){let $=H[q];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(z.location,$);break;case 3:n.vertexAttrib3fv(z.location,$);break;case 4:n.vertexAttrib4fv(z.location,$);break;default:n.vertexAttrib1fv(z.location,$)}}}}_()}function A(){L();for(let I in i){let D=i[I];for(let P in D){let C=D[P];for(let F in C){let Y=C[F];for(let H in Y)g(Y[H].object),delete Y[H];delete C[F]}}delete i[I]}}function M(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let P in D){let C=D[P];for(let F in C){let Y=C[F];for(let H in Y)g(Y[H].object),delete Y[H];delete C[F]}}delete i[I.id]}function d(I){for(let D in i){let P=i[D];for(let C in P){let F=P[C];if(F[I.id]===void 0)continue;let Y=F[I.id];for(let H in Y)g(Y[H].object),delete Y[H];delete F[I.id]}}}function b(I){for(let D in i){let P=i[D],C=I.isInstancedMesh===!0?I.id:0,F=P[C];if(F!==void 0){for(let Y in F){let H=F[Y];for(let q in H)g(H[q].object),delete H[q];delete F[Y]}delete P[C],Object.keys(P).length===0&&delete i[D]}}}function L(){R(),o=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:T,enableAttribute:f,disableUnusedAttributes:_}}function zM(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,g){g!==0&&(n.drawArraysInstanced(i,l,h,g),t.update(h,i,g))}function c(l,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,g);let p=0;for(let x=0;x<g;x++)p+=h[x];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function BM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==hr&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(d){let b=d===bo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Ur&&d!==Fr&&!b&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",g=l(h);g!==h&&(Vn("WebGLRenderer:",h,"not supported, using",g,"instead."),h=g);let y=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&y===!1;t.reversedDepthBuffer===!0&&y===!1&&Vn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&y===!0&&Vn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:y,maxTextures:x,maxVertexTextures:v,maxTextureSize:T,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:S,maxSamples:A,samples:M}}function HM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new vo,c=new Xn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(y,p){let x=y.length!==0||p||i!==0||s;return s=p,i=y.length,x},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(y,p){t=g(y,p,0)},this.setState=function(y,p,x){let v=y.clippingPlanes,T=y.clipIntersection,f=y.clipShadows,m=n.get(y);if(!s||v===null||v.length===0||r&&!f)r?g(null):h();else{let _=r?0:i,E=_*4,S=m.clippingState||null;l.value=S,S=g(v,p,E,x);for(let A=0;A!==E;++A)S[A]=t[A];m.clippingState=S,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function g(y,p,x,v){let T=y!==null?y.length:0,f=null;if(T!==0){if(f=l.value,v!==!0||f===null){let m=x+T*4,_=p.matrixWorldInverse;c.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,S=x;E!==T;++E,S+=4)o.copy(y[E]).applyMatrix4(_,c),o.normal.toArray(f,S),f[S+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,f}}var rv=256,VM=3,WM=20,Ev=256,Tv=16,qM=3,GM=new de,XM=new yi,ep=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new j0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:c=GM}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);let y=l.autoClear,p=l.autoClearColor,x=l.autoClearDepth,v=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(XM));let f=new fu(i,s,g);return f.position.copy(c),f.update(l,e),l.autoClear=y,l.autoClearColor=p,l.autoClearDepth=x,l.autoClearStencil=v,e.background=T,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rv,J0(e))}_fromTexture(e,t){e.mapping===Sa||e.mapping===ll?this._setSize(e.image.length===0?rv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Q0(e,!1,!1),i=Math.log2(e)-VM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Q0(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=YM(),this._integrationMaterial=$M());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tv);for(let o=0;o<=i;o++){let c=n.lodToRoughness(o,i);if(o>i-qM)r.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=c>0?Math.log2(t)+.5*Math.log2(6/(Ev*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=JM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function YM(){return xu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ev}u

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
	`)}function $M(){return xu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tv}},`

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
	`)}function JM(){return xu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${WM}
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
	`)}function ZM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,x=!1){return p==null?null:x?o(p):r(p)}function r(p){if(p&&p.isTexture){let x=p.mapping;if(x===Ph||x===Lh)if(e.has(p)){let v=e.get(p).texture;return c(v,p.mapping)}else{let v=p.image;if(v&&v.height>0){let T=new Vh(v.height);return T.fromEquirectangularTexture(n,p),e.set(p,T),p.addEventListener("dispose",h),c(T.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let x=p.mapping,v=x===Ph||x===Lh,T=x===Sa||x===ll;if(v||T){let f=t.get(p),m=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return i===null&&(i=new ep(n)),f=v?i.fromEquirectangular(p,f):i.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),f.texture;if(f!==void 0)return f.texture;{let _=p.image;return v&&_&&_.height>0||T&&_&&l(_)?(i===null&&(i=new ep(n)),f=v?i.fromEquirectangular(p):i.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),p.addEventListener("dispose",g),f.texture):null}}}return p}function c(p,x){return x===Ph?p.mapping=Sa:x===Lh&&(p.mapping=ll),p}function l(p){let x=0,v=6;for(let T=0;T<v;T++)p[T]!==void 0&&x++;return x===v}function h(p){let x=p.target;x.removeEventListener("dispose",h);let v=e.get(x);v!==void 0&&(e.delete(x),v.dispose())}function g(p){let x=p.target;x.removeEventListener("dispose",g);let v=t.get(x);v!==void 0&&(t.delete(x),v.dispose())}function y(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:y}}function KM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Bo("WebGLRenderer: "+i+" extension not supported."),s}}}function jM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function c(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let f in v.attributes)e.remove(v.attributes[f]);v.removeEventListener("dispose",c),delete s[v.id],o.unregister(v);let T=r.get(v);T&&(e.remove(T),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function h(v,T){return s[T.id]!==void 0||(T.addEventListener("dispose",c),s[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function g(v){let T=v.attributes;for(let f in T)e.update(T[f],n.ARRAY_BUFFER)}function y(v){let T=v.index,f=v.attributes.position,m=0;if(f===void 0)return;let _=T!==null?T.count:f.count-1,E=f.count>=65535?xh:yh,S=new E(Math.ceil(_/3)*6,1),A=S.array;if(T!==null){let d=T.array;m=T.version;for(let b=0,L=0;b<_;b+=3){let R=d[b+0],I=d[b+1],D=d[b+2];A[L++]=R,A[L++]=I,A[L++]=I,A[L++]=D,A[L++]=D,A[L++]=R}}else{m=f.version;for(let d=0,b=0;d<_;d+=3){let L=d+0,R=d+1,I=d+2;A[b++]=L,A[b++]=R,A[b++]=R,A[b++]=I,A[b++]=I,A[b++]=L}}S.version=m;let M=r.get(v);M&&e.remove(M),r.set(v,S)}function p(v){let T=r.get(v);if(T){let f=v.index;f!==null&&T.version<f.version&&y(v)}else y(v);return r.get(v)}function x(){for(let v in s){let T=s[v].deref();T!==void 0&&l(T)}}return{get:h,update:g,getWireframeAttribute:p,dispose:x}}function QM(n,e,t){let i;function s(y){i=y}let r,o;function c(y){r=y.type,o=y.bytesPerElement}function l(y,p){n.drawElements(i,p,r,y*o),t.update(p,i,1)}function h(y,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,y*o,x),t.update(p,i,x))}function g(y,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,y,0,x);let T=0;for(let f=0;f<x;f++)T+=p[f];t.update(T,i,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=h,this.renderMultiDraw=g}function e3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=c*(r/3);break;case n.LINES:t.lines+=c*(r/2);break;case n.LINE_STRIP:t.lines+=c*(r-1);break;case n.LINE_LOOP:t.lines+=c*r;break;case n.POINTS:t.points+=c*r;break;default:On("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function t3(n,e,t){let i=new WeakMap,s=new Pi;function r(o,c,l){let h=o.morphTargetInfluences,g=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,y=g!==void 0?g.length:0,p=i.get(c);if(p===void 0||p.count!==y){let L=function(){d.dispose(),i.delete(c),c.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();let x=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,T=c.morphAttributes.color!==void 0,f=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],_=c.morphAttributes.color||[],E=0;x===!0&&(E=1),v===!0&&(E=2),T===!0&&(E=3);let S=c.attributes.position.count*E,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*A*4*y),d=new ph(M,S,A,y);d.type=Fr,d.needsUpdate=!0;let b=E*4;for(let R=0;R<y;R++){let I=f[R],D=m[R],P=_[R],C=S*A*4*R;for(let F=0;F<I.count;F++){let Y=F*b;x===!0&&(s.fromBufferAttribute(I,F),M[C+Y+0]=s.x,M[C+Y+1]=s.y,M[C+Y+2]=s.z,M[C+Y+3]=0),v===!0&&(s.fromBufferAttribute(D,F),M[C+Y+4]=s.x,M[C+Y+5]=s.y,M[C+Y+6]=s.z,M[C+Y+7]=0),T===!0&&(s.fromBufferAttribute(P,F),M[C+Y+8]=s.x,M[C+Y+9]=s.y,M[C+Y+10]=s.z,M[C+Y+11]=P.itemSize===4?s.w:1)}}p={count:y,texture:d,size:new ti(S,A)},i.set(c,p),c.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let T=0;T<h.length;T++)x+=h[T];let v=c.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function n3(n,e,t,i,s){let r=new WeakMap;function o(h){let g=s.render.frame,y=h.geometry,p=e.get(h,y);if(r.get(p)!==g&&(e.update(p),r.set(p,g)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==g&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,g))),h.isSkinnedMesh){let x=h.skeleton;r.get(x)!==g&&(x.update(),r.set(x,g))}return p}function c(){r=new WeakMap}function l(h){let g=h.target;g.removeEventListener("dispose",l),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:c}}var i3={[og]:"LINEAR_TONE_MAPPING",[ag]:"REINHARD_TONE_MAPPING",[lg]:"CINEON_TONE_MAPPING",[cg]:"ACES_FILMIC_TONE_MAPPING",[hg]:"AGX_TONE_MAPPING",[fg]:"NEUTRAL_TONE_MAPPING",[ug]:"CUSTOM_TONE_MAPPING"};function s3(n,e,t,i,s,r){let o=new qs(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,h=null,g=new Zi;g.setAttribute("position",new hs([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new hs([0,2,0,0,2,0],2));let y=new Yd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new wt(g,y),x=new o0(-1,1,1,-1,0,1),v=null,T=null,f=!1,m,_=null,E=[],S=!1,A=performance.now();this.setSize=function(M,d){o.setSize(M,d),c!==null&&c.setSize(M,d),l!==null&&l.setSize(M,d);for(let b=0;b<E.length;b++){let L=E[b];L.setSize&&L.setSize(M,d)}},this.setEffects=function(M){E=M,S=E.length>0&&E[0].isRenderPass===!0;let d=o.width,b=o.height;E.length>0&&c===null&&(c=new qs(d,b,{type:bo,depthBuffer:!1,stencilBuffer:!1}),l=new qs(d,b,{type:bo,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&E.some(R=>R.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&h===null&&(h=new wa(d,b),r===!0&&(h.format=qo,h.type=Yl)),o.dispose(),o.depthTexture=L?h:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let R=0;R<E.length;R++){let I=E[R];I.setSize&&I.setSize(d,b),L&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(h)}},this.begin=function(M,d){if(f||M.toneMapping===Wo&&E.length===0)return!1;if(_=d,d!==null){let b=d.width,L=d.height;(o.width!==b||o.height!==L)&&this.setSize(b,L)}return S===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Wo,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=m,f=!0;let d=performance.now(),b=(d-A)/1e3;A=d;let L=o,R=c;for(let I=0;I<E.length;I++){let D=E[I];D.enabled!==!1&&(D.render(M,R,L,b),D.needsSwap!==!1&&(L=R,R=R===c?l:c))}if(v!==M.outputColorSpace||T!==M.toneMapping){v=M.outputColorSpace,T=M.toneMapping,y.defines={},ui.getTransfer(v)===ki&&(y.defines.SRGB_TRANSFER="");let I=i3[T];I&&(y.defines[I]=""),y.needsUpdate=!0}y.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(_),M.render(p,x),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),g.dispose(),y.dispose()}}var Av=new ur,Rv=new wa(1,1),Cv=new _h(1),Iv=new ph,Pv=new Vd,Lv=new vh,ov=[],av=[],lv=new Float32Array(16),cv=new Float32Array(9),uv=new Float32Array(4);function vu(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ov[s];if(r===void 0&&(r=new Float32Array(s),ov[s]=r),e!==0){i.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,n[o].toArray(r,c)}return r}function As(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rs(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function np(n,e){let t=av[e];t===void 0&&(t=new Int32Array(e),av[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function r3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function o3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(As(t,e))return;n.uniform2fv(this.addr,e),Rs(t,e)}}function a3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(As(t,e))return;n.uniform3fv(this.addr,e),Rs(t,e)}}function l3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(As(t,e))return;n.uniform4fv(this.addr,e),Rs(t,e)}}function c3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(As(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rs(t,e)}else{if(As(t,i))return;uv.set(i),n.uniformMatrix2fv(this.addr,!1,uv),Rs(t,i)}}function u3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(As(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rs(t,e)}else{if(As(t,i))return;cv.set(i),n.uniformMatrix3fv(this.addr,!1,cv),Rs(t,i)}}function h3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(As(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rs(t,e)}else{if(As(t,i))return;lv.set(i),n.uniformMatrix4fv(this.addr,!1,lv),Rs(t,i)}}function f3(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function d3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(As(t,e))return;n.uniform2iv(this.addr,e),Rs(t,e)}}function p3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(As(t,e))return;n.uniform3iv(this.addr,e),Rs(t,e)}}function m3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(As(t,e))return;n.uniform4iv(this.addr,e),Rs(t,e)}}function g3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function y3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(As(t,e))return;n.uniform2uiv(this.addr,e),Rs(t,e)}}function x3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(As(t,e))return;n.uniform3uiv(this.addr,e),Rs(t,e)}}function v3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(As(t,e))return;n.uniform4uiv(this.addr,e),Rs(t,e)}}function ip(n){return n.version===0&&(n.compareFunction=Mg,n.needsUpdate=!0),n}function _3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ip(Rv):r=Av,t.setTexture2D(e||r,s)}function b3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pv,s)}function w3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ip(Cv):r=Lv,t.setTextureCube(e||r,s)}function S3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Iv,s)}function M3(n){switch(n){case 5126:return r3;case 35664:return o3;case 35665:return a3;case 35666:return l3;case 35674:return c3;case 35675:return u3;case 35676:return h3;case 5124:case 35670:return f3;case 35667:case 35671:return d3;case 35668:case 35672:return p3;case 35669:case 35673:return m3;case 5125:return g3;case 36294:return y3;case 36295:return x3;case 36296:return v3;case 35678:case 36198:case 36298:case 36306:case 35682:return _3;case 35679:case 36299:case 36307:return b3;case 35680:case 36300:case 36308:case 36293:return w3;case 36289:case 36303:case 36311:case 36292:return S3}}function E3(n,e){n.uniform1fv(this.addr,e)}function T3(n,e){let t=vu(e,this.size,2);n.uniform2fv(this.addr,t)}function A3(n,e){let t=vu(e,this.size,3);n.uniform3fv(this.addr,t)}function R3(n,e){let t=vu(e,this.size,4);n.uniform4fv(this.addr,t)}function C3(n,e){let t=vu(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function I3(n,e){let t=vu(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function P3(n,e){let t=vu(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function L3(n,e){n.uniform1iv(this.addr,e)}function D3(n,e){n.uniform2iv(this.addr,e)}function N3(n,e){n.uniform3iv(this.addr,e)}function k3(n,e){n.uniform4iv(this.addr,e)}function U3(n,e){n.uniform1uiv(this.addr,e)}function F3(n,e){n.uniform2uiv(this.addr,e)}function O3(n,e){n.uniform3uiv(this.addr,e)}function z3(n,e){n.uniform4uiv(this.addr,e)}function B3(n,e,t){let i=this.cache,s=e.length,r=np(t,s);As(i,r)||(n.uniform1iv(this.addr,r),Rs(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ip(Rv):o=Av;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||o,r[c])}function H3(n,e,t){let i=this.cache,s=e.length,r=np(t,s);As(i,r)||(n.uniform1iv(this.addr,r),Rs(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pv,r[o])}function V3(n,e,t){let i=this.cache,s=e.length,r=np(t,s);As(i,r)||(n.uniform1iv(this.addr,r),Rs(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ip(Cv):o=Lv;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||o,r[c])}function W3(n,e,t){let i=this.cache,s=e.length,r=np(t,s);As(i,r)||(n.uniform1iv(this.addr,r),Rs(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Iv,r[o])}function q3(n){switch(n){case 5126:return E3;case 35664:return T3;case 35665:return A3;case 35666:return R3;case 35674:return C3;case 35675:return I3;case 35676:return P3;case 5124:case 35670:return L3;case 35667:case 35671:return D3;case 35668:case 35672:return N3;case 35669:case 35673:return k3;case 5125:return U3;case 36294:return F3;case 36295:return O3;case 36296:return z3;case 35678:case 36198:case 36298:case 36306:case 35682:return B3;case 35679:case 36299:case 36307:return H3;case 35680:case 36300:case 36308:case 36293:return V3;case 36289:case 36303:case 36311:case 36292:return W3}}var Bg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=M3(t.type)}},Hg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q3(t.type)}},Vg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(e,t[c.id],i)}}},Fg=/(\w+)(\])?(\[|\.)?/g;function hv(n,e){n.seq.push(e),n.map[e.id]=e}function G3(n,e,t){let i=n.name,s=i.length;for(Fg.lastIndex=0;;){let r=Fg.exec(i),o=Fg.lastIndex,c=r[1],l=r[2]==="]",h=r[3];if(l&&(c=c|0),h===void 0||h==="["&&o+2===s){hv(t,h===void 0?new Bg(c,n,e):new Hg(c,n,e));break}else{let y=t.map[c];y===void 0&&(y=new Vg(c),hv(t,y)),t=y}}}var yu=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let c=e.getActiveUniform(t,o),l=e.getUniformLocation(t,c.name);G3(c,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let c=t[r],l=i[c.id];l.needsUpdate!==!1&&c.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function fv(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var X3=37297,Y3=0;function $3(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let c=o+1;i.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}var dv=new Xn;function J3(n){ui._getMatrix(dv,ui.workingColorSpace,n);let e=`mat3( ${dv.elements.map(t=>t.toFixed(4))} )`;switch(ui.getTransfer(n)){case fh:return[e,"LinearTransferOETF"];case ki:return[e,"sRGBTransferOETF"];default:return Vn("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function pv(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$3(n.getShaderSource(e),c)}else return r}function Z3(n,e){let t=J3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K3={[og]:"Linear",[ag]:"Reinhard",[lg]:"Cineon",[cg]:"ACESFilmic",[hg]:"AgX",[fg]:"Neutral",[ug]:"Custom"};function j3(n,e){let t=K3[e];return t===void 0?(Vn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var K0=new de;function Q3(){ui.getLuminanceCoefficients(K0);let n=K0.x.toFixed(4),e=K0.y.toFixed(4),t=K0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hh).join(`
`)}function tE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:c}}return t}function Hh(n){return n!==""}function mv(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wg(n){return n.replace(iE,sE)}function sE(n,e){let t=ii[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wg(t)}var rE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yv(n){return n.replace(rE,oE)}function oE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var aE={[Ch]:"SHADOWMAP_TYPE_PCF",[du]:"SHADOWMAP_TYPE_VSM"};function lE(n){return aE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cE={[ll]:"ENVMAP_MODE_REFRACTION"};function uE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hE={[rg]:"ENVMAP_BLENDING_MULTIPLY",[Ux]:"ENVMAP_BLENDING_MIX",[Fx]:"ENVMAP_BLENDING_ADD"};function fE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hE[n.combine]||"ENVMAP_BLENDING_NONE"}function dE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,c=t.fragmentShader,l=lE(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=uE(t),y=fE(t),p=eE(t),x=tE(r),v=s.createProgram(),T,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Hh).join(`
`),T.length>0&&(T+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Hh).join(`
`),f.length>0&&(f+=`
`)):(T=[xv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hh).join(`
`),f=[xv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMap?"#define "+y:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wo?"#define TONE_MAPPING":"",t.toneMapping!==Wo?ii.tonemapping_pars_fragment:"",t.toneMapping!==Wo?j3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ii.colorspace_pars_fragment,Z3("linearToOutputTexel",t.outputColorSpace),Q3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hh).join(`
`)),o=Wg(o),o=mv(o,t),o=gv(o,t),c=Wg(c),c=mv(c,t),c=gv(c,t),o=yv(o),c=yv(c),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,T=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,f=["#define varying in",t.glslVersion===Eg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=m+T+o,E=m+f+c,S=fv(s,s.VERTEX_SHADER,_),A=fv(s,s.FRAGMENT_SHADER,E);s.attachShader(v,S),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(R){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(v)||"",D=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(A)||"",C=I.trim(),F=D.trim(),Y=P.trim(),H=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,S,A);else{let z=pv(s,S,"vertex"),O=pv(s,A,"fragment");On("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+z+`
`+O)}else C!==""?Vn("WebGLProgram: Program Info Log:",C):(F===""||Y==="")&&(q=!1);q&&(R.diagnostics={runnable:H,programLog:C,vertexShader:{log:F,prefix:T},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(S),s.deleteShader(A),d=new yu(s,v),b=nE(s,v)}let d;this.getUniforms=function(){return d===void 0&&M(this),d};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(v,X3)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=A,this}var pE=0,qg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gg(e),t.set(e,i)),i}},Gg=class{constructor(e){this.id=pE++,this.code=e,this.usedTimes=0}};function mE(n){return n===cl||n===Fh||n===Oh}function gE(n,e,t,i,s,r){let o=new mh,c=new qg,l=new Set,h=[],g=new Map,y=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(d){return l.add(d),d===0?"uv":`uv${d}`}function v(d,b,L,R,I,D){let P=R.fog,C=I.geometry,F=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,Y=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,H=e.get(d.envMap||F,Y),q=p[d.type],z=i.precision;d.precision!==null&&(z=i.getMaxPrecision(d.precision),z!==d.precision&&Vn("WebGLProgram.getParameters:",d.precision,"not supported, using",z,"instead."));let O=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,$=O!==void 0?O.length:0,V=0;C.morphAttributes.position!==void 0&&(V=1),C.morphAttributes.normal!==void 0&&(V=2),C.morphAttributes.color!==void 0&&(V=3);let Q,X,he,fe;if(q){let ct=Xo[q];Q=ct.vertexShader,X=ct.fragmentShader}else{Q=d.vertexShader,X=d.fragmentShader;let ct=c.getVertexShaderStage(d),Vt=c.getFragmentShaderStage(d);c.update(d,ct,Vt),he=ct.id,fe=Vt.id}let u=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),Be=I.isInstancedMesh===!0,He=I.isBatchedMesh===!0,We=!!d.map,tt=!!d.matcap,rt=!!H,pt=rt&&H.isPMREMTexture===!0,mt=!!d.aoMap,Ge=!!d.lightMap,be=!!d.bumpMap&&d.wireframe===!1,Ee=!!d.normalMap,at=!!d.displacementMap,Ne=!!d.emissiveMap,Ae=!!d.metalnessMap,ke=!!d.roughnessMap,nt=d.anisotropy>0,te=d.clearcoat>0,Ut=d.diffuseRoughness>0,Yt=d.dispersion>0,en=d.retroreflectivity>0,Ze=d.iridescence>0,qe=d.sheen>0,Me=d.transmission>0,Fe=nt&&!!d.anisotropyMap,k=te&&!!d.clearcoatMap,a=te&&!!d.clearcoatNormalMap,ue=te&&!!d.clearcoatRoughnessMap,B=Ut&&!!d.diffuseRoughnessMap,ee=Ze&&!!d.iridescenceMap,ae=Ze&&!!d.iridescenceThicknessMap,le=qe&&!!d.sheenColorMap,Z=qe&&!!d.sheenRoughnessMap,re=!!d.specularMap,Ce=!!d.specularColorMap,Pe=!!d.specularIntensityMap,N=Me&&!!d.transmissionMap,ge=Me&&!!d.thicknessMap,De=!!d.gradientMap,Ue=!!d.alphaMap,Je=d.alphaTest>0,Qe=!!d.alphaHash,dt=!!d.extensions,Xe=Wo;d.toneMapped&&(u===null||u.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let qt=pt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,bt={shaderID:q,shaderType:d.type,shaderName:d.name,vertexShader:Q,fragmentShader:X,defines:d.defines,customVertexShaderID:he,customFragmentShaderID:fe,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:z,batching:He,batchingColor:He&&I._colorsTexture!==null,instancing:Be,instancingColor:Be&&I.instanceColor!==null,instancingMorph:Be&&I.morphTexture!==null,outputColorSpace:u===null?n.outputColorSpace:u.isXRRenderTarget===!0?u.texture.colorSpace:ui.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:We,matcap:tt,envMap:rt,envMapMode:rt&&H.mapping,envMapPMREM:pt,envMapMaxLod:pt?qt.length-1:null,envMapSize:pt?qt[0].width:null,aoMap:mt,lightMap:Ge,bumpMap:be,normalMap:Ee,displacementMap:at,emissiveMap:Ne,normalMapObjectSpace:Ee&&d.normalMapType===Bx,normalMapTangentSpace:Ee&&d.normalMapType===bg,packedNormalMap:Ee&&d.normalMapType===bg&&mE(d.normalMap.format),metalnessMap:Ae,roughnessMap:ke,anisotropy:nt,anisotropyMap:Fe,clearcoat:te,clearcoatMap:k,clearcoatNormalMap:a,clearcoatRoughnessMap:ue,diffuseRoughness:Ut,diffuseRoughnessMap:B,dispersion:Yt,retroreflection:en,iridescence:Ze,iridescenceMap:ee,iridescenceThicknessMap:ae,sheen:qe,sheenColorMap:le,sheenRoughnessMap:Z,specularMap:re,specularColorMap:Ce,specularIntensityMap:Pe,transmission:Me,transmissionMap:N,thicknessMap:ge,gradientMap:De,opaque:d.transparent===!1&&d.blending===pu&&d.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Je,alphaHash:Qe,combine:d.combine,mapUv:We&&x(d.map.channel),aoMapUv:mt&&x(d.aoMap.channel),lightMapUv:Ge&&x(d.lightMap.channel),bumpMapUv:be&&x(d.bumpMap.channel),normalMapUv:Ee&&x(d.normalMap.channel),displacementMapUv:at&&x(d.displacementMap.channel),emissiveMapUv:Ne&&x(d.emissiveMap.channel),metalnessMapUv:Ae&&x(d.metalnessMap.channel),roughnessMapUv:ke&&x(d.roughnessMap.channel),anisotropyMapUv:Fe&&x(d.anisotropyMap.channel),clearcoatMapUv:k&&x(d.clearcoatMap.channel),clearcoatNormalMapUv:a&&x(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&x(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&x(d.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&x(d.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(d.iridescenceThicknessMap.channel),sheenColorMapUv:le&&x(d.sheenColorMap.channel),sheenRoughnessMapUv:Z&&x(d.sheenRoughnessMap.channel),specularMapUv:re&&x(d.specularMap.channel),specularColorMapUv:Ce&&x(d.specularColorMap.channel),specularIntensityMapUv:Pe&&x(d.specularIntensityMap.channel),transmissionMapUv:N&&x(d.transmissionMap.channel),thicknessMapUv:ge&&x(d.thicknessMap.channel),alphaMapUv:Ue&&x(d.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ee||nt),vertexNormals:!!C.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(We||Ue),fog:!!P,useFog:d.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||C.attributes.normal===void 0&&Ee===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:y,reversedDepthBuffer:j,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:V,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ct=>ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:We&&d.map.isVideoTexture===!0&&ui.getTransfer(d.map.colorSpace)===ki,decodeVideoTextureEmissive:Ne&&d.emissiveMap.isVideoTexture===!0&&ui.getTransfer(d.emissiveMap.colorSpace)===ki,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===to,flipSided:d.side===Gs,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:dt&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&d.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function T(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let L in d.defines)b.push(L),b.push(d.defines[L]);return d.isRawShaderMaterial===!1&&(f(b,d),m(b,d)),b.push(d.customProgramCacheKey),b.join()}function f(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function m(d,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function _(d){let b=p[d.type],L;if(b){let R=Xo[b];L=Qx.clone(R.uniforms)}else L=d.uniforms;return L}function E(d,b){let L=g.get(b);return L!==void 0?++L.usedTimes:(L=new dE(n,b,d,s),h.push(L),g.set(b,L)),L}function S(d){if(--d.usedTimes===0){let b=h.indexOf(d);h[b]=h[h.length-1],h.pop(),g.delete(d.cacheKey),d.destroy()}}function A(d){c.remove(d)}function M(){c.dispose()}return{getParameters:v,getProgramCacheKey:T,getUniforms:_,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:M}}function yE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function s(o,c,l){n.get(o)[c]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function xE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function vv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _v(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function c(p,x,v,T,f,m){let _=n[e];return _===void 0?(_={id:p.id,object:p,geometry:x,material:v,materialVariant:o(p),groupOrder:T,renderOrder:p.renderOrder,z:f,group:m},n[e]=_):(_.id=p.id,_.object=p,_.geometry=x,_.material=v,_.materialVariant=o(p),_.groupOrder=T,_.renderOrder=p.renderOrder,_.z=f,_.group=m),e++,_}function l(p,x,v,T,f,m,_){_.reversedDepth===!0&&(f=-f);let E=c(p,x,v,T,f,m);v.transmission>0?i.push(E):v.transparent===!0?s.push(E):t.push(E)}function h(p,x,v,T,f,m){let _=c(p,x,v,T,f,m);v.transmission>0?i.unshift(_):v.transparent===!0?s.unshift(_):t.unshift(_)}function g(p,x){t.length>1&&t.sort(p||xE),i.length>1&&i.sort(x||vv),s.length>1&&s.sort(x||vv)}function y(){for(let p=e,x=n.length;p<x;p++){let v=n[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:y,sort:g}}function vE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new _v,n.set(i,[o])):s>=r.length?(o=new _v,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function _E(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new de,color:new yi};break;case"SpotLight":t={position:new de,direction:new de,color:new yi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new de,color:new yi,distance:0,decay:0};break;case"HemisphereLight":t={direction:new de,skyColor:new yi,groundColor:new yi};break;case"RectAreaLight":t={color:new yi,position:new de,halfWidth:new de,halfHeight:new de};break}return n[e.id]=t,t}}}function bE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ti};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ti};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ti,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var wE=0;function SE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ME(n){let e=new _E,t=bE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new de,r=new $n,o=new $n;function c(h){let g=0,y=0,p=0,x=0,v=0,T=0,f=0,m=0,_=0,E=0,S=0,A=0,M=0,d=0,b=0,L=0;h.sort(SE);for(let I=0,D=h.length;I<D;I++){let P=h[I],C=P.color,F=P.intensity,Y=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===cl?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)g+=C.r*F,y+=C.g*F,p+=C.b*F;else if(P.isSunLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,O=t.get(P);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[v]=O,i.sunShadowMap[v]=H;let $=z.getViewportCount();for(let V=0;V<$;V++)i.sunShadowMatrix[T+V]=z.getMatrix(V),i.sunShadowCascade[T+V]=z._cascadeData[V];T+=$,v++}i.sun[x]=q,x++}else if(P.isDirectionalLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,O=t.get(P);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=P.shadow.matrix,A++}i.directional[f]=q,f++}else if(P.isSpotLight){let q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(C).multiplyScalar(F),q.distance=Y,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[_]=q;let z=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,z.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[_]=z.matrix,P.castShadow){let O=t.get(P);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[_]=O,i.spotShadowMap[_]=H,d++}_++}else if(P.isRectAreaLight){let q=e.get(P);q.color.copy(C).multiplyScalar(F),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),i.rectArea[E]=q,E++}else if(P.isPointLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let z=P.shadow,O=t.get(P);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[m]=O,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=P.shadow.matrix,M++}i.point[m]=q,m++}else if(P.isHemisphereLight){let q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(F),q.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[S]=q,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Qt.LTC_FLOAT_1,i.rectAreaLTC2=Qt.LTC_FLOAT_2):(i.rectAreaLTC1=Qt.LTC_HALF_1,i.rectAreaLTC2=Qt.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=y,i.ambient[2]=p;let R=i.hash;(R.sunLength!==x||R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==E||R.hemiLength!==S||R.numSunShadows!==v||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==d||R.numSpotMaps!==b)&&(i.sun.length=x,i.directional.length=f,i.spot.length=_,i.rectArea.length=E,i.point.length=m,i.hemi.length=S,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,R.sunLength=x,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=E,R.hemiLength=S,R.numSunShadows=v,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=d,R.numSpotMaps=b,i.version=wE++)}function l(h,g){let y=0,p=0,x=0,v=0,T=0,f=0,m=g.matrixWorldInverse;for(let _=0,E=h.length;_<E;_++){let S=h[_];if(S.isSunLight){let A=i.sun[y];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),y++}else if(S.isDirectionalLight){let A=i.directional[p];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(S.isSpotLight){let A=i.spot[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),v++}else if(S.isRectAreaLight){let A=i.rectArea[T];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),T++}else if(S.isPointLight){let A=i.point[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),x++}else if(S.isHemisphereLight){let A=i.hemi[f];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),f++}}}return{setup:c,setupView:l,state:i}}function bv(n){let e=new ME(n),t=[],i=[],s=[];function r(y){g.camera=y,t.length=0,i.length=0,s.length=0}function o(y){y.isLightProbeGrid?s.push(y):t.push(y)}function c(y){i.push(y)}function l(){e.setup(t),s.sort((y,p)=>y.priority-p.priority||y.id-p.id)}function h(y){e.setupView(t,y)}let g={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:g,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:c}}function EE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),c;return o===void 0?(c=new bv(n),e.set(s,[c])):r>=o.length?(c=new bv(n),o.push(c)):c=o[r],c}function i(){e=new WeakMap}return{get:t,dispose:i}}var TE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AE=`uniform sampler2D shadow_pass;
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
}`,RE=[new de(1,0,0),new de(-1,0,0),new de(0,1,0),new de(0,-1,0),new de(0,0,1),new de(0,0,-1)],CE=[new de(0,-1,0),new de(0,-1,0),new de(0,0,1),new de(0,0,-1),new de(0,-1,0),new de(0,-1,0)],wv=new $n,Bh=new de,Og=new de;function IE(n,e,t){let i=new ql,s=new ti,r=new ti,o=new Pi,c=new $d,l=new Jd,h={},g=t.maxTextureSize,y={[al]:Gs,[Gs]:al,[to]:to},p=new fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ti},radius:{value:4}},vertexShader:TE,fragmentShader:AE}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let v=new Zi;v.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new wt(v,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let m=this.type;this.render=function(M,d,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===bx&&(Vn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ch);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Gl),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=m!==this.type;P&&d.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=M.length;C<F;C++){let Y=M[C],H=Y.shadow;if(H===void 0){Vn("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let q=H.getFrameExtents();s.multiply(q),r.copy(H.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/q.x),s.x=r.x*q.x,H.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/q.y),s.y=r.y*q.y,H.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=z,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===du){if(Y.isPointLight){Vn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new qs(s.x,s.y,{format:cl,type:bo,minFilter:ss,magFilter:ss,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new wa(s.x,s.y,Fr),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=Ho,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Fi,H.map.depthTexture.magFilter=Fi}else Y.isPointLight?(H.map=new Vh(s.x),H.map.depthTexture=new _h(s.x,_o)):(H.map=new qs(s.x,s.y),H.map.depthTexture=new wa(s.x,s.y,_o)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=Ho,this.type===Ch?(H.map.depthTexture.compareFunction=z?Sg:wg,H.map.depthTexture.minFilter=ss,H.map.depthTexture.magFilter=ss):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Fi,H.map.depthTexture.magFilter=Fi);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let O=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,b);let $=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let V=0;V<O;V++){let Q=H.getCamera(V);if(Y.isPointLight){let X=H.camera,he=H.matrix,fe=Y.distance||X.far;fe!==X.far&&(X.far=fe,X.updateProjectionMatrix()),Bh.setFromMatrixPosition(Y.matrixWorld),X.position.copy(Bh),Og.copy(X.position),Og.add(RE[V]),X.up.copy(CE[V]),X.lookAt(Og),X.updateMatrixWorld(),he.makeTranslation(-Bh.x,-Bh.y,-Bh.z),wv.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),H._frustum.setFromProjectionMatrix(wv,X.coordinateSystem,X.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,V),n.clear();else{V===0&&(n.setRenderTarget(H.map),n.clear());let X=H.getViewport(V);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),D.viewport(o)}i=H.getFrustum(V),S(d,b,Q,Y,$,this.type)}H.isPointLightShadow!==!0&&this.type===du&&_(H,b),H.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(L,R,I)};function _(M,d){let b=e.update(T);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,x.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),M.mapPass===null?M.mapPass=new qs(s.x,s.y,{format:cl,type:bo}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(d,null,b,p,T,null),x.uniforms.shadow_pass.value=M.mapPass.texture,x.uniforms.resolution.value.set(M.map.width,M.map.height),x.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(d,null,b,x,T,null)}function E(M,d,b,L){let R=null,I=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=b.isPointLight===!0?l:c,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let D=R.uuid,P=d.uuid,C=h[D];C===void 0&&(C={},h[D]=C);let F=C[P];F===void 0&&(F=R.clone(),C[P]=F,d.addEventListener("dispose",A)),R=F}if(R.visible=d.visible,R.wireframe=d.wireframe,L===du?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:y[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=b}return R}function S(M,d,b,L,R,I){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===du)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let C=e.update(M),F=M.material;if(Array.isArray(F)){let Y=C.groups;for(let H=0,q=Y.length;H<q;H++){let z=Y[H],O=F[z.materialIndex];if(O&&O.visible){let $=E(M,O,L,I);M.onBeforeShadow(n,M,d,b,C,$,z),n.renderBufferDirect(b,null,C,$,M,z),M.onAfterShadow(n,M,d,b,C,$,z)}}}else if(F.visible){let Y=E(M,F,L,I);M.onBeforeShadow(n,M,d,b,C,Y,null),n.renderBufferDirect(b,null,C,Y,M,null),M.onAfterShadow(n,M,d,b,C,Y,null)}}let P=M.children;for(let C=0,F=P.length;C<F;C++)S(P[C],d,b,L,R,I)}function A(M){M.target.removeEventListener("dispose",A);for(let b in h){let L=h[b],R=M.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function PE(n,e){function t(){let N=!1,ge=new Pi,De=null,Ue=new Pi(0,0,0,0);return{setMask:function(Je){De!==Je&&!N&&(n.colorMask(Je,Je,Je,Je),De=Je)},setLocked:function(Je){N=Je},setClear:function(Je,Qe,dt,Xe,qt){qt===!0&&(Je*=Xe,Qe*=Xe,dt*=Xe),ge.set(Je,Qe,dt,Xe),Ue.equals(ge)===!1&&(n.clearColor(Je,Qe,dt,Xe),Ue.copy(ge))},reset:function(){N=!1,De=null,Ue.set(-1,0,0,0)}}}function i(){let N=!1,ge=!1,De=null,Ue=null,Je=null;return{setReversed:function(Qe){if(ge!==Qe){let dt=e.get("EXT_clip_control");Qe?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),ge=Qe;let Xe=Je;Je=null,this.setClear(Xe)}},getReversed:function(){return ge},setTest:function(Qe){Qe?j(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(Qe){De!==Qe&&!N&&(n.depthMask(Qe),De=Qe)},setFunc:function(Qe){if(ge&&(Qe=Kx[Qe]),Ue!==Qe){switch(Qe){case Id:n.depthFunc(n.NEVER);break;case Pd:n.depthFunc(n.ALWAYS);break;case Ld:n.depthFunc(n.LESS);break;case ru:n.depthFunc(n.LEQUAL);break;case Dd:n.depthFunc(n.EQUAL);break;case Nd:n.depthFunc(n.GEQUAL);break;case kd:n.depthFunc(n.GREATER);break;case Ud:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=Qe}},setLocked:function(Qe){N=Qe},setClear:function(Qe){Je!==Qe&&(Je=Qe,ge&&(Qe=1-Qe),n.clearDepth(Qe))},reset:function(){N=!1,De=null,Ue=null,Je=null,ge=!1}}}function s(){let N=!1,ge=null,De=null,Ue=null,Je=null,Qe=null,dt=null,Xe=null,qt=null;return{setTest:function(bt){N||(bt?j(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(bt){ge!==bt&&!N&&(n.stencilMask(bt),ge=bt)},setFunc:function(bt,ct,Vt){(De!==bt||Ue!==ct||Je!==Vt)&&(n.stencilFunc(bt,ct,Vt),De=bt,Ue=ct,Je=Vt)},setOp:function(bt,ct,Vt){(Qe!==bt||dt!==ct||Xe!==Vt)&&(n.stencilOp(bt,ct,Vt),Qe=bt,dt=ct,Xe=Vt)},setLocked:function(bt){N=bt},setClear:function(bt){qt!==bt&&(n.clearStencil(bt),qt=bt)},reset:function(){N=!1,ge=null,De=null,Ue=null,Je=null,Qe=null,dt=null,Xe=null,qt=null}}}let r=new t,o=new i,c=new s,l={},h=new WeakMap,g={},y={},p={},x=new WeakMap,v=[],T=null,f=!1,m=null,_=null,E=null,S=null,A=null,M=null,d=null,b=new yi(0,0,0),L=0,R=!1,I=null,D=null,P=null,C=null,F=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,q=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=q>=2);let O=null,$={},V=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),X=new Pi().fromArray(V),he=new Pi().fromArray(Q);function fe(N,ge,De,Ue){let Je=new Uint8Array(4),Qe=n.createTexture();n.bindTexture(N,Qe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let dt=0;dt<De;dt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,Je):n.texImage2D(ge+dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Je);return Qe}let u={};u[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),u[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),u[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),u[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),j(n.DEPTH_TEST),o.setFunc(ru),Ee(!1),at(Qm),j(n.CULL_FACE),Ge(Gl);function j(N){g[N]!==!0&&(n.enable(N),g[N]=!0)}function Be(N){g[N]!==!1&&(n.disable(N),g[N]=!1)}function He(N,ge){return N===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===ge&&p[n.READ_FRAMEBUFFER]===ge?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ge),p[n.DRAW_FRAMEBUFFER]=ge,p[n.READ_FRAMEBUFFER]=ge,!0):p[N]===ge?!1:(n.bindFramebuffer(N,ge),p[N]=ge,!0)}function We(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),p[N]||null}function tt(N,ge){let De=v,Ue=!1;if(N){De=x.get(ge),De===void 0&&(De=[],x.set(ge,De));let Je=N.textures;if(De.length!==Je.length||De[0]!==n.COLOR_ATTACHMENT0){for(let Qe=0,dt=Je.length;Qe<dt;Qe++)De[Qe]=n.COLOR_ATTACHMENT0+Qe;De.length=Je.length,Ue=!0}}else De[0]!==n.BACK&&(De[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(De)}function rt(N){return T!==N?(n.useProgram(N),T=N,!0):!1}let pt={[Xl]:n.FUNC_ADD,[wx]:n.FUNC_SUBTRACT,[Sx]:n.FUNC_REVERSE_SUBTRACT};pt[Mx]=n.MIN,pt[Ex]=n.MAX;let mt={[Ih]:n.ZERO,[u0]:n.ONE,[h0]:n.SRC_COLOR,[ig]:n.SRC_ALPHA,[Px]:n.SRC_ALPHA_SATURATE,[Cx]:n.DST_COLOR,[Ax]:n.DST_ALPHA,[Tx]:n.ONE_MINUS_SRC_COLOR,[sg]:n.ONE_MINUS_SRC_ALPHA,[Ix]:n.ONE_MINUS_DST_COLOR,[Rx]:n.ONE_MINUS_DST_ALPHA,[Lx]:n.CONSTANT_COLOR,[Dx]:n.ONE_MINUS_CONSTANT_COLOR,[Nx]:n.CONSTANT_ALPHA,[kx]:n.ONE_MINUS_CONSTANT_ALPHA};function Ge(N,ge,De,Ue,Je,Qe,dt,Xe,qt,bt){if(N===Gl){f===!0&&(Be(n.BLEND),f=!1);return}if(f===!1&&(j(n.BLEND),f=!0),N!==c0){if(N!==m||bt!==R){if((_!==Xl||A!==Xl)&&(n.blendEquation(n.FUNC_ADD),_=Xl,A=Xl),bt)switch(N){case pu:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case eg:n.blendFunc(n.ONE,n.ONE);break;case tg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ng:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:On("WebGLState: Invalid blending: ",N);break}else switch(N){case pu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case eg:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tg:On("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ng:On("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:On("WebGLState: Invalid blending: ",N);break}E=null,S=null,M=null,d=null,b.set(0,0,0),L=0,m=N,R=bt}return}Je=Je||ge,Qe=Qe||De,dt=dt||Ue,(ge!==_||Je!==A)&&(n.blendEquationSeparate(pt[ge],pt[Je]),_=ge,A=Je),(De!==E||Ue!==S||Qe!==M||dt!==d)&&(n.blendFuncSeparate(mt[De],mt[Ue],mt[Qe],mt[dt]),E=De,S=Ue,M=Qe,d=dt),(Xe.equals(b)===!1||qt!==L)&&(n.blendColor(Xe.r,Xe.g,Xe.b,qt),b.copy(Xe),L=qt),m=N,R=!1}function be(N,ge){N.side===to?Be(n.CULL_FACE):j(n.CULL_FACE);let De=N.side===Gs;ge&&(De=!De),Ee(De),N.blending===pu&&N.transparent===!1?Ge(Gl):Ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ue=N.stencilWrite;c.setTest(Ue),Ue&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ae(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(N){I!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),I=N)}function at(N){N!==vx?(j(n.CULL_FACE),N!==D&&(N===Qm?n.cullFace(n.BACK):N===_x?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),D=N}function Ne(N){N!==P&&(H&&n.lineWidth(N),P=N)}function Ae(N,ge,De){N?(j(n.POLYGON_OFFSET_FILL),(C!==ge||F!==De)&&(C=ge,F=De,o.getReversed()&&(ge=-ge,De=-De),n.polygonOffset(ge,De))):Be(n.POLYGON_OFFSET_FILL)}function ke(N){N?j(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function nt(N){N===void 0&&(N=n.TEXTURE0+Y-1),O!==N&&(n.activeTexture(N),O=N)}function te(N,ge,De){De===void 0&&(O===null?De=n.TEXTURE0+Y-1:De=O);let Ue=$[De];Ue===void 0&&(Ue={type:void 0,texture:void 0},$[De]=Ue),(Ue.type!==N||Ue.texture!==ge)&&(O!==De&&(n.activeTexture(De),O=De),n.bindTexture(N,ge||u[N]),Ue.type=N,Ue.texture=ge)}function Ut(){let N=$[O];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Yt(){try{n.compressedTexImage2D(...arguments)}catch(N){On("WebGLState:",N)}}function en(){try{n.compressedTexImage3D(...arguments)}catch(N){On("WebGLState:",N)}}function Ze(){try{n.texSubImage2D(...arguments)}catch(N){On("WebGLState:",N)}}function qe(){try{n.texSubImage3D(...arguments)}catch(N){On("WebGLState:",N)}}function Me(){try{n.compressedTexSubImage2D(...arguments)}catch(N){On("WebGLState:",N)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){On("WebGLState:",N)}}function k(){try{n.texStorage2D(...arguments)}catch(N){On("WebGLState:",N)}}function a(){try{n.texStorage3D(...arguments)}catch(N){On("WebGLState:",N)}}function ue(){try{n.texImage2D(...arguments)}catch(N){On("WebGLState:",N)}}function B(){try{n.texImage3D(...arguments)}catch(N){On("WebGLState:",N)}}function ee(N){return y[N]!==void 0?y[N]:n.getParameter(N)}function ae(N,ge){y[N]!==ge&&(n.pixelStorei(N,ge),y[N]=ge)}function le(N){X.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),X.copy(N))}function Z(N){he.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),he.copy(N))}function re(N,ge){let De=h.get(ge);De===void 0&&(De=new WeakMap,h.set(ge,De));let Ue=De.get(N);Ue===void 0&&(Ue=n.getUniformBlockIndex(ge,N.name),n.uniformBlockBinding(ge,Ue,Ue),De.set(N,Ue))}function Ce(N,ge,De){let Je=h.get(ge).get(N);l[Je]!==De&&(n.bindBufferBase(n.UNIFORM_BUFFER,Je,De),l[Je]=De)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),g={},y={},O=null,$={},p={},l={},x=new WeakMap,v=[],T=null,f=!1,m=null,_=null,E=null,S=null,A=null,M=null,d=null,b=new yi(0,0,0),L=0,R=!1,I=null,D=null,P=null,C=null,F=null,X.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:j,disable:Be,bindFramebuffer:He,getBoundFramebuffer:We,drawBuffers:tt,useProgram:rt,setBlending:Ge,setMaterial:be,setFlipSided:Ee,setCullFace:at,setLineWidth:Ne,setPolygonOffset:Ae,setScissorTest:ke,activeTexture:nt,bindTexture:te,unbindTexture:Ut,compressedTexImage2D:Yt,compressedTexImage3D:en,texImage2D:ue,texImage3D:B,pixelStorei:ae,getParameter:ee,updateUBOMapping:re,uniformBlockBinding:Ce,texStorage2D:k,texStorage3D:a,texSubImage2D:Ze,texSubImage3D:qe,compressedTexSubImage2D:Me,compressedTexSubImage3D:Fe,scissor:le,viewport:Z,reset:Pe}}function LE(n,e,t,i,s,r,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ti,g=new WeakMap,y=new Set,p,x=new WeakMap,v=new Set,T=new FinalizationRegistry(k=>v.delete(k)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,a){return f?new OffscreenCanvas(k,a):ou("canvas")}function _(k,a,ue){let B=1,ee=Fe(k);if((ee.width>ue||ee.height>ue)&&(B=ue/Math.max(ee.width,ee.height)),B<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let ae=Math.floor(B*ee.width),le=Math.floor(B*ee.height);p===void 0&&(p=m(ae,le));let Z=a?m(ae,le):p;return Z.width=ae,Z.height=le,Z.getContext("2d").drawImage(k,0,0,ae,le),Vn("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ae+"x"+le+")."),Z}else return"data"in k&&Vn("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),k;return k}function E(k){return k.type===Fr&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function S(k){n.generateMipmap(k)}function A(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(k,a,ue,B,ee,ae=!1){if(k!==null){if(n[k]!==void 0)return n[k];Vn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let le;B&&(le=e.get("EXT_texture_norm16"),le||Vn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=a;if(a===n.RED&&(ue===n.FLOAT&&(Z=n.R32F),ue===n.HALF_FLOAT&&(Z=n.R16F),ue===n.UNSIGNED_BYTE&&(Z=n.R8),ue===n.UNSIGNED_SHORT&&le&&(Z=le.R16_EXT),ue===n.SHORT&&le&&(Z=le.R16_SNORM_EXT)),a===n.RED_INTEGER&&(ue===n.UNSIGNED_BYTE&&(Z=n.R8UI),ue===n.UNSIGNED_SHORT&&(Z=n.R16UI),ue===n.UNSIGNED_INT&&(Z=n.R32UI),ue===n.BYTE&&(Z=n.R8I),ue===n.SHORT&&(Z=n.R16I),ue===n.INT&&(Z=n.R32I)),a===n.RG&&(ue===n.FLOAT&&(Z=n.RG32F),ue===n.HALF_FLOAT&&(Z=n.RG16F),ue===n.UNSIGNED_BYTE&&(Z=n.RG8),ue===n.UNSIGNED_SHORT&&le&&(Z=le.RG16_EXT),ue===n.SHORT&&le&&(Z=le.RG16_SNORM_EXT)),a===n.RG_INTEGER&&(ue===n.UNSIGNED_BYTE&&(Z=n.RG8UI),ue===n.UNSIGNED_SHORT&&(Z=n.RG16UI),ue===n.UNSIGNED_INT&&(Z=n.RG32UI),ue===n.BYTE&&(Z=n.RG8I),ue===n.SHORT&&(Z=n.RG16I),ue===n.INT&&(Z=n.RG32I)),a===n.RGB_INTEGER&&(ue===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),ue===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),ue===n.UNSIGNED_INT&&(Z=n.RGB32UI),ue===n.BYTE&&(Z=n.RGB8I),ue===n.SHORT&&(Z=n.RGB16I),ue===n.INT&&(Z=n.RGB32I)),a===n.RGBA_INTEGER&&(ue===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),ue===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),ue===n.UNSIGNED_INT&&(Z=n.RGBA32UI),ue===n.BYTE&&(Z=n.RGBA8I),ue===n.SHORT&&(Z=n.RGBA16I),ue===n.INT&&(Z=n.RGBA32I)),a===n.RGB&&(ue===n.UNSIGNED_SHORT&&le&&(Z=le.RGB16_EXT),ue===n.SHORT&&le&&(Z=le.RGB16_SNORM_EXT),ue===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),ue===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),a===n.RGBA){let re=ae?fh:ui.getTransfer(ee);ue===n.FLOAT&&(Z=n.RGBA32F),ue===n.HALF_FLOAT&&(Z=n.RGBA16F),ue===n.UNSIGNED_BYTE&&(Z=re===ki?n.SRGB8_ALPHA8:n.RGBA8),ue===n.UNSIGNED_SHORT&&le&&(Z=le.RGBA16_EXT),ue===n.SHORT&&le&&(Z=le.RGBA16_SNORM_EXT),ue===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),ue===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function d(k,a){let ue;return k?a===null||a===_o||a===Yl?ue=n.DEPTH24_STENCIL8:a===Fr?ue=n.DEPTH32F_STENCIL8:a===mu&&(ue=n.DEPTH24_STENCIL8,Vn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===_o||a===Yl?ue=n.DEPTH_COMPONENT24:a===Fr?ue=n.DEPTH_COMPONENT32F:a===mu&&(ue=n.DEPTH_COMPONENT16),ue}function b(k,a){return E(k)===!0||k.isFramebufferTexture&&k.minFilter!==Fi&&k.minFilter!==ss?Math.log2(Math.max(a.width,a.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?a.mipmaps.length:1}function L(k){let a=new WeakRef(k);i.get(k).__ref=a,v.add(a),T.register(k,a,a)}function R(k){let a=i.get(k).__ref;a!==void 0&&(v.delete(a),T.unregister(a))}function I(k){P(k.target)}function D(k){C(k.target)}function P(k){k.removeEventListener("dispose",I),R(k),Y(k),k.isVideoTexture&&g.delete(k),k.isHTMLTexture&&y.delete(k)}function C(k){k.removeEventListener("dispose",D),R(k),q(k)}function F(){for(let k of v){let a=k.deref();a!==void 0&&(a.isRenderTarget===!0?C(a):P(a))}v.clear(),y.clear()}function Y(k){let a=i.get(k);if(a.__webglInit===void 0)return;let ue=k.source,B=x.get(ue);if(B){let ee=B[a.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&H(k),Object.keys(B).length===0&&x.delete(ue)}i.remove(k)}function H(k){let a=i.get(k);n.deleteTexture(a.__webglTexture);let ue=k.source,B=x.get(ue);delete B[a.__cacheKey],o.memory.textures--}function q(k){let a=i.get(k);a.__depthDisposeCallback&&a.__depthDisposeCallback();let ue=k.depthTexture;if(ue&&ue.renderTarget===k&&P(ue),k.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(a.__webglFramebuffer[ee]))for(let ae=0;ae<a.__webglFramebuffer[ee].length;ae++)n.deleteFramebuffer(a.__webglFramebuffer[ee][ae]);else n.deleteFramebuffer(a.__webglFramebuffer[ee]);a.__webglDepthbuffer&&n.deleteRenderbuffer(a.__webglDepthbuffer[ee])}else{if(Array.isArray(a.__webglFramebuffer))for(let ee=0;ee<a.__webglFramebuffer.length;ee++)n.deleteFramebuffer(a.__webglFramebuffer[ee]);else n.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&n.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&n.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let ee=0;ee<a.__webglColorRenderbuffer.length;ee++)a.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(a.__webglColorRenderbuffer[ee]);a.__webglDepthRenderbuffer&&n.deleteRenderbuffer(a.__webglDepthRenderbuffer)}let B=k.textures;for(let ee=0,ae=B.length;ee<ae;ee++){let le=i.get(B[ee]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),o.memory.textures--),i.remove(B[ee])}i.remove(k)}let z=0;function O(){z=0}function $(){return z}function V(k){z=k}function Q(){let k=z;return k>=s.maxTextures&&Vn("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,k}function X(k){let a=[];return a.push(k.wrapS),a.push(k.wrapT),a.push(k.wrapR||0),a.push(k.magFilter),a.push(k.minFilter),a.push(k.anisotropy),a.push(k.internalFormat),a.push(k.format),a.push(k.type),a.push(k.generateMipmaps),a.push(k.mipmapsAutoUpdate),a.push(k.premultiplyAlpha),a.push(k.flipY),a.push(k.unpackAlignment),a.push(k.colorSpace),a.join()}function he(k,a){let ue=i.get(k);if(k.isVideoTexture&&qe(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&ue.__version!==k.version){let B=k.image;if(B===null)Vn("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)Vn("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(ue,k,a);return}}else k.isExternalTexture&&(ue.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ue.__webglTexture,n.TEXTURE0+a)}function fe(k,a){let ue=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ue.__version!==k.version){Ge(ue,k,a);return}else k.isExternalTexture&&(ue.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ue.__webglTexture,n.TEXTURE0+a)}function u(k,a){let ue=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ue.__version!==k.version){Ge(ue,k,a);return}t.bindTexture(n.TEXTURE_3D,ue.__webglTexture,n.TEXTURE0+a)}function j(k,a){let ue=i.get(k);if(k.version>0&&ue.__version!==k.version){be(ue,k,a);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture,n.TEXTURE0+a)}let Be={[nl]:n.REPEAT,[zo]:n.CLAMP_TO_EDGE,[Fd]:n.MIRRORED_REPEAT},He={[Fi]:n.NEAREST,[f0]:n.NEAREST_MIPMAP_NEAREST,[pg]:n.NEAREST_MIPMAP_LINEAR,[ss]:n.LINEAR,[Ox]:n.LINEAR_MIPMAP_NEAREST,[no]:n.LINEAR_MIPMAP_LINEAR},We={[Vx]:n.NEVER,[Mg]:n.ALWAYS,[Wx]:n.LESS,[wg]:n.LEQUAL,[qx]:n.EQUAL,[Sg]:n.GEQUAL,[Gx]:n.GREATER,[Xx]:n.NOTEQUAL};function tt(k,a){let ue=a.magFilter,B=a.minFilter;if(a.type===Fr&&a.format!==Ho&&a.format!==qo&&e.has("OES_texture_float_linear")===!1&&((ue!==Fi||B!==Fi&&B!==f0)&&Bo("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ue=Fi,B=B!==Fi&&B!==ss&&a.mipmaps.length>0?f0:Fi),n.texParameteri(k,n.TEXTURE_WRAP_S,Be[a.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,Be[a.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,Be[a.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,He[ue]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,He[B]),a.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,We[a.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===Fi||a.minFilter!==pg&&a.minFilter!==no||a.type===Fr&&e.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,s.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function rt(k,a){let ue=!1;k.__webglInit===void 0&&(k.__webglInit=!0,a.addEventListener("dispose",I),L(a));let B=a.source,ee=x.get(B);ee===void 0&&(ee={},x.set(B,ee));let ae=X(a);if(ae!==k.__cacheKey){ee[ae]===void 0&&(ee[ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ue=!0),ee[ae].usedTimes++;let le=ee[k.__cacheKey];le!==void 0&&(ee[k.__cacheKey].usedTimes--,le.usedTimes===0&&H(a)),k.__cacheKey=ae,k.__webglTexture=ee[ae].texture}return ue}function pt(k,a,ue){return Math.floor(Math.floor(k/ue)/a)}function mt(k,a,ue,B){let ae=k.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,a.width,a.height,ue,B,a.data);else{ae.sort((Pe,N)=>Pe.start-N.start);let le=0;for(let Pe=1;Pe<ae.length;Pe++){let N=ae[le],ge=ae[Pe],De=N.start+N.count,Ue=pt(ge.start,a.width,4),Je=pt(N.start,a.width,4);ge.start<=De+1&&Ue===Je&&pt(ge.start+ge.count-1,a.width,4)===Ue?N.count=Math.max(N.count,ge.start+ge.count-N.start):(++le,ae[le]=ge)}ae.length=le+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),Ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,a.width);for(let Pe=0,N=ae.length;Pe<N;Pe++){let ge=ae[Pe],De=Math.floor(ge.start/4),Ue=Math.ceil(ge.count/4),Je=De%a.width,Qe=Math.floor(De/a.width),dt=Ue,Xe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),t.pixelStorei(n.UNPACK_SKIP_ROWS,Qe),t.texSubImage2D(n.TEXTURE_2D,0,Je,Qe,dt,Xe,ue,B,a.data)}k.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function Ge(k,a,ue){let B=n.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(B=n.TEXTURE_2D_ARRAY),a.isData3DTexture&&(B=n.TEXTURE_3D);let ee=rt(k,a),ae=a.source;t.bindTexture(B,k.__webglTexture,n.TEXTURE0+ue);let le=i.get(ae);if(ae.version!==le.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+ue),(typeof ImageBitmap<"u"&&a.image instanceof ImageBitmap)===!1){let Xe=ui.getPrimaries(ui.workingColorSpace),qt=a.colorSpace===Ma?null:ui.getPrimaries(a.colorSpace),bt=a.colorSpace===Ma||Xe===qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}t.pixelStorei(n.UNPACK_ALIGNMENT,a.unpackAlignment);let re=_(a.image,!1,s.maxTextureSize);re=Me(a,re);let Ce=r.convert(a.format,a.colorSpace),Pe=r.convert(a.type),N=M(a.internalFormat,Ce,Pe,a.normalized,a.colorSpace,a.isVideoTexture);tt(B,a);let ge,De=a.mipmaps,Ue=a.isVideoTexture!==!0,Je=le.__version===void 0||ee===!0,Qe=ae.dataReady,dt=b(a,re);if(a.isDepthTexture)N=d(a.format===qo,a.type),Je&&(Ue?t.texStorage2D(n.TEXTURE_2D,1,N,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,N,re.width,re.height,0,Ce,Pe,null));else if(a.isDataTexture)if(De.length>0){Ue&&Je&&t.texStorage2D(n.TEXTURE_2D,dt,N,De[0].width,De[0].height);for(let Xe=0,qt=De.length;Xe<qt;Xe++)ge=De[Xe],Ue?Qe&&t.texSubImage2D(n.TEXTURE_2D,Xe,0,0,ge.width,ge.height,Ce,Pe,ge.data):t.texImage2D(n.TEXTURE_2D,Xe,N,ge.width,ge.height,0,Ce,Pe,ge.data);a.generateMipmaps=!1}else Ue?(Je&&t.texStorage2D(n.TEXTURE_2D,dt,N,re.width,re.height),Qe&&mt(a,re,Ce,Pe)):t.texImage2D(n.TEXTURE_2D,0,N,re.width,re.height,0,Ce,Pe,re.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){Ue&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,N,De[0].width,De[0].height,re.depth);for(let Xe=0,qt=De.length;Xe<qt;Xe++)if(ge=De[Xe],a.format!==hr)if(Ce!==null)if(Ue){if(Qe)if(a.layerUpdates.size>0){let bt=Pg(ge.width,ge.height,a.format,a.type);for(let ct of a.layerUpdates){let Vt=ge.data.subarray(ct*bt/ge.data.BYTES_PER_ELEMENT,(ct+1)*bt/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Xe,0,0,ct,ge.width,ge.height,1,Ce,Vt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Xe,0,0,0,ge.width,ge.height,re.depth,Ce,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Xe,N,ge.width,ge.height,re.depth,0,ge.data,0,0);else Vn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?Qe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Xe,0,0,0,ge.width,ge.height,re.depth,Ce,Pe,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Xe,N,ge.width,ge.height,re.depth,0,Ce,Pe,ge.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{Ue&&Je&&t.texStorage2D(n.TEXTURE_2D,dt,N,De[0].width,De[0].height);for(let Xe=0,qt=De.length;Xe<qt;Xe++)ge=De[Xe],a.format!==hr?Ce!==null?Ue?Qe&&t.compressedTexSubImage2D(n.TEXTURE_2D,Xe,0,0,ge.width,ge.height,Ce,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,Xe,N,ge.width,ge.height,0,ge.data):Vn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?Qe&&t.texSubImage2D(n.TEXTURE_2D,Xe,0,0,ge.width,ge.height,Ce,Pe,ge.data):t.texImage2D(n.TEXTURE_2D,Xe,N,ge.width,ge.height,0,Ce,Pe,ge.data)}else if(a.isDataArrayTexture)if(Ue){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,N,re.width,re.height,re.depth),Qe)if(a.layerUpdates.size>0){let Xe=Pg(re.width,re.height,a.format,a.type);for(let qt of a.layerUpdates){let bt=re.data.subarray(qt*Xe/re.data.BYTES_PER_ELEMENT,(qt+1)*Xe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qt,re.width,re.height,1,Ce,Pe,bt)}a.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ce,Pe,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,re.width,re.height,re.depth,0,Ce,Pe,re.data);else if(a.isData3DTexture)Ue?(Je&&t.texStorage3D(n.TEXTURE_3D,dt,N,re.width,re.height,re.depth),Qe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ce,Pe,re.data)):t.texImage3D(n.TEXTURE_3D,0,N,re.width,re.height,re.depth,0,Ce,Pe,re.data);else if(a.isFramebufferTexture){if(Je)if(Ue)t.texStorage2D(n.TEXTURE_2D,dt,N,re.width,re.height);else{let Xe=re.width,qt=re.height;for(let bt=0;bt<dt;bt++)t.texImage2D(n.TEXTURE_2D,bt,N,Xe,qt,0,Ce,Pe,null),Xe>>=1,qt>>=1}}else if(a.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Xe=n.canvas;if(Xe.getAttribute("content")!=="drawable"&&Xe.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==Xe){Xe.appendChild(re),y.add(a),Xe.onpaint=Vt=>{let un=Vt.changedElements;for(let Dn of y)un.includes(Dn.image)&&(Dn.needsUpdate=!0)},Xe.requestPaint();return}let qt;try{qt=Xe.getElementImageDefaultSize(re)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;Xe.requestPaint();return}let bt=Math.ceil(qt.width),ct=Math.ceil(qt.height);if(bt===0||ct===0)return;(Je||k.__width!==bt||k.__height!==ct)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,bt,ct,0,n.RGBA,n.UNSIGNED_BYTE,null),k.__width=bt,k.__height=ct),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,re,{width:bt,height:ct}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(De.length>0){if(Ue&&Je){let Xe=Fe(De[0]);t.texStorage2D(n.TEXTURE_2D,dt,N,Xe.width,Xe.height)}for(let Xe=0,qt=De.length;Xe<qt;Xe++)ge=De[Xe],Ue?Qe&&t.texSubImage2D(n.TEXTURE_2D,Xe,0,0,Ce,Pe,ge):t.texImage2D(n.TEXTURE_2D,Xe,N,Ce,Pe,ge);a.generateMipmaps=!1}else if(Ue){if(Je){let Xe=Fe(re);t.texStorage2D(n.TEXTURE_2D,dt,N,Xe.width,Xe.height)}Qe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Pe,re)}else t.texImage2D(n.TEXTURE_2D,0,N,Ce,Pe,re);E(a)&&a.mipmapsAutoUpdate===!0&&S(B),le.__version=ae.version,a.onUpdate&&a.onUpdate(a)}k.__version=a.version}function be(k,a,ue){if(a.image.length!==6)return;let B=rt(k,a),ee=a.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+ue);let ae=i.get(ee);if(ee.version!==ae.__version||B===!0){t.activeTexture(n.TEXTURE0+ue);let le=ui.getPrimaries(ui.workingColorSpace),Z=a.colorSpace===Ma?null:ui.getPrimaries(a.colorSpace),re=a.colorSpace===Ma||le===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Ce=a.isCompressedTexture||a.image[0].isCompressedTexture,Pe=a.image[0]&&a.image[0].isDataTexture,N=[];for(let ct=0;ct<6;ct++)!Ce&&!Pe?N[ct]=_(a.image[ct],!0,s.maxCubemapSize):N[ct]=Pe?a.image[ct].image:a.image[ct],N[ct]=Me(a,N[ct]);let ge=N[0],De=r.convert(a.format,a.colorSpace),Ue=r.convert(a.type),Je=M(a.internalFormat,De,Ue,a.normalized,a.colorSpace),Qe=a.isVideoTexture!==!0,dt=ae.__version===void 0||B===!0,Xe=ee.dataReady,qt=b(a,ge);tt(n.TEXTURE_CUBE_MAP,a);let bt;if(a.isDepthTexture){if(Je=d(a.format===qo,a.type),dt)if(Qe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Je,ge.width,ge.height);else for(let ct=0;ct<6;ct++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Je,ge.width,ge.height,0,De,Ue,null)}else if(Ce){Qe&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Je,ge.width,ge.height);for(let ct=0;ct<6;ct++){bt=N[ct].mipmaps;for(let Vt=0;Vt<bt.length;Vt++){let un=bt[Vt];a.format!==hr?De!==null?Qe?Xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Vt,0,0,un.width,un.height,De,un.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Vt,Je,un.width,un.height,0,un.data):Vn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Vt,0,0,un.width,un.height,De,Ue,un.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Vt,Je,un.width,un.height,0,De,Ue,un.data)}}}else{if(bt=a.mipmaps,Qe&&dt){bt.length>0&&qt++;let ct=Fe(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Je,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(Pe){Qe?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,N[ct].width,N[ct].height,De,Ue,N[ct].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Je,N[ct].width,N[ct].height,0,De,Ue,N[ct].data);for(let Vt=0;Vt<bt.length;Vt++){let Dn=bt[Vt].image[ct].image;Qe?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Vt+1,0,0,Dn.width,Dn.height,De,Ue,Dn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Vt+1,Je,Dn.width,Dn.height,0,De,Ue,Dn.data)}}else{Qe?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,De,Ue,N[ct]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Je,De,Ue,N[ct]);for(let Vt=0;Vt<bt.length;Vt++){let un=bt[Vt];Qe?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Vt+1,0,0,De,Ue,un.image[ct]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Vt+1,Je,De,Ue,un.image[ct])}}}E(a)&&a.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ae.__version=ee.version,a.onUpdate&&a.onUpdate(a)}k.__version=a.version}function Ee(k,a,ue,B,ee,ae){let le=r.convert(ue.format,ue.colorSpace),Z=r.convert(ue.type),re=M(ue.internalFormat,le,Z,ue.normalized,ue.colorSpace),Ce=i.get(a),Pe=i.get(ue);if(Pe.__renderTarget=a,!Ce.__hasExternalTextures){let N=Math.max(1,a.width>>ae),ge=Math.max(1,a.height>>ae);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ae,re,N,ge,a.depth,0,le,Z,null):t.texImage2D(ee,ae,re,N,ge,0,le,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),Ze(a)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,B,ee,Pe.__webglTexture,0,en(a)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,B,ee,Pe.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(k,a,ue){if(n.bindRenderbuffer(n.RENDERBUFFER,k),a.depthBuffer){let B=a.depthTexture,ee=B&&B.isDepthTexture?B.type:null,ae=d(a.stencilBuffer,ee),le=a.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ze(a)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,en(a),ae,a.width,a.height):ue?n.renderbufferStorageMultisample(n.RENDERBUFFER,en(a),ae,a.width,a.height):n.renderbufferStorage(n.RENDERBUFFER,ae,a.width,a.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,k)}else{let B=a.textures;for(let ee=0;ee<B.length;ee++){let ae=B[ee],le=r.convert(ae.format,ae.colorSpace),Z=r.convert(ae.type),re=M(ae.internalFormat,le,Z,ae.normalized,ae.colorSpace);Ze(a)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,en(a),re,a.width,a.height):ue?n.renderbufferStorageMultisample(n.RENDERBUFFER,en(a),re,a.width,a.height):n.renderbufferStorage(n.RENDERBUFFER,re,a.width,a.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(k,a,ue){let B=a.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(a.depthTexture);ee.__renderTarget=a;let ae=B?a.depthTexture.image[0]:a.depthTexture.image;(!ee.__webglTexture||ae.width!==a.width||ae.height!==a.height)&&(ae.width=a.width,ae.height=a.height,a.depthTexture.needsUpdate=!0),B?j(a.depthTexture,0):he(a.depthTexture,0);let le=ee.__webglTexture,Z=en(a),re=B?n.TEXTURE_CUBE_MAP_POSITIVE_X+ue:n.TEXTURE_2D,Ce=a.depthTexture.format===qo?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(a.depthTexture.format===Ho)Ze(a)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,re,le,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,re,le,0);else if(a.depthTexture.format===qo)Ze(a)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,re,le,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,re,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(k){let a=i.get(k),ue=k.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==k.depthTexture){let B=k.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),B){let ee=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,B.removeEventListener("dispose",ee)};B.addEventListener("dispose",ee),a.__depthDisposeCallback=ee}a.__boundDepthTexture=B}if(k.depthTexture&&!a.__autoAllocateDepthBuffer)if(ue)for(let B=0;B<6;B++)Ne(a.__webglFramebuffer[B],k,B);else k.texture.mipmaps.length>0?Ne(a.__webglFramebuffer[0],k,0):Ne(a.__webglFramebuffer,k,0);else if(ue){a.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(n.FRAMEBUFFER,a.__webglFramebuffer[B]),a.__webglDepthbuffer[B]===void 0)a.__webglDepthbuffer[B]=n.createRenderbuffer(),at(a.__webglDepthbuffer[B],k,!1);else{let ee=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=a.__webglDepthbuffer[B];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ae)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,a.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=n.createRenderbuffer(),at(a.__webglDepthbuffer,k,!1);else{let ee=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=a.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(k,a,ue){let B=i.get(k);a!==void 0&&Ee(B.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ue!==void 0&&Ae(k)}function nt(k){let a=k.texture,ue=i.get(k),B=i.get(a);k.addEventListener("dispose",D),L(k);let ee=k.textures,ae=k.isWebGLCubeRenderTarget===!0,le=ee.length>1;if(le||(B.__webglTexture===void 0&&(B.__webglTexture=n.createTexture()),B.__version=a.version,o.memory.textures++),ae){ue.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(a.mipmaps.length>0){ue.__webglFramebuffer[Z]=[];for(let re=0;re<a.mipmaps.length;re++)ue.__webglFramebuffer[Z][re]=n.createFramebuffer()}else ue.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(a.mipmaps.length>0){ue.__webglFramebuffer=[];for(let Z=0;Z<a.mipmaps.length;Z++)ue.__webglFramebuffer[Z]=n.createFramebuffer()}else ue.__webglFramebuffer=n.createFramebuffer();if(le)for(let Z=0,re=ee.length;Z<re;Z++){let Ce=i.get(ee[Z]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(k.samples>0&&Ze(k)===!1){ue.__webglMultisampledFramebuffer=n.createFramebuffer(),ue.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer);for(let Z=0;Z<ee.length;Z++){let re=ee[Z];ue.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ue.__webglColorRenderbuffer[Z]);let Ce=r.convert(re.format,re.colorSpace),Pe=r.convert(re.type),N=M(re.internalFormat,Ce,Pe,re.normalized,re.colorSpace,k.isXRRenderTarget===!0),ge=en(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,N,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,ue.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(ue.__webglDepthRenderbuffer=n.createRenderbuffer(),at(ue.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture),tt(n.TEXTURE_CUBE_MAP,a);for(let Z=0;Z<6;Z++)if(a.mipmaps.length>0)for(let re=0;re<a.mipmaps.length;re++)Ee(ue.__webglFramebuffer[Z][re],k,a,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,re);else Ee(ue.__webglFramebuffer[Z],k,a,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(a)?S(n.TEXTURE_CUBE_MAP):a.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}else if(le){for(let Z=0,re=ee.length;Z<re;Z++){let Ce=ee[Z],Pe=i.get(Ce),N=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(N=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Pe.__webglTexture),tt(N,Ce),Ee(ue.__webglFramebuffer,k,Ce,n.COLOR_ATTACHMENT0+Z,N,0),E(Ce)&&S(N)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Z=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,B.__webglTexture),tt(Z,a),a.mipmaps.length>0)for(let re=0;re<a.mipmaps.length;re++)Ee(ue.__webglFramebuffer[re],k,a,n.COLOR_ATTACHMENT0,Z,re);else Ee(ue.__webglFramebuffer,k,a,n.COLOR_ATTACHMENT0,Z,0);E(a)?S(Z):a.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&Ae(k)}function te(k){let a=k.textures;for(let ue=0,B=a.length;ue<B;ue++){let ee=a[ue];if(E(ee)&&ee.mipmapsAutoUpdate===!0){let ae=A(k),le=i.get(ee).__webglTexture;t.bindTexture(ae,le),S(ae),t.unbindTexture()}}}let Ut=[];function Yt(k){if(k.samples>0){if(Ze(k)===!1){let a=k.textures,ue=k.width,B=k.height,ee=n.COLOR_BUFFER_BIT,ae=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=i.get(k),Z=a.length>1;if(Z)for(let Ce=0;Ce<a.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Ce=0;Ce<a.length;Ce++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,le.__webglColorRenderbuffer[Ce]);let Pe=i.get(a[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,ue,B,0,0,ue,B,ee,n.NEAREST),l===!0&&(Ut.length=0,Ut.push(n.COLOR_ATTACHMENT0+Ce),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Ut.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let Ce=0;Ce<a.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,le.__webglColorRenderbuffer[Ce]);let Pe=i.get(a[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let a=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[a])}}}function en(k){return Math.min(s.maxSamples,k.samples)}function Ze(k){let a=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function qe(k){let a=o.render.frame;g.get(k)!==a&&(g.set(k,a),k.update())}function Me(k,a){let ue=k.colorSpace,B=k.format,ee=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||ue!==Hl&&ue!==Ma&&(ui.getTransfer(ue)===ki?(B!==hr||ee!==Ur)&&Vn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):On("WebGLTextures: Unsupported texture color space:",ue)),a}function Fe(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(h.width=k.naturalWidth||k.width,h.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(h.width=k.displayWidth,h.height=k.displayHeight):(h.width=k.width,h.height=k.height),h}this.allocateTextureUnit=Q,this.resetTextureUnits=O,this.getTextureUnits=$,this.setTextureUnits=V,this.setTexture2D=he,this.setTexture2DArray=fe,this.setTexture3D=u,this.setTextureCube=j,this.rebindTextures=ke,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Ze,this.dispose=F}function DE(n,e){function t(i,s=Ma){let r,o=ui.getTransfer(s);if(i===Ur)return n.UNSIGNED_BYTE;if(i===p0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===m0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xg)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mg)return n.BYTE;if(i===gg)return n.SHORT;if(i===mu)return n.UNSIGNED_SHORT;if(i===d0)return n.INT;if(i===_o)return n.UNSIGNED_INT;if(i===Fr)return n.FLOAT;if(i===bo)return n.HALF_FLOAT;if(i===vg)return n.ALPHA;if(i===_g)return n.RGB;if(i===hr)return n.RGBA;if(i===Ho)return n.DEPTH_COMPONENT;if(i===qo)return n.DEPTH_STENCIL;if(i===gu)return n.RED;if(i===g0)return n.RED_INTEGER;if(i===cl)return n.RG;if(i===y0)return n.RG_INTEGER;if(i===x0)return n.RGBA_INTEGER;if(i===Dh||i===Nh||i===kh||i===Uh)if(o===ki)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Dh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Uh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Dh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Uh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===v0||i===_0||i===b0||i===w0)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===v0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===b0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===w0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===S0||i===M0||i===E0||i===T0||i===A0||i===Fh||i===R0)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===S0||i===M0)return o===ki?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===E0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===T0)return r.COMPRESSED_R11_EAC;if(i===A0)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fh)return r.COMPRESSED_RG11_EAC;if(i===R0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===C0||i===I0||i===P0||i===L0||i===D0||i===N0||i===k0||i===U0||i===F0||i===O0||i===z0||i===B0||i===H0||i===V0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===C0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===I0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===P0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===L0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===D0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===N0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===k0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===U0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===F0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===O0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===z0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===B0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===H0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===V0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===W0||i===q0||i===G0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===W0)return o===ki?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===q0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===G0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===X0||i===Y0||i===Oh||i===$0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===X0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Y0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yl?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var NE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kE=`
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

}`,Xg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new bh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new fs({vertexShader:NE,fragmentShader:kE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yg=class extends Vo{constructor(e,t){super();let i=this,s=null,r=1,o=null,c="local-floor",l=1,h=null,g=null,y=null,p=null,x=null,v=null,T=typeof XRWebGLBinding<"u",f=new Xg,m={},_=t.getContextAttributes(),E=null,S=null,A=[],M=[],d=new ti,b=null,L=null,R=new Es;R.viewport=new Pi;let I=new Es;I.viewport=new Pi;let D=[R,I],P=new a0,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let he=A[X];return he===void 0&&(he=new cu,A[X]=he),he.getTargetRaySpace()},this.getControllerGrip=function(X){let he=A[X];return he===void 0&&(he=new cu,A[X]=he),he.getGripSpace()},this.getHand=function(X){let he=A[X];return he===void 0&&(he=new cu,A[X]=he),he.getHandSpace()};function Y(X){let he=M.indexOf(X.inputSource);if(he===-1)return;let fe=A[he];fe!==void 0&&(fe.update(X.inputSource,X.frame,h||o),fe.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",q);for(let X=0;X<A.length;X++){let he=M[X];he!==null&&(M[X]=null,A[X].disconnect(he))}C=null,F=null,f.reset();for(let X in m)delete m[X];if(e.setRenderTarget(E),x=null,p=null,y=null,s=null,S=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(d.width,d.height,!1),L!==null){let X=L.camera;X.fov=L.fov,X.zoom=L.zoom,X.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Vn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){c=X,i.isPresenting===!0&&Vn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return y===null&&T&&(y=new XRWebGLBinding(s,t)),y},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(d),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,u=null,j=null;_.depth&&(j=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=_.stencil?qo:Ho,u=_.stencil?Yl:_o);let Be={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};y=this.getBinding(),p=y.createProjectionLayer(Be),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new qs(p.textureWidth,p.textureHeight,{format:hr,type:Ur,depthTexture:new wa(p.textureWidth,p.textureHeight,u,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let fe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new qs(x.framebufferWidth,x.framebufferHeight,{format:hr,type:Ur,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(c),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function q(X){for(let he=0;he<X.removed.length;he++){let fe=X.removed[he],u=M.indexOf(fe);u>=0&&(M[u]=null,A[u].disconnect(fe))}for(let he=0;he<X.added.length;he++){let fe=X.added[he],u=M.indexOf(fe);if(u===-1){for(let Be=0;Be<A.length;Be++)if(Be>=M.length){M.push(fe),u=Be;break}else if(M[Be]===null){M[Be]=fe,u=Be;break}if(u===-1)break}let j=A[u];j&&j.connect(fe)}}function z(X,he){he===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(he.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let he=X.near,fe=X.far;f.texture!==null&&(f.depthNear>0&&(he=f.depthNear),f.depthFar>0&&(fe=f.depthFar)),P.near=I.near=R.near=he,P.far=I.far=R.far=fe,(C!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),C=P.near,F=P.far),P.layers.mask=X.layers.mask|6,R.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let u=X.parent,j=P.cameras;z(P,u);for(let Be=0;Be<j.length;Be++)z(j[Be],u);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&X.isPerspectiveCamera&&(L={camera:X,fov:X.fov,zoom:X.zoom}),O(X,P,u)};function O(X,he,fe){fe===null?X.matrix.copy(he.matrixWorld):(X.matrix.copy(fe.matrixWorld),X.matrix.invert(),X.matrix.multiply(he.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(he.projectionMatrix),X.projectionMatrixInverse.copy(he.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=zd*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(X){return m[X]};let $=null;function V(X,he){if(g=he.getViewerPose(h||o),v=he,g!==null){let fe=g.views;x!==null&&(e.setRenderTargetFramebuffer(S,x.framebuffer),e.setRenderTarget(S));let u=!1;fe.length!==P.cameras.length&&(P.cameras.length=0,u=!0);for(let We=0;We<fe.length;We++){let tt=fe[We],rt=null;if(x!==null)rt=x.getViewport(tt);else{let mt=y.getViewSubImage(p,tt);rt=mt.viewport,We===0&&(e.setRenderTargetTextures(S,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(S))}let pt=D[We];pt===void 0&&(pt=new Es,pt.layers.enable(We),pt.viewport=new Pi,D[We]=pt),pt.matrix.fromArray(tt.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(tt.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(rt.x,rt.y,rt.width,rt.height),We===0&&(P.matrix.copy(pt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),u===!0&&P.cameras.push(pt)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){y=i.getBinding();let We=y.getDepthInformation(fe[0]);We&&We.isValid&&We.texture&&f.init(We,s.renderState)}if(j&&j.includes("camera-access")&&T){e.state.unbindTexture(),y=i.getBinding();for(let We=0;We<fe.length;We++){let tt=fe[We].camera;if(tt){let rt=m[tt];rt||(rt=new bh,m[tt]=rt);let pt=y.getCameraImage(tt);rt.sourceTexture=pt}}}}for(let fe=0;fe<A.length;fe++){let u=M[fe],j=A[fe];u!==null&&j!==void 0&&j.update(u,he,h||o)}$&&$(X,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),v=null}let Q=new Sv;Q.setAnimationLoop(V),this.setAnimationLoop=function(X){$=X},this.dispose=function(){}}},UE=new $n,Dv=new Xn;Dv.set(-1,0,0,0,1,0,0,0,1);function FE(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Rg(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,E,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),y(f,m)):m.isMeshPhongMaterial?(r(f,m),g(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),p(f,m),m.isMeshPhysicalMaterial&&x(f,m,S)):m.isMeshMatcapMaterial?(r(f,m),v(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),T(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&c(f,m)):m.isPointsMaterial?l(f,m,_,E):m.isSpriteMaterial?h(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Gs&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Gs&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=e.get(m),E=_.envMap,S=_.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(UE.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Dv),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function c(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,_,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=E*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function g(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function y(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function x(f,m,_){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gs&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,m){m.matcap&&(f.matcap.value=m.matcap)}function T(f,m){let _=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function OE(n,e,t,i){let s={},r={};function o(_,E){let S=E.program;i.uniformBlockBinding(_,S,s[_.id])}function c(_,E){let S=s[_.id];S===void 0&&(v(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",f));let A=E.program;i.updateUBOMapping(_,A);let M=e.render.frame;r[_.id]!==M&&(h(_),r[_.id]=M)}function l(_){let E=n.createBuffer(),S=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function h(_){let E=s[_.id],S=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let M=0,d=S.length;M<d;M++){let b=S[M];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)g(b[L],M,L,A);else g(b,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(_,E,S,A){if(p(_,E,S,A)===!0){let M=_.__offset,d=_.value;if(Array.isArray(d)){let b=0;for(let L=0;L<d.length;L++){let R=d[L],I=T(R,!0);y(R,_.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else y(d,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function y(_,E,S){typeof _=="number"||typeof _=="boolean"?E[S]=_:_.isMatrix3?(E[S]=_.elements[0],E[S+1]=_.elements[1],E[S+2]=_.elements[2],E[S+3]=0,E[S+4]=_.elements[3],E[S+5]=_.elements[4],E[S+6]=_.elements[5],E[S+7]=0,E[S+8]=_.elements[6],E[S+9]=_.elements[7],E[S+10]=_.elements[8],E[S+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-S),S):_.toArray(E,S)}function p(_,E,S,A){let M=_.value,d=E+"_"+S;if(Array.isArray(M)){A[d]===void 0&&(A[d]=[]);let b=A[d],L=!1;for(let R=0;R<M.length;R++)x(M[R],b,R)===!0&&(L=!0);return L}return x(M,A,d)}function x(_,E,S){if(E[S]===void 0)return typeof _=="number"||typeof _=="boolean"?E[S]=_:ArrayBuffer.isView(_)?E[S]=_.slice():E[S]=_.clone(),!0;{let A=E[S];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return E[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function v(_){let E=_.uniforms,S=0,A=16;for(let d=0,b=E.length;d<b;d++){let L=Array.isArray(E[d])?E[d]:[E[d]];for(let R=0,I=L.length;R<I;R++){let D=L[R],P=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(E[d])||Array.isArray(D.value),F=S;for(let H=0,q=P.length;H<q;H++){let z=P[H],O=T(z,C),$=S%A,V=$%O.boundary,Q=$+V;S+=V,Q!==0&&A-Q<O.storage&&(S+=A-Q),H===0&&(F=S),S+=O.storage}let Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((S-F)/Float32Array.BYTES_PER_ELEMENT),D.__offset=F}}let M=S%A;return M>0&&(S+=A-M),_.__size=S,_.__cache={},this}function T(_,E){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Vn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Vn("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(_){let E=_.target;E.removeEventListener("dispose",f),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:c,dispose:m}}var zE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Go=null;function BE(){return Go===null&&(Go=new Nr(zE,16,16,cl,bo),Go.name="DFG_LUT",Go.minFilter=ss,Go.magFilter=ss,Go.wrapS=zo,Go.wrapT=zo,Go.generateMipmaps=!1,Go.needsUpdate=!0),Go}var tp=class{constructor(e={}){let{canvas:t=$x(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:p=!1,outputBufferType:x=Ur}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;let T=x,f=new Set([x0,y0,g0]),m=new Set([Ur,_o,mu,Yl,p0,m0]),_=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,d=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wo,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,D=null,P=null,C=null,F=null;this._outputColorSpace=Dr;let Y=0,H=0,q=null,z=-1,O=null,$=new Pi,V=new Pi,Q=null,X=new yi(0),he=0,fe=t.width,u=t.height,j=1,Be=null,He=null,We=new Pi(0,0,fe,u),tt=new Pi(0,0,fe,u),rt=!1,pt=new ql,mt=new Gd,Ge=!1,be=!1,Ee=new $n,at=new de,Ne=new Pi,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function nt(){return q===null?j:1}let te=i;function Ut(U,se){return t.getContext(U,se)}let Yt,en,Ze,qe,Me,Fe,k,a,ue,B,ee,ae,le,Z,re,Ce,Pe,N,ge,De,Ue,Je,Qe;try{let U={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:g,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qt,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",ct,!1),te===null){let se="webgl2";if(te=Ut(se,U),te===null)throw Ut(se)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(U){throw t.removeEventListener("webglcontextlost",qt,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),On("WebGLRenderer: "+U.message),U}function dt(){Yt=new KM(te),Yt.init(),Ue=new DE(te,Yt),en=new BM(te,Yt,e,Ue),Ze=new PE(te,Yt),en.reversedDepthBuffer&&p&&Ze.buffers.depth.setReversed(!0),P=te.createFramebuffer(),C=te.createFramebuffer(),F=te.createFramebuffer(),qe=new e3(te),Me=new yE,Fe=new LE(te,Yt,Ze,Me,en,Ue,qe),k=new ZM(R),a=new Qb(te),Je=new OM(te,a),ue=new jM(te,a,qe,Je),B=new n3(te,ue,a,Je,qe),N=new t3(te,en,Fe),re=new HM(Me),ee=new gE(R,k,Yt,en,Je,re),ae=new FE(R,Me),le=new vE,Z=new EE(Yt),Pe=new FM(R,k,Ze,B,v,l),Ce=new IE(R,B,en),Qe=new OE(te,qe,en,Ze),ge=new zM(te,Yt,qe),De=new QM(te,Yt,qe),qe.programs=ee.programs,R.capabilities=en,R.extensions=Yt,R.properties=Me,R.renderLists=le,R.shadowMap=Ce,R.state=Ze,R.info=qe}T!==Ur&&(L=new s3(T,t.width,t.height,c,s,r));let Xe=new Yg(R,te);this.xr=Xe,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let U=Yt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Yt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(U){U===void 0||U===j||(j=U,this.setSize(fe,u,!1))},this.getSize=function(U){return U.set(fe,u)},this.setSize=function(U,se,ve=!0){if(Xe.isPresenting){Vn("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=U,u=se,t.width=Math.floor(U*j),t.height=Math.floor(se*j),ve===!0&&(t.style.width=U+"px",t.style.height=se+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,U,se)},this.getDrawingBufferSize=function(U){return U.set(fe*j,u*j).floor()},this.setDrawingBufferSize=function(U,se,ve){fe=U,u=se,j=ve,t.width=Math.floor(U*ve),t.height=Math.floor(se*ve),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,U,se)},this.setEffects=function(U){if(T===Ur){On("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let se=0;se<U.length;se++)if(U[se].isOutputPass===!0){Vn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy($)},this.getViewport=function(U){return U.copy(We)},this.setViewport=function(U,se,ve,Se){U.isVector4?We.set(U.x,U.y,U.z,U.w):We.set(U,se,ve,Se),Ze.viewport($.copy(We).multiplyScalar(nt()).round())},this.getScissor=function(U){return U.copy(tt)},this.setScissor=function(U,se,ve,Se){U.isVector4?tt.set(U.x,U.y,U.z,U.w):tt.set(U,se,ve,Se),Ze.scissor(V.copy(tt).multiplyScalar(nt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(U){Ze.setScissorTest(rt=U)},this.setOpaqueSort=function(U){Be=U},this.setTransparentSort=function(U){He=U},this.getClearColor=function(U){return U.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(U=!0,se=!0,ve=!0){let Se=0;if(U){let Ie=!1;if(q!==null){let Rt=q.texture.format;Ie=f.has(Rt)}if(Ie){let Rt=q.texture.type,zt=m.has(Rt),Dt=Pe.getClearColor(),Nt=Pe.getClearAlpha(),ln=Dt.r,yn=Dt.g,Pn=Dt.b;zt?(_[0]=ln,_[1]=yn,_[2]=Pn,_[3]=Nt,te.clearBufferuiv(te.COLOR,0,_)):(E[0]=ln,E[1]=yn,E[2]=Pn,E[3]=Nt,te.clearBufferiv(te.COLOR,0,E))}else Se|=te.COLOR_BUFFER_BIT}se&&(Se|=te.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ve&&(Se|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Se!==0&&te.clear(Se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),D=U},this.dispose=function(){t.removeEventListener("webglcontextlost",qt,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),L!==null&&L.dispose(),Pe.dispose(),le.dispose(),Z.dispose(),Fe.dispose(),Me.dispose(),k.dispose(),B.dispose(),ue.dispose(),Je.dispose(),Qe.dispose(),ee.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",Re),Xe.removeEventListener("sessionend",gt),Mt.stop()};function qt(U){U.preventDefault(),Tg("WebGLRenderer: Context Lost."),I=!0}function bt(){Tg("WebGLRenderer: Context Restored."),I=!1;let U=qe.autoReset,se=Ce.enabled,ve=Ce.autoUpdate,Se=Ce.needsUpdate,Ie=Ce.type;dt(),qe.autoReset=U,Ce.enabled=se,Ce.autoUpdate=ve,Ce.needsUpdate=Se,Ce.type=Ie}function ct(U){On("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Vt(U){let se=U.target;se.removeEventListener("dispose",Vt),un(se)}function un(U){Dn(U),Me.remove(U)}function Dn(U){let se=Me.get(U).programs;se!==void 0&&(se.forEach(function(ve){ee.releaseProgram(ve)}),(U.isShaderMaterial||U.isNodeMaterial)&&ee.releaseShaderCache(U))}this.renderBufferDirect=function(U,se,ve,Se,Ie,Rt){se===null&&(se=Ae);let zt=Ie.isMesh&&Ie.matrixWorld.determinantAffine()<0,Dt=Tn(U,se,ve,Se,Ie);Ze.setMaterial(Se,zt);let Nt=ve.index,ln=1;if(Se.wireframe===!0){if(Nt=ue.getWireframeAttribute(ve),Nt===void 0)return;ln=2}let yn=ve.drawRange,Pn=ve.attributes.position,vt=yn.start*ln,Bn=(yn.start+yn.count)*ln;Rt!==null&&(vt=Math.max(vt,Rt.start*ln),Bn=Math.min(Bn,(Rt.start+Rt.count)*ln)),Nt!==null?(vt=Math.max(vt,0),Bn=Math.min(Bn,Nt.count)):Pn!=null&&(vt=Math.max(vt,0),Bn=Math.min(Bn,Pn.count));let W=Bn-vt;if(W<0||W===1/0)return;Je.setup(Ie,Se,Dt,ve,Nt);let _e,Le=ge;if(Nt!==null&&(_e=a.get(Nt),Le=De,Le.setIndex(_e)),Ie.isMesh)Se.wireframe===!0?(Ze.setLineWidth(Se.wireframeLinewidth*nt()),Le.setMode(te.LINES)):Le.setMode(te.TRIANGLES);else if(Ie.isLine){let et=Se.linewidth;et===void 0&&(et=1),Ze.setLineWidth(et*nt()),Ie.isLineSegments?Le.setMode(te.LINES):Ie.isLineLoop?Le.setMode(te.LINE_LOOP):Le.setMode(te.LINE_STRIP)}else Ie.isPoints?Le.setMode(te.POINTS):Ie.isSprite&&Le.setMode(te.TRIANGLES);if(Ie.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))Le.renderMultiDraw(Ie._multiDrawStarts,Ie._multiDrawCounts,Ie._multiDrawCount);else{let et=Ie._multiDrawStarts,Oe=Ie._multiDrawCounts,ut=Ie._multiDrawCount,ze=Nt?a.get(Nt).bytesPerElement:1,an=Me.get(Se).currentProgram.getUniforms();for(let nn=0;nn<ut;nn++)an.setValue(te,"_gl_DrawID",nn),Le.render(et[nn]/ze,Oe[nn])}else if(Ie.isInstancedMesh)Le.renderInstances(vt,W,Ie.count);else if(ve.isInstancedBufferGeometry){let et=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,Oe=Math.min(ve.instanceCount,et);Le.renderInstances(vt,W,Oe)}else Le.render(vt,W)};function xe(U,se,ve,Se){D!==null&&U.isNodeMaterial&&D.setObject(Se,U),Ge===!0&&re.setState(U,ve,!1),U.transparent===!0&&U.side===to&&U.forceSinglePass===!1?(U.side=Gs,U.needsUpdate=!0,$t(U,se,Se),U.side=al,U.needsUpdate=!0,$t(U,se,Se),U.side=to):$t(U,se,Se)}this.compile=function(U,se,ve=null){ve===null&&(ve=U),D!==null&&D.renderStart(U,se,ve),M=Z.get(ve),M.init(se),b.push(M),ve.traverseVisible(function(Ie){Ie.isLight&&Ie.layers.test(se.layers)&&(M.pushLight(Ie),Ie.castShadow&&M.pushShadow(Ie))}),U!==ve&&U.traverseVisible(function(Ie){Ie.isLight&&Ie.layers.test(se.layers)&&(M.pushLight(Ie),Ie.castShadow&&M.pushShadow(Ie))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),be=this.localClippingEnabled,Ge=re.init(this.clippingPlanes,be),Ge===!0&&re.setGlobalState(this.clippingPlanes,se),D!==null&&Ce.render(M.state.shadowsArray,ve,se);let Se=new Set;return U.traverse(function(Ie){if(!(Ie.isMesh||Ie.isPoints||Ie.isLine||Ie.isSprite))return;let Rt=Ie.material;if(Rt)if(Array.isArray(Rt))for(let zt=0;zt<Rt.length;zt++){let Dt=Rt[zt];xe(Dt,ve,se,Ie),Se.add(Dt)}else xe(Rt,ve,se,Ie),Se.add(Rt)}),M=b.pop(),D!==null&&D.renderEnd(),Se},this.compileAsync=function(U,se,ve=null){let Se=this.compile(U,se,ve);return new Promise(Ie=>{function Rt(){if(Se.forEach(function(zt){let Nt=Me.get(zt).currentProgram;(Nt===void 0||Nt.isReady())&&Se.delete(zt)}),Se.size===0){Ie(U);return}setTimeout(Rt,10)}Yt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ve=null;function Te(U){Ve&&Ve(U)}function Re(){Mt.stop()}function gt(){Mt.start()}let Mt=new Sv;Mt.setAnimationLoop(Te),typeof self<"u"&&Mt.setContext(self),this.setAnimationLoop=function(U){Ve=U,Xe.setAnimationLoop(U),U===null?Mt.stop():Mt.start()},Xe.addEventListener("sessionstart",Re),Xe.addEventListener("sessionend",gt),this.render=function(U,se){if(se!==void 0&&se.isCamera!==!0){On("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(U,se);let ve=Xe.enabled===!0&&Xe.isPresenting===!0,Se=L!==null&&(q===null||ve)&&L.begin(R,q);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(se),se=Xe.getCamera()),U.isScene===!0&&U.onBeforeRender(R,U,se,q),M=Z.get(U,b.length),M.init(se),M.state.textureUnits=Fe.getTextureUnits(),b.push(M),Ee.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),se.isArrayCamera?mt.setFromArrayCamera(se):pt.setFromProjectionMatrix(Ee,jr,se.reversedDepth),be=this.localClippingEnabled,Ge=re.init(this.clippingPlanes,be),A=le.get(U,d.length),A.init(),d.push(A),this.info.render.frame++,Xe.enabled===!0&&Xe.isPresenting===!0){let zt=R.xr.getDepthSensingMesh();zt!==null&&Ft(zt,se,-1/0,R.sortObjects)}Ft(U,se,0,R.sortObjects),A.finish(),D!==null&&D.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(Be,He),ke=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,ke&&Pe.addToRenderList(A,U),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&re.beginShadows();let Ie=M.state.shadowsArray;if(Ce.render(Ie,U,se),Ge===!0&&re.endShadows(),(Se&&L.hasRenderPass())===!1){let zt=A.opaque,Dt=A.transmissive;if(M.setupLights(),se.isArrayCamera){let Nt=se.cameras;if(Dt.length>0)for(let ln=0,yn=Nt.length;ln<yn;ln++){let Pn=Nt[ln];tn(zt,Dt,U,Pn)}ke&&Pe.render(U);for(let ln=0,yn=Nt.length;ln<yn;ln++){let Pn=Nt[ln];Ye(A,U,Pn,Pn.viewport)}}else Dt.length>0&&tn(zt,Dt,U,se),ke&&Pe.render(U),Ye(A,U,se)}q!==null&&H===0&&(Fe.updateMultisampleRenderTarget(q),Fe.updateRenderTargetMipmap(q)),Se&&L.end(R),U.isScene===!0&&U.onAfterRender(R,U,se),Je.resetDefaultState(),z=-1,O=null,b.pop(),b.length>0?(M=b[b.length-1],Fe.setTextureUnits(M.state.textureUnits),Ge===!0&&re.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,D!==null&&D.renderEnd()};function Ft(U,se,ve,Se){if(U.visible===!1)return;if(U.layers.test(se.layers)){if(U.isGroup)ve=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(se);else if(U.isLight)M.pushLight(U),U.castShadow&&M.pushShadow(U);else if(U.isSprite){let zt=se.isArrayCamera?mt:pt;if(!U.frustumCulled||U.intersectsFrustum(zt)){Se&&Ne.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Ee);let Dt=B.update(U),Nt=U.material;Nt.visible&&A.push(U,Dt,Nt,ve,Ne.z,null,se)}}else if(U.isMesh||U.isLine||U.isPoints){let zt=se.isArrayCamera?mt:pt;if(!U.frustumCulled||U.intersectsFrustum(zt)){let Dt=B.update(U),Nt=U.material;if(Se&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Ne.copy(U.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Ne.copy(Dt.boundingSphere.center)),Ne.applyMatrix4(U.matrixWorld).applyMatrix4(Ee)),Array.isArray(Nt)){let ln=Dt.groups;for(let yn=0,Pn=ln.length;yn<Pn;yn++){let vt=ln[yn],Bn=Nt[vt.materialIndex];Bn&&Bn.visible&&A.push(U,Dt,Bn,ve,Ne.z,vt,se)}}else Nt.visible&&A.push(U,Dt,Nt,ve,Ne.z,null,se)}}}let Rt=U.children;for(let zt=0,Dt=Rt.length;zt<Dt;zt++)Ft(Rt[zt],se,ve,Se)}function Ye(U,se,ve,Se){let{opaque:Ie,transmissive:Rt,transparent:zt}=U;M.setupLightsView(ve),Ge===!0&&re.setGlobalState(R.clippingPlanes,ve),Se&&Ze.viewport($.copy(Se)),Ie.length>0&&Kt(Ie,se,ve),Rt.length>0&&Kt(Rt,se,ve),zt.length>0&&Kt(zt,se,ve),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function tn(U,se,ve,Se){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Se.id]===void 0){let vt=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Se.id]=new qs(1,1,{generateMipmaps:!0,type:vt?bo:Ur,minFilter:no,samples:Math.max(4,en.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ui.workingColorSpace})}let Rt=M.state.transmissionRenderTarget[Se.id],zt=Se.viewport||$;Rt.setSize(zt.z*R.transmissionResolutionScale,zt.w*R.transmissionResolutionScale);let Dt=R.getRenderTarget(),Nt=R.getActiveCubeFace(),ln=R.getActiveMipmapLevel();R.setRenderTarget(Rt),R.getClearColor(X),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),ke&&Pe.render(ve);let yn=R.toneMapping;R.toneMapping=Wo;let Pn=Se.viewport;if(Se.viewport!==void 0&&(Se.viewport=void 0),M.setupLightsView(Se),Ge===!0&&re.setGlobalState(R.clippingPlanes,Se),Kt(U,ve,Se),Fe.updateMultisampleRenderTarget(Rt),Fe.updateRenderTargetMipmap(Rt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Bn=0,W=se.length;Bn<W;Bn++){let _e=se[Bn],{object:Le,geometry:et,material:Oe,group:ut}=_e;if(Oe.side===to&&Le.layers.test(Se.layers)){let ze=Oe.side;Oe.side=Gs,Oe.needsUpdate=!0,bn(Le,ve,Se,et,Oe,ut),Oe.side=ze,Oe.needsUpdate=!0,vt=!0}}vt===!0&&(Fe.updateMultisampleRenderTarget(Rt),Fe.updateRenderTargetMipmap(Rt))}R.setRenderTarget(Dt,Nt,ln),R.setClearColor(X,he),Pn!==void 0&&(Se.viewport=Pn),R.toneMapping=yn}function Kt(U,se,ve){let Se=se.isScene===!0?se.overrideMaterial:null;for(let Ie=0,Rt=U.length;Ie<Rt;Ie++){let zt=U[Ie],{object:Dt,geometry:Nt,group:ln}=zt,yn=zt.material;yn.allowOverride===!0&&Se!==null&&(yn=Se),Dt.layers.test(ve.layers)&&bn(Dt,se,ve,Nt,yn,ln)}}function bn(U,se,ve,Se,Ie,Rt){D!==null&&Ie.isNodeMaterial&&D.setObject(U,Ie),U.onBeforeRender(R,se,ve,Se,Ie,Rt),U.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Ie.onBeforeRender(R,se,ve,Se,U,Rt),Ie.transparent===!0&&Ie.side===to&&Ie.forceSinglePass===!1?(Ie.side=Gs,Ie.needsUpdate=!0,R.renderBufferDirect(ve,se,Se,Ie,U,Rt),Ie.side=al,Ie.needsUpdate=!0,R.renderBufferDirect(ve,se,Se,Ie,U,Rt),Ie.side=to):R.renderBufferDirect(ve,se,Se,Ie,U,Rt),U.onAfterRender(R,se,ve,Se,Ie,Rt)}function Tt(U){let se=0;for(let ve of U)ve.texture!==null&&se++;return se}function $t(U,se,ve){se.isScene!==!0&&(se=Ae);let Se=Me.get(U),Ie=M.state.lights,Rt=M.state.shadowsArray,zt=Ie.state.version,Dt=ee.getParameters(U,Ie.state,Rt,se,ve,M.state.lightProbeGridArray),Nt=ee.getProgramCacheKey(Dt),ln=Se.programs;Se.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?se.environment:null,Se.fog=se.fog;let yn=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;Se.envMap=k.get(U.envMap||Se.environment,yn),Se.envMapRotation=Se.environment!==null&&U.envMap===null?se.environmentRotation:U.envMapRotation,ln===void 0&&(U.addEventListener("dispose",Vt),ln=new Map,Se.programs=ln,Se.programVariants=new Map);let Pn=ln.get(Nt);if(Pn!==void 0){if(Se.currentProgram===Pn&&Se.lightsStateVersion===zt)return Nn(U,Dt),Pn}else Dt.uniforms=ee.getUniforms(U),D!==null&&U.isNodeMaterial&&D.build(U,ve,Dt),U.onBeforeCompile(Dt,R),Pn=ee.acquireProgram(Dt,Nt),ln.set(Nt,Pn),Se.uniforms=Dt.uniforms;let vt=Se.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(vt.clippingPlanes=re.uniform),Nn(U,Dt),Se.needsLights=pn(U),Se.lightsStateVersion=zt,Se.needsLights&&(vt.ambientLightColor.value=Ie.state.ambient,vt.sunLights.value=Ie.state.sun,vt.sunLightShadows.value=Ie.state.sunShadow,vt.directionalLights.value=Ie.state.directional,vt.directionalLightShadows.value=Ie.state.directionalShadow,vt.spotLights.value=Ie.state.spot,vt.spotLightShadows.value=Ie.state.spotShadow,vt.rectAreaLights.value=Ie.state.rectArea,vt.ltc_1.value=Ie.state.rectAreaLTC1,vt.ltc_2.value=Ie.state.rectAreaLTC2,vt.pointLights.value=Ie.state.point,vt.pointLightShadows.value=Ie.state.pointShadow,vt.hemisphereLights.value=Ie.state.hemi,vt.sunShadowMatrix.value=Ie.state.sunShadowMatrix,vt.sunShadowCascade.value=Ie.state.sunShadowCascade,vt.directionalShadowMatrix.value=Ie.state.directionalShadowMatrix,vt.spotLightMatrix.value=Ie.state.spotLightMatrix,vt.spotLightMap.value=Ie.state.spotLightMap,vt.pointShadowMatrix.value=Ie.state.pointShadowMatrix),Se.numLightProbeGrids=Tt(M.state.lightProbeGridArray),Se.currentProgram=Pn,Se.uniformsList=null,Pn}function zn(U,se,ve,Se,Ie){let Rt=Me.get(U),zt=Rt.currentProgram.id+","+Se+","+Ie,Dt=Rt.programVariants.get(zt);return Dt===void 0?(Dt=$t(U,se,ve),Rt.programVariants.set(zt,Dt)):(Rt.currentProgram=Dt,Rt.uniformsList=null,Rt.outputColorSpace=Se,Rt.toneMapping=Ie),Dt}function vn(U){if(U.uniformsList===null){let se=U.currentProgram.getUniforms();U.uniformsList=yu.seqWithValue(se.seq,U.uniforms)}return U.uniformsList}function Nn(U,se){let ve=Me.get(U);ve.outputColorSpace=se.outputColorSpace,ve.batching=se.batching,ve.batchingColor=se.batchingColor,ve.instancing=se.instancing,ve.instancingColor=se.instancingColor,ve.instancingMorph=se.instancingMorph,ve.skinning=se.skinning,ve.morphTargets=se.morphTargets,ve.morphNormals=se.morphNormals,ve.morphColors=se.morphColors,ve.morphTargetsCount=se.morphTargetsCount,ve.numClippingPlanes=se.numClippingPlanes,ve.numIntersection=se.numClipIntersection,ve.vertexAlphas=se.vertexAlphas,ve.vertexTangents=se.vertexTangents,ve.toneMapping=se.toneMapping}function Tn(U,se,ve,Se,Ie){se.isScene!==!0&&(se=Ae),Fe.resetTextureUnits();let Rt=se.fog,zt=Se.isMeshStandardMaterial||Se.isMeshLambertMaterial||Se.isMeshPhongMaterial?se.environment:null,Dt=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ui.workingColorSpace,Nt=Se.isMeshStandardMaterial||Se.isMeshLambertMaterial&&!Se.envMap||Se.isMeshPhongMaterial&&!Se.envMap,ln=k.get(Se.envMap||zt,Nt),yn=Se.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,Pn=!!ve.attributes.tangent&&(!!Se.normalMap||Se.anisotropy>0),vt=!!ve.morphAttributes.position,Bn=!!ve.morphAttributes.normal,W=!!ve.morphAttributes.color,_e=Wo;Se.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(_e=R.toneMapping);let Le=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,et=Le!==void 0?Le.length:0,Oe=Me.get(Se),ut=M.state.lights;if(Ge===!0&&(be===!0||U!==O)){let mn=U===O&&Se.id===z;re.setState(Se,U,mn)}let ze=!1,an=!1;Se.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==ut.state.version||Ie.isBatchedMesh&&Oe.batching===!1||!Ie.isBatchedMesh&&Oe.batching===!0||Ie.isBatchedMesh&&Oe.batchingColor===!0&&Ie._colorsTexture===null||Ie.isBatchedMesh&&Oe.batchingColor===!1&&Ie._colorsTexture!==null||Ie.isInstancedMesh&&Oe.instancing===!1||!Ie.isInstancedMesh&&Oe.instancing===!0||Ie.isSkinnedMesh&&Oe.skinning===!1||!Ie.isSkinnedMesh&&Oe.skinning===!0||Ie.isInstancedMesh&&Oe.instancingColor===!0&&Ie.instanceColor===null||Ie.isInstancedMesh&&Oe.instancingColor===!1&&Ie.instanceColor!==null||Ie.isInstancedMesh&&Oe.instancingMorph===!0&&Ie.morphTexture===null||Ie.isInstancedMesh&&Oe.instancingMorph===!1&&Ie.morphTexture!==null||Oe.envMap!==ln||Se.fog===!0&&Oe.fog!==Rt||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==re.numPlanes||Oe.numIntersection!==re.numIntersection)||Oe.vertexAlphas!==yn||Oe.vertexTangents!==Pn||Oe.morphTargets!==vt||Oe.morphNormals!==Bn||Oe.morphColors!==W||Oe.morphTargetsCount!==et||Oe.numLightProbeGrids!==Tt(M.state.lightProbeGridArray)?ze=!0:(Oe.outputColorSpace!==Dt||Oe.toneMapping!==_e)&&(an=!0):(ze=!0,Oe.__version=Se.version);let nn=Oe.currentProgram;(ze===!0||an===!0)&&(nn=an===!0?zn(Se,se,Ie,Dt,_e):$t(Se,se,Ie),D&&Se.isNodeMaterial&&D.onUpdateProgram(Se,nn,Oe));let je=!1,sn=!1,it=!1,rn=nn.getUniforms(),ht=Oe.uniforms;if(Ze.useProgram(nn.program)&&(je=!0,sn=!0,it=!0),Se.id!==z&&(z=Se.id,sn=!0),je||O!==U){Ze.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),rn.setValue(te,"projectionMatrix",U.projectionMatrix),rn.setValue(te,"viewMatrix",U.matrixWorldInverse);let wn=rn.map.cameraPosition;wn!==void 0&&wn.setValue(te,at.setFromMatrixPosition(U.matrixWorld)),en.logarithmicDepthBuffer&&rn.setValue(te,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Se.isMeshPhongMaterial||Se.isMeshToonMaterial||Se.isMeshLambertMaterial||Se.isMeshBasicMaterial||Se.isMeshStandardMaterial||Se.isShaderMaterial)&&rn.setValue(te,"isOrthographic",U.isOrthographicCamera===!0),O!==U&&(O=U,sn=!0,it=!0)}if(Oe.needsLights&&(ut.state.sunShadowMap.length>0&&rn.setValue(te,"sunShadowMap",ut.state.sunShadowMap,Fe),ut.state.directionalShadowMap.length>0&&rn.setValue(te,"directionalShadowMap",ut.state.directionalShadowMap,Fe),ut.state.spotShadowMap.length>0&&rn.setValue(te,"spotShadowMap",ut.state.spotShadowMap,Fe),ut.state.pointShadowMap.length>0&&rn.setValue(te,"pointShadowMap",ut.state.pointShadowMap,Fe)),Ie.isSkinnedMesh){rn.setOptional(te,Ie,"bindMatrix"),rn.setOptional(te,Ie,"bindMatrixInverse");let mn=Ie.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),rn.setValue(te,"boneTexture",mn.boneTexture,Fe))}Ie.isBatchedMesh&&(rn.setOptional(te,Ie,"batchingTexture"),rn.setValue(te,"batchingTexture",Ie._matricesTexture,Fe),rn.setOptional(te,Ie,"batchingIdTexture"),rn.setValue(te,"batchingIdTexture",Ie._indirectTexture,Fe),rn.setOptional(te,Ie,"batchingColorTexture"),Ie._colorsTexture!==null&&rn.setValue(te,"batchingColorTexture",Ie._colorsTexture,Fe));let Gt=ve.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&N.update(Ie,ve,nn),(sn||Oe.receiveShadow!==Ie.receiveShadow)&&(Oe.receiveShadow=Ie.receiveShadow,rn.setValue(te,"receiveShadow",Ie.receiveShadow)),(Se.isMeshStandardMaterial||Se.isMeshLambertMaterial||Se.isMeshPhongMaterial)&&Se.envMap===null&&se.environment!==null&&(ht.envMapIntensity.value=se.environmentIntensity),ht.dfgLUT!==void 0&&(ht.dfgLUT.value=BE()),sn){if(rn.setValue(te,"toneMappingExposure",R.toneMappingExposure),Oe.needsLights&&Wt(ht,it),Rt&&Se.fog===!0&&ae.refreshFogUniforms(ht,Rt),ae.refreshMaterialUniforms(ht,Se,j,u,M.state.transmissionRenderTarget[U.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let mn=S,wn=0;for(let ri of M.state.lightProbeGridArray)ri.texture!==null&&(mn.textures[wn]=ri.texture,mn.min[wn]=ri.boundingBox.min,mn.max[wn]=ri.boundingBox.max,mn.resolution[wn]=ri.resolution,mn.intensity[wn]=ri.intensity,wn++);for(let ri in mn)mn[ri].length=wn;ht.probesSH.value=mn.textures,ht.probesMin.value=mn.min,ht.probesMax.value=mn.max,ht.probesResolution.value=mn.resolution,ht.probesIntensity.value=mn.intensity}yu.upload(te,vn(Oe),ht,Fe)}if(Se.isShaderMaterial&&Se.uniformsNeedUpdate===!0&&(yu.upload(te,vn(Oe),ht,Fe),Se.uniformsNeedUpdate=!1),Se.isSpriteMaterial&&rn.setValue(te,"center",Ie.center),rn.setValue(te,"modelViewMatrix",Ie.modelViewMatrix),rn.setValue(te,"normalMatrix",Ie.normalMatrix),rn.setValue(te,"modelMatrix",Ie.matrixWorld),Se.uniformsGroups!==void 0){let mn=Se.uniformsGroups;for(let wn=0,ri=mn.length;wn<ri;wn++){let pi=mn[wn];Qe.update(pi,nn),Qe.bind(pi,nn)}}return nn}function Wt(U,se){U.ambientLightColor.needsUpdate=se,U.sunLights.needsUpdate=se,U.sunLightShadows.needsUpdate=se,U.directionalLights.needsUpdate=se,U.directionalLightShadows.needsUpdate=se,U.pointLights.needsUpdate=se,U.pointLightShadows.needsUpdate=se,U.spotLights.needsUpdate=se,U.spotLightShadows.needsUpdate=se,U.rectAreaLights.needsUpdate=se,U.hemisphereLights.needsUpdate=se}function pn(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(U,se,ve){let Se=Me.get(U);Se.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,Se.__autoAllocateDepthBuffer===!1&&(Se.__useRenderToTexture=!1),Me.get(U.texture).__webglTexture=se,Me.get(U.depthTexture).__webglTexture=Se.__autoAllocateDepthBuffer?void 0:ve,Se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,se){let ve=Me.get(U);ve.__webglFramebuffer=se,ve.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(U,se=0,ve=0){q=U,Y=se,H=ve;let Se=null,Ie=!1,Rt=!1;if(U){let Dt=Me.get(U);if(Dt.__useDefaultFramebuffer!==void 0){Ze.bindFramebuffer(te.FRAMEBUFFER,Dt.__webglFramebuffer),$.copy(U.viewport),V.copy(U.scissor),Q=U.scissorTest,Ze.viewport($),Ze.scissor(V),Ze.setScissorTest(Q),z=-1;return}else if(Dt.__webglFramebuffer===void 0)Fe.setupRenderTarget(U);else if(Dt.__hasExternalTextures)Fe.rebindTextures(U,Me.get(U.texture).__webglTexture,Me.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let yn=U.depthTexture;if(Dt.__boundDepthTexture!==yn){if(yn!==null&&Me.has(yn)&&(U.width!==yn.image.width||U.height!==yn.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(U)}}let Nt=U.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Rt=!0);let ln=Me.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ln[se])?Se=ln[se][ve]:Se=ln[se],Ie=!0):U.samples>0&&Fe.useMultisampledRTT(U)===!1?Se=Me.get(U).__webglMultisampledFramebuffer:Array.isArray(ln)?Se=ln[ve]:Se=ln,$.copy(U.viewport),V.copy(U.scissor),Q=U.scissorTest}else $.copy(We).multiplyScalar(j).round(),V.copy(tt).multiplyScalar(j).round(),Q=rt;if(ve!==0&&(Se=P),Ze.bindFramebuffer(te.FRAMEBUFFER,Se)&&Ze.drawBuffers(U,Se),Ze.viewport($),Ze.scissor(V),Ze.setScissorTest(Q),Ie){let Dt=Me.get(U.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+se,Dt.__webglTexture,ve)}else if(Rt){let Dt=se;for(let Nt=0;Nt<U.textures.length;Nt++){let ln=Me.get(U.textures[Nt]);te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0+Nt,ln.__webglTexture,ve,Dt)}}else if(U!==null&&ve!==0){let Dt=Me.get(U.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,Dt.__webglTexture,ve)}z=-1};function Pt(U){let se=Me.get(U);return(se.__readFormat!==U.format||se.__readType!==U.type)&&(se.__readFormat=U.format,se.__readType=U.type,se.__formatReadable=en.textureFormatReadable(U.format),se.__typeReadable=en.textureTypeReadable(U.type)),se}this.readRenderTargetPixels=function(U,se,ve,Se,Ie,Rt,zt,Dt=0){if(!(U&&U.isWebGLRenderTarget)){On("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Me.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let ln=Ze.getBoundFramebuffer(te.READ_FRAMEBUFFER);Ze.bindFramebuffer(te.READ_FRAMEBUFFER,Nt);try{let yn=U.textures[Dt],Pn=yn.format,vt=yn.type;U.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+Dt);let Bn=Pt(yn);if(Bn.__formatReadable===!1){On("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bn.__typeReadable===!1){On("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=U.width-Se&&ve>=0&&ve<=U.height-Ie&&te.readPixels(se,ve,Se,Ie,Ue.convert(Pn),Ue.convert(vt),Rt)}finally{Ze.bindFramebuffer(te.READ_FRAMEBUFFER,ln)}}},this.readRenderTargetPixelsAsync=async function(U,se,ve,Se,Ie,Rt,zt,Dt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Me.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(se>=0&&se<=U.width-Se&&ve>=0&&ve<=U.height-Ie){let ln=Ze.getBoundFramebuffer(te.READ_FRAMEBUFFER);Ze.bindFramebuffer(te.READ_FRAMEBUFFER,Nt);let yn=U.textures[Dt],Pn=yn.format,vt=yn.type;U.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+Dt);let Bn=Pt(yn);if(Bn.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bn.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let W=te.createBuffer();te.bindBuffer(te.PIXEL_PACK_BUFFER,W),te.bufferData(te.PIXEL_PACK_BUFFER,Rt.byteLength,te.STREAM_READ),te.readPixels(se,ve,Se,Ie,Ue.convert(Pn),Ue.convert(vt),0),te.bindBuffer(te.PIXEL_PACK_BUFFER,null),Ze.bindFramebuffer(te.READ_FRAMEBUFFER,ln);let _e=te.fenceSync(te.SYNC_GPU_COMMANDS_COMPLETE,0);return te.flush(),await Zx(te,_e,4),te.bindBuffer(te.PIXEL_PACK_BUFFER,W),te.getBufferSubData(te.PIXEL_PACK_BUFFER,0,Rt),te.bindBuffer(te.PIXEL_PACK_BUFFER,null),te.deleteBuffer(W),te.deleteSync(_e),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,se=null,ve=0){let Se=Math.pow(2,-ve),Ie=Math.floor(U.image.width*Se),Rt=Math.floor(U.image.height*Se),zt=se!==null?se.x:0,Dt=se!==null?se.y:0;Fe.setTexture2D(U,0),Ze.activeTexture(te.TEXTURE0),te.copyTexSubImage2D(te.TEXTURE_2D,ve,0,0,zt,Dt,Ie,Rt),Ze.unbindTexture()},this.copyTextureToTexture=function(U,se,ve=null,Se=null,Ie=0,Rt=0){let zt,Dt,Nt,ln,yn,Pn,vt,Bn,W,_e=U.isCompressedTexture?U.mipmaps[Rt]:U.image;if(ve!==null)zt=ve.max.x-ve.min.x,Dt=ve.max.y-ve.min.y,Nt=ve.isBox3?ve.max.z-ve.min.z:1,ln=ve.min.x,yn=ve.min.y,Pn=ve.isBox3?ve.min.z:0;else{let rn=Math.pow(2,-Ie);zt=Math.floor(U.width*rn),Dt=Math.floor(U.height*rn),U.isDataArrayTexture?Nt=_e.depth:U.isData3DTexture?Nt=Math.floor(_e.depth*rn):Nt=1,ln=0,yn=0,Pn=0}Se!==null?(vt=Se.x,Bn=Se.y,W=Se.z):(vt=0,Bn=0,W=0);let Le=Ue.convert(se.format),et=Ue.convert(se.type),Oe;se.isData3DTexture?(Fe.setTexture3D(se,0),Oe=te.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Fe.setTexture2DArray(se,0),Oe=te.TEXTURE_2D_ARRAY):(Fe.setTexture2D(se,0),Oe=te.TEXTURE_2D),Ze.activeTexture(te.TEXTURE0),Ze.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,se.flipY),Ze.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),Ze.pixelStorei(te.UNPACK_ALIGNMENT,se.unpackAlignment);let ut=Ze.getParameter(te.UNPACK_ROW_LENGTH),ze=Ze.getParameter(te.UNPACK_IMAGE_HEIGHT),an=Ze.getParameter(te.UNPACK_SKIP_PIXELS),nn=Ze.getParameter(te.UNPACK_SKIP_ROWS),je=Ze.getParameter(te.UNPACK_SKIP_IMAGES);Ze.pixelStorei(te.UNPACK_ROW_LENGTH,_e.width),Ze.pixelStorei(te.UNPACK_IMAGE_HEIGHT,_e.height),Ze.pixelStorei(te.UNPACK_SKIP_PIXELS,ln),Ze.pixelStorei(te.UNPACK_SKIP_ROWS,yn),Ze.pixelStorei(te.UNPACK_SKIP_IMAGES,Pn);let sn=U.isDataArrayTexture||U.isData3DTexture,it=se.isDataArrayTexture||se.isData3DTexture;if(U.isDepthTexture){let rn=Me.get(U),ht=Me.get(se),Gt=Me.get(rn.__renderTarget),mn=Me.get(ht.__renderTarget);Ze.bindFramebuffer(te.READ_FRAMEBUFFER,Gt.__webglFramebuffer),Ze.bindFramebuffer(te.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let wn=0;wn<Nt;wn++)sn&&(te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,Me.get(U).__webglTexture,Ie,Pn+wn),te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,Me.get(se).__webglTexture,Rt,W+wn)),te.blitFramebuffer(ln,yn,ln+zt,yn+Dt,vt,Bn,vt+zt,Bn+Dt,te.DEPTH_BUFFER_BIT,te.NEAREST);Ze.bindFramebuffer(te.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else if(Ie!==0||U.isRenderTargetTexture||Me.has(U)){let rn=Me.get(U),ht=Me.get(se);Ze.bindFramebuffer(te.READ_FRAMEBUFFER,C),Ze.bindFramebuffer(te.DRAW_FRAMEBUFFER,F);for(let Gt=0;Gt<Nt;Gt++)sn?te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,rn.__webglTexture,Ie,Pn+Gt):te.framebufferTexture2D(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,rn.__webglTexture,Ie),it?te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,ht.__webglTexture,Rt,W+Gt):te.framebufferTexture2D(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,ht.__webglTexture,Rt),Ie!==0?te.blitFramebuffer(ln,yn,ln+zt,yn+Dt,vt,Bn,vt+zt,Bn+Dt,te.COLOR_BUFFER_BIT,te.NEAREST):it?te.copyTexSubImage3D(Oe,Rt,vt,Bn,W+Gt,ln,yn,zt,Dt):te.copyTexSubImage2D(Oe,Rt,vt,Bn,ln,yn,zt,Dt);Ze.bindFramebuffer(te.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else it?U.isDataTexture||U.isData3DTexture?te.texSubImage3D(Oe,Rt,vt,Bn,W,zt,Dt,Nt,Le,et,_e.data):se.isCompressedArrayTexture?te.compressedTexSubImage3D(Oe,Rt,vt,Bn,W,_e.width,_e.height,Nt,Le,_e.data):te.texSubImage3D(Oe,Rt,vt,Bn,W,zt,Dt,Nt,Le,et,_e):U.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,Rt,vt,Bn,zt,Dt,Le,et,_e.data):U.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,Rt,vt,Bn,_e.width,_e.height,Le,_e.data):te.texSubImage2D(te.TEXTURE_2D,Rt,vt,Bn,zt,Dt,Le,et,_e);Ze.pixelStorei(te.UNPACK_ROW_LENGTH,ut),Ze.pixelStorei(te.UNPACK_IMAGE_HEIGHT,ze),Ze.pixelStorei(te.UNPACK_SKIP_PIXELS,an),Ze.pixelStorei(te.UNPACK_SKIP_ROWS,nn),Ze.pixelStorei(te.UNPACK_SKIP_IMAGES,je),Rt===0&&se.generateMipmaps===!0&&se.mipmapsAutoUpdate===!0&&te.generateMipmap(Oe),Ze.unbindTexture()},this.initRenderTarget=function(U){Me.get(U).__webglFramebuffer===void 0&&Fe.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Fe.setTextureCube(U,0):U.isData3DTexture?Fe.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Fe.setTexture2DArray(U,0):Fe.setTexture2D(U,0),Ze.unbindTexture()},this.resetState=function(){Y=0,H=0,q=null,Ze.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ui._getDrawingBufferColorSpace(e),t.unpackColorSpace=ui._getUnpackColorSpace()}};var Yn=[.6101936608636911,.7086119932610606,.3543059966305303],sp=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Yo=[-.42,1.06,1.3],ul={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},hl={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5,baby:2.6,signDino:17},Wh={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5,signBee:17},Jl={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5,signCroc:17},Zl={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},qh={ute:[-.766,-.828,.453,.719],gum1:[-.938,-.68,.195,.195],gum2:[-.992,-.688,.203,.203],gum3:[-.961,-.664,.273,.273],spinifex:[-.992,-.984,.992,.977],rock1:[-.945,-.953,.992,.945],rock2:[-.984,-.93,1,.953],mound:[-.695,-.57,.656,.563],dune:[-.93,-.492,.945,.531],daisy:[-1,-.797,.195,.172],bloom:[-1,-.797,.328,.203],tulip:[-.977,-.906,.289,.367],wattle:[-.977,-.867,.211,.18],brush:[-1,-.836,.203,.18],toadstool:[-.914,-.703,.422,.359],tuft:[-.891,-.594,.43,.438],clover:[-.93,-.711,.93,.82],ladybird:[-.977,-.977,.977,.984],can:[-.852,-.57,.398,.398],snapPot:[-.938,-.75,.352,.344],signBee:[-1,-.906,.578,.148],fig:[-.938,-.68,.313,.336],fanpalm:[-.922,-.664,.227,.211],treefern:[-.93,-.672,.305,.297],bigleaf:[-1,-.852,.594,.633],fern:[-1,-.992,1,1],hibiscus:[-.992,-.82,.828,.766],scute:[-.867,-.961,.883,.953],walker:[-.992,-.742,.297,.289],crocFace:[-.75,-.75,.5,.813],thicket:[-1,-.727,.875,.578],banana:[-1,-1,.344,.406],signCroc:[-1,-.703,.625,.172],sheep:[-.875,-.914,.766,.859],graze:[-.859,-.977,.859,.859],doze:[-.938,-.992,.938,.977],turbine:[-.969,-.711,.188,.188],shed:[-.906,-.961,.531,.547],fence:[-1,-.352,.938,.344],bale:[-1,-.797,.781,.789],pine:[-.961,-.672,.195,.195],homestead:[-.813,-.586,.852,.477],signpost:[-1,-.602,.273,.25],bigBody:[-1,-.672,.375,.211],swing:[-.969,-.711,.188,.188],posy:[-.992,-.992,1,1],spike:[-1,-.969,.969,.961],snowman:[-1,-.797,.617,.594],welcome:[-1,-.719,.742,.188],cow:[-1,-1,.516,.68],cowGraze:[-.789,-.953,.594,.813]},Nv=[2.073639537722758,-2.073639537722758],kv={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},fr={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#fbd02a",wattleLeaf:"#7ea25a",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c",wombat:"#8f6b53",wombat2:"#6f513e",wombatPale:"#c9a88a",wombatNose:"#3d2c2b",wagonBody:"#dfc08c",wagonRoof:"#f6f1e6",swag:"#5f7f4a",jerry:"#d8402c",taxiBody:"#f8c51f",taxiSign:"#ff9d2e",limoBody:"#f7f3ee",limoRoof:"#ece5da",busTop:"#f7f4ec",busBlue:"#2f7fd0",busGold:"#f9c32b",signRed:"#dd3127",farmRed:"#d92f22",dumpYellow:"#f2a713",dumpDark:"#c47f0c",ore:"#b8482a",oreLight:"#cf6238",digOrange:"#f0781c",digDark:"#4a4453",postRed:"#dc2c22",crate:"#3b8fd8",crateDark:"#2c74b8",whip:"#ff8a1e",hoverRed:"#e23222",hoverYellow:"#fccb22",skirting:"#3a3548",hull:"#6fa8dc",hullPale:"#dfe9f2",shipRed:"#e8402e",starGold:"#ffd23c",hideWhite:"#f8f3e8",hideBlack:"#36303a",cowPink:"#f0a79a",horsey:"#fbf7f2",horseyShade:"#eadff0",maneBlue:"#7cc4ee",manePurple:"#b48be6",manePink:"#f79cc8",maneGold:"#ffd76a",hornGold:"#f8bf2c",camelTan:"#d49a5a",camelLight:"#e8bd84",camelTuft:"#a56a36",rugBlue:"#3a7fc4",rugRed:"#cf3b2c",rugCream:"#f4e2bf",lash:"#4a3226",dodgemPink:"#ef4a95",dodgemGold:"#ffc928",dodgemSeat:"#3f9fd8",totBlue:"#2f9fe0",raceGreen:"#1f8f4c",raceGold:"#ffc61a",helmet1:"#e2301f",helmet2:"#fbf6ea",visor:"#5fb4dc",visorEdge:"#2b2f52",quadBlue:"#2f80dc",monsterPurple:"#8a4fd0",monsterLime:"#a6dc2c",spring:"#ffcf2a",vanRed:"#e2281f",parcel:"#cf9d62",parcelBlue:"#6fb6e8",string:"#f3e6cf",engineRed:"#d9241c",checkYellow:"#fbd02a",checkWhite:"#fbf6ea",hose:"#ffd23c",amboWhite:"#fbf7f0",amboOrange:"#f2672a",heart:"#e8303a",plaster:"#eeb98d",plasterPad:"#f8dcc0",lampBlue:"#2f8df2",bullHide:"#9c4a28",bullDark:"#6d2f1c",bullNose:"#5a3430",bullHorn:"#f4e6c6",bullRope:"#f4d9a0",policeWhite:"#fbf8f4",policeBlue:"#2152c4",craneBlue:"#22a6d6",craneGold:"#ffbe1e",hookRed:"#e6382c",jetWhite:"#fbf8f2",jetGreen:"#1f8a5b",jetGold:"#ffc528",jetGrey:"#cfd9e0",jetWindow:"#33506c",jetFan:"#e9eef2",jetInk:"#3a4350",boatOrange:"#ff7420",boatCream:"#fff6e2",boatNavy:"#24457c",boatGlass:"#8fd3ea",teak:"#c98a4e",teakDark:"#8f5a30",motorInk:"#39414f",eskyRed:"#e5402c",donutTan:"#eeb071",donutPink:"#ff86bd",donutWhite:"#fff8ee",donutBlue:"#48b4ea",donutGreen:"#79c94c",donutRed:"#ee4636",handleGold:"#ffcd2e"};var{sin:rp,cos:Uv,abs:HE,PI:Yh}=Math,Ta=(n,e,t)=>{let i=t<=n?0:t>=e?1:(t-n)/(e-n);return i*i*(3-2*i)},VE=480,fl=2*Yh/VE,br=[[8,1,.9],[2.6,3,2.2]],Fv=34,Gh=[180,330],Xh=[870,1020],op=204;var Ov=5.6,Jn=n=>n<=Gh[0]||n>=Xh[1]?0:Fv*(Ta(Gh[0],Gh[1],n)-Ta(Xh[0],Xh[1],n)),li=n=>br[0][0]*rp(br[0][1]*fl*n+br[0][2])+br[1][0]*rp(br[1][1]*fl*n+br[1][2]),Kl=(n,e)=>li(n)+e*Jn(n),yt={on:!1,shift:0,m:0,lane:0};function wr(n,e){let t=yt.on&&n>330&&n<870,i=yt.on?Jn(n):0,s=HE(e)-i,r=0;if(t&&(r=Ta(0,.9,.5+.5*Uv((n-375)/90*2*Yh))*Ov*(1-Ta(-22,-3,e))*(1-Ta(34,106,s))+(.5-.5*Uv((n-330)/60*2*Yh))*.9*Ta(3,22,e)*(1-Ta(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=Ta(15,58,s)*(1-Ta(62,104,s))*(5.2+3.1*rp(n*fl*3+o)+1.5*rp(n*fl*7+o*2.3))}return r}var er=(n,e)=>{let t=yt.shift-e;return wr(t,n-li(t))},Qs=n=>{let e=n.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},zv=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${Qs(br[0][0])} * sin(${Qs(br[0][1]*fl)} * s + ${Qs(br[0][2])}) + ${Qs(br[1][0])} * sin(${Qs(br[1][1]*fl)} * s + ${Qs(br[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${Qs(Fv)} * (smoothstep(${Qs(Gh[0])}, ${Qs(Gh[1])}, run) - smoothstep(${Qs(Xh[0])}, ${Qs(Xh[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${Qs(2*Yh/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${Qs(2*Yh/60)});
  return inside * (big * ${Qs(Ov)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${Qs(fl*3)} + side) + 1.5 * sin(run * ${Qs(fl*7)} + side * 2.3));
}
`;var Aa=n=>{let e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255);return new de(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var jl=new de(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),WE="#f2b067",qn=(...n)=>new de(...n),tr=[{sky:[qn(.957,.694,.396),qn(.892,.7,.462),qn(.725,.69,.625),qn(.44,.655,.735),qn(.285,.615,.755),qn(1,.885,.63)],light:{uSunC:qn(1.12,.9,.66),uSkyC:qn(.4,.42,.56),uGndC:qn(.46,.24,.16),uRimC:qn(1,.55,.22),uFogC:Aa(WE)},dust:[.8,.29,.12]},{sky:[qn(.985,.8,.765),qn(.955,.795,.8),qn(.825,.79,.86),qn(.555,.745,.9),qn(.36,.665,.88),qn(1,.945,.84)],light:{uSunC:qn(1.1,.97,.8),uSkyC:qn(.44,.47,.6),uGndC:qn(.3,.34,.17),uRimC:qn(.95,.66,.46),uFogC:Aa("#f3cbbd")},dust:[.5,.25,.12]},{sky:[qn(.975,.62,.66),qn(.83,.525,.73),qn(.56,.415,.76),qn(.34,.335,.69),qn(.185,.215,.53),qn(.9,.7,.86)],light:{uSunC:qn(1,.93,.98),uSkyC:qn(.46,.46,.76),uGndC:qn(.27,.27,.34),uRimC:qn(.85,.66,1),uFogC:Aa("#c08fc4")},mist:Aa("#d3bfdb"),dust:[.42,.21,.17]},{sky:[qn(.975,.93,.815),qn(.9,.915,.87),qn(.745,.865,.92),qn(.455,.725,.925),qn(.255,.59,.88),qn(1,.965,.84)],light:{uSunC:qn(1.13,1.02,.82),uSkyC:qn(.43,.5,.62),uGndC:qn(.31,.36,.18),uRimC:qn(.95,.8,.54),uFogC:Aa("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[qn(.93,.925,.945),qn(.89,.905,.94),qn(.825,.865,.93),qn(.69,.775,.89),qn(.56,.675,.84),qn(.985,.96,.945)]}],xt={uL:{value:new de(...Yn)},uSunDir:{value:jl.clone()},uSunC:{value:tr[0].light.uSunC.clone()},uSkyC:{value:tr[0].light.uSkyC.clone()},uGndC:{value:tr[0].light.uGndC.clone()},uRimC:{value:tr[0].light.uRimC.clone()},uFogC:{value:tr[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new Pi},uHills:{value:new ti},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uAloft:{value:0},uHigh:{value:0},uUnder:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:qn(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:tr[0].sky}};function Hv(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],i=new Float32Array(4096),s=7;for(let l=0;l<4096;l++)s=s*16807%2147483647,i[l]=s/2147483647;let r=(l,h,g)=>i[l*57+h*911+g*1733+l*h%13*71&4095],o=new Float32Array(256*256*4);for(let[l,h]of t)for(let g=0;g<256;g++){let y=g/256*l,p=Math.floor(y),x=(p+1)%l,v=y-p;v=v*v*(3-2*v);for(let T=0;T<256;T++){let f=T/256*l,m=Math.floor(f),_=(m+1)%l,E=f-m;E=E*E*(3-2*E);for(let S=0;S<4;S++){let A=r(m,p,S+l),M=r(_,p,S+l),d=r(m,x,S+l),b=r(_,x,S+l),L=A+(M-A)*E;o[(g*256+T)*4+S]+=h*(L+(d+(b-d)*E-L)*v)}}}for(let l=0;l<o.length;l++)e[l]=Math.max(0,Math.min(255,o[l]*255));let c=new Nr(e,256,256,hr);return c.wrapS=c.wrapT=nl,c.magFilter=ss,c.minFilter=no,c.generateMipmaps=!0,c.anisotropy=2,c.needsUpdate=!0,c}var $g=n=>n<0?0:n>1?1:n*n*(3-2*n);function Vv(){let t=new Float32Array(262144),i=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,c=(T,f,m)=>{let _=Float32Array.from({length:f*f},o);for(let E=0;E<512;E++){let S=E/512*f,A=S|0,M=(A+1)%f,d=S-A;d=d*d*(3-2*d);for(let b=0;b<512;b++){let L=b/512*f,R=L|0,I=(R+1)%f,D=L-R;D=D*D*(3-2*D);let P=_[A*f+R],C=_[A*f+I],F=_[M*f+R],Y=_[M*f+I],H=P+(C-P)*D;T[E*512+b]+=m*(H+(F+(Y-F)*D-H)*d-.5)}}};c(i,5,.75),c(i,13,.45),c(t,7,9),c(t,19,2.2);let l=Array.from({length:6},()=>o()*9);for(let T=0;T<120;T++){let f=o()*6.283,m=Math.cos(f),_=Math.sin(f),E=T%9===2,S=E?48+o()*30:24+o()*30,A=E?19+o()*9:S*(.6+o()*.3),M=Math.floor(o()*512),d=Math.floor(o()*512),b=2.3+o()*2.4,L=(o()-.5)*2.6,R=o()*9,I=T%11===3,D=Math.ceil(S*1.35),P=t[d*512+M];for(let C=-D;C<=D;C++)for(let F=-D;F<=D;F++){let Y=(F*m+C*_)/S,H=(C*m-F*_)/A,q=1+.1*Math.sin(Math.atan2(H,Y)*2+R)+.06*Math.sin(Math.atan2(H,Y)*3+R*2),z=Math.sqrt(Y*Y+H*H)/q;if(z>1.34)continue;let O=(d+C&511)*512+(M+F&511),$=$g((1.12-z)/.62)*.82,V=Math.exp(-(z-1.06)*(z-1.06)*26);t[O]+=(P-b*(1-z*z*.8)+L*Y-t[O])*$+.42*V,I&&z<.7&&(t[O]+=.17*$g((.7-z)/.4)*Math.sin(C*1.15+5*Math.exp(-F*F/160)+Math.sin(F*.2+l[T%6])*1.4)*$g(.5+.7*Math.sin(F*.31+R)+.6*Math.sin(C*.23+R*2)))}}for(let T=0;T<16;T++){let f=o()*512,m=o()*512,_=o()*6.283,E=(o()-.5)*.12,S=7+o()*16;for(let A=0;A<S;A++){_+=E,f+=Math.cos(_),m+=Math.sin(_);let M=Math.sin((A+.5)/S*Math.PI);for(let d=-4;d<=4;d++)for(let b=-4;b<=4;b++){let L=Math.round(f)+b-f,R=Math.round(m)+d-m,I=L*L+R*R;t[(Math.round(m)+d&511)*512+(Math.round(f)+b&511)]-=.16*M*Math.exp(-I/2.6)}}}c(t,59,.4),c(t,101,.16);let h=T=>T/(1+Math.abs(T)*1.7),g=T=>Math.max(0,Math.min(255,Math.round(T*255)));for(let T=0;T<512;T++)for(let f=0;f<512;f++){let m=T*512+f,_=t[T*512+(f+1&511)]-t[T*512+(f-1&511)],E=t[(T+1&511)*512+f]-t[(T-1&511)*512+f];s[m*4]=g(.5+h(_*.44)),s[m*4+1]=g(.5+h(E*.44)),s[m*4+2]=g(.55+t[m]*.045),s[m*4+3]=g(.5+i[m])}let y=new Nr(s,512,512,hr);y.wrapS=y.wrapT=nl,y.magFilter=ss,y.minFilter=no,y.generateMipmaps=!0,y.anisotropy=2,y.needsUpdate=!0;let p=512/4,x=new Uint8Array(p*p*4);for(let T=0;T<p;T++)for(let f=0;f<p;f++)for(let m=0;m<4;m++){let _=0;for(let E=-2;E<6;E++)for(let S=-2;S<6;S++)_+=s[((T*4+E&511)*512+(f*4+S&511))*4+m];x[(T*p+f)*4+m]=Math.round(_/64)}let v=new Nr(x,p,p,hr);return v.wrapS=v.wrapT=nl,v.magFilter=v.minFilter=ss,v.needsUpdate=!0,xt.uSoft.value=v,y}var Wv=25,lp=36e-5,qv=n=>xt.uAloft.value?2*Math.sqrt(Math.max(1,n)*xt.uBend.value):0,Jg=(n,e,t)=>xt.uBend.value*Math.max(0,Math.hypot(n-t.x,e-t.z)-Wv)**2,dl=44,Gv=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${dl}.0, d)); }`,Xv=12*Math.PI/480,Jh=n=>{let e=xt.uHeave.value;return e.x*(.5-.5*Math.cos(n*Xv+e.y))},Zg=(n,e,t)=>Jh(e)+(xt.uHills.value.x?er(n,e):0)-xt.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(n-t.x)-14))**2,Zh=(n,e,t)=>Zg(n,e,t)-Jg(n,e,t),cp=`uniform float uBend, uAloft; uniform vec4 uHeave; ${zv}
#ifdef HIGH
attribute float high;
#endif
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${Wv}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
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
  w.y += (1.0 - uAloft) * uHeave.x * (0.5 - 0.5 * cos(w.z * ${Xv.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - (1.0 - uAloft) * uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,qE=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${Gv}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef AFAR
varying vec3 vR;
#endif
#ifdef COAT
attribute vec2 coat; varying vec2 vW;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${cp}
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
  #ifdef AFAR
    float turn = atan(position.x, abs(position.z) + 1e-3), out1 = length(position.xz); vUv = vec2(turn * out1, position.y + out1 * 0.45) * uFreq; vR = mat3(modelMatrix) * vec3(cos(turn), 0.0, position.z < 0.0 ? sin(turn) : -sin(turn));
  #endif
  #ifdef COAT
    vW = coat;
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,GE=`
uniform sampler2D uTex, uDent; uniform vec3 uL, uSunDir, uSunC, uSkyC, uGndC, uRimC, uFogC; uniform float uLump, uGlow, uTime, uFreq, uWet, uSnow; uniform mat4 modelMatrix;
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef AFAR
varying vec3 vR;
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
      vec4 t = texture2D(uDent, vUv); vec2 g = 1.0 - 2.0 * t.xy;
      #ifdef AFAR
        vec3 b = vR * g.x + vec3(0.0, g.y, 0.0);
      #else
        vec3 b = vec3(g.x, g.y, -0.3 * g.x - 0.9 * g.y);
        #ifdef BACKDROP
          b = mat3(modelMatrix) * b;
        #endif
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
}`,XE={value:0};function Et({tint:n=[1,1,1],lump:e=.5,freq:t=.62,glow:i=0,ground:s=!1,water:r=!1,neck:o=null,paint:c=!1,coat:l=!1,round:h=c,afar:g=!1,backdrop:y=!1,up:p=!1,haze:x=.3,tracks:v=!1,foam:T=!1,melt:f=!1,baked:m=!1,stiff:_=!1,snowy:E=!1,high:S=!1,rider:A=!1,along:M=!1}={}){let d=new fs({vertexShader:qE,fragmentShader:GE,defines:{},uniforms:{...xt,uAloft:A?xt.uAloft:XE,uTint:{value:new de(...n)},uLump:{value:e},uFreq:{value:t},uGlow:{value:i},uHaze:{value:x}}});return(s||r)&&(d.defines.GROUND=1),r&&(d.defines.WATER=1),M&&(d.defines.ALONG=1),o&&(d.defines.NECK=1,d.uniforms.uP={value:o}),(c||l)&&(d.defines.PAINT=1,d.uniforms.uKind={value:0}),l&&(d.defines.COAT=1),h&&(d.defines.ROUND=1),g&&(d.defines.AFAR=1),y&&(d.defines.BACKDROP=1),p&&(d.defines.UP=1),v&&(d.defines.TRACKS=1),T&&(d.defines.FOAM=1),m&&(d.defines.BAKED=1),_&&(d.defines.STIFF=1),E&&(d.defines.SNOWY=1),S&&(d.defines.HIGH=1),f&&(d.defines.MELT=1,d.uniforms.uMelt={value:new de(...f)}),d}function xi(n,e=.62,t=!1){return new fs({defines:t?{BAKED:1,STIFF:1}:{},blending:c0,blendSrc:Ih,blendDst:h0,blendSrcAlpha:Ih,blendDstAlpha:u0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:n},k:{value:e},uShade:xt.uShade,uDusk:xt.uDusk,uBend:xt.uBend,uHeave:xt.uHeave,uHills:xt.uHills,uMist:xt.uMist},vertexShader:`varying vec3 vT; ${cp} ${Gv}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Yv(){let n=new wt(new Mh(1,48,24,0,Math.PI*2,0,Math.PI*.72),new fs({side:Gs,depthWrite:!1,uniforms:{uSoft:xt.uSoft,uSunDir:xt.uSunDir,uFogC:xt.uFogC,uStorm:xt.uStorm,uFlash:xt.uFlash,uMist:xt.uMist,uSky:xt.uSky,uMoon:xt.uMoon,uUnder:xt.uUnder},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
      vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; varying vec2 vT; uniform vec3 uSunDir, uFogC; uniform float uStorm, uFlash, uMist, uMoon, uUnder; uniform vec3 uSky[6]; uniform sampler2D uSoft;
      void main(){
        vec3 d = vD; if (d.y + uUnder < -0.09) { gl_FragColor = vec4(mix(uSky[0], sqrt(uFogC), max(uStorm * 0.94, uMist)), 1.0); return; } // behind the land: no need for brush marks nobody will see
        vec4 t = texture2D(uSoft, vT);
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-10,n}function Kh(n){let e=new Uint32Array(n,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,s={};for(let r in t){if(r==="_spots")continue;let o=t[r],c=new Int16Array(n,i+o.p,o.n*4),l=new Float32Array(o.n*3),h=o.s/32767;for(let g=0;g<o.n;g++)l[g*3]=c[g*4]*h,l[g*3+1]=c[g*4+1]*h,l[g*3+2]=c[g*4+2]*h;s[r]={n:o.n,pos:l,nrm:new Int8Array(n,i+o.r,o.n*4),col:new Uint8Array(n,i+o.c,o.n*4),idx:new Uint16Array(n,i+o.i,o.t)}}return s}function Bt(n){let e=new Zi;return e.setAttribute("position",new wi(n.pos,3)),e.setAttribute("nrm",new wi(n.nrm,4,!0)),e.setAttribute("col",new wi(n.col,4,!0)),n.high&&e.setAttribute("high",new wi(n.high,1,!0)),e.setIndex(new wi(n.idx,1)),e.computeBoundingSphere(),e}function Li(n){let e=0,t=0;for(let o of n)e+=o.m.n,t+=o.m.idx.length;let i={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)};n.some(o=>o.foot!==void 0)&&(i.high=new Uint16Array(e));let s=0,r=0;for(let{m:o,x:c=0,y:l=0,z:h=0,s:g=1,r:y=0,tint:p=1,foot:x=0}of n){let v=Math.cos(y)*g,T=Math.sin(y)*g,f=Math.cos(y),m=Math.sin(y);for(let _=0;_<o.n;_++){let E=s+_,S=o.pos[_*3],A=o.pos[_*3+2],M=o.nrm[_*4],d=o.nrm[_*4+2];i.pos[E*3]=S*v+A*T+c,i.pos[E*3+1]=o.pos[_*3+1]*g+l,i.pos[E*3+2]=A*v-S*T+h,i.high&&(i.high[E]=Math.max(0,Math.min(1,(i.pos[E*3+1]-x)/16))*65535),i.nrm[E*4]=M*f+d*m,i.nrm[E*4+1]=o.nrm[_*4+1],i.nrm[E*4+2]=d*f-M*m,i.nrm[E*4+3]=o.nrm[_*4+3];for(let b=0;b<3;b++)i.col[E*4+b]=Math.min(255,o.col[_*4+b]*p);i.col[E*4+3]=o.col[_*4+3]}for(let _=0;_<o.idx.length;_++)i.idx[r+_]=o.idx[_]+s;s+=o.n,r+=o.idx.length}return i}function up(n){let e=n.slice().sort((l,h)=>(h.key??h.z??0)-(l.key??l.z??0)),t=Li(e),i=e.length,s={z0:new Float32Array(i),z1:new Float32Array(i),x0:new Float32Array(i),x1:new Float32Array(i),at:new Uint32Array(i+1)},r=0,o=0;e.forEach(({m:l},h)=>{let g=1e9,y=-1e9,p=1e9,x=-1e9;for(let v=r;v<r+l.n;v++){let T=t.pos[v*3],f=t.pos[v*3+2];f<g&&(g=f),f>y&&(y=f),T<p&&(p=T),T>x&&(x=T)}s.x0[h]=p,s.x1[h]=x,s.z0[h]=g,s.z1[h]=y,r+=l.n,s.at[h+1]=o+=l.idx.length});let c=Bt(t);return c.marks=s,c}function hp(n,e=3){let t=n.idx.length/3,i=new Int16Array(t),s=new Float32Array(t),r=1e9,o=-1e9;for(let p=0;p<t;p++){let[x,v,T]=[0,1,2].map(f=>n.pos[n.idx[p*3+f]*3+2]);s[p]=Math.min(x,v,T),i[p]=Math.floor(-Math.max(x,v,T)/e),r=Math.min(r,i[p]),o=Math.max(o,i[p])}let c=o-r+1,l={z0:new Float32Array(c).fill(1e9),z1:new Float32Array(c),at:new Uint32Array(c+1)},h=new n.idx.constructor(n.idx.length);for(let p=0;p<t;p++)l.at[i[p]-r+1]+=3;for(let p=0;p<c;p++)l.at[p+1]+=l.at[p];let g=l.at.slice();for(let p=0;p<t;p++){let x=i[p]-r;h.set(n.idx.subarray(p*3,p*3+3),g[x]),g[x]+=3,l.z0[x]=Math.min(l.z0[x],s[p])}for(let p=0;p<c;p++)l.z1[p]=-(p+r)*e;let y=Bt({...n,idx:h});return y.marks=l,y}var wo=[0,0],$h=({z0:n,z1:e},t,i,s=0,r=n.length)=>{for(;s<r&&(n[s]>i||e[s]<t);)s++;for(;r>s&&(n[r-1]>i||e[r-1]<t);)r--;return wo[0]=s,wo[1]=r,r>s},Bv=({x0:n,x1:e,z0:t,z1:i},s,r,o)=>{for(let[c,l,h]of o)if(c*(c>0?e[s]:n[s])+l*((l>0?i[s]:t[s])+r)+h<-2.5)return!1;return!0},YE=(n,e,{sides:t})=>{let[i,s]=wo;for(;i<s&&!Bv(n,i,e,t);)i++;for(;s>i&&!Bv(n,s-1,e,t);)s--;return wo[0]=i,wo[1]=s,s>i},$o=new de,ap=new de;function $v(n,e,t){let i=n.position.z,s=i,r=i;n.updateMatrixWorld(),n.getWorldDirection(ap);for(let l of[-1,1])for(let h of[-1,1]){$o.set(l,h,.5).unproject(n).sub(n.position);let g=i+$o.z*e/$o.dot(ap);s=Math.min(s,g),r=Math.max(r,g)}t.lo=s-3,t.hi=r+3,t.z=i;let{x:o,y:c}=n.position;for(let l of[0,1]){let h=0,g=0,y=-1e9;for(let x of[-1,1]){$o.set(l?1:-1,x,.5).unproject(n).sub(n.position);let v=Math.hypot($o.x,$o.z),T=(l?$o.z:-$o.z)/v,f=(l?-$o.x:$o.x)/v,m=T*ap.x+f*ap.z;m>y&&(y=m,h=T,g=f)}let p=t.sides[l];p[0]=h,p[1]=g,p[2]=-(h*o+g*i)}return t}function Jv(n,e,{lo:t,hi:i}){if($h(n.geometry.marks,t-e,i-e)){let{at:s}=n.geometry.marks;n.geometry.setDrawRange(s[wo[0]],s[wo[1]]-s[wo[0]]),n.visible=!0}else n.visible=!1}function fp(n,e,t,i,s,r,o,c){let l=n.geometry,h=l.marks,g=t.z-e,y=Math.max(t.lo-e,s&&!i?g+s:g-r),p=Math.min(t.hi-e,s&&i?g-s:g+r);if(!$h(h,y,p)||!YE(h,e,t)){n.visible=!1;return}let[x,v]=wo,T=v,f=v,m=v,_=v;o&&$h(h,i?g-o[1]:-1e9,i?1e9:g+o[1],x,v)&&([T,f]=wo),c&&(i?$h(h,-1e9,g-c[0],x,v):$h(h,g+c[0],1e9,x,v))&&([m,_]=wo);let E=n.pool||=Array.from({length:5},()=>({start:0,count:0,materialIndex:0})),S=l.groups,A=0,M=x;for(S.length=0;M<v&&A<5;){let d=M>=T&&M<f,b=!d&&M>=m&&M<_,L=d?1:b?n.material.length>2?2:1:0,R=v;for(let D of[T,f,m,_])D>M&&D<R&&(R=D);let I=E[A];A&&E[A-1].materialIndex===L?E[A-1].count+=h.at[R]-h.at[M]:(I.start=h.at[M],I.count=h.at[R]-h.at[M],I.materialIndex=L,S.push(I),A++),M=R}n.visible=!0}var dn=480,Ot=60,fi=4.7,nr=450,Kv=8,Ql=205,Ko=275,Or=160,dr=62,Zv=(n,e)=>(n=(n%dn+dn)%dn,Math.abs(n-nr)<17||Math.abs(n-dr)<5&&Math.abs(e)<17||Math.abs(n-Ql)<17&&Math.abs(e)<24||Math.abs(n-Ko)<14&&e>2&&e<15||Math.abs(n-Or)<14&&Math.abs(e)<9),Ra=Math.PI*2/dn,jv=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],br],[pl,ml]=jv[0],So=n=>{[pl,ml]=jv[n]},_n=n=>pl[0]*Math.sin(pl[1]*Ra*n+pl[2])+ml[0]*Math.sin(ml[1]*Ra*n+ml[2])+(yt.m?yt.m*Jn(n+yt.shift):0),Us=n=>pl[0]*pl[1]*Ra*Math.cos(pl[1]*Ra*n+pl[2])+ml[0]*ml[1]*Ra*Math.cos(ml[1]*Ra*n+ml[2])+(yt.m?yt.m*(Jn(n+yt.shift+.5)-Jn(n+yt.shift-.5)):0),as=n=>()=>(n=n*16807%2147483647,n/2147483647),_u=(n,e)=>.22*Math.sin(Ra*17*n+e)+.14*Math.sin(Ra*41*n+e*2.3)+.075*Math.sin(Ra*97*n+e*5.1),jn=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Kg=jn("#ff9d5c"),Qv=jn("#c45f40"),$E=jn("#ad4f36"),JE=jn("#db7a50"),ZE=[Kg,Qv,$E,JE],jg=([n,e,t,i])=>[[-fi-.16,0,.15,n,1],[-fi-.03,.02,1.1,n,1],[-fi,.05,1.5,i,1],[-fi+.14,.13,.55,i,1],[-fi+.36,.15,-.1,e,1],[-fi+.68,.07,-.32,e,1],[-fi+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[fi-1.15,0,.04,e,2],[fi-.68,.07,.32,e,2],[fi-.36,.15,.1,e,2],[fi-.14,.13,-.55,i,2],[fi,.05,-1.5,i,2],[fi+.03,.02,-1.1,n,2],[fi+.16,0,-.15,n,2]];function jh(n,e,t=ZE,i=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(x=>[-x,0,0,r]),...jg(t),...s.slice().reverse().map(x=>[x,0,0,r])],c=(e+1)*o.length,l=new Float32Array(c*3),h=new Int8Array(c*4),g=new Uint8Array(c*4),y=[],p=0;for(let x=0;x<=e;x++)for(let v=0;v<o.length;v++,p++){let T=n*Ot+x/e*Ot,[f,m,_,E,S,A=0]=o[v],M=i?Math.min(1,Math.max(0,(Math.abs((T%dn+dn)%dn-nr)-9.6)/3)):1,d=m*M,b=_*M;l.set([_n(T)+f+(S?_u(T,S):0),d,-x/e*Ot],p*3);let L=Math.hypot(b,1);if(h.set([-b/L*127,127/L,0,127-32*A],p*4),g.set([E[0],E[1],E[2],255],p*4),x<e&&v<o.length-1){let R=p,I=p+o.length;y.push(R,R+1,I,I,R+1,I+1)}}return{n:c,pos:l,nrm:h,col:g,idx:new Uint16Array(y)}}function Qh(){let i=dn/.25,s=new Uint8Array(93*i),r=(o,c)=>c<-46||c>46?0:s[(o%i+i)%i*93+c+46];return{press(o,c){let l=o.attributes.position.array,h=o.index.array;for(let g=0;g<h.length;g+=3){let y=h[g]*3,p=h[g+1]*3,x=h[g+2]*3,v=l[y+1],T=l[p+1],f=l[x+1];if(Math.max(v,T,f)<.012)continue;let m=l[y],_=l[p],E=l[x],S=-l[y+2],A=-l[p+2],M=-l[x+2],d=(A-M)*(m-E)+(E-_)*(S-M);if(!(Math.abs(d)<1e-9))for(let b=Math.ceil(Math.min(S,A,M)/.25);b<=Math.max(S,A,M)/.25;b++){let L=b*.25,R=_n(c*Ot+L);for(let I=Math.max(-46,Math.ceil((Math.min(m,_,E)-R)/.25));I<=Math.min(46,(Math.max(m,_,E)-R)/.25);I++){let D=R+I*.25,P=((A-M)*(D-E)+(E-_)*(L-M))/d,C=((M-S)*(D-E)+(m-E)*(L-M))/d;if(P<-.001||C<-.001||P+C>1.001)continue;let F=Math.round((P*v+C*T+(1-P-C)*f)*500),Y=((b+c*Ot/.25)%i+i)%i*93+I+46;F>s[Y]&&(s[Y]=Math.min(255,F))}}}},at(o,c){let l=o/.25,h=c/.25,g=Math.floor(l),y=Math.floor(h),p=l-g,x=h-y;return((r(g,y)*(1-x)+r(g,y+1)*x)*(1-p)+(r(g+1,y)*(1-x)+r(g+1,y+1)*x)*p)/500}}}var dp=n=>nr+6*Math.sin(n*.03)*Math.min(1,Math.abs(n)/14),pp=n=>Kv+1.4*Math.sin(n*.06+1)*Math.min(1,Math.abs(n)/10);function KE(n){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,fi+.01,fi,3,1.5],t=[...e.map(f=>-f),0,...e.slice().reverse()],i=jn("#c98350"),s=jn("#9c4a30"),r=jn("#3f9fd8"),o=jn("#2f86c6"),c=dp,l=pp,h=[],g=[],y=[],p=[],x=(f,m,_,E,S)=>{let A=Math.abs(m)<fi+.1&&Math.abs(m)>fi-.1;h.push(_n(f)+m+(A?_u(f,m<0?1:2):0),_,-(f-420));let M=Math.hypot(1,E);g.push(0,127/M,E/M*127,127),y.push(...S,255)},v=f=>{let m=h.length/3;f.forEach((_,E)=>t.forEach((S,A)=>{if(_(S),E&&A){let M=m+E*t.length+A,d=M-t.length,b=h[M*3+2]<h[d*3+2];p.push(...b?[d-1,d,M-1,d,M,M-1]:[d-1,M-1,d,d,M-1,M])}}))},T=f=>Math.abs(f)<=fi;if(n)v([-1,-.6,0,.6,1].map(f=>m=>x(c(m)+f*(l(m)-.1),m,.075,0,Math.abs(f)===1?r:o)));else for(let f of[-1,1])v([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([m,_,E],S)=>A=>x(c(A)+f*(l(A)+m),A,_<0?_:_*(T(A)?.45:1),E*f*(T(A)?.5:1),T(A)?S>2?s:Qv:S>2?i:Kg)));return{n:h.length/3,pos:new Float32Array(h),nrm:new Int8Array(g),col:new Uint8Array(y),idx:new Uint16Array(p)}}function Jo(n,e,t,i,s,r){let o=(t+1)*i,c={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(i-1)*6)},l=jn(s),h=jn(r),g=(y,p)=>{let x=Math.min(1,Math.max(0,y/t)),v=n(x),T=n(Math.min(1,x+.01)),f=n(Math.max(0,x-.01)),m=T[0]-f[0],_=T[1]-f[1],E=Math.hypot(m,_)||1,S=-.25+p/(i-1)*(Math.PI+.5),A=e(x,S);return[v[0]-_/E*Math.cos(S)*A,Math.sin(S)*A*.82,v[1]+m/E*Math.cos(S)*A]};for(let y=0,p=0,x=0;y<=t;y++)for(let v=0;v<i;v++,p++){let T=g(y,v),f=g(Math.max(0,y-.3),v),m=g(Math.min(t,y+.3),v),_=g(y,v-.3),E=g(y,v+.3),S=m.map((L,R)=>L-f[R]),A=E.map((L,R)=>L-_[R]),M=[S[1]*A[2]-S[2]*A[1],S[2]*A[0]-S[0]*A[2],S[0]*A[1]-S[1]*A[0]],d=Math.hypot(...M)||1;M=M.map(L=>L/d),M[1]<0&&v>0&&v<i-1&&(M=M.map(L=>-L));let b=Math.min(1,Math.max(0,1.15-T[1]/(e(.5,1.5)*.6)));c.pos.set(T,p*3),c.nrm.set([M[0]*127,M[1]*127,M[2]*127,127-b*45],p*4),c.col.set([...l.map((L,R)=>L+(h[R]-L)*b),255-b*105],p*4),y&&v&&(c.idx.set([p-i-1,p-1,p-i,p-i,p-1,p],x),x+=6)}return c}function Qg(n=0){let e=as(77),t=[];for(let i=0;i<4;i++)for(let s=-64+e()*5;s<64;s+=6.4+e()*3.6){let r=dp(s)+((i-1.5)/1.9+(e()-.5)*.12)*(pp(s)-.6),o=1.5+e()*1.5,c=e()*9,l=(e()-.5)*.22,h=.2+e()*.1,g=Math.abs(s)<36,y=p=>.3*Math.sin((p*2-1)*2.4+c);for(let p of[0,1]){let x=o*(p?.78:1),v=p?-.3-h*.5:0;t.push({m:Jo(T=>[-Math.cos(T*Math.PI)*x+v*.7,y(.5-.5*Math.cos(T*Math.PI))+v],(T,f)=>h*(p?1.05:1)*Math.sqrt(Math.sin(T*Math.PI))*(1-.25*Math.cos(T*Math.PI)**2)*(1+.13*Math.sin(T*9+c)+.08*Math.sin(T*17+f*2+c))+.004,g?11:7,g?6:5,p?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:_n(r)+s,y:.075,z:-(r-420),r:l})}}if(n){for(let i=t.length;i--;)Math.abs(t[i].x-_n(420-t[i].z))<n+2.2&&t.splice(i,1);for(let i of[-1,1])for(let s of[-1,1])t.push({m:Jo(r=>{let o=s*(n+r*(66-n)),c=dp(o)+i*(pp(o)+.04+.07*Math.sin(o*1.7+i));return[_n(c)+o,-(c-420)]},(r,o)=>{let c=s*(n+r*(66-n));return .27*(1+.16*Math.sin(c*2.1+i)+.12*Math.sin(c*3.3+i*2+o))*Math.min(1,(66.3-Math.abs(c))/6,r*14+.05)},80,5,"#9fd0e8","#4a92c4"),y:.045})}else for(let i of[-1,1])t.push({m:Jo(s=>{let r=-66+s*132,o=dp(r)+i*(pp(r)+.04+.07*Math.sin(r*1.7+i));return[_n(o)+r,-(o-420)]},(s,r)=>{let o=-66+s*132;return .25*(1+.16*Math.sin(o*2.1+i)+.12*Math.sin(o*3.3+i*2+r)+.06*Math.sin(o*.7))*Math.min(1,(66.3-Math.abs(o))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Li(t)}function jE(){let n=[];for(let e of[-1,1])for(let t of[-1,1]){let i=Kv+.35,s=15,r=Jo(o=>{let c=nr+t*QE(i,s,o);return[_n(c)+e*(fi-.3)+_u(c,e<0?1:2),-(c-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;n.push({m:r,y:-.13})}return n}var QE=(n,e,t)=>n+(e-n)*t;function Zo(n,e,t,i=e,s=!1){let r=as(n*7919+13),o=[2,3,5].map(T=>[T,r()*6.283,.13/Math.sqrt(T)*(.6+.8*r())]),c=s?9:18,l=s?[[1,.2,.5]]:[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],h=[],g=[],y=[],p=[];l.forEach(([T,f,m],_)=>{for(let E=0;E<=c;E++){let S=E/c*Math.PI*2,A=T*o.reduce((d,[b,L,R])=>d+R*Math.sin(b*S+L),1),M=Math.hypot(1,m);if(h.push(Math.cos(S)*A,f*t,Math.sin(S)*A*.8),g.push(Math.cos(S)*m/M*127,127/M,Math.sin(S)*m/M*127,127),y.push(..._<2?i:e,_?255:190),_&&E<c){let d=_*(c+1)+E,b=d-c-1;p.push(b,d,b+1,b+1,d,d+1)}}});let x=h.length/3,v=(l.length-1)*(c+1);h.push(0,t*.92,0),g.push(0,127,0,127),y.push(...e,255);for(let T=0;T<c;T++)p.push(v+T,x,v+T+1);return{n:x+1,pos:new Float32Array(h),nrm:new Int8Array(g),col:new Uint8Array(y),idx:new Uint16Array(p)}}function e1(n,e,t=ul,i=1){if(i>1)return eT(n,e,t,i);let s=n.length,r=new Float32Array(s*12),o=new Float32Array(s*8),c=new Uint16Array(s*6);n.forEach(({name:h,x:g,z:y,s:p},x)=>{let v=t[h]*p,T=e.indexOf(h),f=T%4/4,m=1-(T>>2)/4,[_,E,S,A]=qh[h];[[_,E],[S,E],[S,A],[_,A]].forEach(([M,d],b)=>{r.set([g+M*v,.02,y+d*v],(x*4+b)*3),o.set([f+(M+1)/8,m-(d+1)/8],(x*4+b)*2)}),c.set([0,2,1,0,3,2].map(M=>M+x*4),x*6)});let l=new Zi;return l.setAttribute("position",new wi(r,3)),l.setAttribute("uv",new wi(o,2)),l.setIndex(new wi(c,1)),l.computeBoundingSphere(),l}function eT(n,e,t,i){let s=[],r=[],o=[];for(let{name:l,x:h,z:g,s:y}of n){let p=t[l]*y,x=e.indexOf(l),v=s.length/3,[T,f,m,_]=qh[l],E=p*(m-T)>7?i:p>4?2:1;for(let S=0;S<=E;S++)for(let A=0;A<=E;A++){let M=T+A/E*(m-T),d=f+S/E*(_-f);if(s.push(h+M*p,.02,g+d*p),r.push(x%4/4+(M+1)/8,1-(x>>2)/4-(d+1)/8),A<E&&S<E){let b=v+S*(E+1)+A,L=b+E+1;o.push(b,L,b+1,b+1,L,L+1)}}}let c=new Zi;return c.setAttribute("position",new wi(new Float32Array(s),3)),c.setAttribute("uv",new wi(new Float32Array(r),2)),c.setIndex(s.length/3>65535?new wi(new Uint32Array(o),1):new wi(new Uint16Array(o),1)),c.computeBoundingSphere(),c}function ec(n,e){let i=[],s=[],r=[],o=[],c=[30,50,70,90,110,130,155,190,240,320];c.forEach((h,g)=>{for(let y=0;y<=40;y++){let p=y/40*Math.PI*2;if(i.push(Math.sin(p)*h,-.3,-Math.cos(p)*h),s.push(0,127,0,127),r.push(...n,255),g<c.length-1&&y<40){let x=g*41+y,v=x+40+1;o.push(x,x+1,v,v,x+1,v+1)}}});let l=new wt(Bt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return l.frustumCulled=!1,l.renderOrder=-8,l}function e2(n,e,t){let i=Qh(),s={ground:Et({ground:!0,lump:.5}),floor:Et({ground:!0,tracks:!0,lump:.5}),dunes:Et({round:!0,lump:.55,freq:.085}),stuff:Et({lump:.5,freq:.24}),back:Et({backdrop:!0,lump:.6,freq:.014,haze:.06}),foam:Et({foam:!0,round:!0,lump:.6,freq:.3}),shade:xi(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new It;n.add(r);let o=Et({water:!0,lump:.5}),c=Et({ground:!0,lump:.4}),l=Object.keys(ul),h=[],g=[],y=null,p=null,x=jn("#3f97cc"),v=jn("#7cc3e6");for(let d=0;d<dn/Ot;d++){let b=as(1e3+d*77),L=[],R=[],I=[],D=[],P=[],C=as(500+d*131),F=(V,Q,X,he,fe,u,j=.25)=>{for(let Be=0;Be<12;Be++){let He=b()*Ot,We=d*Ot+He,tt=Q*(X+(he-X)*Math.pow(b(),1.4)),rt=fe+(u-fe)*b(),pt=_n(We)+tt,mt=-He,Ge=(V.startsWith("gum")?5.5:1.6)*rt;if(!(Zv(We,tt)||Math.abs(tt)-Math.abs(Us(We))*2<X-.5||L.some(be=>Math.hypot(be.x-pt,be.z-mt)<Ge+be.room))){L.push({n:V,x:pt,z:mt,s:rt,r:(b()-.5)*j*2,tint:.94+b()*.1,room:Ge*.6}),ul[V]&&R.push({name:V,x:pt,z:mt,s:rt});return}}},Y=()=>b()<.5?-1:1,H=V=>V[Math.floor(b()*V.length)];for(let V of[-1,1])if(C()<.75){let Q=C()*Ot,X=d*Ot+Q,he=V*(34+C()*22),fe=.8+C()*.6;if(Math.abs((X%dn+dn)%dn-nr)<32)continue;let u=_n(X)+he;L.push({x:u,z:-Q,room:11*fe}),D.push({x:u,z:-Q,s:fe,r:(C()-.5)*.9}),R.push({name:"dune",x:u,z:-Q,s:fe})}for(let V=0;V<13;V++){let Q=C()*Ot,X=d*Ot+Q,he=1.6+C()*C()*5,fe=C()<.5?-1:1,u=fe*(fi+3.6+he*1.3+C()*34);if(Math.abs((X%dn+dn)%dn-nr)<14+he*1.3||Math.abs(u)-Math.abs(Us(X))*he<fi+he*1.3)continue;let j=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(C()*4)];I.push({m:Zo(d*20+V,j,.15/he),x:_n(X)+u,z:-Q,s:he,r:C()*6})}for(let V=0;V<5;V++){let Q=(V+.2+C()*.6)*Ot/5,X=d*Ot+Q,he=.7+C()*.9,fe=(C()-.5)*2*(V%2?9:3.6);Zv(X,fe)||(P.push({m:Zo(d*9+V+700,x,.06/he,v),x:_n(X)+fe,z:-Q,s:he,r:C()*6,y:.012}),g.push({s:X,o:fe,r:he}))}for(let V=0;V<6;V++)F(H(["gum1","gum2","gum3"]),V%2?1:-1,12,52,.85,1.2);for(let V=0;V<13;V++)F("spinifex",Y(),11,34,.8,1.45,3);for(let V=0;V<4;V++)F(H(["rock1","rock2"]),V%2?1:-1,12.8,28,.7,1.7);F("mound",Y(),13,26,.9,1.3);for(let V=0;V<26;V++){let Q=b()*Ot,X=d*Ot+Q,he=Y(),fe=he*(fi+.5+b()*b()*6.5),u=.12+b()*.24,j=b()<.5?[205,98,62]:[240,188,138];Math.abs(X-nr)<13||L.push({n:"crumb",c:j,x:_n(X)+fe,y:u*.25,z:-Q,s:u,r:b()*6,room:0})}let q=new It,z=["","Far"].map(V=>{let Q=new It,X=new wt(Bt(Li([{m:jh(d,V?24:60)},...I,...d===Math.floor(nr/Ot)?jE():[]])),s.floor);if(X.renderOrder=-7,V||i.press(X.geometry,d),Q.add(X,new wt(Bt(Li(L.filter(he=>he.n).map(({n:he,c:fe,...u})=>{let j=e[he+V];return{...u,m:fe?{...j,col:j.col.map((Be,He)=>(He&3)===3?Be:fe[He&3])}:j}}))),s.stuff)),D.length){let he=new wt(Bt(Li(D.map(fe=>({...fe,m:e["dune"+V]})))),s.dunes);he.renderOrder=-1,Q.add(he)}return q.add(Q),Q}),O=new wt(e1(R,l),s.shade);if(O.renderOrder=-4,q.add(O),d===Math.floor(nr/Ot)&&(y=new wt(Bt(Qg()),s.foam),y.frustumCulled=!1,q.add(y)),d===Math.floor(nr/Ot))for(let V of[!1,!0]){let Q=new wt(Bt(KE(V)),V?o:s.ground);Q.renderOrder=V?-5:-6,q.add(Q),V&&(p=Q)}let $=new wt(Bt(Li(P)),c);$.renderOrder=-5,$.visible=!1,q.add($),r.add(q),h.push({g:q,detail:z,pool:$})}let T=as(5),f=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([d,b,L])=>f.push({m:e["hill"+b],x:Math.sin(d)*265,z:-Math.cos(d)*265,y:5,s:L,r:-d}));let m=new It;for(let d of f){let b=new wt(Bt(Li([d])),s.back);b.renderOrder=-9,m.add(b)}let _=[];for(let d=0;d<11;d++){let b=d/11*6.283+T()*.3-.2,L=(d%3?30:48)+T()*20;_.push({m:e[d%2?"cloud1":"cloud2"],x:Math.sin(b)*270,y:L,z:-Math.cos(b)*270,s:1.5+T()*1,r:-b})}let E=new wt(Bt(Li(_)),Et({backdrop:!0,up:!0,afar:!0,lump:.7,freq:.05,haze:.05,glow:.1}));E.frustumCulled=!1;let S=ec(Kg,s.ground),A=!1,M=!1;return E.renderOrder=-9,r.add(m,E,S),{root:r,ground:s.ground,clouds:E.material,pools:g,under:i,chunks:h,cross:{water:p,foam:y},foggy(d){M=d,m.visible=E.visible=!d},rainy(d){for(let b of h)b.pool.visible=A||d},update(d,b,L,R=!1,I=!1){let D=R?380:130,P=R?-240:-Ot-40,C=R?-360:-Ot-18;for(let Y=0;Y<h.length;Y++){let H=I?d-(Y+1)*Ot:Y*Ot-d;H-=Math.floor((H+D)/dn)*dn;let q=h[Y],z=H>62||H<P;q.g.position.z=I?H+Ot-d:-(d+H),q.g.visible=A||(M?H<dl+8&&H>C:H<(b.y>14?345:300)&&H>C),q.detail[0].visible=A||!z,q.detail[1].visible=A||z}let F=y.parent.position.z-b.z;y.visible=A||(R||I?F>-62&&F<220:F>-220&&F<62),m.position.set(b.x*.85,0,b.z),S.position.set(b.x,0,b.z),E.position.copy(m.position),E.rotation.y=L*.002},showAll(d){A=d,d&&(m.visible=E.visible=!0);for(let b of h)b.pool.visible=d;for(let b of h)b.g.traverse(L=>{L.frustumCulled=!d})}}}var t2=[250,244,250,246,244,234,250,245,251,247,249,235,252,243,247,245],n2=[293,289,243,278,291,311,258,272,267,298,284,258,271,293,261,271],i2=[999,999,339,307,295,308,282,370,321,372,299,370,312,274,341,999,195,225,255,285,243,293,339,265,290,263,339,291,300,284,340,302,290,238,340,313,328,259,320,371,297,306,258,371];var{sin:ef,cos:tf,abs:Sr,min:CC,max:IC,floor:mp,PI:t1,hypot:s2}=Math;var a2=jn("#8cc04c"),tT=[a2,jn("#a86d47"),jn("#93593a"),jn("#c18a5c")],l2=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],tc=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],Ca=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],bu=(n,e)=>{let t=Sr(((n-e)%dn+dn)%dn);return Math.min(t,dn-t)},r2=(n,e)=>bu(n,dr)<5&&Sr(e)<13||bu(n,Ql)<17&&Sr(e)<24||bu(n,Ko)<14&&e>2&&e<15||bu(n,Or)<14&&Sr(e)<9||Ca.some(t=>bu(n,t.at)<5&&Sr(e)<19)||tc.some(t=>bu(n,t.at)<7&&Sr(e)<14),zr=(n,e,t)=>{let i=jn(fr[e]),s=jn(t),r=n.col.slice();for(let o=0;o<r.length;o+=4)Sr(r[o]-i[0])+Sr(r[o+1]-i[1])+Sr(r[o+2]-i[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...n,col:r}},nT="#f37fb4",iT="#a67be2",sT="#5ea9ee",rT=24,oT={bloom:["petal",nT,iT,sT,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},o2=(n,e)=>({...n,col:n.col.map((t,i)=>(i&3)===3?t:e[i&3])});function n1(n,{k:e,under:t,mats:i,models:s,kinds:r,shadows:o,blue:c,items:l,dark:h,pads:g,humps:y=[],wet:p,ground:x,cut:v}){let T=new It,f=["","Far","Dot"].map(S=>{let A=S&&"Far",M=new It,d=new wt(hp(Li([{m:x(S?24:60)},...typeof g=="function"?g(S):g])),i.floor);if(d.renderOrder=-7,S||t.press(d.geometry,e),M.add(d),y.length){let b=new wt(Bt(Li(y.map(L=>({...L,m:o2(s["dune"+A],l2[1])})))),i.dunes);b.renderOrder=-1,M.add(b)}return T.add(M),M}),m=[0,1].map(S=>["","Far","Dot"].map(A=>{let M=new wt(up(l.filter(d=>d.n&&-d.z>=Ot/2==!!S).map(({n:d,c:b,v:L,away:R,...I})=>({...I,m:b?o2(s[d+(A&&"Far")],b):r[d+(A||(R?"Far":""))][L]}))),i.stuff);return T.add(M),M})),_=new wt(e1(h,Object.keys(o),o,v),i.shade);_.renderOrder=-4,T.add(_);let E=new wt(Bt(Li(p)),c);return E.renderOrder=-5,E.visible=!1,T.add(E),n.add(T),{g:T,detail:f,halves:m,pool:E}}function c2(n,e,t){So(1);let i=Qh(),s=new It;n.add(s);let r={ground:Et({ground:!0,lump:.5}),floor:Et({ground:!0,tracks:!0,lump:.5}),dunes:Et({round:!0,lump:.55,freq:.085}),stuff:Et({lump:.5,freq:.24}),back:Et({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:xi(t,.6),melt:[0,1,2,3].map(()=>Et({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=Et({ground:!0,lump:.4}),c=[],l=[],h=jn("#3f97cc"),g=jn("#7cc3e6"),y={};for(let S of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let A of["","Far","Dot"]){let M=oT[S];y[S+A]=M?M.slice(1).map(d=>zr(e[S+A],M[0],d)):[e[S+A]]}for(let S=0;S<dn/Ot;S++){let A=as(3100+S*91),M=as(900+S*137),d=[],b=[],L=[],R=[],I=[],D=()=>A()<.5?-1:1,P=(F,Y,H,q,z,O,$,V)=>{for(let Q=0;Q<14;Q++){let X=A()*Ot,he=S*Ot+X,fe=Y*(H+(q-H)*Math.pow(A(),1.35)),u=z+(O-z)*A(),j=_n(he)+fe,Be=-X,He=$*u;if(!(r2(he,fe)||Sr(fe)-Sr(Us(he))*2<H-.5||d.some(We=>s2(We.x-j,We.z-Be)<He+We.room))){d.push({n:F,away:Sr(fe)>rT,v:mp(A()*y[F].length),x:j,z:Be,s:u,r:V===void 0?A()*6.28:(A()-.5)*V+(A()<.3?t1:0),tint:.95+A()*.08,room:He*.6}),b.push({name:F,x:j,z:Be,s:u});return}}};if(S===5){let F=S*Ot+26,Y=-23,H=_n(F)+Y;d.push({n:"can",v:0,x:H,z:-26,s:1.5,r:.5,tint:1,room:8}),b.push({name:"can",x:H,z:-26,s:1.5})}for(let F of[-1,1])if(M()<.8){let Y=M()*Ot,H=S*Ot+Y,q=F*(36+M()*22),z=.8+M()*.6,O=_n(H)+q;if(d.some($=>s2($.x-O,$.z+Y)<18))continue;R.push({x:O,z:-Y,s:z,r:(M()-.5)*.9,tint:.97+M()*.06}),d.push({x:O,z:-Y,room:10*z})}for(let F=0;F<13;F++){let Y=M()*Ot,H=S*Ot+Y,q=1.6+M()*M()*5,z=(M()<.5?-1:1)*(fi+3.6+q*1.3+M()*34);Sr(z)-Sr(Us(H))*q<fi+q*1.3||L.push({m:Zo(S*20+F+400,l2[mp(M()*4)],.15/q),x:_n(H)+z,z:-Y,s:q,r:M()*6})}for(let F=0;F<5;F++){let Y=(F+.2+M()*.6)*Ot/5,H=S*Ot+Y,q=.7+M()*.9,z=(M()-.5)*2*(F%2?9:3.6);r2(H,z)||(I.push({m:Zo(S*9+F+900,h,.06/q,g),x:_n(H)+z,z:-Y,s:q,r:M()*6,y:.012}),l.push({s:H,o:z,r:q}))}let C=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let F=0;F<14;F++)P(C[(F*3+S)%8],F%2?1:-1,F<9?12:24,F<9?24:56,.88,1.2,F<9?2.9:3.6,1);for(let F=0;F<2;F++)P("toadstool",F%2?1:-1,13.5,30,.6,1.25,3);for(let F=0;F<8;F++)P("tuft",D(),12.2,38,.8,1.4,1.5);for(let F=0;F<5;F++)P("clover",D(),11.5,24,.75,1.25,1.4,1.4);S%2&&P("ladybird",D(),12,15.5,1.1,1.5,1.4);for(let F=0;F<16;F++){let Y=A()*Ot,H=S*Ot+Y,q=D()*(fi+.5+A()*A()*5.5),z=.14+A()*.26;d.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][mp(A()*3)],x:_n(H)+q,y:z*.25,z:-Y,s:z,r:A()*6,room:0})}c.push(n1(s,{k:S,under:i,mats:r,models:e,kinds:y,shadows:Wh,blue:o,items:d,dark:b,pads:L,humps:R,wet:I,ground:F=>jh(S,F,tT,!1)}))}So(0);let p=as(8),x=new It,v=18,T=2*t1,f=(S,A,M)=>{let d=[],b=[],L=[],R=[];for(let P=0;P<=4;P++){let C=S+(A-S)*P/4;[[M-2,.2],[M-1.4,0],[M+1.4,0],[M+2,-.6]].forEach(([F,Y],H)=>{if(d.push(ef(C)*268,F,-tf(C)*268),b.push(-ef(C)*120,-Y*127,tf(C)*120,90),L.push(248,239,225,H?235:190),P&&H){let q=P*4+H,z=q-4;R.push(z-1,q-1,z,z,q-1,q)}})}return{n:d.length/3,pos:new Float32Array(d),nrm:new Int8Array(b),col:new Uint8Array(L),idx:new Uint16Array(R)}};for(let S=0;S<v;S++){let A=T/v,M=-A/2,d=A/2,b=[{m:f(M,d,13)},{m:f(M,d,27)}];for(let R=0;R<6;R++){let I=M+(R+.5)/6*(d-M);b.push({m:e.picket,x:ef(I)*266,z:-tf(I)*266,y:-4+p()*1.2,s:1.95+p()*.1,r:-I+(p()-.5)*.06})}for(let R=0;R<2;R++){let I=M+(R+.5)/2*(d-M),D=238+R%2*11,P=1.85+p()*.45;b.push({m:e.hedge,x:ef(I)*D,z:-tf(I)*D,y:1+p()*2,s:P,r:-I+(p()<.5?t1:0)+(p()-.5)*.12,tint:.92+p()*.1})}let L=new wt(Bt(Li(b)),r.back);L.renderOrder=-9,L.rotation.y=-(S+.5)*A,x.add(L)}let m=[];for(let S=0;S<11;S++){let A=S/11*6.283+p()*.3,M=(S%3?36:54)+p()*20;m.push({m:e[S%2?"cloud1":"cloud2"],x:ef(A)*275,y:M,z:-tf(A)*275,s:1.5+p()*1,r:-A})}let _=new wt(Bt(Li(m)),Et({backdrop:!0,up:!0,afar:!0,lump:.7,freq:.05,haze:.05,glow:.12}));_.frustumCulled=!1,_.renderOrder=-8.9;let E=ec(a2,r.ground);return s.add(x,_,E),nf({root:s,under:i,mats:r,chunks:c,pools:l,back:x,clouds:_,plain:E,seen:t2})}function nf({root:n,under:e,mats:t,chunks:i,pools:s,back:r,clouds:o,plain:c,at:l=null,aside:h=null,sky:g=null,snug:y=!1,height:p=M=>M.y,bands:[x,v,T,f]=[30,32,78,81],lod:[m,_,E]=[330,-240,-370],seen:S=[],low:A=6}){let M=!1,d=!1,b=!1,L=!1,R={lo:0,hi:0,z:0,sides:[[0,0,0],[0,0,0]]},I=[x,v],D=[T,f],P=t.melt;P[0].uniforms.uMelt.value.set(x,v,1),P[1].uniforms.uMelt.value.set(x,v,0),P[2].uniforms.uMelt.value.set(T,f,1),P[3].uniforms.uMelt.value.set(T,f,0);for(let C of i)C.halves.forEach(F=>{F[0].material=[t.stuff,P[0]],F[1].material=[t.stuff,P[1],P[2]],F[2].material=[t.dots||t.stuff,P[3]]}),C.strips=C.detail.map(F=>F.children.filter(Y=>Y.geometry.marks));return{chunks:i,root:n,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(C){d=C,r.visible=o.visible=!C,g&&C&&(g.visible=!1)},rainy(C){for(let F of i)F.pool.visible=M||C;g&&(g.visible=M||!C)},update(C,F,Y,H=!1,q=!1){b=H||q||p(F)>A;let z=H?380:130,O=H?_:-Ot-40,$=H?E:-Ot-18;for(let V=0;V<i.length;V++){let Q=i[V],X=q?C-(V+1)*Ot:V*Ot-C;X-=mp((X+z)/dn)*dn,l&&(X=l(Q,C,q,X));let he=X>140||X<O-60?2:X>50||X<O?1:0;Q.g.position.z=q?X+Ot-C:-(C+X),Q.g.visible=M||(d?X<dl+8&&X>$:X<(p(F)>14?345:m)&&X>$),Q.detail.forEach((fe,u)=>{fe.visible=M||u===he})}r.position.set(F.x*.85,0,F.z),c.visible=M||!y||F.y>12,c.position.x=F.x,c.position.z=F.z,o.position.copy(r.position),o.rotation.y=Y*.002,g&&g.position.copy(r.position)},focus(C,F){if(M||!n.visible)return;if($v(C,(p(C)>14?345:m)+40,R),F){R.lo=-1e6,R.hi=1e6;for(let H of R.sides)H.fill(0)}let Y=d?dl+20:1e9;for(let H=0;H<i.length;H++){let q=i[H];if(!q.g.visible)continue;let z=q.g.position.z;q.strips.forEach((O,$)=>{if(q.detail[$].visible)for(let V of O)Jv(V,z,R)}),q.halves.forEach((O,$)=>{let V=z-Ot*(($&1)+.5)/2<R.z,Q=!!h&&h(q,$);Q?O[0].visible=!1:fp(O[0],z,R,V,0,v,null,I),fp(O[1],z,R,V,Q?0:x,f,Q?null:I,D),V&&!b&&!L&&!F&&R.z-(z-($&1)*Ot/2)>(S[H*2+($&1)]??1e9)?O[2].visible=!1:fp(O[2],z,R,V,T,Y,D,null)})}},beyond(C){L=C},showAll(C){if(M=C,C)for(let F of i){for(let Y of F.halves)for(let H of Y){let q=H.geometry;q.groups.length=0,(F===i[0]?H.material:[0]).forEach((z,O)=>q.addGroup(0,1e9,O)),H.visible=!0}for(let Y of F.strips)for(let H of Y)H.geometry.setDrawRange(0,1/0)}C&&(r.visible=o.visible=!0),g&&C&&(g.visible=!0);for(let F of i)F.pool.visible=C;for(let F of[...i.map(Y=>Y.g),r])F.traverse(Y=>{Y.frustumCulled=!C})}}}var{sin:pr,cos:nc,abs:Ia,max:aT,floor:gp,PI:u2,hypot:h2}=Math,lT=jn("#4d8a5c"),cT=[lT,jn("#b0705f"),jn("#965a50"),jn("#c98b74")],uT=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(jn),hT=[75,62,52,44,37,31,25,20,15,10.5],ic=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],rf=[{at:205},{at:685}],sc=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],s1=13.8,r1=[84,104,146,228,318,408,432],sf=(n,e)=>{let t=Ia(((n-e)%dn+dn)%dn);return Math.min(t,dn-t)},fT=Or+s1+3,i1=(n,e)=>sf(n,dr)<6&&Ia(e)<14||sf(n,Ko)<14&&e>2&&e<15||sf(n,fT)<25&&Ia(e)<14||ic.some(t=>sf(n,t.at)<6&&Ia(e)<20)||sc.some(t=>sf(n,t.at)<7&&e*t.side>0&&Ia(e)<26),dT={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function pT(n,e,t,i){let s=as(n*6151+7),r=[2,3].map(v=>[v,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],c=[],l=[],h=[],g=[],y=e.map(v=>v*.86);o.forEach(([v,T,f],m)=>{for(let _=0;_<=t;_++){let E=_/t*u2*2,S=v*(1+.05*nc(6*E)+r.reduce((M,[d,b,L])=>M+L*pr(d*E+b),0)),A=h2(1,f);if(c.push(nc(E)*S,T*i,pr(E)*S*.87),l.push(nc(E)*f/A*127,127/A,pr(E)*f/A*127,127),h.push(...m||t<10?e:y,m||t<10?255:170),m&&_<t){let M=m*(t+1)+_,d=M-t-1;g.push(d,M,d+1,d+1,M,M+1)}}});let p=c.length/3,x=(o.length-1)*(t+1);c.push(0,i*1.25,0),l.push(0,127,0,127),h.push(...e,255);for(let v=0;v<t;v++)g.push(x+v,p,x+v+1);return{n:p+1,pos:new Float32Array(c),nrm:new Int8Array(l),col:new Uint8Array(h),idx:new Uint16Array(g)}}function f2(n,e,t){So(2);let i=Qh(),s=new It;n.add(s);let r={ground:Et({ground:!0,lump:.5}),floor:Et({ground:!0,tracks:!0,lump:.5}),dunes:Et({round:!0,lump:.55,freq:.085}),stuff:Et({lump:.5,freq:.24}),shade:xi(t,.6),melt:[0,1,2,3].map(()=>Et({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=Et({ground:!0,lump:.4}),c=[],l=[],h=jn("#3f7fcc"),g=jn("#86a8ea"),y={};for(let E of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let S of["","Far","Dot"]){let A=dT[E];y[E+S]=A?A.slice(1).map(M=>zr(e[E+S],A[0],M)):[e[E+S]]}for(let E of["","Far","Dot"])y["garland"+E]=y["garland"+E].map(S=>{let A=S.nrm.slice();for(let M=3;M<A.length;M+=4)A[M]=-aT(1,A[M]);return{...S,nrm:A}});for(let E=0;E<dn/Ot;E++){let S=as(5200+E*97),A=as(1700+E*149),M=[],d=[],b=[],L=()=>S()<.5?-1:1,R=(F,Y,H,q,z,O,$,V)=>{for(let Q=0;Q<14;Q++){let X=S()*Ot,he=E*Ot+X,fe=Y*(H+(q-H)*Math.pow(S(),1.3)),u=z+(O-z)*S(),j=_n(he)+fe,Be=-X,He=$*u;if(!(i1(he,fe)||Ia(fe)-Ia(Us(he))*2<H-.5||M.some(We=>h2(We.x-j,We.z-Be)<He+We.room))){M.push({n:F,away:Ia(fe)>24,v:gp(S()*y[F].length),x:j,z:Be,s:u,r:V===void 0?S()*6.28:(S()-.5)*V,tint:.95+S()*.08,room:He*.6}),Ia(fe)<22&&d.push({name:F,x:j,z:Be,s:u});return}}};for(let F of[-1,1])for(let Y=0;Y<12;Y++){let H=(Y+.5+(F>0?.25:-.1))*5,q=E*Ot+H,z=F*(11.6+.25*pr(Y*2.1+E)),O=.98+.26*pr(Y*1.9+E*2+F);i1(q,z)||(M.push({n:"scute",v:0,x:_n(q)+z,z:-H,s:O,r:-Math.atan(Us(q))+.1*pr(Y*3.3),tint:.96+.06*pr(Y*2.7),room:.7}),d.push({name:"scute",x:_n(q)+z,z:-H,s:O}))}let I=F=>{let Y=[],H=F==="Dot"?2:F?3:5,q=F==="Dot"?5:F?6:10;for(let z=0;z<18;z++)for(let O of[-1,1])for(let $=0;$<H;$++){let V=as(E*5e3+z*40+$*2+(O>0?1:0)+3),Q=(z+.25+$%2*.5)*Ot/18,X=E*Ot+Q,he=1.72+.2*V(),fe=O*(7.5+$*3.15+.2*V());Y.push({m:pT(z*31+$*7+E,uT[gp(V()*5)],q,.17/he),x:_n(X)+fe,z:-Q,s:he,r:(V()-.5)*.3})}return Y};for(let F=0;F<5;F++){let Y=(F+.2+A()*.6)*Ot/5,H=E*Ot+Y,q=.7+A()*.9,z=(A()-.5)*2*3.6;i1(H,z)||(b.push({m:Zo(E*9+F+1100,h,.06/q,g),x:_n(H)+z,z:-Y,s:q,r:A()*6,y:.012}),l.push({s:H,o:z,r:q}))}let D=(F,Y,H,q,z,O=0,$=!0)=>{let V=_n(Y)+H,Q=-(Y-E*Ot);M.push({n:F,away:!1,v:0,x:V,z:Q,s:q,r:z-Math.atan(Us(Y)),tint:.95+S()*.08,room:O}),$&&d.push({name:F,x:V,z:Q,s:q})},P=r1.filter(F=>gp(F/Ot)===E);for(let F of P){D("garland",F,0,1,0,0,!1);for(let Y of[-1,1])D("fig",F,Y*(15.4+.4*pr(F)),1.12+.08*pr(F*Y),Y+F,2.6)}for(let F of[-1,1])for(let Y=0;Y<7;Y++){let H=E*Ot+(Y+.5)*Ot/7;D("thicket",H,F*(21.8+.9*pr(Y*2.4+E+F)),1.04+.16*pr(Y*1.7+E*3+F),-F*u2/2+.12*pr(Y*3.1),0)}let C=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let F=0;F<12-P.length*2;F++)R(C[(F*2+E)%7],F%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let F=0;F<4;F++)R(["fig","fanpalm","fig"][F%3],F%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let F=0;F<6;F++)R("bigleaf",F%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let F=0;F<4;F++)R("hibiscus",F%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let F=0;F<8;F++)R("fern",L(),13,18.5,.8,1.35,1.1);for(let F=0;F<14;F++){let Y=S()*Ot,H=E*Ot+Y,q=L()*(fi+.4+S()*S()*4.5),z=.14+S()*.22;M.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][gp(S()*3)],x:_n(H)+q,y:z*.25,z:-Y,s:z,r:S()*6,room:0})}c.push(n1(s,{k:E,under:i,mats:r,models:e,kinds:y,shadows:Jl,blue:o,items:M,dark:d,pads:I,wet:b,cut:4,ground:F=>jh(E,F,cT,!1,hT)}))}So(0);let p=as(15),x=new It,v=[],T=[];for(let E=0;E<9;E++){let S=E/9*6.283+p()*.3,A=(E%3?34:56)+p()*18;v.push({m:e[E%2?"cloud1":"cloud2"],x:pr(S)*285,y:A,z:-nc(S)*285,s:1.2+p()*.8,r:-S,tint:1})}for(let E of v)E.m={...E.m,col:E.m.col.map((S,A)=>S*[.93,.7,.9,1][A&3])};for(let E=0;E<64;E++){let S=E*2.39996,A=.055+.62*Math.pow(p(),1.5),M=330;T.push({m:e.star,x:pr(S)*nc(A)*M,y:pr(A)*M,z:-nc(S)*nc(A)*M,s:1.5+p()*1.7,r:-S})}let f=new wt(Bt(Li(v)),Et({backdrop:!0,up:!0,afar:!0,lump:.7,freq:.05,haze:.05,glow:.1}));f.frustumCulled=!1,f.renderOrder=-8.9;let m=new wt(Bt(Li(T)),Et({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));m.frustumCulled=!1,m.renderOrder=-9.6;let _=ec(jn("#3f7d63"),r.ground);return _.position.y=-2.4,s.add(x,f,m,_),nf({root:s,under:i,mats:r,chunks:c,pools:l,back:x,clouds:f,plain:_,sky:m,snug:!0,bands:[21,23,54,57],seen:n2,low:8.4,lod:[262,-70,-262]})}var{sin:jo,cos:wu,abs:Cs,min:vp,max:uf,floor:Br,ceil:a1,PI:mT,hypot:af}=Math,Pa=2*mT,lf=(n,e,t)=>n+(e-n)*t,Mo=44,Is=122,oc=232,rs={at:570,lane:1},ac=[{at:412,lane:1},{at:846,lane:1}],gl=[{at:465,lane:-1},{at:825,lane:-1}],u1=[{at:555,lane:-1},{at:655,lane:1}],yl=[{at:76},{at:735,lane:-1},{at:748,lane:1}],p2=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],m2=[{at:205},{at:345,lane:-1},{at:600,lane:-1},{at:775,lane:-1},{at:345,lane:1},{at:610,lane:1},{at:1076}],h1=[],La=300,Su=698,xl={from:886,to:1030,off:7.6},g2=[375,645],bp=jn("#83b84a"),gT=[bp,jn("#b3835a"),jn("#9a6c48"),jn("#c99c6e")],l1=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(jn),d2=[112,96,80,66,54,44,35,27,20,14,8.5],cf=fi+.16,yp=7,rc=jg(gT),c1=n=>{if(n<=rc[0][0]||n>=rc[rc.length-1][0])return[0,0,bp,0];let e=1;for(;rc[e][0]<n;)e++;let t=rc[e-1],i=rc[e],s=(n-t[0])/(i[0]-t[0]);return[lf(t[1],i[1],s),lf(t[2],i[2],s),t[3].map((r,o)=>lf(r,i[3][o],s)),lf(t[5]||0,i[5]||0,s)]},yT=(n,e)=>{let t=.5+.3*jo(n*Pa/480*9+e*.055)+.26*jo(n*Pa/480*23-e*.09+1)+.14*jo(e*.21+n*Pa/480*5),i=uf(0,vp(3.999,t*4)),s=Br(i);return l1[s].map((r,o)=>lf(r,l1[s+1][o],i-s))};function xT(n,e){let i=[],s=[],r=[],[o,c,l]=[1,2,4].map(y=>Array.from({length:40/y},()=>[]));for(let y of e?[-1,1]:[0]){let p=[...y<=0?d2.map(f=>({out:-f})):[],...y>0?Array.from({length:yp},(f,m)=>({f:1-m/yp})):[],...rc.map(f=>({p:f})),...y<0?Array.from({length:yp},(f,m)=>({f:(m+1)/yp})):[],...y>=0?d2.slice().reverse().map(f=>({out:f})):[]],x=p.length,v=i.length/3;for(let f=0;f<=40;f++){let m=n+f/40*Ot,_=e?Jn(m):0,E=li(m),S=li(m+.5);for(let A of p){let M,d=0,b=0,L=null,R=0;if(A.out)M=y*_+A.out;else if(A.p){let[H,,,,q]=A.p,z=H+(q?_u(m,q):0);M=y*_+z,[,d,b,L,,R=0]=A.p,y&&M*y<0&&(M=0,[d,b,L,R]=c1(-y*_))}else{let H=vp(cf+A.f*uf(0,_-cf),_);M=y*(_-H),_<=cf&&([d,b,L,R]=c1(-y*_))}let I=wr(m,M),D=E+M,P=(wr(m,M+.5)-I)*2,C=(wr(m+.5,D-S)-I)*2,F=b+P,Y=af(F,1,C);(!L||L===bp)&&(L=yT(m,M)),i.push(D,I+d,-(m-n)),s.push(-F/Y*127,127/Y,C/Y*127,127-32*R),r.push(L[0],L[1],L[2],255)}}let T=(f,m)=>{for(let _=40-m;_>=0;_-=m)for(let E=0;E<x-1;E++){let S=v+_*x+E,A=S+m*x;f[40/m-1-_/m].push(S,S+1,A,A,S+1,A+1)}};T(o,1),T(c,2),T(l,4)}let h=Bt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o.flat())}),g=y=>{let p=new Zi;for(let x of["position","nrm","col"])p.setAttribute(x,h.attributes[x]);return p.setIndex(new wi(new Uint16Array(y.flat()),1)),p.boundingSphere=h.boundingSphere,p};return[h,g(c),g(l)].map((y,p)=>{let x=[o,c,l][p],v=x.length,T=Ot/v,f=new Uint32Array(v+1);return x.forEach((m,_)=>{f[_+1]=f[_]+m.length}),y.marks={z0:Float32Array.from({length:v},(m,_)=>-(v-_)*T),z1:Float32Array.from({length:v},(m,_)=>-(v-_-1)*T),at:f},y})}var o1=({m:n,x:e,z:t,s:i=1,r:s=0,tint:r},o)=>{let c=wu(s)*i,l=jo(s)*i,h=new Float32Array(n.n*3),g=n.nrm.slice(),y=wu(s),p=jo(s);for(let x=0;x<n.n;x++){let v=n.pos[x*3],T=n.pos[x*3+2],f=v*c+T*l+e,m=T*c-v*l+t,_=o-m;h[x*3]=f,h[x*3+1]=n.pos[x*3+1]*i+wr(_,f-li(_)),h[x*3+2]=m;let E=n.nrm[x*4],S=n.nrm[x*4+2];g[x*4]=E*y+S*p,g[x*4+2]=S*y-E*p}return{m:{...n,pos:h,nrm:g},tint:r}},y2=Object.keys(Zl),vT=a1(y2.length/4);function _T(n,e){let t=[],i=[],s=[];for(let{name:o,x:c,z:l,s:h}of n){let g=Zl[o]*h,y=y2.indexOf(o),[p,x,v,T]=qh[o],f=uf(1,a1(g*(v-p)/3.6)),m=uf(1,a1(g*(T-x)/3.6)),_=t.length/3;for(let E=0;E<=m;E++)for(let S=0;S<=f;S++){let A=p+S/f*(v-p),M=x+E/m*(T-x),d=c+A*g,b=l+M*g,L=e-b;if(t.push(d,.04+wr(L,d-li(L)),b),i.push((y%4+(A+1)/2)/4,1-(Br(y/4)+(M+1)/2)/vT),S<f&&E<m){let R=_+E*(f+1)+S,I=R+f+1;s.push(R,I,R+1,R+1,I,I+1)}}}let r=new Zi;return r.setAttribute("position",new wi(new Float32Array(t),3)),r.setAttribute("uv",new wi(new Float32Array(i),2)),r.setIndex(new wi(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var xp=(n,e,t)=>t-(n.lane||0)*Jn(e),_p=(n,e)=>Cs(n-Mo)<5&&Cs(e)<10.5||yl.some(t=>{let i=xp(t,n,e);return Cs(n-t.at)<14&&i>2&&i<15.5})||Cs(n-Is)<13&&Cs(e)<13||Cs(n-oc)<7&&Cs(e)<9||ac.some(t=>Cs(n-t.at)<21&&Cs(xp(t,n,e))<15)||Cs(n-rs.at)<15&&Cs(xp(rs,n,e))<18||gl.some(t=>{let i=xp(t,n,e);return Cs(n-t.at)<20&&i>-14&&i<7.5})||Cs(n-(dn*2+Or))<15&&Cs(e)<11,of={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function x2(n,e,t){So(3);let i=new It;n.add(i);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},c={ground:Et({ground:!0,lump:.5,...r}),floor:Et({ground:!0,tracks:!0,lump:.5,...r}),stuff:Et({...o,high:!0}),stiff:Et({...o,stiff:!0}),back:Et({backdrop:!0,lump:.6,freq:.03,haze:.14,...r}),shade:xi(t,.6,!0),melt:[0,1,2,3].map(z=>Et({...o,high:z<3,stiff:z>2,melt:[0,1,1]}))};c.dots=c.stiff,c.floor.uniforms.uTint=c.ground.uniforms.uTint;let l=Et({ground:!0,lump:.4,...r}),h=[],g=[],y=jn("#3f97cc"),p=jn("#7cc3e6"),x={},v=[],T=(z,O)=>e[z+O]||e[z+"Far"]||e[z];for(let z of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let O of["","Far","Dot",...of[z]?["Low"]:[]]){let $=of[z],V=T(z,O);x[z+O]=$?$.slice(1).map(Q=>zr(V,$[0],Q)):[V]}let f=["turbine","homestead","rock1","bale","fence"],m=[...Array.from({length:dn/Ot},(z,O)=>({k:O,base:O*Ot,split:!1})),...Array.from({length:14},(z,O)=>({k:O%8,base:180+O*Ot,split:!0}))];for(let{k:z,base:O,split:$}of m){yt.on=$;let V=O+($?7e3:0),Q=as(5100+V*13),X=as(2300+V*7),he=[],fe=[],u=[],j=[],Be=[],He=[],We=$?[-1,1]:[0],tt=(qe,Me)=>{let Fe=$?Jn(qe):0;return vp(Cs(Me+Fe),Cs(Me-Fe))},rt=(qe,Me)=>_p(qe,Me)||!$&&_p(qe+dn*2,Me),pt=(qe,Me,Fe,k,a,ue=0,B=0,ee={})=>{let ae=li(Me)+Fe,le=-(Me-O);return he.push({n:qe,v:B,x:ae,z:le,s:k,r:a,tint:.95+Q()*.08,room:ue,away:tt(Me,Fe)>21,...ee}),Zl[qe]&&fe.push({name:qe,x:ae,z:le,s:k}),he[he.length-1]},mt=(qe,Me,Fe)=>{for(let k=0;k<12;k++){let a=O+Q()*Ot,ue=We[Br(Q()*We.length)],B=$?Jn(a):0,ee=qe+(Me-qe)*Math.pow(Q(),1.25),ae=ue?Q()<.42?-ue:ue:Q()<.5?-1:1,le=ue*B+ae*ee;if(tt(a,le)<qe-.1||rt(a,le))continue;let Z=li(a)+le,re=-(a-O);if(!he.some(Ce=>af(Ce.x-Z,Ce.z-re)<Fe+Ce.room))return{run:a,u:le,e:tt(a,le)}}return null};for(let qe of We)for(let Me of[-1,1])for(let Fe=0;Fe<10;Fe++){let k=O+(Fe+.5)*6,a=B=>li(B)+qe*($?Jn(B):0)+Me*12.3,ue=a(k)-li(k);tt(k,ue)<12||rt(k,ue)||he.push({n:"fence",v:0,x:a(k),z:-(k-O),s:1,r:Math.atan2(1,(a(k+3)-a(k-3))/6),tint:.94+Q()*.1,room:1.4,away:!1,drape:!0})}let Ge=$?[...O>=300&&O<840?[[-1,27+6*Q(),1.15]]:[],[z%2?1:-1,56+6*Q(),1.5]]:[[z%2?1:-1,55+7*Q(),1.5],...z%3===1?[[z%2?-1:1,60,1.35]]:[]];for(let[qe,Me,Fe]of Ge){let k=O+12+Q()*36,a=qe*(($?Jn(k):0)+Me);if(rt(k,a))continue;let ue=-qe*.25+(Q()-.5)*.5,B=pt("turbine",k,a,Fe,ue,5*Fe);B.away=Me>40,v.push({c:h.length,x:B.x,y:wr(k,a)+15*Fe,z:B.z,s:Fe,yaw:ue,turn:Q()*Pa,pace:.8+Q()*.4})}if(O===600&&$){pt("homestead",622,2,1.5,.4,13);for(let[qe,Me]of[[606,-6],[602,4],[640,9],[643,-2]])pt("pine",qe,Me,1+.2*Q(),Q()*6,2.4)}!$&&z===5&&pt("homestead",O+30,-33,1.4,.5,13);for(let qe=0;qe<5;qe++){let Me=mt(16,52,3.4);Me&&pt("gum"+(1+Br(Q()*3)),Me.run,Me.u,.95+Q()*.45,(Q()-.5)*1.2,2.4)}if(X()<.7){let qe=mt(24,46,5);if(qe)for(let Me=-2;Me<=2;Me++){let Fe=qe.run+Me*4.4,k=qe.u+Me*1.1;Fe>O&&Fe<O+Ot&&tt(Fe,k)>17&&!rt(Fe,k)&&pt("pine",Fe,k,.85+Q()*.3,Q()*6,1.8)}}for(let qe=0;qe<4;qe++){let Me=mt(15.5,40,3.2);if(!Me)continue;let Fe=3+Br(Q()*4);for(let k=0;k<Fe;k++){let a=k*2.4+qe,ue=1.5+.9*k**.7,B=Me.run+ue*wu(a),ee=Me.u+ue*jo(a);B<O+.5||B>O+Ot-.5||tt(B,ee)<14||rt(B,ee)||pt(["graze","sheep","graze","doze"][Br(Q()*4)],B,ee,.95+Q()*.25,Q()*Pa,.6)}}if($?z%2===0||z===5:z%3!==2){let qe=mt(18,34,5);if(qe)for(let Me=0,Fe=2+Br(X()*3);Me<Fe;Me++){let k=Me*2.1+X(),a=Me?3.4+X():0,ue=qe.run+a*wu(k),B=qe.u+a*jo(k);ue<O+2||ue>O+Ot-2||tt(ue,B)<15.5||rt(ue,B)||pt(Me%2?"cowGraze":"cow",ue,B,1+X()*.15,X()*Pa,1.8,0,{away:!0})}}if(X()<.6){let qe=mt(15.5,30,3);if(qe)for(let Me=0;Me<3;Me++)pt("bale",qe.run+Me*2.3,qe.u+.5*jo(Me*2),1,.3+Me*.2,1.1)}let be=(qe,Me,Fe,k,a,ue,B,ee)=>{for(let ae=0;ae<a;ae++){let le=Fe+(Q()+Q()-1)*B,Z=k+(Q()+Q()-1)*ue,re=tt(le,Z);le<O+.3||le>O+Ot-.3||re<9.7||Cs(re-12.3)<.75||rt(le,Z)||pt(qe,le,Z,.62+Q()*.5,Q()*Pa,ee,Me,{away:re>21?2:re>14?1:0})}};for(let qe of We)for(let Me of[-1,1])for(let Fe=0;Fe<($?3:4);Fe++){let k=O+(Fe+.2+.6*Q())*Ot/($?3:4),a=Q()<.62?"posy":"spike";be(a,Br(Q()*x[a].length),k,qe*($?Jn(k):0)+Me*10.6,5,1,5.5,0)}for(let qe=0;qe<($?9:7);qe++){let Me=mt(16,46,1.4),Fe=Q()<.7?"posy":"spike";Me&&be(Fe,Br(Q()*x[Fe].length),Me.run,Me.u,8,3.6,3.6,0)}for(let qe=0;qe<2;qe++){let Me=mt(14.5,34,2);Me&&pt("rock1",Me.run,Me.u,1+Q(),Q()*6,1)}for(let qe of We)for(let Me=0;Me<12;Me++){let Fe=O+Q()*Ot,k=qe*($?Jn(Fe):0)+(Q()<.5?-1:1)*(fi+.5+Q()*Q()*4),a=.13+Q()*.2;tt(Fe,k)<fi+.4||he.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][Br(Q()*3)],x:li(Fe)+k,y:a*.25,z:-(Fe-O),s:a,r:Q()*6,room:0})}if($?z%3===1:z%4===1){let qe=mt(10.2,11,1.2)||mt(14,17,1.2);if(qe){let Me=li(qe.run)+qe.u,Fe=$?Math.sign(qe.u)||1:0,k=qe.u-Fe*($?Jn(qe.run):0);He.push({m:e.snowman,x:Me,y:wr(qe.run,qe.u),z:-(qe.run-O),s:1.05,r:-Math.sign(k)*.5}),he.push({x:Me,z:-(qe.run-O),room:2})}}for(let qe=0;qe<16;qe++){let Me=O+X()*Ot,Fe=1.8+X()*X()*5,k=We[Br(X()*We.length)],a=k*($?Jn(Me):0)+(X()<.5?-1:1)*(11+Fe+X()*38);if(tt(Me,a)<10+Fe||Me-O<Fe||O+Ot-Me<Fe)continue;let ue=l1[Br(X()*5)],B={x:li(Me)+a,z:-(Me-O),s:Fe,r:X()*6};[j,Be].forEach((ee,ae)=>ee.push(o1({...B,m:Zo(V+qe+40,ue,.14/Fe,ue,!!ae)},O)))}for(let qe of We)for(let Me=0;Me<4;Me++){let Fe=O+(Me+.2+X()*.6)*Ot/4,k=.7+X()*.8,a=(X()-.5)*6.8,ue=qe*($?Jn(Fe):0)+a;rt(Fe,ue)||$&&Jn(Fe)<9||u.push(o1({m:Zo(V+Me+900+qe*9,y,.06/k,p),x:li(Fe)+ue,z:-(Fe-O),s:k,r:X()*6},O))}{let qe=as(900+V*3);for(let Me=0,Fe=0;Me<90&&Fe<2;Me++){let k=O+5+qe()*(Ot-10),a=We[Br(qe()*We.length)],ue=a*($?Jn(k):0)+(a?qe()<.25?-a:a:qe()<.5?-1:1)*(15.6+qe()*3.4),B=li(k)+ue,ee=-(k-O),ae=Math.sign(ue-a*($?Jn(k):0));if(!(tt(k,ue)<15.4||rt(k,ue)||he.some(le=>le.n!=="crumb"&&le.n!=="fence"&&(af(le.x-B,le.z-ee)<2.9+le.room||af(le.x-B-ae*3.3,le.z-ee+.4)<1.6+le.room)))){Fe++;for(let le of $?[k]:[k,k+dn*2])($||le>25&&le<205||le>1045&&le<1100)&&h1.push({at:le,u:ue,split:$})}}}let Ee=new It,at=xT(O,$).map(qe=>{let Me=new wt(qe,c.floor);return Me.renderOrder=-7,Me}),Ne=j.length?[j,Be].map(qe=>hp(Li(qe))):null,Ae=({x:qe,z:Me,y:Fe=0})=>Fe+wr(O-Me,qe-li(O-Me))-.03,ke=({n:qe,c:Me,v:Fe,away:k,room:a,drape:ue,...B},ee)=>{let ae=Me?{...T(qe,ee&&"Far"),col:T(qe,ee&&"Far").col.map((le,Z)=>(Z&3)===3?le:Me[Z&3])}:x[qe+(ee||(k?of[qe]&&k<2?"Low":"Far":""))][Fe];return ue?{...o1({...B,m:ae},O),key:B.z,foot:1e6}:{...B,m:ae,y:Ae(B),foot:f.includes(qe)?1e6:Ae(B)-(B.y||0)+.03}},nt=["","Far","Dot"].map((qe,Me)=>{let Fe=new It;if(Fe.add(at[Me]),Fe.children[0].renderOrder=-7,Ne){let k=new wt(Ne[Me?1:0],c.floor);k.renderOrder=-6.8,Fe.add(k)}return Ee.add(Fe),Fe}),te=qe=>qe.x<li(O-qe.z),Ut=($?[0,1,2,3]:[0,1]).map(qe=>{let Me=he.filter(Fe=>Fe.n&&-Fe.z>=Ot/2==!!(qe&1)&&(!$||te(Fe)===qe<2));return["","Far","Dot"].map(Fe=>{let k=new wt(up(Me.filter((a,ue)=>Fe!=="Dot"||a.n!=="crumb"&&!(of[a.n]&&ue%2)).map(a=>ke(Fe==="Dot"&&of[a.n]?{...a,s:a.s*1.3}:a,Fe))),c.stuff);return Ee.add(k),k})}),Yt=new wt(_T(fe,O),c.shade);Yt.renderOrder=-4,Ee.add(Yt);let en=new wt(Bt(Li(u)),l);en.renderOrder=-5,en.visible=!1,Ee.add(en);let Ze=He.length?new wt(Bt(Li(He)),c.stiff):null;Ze&&(Ze.visible=!1,Ee.add(Ze)),i.add(Ee),h.push({g:Ee,detail:nt,halves:Ut,pool:en,snow:Ze,run:$?O:void 0,base:O})}So(0),yt.on=!1;let _=[["rotor",6],["rotorFar",14],["rotorDot",26]].map(([z,O])=>{let $=new xs(Bt(e[z]),Et({lump:.5,freq:.24,baked:!0,stiff:!0}),O);return $.frustumCulled=!1,i.add($),$}),E=new $n,S=new $n,A=new $n,M=new de,d=as(27),b=new It;for(let z=0;z<11;z++){let O=z/11*Pa+d()*.2-.2,$=1.55+d()*.5,V=new wt(Bt(e[z%2?"down1":"down2"]),c.back);V.position.set(jo(O)*268,-6,-wu(O)*268),V.rotation.y=-O,V.scale.setScalar($),V.renderOrder=-9,b.add(V)}let L=[];for(let z=0;z<12;z++){let O=z/12*Pa+d()*.3,$=(z%3?40:62)+d()*22;L.push({m:e[z%2?"cloud1":"cloud2"],x:jo(O)*285,y:$,z:-wu(O)*285,s:1.4+d()*1.1,r:-O})}let R=new wt(Bt(Li(L)),Et({backdrop:!0,up:!0,afar:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));R.frustumCulled=!1,R.renderOrder=-8.9;let I=ec(bp,c.ground);i.add(b,R,I);let C=nf({root:i,under:{at(z,O){let $=0,V=0,Q=z;if(yt.on){Q=z+yt.shift,V=Jn(Q);let he=yt.m*V+O;$=he<0?-1:1,O=he-$*V,V<cf&&O*$<-V&&(O=-$*V)}let X=Cs(O);return X>cf+.5?0:c1(X>3.4?O-_u(Q,O<0?1:2):O)[0]}},mats:c,chunks:h,pools:g,back:b,clouds:R,plain:I,at:(z,O,$,V)=>{if(!yt.on)return z.run===void 0?V:999;let Q=O+yt.shift,X=he=>$?Q-he-Ot:he-Q;if(z.run!==void 0)return X(z.run);for(let he of[-1,0,2,3]){let fe=z.base+he*dn;if(fe>=180&&fe<1020)continue;let u=X(fe);if(u>-150&&u<345)return u}return 999},snug:!0,aside:(z,O)=>z.run!==void 0&&O<2!=yt.m<0&&Jn(z.run+(O&1?45:15))>9,bands:[21,23,54,57],height:z=>z.y-er(z.x,z.z),seen:i2,lod:[318,-70,-330]}),F=0,Y=.7,H=!1,q=!1;return{...C,ground:c.ground,windy(z){Y=.7+2.1*z},snowy(z){H=z;for(let O of h)O.snow&&(O.snow.visible=q||z)},update(z,O,$,V,Q){C.update(z,O,$,V,Q);let X=[0,0,0],he=vp(.1,uf(0,$-F));F=$;for(let fe of h)if(fe.g.visible){let u=Cs(fe.g.position.z-Ot/2+z);for(let j of fe.detail)j.children[0].renderOrder=-7-u*4e-4,j.children[1]&&j.children[1].renderOrder<-6&&(j.children[1].renderOrder=-6.8-u*4e-4)}for(let fe of v){fe.turn-=he*Y*fe.pace;let u=h[fe.c];if(!u.g.visible)continue;let j=fe.z+u.g.position.z,Be=af(fe.x-O.x,j-O.z),He=Be>130?2:Be>50?1:0,We=_[He];X[He]>=[6,14,26][He]||(E.makeTranslation(fe.x,fe.y,j).multiply(S.makeRotationY(fe.yaw)).multiply(A.makeRotationZ(fe.turn)).scale(M.setScalar(fe.s)),E.multiply(A.makeTranslation(0,0,2.6)),We.setMatrixAt(X[He]++,E))}_.forEach((fe,u)=>{fe.count=q?1:X[u],fe.instanceMatrix.needsUpdate=!0})},showAll(z){q=z,C.showAll(z);for(let O of _)O.count=1,O.visible=!0;for(let O of h)O.snow&&(O.snow.visible=z||H)}}}var{sin:Vi,cos:cc,abs:wp,min:ta,max:Na,hypot:Da,atan:bT,floor:wT,PI:na,sign:f1}=Math,ST=(n,e,t)=>Na(e,ta(t,n)),io=(n,e,t)=>n+(e-n)*t,ka=n=>(n=ST(n,0,1),n*n*(3-2*n)),Oi=.22,d1=.62,b2=8,MT=["#ff9d5c","#8cc04c","#4d8a5c","#83b84a"].map(jn),ET=["#b9683f","#93643c","#7a5a4c","#96693f"].map(jn),TT=jn("#f7d28c"),AT=jn("#d9a45e"),Qo=[[-.9,-.12],[-.35,.1],[.1,.3],[.5,.45],[.95,.5],[1.5,.4],[2.2,.16],[2.9,-.05]],RT=n=>{if(n<=Qo[0][0])return Qo[0][1];for(let e=1;e<Qo.length;e++)if(n<=Qo[e][0]){let[t,i]=Qo[e-1],[s,r]=Qo[e];return io(i,r,ka((n-t)/(s-t))*.35+(n-t)/(s-t)*.65)}return Qo[Qo.length-1][1]},v2=n=>wp(((n-nr)%dn+dn*1.5)%dn-dn/2),CT=(n,e)=>.24*Vi(2*na/dn*17*n+e)+.13*Vi(2*na/dn*41*n+e*2.3),ea=(n,e,t,i)=>{let s=b2+1.4*CT(e,i<0?3:4);if(i>0){let r=n===3?yl.filter(o=>!o.lane||o.lane===t).map(o=>wp(e-o.at)):[wp(((e-Ko)%dn+dn*1.5)%dn-dn/2)];for(let o of r)s=ta(s,io(5.7,9,ka((o-3.4)/9)))}return s},lc=(n,e)=>{let t=Da(n,e*1.04)+.22*Vi(Math.atan2(n,e)*3+1)+.12*Vi(Math.atan2(n,e)*5);return d1*(1-ka((t-3.6)/2.5))-.1*ka((t-5)/1.4)};function IT(n,e,t,i){let s=e.base??t*Ot,r=e.run!==void 0,o=n===3,c=r?[-1,1]:[0],l=o?li:_n,h=o?wr:()=>0,g=MT[n],y=ET[n],p=yt.on;o&&(yt.on=r);let x=(I,D,P)=>I&&I*P<0?0:P,v=(I,D,P,C)=>{let F=[],Y=[],H=[],q=[],z=D(s,c[0],0).length,O=0;for(let $ of c)for(let V=0;V<=I;V++){let Q=s+V/I*Ot,X=$?Jn(Q):0,he=D(Q,$,X),fe=l(Q);he.forEach((u,j)=>{let Be=x($,X,$*X+u),He=Be-$*X,We=P(He,Q,$),tt=.12,rt=(P(He+tt,Q,$)-P(He-tt,Q,$))/(2*tt),pt=Da(1,rt);if(F.push(fe+Be,We+h(Q,Be),-(Q-s)),Y.push(-rt/pt*127,127/pt,0,127),H.push(...C(He,Q,$),255),V&&j){let mt=O,Ge=O-z;q.push(Ge-1,Ge,mt-1,Ge,mt,mt-1)}O++})}return{n:O,pos:new Float32Array(F),nrm:new Int8Array(Y),col:new Uint8Array(H),idx:new Uint16Array(q)}},T=(I,D,P)=>wp(P)-ea(n,I,D,P<0?-1:1),f=I=>n?1:ka((v2(I)-9)/4.5),m=(I,D)=>1+.16*Vi(I*.71+f1(D))+.1*Vi(I*1.63+D),_=(I,D,P)=>{let C=T(D,P,I),F=RT(C),Y=f(D);return(F>0?F*m(D,f1(I)*2):F)*Y-.45*(1-Y)},E=(I,D,P)=>{let C=T(D,P,I),F=ka((C+.1)/.75);return g.map((Y,H)=>io(y[H],Y,F))},S=I=>v(I,(D,P)=>[...Qo.map(([C])=>-ea(n,D,P,-1)-C).reverse(),...Qo.map(([C])=>ea(n,D,P,1)+C)],_,E),A=I=>v(I,(D,P)=>{let C=ea(n,D,P,-1)+.45,F=ea(n,D,P,1)+.45;return[-C,-C*.5,0,F*.5,F]},()=>Oi,()=>[80,160,220]),M=I=>{let D=[],P=I?20:100;for(let C of c)for(let F of[-1,1]){let Y=C&&F!==C,H=z=>{let O=s+z*Ot,$=C?Jn(O):0;return[l(O)+C*$+F*(ea(n,O,C,F)-.05+.05*Vi(O*1.3+F)),-(O-s)]},q=z=>{let O=s+z*Ot;return(Y?ka((Jn(O)-ea(n,O,C,F)-.2)/1.5):1)*Na(f(O),.62+.34*Vi(O*.95+F))};D.push({m:Jo(H,(z,O)=>{let $=s+z*Ot;return .004+.25*q(z)*(1+.15*Vi($*1.5+F)+.1*Vi($*2.6+F*2+O)+.08*Vi($*.7))},P,I?4:8,"#a9d8f0","#4a92c4"),y:Oi-.05})}return d(Li(D))},d=I=>{if(o)for(let D=0;D<I.n;D++){let P=s-I.pos[D*3+2];I.pos[D*3+1]+=h(P,I.pos[D*3]-li(P))}return I},b=I=>{let D=[],P=as(300+s*7+t);for(let C of c)for(let F=0,Y=s+3+P()*4;Y<s+Ot-2;F++,Y+=5.2+P()*3.8){let H=C?Jn(Y):0,q=((F*.618+P()*.25)%1-.5)*2*6.2,z=C*H+q,O=1.05+P()*1,$=.21+P()*.09,V=P()*9,Q=(P()-.5)*.4+bT(o?0:Us(Y)),X=P();if(!(C&&C*z<.6||T(Y,C,q+O*f1(q))>-.7||!n&&v2(Y)<14)&&!(I&&X<.45))for(let he of[0,1]){let fe=O*(he?.76:1),u=he?-.28-$*.5:0;D.push({m:Jo(j=>[-cc(j*na)*fe+u*.6,.34*Vi((.5-.5*cc(j*na))*4.8-2.4+V)+u],(j,Be)=>$*(he?1.05:1)*Math.sqrt(Na(0,Vi(j*na)))*(1+.13*Vi(j*9+V)+.08*Vi(j*17+Be*2+V))+.004,I?6:11,I?4:6,he?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:l(Y)+z,y:Oi-.02,z:-(Y-s),r:Q})}}return Bt(d(Li(D)))},L=new It,R=[[100,0],[20,1]].map(([I,D])=>{let P=new It,C=[new wt(Bt(Li([{m:S(I)},{m:M(D)}])),i.dry),new wt(Bt(A(I)),i.water),new wt(b(D),i.lap)];C[0].renderOrder=-6,C[1].renderOrder=-5;for(let F of C)F.geometry.boundingSphere&&(F.geometry.boundingSphere.radius+=12);return P.add(...C),L.add(P),P});return yt.on=p,L.visible=!1,e.g.add(L),{g:L,detail:R,base:s}}function _2(n,e,t,i,s){let r=Li(n),o=r.pos.slice(),c=r.nrm.slice(),l=new wt(Bt(r),e),{position:h,nrm:g}=l.geometry.attributes,y=.35,p=48,x=i/(p-1),v=[],T=new Float32Array(p*4),f=new Float32Array(p*2);return l.frustumCulled=!1,h.usage=g.usage=Ea,l.forget=()=>{v.length=0},l.lay=(m,_,E,S,A)=>{let M=Vi(E),d=cc(E),b=m+M*t,L=-_+d*t;if(v.length&&Da(v[0][0]-b,v[0][1]-L)>4&&(v.length=0),!v.length||Da(v[0][0]-b,v[0][1]-L)>y){let q=v.length>60?v.pop():[0,0];q[0]=b,q[1]=L,v.unshift(q)}let R=0,I=0,D=b,P=L,C=0;for(let q=0;q<p;q++){let z=q*x,O=v[R],$=O?Da(O[0]-D,O[1]-P):0;for(;O&&I+$<z;)I+=$,D=O[0],P=O[1],O=v[++R],$=O?Da(O[0]-D,O[1]-P):0;if(O){let V=$?(z-I)/$:0;T[q*4]=D+(O[0]-D)*V,T[q*4+1]=P+(O[1]-P)*V,C=z}else T[q*4]=q?2*T[q*4-4]-(q>1?T[q*4-8]:b-M*x):b,T[q*4+1]=q?2*T[q*4-3]-(q>1?T[q*4-7]:L-d*x):L}for(let q=0;q<p;q++){let z=Na(0,q-5)*4,O=ta(p-1,q+5)*4,$=ka(q*x/3.2),V=T[O]-T[z],Q=T[O+1]-T[z+1],X=Da(V,Q)||1;V=io(M,V/X,$),Q=io(d,Q/X,$);let he=Da(V,Q)||1;T[q*4+2]=V/he,T[q*4+3]=Q/he}for(let q=0;q<p;q+=7)s(-T[q*4+1],f,q*2);f[p*2-2]=f[(p-6)*2],f[p*2-1]=f[(p-6)*2+1];for(let q=0;q<p;q++){let z=q-q%7,O=ta(z+7,42),$=(q-z)/7;f[q*2]=io(f[z*2],f[O*2],$),f[q*2+1]=io(f[z*2+1],f[O*2+1],$)}let F=ta(A,Na(.05,C/i))/x,Y=h.array,H=g.array;for(let q=0;q<r.n;q++){let z=o[q*3]*S,O=o[q*3+2],$=c[q*4],V=c[q*4+2],Q,X,he=M,fe=d,u=0;if(O<=t)Q=M*O,X=d*O;else{let He=ta(p-1.001,(O-t)*F),We=wT(He),tt=He-We,rt=We*4;u=We*2,Q=io(T[rt],T[rt+4],tt)-m,X=io(T[rt+1],T[rt+5],tt)+_,he=io(T[rt+2],T[rt+6],tt),fe=io(T[rt+3],T[rt+7],tt)}let j=Q+fe*z,Be=Na(0,f[u]-j-m,j+m-f[u+1]);Y[q*3]=j,Y[q*3+1]=o[q*3+1]-ta(.9,.8*Be),Y[q*3+2]=X-he*z,H[q*4]=fe*$+he*V,H[q*4+2]=fe*V-he*$}h.needsUpdate=g.needsUpdate=!0},l}function w2(n,e,{X:t,Z:i}){let s=[],r=new It,o=new It,c=!1,l=0,h=null;n.add(r,o),r.visible=o.visible=!1;let g=e.map((x,v)=>{let T=v===3?{baked:!0,stiff:!0}:{},f=Et({water:!0,along:!0,lump:.55,...T});return Object.assign(f,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),{dry:x.ground,water:f,lap:Et({foam:!0,round:!0,lump:.6,freq:.3,...v===3?{baked:!0}:{}})}}),y=(x,v,T)=>{let f=yt.lane&&l===3?yt.lane:0,m=t(x);for(let _ of[-1,1]){let E=ea(l,x,f,_),S=f&&_!==f&&Jn(x)<E+.4;v[T+(_>0?1:0)]=S?m+_*99:m+_*(E-.1)}};function p(x){if(s[x])return!1;if(s[x]=e[x].chunks.map((v,T)=>IT(x,v,T,g[x])),x||(h=new wt(Bt(Qg(b2+.8)),e[0].cross.foam.material),h.frustumCulled=!1,h.position.y=Oi-.075,e[0].cross.foam.parent.add(h)),!r.children.length){let T=[0,1.4,2.6,3.5,4,4.4,4.8,5.2,5.7,6.4],f=[],m=[],_=[],E=[];T.forEach((R,I)=>{for(let D=0;D<=40;D++){let P=D/40*2*na,C=R*Vi(P),F=R*cc(P),Y=lc(C,F),H=.08,q=(lc(C+H,F)-lc(C-H,F))/(2*H),z=(lc(C,F+H)-lc(C,F-H))/(2*H),O=Da(q,1,z),$=ka((Y-Oi+.05)/.22);if(f.push(C,Y,F),_.push(-q/O*127,127/O,-z/O*127,127),m.push(...TT.map((V,Q)=>io(AT[Q],V,$)),255),I&&D){let V=I*41+D,Q=V-40-1;E.push(Q-1,V-1,Q,Q,V-1,V)}}});let S=new wt(Bt({pos:new Float32Array(f),nrm:new Int8Array(_),col:new Uint8Array(m),idx:new Uint16Array(E)}),Et({ground:!0,lump:.5}));S.renderOrder=-4.5,S.frustumCulled=!1;let A=R=>{let I=R*2*na,D=4.4;for(;D<6.4&&lc(D*Vi(I),D*cc(I))>Oi-.02;D+=.03);return[(D+.03)*Vi(I),(D+.03)*cc(I)]},M=new wt(Bt(Li([{m:Jo(R=>A(R%1),(R,I)=>.15*(1+.16*Vi(R*25)+.12*Vi(R*57+I)),56,5,"#b4def2","#4a92c4"),y:Oi-.05}])),Et({round:!0,lump:.6,freq:.3}));M.frustumCulled=!1,r.add(S,M);let d=Et({round:!0,lump:.7,freq:.4}),b=(R,I,D,P,C,F)=>({m:Jo(Y=>[R*(I+P*Y**.85)+.1*Vi(Y*22+R),-D+Y*F],(Y,H)=>C*Math.sqrt(Na(0,Vi(ta(1,Y*11)*na/2)))*(1-Y)**.6*(1+.22*Vi(Y*46+R)+.15*Vi(Y*79+H*2))+.004,60,6,"#cbe8f7","#5fabd9"),y:0});o.tail=_2([b(-1,.98,1.9,2.9,.36,13),b(1,.98,1.9,2.9,.36,13),b(-1,.24,-2.5,1,.3,10.5),b(1,.24,-2.5,1,.3,10.5)],d,2.45,11,y),o.add(o.tail);let L=_2([-1,1].map(R=>({m:Jo(I=>[R*(1.2*Vi(ta(1,I*3.2)*na/2)+1*I),-1.36*cc(ta(1,I*3.2)*na/2)+7.4*Na(0,I-.22)],(I,D)=>.28*(1-I)**.6*(1+.2*Vi(I*34+R)+.14*Vi(I*60+D*2))+.004,40,6,"#cbe8f7","#5fabd9")})),d,.2,5.8,y);L.visible=!1,n.add(L),o.ring=L}return!0}return{TIDE:Oi,isle:r,wake:o,get ring(){return o.ring},show(x,v){let T=v&&p(x);if(c=v,l=x,s.forEach((f,m)=>f&&f.forEach(_=>{_.g.visible=v&&m===x})),e[0].cross){let{water:f}=e[0].cross;f.position.y=v?Oi-.075:0,h&&(h.visible=v)}return v||(r.visible=o.visible=!1,o.ring&&(o.ring.visible=!1)),T},step(x,v,T){c&&(s[l].forEach((f,m)=>{let _=e[l].chunks[m],E=_.detail[0].visible;if(f.detail[0].visible=E,f.detail[1].visible=!E,l===3&&_.g.visible)for(let S of f.detail){let A=_.detail[0].children[0].renderOrder;S.children[0].renderOrder=A+.004,S.children[1].renderOrder=A+.008}}),l||(e[0].cross.foam.visible=!1),r.visible=v&&T&&l!==2,r.visible&&r.position.set(t(x),0,i(x)))},floor:(x,v)=>Na(Oi,l===2?0:lc(x,v)),all(x){for(let v of s)if(v)for(let T of v)T.g.visible=x}}}var{PI:so}=Math,Eo=(n,e,t,i,s=1,r="wheelRoad",o)=>[[-n,e,i,s,r,1,o],[n,e,i,s,r,1,o],[-n,t,i,s,r,0,o],[n,t,i,s,r,0,o]],ia=[{id:"ute",name:"The ute",cut:0,engine:"ute",voice:"toot"},{id:"wagon",name:"A four-wheel drive",coat:["wagonBody"],like:"teal",mate:[-.34,2.36,.95],driver:[.44,.72,-.42],small:.8,dim:!0,wheels:Eo(.92,-1.62,1.42,.52,1,"wheel"),cut:.02,shade:5.4,tall:.55,engine:"ute",voice:"toot",perch:[0,null,-2.1],toys:{surf:[.46,2.73,.45],duck:[0,null,-1.95],teddy:[0,1.12,-2.94],horns:[0,1.52,-2.86],cat:[-.14,null,-.46,{turn:so/2,size:.85,level:!0,sink:.05}],sunnies:[0,1.74,-1.3,{tip:.12}],dog:[-.4,null,1.72],flag:[-.84,2.48,-.9],pinwheel:[.84,2.48,-.58],balloons:[-.84,2.48,2.08],rockets:[1.3,1.15,0],flowers:{y:1.3,side:[-.72,-.05,.62,1.3,1.98],back:[[.44,1.3],[.74,1.3],[-.74,1.3]],size:.85}}},{id:"taxi",name:"A taxi",coat:["taxiBody"],like:"yellow",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:Eo(.88,-1.62,1.52,.46),cut:.28,shade:5,tall:0,engine:"car",voice:"beep",perch:[0,null,-1.9],toys:{surf:[.6,2.16,.55,{tip:.2}],duck:[-.46,null,-1.78],teddy:[0,.98,-2.7],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.98,{tip:.15}],dog:[.3,null,2.28],flag:[-.78,1.93,-.18],pinwheel:[.88,1.06,2.56],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1,side:[-.74,-.08,.58],top:[[-.55,2.44],[-.1,2.62],[.62,2.62]],size:.8}}},{id:"limo",name:"A limousine",zoom:1.08,coat:["limoBody"],like:"white",mate:[-.36,1.3,1.45],driver:[.42,.42,-.92],small:.8,dim:!0,wheels:Eo(.88,-2.52,2.42,.46),cut:.3,shade:6.2,tall:.25,engine:"car",voice:"posh",perch:[0,null,-2.6],toys:{surf:[.44,.85,{}],duck:[0,null,-2.72],teddy:[0,.98,-3.58],horns:[0,1.12,-3.34],cat:[-.36,null,-.42],sunnies:[0,1.55,-1.88,{tip:.15}],dog:[.42,null,3.04],flag:[-.78,1.93,-1.08],pinwheel:[.78,1.93,-1.08],balloons:[-.88,1.06,3.22],rockets:[1.28,.74,-.05],flowers:{y:.98,side:[-1.5,-.75,0,.75,1.5],top:[[-.55,3.3],[-.1,3.32],[.35,3.3]],size:.8}}},{id:"bus",name:"A school bus",zoom:1.1,coat:["busBlue"],like:"blue",mate:[-.3,2.5,.55],driver:[.5,.98,-1.95],small:.8,dim:!0,wheels:Eo(.9,-1.85,1.85,.5),cut:.1,shade:6,tall:.75,engine:"bus",voice:"bus",perch:[0,null,-1.9],toys:{surf:[.46,.4,{}],duck:[.36,null,-2.18],teddy:[0,.78,-3.18],horns:[0,2.5,-2.9],cat:[-.46,null,-1.36],sunnies:[0,1.8,-3.12,{size:1.05}],dog:[.4,null,2.42],flag:[-.92,2.54,-.95],pinwheel:[.92,2.54,-.6],balloons:[-.92,2.54,1.9],rockets:[1.36,.92,0],flowers:{y:1.06,side:[-.9,-.3,.3,.9,2.76],back:[[.02,1.14],[.44,1.14]],size:.9}}},{id:"van",name:"A post van",coat:["vanRed"],like:"red",mate:[-.38,1.46,.92],driver:[.42,.62,-.42],small:.8,dim:!0,wheels:Eo(.84,-1.42,1.38,.44),cut:.24,shade:5,tall:.2,engine:"van",voice:"ding",perch:[0,null,-1.75],toys:{surf:[.52,1.62,2.32,{tip:so/2-.04,size:.82}],duck:[.34,null,-.44,{size:.8}],teddy:[0,.86,-2.3,{size:.85}],horns:[0,1.1,-2.1,{size:.8}],cat:[-.36,null,-.3,{size:.85}],sunnies:[0,1.74,-1.2,{size:.9}],dog:[-.4,null,1.76,{size:.8}],flag:[-.8,2.24,.24],pinwheel:[.8,2.24,.66],balloons:[-.84,2.2,1.7],rockets:[1.28,.86,-.1],flowers:{y:.92,side:[-.7,-.16,.38],back:[[-.4,1.1],[.36,1.1]],size:.8}}},{id:"fire",name:"A fire engine",zoom:1.12,coat:["engineRed"],like:"red",mate:[-.42,2.04,.62],driver:[.5,.98,-1.98],small:.8,dim:!0,wheels:Eo(.92,-1.9,1.75,.54,1.1),cut:-.92,shade:6,tall:.75,engine:"truck",voice:"siren",perch:[0,null,-1.5],toys:{surf:[0,-1.42,{turn:so/2,size:.9}],duck:[0,null,-2.4,{size:.8}],teddy:[0,.72,-3.12],horns:[0,2.44,-2.76],cat:[-.42,null,1.86],sunnies:[0,1.8,-3.06,{size:1}],dog:[-.42,null,2.4,{size:.9}],flag:[-.98,2.4,-.4],pinwheel:[.98,2.4,-.4],balloons:[-.98,2.4,2.6],rockets:[1.28,1.86,.9],flowers:{y:1.36,wave:0,side:[-1.16,.94,1.38,1.82],back:[[-.62,.86],[.02,.86]],size:.85}}},{id:"ambo",name:"An ambulance",zoom:1.06,coat:["amboWhite"],like:"white",mate:[-.38,1.64,1.05],driver:[.42,.74,-.72],small:.8,dim:!0,wheels:Eo(.9,-1.72,1.66,.48),cut:.16,shade:5.6,tall:.4,engine:"car",voice:"yelp",perch:[0,null,-2.1],toys:{surf:[.5,.9,{}],duck:[.36,null,-2.06,{size:.8}],teddy:[0,.8,-2.78],horns:[0,1.2,-2.48],cat:[-.36,null,.04,{size:.78}],sunnies:[0,1.88,-1.46,{size:.95}],dog:[-.42,null,2.02,{size:.85}],flag:[-.92,2.46,.26],pinwheel:[.92,2.46,-.3],balloons:[-.92,2.46,2.1],rockets:[1.36,.92,-.1],flowers:{y:1,side:[-.86,-.28,.3,.88],back:[[-.5,1.48],[0,1.48],[.5,1.48]],size:.8}}},{id:"police",name:"A police car",coat:["policeWhite"],like:"white",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:Eo(.88,-1.62,1.52,.46),cut:.28,shade:5.2,tall:0,engine:"car",voice:"whoop",perch:[0,null,-1.9],toys:{surf:[.2,1.92,2.1,{tip:so/2-.12,size:.85}],duck:[-.46,null,-1.78],teddy:[0,1.06,-2.88,{size:.9}],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.9,{tip:.15}],dog:[.42,null,.72,{size:.8}],flag:[-.78,1.93,.02],pinwheel:[.88,1.06,2.4],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1.1,side:[-.7,.86],back:[[-.62,.72],[.62,.72]],size:.8}}},{id:"racer",name:"A racing car",coat:["raceGreen"],like:"green",trim:"raceGold",rows:[-.62,1.98,1.95,.95],mate:[0,1.01,1.28],driver:[0,.4,-.16],small:.8,wheels:[[-1.02,-1.72,.46,1.6,"wheelRoad",1],[1.02,-1.72,.46,1.6,"wheelRoad",1],[-1.02,1.55,.54,2,"wheelRoad",0],[1.02,1.55,.54,2,"wheelRoad",0]],cut:.58,shade:5.2,tall:0,engine:"racer",voice:"vroom",fast:1.95,helmets:[{},{helmet1:"#f7c21c",helmet2:"#24408e"}],perch:[0,null,-1.5],toys:{surf:[.6,.1,{size:.8}],duck:[0,null,-1.7,{size:.55}],teddy:[0,.62,-2.62,{size:.7}],horns:[0,.78,-1.98,{size:.55}],cat:[-.62,null,.16,{size:.6}],sunnies:[0,.98,-.92,{size:.5}],dog:[0,null,2.3,{size:.7}],flag:[-.83,1.52,2.2],pinwheel:[.83,1.52,2.2],balloons:[-.83,1.52,2.56],rockets:[1.1,.62,.3,{size:.8}],flowers:{y:.62,wave:0,side:[-.3,.2,.7],top:[[-.22,.78],[.22,.78],[-.6,-2.58],[.6,-2.58]],size:.7}}},{id:"monster",name:"A monster truck",zoom:1.12,coat:["monsterPurple"],like:"purple",mate:[-.36,1.7,1.46],driver:[.42,1.3,-.04],small:.8,dim:!0,wheels:Eo(1.02,-1.55,1.5,.92,1.2,"wheel","monsterLime"),rims:[166,220,44],cut:.74,shade:6,tall:.75,engine:"monster",voice:"roar",perch:[0,null,-1.6],toys:{surf:[.5,2.86,2,{tip:so/2-.1,size:.88}],duck:[0,null,-1.74,{size:.85}],teddy:[0,1.56,-2.56],horns:[0,2.86,-.42],cat:[-.26,null,.2,{size:.8}],sunnies:[0,2.4,-.9,{size:.95}],dog:[.4,1.68,1.36,{size:.85}],flag:[-.92,2.02,1],pinwheel:[.92,2.02,1],balloons:[-.9,2.02,2.1],rockets:[1.26,2.04,.02],flowers:{y:1.86,side:[-.5,.05,.6,1.15],back:[[-.4,1.8],[0,1.8],[.4,1.8]],size:.9}}},{id:"dodgem",name:"A dodgem car",coat:["dodgemPink"],like:"pink",mate:[-.42,1.18,1.1],driver:[.38,.52,.22],small:.9,legs:"sit",wheels:[],cut:.72,shade:4.6,tall:0,engine:"dodgem",voice:"boing",loose:1,perch:[0,null,-1.1],toys:{surf:[.4,1.62,1.64,{tip:so/2-.1,size:.8}],duck:[.4,null,-1.1,{size:.7}],teddy:[0,.72,-1.92,{size:.85}],horns:[0,1.02,-1.52,{size:.75}],cat:[-.36,null,-1.02,{size:.7}],sunnies:[0,1.12,-1.28,{size:.7}],dog:[.44,null,1.12,{size:.75}],flag:[-.62,1.52,1.46],pinwheel:[.86,.88,.66,{size:.9}],balloons:[-.62,1.5,1.46],rockets:[1.4,.66,.5,{size:.85}],flowers:{y:.46,wave:0,side:[-1,-.4,.2,.8],back:[[-.5,.46],[0,.46],[.5,.46]],size:.8}}},{id:"quad",name:"A quad bike",coat:["quadBlue"],like:"blue",mate:[0,1.26,1.16],driver:[0,.98,.1],small:.92,legs:"ride",wheels:[[-.8,-1.02,.46,1.45,"wheel",1],[.8,-1.02,.46,1.45,"wheel",1],[-.8,1.02,.48,1.6,"wheel",0],[.8,1.02,.48,1.6,"wheel",0]],cut:.62,shade:4.4,tall:0,engine:"quad",voice:"rev",bank:1.2,perch:[0,null,-1.1],toys:{surf:[0,.1,{side:1,y:1.24,size:.8,flat:!0,out:.1}],duck:[0,1.3,-1.12,{size:.6}],teddy:[0,1.02,-1.66,{size:.7}],horns:[0,1.52,-.6,{size:.5}],cat:[-.3,1.3,-1.1,{size:.55}],sunnies:[0,1.1,-1.46,{size:.55}],dog:[.32,1.28,-1.1,{size:.5}],flag:[.56,1.6,1.6],pinwheel:[-.56,1.5,-.34,{size:.7}],balloons:[-.56,1.6,1.6],rockets:[.82,1.3,1.12,{size:.62}],flowers:{y:.98,wave:0,side:[-1.2,-.8,.8,1.2],back:[[-.2,1],[.2,1]],size:.75}}},{id:"bike",name:"A motorbike",coat:["postRed"],like:"red",mate:[0,1.12,.98],driver:[0,1,-.02],small:.92,legs:"ride",wheels:[[0,-1.42,.52,1,"wheelBike",1],[0,1.18,.52,1,"wheelBike",0]],cut:.52,shade:4.2,tall:0,engine:"bike",voice:"meep",bank:4.5,perch:[0,null,-1.5],toys:{surf:[0,.52,{side:1,y:1.2,size:.8,flat:!0,out:.12}],duck:[0,1.32,-.8,{size:.5}],teddy:[0,1.36,1.47,{turn:so,size:.7}],horns:[0,1.44,-1.16,{size:.5}],cat:[-.366,null,1,{size:.45,level:!0,sink:.08}],sunnies:[0,1.28,-1.32,{size:.42}],dog:[0,1.16,-1.62,{size:.6}],flag:[.42,1.55,1.42],pinwheel:[-.56,1.4,-.68,{size:.7}],balloons:[-.42,1.55,1.42],rockets:[.36,.66,1.18,{size:.65}],flowers:{y:1.34,wave:0,side:[.75,1.23],back:[[-.27,1.34],[.27,1.34]],size:.75}}},{id:"tractor",name:"A tractor",coat:["farmRed"],like:"red",mate:[-.36,.98,2.26],driver:[0,1.18,.52],small:.9,legs:"sit",wheels:[[-.72,-1.72,.52,.9,"wheel",1,"cream"],[.72,-1.72,.52,.9,"wheel",1,"cream"],[-.98,.62,.98,1.35,"wheel",0,"cream"],[.98,.62,.98,1.35,"wheel",0,"cream"]],cut:-.3,shade:5.2,tall:.2,engine:"tractor",voice:"putt",perch:[0,null,-1.5],toys:{surf:[.6,2.2,1.4,{tip:so/2-.36,size:.85}],duck:[0,null,-1.5,{size:.75}],teddy:[0,1.06,-2.44,{size:.8}],horns:[0,1.74,-2.12,{size:.8}],cat:[-.08,null,-.86,{size:.85}],sunnies:[0,1.44,-2.42,{size:.72}],dog:[.42,null,2.42],flag:[-.54,2.74,1.12],pinwheel:[-.96,1.22,1.96],balloons:[-.9,1.22,2.82],rockets:[.7,1.34,-.95,{size:.9}],flowers:{y:1.2,wave:0,side:[1.9,2.3,2.7],back:[[-.6,.92],[0,.92],[.6,.92]],size:.8}}},{id:"dumper",name:"A dump truck",coat:["dumpYellow"],like:"yellow",mate:[-.38,2.1,1.1],driver:[.62,1.52,-1.35],small:.82,dim:!0,wheels:Eo(.94,-1.45,1.35,.8,1.35,"wheel","dumpYellow"),cut:-.55,shade:5.6,tall:.6,rims:[242,167,19],engine:"truck",voice:"airhorn",perch:[-.44,null,-1.6],toys:{surf:[.62,.8,{}],duck:[.6,3.02,-1.1,{size:.8}],teddy:[0,1.1,-2.56],horns:[0,1.52,-2.36],cat:[-.46,null,-1.55],sunnies:[.6,2.42,-2.04,{size:.55}],dog:[-.36,null,2.02],flag:[1.16,2.68,-.7],pinwheel:[-1.16,2.68,-.7],balloons:[-1.16,2.66,2.4],rockets:[1.44,1.88,.7],flowers:{y:2.4,side:[-.22,.42,1.08,1.72],size:.95}}},{id:"digger",name:"An excavator",nose:1.9,coat:["digOrange"],like:"teal",mate:[-.4,1.86,.88],driver:[-.5,1.02,-.42],small:.8,dim:!0,wheels:[],cut:.3,shade:5.6,tall:.45,engine:"truck",voice:"backing",perch:[-.5,null,-.6],toys:{surf:[0,1.46,{turn:so/2}],duck:[.44,null,-.12,{size:.65}],teddy:[-.5,1.24,-1.28,{size:.75}],horns:[-.5,2.5,-1,{size:.6}],cat:[-.52,null,-.46,{turn:-so/2,size:.72,level:!0}],sunnies:[-.5,1.92,-1.2,{size:.46}],dog:[.36,null,.66,{size:.85}],flag:[.92,2.04,.42],pinwheel:[.92,2.04,1.04],balloons:[-.9,2.4,-.8],rockets:[1.28,1.04,.9],flowers:{y:1.38,side:[.55,1,1.45],back:[[-.66,1.52],[-.16,1.62],[.8,1.56]],size:.95}}},{id:"crane",name:"A crane",nose:.35,coat:["craneBlue"],like:"blue",mate:[.4,1.22,.72],driver:[.48,1.06,-1.08],small:.8,dim:!0,wheels:Eo(.92,-1.42,1.36,.62,1.25,"wheel","craneGold"),rims:[255,190,30],cut:.02,shade:6,tall:.6,engine:"truck",voice:"winch",perch:[-.46,null,-.9],toys:{surf:[0,.4,{side:1,y:1.36,size:.8,flat:!0,out:.08}],duck:[.26,null,1.88,{size:.7}],teddy:[.36,.94,-2.62,{size:.85}],horns:[.48,2.5,-1.62,{size:.6}],cat:[.48,null,-1.06,{size:.72}],sunnies:[.48,1.94,-1.98,{size:.48}],dog:[-.5,null,.3,{size:.7}],flag:[.92,1.62,1.34],pinwheel:[.92,1.62,-.16,{size:.9}],balloons:[-.62,1.98,2.1],rockets:[1.18,1.34,-.04,{board:!0}],flowers:{y:1.06,wave:0,side:[-.66,-.22,.22,.66],back:[[-.1,1.16],[.36,1.12]],size:.85}}},{id:"hover",name:"A hovercraft",coat:["hoverRed"],like:"red",mate:[-.4,.82,.55],driver:[.42,.88,-.34],small:.9,legs:"sit",wheels:[],shade:5,tall:0,engine:"fan",voice:"whoosh",float:.1,slip:.35,bank:-.6,perch:[-.3,null,-1.5],toys:{surf:[-1.1,-.4,{}],duck:[-.32,null,-1.5,{size:.7}],teddy:[.86,.98,-2.3],horns:[0,1.06,-1.8],cat:[.48,null,.8],sunnies:[0,1.04,-2.46,{size:.8}],dog:[-.42,null,-.4],flag:[.98,.98,1.5],pinwheel:[.98,.98,-1.5],balloons:[-.98,.98,1.5],rockets:[1.44,.72,.5],flowers:{y:.86,wave:0,side:[-1.8,-.85,.2,1.3],back:[[-.5,.86],[0,.86],[.5,.86]],size:.9}}},{id:"ship",name:"A space ship",coat:["hull","hullPale"],like:"teal",mate:[0,1.48,1.1],driver:[0,.92,-.55],small:.9,wheels:[],shade:5.2,tall:.3,engine:"ship",voice:"zap",float:.42,bank:2.2,perch:[0,null,-1.5],toys:{surf:[0,2.06,{turn:so/2}],duck:[-.92,null,.95,{size:.7}],teddy:[0,.95,-2.4,{size:.75}],horns:[0,1.3,-1.72,{size:.6}],cat:[.09,null,-1.56,{size:.72,level:!0,lean:.3}],sunnies:[0,1.1,-2.14,{size:.42}],dog:[0,null,.3,{size:.7}],flag:[.56,1.84,1.7],pinwheel:[-.92,1.16,.2],balloons:[-.56,1.84,1.7],rockets:[1.52,.55,.9,{size:.8}],flowers:{y:.7,wave:0,side:[.55,1,1.45],back:[[0,1.24],[-.34,.95],[.34,.95],[0,.66]],size:.85}}},{id:"plane",name:"A jumbo jet",zoom:2.05,coat:["jetWhite"],like:"white",mate:[-.24,2.3,-3.52],driver:[.38,1.02,-5.36],small:.86,dim:!0,wheels:[],shade:9,tall:0,engine:"jet",voice:"chime",float:0,bank:3.2,fast:1.7,sky:{k:2.6,wide:2.4,high:[13,15,15,18],climb:14,back:42,up:23,stop:38,chest:4.6,tot:3},perch:[0,null,0],toys:{surf:[0,.2,{size:.95}],duck:[0,null,-4.72,{size:.8,sink:.07}],teddy:[0,1.5,-7.36],horns:[0,2.72,-6.42],cat:[0,null,-2.52,{size:.9}],sunnies:[0,2.24,-7.06,{size:1.05}],dog:[0,null,2.52,{size:.9}],flag:[.34,null,3.3,{size:1.1}],pinwheel:[0,5.06,7.3,{size:1.1}],balloons:[-.34,null,3.72,{size:1.15}],rockets:[1.42,1.62,3,{size:1.15}],flowers:{y:1.98,side:[-3.4,-2.4,-1.4,-.4,.6,1.6,2.6],size:.85}}},{id:"boat",name:"A speedboat",zoom:1.12,coat:["boatOrange"],like:"teal",mate:[-.4,.5,1.02],driver:[.42,.64,.16],small:.88,legs:"sit",wheels:[],shade:6,tall:1,engine:"boat",voice:"ahoy",float:0,bank:2.6,loose:.35,fast:1.2,river:{sit:.36,pole:[0,2,2.36],line:7,back:9,up:.5},perch:[0,null,-2.2],toys:{surf:[.7,1.02,1.3,{tip:so/2-.2,size:.85}],duck:[-.42,null,-1.62,{size:.8}],teddy:[0,1.2,-3.42,{size:.8}],horns:[0,null,-2.6,{size:.7}],cat:[.42,null,-1.66,{size:.8}],sunnies:[0,1.32,-1.62,{size:.9}],dog:[.4,null,1.9,{size:.7}],flag:[-.98,1.04,2.3],pinwheel:[.98,1.04,2.3],balloons:[-.98,1.04,.1],rockets:[1.4,.92,1,{size:.9}],flowers:{y:.92,side:[-1.1,-.45,.2,1,1.8],back:[[-.5,.8],[.5,.8]],size:.85}}},{id:"cow",name:"A cow",coat:["hideWhite"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"moo",walks:!0,perch:[0,null,1.1],toys:{surf:[0,.34,{side:1,y:1.64,size:.8}],duck:[0,null,-1.44,{on:"head",size:.36}],teddy:[0,1.18,-1.12,{size:.8}],horns:[0,null,-.66,{on:"head",size:.6}],cat:[.05,null,-1.06,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.76,-1.2,{on:"head",size:.44}],dog:[0,null,1.26,{size:.7}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.5,{size:.8}],balloons:[-.42,null,1.42],rockets:[.83,1.24,.34,{size:.8,board:!0}],flowers:{y:1.52,side:[-.62,.02,.46,.9],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"bull",name:"A bucking bull",coat:["bullHide"],like:"red",mate:[0,2.04,.88],driver:[0,1.82,.02],small:.9,legs:"ride",wheels:[],shade:4.6,tall:.35,voice:"snort",walks:!0,perch:[0,null,1.2],toys:{surf:[0,.6,{side:1,y:1.6,size:.8}],duck:[0,null,-1.5,{on:"head",size:.36}],teddy:[0,1.16,-1.2,{size:.8}],horns:[0,.98,-.72,{on:"head",size:.55}],cat:[.05,null,-.8,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.6,-1.24,{on:"head",size:.46}],dog:[0,null,1.32,{size:.65}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.46,{size:.8}],balloons:[-.42,null,1.42],rockets:[.84,1.24,.46,{size:.8,board:!0}],flowers:{y:1.52,side:[.42,.78,1.1],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"unicorn",name:"A unicorn",coat:["horsey"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"neigh",walks:!0,perch:[0,null,1],toys:{surf:[0,.3,{side:1,y:1.66,size:.8}],duck:[0,null,-1.02,{on:"head",size:.34}],teddy:[0,1.22,-1.06,{size:.75}],horns:[0,1.3,-.52,{on:"head",size:.5}],cat:[.045,null,-.32,{on:"head",size:.37,level:!0,sink:.12}],sunnies:[0,1.04,-.78,{on:"head",size:.44}],dog:[.04,null,1.16,{size:.62}],flag:[.38,null,.92,{size:.9}],pinwheel:[.32,null,1.38,{size:.8}],balloons:[-.4,null,1.3],rockets:[.74,1.32,.26,{size:.76,board:!0}],flowers:{y:1.56,side:[-.52,.08,.5,.9],back:[[-.25,1.5],[.25,1.5]],size:.8}}},{id:"camel",name:"A camel",coat:["camelTan","camelLight","camelTuft"],like:"teal",climb:{"":[1.1,.95,.75],Leg:[.24,1.1,4,0,0],Head:[1.52,1.15,6,-.34,-.95],Tail:[1.14,.62,2,.08,0]},mate:[0,2.12,1.02],driver:[0,1.8,-.72],small:.9,legs:"ride",wheels:[],shade:5,tall:.45,voice:"grumble",walks:!0,perch:[0,null,.2],toys:{surf:[0,.26,{side:1,y:1.78,size:.8}],duck:[0,null,-1.56,{on:"head",size:.34}],teddy:[0,1.32,-1.14,{size:.7}],horns:[0,2.36,-1.04,{size:.55}],cat:[.06,null,-1.1,{on:"head",size:.46,level:!0,sink:.34,lean:.12}],sunnies:[0,1.17,-1.4,{on:"head",size:.38}],dog:[0,null,.16,{size:.8}],flag:[.42,2,1.36,{size:.9}],pinwheel:[.44,1.7,1.62,{size:.8}],balloons:[-.5,2,1.62],rockets:[.8,1.36,.28,{size:.8,board:!0}],flowers:{y:1.68,side:[.62,1,1.36],size:.85}}},{id:"dino",name:"A dinosaur",zoom:1.12,coat:["dino","dinoDark"],like:"green",voice:"rumble",tall:1,walks:!0,toys:{surf:[0,.5,{side:1,y:2.88}],duck:[0,null,-1.5,{on:"head",size:.7}],teddy:[0,2.35,-1.15],horns:[0,.8,-.2,{on:"head",size:.95}],cat:[0,null,-.5,{on:"head",size:.55}],sunnies:[0,.42,-.95,{on:"head",size:.95}],dog:[0,null,1.98],flag:[.62,null,1.5],pinwheel:[-.62,null,1.5],balloons:[-.3,null,2.5],rockets:[null,1.6,.7],flowers:{y:2.02,side:[-.4,.2,.8,1.4],back:[],size:1}}}],Sp=[["#f28a1e","#2b2f52"],["#3f93e0","#fbf6ea"],["#8a5fd0","#f7c21c"],["#f27fb2","#fbf6ea"],["#8ccf3a","#24408e"],["#fbf6ea","#e2301f"],["#1fa39b","#f58a1f"],["#3a3c6e","#ff9ac4"]],vl=n=>ia.find(e=>e.id===n)||ia[0];var Au=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],uc=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],fc=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Mr={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},dc=Object.values(Mr).filter(n=>n.m).map(n=>n.m),S2=n=>Object.values(Mr).find(e=>e.m===n)||{},Mu={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},hc={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},Eu={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},Ru=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(n=>({...n,wear:n.wear||{hat:n.id,top:n.id,legs:n.id}})),m1=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],vs=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),p1=n=>n[0]<<16|n[1]<<8|n[2],PT=(n,e)=>vs(n).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function g1(n){for(let x in n)if(x.startsWith("hat")){let v=n[x];if(!v.lit){v.lit=!0;for(let T=3;T<v.col.length;T+=4)v.col[T]=Math.max(v.col[T],118),v.nrm[T]=Math.sign(v.nrm[T]||1)*Math.max(Math.abs(v.nrm[T]),34)}}let e={},t=new Map,i=x=>e[x]||(e[x]=Bt(n[x])),s={},r=56,o=.76,c=x=>Math.floor((x/o+1)*r/2),l=x=>{if(s[x])return s[x];let{pos:v,idx:T}=n[x],f=s[x]=new Float32Array(r*r).fill(9);for(let m=0;m<T.length;m+=3){let[_,E,S]=[T[m]*3,T[m+1]*3,T[m+2]*3],A=(d,b)=>Math.hypot(v[d]-v[b],v[d+2]-v[b+2]),M=Math.min(24,Math.ceil(Math.max(A(_,E),A(E,S),A(S,_))/(o/r)));for(let d=0;d<=M;d++)for(let b=0;b<=M-d;b++){let L=d/M,R=b/M,I=1-L-R,D=c(v[_]*I+v[E]*L+v[S]*R),P=c(v[_+2]*I+v[E+2]*L+v[S+2]*R);D>=0&&P>=0&&D<r&&P<r&&(f[P*r+D]=Math.min(f[P*r+D],v[_+1]*I+v[E+1]*L+v[S+1]*R))}}return f},h={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},g=(x,v)=>{let T=`${x}<${v}`;if(e[T])return e[T];let f=n[x.slice(0,-3)],m=f.pos.slice(),[_,E,S]=h[v],A=x==="hairBunHat"?1:x==="hairMohawkHat"?.56:E;for(let M=0;M<m.length;M+=3){let d=m[M+1],b=Math.hypot(m[M],m[M+2]);if(!(d<=_))if(b<A){let L=Math.min(1,S/b);m[M]*=L,m[M+2]*=L,m[M+1]=Math.min(d,_+.05)}else m[M+1]=_+.09*Math.tanh((d-_)/.09)}return e[T]=Bt({...f,pos:p(m,x)})},y=(x,v)=>{if(h[v])return g(x,v);let T=`${x}<${v}`;if(e[T])return e[T];let f=l(v),m=n[x].pos.slice();for(let _=0;_<m.length;_+=3){let E=c(m[_]*1.015),S=c(m[_+2]*1.015);if(E<0||S<0||E>=r||S>=r)continue;let A=9;for(let M=-1;M<2;M++)for(let d=-1;d<2;d++)E+M>=0&&S+d>=0&&E+M<r&&S+d<r&&(A=Math.min(A,f[(S+d)*r+E+M]));m[_+1]=Math.min(m[_+1],A-.012)}return e[T]=Bt({...n[x],pos:p(m,x)})},p=(x,v)=>{let T=v==="hairCurlyHat"?1.05:1.5;for(let f=0;f<x.length;f+=3){let m=x[f]/.34,_=(x[f+1]-.3)/.32,E=x[f+2]/.32,S=Math.hypot(m,_,E);if(S>T||S<.5||_<-.1||E>-.27*S)continue;let A=Math.min(1,.9/S);x[f]*=A,x[f+1]=.3+_*.32*A,x[f+2]*=A}return x};return{has:x=>!!n[x],get(x,v,T){let f=v?Object.keys(v):[];if(!f.length)return i(x);let m=x+JSON.stringify(v)+(T||""),_=t.get(m);if(_)return _;let E=T?y(x,T):i(x),S=new Map(f.map(M=>[p1(vs(fr[M])),v[M]])),A=new Uint8Array(n[h[T]?x.slice(0,-3):x].col);for(let M=0;M<A.length;M+=4){let d=S.get(A[M]<<16|A[M+1]<<8|A[M+2]);d&&(A[M]=d[0],A[M+1]=d[1],A[M+2]=d[2])}return _=new Zi,_.setAttribute("position",E.attributes.position),_.setAttribute("nrm",E.attributes.nrm),_.setAttribute("col",new wi(A,4,!0)),_.setIndex(E.index),_.boundingSphere=E.boundingSphere,t.set(m,_),_}}}var hf=(n,e)=>{let t={};for(let i in n.paint||{})t[i]=vs(fr[n.paint[i]]);if(e)for(let i in n.dye||{})t[i]=PT(e,n.dye[i]);return t},y1=(n,e)=>{let t=Mr[e.hat];return t&&t.m?n.get(t.m,hf(t,fc[e.dye])):null},LT=(n,e,t)=>{let i=hf(n,e),s=(...o)=>{for(let c of o)if(i[c])return i[c]},r=s("navy","dino","skirt","robe")||vs(fr[n.m==="legsPaws"?"dino":n.m==="legsSkirt"?"skirt":n.m==="legsRobe"?"robe":"navy"]);return{navy:r,cuff:n.bare?t:r,boot:s("boot")||(n.m==="legsPaws"?r:vs(fr[n.m==="legsSkirt"?"shoe":"boot"]))}};function ff(n,e,{seated:t=!1}={}){let i=new It,s=new It,r=new It,o=new It,c=m=>{let _=new wt(n.get("face"),e);return _.frustumCulled=!1,m.add(_),_},l=c(i);i.add(s);let h=c(s);s.add(r,o),r.position.y=.98;let g=c(r),y=c(r),p=c(r),x=c(o),v=[-1,1].map(m=>{let _=c(s);return _.position.set(m*.27,.9,0),_});l.visible=!t,y.scale.set(1.015,1,1.015);let T=null,f={astride(m){T=m,l.visible=!t||!!m},root:i,chest:s,head:r,legs:l,arms:v,back:o,hat:p,look:null,kind:null,wear(m,_){f.look=m;let E=hc[m.top]||hc.tee,S=Eu[m.legs]||Eu.pants,A=fc[m.dye],M=hf(E,A),d=vs(Au[m.skin]);h.geometry=n.get(E.m,M),l.geometry=T?n.get(T==="sit"?"legsSit":"legsRide",LT(S,A,d)):n.get(S.m,S.bare?{...hf(S,A),skin:d}:hf(S,A));let[b,L]=E.arm,R=I=>M[I]||vs(fr[I]);v.forEach(I=>{I.geometry=n.get("arm",{shirt:R(b),skin:L?R(L):d})}),g.geometry=n.get("face",{skin:d,cheek:d.map((I,D)=>Math.round(I*[.98,.76,.83][D]))}),f.kind=E.back||null,x.visible=!!E.back&&!t,x.visible&&(x.geometry=n.get("back"+E.back[0].toUpperCase()+E.back.slice(1),E.back==="cape"?{}:M),o.position.set(...kv[E.back])),f.setHat(_?null:y1(n,m),(Mr[m.hat]||{}).over,(Mr[m.hat]||{}).m)},air(m,_){if(!p.visible)return;let E=m>.02;if(p.position.y=.66*m+(E?.025*Math.sin(_*3)*m:0),p.rotation.set(.1*m,0,.1*m*Math.sin(_*2.1)),E===f.up)return;f.up=E;let S=Mu[f.look.hair],A=E?null:(Mr[f.look.hat]||{}).over;y.visible=!!S&&A!=="all",y.visible&&(y.geometry=n.get(A==="top"?S+"Hat":S,{hair:vs(uc[f.look.tint])},A==="top"&&Mr[f.look.hat].m))},setHat(m,_,E){f.up=!1,p.visible=!!m,m&&(p.geometry=m);let S=Mu[f.look.hair],A=m?_:null;if(y.visible=!!S&&A!=="all",y.visible&&(y.geometry=n.get(A==="top"?S+"Hat":S,{hair:vs(uc[f.look.tint])},A==="top"&&E)),t&&m&&f.open)p.scale.y=1,p.position.y=0;else if(t&&m){let M=m.boundingBox||(m.computeBoundingBox(),m.boundingBox),d=M.max.y>.76?.31/(M.max.y-.45):1;p.scale.y=d,p.position.y=.45*(1-d)}},sway(m,_){x.visible&&(f.kind==="cape"?o.rotation.set(-.02-_*.022-.05*Math.sin(m*9),0,.03*Math.sin(m*5)):f.kind!=="pack"?o.rotation.set(.05*Math.sin(m*7),.28*Math.sin(m*5),0):o.rotation.set(0,0,0))}};return f}var Hr=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(n=>({id:n})),pc=100,df=20,mr=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function Tu(n,e,t,i,s=n.get(t)){let r=p1(vs(fr[i])),o=e[t].col,c=[],l=[],h=s.index.array;for(let g=0;g<h.length;g+=3){let y=h[g]*4;(p1([o[y],o[y+1],o[y+2]])===r?c:l).push(h[g],h[g+1],h[g+2])}return[c,l].map(g=>{let y=new Zi;for(let p of["position","nrm","col"])y.setAttribute(p,s.attributes[p]);return y.setIndex(g),y})}function M2(n,e){let[t,i]=Tu(n,e,"uteFront","teal"),[s,r]=Tu(n,e,"uteBack","tray");return{panels:t,front:i,tray:s,back:r}}function E2(){let n=["teal","tray"].map(t=>{let i=Et({lump:.45,freq:.36,paint:!0,rider:!0});return i.userData.own=vs(fr[t]).map(s=>s/255),i}),e=t=>{let i=mr.find(r=>r.id===t)||mr[0],s=vs(i.c).map(r=>r/255);n.forEach((r,o)=>{let c=o===1&&!i.kind,l=c?r.userData.own:s;r.uniforms.uTint.value.set(...l.map((h,g)=>(h/r.userData.own[g])**2)),r.uniforms.uKind.value=c?0:i.kind||0})};return e("teal"),{mats:n,set:e}}var T2="outback-treasure-hunt",A2=()=>4+Math.floor(Math.random()*3),x1=()=>11+Math.floor(Math.random()*2),At={coins:0,owned:[],looks:m1.map(n=>({...n})),ute:"teal",dry:4,mist:x1(),snow:3,car:"ute",paints:{},won:[],toys:[],bare:1,found:0,place:0,robot:0},Ua=(n,e)=>Number.isInteger(n)&&n>=0&&n<e?n:0,DT=(n,e)=>{n=n&&typeof n=="object"?n:{};let t=(i,s)=>Object.prototype.hasOwnProperty.call(s,n[i])?n[i]:e[i];return{hat:t("hat",Mr),hair:t("hair",Mu),top:t("top",hc),legs:t("legs",Eu),skin:Ua(n.skin,Au.length),tint:Ua(n.tint,uc.length),dye:n.dye===void 0?e.dye:Ua(n.dye,fc.length)}};try{let n=JSON.parse(localStorage.getItem(T2));if(n&&typeof n=="object"){At.coins=Number.isInteger(n.coins)&&n.coins>=0?Math.min(n.coins,pc):0;let e=[...Ru,...mr].filter(i=>i.price).map(i=>i.id);At.owned=Array.isArray(n.owned)?e.filter(i=>n.owned.includes(i)):[],At.found=Ua(n.found,4),At.place=Ua(n.place,At.found+1),At.robot=Ua(n.robot,3),n.dry!==void 0&&(At.dry=Ua(n.dry,6)),Number.isInteger(n.mist)&&(At.mist=Ua(n.mist,13)),Number.isInteger(n.snow)&&(At.snow=Ua(n.snow,7)),ia.some(i=>i.id===n.car)&&(At.car=n.car);let t=i=>Array.isArray(i)?Hr.map(s=>s.id).filter(s=>i.includes(s)):[];if(At.won=t(n.won),At.toys=n.bare===1?t(n.toys).filter(i=>At.won.includes(i)):[],At.looks=m1.map((i,s)=>DT(Array.isArray(n.looks)?n.looks[s]:null,i)),mr.some(i=>i.id===n.ute&&(!i.price||At.owned.includes(i.id)))&&(At.ute=n.ute),n.paints&&typeof n.paints=="object")for(let{id:i}of ia)i!=="ute"&&mr.some(s=>s.id===n.paints[i]&&(!s.price||At.owned.includes(s.id)))&&(At.paints[i]=n.paints[i])}}catch{}var Cu=n=>n==="ute"?At.ute:At.paints[n]||"own",R2=(n,e)=>{n==="ute"?At.ute=e:e==="own"?delete At.paints[n]:At.paints[n]=e},Mp=0,mc=()=>{clearTimeout(Mp),Mp=0;try{localStorage.setItem(T2,JSON.stringify(At))}catch{}},sa=()=>{Mp||(Mp=setTimeout(mc,1500))};addEventListener("pagehide",mc);document.addEventListener("visibilitychange",()=>{document.hidden&&mc()});var Ha={};hb(Ha,{ah:()=>D1,baa:()=>sr,beep:()=>O1,boing:()=>Fs,bonk:()=>FT,buzz:()=>Lu,chomp:()=>Tp,choo:()=>N1,chug:()=>I1,clap:()=>Ef,click:()=>ao,clonk:()=>q1,clop:()=>W1,cow:()=>gc,crack:()=>HT,creak:()=>xc,dig:()=>M1,ding:()=>Iu,drop:()=>C1,drum:()=>A1,flap:()=>VT,giggle:()=>Vr,gulp:()=>Ml,gust:()=>Np,hooray:()=>ra,hop:()=>vc,horn:()=>Tf,isSiren:()=>Fp,jets:()=>vf,moo:()=>_f,motor:()=>Ep,munch:()=>Ap,nibble:()=>BT,oops:()=>oa,pat:()=>WT,patter:()=>V1,pay:()=>bf,pop:()=>Du,present:()=>wf,rain:()=>Pu,ratchet:()=>F1,saw:()=>Rp,scatter:()=>S1,servo:()=>E1,shears:()=>H1,shutter:()=>G1,siren:()=>Up,skate:()=>B1,skid:()=>P1,sleep:()=>b1,snore:()=>Ip,snuffle:()=>kp,sparkle:()=>za,splash:()=>Sl,squeak:()=>zT,squeal:()=>L1,squelch:()=>yc,step:()=>T1,stomp:()=>z1,stretch:()=>k1,swipe:()=>Oa,swoosh:()=>Pp,tend:()=>_1,thud:()=>Ps,thunder:()=>w1,toot:()=>Cp,toss:()=>Sf,twang:()=>UT,unfold:()=>Dp,voice:()=>Op,wake:()=>oo,whee:()=>Ba,whistle:()=>U1,wind:()=>Nu,wink:()=>Lp,yum:()=>Mf,zoom:()=>R1});var Lt,ir,wl;function oo(){if(Lt){Lt.state==="suspended"&&Lt.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Lt=new n({latencyHint:.05})}catch{Lt=new n}ir=Lt.createGain(),ir.gain.value=.5,ir.connect(Lt.destination);let e=Lt.createOscillator(),t=Lt.createOscillator(),i=Lt.createBiquadFilter(),s=Lt.createGain(),r=Lt.createOscillator(),o=Lt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,i.type="lowpass",i.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(i),t.connect(i),i.connect(s),s.connect(ir),e.start(),t.start(),r.start(),wl={o1:e,o2:t,g:s,putt:r,pg:o,f:i}}var C2={ute:[50,16,260,12,.075,.025],car:[62,20,230,19,.06,.012],bus:[38,9,210,9,.09,.03],truck:[33,8,240,8,.095,.034],tractor:[44,7,330,6.2,.08,.052],bike:[74,40,420,21,.055,.026],fan:[118,26,520,33,.04,.016],ship:[146,60,620,5,.03,.012],van:[66,20,300,15,.055,.02],racer:[104,96,640,36,.042,.01],quad:[68,34,400,18,.055,.028],monster:[30,12,300,7,.1,.046],dodgem:[88,40,560,44,.036,.018],jet:[92,26,380,27,.034,.008],boat:[56,26,300,17,.052,.022]};function Ep(n,e,t="ute"){if(!Lt)return;let i=Lt.currentTime,[s,r,o,c,l,h]=C2[t]||C2.ute;wl.g.gain.setTargetAtTime(n?l:0,i,.2),wl.pg.gain.setTargetAtTime(n?h:0,i,.2),wl.f.frequency.setTargetAtTime(o,i,.2),wl.o1.frequency.setTargetAtTime(s+e*r,i,.12),wl.o2.frequency.setTargetAtTime((s+e*r)*2,i,.12),wl.putt.frequency.setTargetAtTime(c*(1+e*.42),i,.12)}var gr={t:0,was:-1,stuck:0,again:0};function _1(n){if(!Lt||document.hidden||(gr.t+=n)<.5)return gr.again;let e=Lt.state==="running"&&Lt.currentTime>gr.was;if(gr.was=Lt.currentTime,gr.stuck=e?0:gr.stuck+gr.t,gr.t=0,gr.stuck>.9&&Lt.state!=="running"&&Lt.resume().catch(()=>{}),gr.stuck>2.4){let t=Lt;Lt=ir=wl=mf=_l=Fa=bl=ro=void 0,gf=0,gr.stuck=gr.again<5?-2:-40,gr.was=-1,gr.again++,t.close().catch(()=>{}),oo()}return gr.again}var gf=0,NT=26,P2=n=>gf<NT||n>.25,yf=n=>{gf++,n.onended=()=>{gf=Math.max(0,gf-1)}};function Ke(n,e,t,i,s="sine",r=1){if(!Lt||!P2(i))return;let o=Lt.currentTime+e,c=Lt.createOscillator(),l=Lt.createGain();c.type=s,c.frequency.setValueAtTime(n,o),r!==1&&c.frequency.exponentialRampToValueAtTime(n*r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(i,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+t),c.connect(l),l.connect(ir),c.start(o),c.stop(o+t+.02),yf(c)}var kT=[523,587,659,784,880,1047,1175,1319,1568,1760],Iu=n=>{let e=kT[n%10];Ke(e,0,.12,.3,"triangle"),Ke(e*1.5,.07,.35,.28,"triangle"),Ke(e*3,.07,.25,.06)},Oa=()=>Ke(260,0,.12,.16,"sine",2.2),Ps=()=>Ke(150,0,.12,.2,"sine",.6),ao=()=>{Ke(420,0,.09,.3,"triangle",1.5),Ke(840,.06,.16,.2,"triangle")},ra=()=>[523,659,784,1047,784,1047,1319].forEach((n,e)=>{Ke(n,.18+e*.1,e===6?.6:.16,.24,"triangle"),Ke(n/2,.18+e*.1,.16,.12,"square")}),b1=n=>{Lt&&(n?Lt.suspend():Lt.resume()).catch(()=>{})},mf,_l,xf=()=>{if(!mf){mf=Lt.createBuffer(1,Lt.sampleRate,Lt.sampleRate);let e=mf.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let n=Lt.createBufferSource();return n.buffer=mf,n.loop=!0,n};function Pu(n){if(!Lt||!_l&&n<.01)return;if(!_l){let i=xf(),s=Lt.createBiquadFilter(),r=Lt.createBiquadFilter(),o=Lt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,i.connect(r),r.connect(s),s.connect(o),o.connect(ir),i.start(),_l={g:o,v:0}}if(Math.abs(n-_l.v)<.02&&(n>0||_l.v===0))return;_l.v=n;let e=_l.g.gain,t=Lt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(n*.055,t,.4),n>0&&e.setTargetAtTime(n*.016,t+4,2.5)}function w1(n=1){if(!Lt)return;let e=Lt.currentTime,t=xf(),i=Lt.createBiquadFilter(),s=Lt.createGain();t.playbackRate.value=.5,i.type="lowpass",i.frequency.setValueAtTime(260,e),i.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*n),e+r)),t.connect(i),i.connect(s),s.connect(ir),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Rn(n,e,t,i,s,r=1){if(!Lt||!P2(t))return;let o=Lt.currentTime+n,c=xf(),l=Lt.createBiquadFilter(),h=Lt.createGain();l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(i,o),l.frequency.exponentialRampToValueAtTime(s,o+e),h.gain.setValueAtTime(1e-4,o),h.gain.exponentialRampToValueAtTime(t,o+.015),h.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(l),l.connect(h),h.connect(ir),c.start(o,Math.random()*.5),c.stop(o+e+.02),yf(c)}var pf=null;function vf(n){if(!Lt)return;let e=Lt.currentTime;if(pf&&(pf.gain.cancelScheduledValues(e),pf.gain.setTargetAtTime(1e-4,e,.12),pf=null),!n)return;let t=xf(),i=Lt.createBiquadFilter(),s=Lt.createGain();i.type="lowpass",i.Q.value=.8,i.frequency.setValueAtTime(300,e),i.frequency.exponentialRampToValueAtTime(1500,e+.5),i.frequency.exponentialRampToValueAtTime(420,e+n),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.3,e+.18),s.gain.setTargetAtTime(.17,e+.5,.4),s.gain.setTargetAtTime(1e-4,e+n-.3,.25),t.connect(i),i.connect(s),s.connect(ir),t.start(e,Math.random()*.5),t.stop(e+n+1.4),yf(t),pf=s,Ke(130,0,.7,.14,"sawtooth",2.6),Ke(392,.05,.5,.1,"triangle",2)}var Sl=()=>{Rn(0,.7,.5,1800,500,.7),Rn(.08,.5,.25,3500,1200,.8)},_f=()=>{Ke(150,0,.55,.3,"sawtooth",.7),Ke(226,.02,.5,.14,"triangle",.7)},Tp=()=>{Rn(0,.12,.7,900,300,2),Ke(120,0,.14,.4,"triangle",.5),Rn(.14,.08,.4,700,300,2)},Ap=()=>{for(let n=0;n<4;n++)Rn(.45+n*.32,.12,.35,650,350,2)},Rp=()=>{for(let n=0;n<6;n++)Rn(n*.07,.07,.35,n%2?2600:1700,n%2?1800:2600,5)},yc=()=>{Rn(0,.25,.4,400,1500,3),Ke(180,.02,.2,.35,"sine",2.6),Ke(520,.2,.12,.25,"triangle",1.5)},oa=()=>{Ke(440,0,.16,.22,"triangle",.8),Ke(330,.15,.3,.22,"triangle",.7)},S1=n=>{for(let e=0;e<n;e++)Ke(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},bf=n=>{for(let e=0;e<n;e++)Ke(1100-e*60,e*.11,.12,.2,"triangle");Ke(1320,n*.11+.05,.4,.25,"triangle"),Ke(1980,n*.11+.05,.35,.12)},M1=()=>{Rn(0,.28,.42,260,900,1.2),Ke(92,0,.18,.28,"sine",.6),Rn(.34,.34,.2,1300,500,1)},E1=n=>{Ke(n?150:210,0,.42,.05,"sawtooth",n?1.5:.66),Rn(0,.4,.05,500,700,4)},xc=()=>{Ke(190,0,.6,.12,"sawtooth",1.7),Rn(0,.5,.12,500,900,6)},za=()=>[1047,1319,1568,2093,2637,3136].forEach((n,e)=>Ke(n,.35+e*.07,.5,.13)),Ba=()=>{Ke(300,0,1.1,.25,"triangle",4),Ke(303,0,1.1,.15,"sine",4)},T1=n=>{Ke(n?74:86,0,.13,.42,"sine",.55),Rn(0,.06,.1,420,200,1)},A1=()=>{for(let n=0;n<11;n++)Ke(170+n*9,n*.085,.07,.1+n*.018,"triangle",.7)},wf=()=>{Rn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((n,e)=>Ke(n,.04+e*.055,.5,.15,"triangle"))},Fa;function Lu(n){if(!(!Lt||!Fa&&n<.02)){if(!Fa){let e=Lt.createOscillator(),t=Lt.createOscillator(),i=Lt.createGain(),s=Lt.createBiquadFilter(),r=Lt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,i.gain.value=9,t.connect(i),i.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(ir),e.start(),t.start(),Fa={o:e,g:r,v:0}}Math.abs(n-Fa.v)<.015&&(n>0||Fa.v===0)||(Fa.v=n,Fa.g.gain.setTargetAtTime(n*.075,Lt.currentTime,.08),Fa.o.frequency.setTargetAtTime(118+n*52,Lt.currentTime,.1))}}var R1=()=>{Ke(190,0,.5,.16,"sawtooth",1.9),Ke(196,.02,.5,.12,"triangle",1.9)},Vr=()=>[620,740,660,800,700,900].forEach((n,e)=>Ke(n,.18+e*.075,.09,.14,"triangle",1.25)),Ml=()=>{Ke(120,0,.4,.26,"sawtooth",1.8),Ke(300,.3,.22,.2,"triangle",.6),Ke(180,.46,.25,.22,"triangle",1.7)},C1=()=>Ke(900,0,.75,.2,"triangle",.3),I1=n=>{Ke(n%2?74:66,0,.09,.2,"square",.7),Rn(0,.05,.1,500,260,1.5)},Cp=()=>{Ke(440,0,.12,.2,"square"),Ke(554,0,.12,.14,"square"),Ke(440,.18,.28,.2,"square"),Ke(554,.18,.28,.14,"square")},vc=()=>Ke(330,0,.22,.24,"triangle",2.1),Du=()=>{Rn(0,.07,.6,1600,500,1),Ke(700,0,.09,.3,"triangle",.4)},Sf=()=>{Ke(380,0,.35,.2,"sine",1.9),Rn(0,.2,.12,900,2200,1)},Mf=()=>{Ap(),Ke(294,.5,.28,.22,"triangle",1.25),Ke(392,.85,.5,.24,"triangle",.85)},P1=()=>{Rn(0,.9,.35,1500,420,1.6),Ke(250,0,.6,.12,"sawtooth",.6)},UT=(n=1)=>{Ke(190*n,0,.17,.16,"triangle",2.3),Ke(300*n,.05,.12,.06,"sine",1.7)},FT=(n=1)=>{Ke(120,0,.16,.3*n,"sine",.55),Ke(260,.01,.22,.2*n,"triangle",1.9),Rn(0,.09,.22*n,1800,500,1.2)},L1=()=>{Rn(0,.42,.11,2100,1300,5),Ke(760,0,.36,.035,"sawtooth",.82)},Fs=()=>{Ke(210,0,.32,.3,"triangle",2.4),Ke(330,.16,.22,.2,"sine",1.7)};function OT(n){if(!Lt)return;let e=Lt.currentTime+.15,t=Lt.createOscillator(),i=Lt.createGain();t.type="sawtooth",i.gain.setValueAtTime(1e-4,Lt.currentTime);for(let s=0;s<12;s++){let r=e+s*.17,o=50+s*1.2;t.frequency.setValueAtTime(o,r),t.frequency.exponentialRampToValueAtTime(o*.85,r+.15),i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(.15*n,r+.008),i.gain.exponentialRampToValueAtTime(1e-4,r+.15)}t.connect(i),i.connect(ir),t.start(e),t.stop(e+2.1),yf(t)}var Ip=(n,e)=>{n?(Rn(0,2.5,.2*e,130,240,2.5),OT(e)):(Rn(0,1.7,.14*e,640,230,1.2),Ke(420,.1,1.2,.025*e,"sine",.6))},D1=n=>{Rn(0,.5+.1*n,.1+.07*n,380+90*n,800+260*n,2.2),Ke(130+26*n,0,.45+.1*n,.07+.035*n,"sawtooth",1.45)},N1=()=>{Rn(0,.1,.45,2600,3800,1.5),Rn(.1,1.5,.75,1500,210,.7),Ke(210,.1,.55,.3,"sawtooth",.4),Ke(105,.12,.7,.3,"triangle",.45)},Pp=n=>Rn(0,.45,.34*n,300,1500,1.1),Ef=()=>{Rn(0,.07,.7,1500,900,.9),Ke(520,.05,.12,.2,"triangle",1.6)},k1=()=>{Ke(150,0,.7,.13,"sawtooth",1.9),Ke(230,.55,.3,.16,"triangle",1.5)},Lp=()=>{Ke(880,0,.12,.2,"triangle",1.3),Ke(1320,.11,.4,.22,"triangle")};function sr(n=1,e=1,t=0){if(!Lt)return;let i=Lt.currentTime+t,s=.5+.35/n*.5,r=Lt.createOscillator(),o=Lt.createBiquadFilter(),c=Lt.createGain(),l=Lt.createOscillator(),h=Lt.createGain(),g=Lt.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*n,i),r.frequency.linearRampToValueAtTime(385*n,i+.09),r.frequency.linearRampToValueAtTime(290*n,i+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(n),l.frequency.value=8.5*Math.sqrt(n),h.gain.value=.42,g.gain.value=.58,l.connect(h),h.connect(g.gain),c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(.42*e,i+.05),c.gain.setValueAtTime(.42*e,i+s*.6),c.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o),o.connect(g),g.connect(c),c.connect(ir),r.start(i),l.start(i),r.stop(i+s+.03),l.stop(i+s+.03)}var U1=()=>{Ke(1500,0,.16,.2,"sine",1.5),Ke(2250,.17,.12,.16,"sine",.72),Ke(1500,.32,.34,.22,"sine",1.75)},F1=(n=0)=>{Rn(0,.05,.5,2600,1300,3),Ke(300+n*34,0,.09,.26,"triangle",.8),Ke(620+n*60,.05,.08,.12,"square",.9)},Dp=n=>{(n?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,i)=>{Ke(t,i*.13,.15,.16,"square",n?1.25:.8),Ke(t/2,i*.13,.16,.24,"triangle",n?1.3:.75),Rn(i*.13,.08,.35,n?500+i*260:1800-i*220,n?1400+i*300:700,2)})},O1=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([n,e],t)=>Ke(n,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),z1=()=>{Ke(92,0,.32,.6,"sine",.45),Rn(0,.16,.4,420,120,1)},B1=n=>Rn(0,.34,.13,n?900:1050,n?1700:1500,1.2),Tf=()=>{for(let n of[0,.24])Ke(392,n,.17,.14,"square"),Ke(494,n,.17,.12,"square")},H1=()=>{for(let n=0;n<9;n++)Rn(n*.1,.05,.2,3200,5200,4),Rn(n*.1+.05,.04,.16,5200,3e3,4)},Np=(n,e)=>{Rn(0,e,.34*n,260,900,1.4),Rn(e*.3,e,.26*n,700,240,1.2)},bl;function Nu(n){if(!(!Lt||!bl&&n<.01)){if(!bl){let e=xf(),t=Lt.createBiquadFilter(),i=Lt.createGain(),s=Lt.createOscillator(),r=Lt.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),i.gain.value=0,e.connect(t),t.connect(i),i.connect(ir),e.start(),s.start(),bl={g:i,v:0}}Math.abs(n-bl.v)<.03&&(n>0||bl.v===0)||(bl.v=n,bl.g.gain.setTargetAtTime(n*.1,Lt.currentTime,.4))}}function gc(n=1,e=1){if(!Lt)return;let t=Lt.currentTime,i=1.25,s=Lt.createOscillator(),r=Lt.createBiquadFilter(),o=Lt.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*n,t),s.frequency.linearRampToValueAtTime(172*n,t+.35),s.frequency.linearRampToValueAtTime(140*n,t+i),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+i*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(r),r.connect(o),o.connect(ir),s.start(t),s.stop(t+i+.05)}var zT=(n=0)=>{let e=[620,760,560,880][n%4];Ke(e,0,.11,.17,"triangle",1.7),Ke(e*1.55,.09,.16,.15,"triangle",n%4===2?1.35:.72),Ke(e*.5,0,.13,.08,"sawtooth",1.5)},BT=()=>{Ke(300,0,.09,.2,"sine",1.9),Ke(190,.08,.1,.2,"sine",.6)},HT=()=>{Rn(0,.05,.6,2600,1500,3),Rn(.07,.05,.5,3e3,1700,3),Rn(.13,.16,.6,2200,700,1.4)},VT=()=>{Rn(0,.16,.1,500,180,1)},WT=()=>{Ke(210,0,.09,.2,"sine",.6)},kp=(n=1)=>{for(let[e,t]of[[0,130],[.17,112],[.4,148]])Ke(t*n,e,.12,.2,"sawtooth",.72),Rn(e,.1,.12,620,300,1.6)},V1=n=>{Ke(n?250:285,0,.045,.05,"sine",.6)},W1=n=>{Ke(n?330:392,0,.05,.16,"triangle",.6),Rn(0,.035,.12,900,500,2)},L2={siren:[690,760,.3,"sine"],yelp:[830,260,.92,"square"],whoop:[800,640,2.3,"sawtooth"]},ro;function D2(n){let[e,t,i,s]=L2[n],r=Lt.createOscillator(),o=Lt.createOscillator(),c=Lt.createBiquadFilter(),l=Lt.createGain(),h=Lt.createOscillator(),g=Lt.createGain(),y=Lt.createGain();r.type="triangle",o.type="sawtooth",r.frequency.value=o.frequency.value=e,y.gain.value=.16,c.type="lowpass",c.frequency.value=1500,l.gain.value=0,h.type=s,h.frequency.value=i,g.gain.value=t,h.connect(g),g.connect(r.detune),g.connect(o.detune),r.connect(c),o.connect(y),y.connect(c),c.connect(l),l.connect(ir);for(let p of[r,o,h])p.start();return{kind:n,g:l,v:0,end(p){for(let x of[r,o,h])x.stop(p);yf(r)}}}function Up(n,e){if(!Lt||!ro&&e<.01)return;let t=Lt.currentTime;ro&&(e<.01||ro.kind!==n)&&(ro.g.gain.setTargetAtTime(0,t,.12),ro.end(t+.8),ro=null,e<.01)||(ro||(ro=D2(n)),Math.abs(e-ro.v)>.02&&(ro.v=e,ro.g.gain.setTargetAtTime(.075*e,t,.1)))}var v1=(n,e)=>{if(!Lt)return;let t=Lt.currentTime,i=D2(n);i.g.gain.setTargetAtTime(.1,t,.05),i.g.gain.setTargetAtTime(0,t+e,.14),i.end(t+e+.9)},I2={toot(){for(let n of[0,.22])Ke(349,n,.16,.15,"square"),Ke(440,n,.16,.11,"square")},beep(){for(let n of[0,.13,.26])Ke(587,n,.08,.13,"square"),Ke(740,n,.08,.1,"square")},posh(){[784,988,1175,1568].forEach((n,e)=>{Ke(n,e*.15,.9,.16,"triangle"),Ke(n*2.76,e*.15,.5,.03),Ke(n/2,e*.15,.5,.08)})},bus(){Rn(0,.55,.34,5200,2400,.8);for(let n of[233,294])Ke(n,.34,.42,.14,"square")},meep(){for(let n of[0,.15])Ke(880,n,.09,.12,"square"),Ke(1109,n,.09,.06,"square")},putt(){for(let n=0;n<7;n++)Ke(88,n*.1,.08,.34,"sawtooth",.6),Rn(n*.1,.05,.22,700,200,1);Ke(262,.72,.3,.14,"square"),Ke(330,.72,.3,.1,"square")},airhorn(){for(let n of[139,175,208])Ke(n,0,.32,.15,"sawtooth"),Ke(n,.36,.7,.15,"sawtooth")},backing(){for(let n of[0,.42,.84])Ke(1245,n,.22,.09,"square");Rn(0,1.1,.1,240,520,2)},whoosh(){Rn(0,1.1,.42,300,2100,.9),Ke(120,0,.9,.12,"sawtooth",2.1)},zap(){Ke(220,0,.55,.13,"sawtooth",5.2),Ke(1760,.16,.5,.1,"triangle",.28),[1319,1568,2093,2637].forEach((n,e)=>Ke(n,.5+e*.07,.16,.09,"triangle"))},ahoy(){[233,294].forEach(n=>{Ke(n,0,.75,.13,"sawtooth"),Ke(n/2,0,.75,.1,"triangle")}),Rn(.1,.9,.14,500,1800,.8)},chime(){[659,523].forEach((n,e)=>{Ke(n,e*.42,1.1,.2,"triangle"),Ke(n*2,e*.42,.7,.06),Ke(n*3.01,e*.42,.35,.025)}),Rn(.75,1.3,.12,260,1100,.8)},moo(){gc(.95,1.1)},ding(){for(let n of[0,.16,.32,.48])Ke(2093,n,.24,.1,"triangle"),Ke(2637,n,.2,.05,"triangle");for(let n of[.8,1])Ke(392,n,.14,.12,"square"),Ke(494,n,.14,.08,"square")},siren(){v1("siren",3.2)},yelp(){v1("yelp",2.2)},whoop(){v1("whoop",1.8)},winch(){for(let n=0;n<8;n++)Ke(150+n*9,n*.075,.06,.13,"square",1.1),Rn(n*.075,.035,.16,2200,1200,3);Ke(120,0,.62,.1,"sawtooth",1.5),Rn(.66,.06,.5,2600,1400,3),Ke(1180,.66,.42,.1,"triangle",.98),Ke(1770,.66,.26,.05,"triangle",.98)},vroom(){let n=0;for(let[e,t]of[[130,.42],[165,.42],[196,.75]])Ke(e,n,t,.13,"sawtooth",1.9),Ke(e*2,n,t,.05,"square",1.9),Rn(n,t,.08,700,2200,1),n+=t},rev(){for(let[n,e]of[[0,.32],[.36,.32],[.72,.62]])Ke(84,n,e,.24,"sawtooth",1.7),Ke(168,n,e,.07,"square",1.7)},roar(){for(let n=0;n<12;n++)Ke(58+22*Math.sin(n*.5),n*.085,.1,.28,"sawtooth",n%2?.8:1.2);Rn(0,1,.24,240,800,.8),Ke(110,.95,.5,.16,"sawtooth",.6)},boing(){Ke(220,0,.3,.24,"triangle",2.4),Ke(520,.22,.34,.14,"triangle",.45);for(let n=0;n<5;n++)Rn(.55+n*.07,.04,.16,5200,3600,3);[523,659,784].forEach((n,e)=>Ke(n,.6+e*.12,.16,.09,"square"))},snort(){Rn(0,.24,.34,520,260,1.4),Rn(.32,.3,.38,560,240,1.4),gc(.7,1)},neigh(){for(let n=0;n<9;n++)Ke(980-n*62+n%2*90,n*.075,.1,.11,"sawtooth",.86);Rn(.62,.35,.2,900,420,1.2),[1568,1976,2349,3136].forEach((n,e)=>Ke(n,.25+e*.09,.3,.06,"triangle"))},grumble(){for(let n=0;n<13;n++)Ke(96+26*Math.sin(n*.55),n*.075,.085,.24,"sawtooth",n%2?.8:1.15);Ke(210,.2,.7,.1,"triangle",.55)},rumble(){_f()}},Fp=n=>n in L2,q1=()=>{Ke(620,0,.3,.16,"triangle",.97),Ke(1130,0,.2,.09,"triangle",.97),Ke(150,0,.12,.3,"sine",.6)},Op=n=>(I2[n]||I2.toot)(),G1=()=>{for(let n=0;n<9;n++)Rn(n*.055,.05,.2,1500+n*130,700,2.2),Ke(150+n*14,n*.055,.04,.09,"square");Ke(420,.52,.12,.14,"triangle",1.5)};var{min:N2,max:Er,abs:Wr,sin:Si,cos:X1,exp:$1,floor:k2,atan2:qT,PI:Os}=Math,lo=(n,e,t)=>n<e?e:n>t?t:n,ku=(n,e,t)=>n+(e-n)*t,Y1=(n,e)=>1-$1(-n*e),aa=n=>(n=lo(n,0,1),n*n*(3-2*n)),_c=(n=0,e=0,t=0)=>new de(n,e,t);function U2({scene:n,M:e,blob:t,G:i,act:s,X:r,Z:o,seen:c,camera:l,next:h,onward:g,met:y}){let p=new It;n.add(p);let x=Et({lump:.55,freq:.45,round:!0}),v=Et({lump:.4,freq:.6,round:!0}),T=(Ne,Ae,ke)=>{let nt=new wt(Ne,Ae);return nt.frustumCulled=!1,ke.add(nt),nt},f=new Yi(1,1);f.rotateX(-Os/2);let m=Ne=>{let Ae=T(f,xi(t,Ne),p);return Ae.renderOrder=-3,Ae.position.y=.07,Ae},_=1.3,E=4.5,S=new It;S.rotation.order="YXZ",S.scale.setScalar(_),p.add(S),T(Bt(e.beeBody),x,S).name="bee";let A=Bt(e.beeWing),M=[0,1].map(Ne=>{let Ae=T(A,v,S);return Ae.position.set(Ne?-.42:.42,.74,0),Ae}),d=m(.95),b=_c(),L=_c(),R=_c(),I=_c(),D=_c(),P=null;function C(Ne){let Ae=r(i.run)+i.o,ke=o(i.run)+.3,nt=b.x-Ae,te=b.z-ke,Ut=Math.hypot(nt,te)||1,Yt=3.9,en=i.y+8.4;Ut>Yt||b.y>en||b.y<i.y-1||(b.x=Ae+nt/Ut*Yt,b.z=ke+te/Ut*Yt,P.how||(y.add(Ne),Object.assign(P,{how:"bonk",t:0,lock:nt<0?-1:1,high:lo(b.y,3.5,6.5)}),Fs(),Vr(.2),s.count("beebonk")))}function F(Ne,Ae){let ke=i.mode==="title",nt=ke?tc[0]:h(tc,30);if(S.visible=d.visible=!!nt&&(ke||Wr(nt.at-i.run)<c()),!S.visible)return P=null,0;(!P||P.b!==nt)&&(P={b:nt,lock:null,how:null,t:0,said:!1},b.set(r(nt.at)+nt.side*7,5,o(nt.at+1))),R.copy(b);let te=nt.side,Ut=nt.at-i.run,Yt=(Ut-E)/Er(i.speed,4),en=3.5,Ze=Os,qe=0,Me=0;if(ke)I.set(.64+.03*Si(Ae*.7),.36+.05*Si(Ae*1.9),.5).unproject(l).sub(l.position).normalize().multiplyScalar(17).add(l.position),I.distanceTo(b)>8&&b.copy(I),en=7,Ze=qT(b.x-l.position.x,b.z-l.position.z)+.35*Si(Ae*.8),qe=.14*Si(Ae*2.6);else if(P.how){let ae=P.t+=Ne;if(P.how==="bonk"&&ae<1.7){let le=aa(ae/.5);I.set(r(i.run+5*le)+i.o+P.lock*(4.2+2.6*le),P.high+1.6*Si(N2(1,ae/.7)*Os)-1*le,o(i.run+3+6*le)),en=12,Ze=Os+ae*11*(1-.5*le),qe=.9*Si(ae*15)*(1-ae/1.7),Me=.4*Si(ae*12)}else if(P.how==="fed"&&ae<2.6){let le=ae-P.wait,Z=Er(i.run+9,nt.at-14);I.set(r(Z)+te*3.2+(le>0?1.7*Si(le*5.2):0),4.4+(le>0?1.4*(1-X1(le*5.2)):0),o(Z)),en=le>0?9:6,qe=le>0?.4*Si(le*11):0}else if(P.how==="hit"&&ae<1.9){let le=aa(ae/.7),Z=i.run+E+.2+8.3*le;I.set(r(Z)+ku(P.lock,i.o*.4+3.4*Si(ae*4.4),le),2+2.8*aa(ae/.45)+.6*le*Si(ae*8),o(Z+1.5*le*X1(ae*4.4))),en=60,qe=.55*Si(ae*4.4+1.5)}else if(P.how==="miss"&&ae<.8){let le=P.lock-i.o;I.set(r(nt.at)+P.lock+(le<0?-1:1)*Er(0,2.75-Wr(le)),1.15,o(nt.at)),en=14,Ze=Os+ae*9,qe=.4*Si(ae*20)}else I.set(r(Er(nt.at,i.run+16))+te*26,15,o(Er(nt.at,i.run+16))),en=1.7,Ze=te>0?-Os/2:Os/2}else if(i.tall||!g()||y.has(nt)){P.lock=null,P.said=!1;let ae=aa((26-Ut)/14);I.set(r(nt.at)+te*ku(6.6,4.6,ae)+.6*Si(Ae*3),5+.5*ae+.4*Si(Ae*2.3),o(nt.at+1)),qe=.3*ae*Si(Ae*7)}else if(Yt>2.5)I.set(r(nt.at)+te*(6.4+.9*Si(Ae*.9)),5+.45*Si(Ae*2),o(nt.at+1));else if(Yt>.95){P.said||(P.said=!0,R1());let ae=aa((2.5-Yt)/.9);I.set(r(nt.at)+ku(te*6.4,i.o*.7+te*1.6,ae),5.2+1.7*ae+.25*Si(Ae*9),o(nt.at+1)),en=5,qe=.28*ae*Si(Ae*13),Me=-.25*ae}else{P.lock===null&&(P.lock=lo(i.o+i.vo*.12,-6.5,6.5),D.copy(b),D.z-=o(nt.at));let ae=lo((.95-Yt)/.95,0,1),le=ae*ae*(2.2-1.2*ae);if(I.set(ku(D.x,r(nt.at)+P.lock,aa(ae*1.15)),ku(D.y,2,le),o(nt.at)+ku(D.z,0,ae)),en=60,Me=-.75*Si(N2(1,ae*1.2)*Os),Ut<E+.1){let Z=Wr(i.o-P.lock)<2.3?"hit":"miss";y.add(nt),P.how=Z,P.t=0,Z==="hit"?(s.spill(),s.hop(3),i.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(I.set(r(nt.at)+P.lock,.3,o(nt.at)),7),Ps(),s.count("beemiss")),I.copy(b)}}b.lerp(I,Y1(en,Ne)),i.tall&&!ke&&C(nt);let Fe=lo((b.x-R.x)/Er(Ne,.001)*.05,-.6,.6);S.position.copy(b);let k=(Ze-S.rotation.y)%(2*Os);k>Os&&(k-=2*Os),k<-Os&&(k+=2*Os);let a=Y1(8,Ne);S.rotation.y+=k*a,S.rotation.z+=(qe+Fe-S.rotation.z)*a,S.rotation.x+=(Me-S.rotation.x)*a;let ue=.3+.62*Si(Ae*47);M[0].rotation.z=ue,M[1].rotation.z=Os-ue;let B=b.y/Yn[1],ee=lo(4.4-b.y*.3,1.6,3.8);return d.position.x=b.x-Yn[0]*B*.5,d.position.z=b.z-Yn[2]*B*.5,d.scale.set(ee,1,ee),ke?0:lo(1.15-Wr(Ut)/34,0,1)*(P.lock!==null&&!P.how?1.4:1)}let Y=8,H=1.16,q=1.12,z=new It;p.add(z);let O=["#f58cc2","#a67be2","#5ea9ee"].map(Ne=>Bt(zr(e.grubSeg,"grub",Ne))),$=Object.assign(T(Bt(zr(e.grubHead,"grub","#f58cc2")),v,z),{name:"grubHead"}),V=(Ne,Ae,ke)=>{let nt=new xs(Ne,Ae,ke);return nt.frustumCulled=!1,z.add(nt),nt};$.rotation.order="YXZ";let Q=O.map(Ne=>Object.assign(V(Ne,v,3),{name:"grubSeg"})),X=V(f,xi(t,.8),Y+1),he=Array.from({length:Y+1},(Ne,Ae)=>({row:Ae?Q[Ae%3]:null,at:k2((Ae-1)/3),sq:0,v:0,x:0,y:0})),fe=new $n,u=new oi,j=_c(),Be=_c(0,1,0);X.renderOrder=-3,Q.forEach((Ne,Ae)=>{Ne.count=he.filter(ke=>ke.row===Ne).length});let He=null,We=.7,tt=Ne=>{Ne.v+=11,He&&!He.t&&(He.t=.001)};function rt(Ne,Ae){let ke=i.mode==="title",nt=ke?null:h(Ca,24);if(z.visible=!!nt&&Wr(nt.at-i.run)<c(),!z.visible){He=null;return}if(!He||He.g!==nt){He={g:nt,o:-8.5,over:null,t:0,shy:0,f:i.f};for(let ee of he)ee.sq=ee.v=0}let te=nt.dir,Ut=(i.run-nt.at)*i.f,Yt=-Ut/Er(i.speed,4);He.f!==i.f&&!(i.turn>0)&&(He.f=i.f,Wr(Ut)>5&&(He.over=null,He.t=0));let en=Ca.indexOf(nt),Ze=0;i.f<0?Ze=Ut>8||He.o>We+.4?1.6:0:Ut<-9?Ze=lo((We-He.o)/Er(Yt-.7,.15),0,2.4):Ut>8&&(Ze=1.6),He.o+=Ze*Ne,He.over===null&&Ut>-4.6&&(He.over=!i.tall&&!i.sky&&te*i.o<He.o+2&&te*i.o>He.o-11,He.over||s.count("dodge")),He.over&&He.t===0?Ut<-2.2?(i.y=Er(i.y,.75*aa((Ut+4.6)/2.4)),i.vy=0,i.nose=.42):(He.t=.001,i.y=Er(i.y,.75),i.vy=6.6,i.nose=0,s.party(1.1),Fs(),Vr(),s.count("bounce")):He.t>0&&(He.t+=Ne);let qe=He.over===!1&&Ut>-8&&Ut<5?Er(0,He.o+2.1-te*i.o):0;He.shy+=(qe-He.shy)*Y1(14,Ne);let Me=Ae*5.2,Fe=lo(Ze,0,1),k=He.t>0?$1(-He.t*1.6):0,a=o(nt.at),ue=r(nt.at);he.forEach((ee,ae)=>{let le=He.o-He.shy*$1(-ae*.5)-(ae?1.36+(ae-1)*H:0)-.1*Si(Me-ae*.8)*Fe,Z=ue+te*le,re=i.tall&&Wr(Ut)<3.6&&Wr(te*le-i.o)<2.8?.36*aa((3.6-Wr(Ut))/1.2):He.over&&Ut>-3.4&&Ut<2.8&&Wr(te*le-i.o)<1.7?.42*aa((Ut+3.4)/1.6):0;ee.v+=((re-ee.sq)*260-ee.v*11)*Ne,ee.sq+=ee.v*Ne;let Ce=lo(ee.sq,-.25,.5),Pe=a+.45*Si(ae*.75+.6)*(ae?1:0),N=.16*Er(0,Si(Me-ae*.8))*Fe+k*.3*Wr(Si(He.t*13-ae*.7));ee.x=Z,ee.y=N,ee.z=Pe,j.set(q*(1+Ce*.55),q*(1-Ce),q*(1+Ce*.55)),ee.row?ee.row.setMatrixAt(ee.at,fe.compose(L.set(Z,N,Pe),u.setFromAxisAngle(Be,-te*Os/2),j)):($.position.set(Z,N,Pe),$.scale.copy(j)),X.setMatrixAt(ae,fe.compose(L.set(Z-.35,.07,Pe-.2),u.identity(),j.set(ae?2.5:2.9,1,ae?2.4:2.8)))});for(let ee of[...Q,X])ee.instanceMatrix.needsUpdate=!0;let B=aa((Ut+24)/12)*(Ut<6?1:0);$.rotation.y=-te*Os/2*(1-B)+-te*Os*.92*B,$.rotation.x=.1*Si(Ae*2.3)*Fe,$.rotation.z=k*.25*Si(He.t*12),!(!i.tall||Ut<-3||Ut>3||He.t)&&(He.t=.001,Vr())}let pt=58,mt=["#f58cc2","#5ea9ee","#ffb04a"].map(Ne=>Bt(zr(e.flutter,"flutter",Ne))),Ge=Bt(e.flutterBody),be=[0,1,2].map(Ne=>{let Ae=new It,ke=[0,1].map(()=>T(mt[Ne%3],v,Ae));return T(Ge,v,Ae),Ae.rotation.order="YXZ",p.add(Ae),ke[0].position.x=.05,ke[1].position.x=-.05,{g:Ae,w:ke,shade:m(.6)}}),Ee=(Ne,Ae)=>{let ke=Si(Ne*91.7+Ae*47.3)*9301.7;return ke-k2(ke)};function at(Ne,Ae){let ke=i.mode==="title"||i.back?130:8,nt=Math.ceil((i.s-ke)/pt),te=xt.uWet.value>0;be.forEach((Ut,Yt)=>{let en=nt+((Yt-nt)%3+3)%3,Ze=(en%11+11)%11,qe=en*pt;if(Ut.g.visible=Ut.shade.visible=!te&&Wr(qe-i.s)<c(),!Ut.g.visible)return;let Me=Ae*.7+Ze*2,Fe=en%2?1:-1,k=_n(qe)+Fe*(8.6+1.2*Ee(Ze,1))+1.7*Si(Me),a=3.4+1.6*Ee(Ze,2)+.7*Si(Me*2.1)+.12*Si(Ae*15+Yt),ue=-qe+1.7*X1(Me*.8),B=.95*Wr(Si(Ae*8.5+Yt*1.3))+.12;Ut.g.position.set(k,a,ue),Ut.g.rotation.set(.5,Me*.6+Ze,.2*Si(Me)),Ut.g.scale.setScalar(1.15),Ut.w[0].rotation.z=B,Ut.w[1].rotation.z=Os-B,Ut.shade.position.set(k-Yn[0]*a*.6,.07,ue-Yn[2]*a*.6),Ut.shade.scale.set(1.5,1,1.5)})}return{root:p,step(Ne,Ae){let ke=F(Ne,Ae);rt(Ne,Ae),at(Ne,Ae),Lu(ke)},fresh(){P=He=null,Lu(0)},solids(Ne){S.visible&&P&&i.mode!=="title"&&Ne(b.x,b.z,1.6,b.y-1.1,b.y+1.1,()=>{b.y=Er(1.2,b.y-.7)},null),z.visible&&he.forEach((Ae,ke)=>Ne(Ae.x,Ae.z,ke?.9:1.02,Ae.y,Ae.y+(ke?1.66:2.32)*(1-lo(Ae.sq,-.2,.4)),tt,Ae))},hungry(Ne){let Ae=P&&!P.how&&!y.has(P.b)&&S.visible?P.b:null,ke=Ae?(Ae.at-i.run-E)/Er(i.speed,4):9;return ke<Ne&&ke>.12?Ae:null},feed(Ne){P.how="fed",P.t=0,P.wait=Ne},mouth(Ne){return Ne.set(b.x,b.y-.5,b.z)},shift(Ne){b.z+=Ne},drift(Ne){return Ca.forEach((Ae,ke)=>{let nt=Ae.at-i.run;nt<34&&nt>-5&&(Ne=i.plan.grub===ke?lo(Ne,-1,0)*Ae.dir:Ae.dir*5.6)}),tc.forEach(Ae=>{let ke=Ae.at-i.run;ke<24&&ke>-3&&(Ne=0)}),Ne},showAll(Ne){for(let Ae of p.children)Ae.visible=Ne},test:{get fly(){return P},get walk(){return He},bee:S,parts:he,p:b}}}var{min:bc,max:yr,abs:rr,sin:Ti,cos:la,exp:Z1,floor:J1,atan2:F2,PI:El,random:_s,hypot:O2}=Math,wc=dn*2+Or,ua=(n,e,t)=>n<e?e:n>t?t:n,ca=(n,e,t)=>n+(e-n)*t,To=(n,e)=>1-Z1(-n*e),Ao=n=>(n=ua(n,0,1),n*n*(3-2*n)),Tl=(n=0,e=0,t=0)=>new de(n,e,t),K1=2.1;function z2({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:c,Z:l,seen:h,camera:g,next:y,onward:p,met:x}){let v=new It;n.add(v);let T=Et({lump:.42,freq:.55,round:!0}),f=Et({lump:.5,freq:.13,round:!0}),m=(xe,Ve,Te)=>{let Re=new wt(typeof xe=="string"?Bt(e[xe]):xe,Ve);return typeof xe=="string"&&(Re.name=xe),Re.frustumCulled=!1,Te.add(Re),Re},_=new Yi(1,1);_.rotateX(-El/2);let E=(xe,Ve,Te,Re=v)=>{let gt=new xs(xe,Ve,Te);return gt.frustumCulled=!1,Re.add(gt),gt},S=xe=>{let Ve=Jl[xe],Te=12,Re=new Yi(Ve*2,Ve*2,Te,Te),gt=Object.keys(Jl).indexOf(xe),Mt=Re.attributes.uv;Re.rotateX(-El/2);for(let Ye=0;Ye<Mt.count;Ye++)Mt.setXY(Ye,(gt%4+Mt.getX(Ye))/4,(3-J1(gt/4)+Mt.getY(Ye))/4);let Ft=m(Re,xi(i,.6),v);return Ft.position.y=.06,Ft.renderOrder=-4,Ft},A=new $n,M=new oi,d=new Ts,b=Tl(),L=Tl(),R=Tl(),I=()=>r.mode==="collect",D=(xe,Ve)=>{let Te=Ti(xe*91.7+Ve*47.3)*9301.7;return Te-J1(Te)},P=(xe,Ve,Te,Re,gt,Mt,Ft=0,Ye=0,tn=0)=>xe.setMatrixAt(Ve,A.compose(L.set(Te,Re,gt),M.setFromEuler(d.set(Ft,Ye,tn)),b.set(Mt,Mt,Mt))),C=44,F=["#46a04a","#7dc84c"].map(xe=>E(Bt(zr(e.jungleLeafFar,"jungle",xe)),T,C/2)),Y=Array.from({length:C},()=>({t:9,life:1}));function H(xe,Ve,Te,Re,gt,Mt,Ft=0){for(let Ye of Y){if(!xe)break;if(Ye.t<Ye.life)continue;xe--;let tn=_s()*6.283;Object.assign(Ye,{t:0,life:1.1+_s()*.8,x:Ve+(_s()-.5)*gt,y:Te+(_s()-.5)*gt*.6,z:Re+(_s()-.5)*2,vx:la(tn)*Mt,vy:Mt*(.3+_s()*.7),vz:Ti(tn)*Mt+Ft,r:_s()*6,w:(_s()-.5)*12,k:.32+_s()*.3,fall:Ft?1.5:7})}}function q(xe){let Ve=[0,0];Y.forEach((Te,Re)=>{if(Te.t+=xe,Te.t>=Te.life)return;Te.vy-=Te.fall*xe,Te.vx*=Z1(-.8*xe),Te.x+=Te.vx*xe,Te.y=yr(.1,Te.y+Te.vy*xe),Te.z+=Te.vz*xe,Te.r+=Te.w*xe;let gt=Re%2;P(F[gt],Ve[gt]++,Te.x,Te.y,Te.z,Te.k*bc(1,Te.t*8,(Te.life-Te.t)*4),Te.r,Te.r*.7,Te.r*.4)}),F.forEach((Te,Re)=>{Te.count=Ve[Re],Te.visible=Ve[Re]>0,Te.instanceMatrix.needsUpdate=!0})}let z={p:0,swell:0,wind:0},O=null;function $(xe){let Ve=z.p%1;z.p+=xe/6.8;let Te=z.p%1,Re=Te<.42?Ao(Te/.42):1-Ao((Te-.5)/.42),gt=wc-r.run,Mt=r.mode==="title"?.35:Ao((170-gt)/95),Ft=r.mode==="title"?.35:.35+.65*Ao((190-gt)/150);!(O&&O.big>0)&&Me.wake<.2&&(Te<Ve&&Ip(!0,Ft),Ve<.5&&Te>=.5&&Ip(!1,Ft));let Ye=O?O.big:0;z.swell+=(Ye-z.swell)*To(Ye>z.swell?3:9,xe),z.wind+=((O?O.wind:0)-z.wind)*To(O&&O.wind>0?14:3,xe),xt.uHeave.value.set((.75+1.75*Re)*(1-.8*Mt)+1.5*z.swell,0,.0028,z.wind*(1+.13*Ti(xt.uTime.value*11)))}let V=1.12,Q=-1.7,X=(xe,Ve)=>{let Te=new It,Re=new It;v.add(Te),Te.scale.setScalar(xe),Te.add(Re);let gt=(zn,vn)=>m(Bt(Ve?Ve(e[zn]):e[zn]),T,vn),Mt=[gt("walker",Re)],Ft=[gt("walkerFar",Re)],Ye=new It;Ye.position.set(0,2.9,.93),Re.add(Ye);let tn=m("walkerEyes",T,Ye),Kt=m("walkerLids",T,Ye),bn=m("walkerLidsFar",T,Ye),Tt=[-.5,.5].map(zn=>{let vn=m("walkerLeg",T,Te);return vn.position.x=zn,vn}),$t=[-1,1].map(zn=>{let vn=new It;return Re.add(vn),Mt.push(gt("walkerArm",vn)),Ft.push(gt("walkerArmFar",vn)),vn.position.set(zn*.82,2.95,.15),vn.rotation.y=zn<0?El:0,vn});return{g:Te,body:Re,eyes:tn,lids:Kt,lids2:bn,legs:Tt,arms:$t,whole:Mt,rough:Ft,size:xe,shade:S("walker"),up:0,vu:0,eye:0,raise:[0,0]}},he=xe=>{let Ve=xe.col.slice();for(let Te=0;Te<Ve.length;Te+=4){let[Re,gt,Mt]=[Ve[Te],Ve[Te+1],Ve[Te+2]];if(gt>Re*1.15&&gt>110){let Ft=ua((Re-40)/75,0,1);Ve[Te]=ca(214,255,Ft),Ve[Te+1]=ca(96,146,Ft),Ve[Te+2]=ca(190,214,Ft)}}return{...xe,col:Ve}},fe=X(V,null),u=X(.52,he),j=null,Be=new It,He=Et({lump:.5,freq:.62,glow:.1});v.add(Be),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([xe,Ve,Te],Re)=>{let gt=m(s.coin,He,Be);gt.position.set(xe,Ve,Te),gt.rotation.z=[0,.35,-.35][Re]});let We=0;function tt(xe,Ve,Te,Re,gt,Mt,Ft,Ye,tn,Kt,bn){xe.vu+=(((Ye?1:0)-xe.up)*150-xe.vu*11)*tn,xe.up+=xe.vu*tn,xe.eye+=((Ye?1:0)-xe.eye)*To(11,tn);let Tt=ua(xe.vu*.035,-.12,.12),$t=Ti(Kt*.9+xe.size*9)>.988;xe.g.position.set(Ve,Re,Te),xe.g.rotation.y=gt,xe.body.position.y=xe.up+.1*rr(Ti(Ft))*Mt,xe.body.rotation.z=.09*Ti(Ft)*Mt+.02*Ti(Kt*1.1),xe.body.scale.set(1-Tt*.5,1+Tt,1-Tt*.5),xe.eyes.visible=xe.eye>.15&&!$t,xe.eyes.scale.set(1,yr(.12,xe.eye),1),xe.lids2.visible=!xe.eyes.visible&&xe.far,xe.lids.visible=!xe.eyes.visible&&!xe.far;for(let zn of xe.whole)zn.visible=!xe.far;for(let zn of xe.rough)zn.visible=xe.far;xe.legs.forEach((zn,vn)=>{let Nn=Ft+vn*El;zn.position.y=xe.up+yr(0,la(Nn))*.22*Mt,zn.rotation.x=Ti(Nn)*.55*Mt,zn.visible=xe.up>.05}),xe.arms.forEach((zn,vn)=>{let Nn=bn&&bn[0]===(vn?1:-1)?bn[1]:0;xe.raise[vn]+=(Nn-xe.raise[vn])*To(12,tn),zn.rotation.z=-1.25+.25*Ti(Ft+vn*El)*Mt+xe.raise[vn]}),xe.shade.position.set(Ve,.06,Te),xe.shade.scale.setScalar(xe.size*(1-bc(.5,Re*.08)))}function rt(xe,Ve){let Te=r.mode==="title"?null:y(ic,26),Re=!!Te&&rr(Te.at-r.run)<h();for(let ve of[fe,u])ve.g.visible=ve.shade.visible=Re;if(!Re){j=null,We=0,Be.visible=!1;return}if(!j||j.g!==Te){j={g:Te,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let ve of[fe,u])ve.up=ve.vu=ve.eye=0}let gt=Te.dir,Mt=(r.run-Te.at)*r.f,Ft=-Mt/yr(r.speed,4),Ye=Mt>-54||j.said;Ye&&!j.said&&(j.said=!0,k1()),j.f!==r.f&&!(r.turn>0)&&(j.f=r.f,rr(Mt)>7&&(j.how=null,j.five=!1));let tn=0;j.how==="bump"?tn=ua((j.aside-j.o)*9,-15,15):fe.up>.8&&(tn=r.f<0||Mt>6?j.o<12.5?2.4:0:Mt<-6.5?ua((Q-j.o)/yr(Ft-.6,.15),0,3.6):0),j.o+=tn*xe,j.stride+=(2+bc(9,rr(tn))*2.2)*xe*(rr(tn)>.05?1:0);let Kt=gt*r.o,bn=Kt>j.o+2.3||Kt<j.o-5.6,Tt=p()&&!r.tall&&(!x.has(Te)||j.five);j.calm=yr(0,(j.calm||0)-xe),!j.how&&Mt>-5&&(j.how="pass",bn&&Tt&&!j.five&&o.count("dodge")),!I()&&j.how==="pass"&&bn&&Tt&&!j.five&&Mt<-1&&(j.five=!0,x.add(Te)),Ye&&!r.sky&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([ve,Se,Ie])=>{let Rt=Kt-(j.o+ve),zt=-3.6-Se*r.f-(r.tall?.6:0),Dt=Rt<0?-1:1;if(!(rr(Rt)>=Ie||j.y>2||Mt<zt||Mt>2.4)){if(Mt>-1.6){r.o+=gt*Dt*(Ie-rr(Rt))*To(16,xe),r.vo*gt*Dt<0&&(r.vo=0);return}j.calm>0||(j.calm=.7,j.how="bump",j.five=!1,j.aside=r.f<0?yr(j.o,Kt+8):bc(j.o-2,Kt-4.6),j.vy=7.5,fe.vu-=7,u.vu-=7,o.bump(),H(16,c(Te.at)+gt*j.o,4.6,l(Te.at)+1.5*r.f,4,4),x.has(Te)||o.spill(),x.add(Te),Vr(),o.count("bump"))}}),(j.vy||j.y>0)&&(j.vy-=25*xe,j.y+=j.vy*xe,j.y<=0&&(j.y=j.vy=0,fe.vu-=5,u.vu-=5,Ps())),j.five&&!j.done&&Mt>-.8&&(j.done=!0,o.hand(R),H(9,R.x,R.y,R.z,.8,3.4),Ef(),o.treat(Be.position,3),o.party(1.1),o.count("five"),fe.vu+=6,u.vu+=7),fe.far=u.far=rr(Mt)>58;let $t=ua(rr(tn),0,1),zn=Ao((Mt+26)/16)*(Mt<5?1:0),vn=gt*ca(.95,.12,zn)*($t||zn?1:.3),Nn=Ye&&fe.up>.6&&Mt<1.6&&!r.tall&&p()&&j.how!=="bump",Tn=Nn?[gt,j.five&&Mt>-3.4?.36:1.15+.12*Ti(Ve*8)]:Mt>0&&Mt<14?[gt,1.7+.35*Ti(Ve*9)]:null,Wt=c(Te.at)+gt*j.o,pn=l(Te.at);tt(fe,Wt,pn,j.y,vn,$t,j.stride,Ye,xe,Ve,Tn);let Pt=Nn&&!j.done&&(j.five||!x.has(Te));if(We+=((Pt?1:0)-We)*To(Pt?9:30,xe),Be.visible=We>.03,Be.visible){let ve=fe.arms[gt>0?1:0];ve.updateWorldMatrix(!0,!1),ve.localToWorld(Be.position.set(2,1.25,0)),Be.position.y+=.35,Be.position.z+=.65,Be.rotation.set(0,.5*Ti(Ve*2.2),.05*Ti(Ve*3)),Be.scale.setScalar(1.5*We)}let U=j.o-3.5,se=j.o>-10.9?$t:0;tt(u,c(Te.at)+gt*U,pn+1.1,j.y*.8+.22*rr(Ti(j.stride*1.9))*se,vn,se,j.stride*1.9,Ye&&Mt>-48,xe,Ve+1,Mt>-20&&Mt<14?[gt,1.6+.4*Ti(Ve*11)]:null)}let pt=xe=>{xe.vu-=7,H(5,xe.g.position.x,4.6*xe.size,xe.g.position.z+1,3*xe.size,3)},mt=Array.from({length:9},()=>({x:0,y:0,z:0})),Ge=[Tl(),Tl(),Tl(),Tl()],be=new It;v.add(be),m("crocTail",Et({lump:.5,freq:.3,round:!0,neck:Ge}),be);let Ee=9,at=E(_,xi(t,.62),Ee);at.renderOrder=-3;let Ne=17.5,Ae=null,ke=Tl();function nt(xe,Ve){let Te=r.mode==="title"?null:y(sc,26),Re=!!Te&&rr(Te.at-r.run)<h();if(be.visible=at.visible=Re,!Re){Ae=null;return}(!Ae||Ae.q!==Te)&&(Ae={q:Te,how:null,phi:1.1,h:1.2,jump:!1,n:0});let gt=Te.side,Mt=(r.run-Te.at)*r.f,Ft=-Mt/yr(r.speed,4),Ye=p()&&!Ae.how&&!x.has(Te),tn=.55,Kt=17.8;Ae.jump&&Ye&&o.hang(Ft);let bn=(Ae.how?-1:1)*(1.1+.1*Ti(Ve*1.3)),Tt=1.1+.45*Ti(Ve*1.9),$t=4,zn=3.2,vn=gt*r.o>-1.7;if(Ye&&Ft<3.6&&Ft>tn){let pn=(3.6-Ft)*2.75;bn=1-.42*(.5-.5*la(pn)),Tt=5+.5*Ti(pn),zn=6.4,$t=7;let Pt=J1(pn/El);Pt>Ae.n&&(Ae.n=Pt,Pt%2&&Pp(.5))}else if((Ye||Ae.how)&&Ft<=tn&&Ft>-tn){Ae.sung||(Ae.sung=!0,Pp(1));let pn=(tn-Ft)/(2*tn);bn=ca(1,-1,Ao(pn)),Tt=ca(4.4,r.tall?.9:I()&&(vn||Ae.jump)?2.75:1.35,Ao(pn*2.6)),zn=4.6,$t=40}Ye&&r.tall&&Ft<.36&&(Ae.leap||(Ae.leap=!0,o.hop(6.6))),Ye&&Ft<.03&&(x.add(Te),r.tall?Ae.how="over":Ae.jump?(Ae.how="over",o.mateHead(R),o.treat(R.setY(R.y-1),3),o.party(1.2),o.count("over")):vn?(Ae.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,Fs(),Ba(),o.count("swish")):(Ae.how="miss",o.count("missed")));let Nn=To($t,xe);Ae.phi+=(bn-Ae.phi)*Nn,Ae.h+=(Tt-Ae.h)*Nn,Ae.arch=(Ae.arch??zn)+(zn-(Ae.arch??zn))*To($t,xe);let Tn=Ae.phi,Wt=.1*Ti(Ve*2.1);be.position.set(c(Te.at)+gt*Ne,0,l(Te.at)),be.rotation.y=gt*El/2,Ge[0].set(0,-.2,0),Ge[1].set(gt*Ti(Tn*.35)*Kt*.3,Ae.arch,-la(Tn*.35)*Kt*.3),Ge[2].set(gt*Ti(Tn*.75+Wt)*Kt*.72,Ae.arch*.75+Ae.h*.4,-la(Tn*.75+Wt)*Kt*.72),Ge[3].set(gt*Ti(Tn)*Kt,Ae.h,-la(Tn)*Kt);for(let pn=0;pn<Ee;pn++){let Pt=(pn+.5)/Ee,U=1-Pt,se=mt[pn];ke.set(0,0,0).addScaledVector(Ge[0],U*U*U).addScaledVector(Ge[1],3*U*U*Pt).addScaledVector(Ge[2],3*U*Pt*Pt).addScaledVector(Ge[3],Pt*Pt*Pt);let ve=be.position.x+gt*ke.z,Se=be.position.z-gt*ke.x,Ie=ke.y/Yn[1],Rt=ca(4.2,2,Pt)*(1+ke.y*.05);se.x=ve,se.y=ke.y,se.z=Se,at.setMatrixAt(pn,A.compose(L.set(ve-Yn[0]*Ie*.6,.075,Se-Yn[2]*Ie*.6),M.identity(),b.set(Rt,1,Rt)))}at.instanceMatrix.needsUpdate=!0}let te=new It;v.add(te);let Ut=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([xe,Ve,Te])=>{let Re=m("curl",Et({lump:.4,freq:.6,round:!0,glow:.16}),te);return Re.position.set(xe,Ve,0),Re.scale.setScalar(Te),Re}),Yt=m(_,xi(t,.7),v);Yt.renderOrder=-3,Yt.position.y=.07;let en=m(s.hatBush,T,v),Ze={t:9};function qe(xe,Ve){let Te=r.mode==="title"?null:y(rf,24);if(en.visible=Ze.t<2,en.visible){let Kt=Ze.t+=xe,bn=bc(1,Kt/1.7);en.position.set(Ze.x+Ze.s*4.5*bn,Ze.y+5.5*Kt-2.2*Kt*Kt,Ze.z+(4+9*Kt)*Kt),en.rotation.set(Kt*5,Kt*7,Kt*3),en.scale.setScalar(bc(1,(2-Kt)*4))}if(!Te||rr(Te.at-r.run)>110){O=null,te.visible=Yt.visible=!1;return}(!O||O.q!==Te)&&(O={q:Te,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let Re=O,gt=(Te.at-r.run)/yr(r.speed,4);if(p()&&!Re.how&&!x.has(Te)){for(let[Kt,bn,Tt]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])gt<bn&&Re.n<Kt&&(Re.n=Kt,Re.big=Tt,Re.wind=-.35*Kt,D1(Kt));gt<1.55&&Re.n===3&&(Re.n=4,Re.big=0,Re.wind=1.5,Re.t=0,r.quake=1,N1(),Pe.wake=3,Re.lock=ua(r.o+r.vo*.15,-6,6)),Re.n<4&&Re.n>1&&_s()<xe*9*Re.n&&H(1,c(r.run+8)+(_s()-.5)*22,2+_s()*4,l(r.run+4+_s()*16),1,.6,-13),Re.n===4&&gt<.02&&(Re.how=r.tall?"pass":rr(r.o-Re.lock)>2.7?"miss":Re.held?"held":"blown",x.add(Te),Re.how==="held"?(o.mateHead(R),o.treat(R.setY(R.y+.8),3),o.party(1.2),Vr(),o.count("held")):Re.how==="blown"?(o.mateHead(R),r.shock=1.4,o.slow(5,.9),H(8,R.x,R.y,R.z,2,3),oa(),r.hat?(en.geometry=s[r.hat],Object.assign(Ze,{t:0,x:R.x,y:R.y,z:R.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!Re.how&&Re.n<4&&(Re.n=0,Re.big=Re.wind=0);if(Re.n===4&&(Re.t+=xe,Re.wind=1.5*Z1(-yr(0,Re.t-.9)*2.4),Re.t<1.5)){for(let Kt=0;Kt<2;Kt++)if(_s()<.55){let bn=34+_s()*14;H(1,c(r.run+bn)+(_s()-.5)*26,1+_s()*5,l(r.run+bn),1,1.2,30+_s()*10)}}let Ft=Re.n===4?Re.how?Re.t0=(Re.t0??0)-xe*34:gt*(yr(r.speed,4)+24):99;if(te.visible=Yt.visible=Re.n===4&&Ft>-22&&Ft<60&&Re.lock!==null,!te.visible)return;let Ye=r.run+Ft,tn=bc(1,Re.t*5);te.position.set(c(Ye)+Re.lock,1.75+.15*Ti(Ve*17),l(Ye)),te.scale.setScalar(1.25*tn),Ut.forEach((Kt,bn)=>{Kt.rotation.z=-Ve*(9+bn*2)+bn}),Yt.position.x=te.position.x,Yt.position.z=te.position.z,Yt.scale.set(5*tn,1,3.4*tn),_s()<xe*26&&H(1,te.position.x,1.6,te.position.z,3,2,20)}let Me={wake:0,look:[0,0],lids:[.42,.42]},Fe=new It;v.add(Fe);let k=m("crocFace",f,Fe),a=m("crocFaceFar",f,Fe),ue=S("crocFace"),B=.46,ee=Et({lump:.18,freq:.3,round:!0,glow:.06}),ae=["crocEye","crocLid","crocEyeFar","crocLidFar"].map(xe=>Bt(e[xe])),le=[-5.1,5.1].map(xe=>{let Ve=new It;Ve.position.set(xe,6.7,-4.6),Fe.add(Ve);let Te=m("crocEye",ee,Ve),Re=m("crocLid",f,Ve);return Te.rotation.order="YXZ",{g:Ve,ball:Te,lid:Re,open:0,v:0}}),Z=E(Bt(e.zed),Et({lump:.4,freq:.6,round:!0,glow:.22}),3);function re(xe,Ve){let Te=wc-r.run,Re=r.mode!=="title"&&Te<h();if(Fe.visible=ue.visible=Z.visible=Re,!Re){Me.wake=0;return}let gt=c(wc),Mt=l(wc)-s1,Ft=r.chestT||0,Ye=r.stage;k.visible=Te<90,a.visible=!k.visible;for(let Tt of le)Tt.ball.geometry=ae[k.visible?0:2],Tt.lid.geometry=ae[k.visible?1:3];Fe.position.set(gt,0,Mt),ue.position.set(gt,.06,Mt),Fe.scale.set(1,1+.018*Ti(z.p*2*El-.6),1);let tn=0,Kt=0;if(Ye==="go")tn=Te<46&&Te>27?.34:0;else if(Ye==="chest")tn=Ft>2&&Ft%4>2.9?.3:0;else if(Ye==="open")tn=Ft<.8?0:1,Ft>2.05&&Ft<2.4&&(tn=0),Ft>.8&&Ft<.8+xe*1.5&&xc(),Ft>2.05&&Ft<2.05+xe*1.5&&Lp();else if(Ye==="end"){let Tt=(Ft+.6)%5;tn=Tt>4.4&&Tt<4.7?0:.85,Tt>4.4&&Tt-xe<=4.4&&Lp()}else Ye==="leap"&&(tn=Ft<2.7?1:0,Kt=Ft<2.6?1:0);let bn=Ye==="open"?Ft>.7:Ye==="end"||Ye==="leap"&&Ft<2.7;Me.wake+=((bn?1:0)-Me.wake)*To(5,xe),Ye==="open"&&Ft>.6&&!Me.told&&(Me.told=!0,Pe.wake=6),Ye==="go"&&(Me.told=!1),R.set(c(r.run)+r.o,1.6,l(r.run)),le.forEach((Tt,$t)=>{let zn=$t?tn:Kt;Tt.v+=((zn-Tt.open)*190-Tt.v*22)*xe,Tt.open+=Tt.v*xe,Tt.lid.rotation.x=ca(B,-.72,ua(Tt.open,0,1.1));let vn=R.x-(gt+Tt.g.position.x),Nn=R.y-6.7,Tn=R.z-(Mt-4.6),Wt=ua(F2(vn,Tn),-.45,.45),pn=ua(-F2(Nn,O2(vn,Tn)),-.2,.26),Pt=To(6,xe);Tt.ball.rotation.y+=(Wt-Tt.ball.rotation.y)*Pt,Tt.ball.rotation.x+=(pn-Tt.ball.rotation.x)*Pt});for(let Tt=0;Tt<3;Tt++){let $t=(Ve/5.4+Tt/3)%1,zn=Ao($t*5)*Ao((1-$t)*4)*(1-Me.wake)*(.8+1.7*$t);P(Z,Tt,gt+8.6+3.2*$t+.7*Ti($t*9+Tt),9.4+9*$t,Mt-3+2*$t,zn,0,.25*Ti(Ve+Tt),.22*Ti(Ve*1.4+Tt*2))}Z.instanceMatrix.needsUpdate=!0}let Ce=Et({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),Pe={wake:0,next:9,flick:0},N=new It;v.add(N);let ge=["moonCat","moonShut","moonOpen","moonTail"].map(xe=>{let Ve=m(xe,Ce,N);return Ve.renderOrder=-9.5,Ve}),[,De,Ue,Je]=ge;Je.position.set(2.7,-4,-.6);let Qe=[.05,.088,4.9],dt=[-1.925,.034,3.3];N.rotation.order="YXZ";function Xe(xe,Ve){N.visible=xt.uStorm.value<.3&&!xt.uMist.value,xt.uMoon.value=N.visible?1:0;let[Te,Re,gt]=r.mode==="title"?dt:Qe;R.set(Ti(Te)*la(Re),Ti(Re),-la(Te)*la(Re)),xt.uSunDir.value.copy(R),N.position.copy(g.position).addScaledVector(R,300),N.rotation.set(Re,-Te,0),N.scale.setScalar(gt),Pe.wake=yr(0,Pe.wake-xe),(Pe.next-=xe)<0&&(Pe.next=13+_s()*10,Pe.wake=yr(Pe.wake,1.8));let Mt=Pe.wake>0;Pe.flick+=((Mt?1:0)-Pe.flick)*To(4,xe),Ue.visible=Mt,De.visible=!Mt,Je.rotation.z=.16*Pe.flick*Ti(Ve*2.6)}let qt=24,bt=3.4,ct=E(Bt(e.crumbFar),Et({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),qt);function Vt(xe){if(ct.visible=xt.uWet.value===0,!ct.visible)return;let Ve=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/bt);for(let Te=0;Te<qt;Te++){let Re=Ve+((Te-Ve)%qt+qt)%qt,gt=(Re%141+141)%141,Mt=Re*bt,Ft=xe*(.5+.3*D(gt,3))+gt,Ye=_n(Mt)+(gt%2?1:-1)*(6.4+5*D(gt,1))+1.3*Ti(Ft),tn=Ao((rr(Mt-r.s)<72?72-rr(Mt-r.s):0)/14)*Ao((O2(Ye-g.position.x,-Mt-g.position.z)-4)/4);P(ct,Te,Ye,1.2+2.6*D(gt,2)+.6*Ti(Ft*1.7),-Mt+1.2*la(Ft*.9),(.2+.09*Ti(xe*2.2+gt*2))*tn)}ct.instanceMatrix.needsUpdate=!0}function un(){if(!p()||r.stage!=="go"||!I()||r.tall)return null;let xe=yr(r.speed,4);if(Ae&&!Ae.how&&!Ae.jump&&!x.has(Ae.q)&&be.visible){let Ve=(Ae.q.at-r.run)/xe;if(Ve<1.7&&Ve>.08&&Ae.q.side*r.o>-2.4)return{kind:"jump",tb:Ve}}if(O&&!O.how&&!O.held&&!x.has(O.q)&&O.n>2)return{kind:"hold"};if(j&&!j.how&&!j.five&&!x.has(j.g)){let Ve=r.run-j.g.at,Te=-Ve/xe;if(Te<2.2&&Te>.1&&j.g.dir*r.o>j.o+2.3)return{kind:"five"}}return null}function Dn(){let xe=un();return xe?(o.count("fed"),xe.kind==="jump"?(Ae.jump=!0,o.leap(yr(0,xe.tb-.45)),"jump"):xe.kind==="hold"?(O.held=!0,Ml(),"hold"):(j.five=!0,x.add(j.g),Sf(),"five")):!1}return{root:v,step(xe,Ve){$(xe),rt(xe,Ve),nt(xe,Ve),qe(xe,Ve),re(xe,Ve),Xe(xe,Ve),Vt(Ve),q(xe)},fresh(){j=Ae=O=null,Ze.t=9,en.visible=!1;for(let xe of Y)xe.t=9;for(let xe of le)xe.open=xe.v=0;Me.wake=0,Pe.wake=0,z.swell=z.wind=0,v.visible=r.place===2,r.place!==2&&(xt.uHeave.value.set(0,0,0,0),xt.uSunDir.value.copy(jl),xt.uMoon.value=0)},solids(xe){if(j)for(let Ve of[fe,u])Ve.up>.3&&xe(Ve.g.position.x,Ve.g.position.z,Ve===fe?1.28:.72,Ve.g.position.y,Ve.g.position.y+5.6*Ve.size,pt,Ve,!0);if(Fe.visible&&wc-r.run<40)for(let Ve of[-5,-2.5,0,2.5,5])xe(c(wc-1.3)+Ve,l(wc-1.3),2.2,0,3.2,null,null,!0)},whip(xe){if(!Ae||Ae.how&&rr(Ae.phi)>.98)return null;for(let Ve=1;Ve<Ee;Ve++){let Te=mt[Ve-1],Re=mt[Ve];if((Te.x-xe)*(Re.x-xe)>0)continue;let gt=(xe-Te.x)/(Re.x-Te.x||1);return{z:ca(Te.z,Re.z,gt),y:ca(Te.y,Re.y,gt)}}return null},shift(xe){for(let Ve of Y)Ve.z+=xe;Ze.z+=xe},meal:un,press:Dn,get five(){let xe=un();return xe&&xe.kind==="five"||j&&j.five&&r.run-j.g.at<.8?-j.g.dir:0},get holding(){return!!O&&O.held&&!O.how},drift(xe){return ic.forEach(Ve=>{let Te=Ve.at-r.run;Te<36&&Te>-5&&(xe=Ve.dir*1.5)}),sc.forEach(Ve=>{let Te=Ve.at-r.run;Te<32&&Te>-4&&(xe=Ve.side*1.2)}),rf.forEach(Ve=>{let Te=Ve.at-r.run;Te<30&&Te>-4&&(xe=0)}),xe},coinAt(xe){let Ve=ic.find(Re=>xe>Re.at-28&&xe<Re.at+10);if(Ve)return Ve.dir*3.6;let Te=sc.find(Re=>xe>Re.at-28&&xe<Re.at+9);return Te?-Te.side*3.6:0},showAll(xe){for(let Ve of v.children)Ve.visible=xe;xe&&(v.visible=Ue.visible=De.visible=!0)},test:{get walk(){return j},get lash(){return Ae},get blow(){return O},face:Me,moon:Pe,mum:fe,kid:u,tail:be,head:Fe,eyes:le,cat:N,lungs:z,leaves:Y,puff:te,hat:en}}}var{min:Ls,max:Tr,abs:gn,sin:cn,cos:Wi,exp:qa,floor:Uu,atan2:Ro,PI:Ai,random:di,hypot:zp}=Math,Va=2*Ai,GT=dn*2+Or,qr=(n,e,t)=>n<e?e:n>t?t:n,j1=(n,e,t)=>n+(e-n)*t,Co=(n,e)=>1-qa(-n*e),Wa=n=>(n=qr(n,0,1),n*n*(3-2*n)),Fu=(n=0,e=0,t=0)=>new de(n,e,t),B2=1.12;function H2({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:c,Z:l,seen:h,camera:g,onward:y,met:p}){let x=new It;n.add(x),x.visible=!1;let v=Et({lump:.42,freq:.55,round:!0}),T=Et({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),f=Et({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),m=Et({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),_=Et({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),E=(K,me,ne=x)=>{let $e=new wt(typeof K=="string"?Bt(e[K]):K,me);return typeof K=="string"&&($e.name=K),$e.frustumCulled=!1,ne.add($e),$e},S=[],A=K=>(K.geometry.boundingSphere.radius+=18,S.push(K),K),M=(K=x)=>{let me=new It;return K.add(me),me},d=new Yi(1,1);d.rotateX(-Ai/2);let b=(K,me,ne)=>{let $e=new xs(typeof K=="string"?Bt(e[K]):K,me,ne);return $e.frustumCulled=!1,$e.instanceMatrix.setUsage(Ea),x.add($e),$e},L=Object.keys(Zl),R=Math.max(4,Math.ceil(L.length/4)),I=(K,me=1)=>{let ne=Zl[K]*me,$e=12,ce=new Yi(ne*2,ne*2,$e,$e),_t=L.indexOf(K),lt=ce.attributes.uv;ce.rotateX(-Ai/2);for(let Ct=0;Ct<lt.count;Ct++)lt.setXY(Ct,(_t%4+lt.getX(Ct))/4,(R-1-Uu(_t/4)+lt.getY(Ct))/R);let we=E(ce,xi(i,.6));return we.position.y=.06,we.renderOrder=-4,we},D=new $n,P=new oi,C=new Ts(0,0,0,"YXZ"),F=Fu(),Y=Fu(),H=Fu(),q=()=>r.mode==="collect",z=(K,me)=>{let ne=cn(K*91.7+me*47.3)*9301.7;return ne-Uu(ne)},O=(K,me,ne,$e,ce,_t,lt=_t,we=_t,Ct=0,Jt=0,hn=0)=>K.setMatrixAt(me,D.compose(Y.set(ne,$e,ce),P.setFromEuler(C.set(Ct,Jt,hn)),F.set(_t,lt,we))),$=K=>K.lane&&yt.on?Kl(K.at,K.lane):c(K.at),V=K=>!K.lane||K.lane===yt.lane,Q=()=>r.mode!=="title",X=()=>r.tall&&r.car!=="dino",he=(K,me)=>{let ne=K.filter(V);return r.back?ne.findLast($e=>$e.at<r.run+me):ne.find($e=>r.run<$e.at+me)},fe=K=>K.reduce((me,ne)=>!me||gn(ne.at-r.run)<gn(me.at-r.run)?ne:me,null),u=()=>Tr(r.speed,4),j=K=>Q()&&gn(K-r.run)<h(),Be=60,He=b("woolTuft",v,Be),We=Array.from({length:Be},()=>({t:9,life:1}));function tt(K,me,ne,$e,ce,_t,lt=0){for(let we of We){if(!K)break;if(we.t<we.life)continue;K--;let Ct=di()*Va;Object.assign(we,{t:0,life:1.3+di()*1,x:me+(di()-.5)*ce,y:ne+(di()-.5)*ce*.5,z:$e+(di()-.5)*ce,vx:Wi(Ct)*_t,vy:_t*(.3+di()*.7),vz:cn(Ct)*_t+lt,r:di()*6,w:(di()-.5)*7,k:.5+di()*.55})}}function rt(K){let me=0;for(let ne of We)ne.t+=K,!(ne.t>=ne.life)&&(ne.vy-=5*K,ne.vx*=qa(-.9*K),ne.x+=ne.vx*K,ne.y=Tr(.15,ne.y+ne.vy*K),ne.z+=ne.vz*K,ne.r+=ne.w*K,O(He,me++,ne.x,ne.y,ne.z,ne.k*Ls(1,ne.t*8,(ne.life-ne.t)*4,Tr(0,zp(ne.x-g.position.x,ne.z-g.position.z)-1.5)/4),void 0,void 0,ne.r,ne.r*.7,ne.r*.4));He.count=me,He.visible=me>0,He.instanceMatrix.needsUpdate=!0}let pt=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([K,me])=>Object.assign(b(K,v,me),{name:"sheep"})),mt=b(d,xi(t,.62),60),Ge=[0,0,0,0],be=0;mt.renderOrder=-3;let Ee=(K,me,ne,$e,{pitch:ce=0,k:_t=1,squash:lt=0,fine:we=!1,top:Ct=0}={})=>{let Jt=zp(K-g.position.x,ne-g.position.z),hn=we?0:Jt<36?1:Jt<105?2:3,Wn=pt[hn];if(Ge[hn]<Wn.instanceMatrix.count&&O(Wn,Ge[hn]++,K,me,ne,_t*(1+lt*.5),_t*(1-lt),_t*(1+lt*.5),ce,$e),Ct||be>=60||Jt>170)return;let Un=Tr(0,me)/Yn[1]*.7,mi=(2.5+me*.12)*_t;O(mt,be++,K-Yn[0]*Un,.05,ne-Yn[2]*Un,mi,1,mi)},at=19,Ne={said:0,next:0,moo:8};function Ae(K,me){Ne.next-=K,Ne.moo-=K,Ne.moo<0&&Q()&&(Ne.moo=14+di()*14,gc(.9+di()*.25,.35+di()*.3));let ne=Q()?r.run:r.s,$e=Q()&&!r.back?24:150,ce=Math.ceil((ne-(r.back?280:$e))/at),_t=Uu((ne+(r.back?24:Q()?285:60))/at);for(let lt=ce;lt<=_t&&lt<ce+24;lt++){let we=lt*at+6*z(lt,1),Ct=yt.on?Jn(we):0,Jt=Ct?lt%2?1:-1:0,hn=Jt&&Ct<26?Jt:z(lt,2)<.5?-1:1,Wn=Jt*Ct+hn*(10.3+.7*z(lt,3));if(z(lt,5)<.22||_p(we,Wn)||Q()&&we>GT-20)continue;let Un=li(we)+Wn,mi=Q()?l(we):-we,kn=we-ne,ni=gn(kn)<24&&(!Jt||Jt===yt.lane||!yt.lane),ei=ni?Wa((24-gn(kn))/8):0,xn=me*8.5+lt*2,_i=gn(cn(xn))*ei*.95,ji=Ro(-(c(r.run)+r.o-Un),-(-r.s-mi)),Ms=z(lt,4)*Va;Ee(Un,_i,mi,Ms+Ro(cn(ji-Ms),Wi(ji-Ms))*ei,{k:1.08,pitch:.16*Wi(xn)*ei,squash:.1*ei*(gn(cn(xn))<.25?1:-.4)}),ni&&Ne.said!==lt&&Ne.next<0&&kn<16&&Q()&&(Ne.said=lt,Ne.next=6+di()*6,sr(.9+.35*z(lt,6),.5))}}let ke=[["lamb",6],["lambFar",8],["lambDot",10]].map(([K,me])=>Object.assign(b(K,v,me),{name:"lamb"})),nt=[0,0,0],te=[],Ut=0,Yt=()=>{let K=[];for(let me of h1)di()<.22&&!K.some(ne=>gn(ne.at-me.at)<18&&gn(ne.u-me.u)<14)&&K.push(me);te=K.map((me,ne)=>({q:me,a:di()*Va,v:0,k:di()*7,kids:[0,1].map($e=>({j:$e,x:0,z:0,yaw:0,step:di(),hop:0}))}))};function en(K,me){if(nt.fill(0),Ut-=K,Q())for(let ne of te){let{q:$e}=ne,ce=$e.at-r.run;if(!j($e.at)||!!$e.split!==yt.on)continue;let _t=li($e.at)+$e.u,lt=l($e.at),we=Math.sign($e.u-($e.split?Math.sign($e.u)*Jn($e.at):0))||1,Ct=gn(ce)<34;ne.k=(ne.k+K)%7.5;let Jt=ne.k<4.4;ne.v+=((Jt?4.1:0)-ne.v)*Co(Jt?3:2.2,K),ne.a+=ne.v/1.55*K,Ee(_t+we*3.3,0,lt-.4,we*1.2+.3*cn(me*.4+$e.at),{k:1.05}),Ct&&Ut<0&&!Jt&&(Ut=5+di()*5,sr(1.75,.34),sr(1.9,.26,.35));for(let hn of ne.kids){let Wn=ne.a-hn.j*1.05,Un=Ls(1,ne.v/2.4),mi=_t+1.55*Wi(Wn),kn=lt+1.75*cn(Wn),ni=Ro(-(c(r.run)+r.o-mi),-(-r.s-kn)),ei=Un>.35?Ro(1.55*cn(Wn),-1.75*Wi(Wn)):ni;hn.yaw+=Ro(cn(ei-hn.yaw),Wi(ei-hn.yaw))*Co(9,K),hn.step+=K*(Un>.35?2.5:1.9);let xn=hn.step%1,_i=Un>.35||cn(me*.9+hn.j*2.4+$e.at)>.1?1:0;hn.hop+=(_i-hn.hop)*Co(6,K);let ji=4*xn*(1-xn)*hn.hop,Ms=ji*(Un>.35?.42:.62),ot=hn.hop*(Un>.35?.42:.1)*Wi(xn*Ai),Do=.13*hn.hop*qa(-xn*9),No=zp(mi-g.position.x,kn-g.position.z),ko=No<34?0:No<90?1:2,Xr=ke[ko];nt[ko]<Xr.instanceMatrix.count&&O(Xr,nt[ko]++,mi,Ms,kn,1+Do*.5,1-Do,1+Do*.5,ot,hn.yaw+(hn.j&&_i&&Un<.35?.5*cn(me*1.9):0)),be<60&&No<150&&O(mt,be++,mi-Yn[0]*Ms,.05,kn-Yn[2]*Ms,1.35,1,1.35)}}ke.forEach((ne,$e)=>{ne.count=nt[$e],ne.visible=nt[$e]>0,ne.instanceMatrix.needsUpdate=!0})}let Ze=A(E("welcome",T)),qe=I("welcome"),Me=A(E("signpost",T)),Fe=I("signpost",1.25);Me.scale.setScalar(1.25);function k(K){if(Ze.visible=qe.visible=j(Mo),Ze.visible){let me=li(Mo),ne=l(Mo),$e=Wa((26-gn(Mo-r.run))/10);Ze.position.set(me,0,ne),qe.position.set(me,.06,ne),[[-4.6,.5],[5.2,-.4]].forEach(([ce,_t],lt)=>{let we=K*8+lt*1.7;Ee(me+ce,11.46+gn(cn(we))*.6*$e,ne,Ai+_t,{k:.95,pitch:.12*Wi(we)*$e,top:1})})}Me.visible=Fe.visible=j(oc),Me.visible&&(Me.position.set(li(oc),0,l(oc)),Fe.position.set(li(oc),.06,l(oc)))}let a=["shed","shedFar","shedDot"].map(K=>{let me=A(E(K,T));return me.scale.setScalar(B2),me}),ue=I("shed",B2),B={cut:!1,done:!1};function ee(K){let me=Is-r.run,ne=j(Is),$e=gn(me)<62?0:gn(me)<150?1:2;a.forEach((ce,_t)=>{ce.visible=ne&&_t===$e,ce.position.set(li(Is),0,l(Is))}),ue.visible=ne,ue.position.set(li(Is),.06,l(Is)),!(!ne||!y())&&(!B.cut&&me<11&&me>0&&(B.cut=!0,H1()),B.cut&&!B.done&&me>-8&&di()<K*26&&tt(1,c(r.run)+r.o+(di()-.5)*3,1.2+di()*2.4,l(r.run+2),1,2.4),!B.done&&me<.5&&me>-20&&(B.done=!0,X()||(o.wool(!0),o.party(1.5),o.count("woolly")),tt(24,c(r.run)+r.o,2,l(r.run),2.6,4.4,-r.speed*.6),sr(.75,1)))}let ae=8,le=1.15,Z=null,re=0;function Ce(K,me){let ne=Q()?he(ac,26)||fe(ac):null;if(!ne||!yt.on||gn(ne.at-r.run)>h()){Z=null;return}(!Z||Z.q!==ne)&&(Z={q:ne,how:null,wait:0,said:!1,crew:Array.from({length:ae},(we,Ct)=>({i:Ct,run:ne.at-11+Ct*3.1,o:-10.6-2.4*z(Ct,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let $e=V(ne)&&yt.lane&&y()&&!p.has(ne),ce=ne.at-r.run;$e&&ce<74&&!Z.said&&(Z.said=!0,sr(.8,.9),sr(1.1,.7,.25)),$e&&!Z.how&&(!q()&&ce<30?N():r.speed<1.2&&ce<22&&(Z.wait+=K,Z.wait>3.2&&(Z.how="shoo",p.add(ne),Tf(),o.count("shoo")))),Z.how==="leap"&&ce<-16&&p.add(ne),$e&&(o.mateHead(H),Z.top=Ls(Z.top??9,H.y));let _t=r.tall?7.6:qr(((Z.top??3)+1.3)/.88,5,7.6),lt=Ls(-6.3,r.o-5.2);for(let we of Z.crew){let Ct=$(ne)-li(ne.at),Jt=()=>li(we.run)+ne.lane*Jn(we.run)+we.o,hn=l(we.run),Wn=we.o,Un=5.2,mi=0,kn=0,ni=Ai/2*.2*(we.i%3-1),ei=0;if(we.t>=0){we.t+=K/le;let xn=Ls(1,we.t);xn<.62&&(we.mid+=qr(r.o-we.mid,-8*K,8*K),we.to=2*we.mid-we.from),we.o=j1(we.from,we.to,xn),we.y=_t*4*xn*(1-xn),mi=.75*(.5-xn),ni=-Ai/2,kn=-.1,!we.paid&&xn>.5&&(we.paid=!0,we.i%2&&o.treat(H.set(Jt(),we.y,hn),1)),xn>=1&&(we.t=-1,we.y=0,we.done=!0,we.land=0,Ps())}else{if(Z.how==="leap"&&!we.done){Wn=lt,Un=13;let _i=$e&&we.run-r.run<u()*le*.5+3.6&&we.run>r.run-3;_i&&r.o-we.o<4.4?we.done=we.stay=!0:_i&&(we.t=0,we.from=we.o,we.mid=r.o,we.to=2*r.o-we.o,vc(),sr(.9+we.i*.07,.6),o.count("leaps"))}else Z.how==="shoo"?(Wn=9.2+2*z(we.i,2),Un=6):we.stay?(Wn=Ls(we.o,lt-.4),Un=13):we.done?(Wn=Tr(we.o,8.4+2*z(we.i,2)),Un=3):$e&&ce<66&&(Wn=(we.i%3-1)*2.7+.8*z(we.i,3));let xn=qr((Wn-we.o)*6,-Un,Un);we.o+=xn*K,ei=Ls(1,gn(xn)/2),ei>.2?ni=xn>0?-Ai/2:Ai/2:we.done?ni=-Ai/2+1.2*z(we.i,4):ni=Ai+.5*cn(we.i*2),we.y=gn(cn(me*11+we.i))*.42*ei,mi=.1*cn(me*11+we.i)*ei,we.land=(we.land??9)+K,we.land<.5&&(kn=.22*qa(-we.land*8)*Wi(we.land*24))}{let xn=we.run-r.run,_i=we.o-r.o;if(ne.lane===yt.lane&&xn>-r.reach[1]-.6&&xn<r.reach[0]+.8&&we.y<(Z.top??3)+.5&&gn(_i)<1.95){let ji=(_i<0?-1.95:1.95)-_i;we.o+=ji,we.t>=0&&(we.from+=ji,we.to+=ji,we.mid+=ji)}}we.yaw+=Ro(cn(ni-we.yaw),Wi(ni-we.yaw))*Co(12,K),Ee(Jt(),we.y,hn,we.yaw,{pitch:mi,squash:kn,fine:we.t>=0||gn(we.run-r.run)<9&&Z.how==="leap",k:1.12})}}let Pe=K=>{K.t>=0||(K.land=0),sr(1.2,.5)},N=()=>{Z.how="leap",U1(),o.party(.9),o.count("whistle")},ge=[0,1,2].map(K=>{let me=M(),ne=M(me),$e=K>1,ce=E(d,xi(t,.66));if(me.rotation.order="YXZ",ce.renderOrder=-3,$e){ne.position.y=.86;let we=M(ne);return we.position.y=-.86,E("wombat",v,we),{g:me,body:ne,sh:ce,wom:$e,q:null,step:0,feet:[[-.36,-.52],[.36,-.52],[-.4,.72],[.4,.72]].map(([Ct,Jt])=>{let hn=E("wombatLeg",v,we);return hn.position.set(Ct,.5,Jt),hn})}}let _t=E("rooLegs",v,ne),lt=E("rooTail",v,ne);return E("rooBody",v,ne),_t.position.set(0,1.1,.18),lt.position.set(0,.95,.62),{g:me,body:ne,legs:_t,tail:lt,sh:ce,wom:$e,q:null}}),De=.56,Ue=[],Je=(K,me)=>{K.how==="over"||K.how==="away"||(K.how="over",K.hop=.02,K.dir=K.g.position.x<me?-1:1)},Qe=()=>{Ue=p2.filter(()=>di()<.38).map(K=>({...K,side:di()<.5?-1:1,early:1.75+di()*.75,stops:di()<.4})).concat(m2.filter(()=>di()<.5).map(K=>({...K,wom:!0,side:di()<.5?-1:1,early:2.5+di()*.8,stops:di()<.4})))},dt={z:0,x:0,dx:0,a:0};function Xe(K,me){if(!Q()||r.sky||r.fly&&r.fly.on||K.y>2.2||r.y>(K.wom?1.5:2.6)||!V(K.q)||K.q.lane&&!yt.lane)return!1;let ne=X(),[$e,ce,_t]=ne?[1.2,1.2,1.4]:r.body,lt=r.facing,we=Wi(lt),Ct=cn(lt),Jt=Wi(K.yaw),hn=cn(K.yaw),Wn=K.wom?1.36:1.05,Un=K.wom?.6:.56,mi=($e+ce)/2,kn=($e-ce)/2;dt.dx=$(K.q)+K.o-c(r.run)-r.o;let ni=dt.dx+Ct*kn,ei=-me+(me>0?.022*r.speed:0)+we*kn,xn=gn(Wi(lt-K.yaw)),_i=gn(cn(lt-K.yaw)),ji=-ni*Ct-ei*we;return dt.a=ji,dt.z=mi+xn*Wn+_i*Un-gn(ji),dt.x=_t+_i*Wn+xn*Un-gn(ni*we-ei*Ct),dt.x>0&&dt.z>0&&xn*mi+_i*_t+Wn>gn(ni*hn+ei*Jt)&&_i*mi+xn*_t+Un>gn(ni*Jt-ei*hn)}function qt(K,me){let ne=dt.dx<0?-1:1,$e=dt.a>0&&dt.z<dt.x;if(K.how==="over"){K.o+=ne*($e?Ls(dt.x,.12):dt.x);return}let ce=!p.has(K.q);p.add(K.q),K.how="over",K.hop=.02,K.dir=ne,$e&&r.stage==="go"?(o.bump(),ce&&o.spill()):(K.o+=ne*dt.x,r.vo=-ne*3.4,Fs()),K.wom&&kp(1.25),ce&&(Vr(.4),o.count(K.wom?"wombat":"roo"))}function bt(K,me){let ne=(ce,_t)=>Q()?Ue.filter(lt=>!!lt.wom===ce&&yt.on&&gn(lt.at-r.run)<h()&&(lt.at>r.run-40||r.back)).sort((lt,we)=>gn(lt.at-r.run)-gn(we.at-r.run)).slice(0,_t):[],$e=[...ne(!1,2),...ne(!0,1)];for(let ce of ge)if(!$e.includes(ce.q)){let _t=$e.find(lt=>!!lt.wom===ce.wom&&!ge.some(we=>we.q===lt));ce.q=null,_t&&Object.assign(ce,{q:_t,dir:0,stopped:!1,o:_t.side*11.4,y:0,k:0,how:null,wait:0,yaw:-_t.side*.6,hop:0,land:9,calm:0})}for(let ce of ge){if(ce.g.visible=ce.sh.visible=!!ce.q,!ce.q)continue;let _t=ce.q,lt=_t.at-r.run,we=lt/u(),Ct=V(_t)&&y()&&!p.has(_t)&&(_t.lane?!!yt.lane:!0),Jt=0,hn=.95,Wn=-_t.side*.6+.3*cn(me*.7);Ct&&!ce.how&&we<_t.early&&lt>3&&(ce.how="go",ce.wom?kp():Fs()),Ct&&ce.how==="go"&&_t.stops&&!ce.stopped&&gn(ce.o)<1.4&&ce.hop===0&&lt>2&&(ce.stopped=!0,ce.how="stare"),ce.how==="stare"&&(ce.wait+=K,(ce.wait>1.5||lt<-4)&&(ce.how="go")),ce.how&&(ce.calm-=K,lt<-10&&p.add(_t)),ce.wom?ce.how==="go"?Jt=4.3:ce.how==="away"?Jt=6.2:ce.how==="over"&&(Jt=7.4,hn=.8):ce.how==="go"?Jt=6.4:ce.how==="away"?(Jt=8.6,hn=1.7):ce.how==="over"&&(Jt=9.5,hn=4.2);let Un=ce.dir||-_t.side,mi=ce.o*Un>13.5;if(ce.wom&&Jt&&!mi&&ce.how!=="over"){ce.o+=Un*Jt*K,ce.y=0,Wn=Un>0?-Ai/2:Ai/2;let Ms=Uu(ce.step*2);ce.step+=K*Jt*.62,Uu(ce.step*2)!==Ms&&gn(lt)<40&&V1(Uu(ce.step*2)%2)}else if(Jt&&!mi){let Ms=ce.how==="over"?.95:ce.how==="away"?.72:De;ce.hop+=K/Ms,ce.o+=Un*Jt*K,ce.y=hn*4*ce.hop*(1-ce.hop),Wn=Un>0?-Ai/2:Ai/2,ce.hop>=1&&(ce.hop=0,ce.y=0,ce.land=0,gn(lt)<40&&!ce.wom&&vc(),ce.how!=="go"&&(ce.how="away"))}else ce.hop>0?(ce.hop=Ls(1,ce.hop+K/De),ce.y=hn*4*ce.hop*(1-ce.hop),ce.hop>=1&&(ce.hop=0,ce.land=0)):(ce.y=0,ce.how==="stare"?Wn=Ai:mi&&(Wn=Un>0?-2.4:2.4));Xe(ce,lt)?qt(ce,Ct):Ct&&ce.how&&lt<-r.body[1]-1&&(p.add(_t),o.count(ce.wom?"wombatPast":"rooPast")),ce.land+=K,ce.yaw+=Ro(cn(Wn-ce.yaw),Wi(Wn-ce.yaw))*Co(10,K);let kn=ce.hop,ni=kn>0?cn(kn*Ai):0,ei=.16*qa(-ce.land*7)*Wi(ce.land*22),xn=$(_t)+ce.o,_i=l(_t.at);if(ce.g.position.set(xn,ce.y,_i),ce.g.rotation.y=ce.yaw,ce.g.scale.set(1+ei*.5,1-ei,1+ei*.5),ce.wom){let Ms=ce.how==="over"||!Jt||mi?0:1,ot=ce.how==="over";ce.body.rotation.set(ot?-2*Ai*kn*kn*(3-2*kn):0,0,Ms*.085*cn(ce.step*2*Ai)),ce.body.position.y=.86+Ms*.05*gn(cn(ce.step*2*Ai)),ce.feet.forEach((No,ko)=>{let Xr=(ce.step+(ko===0||ko===3?0:.5))*2*Ai;No.rotation.x=ot?ko<2?1.1:-1.1:Ms*.62*cn(Xr),No.position.y=.5+Ms*.1*Tr(0,Wi(Xr))});let Do=ce.y/Yn[1]*.7;ce.sh.position.set(xn-Yn[0]*Do,.06,_i-Yn[2]*Do),ce.sh.scale.set(2.3,1,2.3);continue}ce.body.rotation.x=-.42*ni+.03*cn(me*1.7),ce.legs.rotation.x=kn>0?(kn<.6?-1*cn(kn/.6*Ai*.5):j1(-1,.45,(kn-.6)/.4))+.42*ni:0,ce.tail.rotation.x=kn>0?-.45*ni+.42*ni:0;let ji=ce.y/Yn[1]*.7;ce.sh.position.set(xn-Yn[0]*ji,.06,_i-Yn[2]*ji),ce.sh.scale.set(2.9+ce.y*.2,1,2.9+ce.y*.2)}}let ct=()=>yt.lane||1,Vt=[],un=["bale","baleFar"].map(K=>{let me=Bt(e[K]);return me.computeBoundingBox(),Vt.push(me.boundingBox.max.y),b(me,T,3)}),Dn=[0,1,2].map(K=>({k:K*.37,n:K,land:9})),xe=!1;function Ve(K,me){let ne=j(La)&&yt.on,$e=La-r.run,ce=gn($e)>60?1:0;un.forEach((_t,lt)=>{_t.visible=ne&&lt===ce}),ne&&(Dn.forEach((_t,lt)=>{let we=La+(lt-1)*3.9,Ct=ct()*(Jn(we)+8.5),Jt=li(we)+Ct,hn=l(we),Wn=2.6+.7*z(_t.n,2);_t.k+=K/(.92+.1*Wn),_t.land+=K,_t.k>=1&&(_t.k-=1,_t.n++,_t.land=0,gn($e)<26&&!lt&&Fs());let Un=qa(-_t.land*7),mi=Vt[0]*(1-.26*Un*Wi(_t.land*16))-.06+Wn*4*_t.k*(1-_t.k),kn=_t.n%2?Va*Wa((_t.k-.12)/.76):0,ni=ct()*.9+.7*cn(_t.n*2.1+lt),ei=.95;O(un[ce],lt,Jt,0,hn,1.05*(1+.1*Un),1-.26*Un*Wi(_t.land*16),1.05*(1+.1*Un),0,.5+lt*.4);let xn=kn+.1*cn(_t.k*Va),_i=ei*cn(xn);Ee(Jt-_i*cn(ni),mi+ei-ei*Wi(xn),hn-_i*Wi(ni),ni,{pitch:xn,squash:_t.land<.4?.22*Un*Wi(_t.land*22):0,k:1}),O(mt,be++,Jt,.05,hn,3.1,1,3.1)}),un[ce].instanceMatrix.needsUpdate=!0,!xe&&y()&&$e<3&&(xe=!0,o.treat(H.set($({at:La,lane:yt.lane})+ct()*8,4.5,l(La)),2),o.party(1.1),sr(1.15,.8),Vr(.3),o.count("bales")))}let Te=M(),Re=["cow","cowFar","cowDot"].map(K=>E(K,v,Te)),gt=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([K,me,ne],$e)=>["balloons","bunchFar"].map(ce=>{let _t=E(ce,v,Te);return _t.position.set(K,2.2,me-.5),_t.scale.setScalar(1.75),_t.rotation.y=ne,_t.i=$e,_t.far=ce==="bunchFar",_t})),Mt=0;Te.rotation.order="YXZ";function Ft(K){let me=Su-r.run;if(!(Te.visible=j(Su)&&yt.on&&!!yt.lane))return;let $e=li(Su)+yt.lane*Jn(Su)-7.4-qr(me,-40,110)*.1+.9*cn(K*.37),ce=5.6+.6*cn(K*.8),_t=l(Su),lt=gn(me)<26?0:gn(me)<80?1:2;Re.forEach((we,Ct)=>{we.visible=Ct===lt}),Te.position.set($e,ce,_t),Te.rotation.set(.1*cn(K*.9),-1.15+.25*cn(K*.31),.13*cn(K*.7));for(let we of gt)we.visible=we.far===gn(me)>34,we.rotation.z=.06*cn(K*1.3+we.i*2)-.08*cn(K*.7);O(mt,be++,$e-Yn[0]*4,.05,_t-Yn[2]*4,4.6,1,4.6),y()&&me<48&&Mt<1&&(Mt=1,gc(.85,.8)),y()&&me<5&&Mt<2&&(Mt=2,gc(1.2,.9),o.treat(H.set($e,ce+.6,_t),3),o.party(1.1),o.count("daisy"))}let Ye=M(),tn=["","Far"],Kt=tn.map(K=>E("tractor"+K,v,Ye)),bn=M(Ye),Tt=tn.map(K=>E("cart"+K,v,bn)),$t=M(Ye),zn=tn.map(K=>E("farmer"+K,v,$t)),vn=1.28;Ye.rotation.order="YXZ",bn.position.set(0,0,vn);for(let K of Tt)K.position.z=-vn;$t.position.set(0,.98,.62);let Nn=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([K,me,ne,$e])=>{let ce=E("wheel",v,Ye);return ce.position.set(K,me,ne),ce.scale.setScalar($e),ce.k=$e,ce}).concat([-.9,.9].map(K=>{let me=E("wheel",v,bn);return me.position.set(K,.46,2.45-vn),me.scale.setScalar(.88),me.k=.88,me})),Tn={run:xl.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function Wt(K,me){let ne=Tn,$e=ne.run-r.run;if(!(Ye.visible=j(ne.run)&&yt.on&&!!yt.lane))return;let _t=y()&&r.stage==="go"&&$e<34&&$e>-6&&ne.run<xl.to-.3,lt=_t?qr(r.speed+(9.5-$e)*.9,$e>14?3.5:0,19):0;lt=Ls(lt,(xl.to-ne.run)*1.3),ne.v+=(lt-ne.v)*Co(lt>ne.v?2.2:4,K),ne.run+=Tr(0,ne.v)*K,ne.rear+=K;let we=kn=>li(kn)+yt.lane*(Jn(kn)+xl.off+.35*cn(kn*.16)),Ct=we(ne.run),Jt=Ro(-(we(ne.run+1.5)-we(ne.run-1.5)),3),hn=Ls(1,ne.v/9),Wn=ne.rear<1.3?.42*cn(Ls(1,ne.rear/1.3)*Ai):0,Un=gn($e)<34?0:1,mi=gn(cn(me*13))*.05*hn+(ne.v<1&&gn($e)<30?.12*gn(cn(me*6)):0);Ye.position.set(Ct,.8*(1-Wi(Wn))+.03*hn*cn(me*29)-.02,l(ne.run)),Ye.rotation.set(Wn,Jt,.03*hn*cn(me*11)),bn.rotation.x=-Wn+.02*hn*cn(me*9),bn.rotation.y=.5*(Ro(-(we(ne.run-1.4)-we(ne.run-4.4)),3)-Jt),$t.position.y=.98+mi,$t.rotation.y=ne.v<1&&gn($e)<30?.3*cn(me*1.4):0;for(let kn of[Kt,Tt,zn])kn.forEach((ni,ei)=>{ni.visible=ei===Un});ne.roll-=ne.v*K;for(let kn of Nn)kn.visible=!Un,kn.rotation.x=ne.roll/(.52*kn.k);for(let[kn,ni]of[[0,4],[2.5,3.2]])O(mt,be++,Ct-Yn[0]*.6+cn(Jt)*kn,.05,l(ne.run)-Yn[2]*.6+Wi(Jt)*kn,ni,1,ni*1.1);ne.v>1&&gn($e)<45&&(ne.beat+=K*(5+ne.v*.35),ne.beat>=1&&(ne.beat-=1,ne.n=(ne.n||0)+1,I1(ne.n),ne.n%4===0&&o.puffs(H.set(Ct,0,l(ne.run)+1),1))),_t&&(!ne.met&&$e<20&&(ne.met=!0,Cp(),sr(1.1,.7,.5),o.count("tractor")),ne.met&&!q()&&ne.rear>9&&ne.run>(xl.from+xl.to)/2&&!ne.tooted&&pn(),(ne.next-=K)<0&&$e<15&&ne.left>0&&ne.v>3&&(ne.left--,ne.next=.95,o.treat(H.set(Ct+cn(Jt)*2.4,1.7,l(ne.run)+2.4),1),Du(),o.count("spill2")))}let pn=()=>{Tn.tooted=!0,Tn.rear=0,Cp(),sr(1.3,.8,.4),o.party(1.2),o.treat(H.set(c(Tn.run),2.6,l(Tn.run)),2),o.count("wheelie")},Pt=()=>ge.find(K=>K.q&&V(K.q)&&y()&&!p.has(K.q)&&(K.how==="go"||K.how==="stare")&&K.q.at-r.run>3&&(K.q.at-r.run)/u()<1.9&&gn(K.o)<6),U=M(),se=["bigBody","bigBodyFar"].map(K=>E(K,f,U)),ve=M(U),Se=[E("bigHead",f,ve),E("bigEyes",v,ve),E("bigLids",f,ve),E("bigHeadFar",f,ve)],Ie=E("bigTail",f,U),Rt=I("bigBody");ve.position.set(-10.8,14.6,1.6),Ie.position.set(9,14,0),ve.rotation.order="YXZ";let zt={shake:9,said:!1,tickle:!1};function Dt(K,me){let ne=rs.at-r.run,$e=yt.on&&j(rs.at);if(U.visible=Rt.visible=$e,!$e)return;let ce=$(rs),_t=l(rs.at),lt=V(rs)&&yt.lane&&y()&&!p.has(rs),we=Wa((26-gn(ne))/14)*(yt.lane===1?1:0);zt.shake+=K;let Ct=qa(-zt.shake*1.4)*cn(zt.shake*17);U.position.set(ce,0,_t),U.rotation.z=.022*Ct,U.scale.set(1,1+.008*cn(me*1.2)+.02*Ct,1),Rt.position.set(ce,.06,_t),se.forEach((ei,xn)=>{ei.visible=gn(ne)>95==!!xn}),Se[0].visible=gn(ne)<=95,Se[3].visible=!Se[0].visible,lt&&ne<62&&!zt.said&&(zt.said=!0,sr(.42,1)),o.mateHead(H);let Jt=H.x-(ce-10.8),hn=H.y-14.6,Wn=H.z-(_t+1.6),Un=qr(Ro(Jt,gn(Wn)+6),-.85,1),mi=qr(-Ro(hn,zp(Jt,Wn)),-.2,.62),kn=Co(3.5,K);ve.rotation.y+=((ne>-4?Un:.2)-ve.rotation.y)*kn,ve.rotation.x+=((ne>-4?mi*j1(.5,1,we):0)-ve.rotation.x)*kn,ve.rotation.z=.05*cn(me*1.1)+.05*Ct;let ni=cn(me*.8)>.985||zt.shake<.9;if(Se[1].visible=!ni,Se[2].visible=ni,Ie.rotation.z=(.1+.32*qa(-zt.shake*.6))*cn(me*(zt.shake<4?11:3)),lt&&ne<.4){p.add(rs);let ei=zt.tickle||!q();zt.shake=ei?0:2,ei?(o.treat(H.set(c(r.run)+r.o,6.6,l(r.run)-1),4),o.party(1.6),Vr(),sr(.5,1,.35),tt(14,c(r.run)+r.o,6.6,l(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(sr(.42,.8),o.count("under"))}}let Nt=14.6,ln=15,yn=8.75,Pn=.42,vt=6.4,Bn=E("swing",m),W=E("bigRotor",m),_e=E("dish",m),Le=I("swing"),et=E(d,xi(t,.7));W.rotation.order="YXZ",et.renderOrder=-3;let Oe=[55,115,180,245,305],ut=b(s.coin,_,Oe.length),ze={q:null,a:0,t:-1,got:0},an=Fu();function nn(K,me){let ne=Q()?he(gl,60)||fe(gl):null,$e=!!ne&&yt.on&&gn(ne.at-r.run)<h();for(let ei of[Bn,W,_e,Le,et,ut])ei.visible=$e;if(!$e){ze.q=null,r.fly=null;return}ze.q!==ne&&(ze={q:ne,a:yt.lane?0:1,t:-1,got:0});let ce=$(ne),_t=l(ne.at),lt=wr(ne.at,ne.lane*Jn(ne.at)),we=ne.at-r.run,Ct=je(ne),Jt=null;if(ze.t>=0){let ei=ze.a;ze.t+=K;let xn=Ls(1,ze.t/vt);for(ze.a=Va*(xn-.85*cn(Va*xn)/Va),ei<.35&&ze.a>=.35&&Ba(),ei<Ai&&ze.a>=Ai&&(za(),o.party(1.6));ze.got<Oe.length&&ze.a>Oe[ze.got]*Ai/180;){let _i=Oe[ze.got++]*Ai/180;o.treat(H.set(ce,lt+ln-(Nt-4.6)*Wi(_i),_t-(Nt-4.6)*cn(_i)),1)}xn>=1&&(ze.t=-1,ze.a=0,ze.done=!0,p.add(ne),Ps(),o.count("ride"))}else Ct?(ze.a+=(.035*cn(me*1.4)*Wa((gn(we)-9)/6)-ze.a)*Co(2.5,K),we<.14&&we>-2&&gn(ze.a)<.05&&(ze.t=0,xc(),o.party(1.2))):yt.lane!==ne.lane?ze.a=(ze.a+K*.45)%Va:(we<-5.5||we>9||!ze.done)&&(ze.a+=(Ai-ze.a)*Co(1.8,K));let hn=ze.a,Wn=ce,Un=lt+ln-Nt*Wi(hn),mi=_t-Nt*cn(hn);Bn.position.set(ce-yn,lt,_t),Bn.rotation.y=Ai/2,W.position.set(ce-yn+6,lt+ln,_t),W.rotation.set(0,Ai/2,Ai+hn),_e.position.set(Wn,Un,mi);let kn=Math.min(1.16,(Tr(...r.reach)-.1)/2.5);_e.scale.set(kn,1,kn),_e.rotation.set(.04*cn(me*2.3),hn,.05*cn(me*1.7)*(ze.t>=0?1:.3)),Le.position.set(ce-yn,.06,_t);let ni=Un-lt-.4;et.position.set(Wn-Yn[0]*ni*.35,.07,mi-Yn[2]*ni*.35),et.scale.set(7.2+ni*.05,1,7.2+ni*.05),ut.visible=!p.has(ne)&&yt.lane===ne.lane&&!X(),Oe.forEach((ei,xn)=>{let _i=ei*Ai/180,ji=xn<ze.got;O(ut,xn,ce,lt+ln-(Nt-4.6)*Wi(_i),_t-(Nt-4.6)*cn(_i),ji?0:1.1,void 0,void 0,0,me*2+xn)}),ut.instanceMatrix.needsUpdate=!0,V(ne)&&yt.lane&&(ze.t>=0||ze.done||Ct)&&gn(we)<6&&(Jt={y:ze.t>=0?Nt*(1-Wi(hn))+Pn:Pn*Wa((4.9-gn(we))/1.3),z:ze.t>=0?-Nt*cn(hn):0,on:ze.t>=0,flat:ze.t>=0?1:Wa((4.9-gn(we))/1.3),lean:an.set(0,1,0).applyQuaternion(_e.quaternion)}),r.fly=Jt}let je=K=>V(K)&&!!yt.lane&&y()&&!X()&&!p.has(K)&&r.stage==="go",sn=M(),it=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([K,me,ne])=>{let $e=E("curl",Et({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),sn);return $e.position.set(K,me,0),$e.scale.setScalar(ne),$e}),rn=E(d,xi(t,.7));rn.renderOrder=-3,rn.position.y=.07;let ht=E(s.hatBush,v),Gt={t:9},mn=null,wn=0;function ri(K,me){if(ht.visible=Gt.t<2,ht.visible){let lt=Gt.t+=K,we=Ls(1,lt/1.7);ht.position.set(Gt.x+Gt.s*4.5*we,Gt.y+5.5*lt-2.2*lt*lt,Gt.z+(4+9*lt)*lt),ht.rotation.set(lt*5,lt*7,lt*3),ht.scale.setScalar(Ls(1,(2-lt)*4))}let ne=o.sky().wind||0,$e=Q()&&yt.on&&yt.lane?he(u1,24):null,ce=$e&&gn($e.at-r.run)<100?mn&&mn.q===$e?mn:mn={q:$e,big:0,n:0,how:null,held:!1,lock:null,t:0}:mn=null,_t=ne*(.42+.2*cn(me*1.3)+.12*cn(me*3.1))-.05*cn(me*.9);if(sn.visible=rn.visible=!1,ce){let lt=($e.at-r.run)/u();if(y()&&!ce.how&&!p.has($e)){if(lt<3.6&&ce.n<1&&(ce.n=1,ce.big=.55,Np(.5,2.6)),lt<1.6&&ce.n===1&&(ce.n=2,ce.big=1.7,ce.t=0,ce.lock=qr(r.o+r.vo*.15,-6,6),Np(1,2)),ce.n===2&&lt<.02){p.add($e),o.mateHead(H);let Ct=gn(r.o-ce.lock)<2.9;o.woolly()&&(o.wool(!1),tt(46,c(r.run)+r.o,2,l(r.run),3.2,4.6,9),Du(),o.count("fleeced")),ce.how=X()?"pass":ce.held?"held":Ct?"blown":"miss",ce.how==="held"?(o.treat(H.setY(H.y+.8),3),o.party(1.2),Vr(),o.count("held")):ce.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),oa(),r.hat&&(ht.geometry=s[r.hat],Object.assign(Gt,{t:0,x:H.x,y:H.y,z:H.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else ce.how||(ce.n=0,ce.big=0);if(ce.n===2){ce.t+=K,ce.big=1.7*qa(-Tr(0,ce.t-1.7)*2.2),ce.t<2.2&&di()<K*14&&tt(1,c(r.run+20+di()*20)+(di()-.5)*22,1+di()*4,l(r.run+24+di()*14),1,1.2,26+di()*10);let Ct=ce.how?ce.d0=(ce.d0??0)-K*34:lt*(u()+22);sn.visible=rn.visible=Ct>-22&&Ct<60;let Jt=r.run+Ct,hn=Ls(1,ce.t*5);sn.position.set(c(Jt)+ce.lock,1.75+.15*cn(me*17),l(Jt)),sn.scale.setScalar(1.3*hn),it.forEach((Wn,Un)=>{Wn.rotation.z=-me*(9+Un*2)+Un}),rn.position.x=sn.position.x,rn.position.z=sn.position.z,rn.scale.set(5*hn,1,3.4*hn),di()<K*20&&tt(1,sn.position.x,1.6,sn.position.z,3,2,18)}_t=Tr(_t,ce.big*(1+.12*cn(me*11)))}wn+=(_t-wn)*Co(_t>wn?5:2.2,K),xt.uHeave.value.set(0,0,0,wn),o.mills(qr(Tr(ne*.7,wn*.8),0,1.4)),Nu(Q()?qr(ne*.6+(ce?ce.big*.35:0),0,1):0)}let pi=null;function Ri(){let K=g2.find(me=>r.run>me+2&&r.run<me+7);K&&K!==pi&&yt.lane===-1&&y()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(pi=K,o.hop(4.4),Fs(),o.party(.7),o.count("hop"))}function is(){if(!y()||r.stage!=="go"||!q())return null;if(Z&&!Z.how&&V(Z.q)&&yt.lane&&!p.has(Z.q)){let K=Z.q.at-r.run;if(K<44&&K>8)return{kind:"whistle"}}if(Tn.met&&!Tn.tooted&&Tn.v>3&&gn(Tn.run-r.run)<16)return{kind:"toot"};if(Pt())return{kind:"horn"};if(!zt.tickle&&V(rs)&&yt.lane&&!p.has(rs)){let K=(rs.at-r.run)/u();if(K<1.9&&K>.1)return{kind:"tickle",tb:K}}return mn&&!mn.how&&!mn.held&&mn.n>0&&!X()&&!p.has(mn.q)?{kind:"hold"}:null}function Bs(){let K=is();if(!K)return!1;if(o.count("fed"),K.kind==="whistle")N();else if(K.kind==="toot")Tf(),pn();else if(K.kind==="horn"){let me=Pt();p.add(me.q),me.how="over",me.hop=Tr(me.hop,.02),me.dir=me.o-r.o<0?-1:1,Tf(),o.party(1),o.treat(H.set($(me.q)+me.o,2.4,l(me.q.at)),2),o.count("toot")}else K.kind==="tickle"?(zt.tickle=!0,o.leap(Tr(.1,K.tb))):(mn.held=!0,Ml());return K.kind}let ms=()=>ze.t>=0,Hs={on:!1,p:Fu(),l:Fu()};return{root:x,meal:is,press:Bs,lead:nn,step(K,me){Ge.fill(0),be=0,k(me),ee(K),Ce(K,me),bt(K,me),Ve(K,me),Ft(me),Wt(K,me),Dt(K,me),ri(K,me),Ri(),Ae(K,me),en(K,me),rt(K),pt.forEach((ne,$e)=>{ne.count=Ge[$e],ne.visible=Ge[$e]>0,ne.instanceMatrix.needsUpdate=!0}),mt.count=be,mt.visible=be>0,mt.instanceMatrix.needsUpdate=!0},fresh(){x.visible=r.place===3,Z=mn=pi=null,Qe(),Yt();for(let K of ge)K.q=null;xe=!1,Mt=0,Tn={run:xl.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},zt={shake:9,said:!1,tickle:!1},ze={q:null,a:0,t:-1,got:0},B={cut:!1,done:!1},Gt.t=9,ht.visible=!1,wn=0,r.fly=null,o.wool(!1);for(let K of We)K.t=9;r.place===3?xt.uHeave.value.set(0,0,0,0):Nu(0)},solids(K){if(Z)for(let me of Z.crew)K(li(me.run)+Z.q.lane*Jn(me.run)+me.o,l(me.run),.8,me.y,me.y+1.62,Pe,me);for(let me of ge)me.q&&K(me.g.position.x,me.g.position.z,me.wom?.95:.72,me.y,me.y+(me.wom?1.5:3.3),Je,me,!0);if(Ye.visible){let{x:me,z:ne}=Ye.position,$e=Ye.rotation.y;K(me,ne,1.35,0,3.4,null,null,!0),K(me+cn($e)*2.6,ne+Wi($e)*2.6,1.15,0,2.6,null,null,!0)}},shift(K){for(let me of We)me.z+=K;Gt.z+=K},five:0,get holding(){return!!mn&&mn.held&&!mn.how},get tied(){return ms()||!!ze.q&&je(ze.q)&&gn(ze.q.at-r.run)<9},speed(K){if(ms())return 0;let me=ne=>{let $e=ne-r.run;$e>-2&&(K=Ls(K,Tr($e*1.5,$e<.12?0:.8)))};if(ze.q&&je(ze.q)&&me(gn(ze.a)<.12||ze.q.at-r.run<6?ze.q.at:ze.q.at-9),Z&&V(Z.q)&&yt.lane&&y()){let ne=Z.q.at-r.run;!Z.how&&!p.has(Z.q)&&ne<60?me(Z.q.at-17):Z.how==="leap"&&ne<20&&ne>-14?K=Ls(K,7.2):Z.how==="shoo"&&ne>4&&Z.crew.some($e=>$e.o<5)&&(K=Ls(K,1.5))}return K},edge(K,me,ne){if(ne(Mo,4,r.tall?4:4.8),ne(Is,8,3.3),me===yt.lane&&(ne(La,7,5.4),ne(Tn.run,4,5)),yt.lane===1&&ne(rs.at,8,3.8),yt.lane===-1)for(let $e of gl)me<0&&ne($e.at,5,4.4);return K},inner(K,me){let ne=Jn(me);return yt.lane&&K===-yt.lane&&ne>.8?qr(ne-7,1.4,8.8):8.8},drift(K){return ze.q&&je(ze.q)&&ze.q.at-r.run<24?0:r.run>Is-20&&r.run<Is+10?qr(K,-2.6,2.6):K},wander(K){return K*.8},gaze(K){let me=Z&&Z.how==="leap"&&Z.q.at+12>r.run||Q()&&yt.lane===1&&!r.back&&r.run>rs.at-75&&r.run<rs.at-6;return re+=((me?1:0)-re)*Co(2,K),re},headroom(){let K=(me,ne,$e)=>me-r.run<ne&&me-r.run>-$e;return K(Is,24,10)||K(Mo,14,3)||yt.lane&&(K(rs.at,20,12)&&rs.lane===yt.lane||ac.some(me=>me.lane===yt.lane&&K(me.at,44,14)))?0:1},low(){return Wa((r.run-Is+12)/8)*Wa((Is+24-r.run)/8)},busy(K,me){return gn(K-Is)<16||[rs,...ac,...u1].some(ne=>ne.lane===me&&K>ne.at-46&&K<ne.at+18)||Ue.some(ne=>(ne.lane||0)===me&&K>ne.at-24&&K<ne.at+8)},tight(K,me){return gn(K-Is)<11||gn(K-Mo)<3||[rs,...gl].some(ne=>ne.lane===me&&gn(K-ne.at)<11)||ac.some(ne=>ne.lane===me&&K>ne.at-18&&K<ne.at+17)},camera(K,me){if(!ms()&&!(Hs.on&&ze.done&&ze.q.at-r.run>-3))return Hs.on=!1,!1;Hs.on=!0;let ne=r.fly||{y:0,z:0},$e=$(ze.q),ce=l(ze.q.at);return K.set($e+18.5,5.4+.62*ne.y,ce+15.5+.35*ne.z),me.set($e-1.5,2.6+.8*ne.y,ce-1+.7*ne.z),!0},showAll(K){for(let me of x.children)me.visible=K;for(let me of S)me.frustumCulled=!K;if(K){x.visible=!0;for(let me of[...pt,...ke,mt,He,ut])me.count=1}},test:{roos:ge,get twins(){return te},set twins(K){te=K},get leaps(){return Ue},set leaps(K){Ue=K},get mob(){return Z},get huge(){return zt},get wheel(){return ze},get blow(){return mn},get shorn(){return B},get air(){return wn}}}}var si=dn*2+Or,Mc=[{at:Ql,side:-1},{at:Ql+dn,side:1}],Al=[{at:nr,sharks:1},{at:nr+dn,sharks:2}],Bp=[{at:Ko},{at:Ko+dn}],Ec=n=>n.place===3?yl.filter(e=>!e.lane||e.lane===yt.lane):Bp,Tc=n=>n.place?[]:Al,Af=1.7,V2=1,XT=8.5,YT=5,{min:Io,max:Ki,abs:$i,sin:Mn,cos:Ga,exp:Q1,atan2:$T,asin:JT,floor:Rf,PI:bs,random:Ar,sign:ZT}=Math,ws=(n,e,t)=>n<e?e:n>t?t:n,Xa=(n,e,t)=>n+(e-n)*t,ha=(n,e)=>1-Q1(-n*e),xr=n=>(n=ws(n,0,1),n*n*(3-2*n)),qi=(n=0,e=0,t=0)=>new de(n,e,t),W2=[[Mc[0],{...Mc[0],at:Ql-dn}],[Al[0],{...Al[0],at:nr-dn}]],q2=(n,e,t)=>n<e&&n>-t,Sc=()=>xt.uMist.value?dl+12:xt.uAloft.value?345:290;function G2({scene:n,M:e,geo:t,bigShadow:i,greenShadow:s,wildShadow:r,farmShadow:o,blob:c,G:l,ptr:h,camera:g,act:y}){let p=(W,_e,Le)=>{let et=new wt(t[W]||(t[W]=Bt(e[W])),_e);return et.name=W,et.frustumCulled=!1,Le.add(et),et},x=(W,_e=1,Le=hl,et=i,Oe=2)=>{let ut=Le[W]*_e,ze=new Yi(ut*2,ut*2,6,6),an=Object.keys(Le).indexOf(W),nn=ze.attributes.uv;ze.rotateX(-bs/2);for(let sn=0;sn<nn.count;sn++)nn.setXY(sn,(an%4+nn.getX(sn))/4,(Oe-1-Rf(an/4)+nn.getY(sn))/Oe);let je=new wt(ze,xi(et,.66));return je.position.y=.06,je.renderOrder=-4,je.frustumCulled=!1,n.add(je),je},v=(W,_e)=>l.back?W.findLast(Le=>Le.at<l.run+_e):W.find(Le=>l.run<Le.at+_e),T=W=>$i(W.at-l.run)<Sc(),f=()=>l.river?Oi:0,m=()=>l.f>0&&!(l.turn>0)&&!l.sky,_=()=>si-(l.sky?l.sky.stop:8.5),E=()=>l.sky?l.sky.chest:1,S=()=>l.sky?3.8:2.5,A=new Set,M=W=>_n(l.s+W-l.run),d=W=>-(l.s+W-l.run),b=W=>W.lane&&yt.on?Kl(W.at,W.lane):M(W.at),L=()=>l.place===3?Tn:Nn,R=Et({lump:.5,freq:.2,round:!0}),I=Et({lump:.4,freq:.6,round:!0}),D=(W,_e,Le,et,Oe,ut,ze)=>{let an=new It,nn=new It,je=[qi(),qi(),qi(),qi()];n.add(an),p(W,R,an),p(_e,Et({lump:.5,freq:.2,round:!0,neck:je}),an),nn.rotation.order="YXZ",nn.scale.setScalar(ut),an.add(nn),p(Le,I,nn);let sn=p(et,I,nn),it=p("hatBush",I,nn);return sn.position.set(...Oe),it.visible=!1,{root:an,head:nn,jaw:sn,snack:it,bend:je,shades:ze}},P=x("snapPot",1,Wh,s,4),C=[D("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[x("dinoLeft"),x("dinoRight")]),D("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[P,P])],F=new Yi(1,1);F.rotateX(-bs/2);let Y=new wt(F,xi(c,.85));Y.renderOrder=-3,Y.frustumCulled=!1,n.add(Y);let H=qi(),q=qi(),z=qi(),O=qi(),$=qi(),V=null,Q=Et({lump:.45,freq:.3,round:!0,stiff:!0}),X=[["signDino",hl,i,2],["signBee",Wh,s,4],["signCroc",Jl,r,4]].map(([W,_e,Le,et])=>{let Oe=p(W,Q,n);return Oe.geometry.boundingSphere.radius+=18,[Oe,x(W,1,_e,Le,et)]}),he=()=>X.forEach((W,_e)=>{let Le=_e===l.place&&$i(dr-l.run)<Sc();for(let et of W)et.visible=Le,Le&&(et.position.x=M(dr),et.position.z=d(dr),et===W[1]&&(et.position.y=.06+f()))});function fe(W,_e){if(l.place>1){for(let we of C){we.root.visible=!1;for(let Ct of we.shades)Ct.visible=!1}Y.visible=!1,V=null;return}let Le=l.place===1,et=C[l.place],Oe=et.root,ut=et.head,{jaw:ze,snack:an,bend:nn}=et,je=C[1-l.place];je.root.visible=!1;for(let we of je.shades)we.visible=!1;let sn=l.mode==="title",it=sn?W2[0].find(we=>q2(we.at-l.run,80,Sc())):v(Mc,34);Oe.visible=!!it&&T(it);let rn=!sn&&!l.tall&&m()&&!(it&&A.has(it));if(et.shades.forEach((we,Ct)=>{we.visible=Oe.visible&&(Le||(it.side<0?Ct===0:Ct===1))}),Y.visible=Oe.visible,!Oe.visible){V=null;return}let ht=it.side,Gt=M(it.at)+ht*10.6,mn=d(it.at+2.6),wn=M(it.at);(!V||V.d!==it)&&(V={d:it,t:99,how:null,lock:null},H.set(wn+ht*6.5,7.2,d(it.at-1)),an.visible=!1),Oe.position.set(Gt,Le?0:.06*Mn(_e*1.7),mn),Oe.rotation.y=Nv[ht>0?0:1],et.shades.forEach(we=>{we.position.x=Gt,we.position.z=mn});let ri=(it.at+1.3-l.run)/Ki(l.speed,4);y.mateHead($);let pi=3,Ri=Le?.16+.14*Ki(0,Mn(_e*2.2)):.08+.05*Mn(_e*2),is=Le?.1*Mn(_e*1.6):0;if(q.set(wn+ht*(6.2+.7*Mn(_e*.9)),7.1+.35*Mn(_e*1.3),d(it.at-1)),z.copy($),!sn&&l.bot.up&&ri<.45&&ri>-.5&&!V.high&&(V.high=!0,y.five(ht),y.treat(H,3),y.party(1.2),y.count("high5")),!sn&&l.tall){let we=xr((26-(it.at-l.run))/14)*xr((l.run-it.at+24)/6+1);ri<2.6&&!V.said&&(V.said=!0,(Le?Ml:_f)()),z.set(M(l.run+3)+l.o,4,d(l.run+3));let Ct=ht*(M(l.run)+l.o-wn),Jt=xr((Ct-.4)/4);q.lerp(O.set(wn+ht*Ki(5.6,Ct+5.6),4.9+.25*Mn(_e*5)+2.4*Jt,d(it.at-1)),we),pi=4.5,Ri+=.3*we*$i(Mn(_e*6)),is=.12*we*Mn(_e*7)}else if(!rn&&!V.how)V.lock=null,V.said=!1,!sn&&$i(it.at-l.run)<30&&(Ri+=.12*Ki(0,Mn(_e*5)),is+=.1*Mn(_e*3));else if(!V.how){let we=Ct=>ht*ws(ht*Ct,0,4.5);if(ri<2.7&&ri>.72)V.said||(V.said=!0,(Le?Ml:_f)()),q.set(wn+we(l.o)+ht*.5,5.3+.2*Mn(_e*6),d(it.at-.6)),pi=4.5,Ri=.35+.15*Mn(_e*7);else if(ri<=.72){V.lock===null&&(V.lock=we(l.o+l.vo*.12),V.rear=0),V.rear+=W,Ri=.85;let Ct=$i(l.o-V.lock),Jt=Le&&l.hat?Ct<2.9?"hat":"miss":Ct<1.3?"hit":Ct<2.9&&l.hat?"hat":"miss";ri>.42?(q.set(wn+V.lock+ht*.8,6.4,d(it.at-.2)),pi=9):(pi=13,ri>.14||Jt==="miss"?q.set(wn+V.lock,Jt==="miss"?1.9:4.6,d(it.at)-.5):(q.copy($),q.x+=ht*.5,q.y+=Jt==="hat"?1.75:2,q.z-=.7),z.set(q.x,q.y-3,q.z+1.2)),Jt==="hat"&&ri<.26&&H.lerp(O.copy($).add(u[l.place]),xr(1-ri/.26)),ri<.09&&Jt==="hat"&&(Ri=.1),ri<=0&&j(it,Jt)}}if(V.how){V.t+=W;let we=V.t;if(V.how==="hat"&&we<2.3){q.set(wn+ht*Xa(1.5,3.2,xr(we)),Xa(4.2,5.4,xr(we*1.4)),d(Io(it.at+5.5,l.run+1.5+we*1.6))),pi=6,z.copy(g.position),Ri=we<.35?.1:.25+.25*Mn(we*20),is=.12*Mn(we*10);let Ct=we<1.6?1-Rf(Ki(0,we-.4)/.32)*.16:Ki(0,1-(we-1.6)*5);an.visible=Ct>.02,an.scale.setScalar(Ki(Ct,.01));let Jt=-1.15+.2*Mn(we*20),hn=.8*Ct;an.position.set(0,-.2-hn*Ga(Jt),-1.75-.35*Ct-hn*Mn(Jt)),an.rotation.set(Jt,0,0)}else if(V.how==="fed"&&we<3.6){let Ct=we-V.wait;q.set(wn+ht*4.2,5.1+(Ct>0?.25*Mn(Ct*9):0),d(it.at+.4)),pi=7,z.copy(Ct<0&&Pt?Pt.p:$),Ri=Ct<0?.95:Ct<.18?.06:Ct<2?.22+.24*Mn(Ct*20):.16,is=Ct>2?.22*Mn(Ct*10):.06*Mn(Ct*10),Ct>=0&&!V.ate&&(V.ate=!0,y.treat(H,3),y.party(1.2));let Jt=Ct<0?0:1-Rf(Ki(0,Ct-.25)/.36)*.24;an.visible=Jt>.05,an.scale.setScalar(Ki(Jt,.01)*1.05),an.position.set(0,-.14,-1.42),an.rotation.set(.1,0,.1*Mn(Ct*20))}else V.how==="miss"&&we<1.2?(q.set(wn+V.lock+ht*.4*xr(we*2),we<.45?1.8:3.4,d(it.at)-.5),pi=8,z.set(q.x,we<.45?-1.5:1.5,q.z+2),is=we>.45?.5*Mn(we*24):0,Ri=.05+(we>.45?.2:0)):V.how==="hit"&&we<1.2?(q.set(wn+ht*3,5.6,d(it.at+2)),pi=7,Ri=.2+.2*$i(Mn(we*14))):an.visible=!1}if(H.lerp(q,ha(pi,W)),H.y=Ki(H.y,.7),!sn&&l.tall&&$i(H.z-d(l.run))<6.5){let we=M(l.run)+l.o+ht*5.2;ht*(H.x-we)<0&&(H.x=we)}Oe.updateMatrixWorld(),O.copy(H),Oe.worldToLocal(O),ut.position.copy(O);let Bs=O.x,ms=O.y,Hs=O.z;O.copy(z),Oe.worldToLocal(O),O.x-=Bs,O.y-=ms,O.z-=Hs,O.normalize();let K=ws($T(-O.x,-O.z),-1.5,1.5)*.8,me=ws(JT(ws(O.y,-1,1)),-1.2,.4),ne=ha(10,W);ut.rotation.y+=(K+is-ut.rotation.y)*ne,ut.rotation.x+=(me-ut.rotation.x)*ne,ut.rotation.z=is*.6,ze.rotation.x+=(-Ri-ze.rotation.x)*ha(22,W),nn[0].set(0,Le?2.7:3.55,Le?0:.1),nn[3].set(Bs,ms,Hs);let $e=ut.rotation.y,ce=ut.rotation.x;nn[2].set(Bs+Mn($e)*2.2*Ga(ce),ms+Ki(.5,-Mn(ce)*2.4+.5),Hs+Ga($e)*2.2*Ga(ce)),Le?nn[1].set(Bs*.05+.35*Mn(_e*1.3),7.2,Hs*.05):nn[1].set(Bs*.12,Ki(6.6,Xa(6.6,ms+.6,.35)),-2.9);let _t=H.y/Yn[1]*.6,lt=ws(3.8-H.y*.2,1.8,3.6);Y.position.set(H.x-Yn[0]*_t,.07,H.z-Yn[2]*_t),Y.scale.set(lt,1,lt)}let u=[qi(0,1.75,-.7),qi(0,1.75,-.7)];function j(W,_e){A.add(W),V.how=_e,V.t=0,Tp(),_e==="hat"?(C[l.place].snack.geometry=t[l.hat],l.hat=null,l.lost=!0,l.shock=2,y.slow(2.6,1.9),Ap(),y.count("hat")):_e==="hit"?(y.hop(5),l.shock=1.2,y.slow(6,.7),y.spill(),y.count("hit")):(y.puffs(O.set(M(W.at)+V.lock,.3,d(W.at)),9),Ps(),y.count("miss"))}let Be=-3.4,He=Et({lump:.6,freq:.5,round:!0}),We=Et({lump:.5,freq:.35,round:!0}),tt=[0,1].map(()=>{let W=new It;p("shark",We,W),n.add(W);let _e=p("foam",He,n);return W.rotation.order="YXZ",{g:W,f:_e,o:4,dir:1,y:Be,vy:0,v:0,turn:-bs/2,pitch:0,froth:0,duck:null,duckT:0}}),rt=2.25,pt=1.75,mt=.02,Ge=-.16,be=null,Ee=new Set;function at(W,_e){if(l.place){for(let je of tt)je.g.visible&&(je.g.visible=je.f.visible=!1,je.y=Be,je.vy=je.froth=je.pitch=0,je.duck=null);return!1}let Le=Ki(0,f()-.075),et=l.mode==="title",Oe=et?W2[1].find(je=>q2(je.at-l.run,100,170)):v(Al,26),ut=Al.indexOf(Oe),ze=Oe&&$i(Oe.at-l.run)<100,an=Oe&&A.has(Oe)?Oe.side||1:0,nn=!1;if(tt.forEach((je,sn)=>{if(je.g.visible=!!ze&&sn<Oe.sharks,je.f.visible=je.g.visible,!je.g.visible){je.y=Be,je.vy=je.froth=je.pitch=0,je.duck=null;return}let it=Oe.sharks>1?sn?1.7:-5.6:-5.2,rn=Oe.sharks>1?sn?5.6:-1.7:5.2,ht=(Oe.at-l.run)*l.f,Gt=be&&be.k===je,mn=Xa(it,rn,.5+.5*Mn(_e*.8+sn*2.2)),wn=3.4;ht<-3&&(mn=ws(mn,it,rn)),an?(mn=an*(Oe.sharks>1&&an>0==(sn===0)?5.2:7.9),wn=7.5):!et&&ht<40&&ht>-1&&(l.mode==="collect"?mn=l.plan.cut===ut&&sn===0?ws(l.o,it,rn):Oe.sharks>1?sn?rn:it:l.dodge>0?it+1:rn-1:(mn=ws(l.o,it,rn),wn=Oe.sharks>1?2:2.4));let ri=ws((mn-je.o)*3,-wn,wn);je.v+=(ri-je.v)*ha(5,W),Gt||(je.o+=je.v*W),$i(je.v)>.7&&(je.dir=ZT(je.v)),!et&&!je.duck&&!(an&&$i(je.o-l.o)>2.7)&&ht>-2&&(ht<9||(ht-2.6)/Ki(l.speed,4)<1.15)?(je.duck=Oe,je.duckT=0):je.duck&&(je.duck!==Oe||ht<-12||an&&$i(je.o-l.o)>3.2)&&(je.duck=null);let pi=Oe.at,Ri=0,is=je.y;if(Gt){let ne=be.t;Ri=xr((ne-.12)/.6)*(1-xr((ne-1.6)/.55)),je.y=Xa(Be,Ge+.05*Mn(ne*21),Ri),je.vy=0,pi=l.run+mt,je.dir=1,je.turn=-bs/2,je.v=0,je.o=l.o-.2+.45*Ri*Mn(ne*10.5)}else{let ne=je.duckT;je.duck&&(je.duckT+=W);let $e=je.duck?ne<.18?-.6:Be:an?-1+.8*$i(Mn(_e*5+sn*1.4)):-1.45+.65*Mn(_e*3.2+sn*2.6);je.vy+=(($e-je.y)*42-13*je.vy)*W,je.y+=je.vy*W}let Bs=-2.75,ms=M(pi)+je.o;(is-Bs)*(je.y-Bs)<0&&y.drops(O.set(ms,.2,d(pi)),9,2.4),je.pitch+=(ws((je.y-is)/Ki(W,.001)*.1,-.55,.4)+Ri*(.07+.045*Mn(be?be.t*10.5+1.2:0))-je.pitch)*ha(9,W);let Hs=je.dir>0?-bs/2:bs/2;je.turn+=ws((Hs-je.turn)*6,-4.5,4.5)*W,je.g.position.set(ms,je.y+Le,d(pi)),je.g.rotation.set(je.pitch,je.turn+(Gt?0:.12*Mn(_e*7+sn)),Gt?0:.08*Mn(_e*3.1));let K=Gt?Ri>.1?1:0:je.duck?je.duckT<.3?1.15:ht>4.5?.55:0:1;je.froth+=(K-je.froth)*ha(Gt?7:9,W);let me=je.froth;if(je.f.visible=me>.02,je.f.position.set(ms,.06+Le,d(pi)),je.f.rotation.y=je.turn,je.f.scale.set(me*(1+.08*Mn(_e*9)),me*(1+.25*Mn(_e*7+sn)),me*(1+.05*Mn(_e*8+1))),je.drip=(je.drip||0)-W,je.drip<0&&je.y>-2.2&&(je.drip=.07,y.drops(O.set(ms+(Ar()-.5)*1.4,.15,d(pi)+(Ar()-.5)*.5),1,1.6,!0)),!et&&!be&&!Ee.has(ut)&&m()&&l.run>=Oe.at-.25&&sn===Oe.sharks-1){Ee.add(ut);let ne=!an&&l.run<Oe.at+3&&tt.slice(0,Oe.sharks).find($e=>$i($e.o-l.o)<1.65);ne&&!l.tall&&!l.whole?(be={k:ne,t:0},Rp(),y.slow(1.3,2.4),l.shock=2.6,y.count("cut")):y.count("swim")}}),Oe&&$i(Oe.at-l.run)<10&&(nn=!0),be){let je=be.t;be.t+=W;let sn=be.t;for(let it of[.65,1.1,1.55])je<it&&sn>=it&&Rp();je<.7&&sn>=.7&&y.spill(),je<rt&&sn>=rt&&yc(),l.gap=sn<rt?pt*xr((sn-.02)/.3)+.03*Mn(sn*40):pt*(1-xr((sn-rt)/.16))-.14*Mn(ws((sn-rt-.16)/.3,0,1)*bs),je<rt+.16&&sn>=rt+.16&&(y.hop(3.6),y.drops(O.set(M(l.run)+l.o,.3,d(l.run)),14,4)),sn>rt+.6&&(be=null,l.gap=0)}return nn&&!l.sky&&!l.river}let Ne=new It;n.add(Ne);let Ae=Et({lump:.45,freq:.4,round:!0}),ke=["stall","stallFar"].map(W=>{let _e=p(W,Ae,Ne);return _e.scale.setScalar(V2),_e});for(let W of dc)t[W+"Far"]=Bt(e[W+"Far"]);let nt=x("stall",V2),te=1.382,Ut=-.16,Yt=new WeakMap,en=["hatBush","hatCow"],Ze=(W,_e)=>{if(Yt.has(W))return Yt.get(W);let Le=W.attributes.position,et=Ga(Ut),Oe=Mn(Ut),ut=9,ze=-9,an=0;for(let je of new Set(W.index.array)){let sn=Le.getX(je),it=Le.getY(je),rn=Le.getZ(je);if(ze=Ki(ze,it),an=Ki(an,$i(sn),$i(rn)),!(_e&&Math.hypot(sn,rn)<.62))for(let ht of[bs-.2,bs,bs+.2])ut=Io(ut,it*et-(rn*Ga(ht)-sn*Mn(ht))*Oe)}let nn={low:ut,wide:an,mid:(ut+ze)/2,up:ws(.98-(ze-ut),.05,.3)};return Yt.set(W,nn),nn},qe=new WeakMap,Me=W=>{let _e=t[W];if(W!=="hatPirate")return _e;if(qe.has(_e))return qe.get(_e);let Le=_e.attributes.position,et=_e.attributes.col,Oe=_e.index.array,ut=nn=>Le.getY(nn)<.53&&et.getX(nn)<.32&&et.getY(nn)<.32,ze=[];for(let nn=0;nn<Oe.length;nn+=3)ut(Oe[nn])&&ut(Oe[nn+1])&&ut(Oe[nn+2])||ze.push(Oe[nn],Oe[nn+1],Oe[nn+2]);let an=_e.clone();return an.setIndex(ze),qe.set(_e,an),an},Fe=dc.slice(0,3).map((W,_e)=>{let Le=p(W,I,Ne);Le.renderOrder=2;let et=new wt(F,xi(c,.62));return et.renderOrder=1,et.frustumCulled=!1,Ne.add(et),{n:W,m:Le,dark:et,up:0,x:(_e-1)*1.42}}),k=null,a=null,ue=()=>{let W=Fe.map(Le=>Le.n),_e=y.stock().filter(Le=>!W.includes(Le)&&Le!==l.hat);Fe.forEach(Le=>{Le.n=_e.splice(Rf(Ar()*_e.length),1)[0]})},B=p("hatBush",I,n);B.visible=!1;function ee(W,_e){let Le=v(Ec(l),30);if((Le!==a||!y.stock().includes(Fe[0].n))&&(a=Le,Le&&ue()),Ne.visible=nt.visible=l.mode!=="title"&&!!Le&&T(Le),!Ne.visible)return;Ne.position.set(b(Le)+XT,0,d(Le.at)),nt.position.x=Ne.position.x,nt.position.z=Ne.position.z;let et=$i(Le.at-l.run)>60;ke.forEach((ut,ze)=>{ut.visible=et===!!ze}),l.stage==="go"&&l.lost&&!k&&m()&&Le.at+1-l.run<.4&&Le.at+1-l.run>-3&&(k={q:Le,t:0,pick:1,done:-1,cost:Io(YT,At.coins)},l.stage="shop",document.body.classList.add("shop"),y.price(k.cost));let Oe=k&&k.done<0;if(k&&(k.t+=W),Oe&&h.seen){let ut=ae();ut>=0&&(k.pick=ut)}if(Fe.forEach((ut,ze)=>{let an=Oe&&k.pick===ze;ut.up+=((an?1:0)-ut.up)*ha(12,W);let nn=Ze(ut.m.geometry=Me(ut.n),en.includes(ut.n));ut.low=te-nn.low,ut.mid=nn.mid;let je=nn.wide*2.5*(1-.35*ut.up);ut.dark.position.set(ut.x+.05,te+.01,.1),ut.dark.scale.set(je,1,je*.9),ut.dark.visible=ut.m.visible=!(k&&k.done>=0&&k.pick===ze),et&&(ut.m.geometry=t[ut.n+"Far"]),ut.m.position.set(ut.x,ut.low+ut.up*nn.up*(1+.45*$i(Mn(_e*5))),.12+ut.up*.4),ut.m.rotation.set(Ut,bs+Xa(.2*Mn(_e+ze),.55*Mn(_e*3),ut.up),0)}),k&&k.done>=0){let ut=k.done;k.done+=W;let ze=ws((k.done-.35)/.7,0,1);y.mateHead($,!0);let an=Fe[k.pick];ze<1?(B.visible=!0,O.set(Ne.position.x+an.x,1.3,Ne.position.z+.12).lerp($,xr(ze)),O.y+=Mn(ze*bs)*2.6,B.position.copy(O),B.rotation.set(0,bs+xr(ze)*bs*5,0)):(B.visible=!1,l.hat||(l.hat=an.n,l.lost=!1,y.party(1.4),Iu(6))),k.done>1.9&&(k=null,l.stage="go",document.body.classList.remove("shop"))}}let ae=()=>{let W=-1,_e=.34;return Fe.forEach((Le,et)=>{Le.m.getWorldPosition(O),O.y+=(Le.mid||.6)+Zh(O.x,O.z,g.position),O.project(g);let Oe=Math.hypot((O.x-h.x)*g.aspect,O.y-h.y);Oe<_e&&(_e=Oe,W=et)}),W},le=new It,Z=new It;n.add(le),le.scale.setScalar(Af),le.add(Z),Z.position.set(0,1.4,-1);let re=p("chestBase",Et({lump:.45,freq:.5,round:!0}),le);re.geometry.computeBoundingBox();let Ce=re.geometry.boundingBox.max.x*Af,Pe=re.geometry.boundingBox.max.z*Af;p("chestLid",re.material,Z);let N=p("chestBaseFar",re.material,le),ge=p("chestLidFar",re.material,Z),De=Z.children[0],Ue=x("chest",Af),Je=["#46a04a","#7dbb3c","#2f8a6b"],Qe=[["flowerPink","flowerPurple","flowerBlue"].map(W=>Bt(e[W])),Je.map(W=>Bt(zr(e.jungleLeaf,"jungle",W))),[0,1,2].map(()=>Bt(e.lamb)),[0,1,2].map(()=>Bt(e.cog))],dt=9,Xe=9,qt=Qe[0].map(W=>{let _e=new xs(W,Et({lump:.4,freq:.8,glow:.05}),Xe);return _e.frustumCulled=!1,n.add(_e),_e}),bt=new xs(F,xi(c,.78),Xe*3);bt.renderOrder=-3,bt.frustumCulled=!1,n.add(bt);let ct=[-1.35,-1.35,0,-1.48],Vt=[e.flowerPink,e.jungleLeaf,null,e.cog].map((W,_e)=>W&&Array.from({length:9},(Le,et)=>{let Oe=Ga(ct[_e]*et/8),ut=Mn(ct[_e]*et/8),ze=0;for(let an=0;an<W.n;an++)ze=Ki(ze,Math.hypot(W.pos[an*3],W.pos[an*3+1])*Oe+W.pos[an*3+2]*ut);return ze})),un=W=>{let _e=ws(W,0,1)*8,Le=Io(7,Rf(_e));return Xa(Vt[l.place][Le],Vt[l.place][Le+1],_e-Le)},Dn=[],xe=W=>{let _e=E(),Le=.7*W.k*_e;return Ki(...[[0,0],[Le,0],[-Le,0],[0,Le],[0,-Le]].map(([et,Oe])=>y.under(si-W.z*_e-Oe,M(si)+W.x*_e+et)))/_e},Ve=(W,_e)=>{if(l.place!==2)return 0;let Le=E();W*=Le,_e*=Le;let et=Ki($i(W)/5.4,_e/2.9),Oe=1-xr((et-.82)/.26);return(K1*Oe-(l.river?.26*(1-Oe):0))/Le},Te=9,Re={t:0,lid:0,vl:0,hopT:9},gt=new $n,Mt=new oi,Ft=new Ts,Ye=qi();function tn(W,_e){for(let Le=0;Le<W;Le++)Dn.push({yaw:bs+(Ar()-.5)*2.4,x:(Ar()-.5)*2.6,y:2.4+l.high/E(),z:(Ar()-.5)*1.2,vx:(Ar()-.5)*8,vy:_e+Ar()*4.5,vz:(Ar()-.35)*6,r:Ar()*6,w:(Ar()-.5)*9,k:(.55+Ar()*.45)*(l.place===2?1.5:1),t:0});for(;Dn.length>Xe*3;)Dn.shift()}function Kt(W,_e){let Le=l.mode!=="title"&&si-l.run<Sc();le.visible=Ue.visible=Le;for(let it of[...qt,bt])it.visible=Le&&Dn.length>0;if(!Le)return;N.visible=ge.visible=si-l.run>70,re.visible=De.visible=!N.visible,l.stage==="gone"&&y.travel();let et=M(si),Oe=d(si);Re.t+=W,Re.hopT+=W,Te+=W,l.chestT=Re.t;let ut=l.place===2,ze=E(),an=S();le.scale.setScalar(Af*ze),l.stage==="go"&&l.run>=_()-.4&&(l.stage="chest",Re.t=0,document.body.classList.add("chest"),za());let nn=0,je=0,sn=0;if(l.stage==="chest"){let it=Re.t%1.5;je=it<.5?.45*Mn(it/.5*bs):0,sn=it<.5?.05*Mn(it*38):0,nn=it<.5?.12*Mn(it/.5*bs):0}if(l.stage==="open"&&(nn=1.95,Re.t>(ut?3.3:Re.show||1.5)&&(l.stage="end",Re.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),y.ended())),l.stage==="end"&&(nn=1.95),l.stage==="leap"&&(nn=Re.t>an+.05?0:1.95,Re.t>an*.6&&!Re.stuck&&(Re.stuck=!0,yc(),y.party(.9)),Re.t>an+.05&&!Re.shut&&(Re.shut=!0,Re.hopT=0,Ps(),za(),tn(ut?3:12,5)),Re.t>an+1.4)){l.stage="gone";return}Re.hopT<.45&&(je=.7*Mn(Re.hopT/.45*bs),sn=.07*Mn(Re.hopT*40)),Re.vl+=((nn-Re.lid)*160-Re.vl*13)*W,Re.lid=Ki(0,Re.lid+Re.vl*W),Z.rotation.x=-Re.lid,le.position.set(et,je*ze+l.high,Oe),le.rotation.z=sn,Ue.position.set(et,.06+l.high,Oe),Ue.scale.setScalar((ut?.62:1)*ze),Dn.forEach(it=>{it.t+=W,it.bed=ut?0:xe(it);let rn=it.low=ut?Ve(it.x,it.z):it.bed+un(1)*it.k;it.y<rn&&!it.vy&&(it.y=rn),ut&&it.y<=rn+.01&&it.vy<=0&&Ar()<W*.55&&(it.vy=3.4,it.turn=(Ar()-.5)*2),it.turn&&(it.yaw+=it.turn*W*2,it.y<=rn&&(it.turn=0)),(it.y>rn||it.vy>0)&&(it.vy-=12*W,it.x+=it.vx*W,it.y+=it.vy*W,it.z+=it.vz*W,it.r+=it.w*W,it.y<rn&&(it.y=rn,it.vy=it.vy<-3?-it.vy*.35:0,it.vx*=.5,it.vz*=.5,it.vy||(it.vx=it.vz=0)))}),Dn.forEach((it,rn)=>{if(it.vy>0)return;let ht=.8*it.k,Gt=ha(7,W);for(let ri=0;ri<rn;ri++){let pi=Dn[ri];if(pi.vy>0)continue;let Ri=it.x-pi.x,is=it.z-pi.z,Bs=ht+.8*pi.k,ms=Math.hypot(Ri,is)||.01;if(ms>=Bs)continue;let Hs=(Bs-ms)/ms*.5*Gt;Ri=(Ri||.01)*Hs,is*=Hs,it.x+=Ri,it.z+=is,pi.x-=Ri,pi.z-=is}let mn=Ce+ht-$i(it.x),wn=Pe+ht-$i(it.z);if(mn>0&&wn>0&&(mn<wn?it.x+=(it.x<0?-mn:mn)*Gt*1.6:it.z+=(it.z<0?-wn:wn)*Gt*1.6),ut&&!l.sky&&l.stage!=="leap"){let ri=it.x-l.o,pi=it.z-(si-l.run),Ri=1.3+ht-$i(ri),is=3+ht-$i(pi);Ri>0&&is>0&&(it.x+=(ri<0?-Ri:Ri)*Gt*1.6)}}),qt.forEach((it,rn)=>{for(let ht=0;ht<Xe;ht++){let Gt=Dn[ht*3+rn];if(!Gt)gt.makeScale(0,0,0);else{let ri=ut?Gt.landed=Gt.landed||Gt.y<Ve(Gt.x,Gt.z)+.02:Gt.vy<=0&&Gt.y<Gt.low+.9*Gt.k?1:0;Gt.flat=(Gt.flat||0)+(ri-(Gt.flat||0))*ha(8,W),gt.compose(O.set(et+Gt.x*ze,(ut?Gt.y:Ki(Gt.y,Gt.bed+un(Gt.flat)*Gt.k))*ze,Oe+Gt.z*ze),ut?Mt.setFromEuler(Ft.set(Mn(Gt.r)*.9*(1-Gt.flat),Gt.yaw,Ga(Gt.r)*.9*(1-Gt.flat))):Mt.setFromEuler(Ft.set(ct[l.place]*Gt.flat,0,Gt.r)),Ye.setScalar(Gt.k*ze*Io(1,Gt.t*6)))}it.setMatrixAt(ht,gt);let mn=Gt&&!ut?ws(1-(O.y/ze-Gt.bed-.3)/3,0,1):0,wn=mn*ze*(Gt?Gt.k*(2.4+1.9*mn):0);gt.makeScale(wn,1,wn),mn&&gt.setPosition(et+(Gt.x-.14*Gt.k)*ze,Gt.bed*ze+.03,Oe+(Gt.z+.06)*ze),bt.setMatrixAt(ht*3+rn,gt)}it.instanceMatrix.needsUpdate=!0}),bt.instanceMatrix.needsUpdate=!0}let bn=[[qi(4.4,8.4,24),qi(0,3.5,-4)],[qi(7.4,7,8.5),qi(3.9,5.7,-18)],[qi(7.6,8.4,30),qi(-.6,4.3,-2)]],Tt=[[qi(50,26,58),qi(-4,10,19)],[qi(54,27,66),qi(-4,8.5,21)],[qi(52,25,72),qi(-3,19,9)]],$t={on:!1,p:qi(),l:qi()},zn=0,vn=U2({scene:n,M:e,blob:c,G:l,act:y,X:M,Z:d,seen:Sc,camera:g,next:v,onward:m,met:A}),Nn=z2({scene:n,M:e,blob:c,sheet:r,geo:t,G:l,act:y,X:M,Z:d,seen:Sc,camera:g,next:v,onward:m,met:A}),Tn=H2({scene:n,M:e,blob:c,sheet:o,geo:t,G:l,act:y,X:M,Z:d,seen:Sc,camera:g,onward:m,met:A}),Wt={snag:p("snag",I,n),fish:p("fish",I,n),flower:p("flowerPink",I,n)},pn=3.2;for(let W in Wt)Wt[W].visible=!1;let Pt=null,U=0,se=null,ve=qi(),Se=qi(),Ie=()=>{if(l.place>1||!m()||l.stage!=="go"||l.mode!=="collect"||l.tall||be||Pt)return null;let W=Ki(l.speed,4),_e=V&&!V.how&&!A.has(V.d)&&C[l.place].root.visible?V.d:null,Le=_e?(_e.at+1.3-l.run)/W:9;if(Le<pn&&Le>.1)return{food:"snag",long:Io(.55,Ki(.12,Le*.7)),who:_e};if(l.place){let ut=vn.hungry(pn);return ut?{food:"flower",long:.5,who:ut}:null}let et=Al.find(ut=>l.run<ut.at),Oe=et?(et.at-l.run)/W:9;return et&&!A.has(et)&&Oe<pn+.4&&Oe>.35?{food:"fish",long:.75,who:et}:null};function Rt(){if(l.place>1)return L().press();let W=Ie();return W?(y.hand(ve),Pt={...W,t:0,from:ve.clone(),p:ve.clone(),done:!1},A.add(W.who),Sf(),y.count("fed"),W.food==="snag"?(V.how="fed",V.t=0,V.ate=!1,V.wait=W.long,C[l.place].snack.geometry=t.snag):W.food==="flower"?vn.feed(W.long):W.who.side=l.o>0?-1:1,!0):!1}function zt(W,_e){let Le=Ie();U+=((Le?1:0)-U)*ha(14,W),l.hold=!!Le,l.five=l.place>1?L().five:0,l.brace=l.place>1&&L().holding,Le&&(se=Le.food);for(let ze in Wt)Wt[ze].visible=!1;if(y.hand(ve),se&&U>.03&&!Pt){let ze=Wt[se];ze.visible=!0,ze.scale.setScalar(.72*U),ze.position.set(ve.x,ve.y+(se==="flower"?.5:se==="fish"?.42:.22)*U+.06*Mn(_e*9),ve.z),ze.rotation.set(se==="fish"?1.2:0,se==="fish"?0:.3,(se==="fish"?.35:.16)*Mn(_e*(se==="fish"?24:9)))}if(!Pt)return;let et=Wt[Pt.food],Oe=C[l.place].head;Pt.t+=W;let ut=Io(1,Pt.t/Pt.long);Pt.food==="snag"?(q.set(0,-.14,-1.42),Oe.updateWorldMatrix(!0,!1),Oe.localToWorld(q)):Pt.food==="flower"?vn.mouth(q):q.set(M(Pt.who.at)+Pt.who.side*7,.1,d(Pt.who.at)),Pt.done||(Se.copy(Pt.p),Pt.p.lerpVectors(Pt.from,q,ut),Pt.p.y+=Mn(ut*bs)*(Pt.food==="fish"?3:1.5),et.visible=!0,et.scale.setScalar(Xa(.72,1.05,ut)),et.position.copy(Pt.p),et.rotation.set(Pt.t*9,Pt.food==="fish"?bs/2*-Pt.who.side:0,0)),ut>=1&&!Pt.done&&(Pt.done=!0,Pt.food==="snag"?(Tp(),Mf()):Pt.food==="fish"?(Sl(),Mf(),y.drops(q,16,4),y.treat(O.copy(q).setY(1),3),y.party(1.2)):(Mf(),y.treat(q,3),y.party(1.2))),Pt.done&&Pt.food==="flower"&&vn.root.visible&&Pt.t<5?(et.visible=!0,et.scale.setScalar(1),et.position.copy(q),et.position.y-=.35,et.rotation.set(.5,0,.3*Mn(_e*6))):Pt.done&&(Pt=null)}function Dt(W){if(l.stage==="shop"&&k&&k.done<0&&k.t>.5){if(W){let Le=ae();if(Le<0)return!0;k.pick=Le}let _e=k.cost;return k.done=0,B.geometry=t[Fe[k.pick].n],y.pay(_e,O.set(Ne.position.x,2.4,Ne.position.z)),bf(_e),y.price(0),!0}return l.stage==="chest"&&Re.t>.4?(l.stage="open",Re.t=0,Re.vl=6,xc(),za(),l.place===3?Re.show=y.reveal():ra(),tn(l.place===2?dt:Xe*3,6),y.burst(O.set(M(si),2.6*E()+l.high,d(si)),26,6),l.place!==3&&y.party(2),!0):(l.stage==="open"&&(Te=0),l.stage!=="go")}let Nt=Array.from({length:40},()=>({})),ln=[],yn=0,Pn=(W,_e,Le,et,Oe,ut=null,ze=null,an=!1)=>{yn<Nt.length&&ln.push(Object.assign(Nt[yn++],{x:W,z:_e,r:Le,low:et,top:Oe,hit:ut,who:ze,tall:an}))},vt=W=>{W.vy-=7,y.drops(O.copy(W.g.position).setY(.2),8,2.6)};function Bn(){if(ln.length=yn=0,l.sky)return ln;if(l.place===1?vn.solids(Pn):l.place>1&&L().solids(Pn),l.place<2&&C[l.place].root.visible){let W=C[l.place].head.getWorldDirection(q);for(let _e of l.place?[.5,1.6]:[.2,1.2])Pn(H.x-W.x*_e,H.z-W.z*_e,l.place?1.15:.75,H.y-W.y*_e-(l.place?1.1+.5*_e:.6+.4*_e),H.y+1,null,null,!0)}for(let W of tt)W.g.visible&&W.y>-2.6&&Pn(W.g.position.x-Mn(W.turn)*-.5,W.g.position.z+Ga(W.turn)*.5,.95,-1,W.y+2.5,vt,W);if(le.visible&&l.place!==2)for(let W of[-1.45,0,1.45])Pn(M(si)+W,d(si),1.95,0,2.6,null,null,!0);return ln}return{solid:Bn,whip:W=>l.place===2?Nn.whip(W):null,press:Dt,skipShop(){k&&k.done<0&&(k=null,l.stage="go",document.body.classList.remove("shop"),y.price(0))},pick(W){k&&k.done<0&&(h.seen=!1,k.pick=ws(k.pick+W,0,2),Oa())},fresh(){qt.forEach((W,_e)=>{W.geometry=Qe[l.place][_e]}),l.high=l.place===2?K1:l.river?d1-.02:0,vn.root.visible=l.place===1,vn.fresh(),Nn.fresh(),Tn.fresh(),A.clear(),Pt=null,U=0,se=null,l.hold=!1;for(let W in Wt)Wt[W].visible=!1;V=null,be=null,Ee.clear(),k=a=null,B.visible=C[0].snack.visible=C[1].snack.visible=!1,Dn.length=0,Re={t:0,lid:0,vl:0,hopT:9};for(let W of tt)W.o=4,W.y=Be,W.v=W.vy=W.froth=W.pitch=0,W.duck=null;l.gap=0},speed(W){if(l.stage!=="go")return 0;if(l.f<0)return W;let _e=(Le,et=1.5)=>{let Oe=Le-l.run;Oe>-3&&(W=Io(W,Ki(Oe*et,.8)))};if(l.sky)return l.run>si-150&&_e(_()+.2,.55),W;if(l.place===3&&(W=Tn.speed(W)),l.lost)for(let Le of Ec(l))l.run<Le.at+1.5&&_e(Le.at+1.2);return l.run>si-60&&_e(_()+.2),W},edge(W,_e){let Le=_e??l.run,et=l.tall&&_e===void 0?1:0;if(l.sky)return 8.8;let Oe=l.river?Io(6.3,ea(l.place,Le,yt.lane,W)-1.25):8.8,ut=(ze,an,nn)=>{let je=$i(ze-Le)-an;je<28&&(Oe=Io(Oe,Xa(nn,8.8,xr(ws(je/28,0,1)))))};for(let ze of Ec(l))W>0&&ut(ze.at,5+et,(l.river?4.1:5)-1.7*et);if(l.place<3&&ut(dr,4+et,4.7-.7*et),l.place===3)return Tn.edge(Oe,W,ut),Io(Oe,Tn.inner(W,Le));if(l.place<2)for(let ze of Mc)ze.side===W&&ut(ze.at,9+3*et,7.2-2.7*et);for(let ze of Tc(l))ut(ze.at,9,7.2);return Oe},drift(W){if(l.f<0)return W;if(l.sky)return l.run>si-125?0:l.mode==="collect"?W*2.2:W;if(l.run>si-45)return 0;if(l.lost){for(let _e of Ec(l))if($i(_e.at-6-l.run)<16)return 3.3}return l.place===3?Tn.drift(l.mode==="collect"?Tn.wander(W):W):l.mode!=="collect"?W:l.place>1?Nn.drift(W):(Mc.forEach(_e=>{_e.at-l.run<36&&l.run<_e.at+3&&(W=-_e.side*2)}),l.place?vn.drift(W):(Al.forEach((_e,Le)=>{let et=_e.at-l.run;et<40&&et>-4&&(et>38&&(l.dodge=tt[0].o>0?-1:1),W=l.plan.cut===Le?tt[0].o:_e.sharks>1?0:3.3*l.dodge)}),W))},get lookAtStall(){return!!k},get friend(){return l.f>0&&l.place<2&&C[l.place].root.visible&&H.z<d(l.run-6)?H:null},get cutting(){return!!be},get tied(){return l.place===3&&!l.sky&&Tn.tied},coinAt(W){if(l.place===3||l.sky)return 0;if(l.place>1)return Nn.coinAt(W);let _e=Mc.find(et=>W>et.at-30&&W<et.at+10);if(_e)return-_e.side*3.3;if(!l.place)return 0;let Le=Ca.find(et=>W>et.at-26&&W<et.at+9);return Le?Le.dir*4.4:0},get hungry(){return!!(l.place>1?L().meal():Ie())},feed:Rt,shift(W){H.z+=W,vn.shift(W),Nn.shift(W),Tn.shift(W),Pt&&(Pt.from.z+=W,Pt.p.z+=W)},busy(W,_e){return l.sky?!1:l.place===3?Tn.busy(W,_e):(l.place>1?[...ic,...sc,...rf]:[...Mc,...l.place?tc:Al]).some(Le=>W>Le.at-42&&W<Le.at+14)},lead(W,_e){l.place===3&&Tn.lead(W,_e)},step(W,_e){zn=W,zt(W,_e),he(),fe(W,_e),l.place===1&&vn.step(W,_e),l.place===2&&Nn.step(W,_e),l.place===3&&Tn.step(W,_e);let Le=at(W,_e);return ee(W,_e),Kt(W,_e),Le},leap(){return l.stage==="leap"?ws(Re.t/S(),0,1):l.stage==="gone"?1:-1},get choosing(){return l.stage==="end"&&Re.t>.4&&Te>.7},poke(){Te=0},dive(){this.choosing&&(l.stage="leap",Re.t=0,y.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),Ba())},camera(W,_e){if(k)return W.set(b(k.q)+5.9,3.1,d(k.q.at)+7.6),_e.set(b(k.q)+6.5,1.95,d(k.q.at)),!0;if(be&&be.t<rt+.15)return W.set(M(l.run)+l.o+8.2,4.2,d(l.run)+6.2),_e.set(M(l.run)+l.o-.3,1.2,d(l.run)+.2),!0;if(l.sky){if(l.stage==="go")return $t.on=!1;let Le=M(si),et=d(si),Oe=$t.on?1-Q1(-2.6*zn):1,ut=Tt[l.stage==="end"?1:l.stage==="leap"?2:0];return $t.on=!0,$t.p.lerp(ut[0],Oe),$t.l.lerp(ut[1],Oe),W.set(Le,0,et).add($t.p),_e.set(Le,0,et).add($t.l),!0}if(l.place===3&&Tn.camera(W,_e))return!0;if(l.stage!=="go"&&l.stage!=="shop"&&l.place===2){let Le=M(si),et=d(si),Oe=l.stage==="end"?bn[2]:l.stage==="open"&&Re.t>.75&&Re.t<2.85?bn[1]:bn[0],ut=$t.on?1-Q1(-3.4*zn):1;return $t.on=!0,$t.p.lerp(Oe[0],ut),$t.l.lerp(Oe[1],ut),W.set(Le,0,et).add($t.p),_e.set(Le,0,et).add($t.l),!0}if($t.on=!1,l.stage!=="go"&&l.stage!=="shop"){let Le=M(si),et=d(si);return l.stage==="end"?(W.set(Le+11.6,6,et+20.6),_e.set(Le-1.3,1.5,et+3.4)):(W.set(Le+9.6,5,et+16.2),_e.set(Le-1.2,2.3,et+3)),!0}return!1},hint(W){if(l.stage==="chest"&&Re.t>1){let _e=E();return W.set(M(si)+.4*_e,1.2*_e+l.high,d(si)+1.6*_e),!0}return k&&k.done<0&&k.t>2.5&&!h.seen?(Fe[k.pick].m.getWorldPosition(W),W.y+=.4,!0):!1},showAll(W){for(let[_e]of X)_e.frustumCulled=!W;vn.showAll(W),Nn.showAll(W),Tn.showAll(W),W&&(vn.root.visible=!0);for(let _e of[Y,...C.flatMap(Le=>[Le.root,Le.snack,...Le.shades]),...tt.flatMap(Le=>[Le.g,Le.f]),Ne,nt,B,...Object.values(Wt),le,Ue,...qt,bt,...X.flat()])_e.visible=W;W&&Dn.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:W=>l.place===3&&!l.sky?Tn.gaze(W):0,tight:(W,_e)=>l.place===3&&Tn.tight(W,_e)||l.place<3&&$i(W-dr)<3,headroom:()=>l.mode==="title"?1:l.place===3?Tn.headroom():dr-l.run<15&&dr-l.run>-3?0:1,low:()=>l.place===3&&l.mode!=="title"&&!l.sky?Tn.low():0,test:{sharks:tt,critters:vn,wild:Nn,flock:Tn,met:A,FOOD:Wt,hp:H,SIP:u,BEASTS:C,get toss(){return Pt},get bite(){return V},get shop(){return k},get chest(){return Re},petals:Dn,hats:Fe}}}var{sin:Xs,cos:KT,max:Ac,min:X2,abs:ey,exp:Y2,PI:Cf}=Math,sy=(n,e,t)=>n<e?e:n>t?t:n,es=(n,e,t)=>n+(e-n)*t,Hp=(n,e)=>1-Y2(-n*e),jT=n=>(n=sy(n,0,1),n*n*(3-2*n)),ty=n=>(n=sy(n,0,1)-1,1+2.4*n*n*n+1.4*n*n),Ou=.53,Vp=3.4,ny=.72,Rl=-.3,iy=.88,Wp=[0,1.36,2.66],qp=.78;function $2(n,e,t,i,s){let r=new It,o=new It,c=[...Yo];r.visible=!1,r.add(o);let l=(d,b,L)=>{let R=new wt(d,b);return R.frustumCulled=!1,L.add(R),R},h=d=>{let b=new It;return d.add(b),b},g={},y=(d,b,L,R=i)=>{let[I,D]=g[d]||(g[d]=Tu(n,e,d,b));return l(I,t.mats[b==="teal"?0:1],L),l(D,R,L),L},p=y("botCab","teal",h(o)),x=y("botNose","teal",h(o)),v=l(n.get("botHips"),i,o),T=y("botHead","teal",h(o),s);T.rotation.order="YXZ";let f=[-1,1].map(d=>{let b=y("botArm","teal",h(o),s),L=h(b);l(g.botFore?g.botFore[0]:(g.botFore=Tu(n,e,"botFore","tray"))[0],t.mats[1],L);let R=g.botCuff||(g.botCuff=Tu(n,e,"botFore","teal",g.botFore[1]));return l(R[0],t.mats[0],L),l(R[1],s,L),L.position.y=-1.02,{g:b,fore:L,s:d,x:0,z:.2,b:.5}}),m=[-1,1].map((d,b)=>{let L=h(r),R=y(b?"botLegR":"botLegL","tray",h(L)),I=y("botBoot","teal",h(L)),D=[b,b+2].map(P=>({m:l(n.get("wheel"),s,L),from:sp[P],z:P<2?-.6:.6}));return{g:L,tray:R,boot:I,wheels:D,s:d,x:0,z:0}}),_=l(n.get("key"),s,o),E=0,S=0,A=0,M=0;return{root:r,torso:o,head:T,seat:c,key:_,land(d){S=X2(1,d)},step(d,b,{k:L,speed:R,steer:I=0,lean:D=0,up:P=0,party:C=!1,five:F=0,face:Y=0,look:H=0,spin:q=0,roll:z=0,still:O=!1}){let $=(Ge,be)=>jT((L-Ge)/(be-Ge)),V=ty($(.08,.66)),Q=$(.1,.6),X=$(.3,.66),he=ty((L-.48)/.34),fe=ty((L-.7)/.3),u=X2(1,R/9)*$(.8,1),j=Math.floor(E*2);E+=d*(R>.5?.55+.35*u:0);let Be=Xs(E*2*Cf)*u,He=P>.5&&L>.8?1:0;S*=Y2(-5*d),M+=(He-M)*Hp(12,d);let We=S*KT(S*9)*.16;r.scale.set(es(1,iy,V)*(1+We*.4),es(1,iy,V)*(1-We),es(1,iy,V)*(1+We*.4)),A+=(Y-A)*Hp(5,d),r.rotation.set(0,A,0),r.position.x=.24*Be*$(.8,1);let tt=O?.05*ey(Xs(b*5.2))+(C?.22*ey(Xs(b*7)):0):.1*ey(Be),rt=es(Ou,Vp,V);o.position.set(0,rt+(tt-.16*$(0,.1)*(1-$(.1,.3)))*(L<1?L:1),Rl),o.rotation.set((.1*u-.16*M)*$(.7,1),-.16*Be,(-D*1.4-.1*Be+(O?(C?.1:.03)*Xs(b*(C?7:2.1)):0))*$(.6,1),"YXZ"),p.position.set(0,-Ou,-Rl),x.position.set(0,-Ou,-Rl+.95*$(.34,.74)),v.scale.setScalar(Ac(.01,X)),T.position.set(0,es(.9,1.77,fe),-.34),T.scale.setScalar(Ac(.01,fe)),T.rotation.set(-.1*u+.05*Xs(b*2.3)+.12*M,sy(H-I*1.2,-1,1),.07*Xs(b*1.7)+.1*Be),f.forEach(Ge=>{let be=Ge.s*Be,Ee=.75*be,at=.3+.12*u,Ne=.75+.35*be;M>.5?(Ee=-.2,at=2.35+.18*Xs(b*17+Ge.s),Ne=.25):F===Ge.s?(Ee=.55,at=1.75+.1*Xs(b*9),Ne=.35):C?(Ee=.2,at=Ge.s>0?2.45+.35*Xs(b*9):1.5+.35*Xs(b*7),Ne=Ge.s>0?.35+.3*Xs(b*9):.9):O&&(Ee=.08*Xs(b*2.1),at=.28+.05*Xs(b*2.1+Ge.s),Ne=.45);let Ae=Hp(11,d);Ge.x+=(Ee-Ge.x)*Ae,Ge.z+=(at-Ge.z)*Ae,Ge.b+=(Ne-Ge.b)*Ae,Ge.g.position.set(Ge.s*es(.5,1.42,he),es(.9,1.47,he),es(0,-.25,he)),Ge.g.scale.setScalar(Ac(.01,he)),Ge.g.rotation.set(Ge.x,0,Ge.s*Ge.z*$(.5,.95)),Ge.fore.rotation.set(Ge.b,0,0)}),m.forEach(Ge=>{let be=Ac(0,-Ge.s*Be),Ee=Ac(0,Ge.s*Be),at=M*Ge.s,Ne=-.42*be+.16*Ee,Ae=.26*be;M>.01&&(Ne=es(Ne,.75*at,M),Ae=es(Ae,.1,M)),O&&C&&(Ne=0,Ae=.1*Ac(0,Ge.s*Xs(b*7)));let ke=Hp(He?10:16,d),nt=$(.7,1);Ge.x+=(Ne-Ge.x)*ke,Ge.z+=(Ae-Ge.z)*ke,Ge.g.position.set(Ge.s*ny,rt,Rl),Ge.g.rotation.set(Ge.x*nt,-Ge.s*.3*be*nt,Ge.s*Ge.z*nt),Ge.tray.position.set(-Ge.s*es(ny,.6,Q),es(-Ou,.1,Q),es(-Rl,-1.05,Q)),Ge.tray.rotation.x=Cf/2*Q,Ge.tray.scale.z=es(1,.77,Q),Ge.boot.position.set(0,-Vp,-.05),Ge.boot.scale.setScalar(Ac(.01,X)),X<1&&(Ge.boot.position.y=es(-rt+.5,-Vp,X)),Ge.wheels.forEach(te=>{let Ut=$(.12,.6);te.m.position.set(es(te.from[0]-Ge.s*ny,0,Ut),es(te.from[1]-rt,.52-Vp,Ut)+.5*Xs(Ut*Cf),es(te.from[2]-Rl,te.z-.05,Ut)),te.m.rotation.x=z})});let pt=$(.2,.62);_.position.set(0,es(Wp[1]-Ou,.7,pt)+.6*Xs(pt*Cf),es(Wp[2]-Rl,.52,pt)),_.rotation.z=q,_.scale.setScalar(es(qp,1.15,pt));let mt=$(.18,.78);return c[0]=es(Yo[0],-1.42,mt),c[1]=es(Yo[1]-Ou,1.84,mt)+1.3*Xs(mt*Cf),c[2]=es(Yo[2]-Rl,-.25,mt),u>.2&&!He&&Math.floor(E*2)!==j}}}var{sin:or,cos:If,exp:QT,max:Bu,min:zu,abs:Hu,hypot:e_,floor:eA,PI:t_}=Math,Xp={surf:[.62,2.29,-.55,0],duck:[0,1.52,-1.9,0],teddy:[0,1.29,-2.8,0],horns:[0,1.62,-2.9,0],cat:[-.3,2.32,-.55,0],sunnies:[0,1.86,-1.4,0],flowers:[0,0,0,1],dog:[.5,1.07,1.72,1],flag:[-1,2.44,.14,1],balloons:[-1.08,1.5,2.5,1],pinwheel:[.96,2.44,.14,1],rocketL:[-1.36,1.18,1.18,1],rocketR:[1.36,1.18,1.18,1]},Gp=Object.keys(Xp),n_=(n,e)=>{let t=new Map,i=[],s=[],r=[],o=[];for(let c=0;c<n.idx.length;c+=3){let l=[n.idx[c],n.idx[c+1],n.idx[c+2]];if(l.every(h=>e(n.pos[h*3],n.pos[h*3+1],n.pos[h*3+2])))for(let h of l){let g=t.get(h);g===void 0&&(g=i.length/3,t.set(h,g),i.push(...n.pos.slice(h*3,h*3+3)),s.push(...n.nrm.slice(h*4,h*4+4)),r.push(...n.col.slice(h*4,h*4+4))),o.push(g)}}return{pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}};function fa(n,e,t,i=1e9){let{pos:s,idx:r}=n,[o,c,l]=e,[h,g,y]=t,p=i,x=-1;for(let A=0;A<r.length;A+=3){let M=r[A]*3,d=r[A+1]*3,b=r[A+2]*3,L=s[d]-s[M],R=s[d+1]-s[M+1],I=s[d+2]-s[M+2],D=s[b]-s[M],P=s[b+1]-s[M+1],C=s[b+2]-s[M+2],F=g*C-y*P,Y=y*D-h*C,H=h*P-g*D,q=L*F+R*Y+I*H;if(Hu(q)<1e-12)continue;let z=o-s[M],O=c-s[M+1],$=l-s[M+2],V=(z*F+O*Y+$*H)/q;if(V<0||V>1)continue;let Q=O*I-$*R,X=$*L-z*I,he=z*R-O*L,fe=(h*Q+g*X+y*he)/q;if(fe<0||V+fe>1)continue;let u=(D*Q+P*X+C*he)/q;u>1e-4&&u<p&&(p=u,x=A)}if(x<0)return null;let[v,T,f]=[r[x]*3,r[x+1]*3,r[x+2]*3],m=[0,1,2].map(A=>s[T+A]-s[v+A]),_=[0,1,2].map(A=>s[f+A]-s[v+A]),E=[m[1]*_[2]-m[2]*_[1],m[2]*_[0]-m[0]*_[2],m[0]*_[1]-m[1]*_[0]],S=e_(...E)||1;return{p:[o+h*p,c+g*p,l+y*p],n:E.map(A=>A/S),d:p}}var i_=(n,e)=>{let t=0,i=0;for(let{m:y}of n)t+=y.pos.length/3,i+=y.idx.length;let s=new Float32Array(t*3),r=new Int8Array(t*4),o=new Uint8Array(t*4),c=new Uint16Array(i),l=new de,h=0,g=0;for(let{m:y,at:p,q:x,size:v}of n){let T=y.pos.length/3;for(let f=0;f<T;f++)l.fromArray(y.pos,f*3).multiplyScalar(v).applyQuaternion(x).add(p).toArray(s,(h+f)*3),l.set(y.nrm[f*4],y.nrm[f*4+1],y.nrm[f*4+2]).applyQuaternion(x),r[(h+f)*4]=l.x,r[(h+f)*4+1]=l.y,r[(h+f)*4+2]=l.z,r[(h+f)*4+3]=y.nrm[f*4+3];o.set(y.col,h*4);for(let f=0;f<y.idx.length;f++)c[g+f]=y.idx[f]+h;h+=T,g+=y.idx.length}return e({pos:s,nrm:r,col:o,idx:c})},J2=null,Z2=new de(0,0,1),K2=new de(0,1,0);function tA(n,e,t){J2||=[-.72,-.24,.24].map(r=>{let o=n_(n.toyGarland,(l,h,g)=>Hu(l-r)<.235&&g>2.62),c=o.pos.slice();for(let l=0;l<c.length;l+=3)c[l]-=r,c[l+1]-=1.33+.05*or((r+.72)/.48*2),c[l+2]-=2.745;return{...o,pos:c}});let i=[],s=(r,o)=>{let c=fa(e,r,o);if(!c)return;let l=i.length,h=new de(...c.n);h.dot(new de(...o))>0&&h.negate(),i.push({m:J2[l%3],at:new de(...c.p),q:new oi().setFromUnitVectors(Z2,h).multiply(new oi().setFromAxisAngle(Z2,l*1.3)),size:t.size||1})};(t.side||[]).forEach((r,o)=>{for(let c of[-1,1])s([c*4,t.y+(t.wave??.05)*or(o*2.2+c),r],[-c,0,0])});for(let[r,o]of t.back||[])s([r,o,6],[0,0,-1]);for(let[r,o]of t.top||[])s([r,6,o],[0,-1,0]);return i_(i,Bt)}function nA(n,e,{at:[t,i,s],size:r=1}){let{pos:o,nrm:c,col:l,idx:h}=n.strut,g=t<0?-1:1,y=[];for(let m of[[-.36,-.22,-.08],[.52,.38,.24]]){let _=null;for(let E of[0,-.1])for(let S of m)if(!_){let A=fa(e,[t,i+E*r,s+S*r],[-g,0,0],r);A&&(_=[E,S,A.d/r])}_&&_[2]>.18&&y.push(_)}if(!y.length)return null;let p=o.length/3,x=[],v=[],T=[],f=[];return y.forEach(([m,_,E],S)=>{for(let A=0;A<p;A++)x.push(-g*o[A*3]*(E+.05),m+o[A*3+1],_-g*o[A*3+2]),v.push(-g*c[A*4],c[A*4+1],-g*c[A*4+2],c[A*4+3]),T.push(...l.slice(A*4,A*4+4));for(let A of h)f.push(A+S*p)}),Bt({n:p*y.length,pos:new Float32Array(x),nrm:new Int8Array(v),col:new Uint8Array(T),idx:new Uint16Array(f)})}function Yp(n,e,{low:t=.9,n:i=42,keep:s=[],size:r=1}){let{pos:o,idx:c}=e,l=[],h=0,g=7,y=()=>(g=g*16807%2147483647)/2147483647,p=[],x=new de,v=new de,T=new de,f=new de,m=new de,_=new de;for(let E=0;E<c.length;E+=3)f.fromArray(o,c[E]*3),m.fromArray(o,c[E+1]*3),_.fromArray(o,c[E+2]*3),h+=v.subVectors(m,f).cross(T.subVectors(_,f)).length(),l.push(h);for(let E=0;E<i*9&&p.length<i;E++){let S=y()*h,A=0,M=l.length-1;for(;A<M;){let I=A+M>>1;l[I]<S?A=I+1:M=I}let d=A*3;f.fromArray(o,c[d]*3),m.fromArray(o,c[d+1]*3),_.fromArray(o,c[d+2]*3);let b=y(),L=y();b+L>1&&(b=1-b,L=1-L),v.subVectors(m,f),T.subVectors(_,f);let R=v.clone().cross(T).normalize();x.copy(f).addScaledVector(v,b).addScaledVector(T,L),!(x.y<t||R.y<-.25||s.some(([I,D,P,C=.62])=>e_(x.x-I,(x.y-D)*.5,x.z-P)<C)||p.some(I=>I.at.distanceToSquared(x)<.2*r*r))&&(fa(e,[x.x+R.x*.02,x.y+R.y*.02,x.z+R.z*.02],[R.x,R.y,R.z],2.4)||p.push({m:n.woolTuft,at:x.clone(),q:new oi().setFromUnitVectors(K2,R).multiply(new oi().setFromAxisAngle(K2,y()*6)),size:r*(.62+y()*.42)}))}return i_(p,Bt)}var iA=[.62,2.39,-.455],j2=[-.595,.595],ry=new Ts(0,0,0,"YXZ"),Q2=new oi;function sA(n,[e,t,i]){let s=i.size||1,r=i.turn||0,o=i.side||0,c=i.tip||0,l=[],h=[],g=new de,y=(d,b,L)=>Q2.setFromEuler(ry.set(d,b,L,"YXZ")),p=(d,b)=>{let L;if(o){let R=i.y-b*If(c)-d*or(c),I=t+d*If(c)-b*or(c),D=fa(n,[o*9,R,I],[-o,0,0]);L=D&&D.p[0]*o>0?[D.p[0],R,I]:null}else{let R=e+or(r)*d+If(r)*b,I=t+If(r)*d-or(r)*b,D=fa(n,[R,9,I],[0,-1,0]);L=D?[R,D.p[1],I]:null}return L&&{l:d,a:b,q:L,up:o?L[0]*o:L[1]}};for(let d of j2)for(let b of[-.24,0,.24])for(let L of[-.1,0,.1]){let R=p((d+L)*s,b*s);R&&l.push(R)}for(let d=-1.44;d<1.46;d+=.12)for(let b of[-.18,0,.18]){let L=p(d*s,b*s*(Hu(d)>1.1?.5:1)),R=(d+.095)/1.6;L&&h.push({q:L.q,u:(.155-(R<0?.17:.06)*R*R)*s})}let x=d=>Bu(-9,...l.filter(d).map(b=>b.up)),v=x(d=>d.l<0),T=x(d=>d.l>0),f=j2[1]*2*s,m=!i.flat&&v>-9&&T>-9?(v-T)/f:0,_=o&&!i.flat&&l.length?(x(d=>d.a<-.1*s)-x(d=>d.a>.1*s))/(.48*s):0;o?y(c,-Math.atan(m)*o,o*(-t_/2+lA(Math.atan(_),.6))):y(Math.atan(m),r,0);let E=ry.clone(),S=new de(0,1,0).applyQuaternion(Q2),A=new de(e,o?i.y:0,t),M=-1e9;for(let{q:d,u:b=0}of[...l,...h])M=Bu(M,g.set(...d).sub(A).dot(S)-b);return A.addScaledVector(S,M-.025+(i.out||0)),{at:[A.x,A.y,A.z],tip:E.x,turn:E.y,roll:E.z,size:s}}var rA=null,oA=(n,[e,t,i])=>{let s=new Map;for(let r=0;r<n.pos.length;r+=3){let o=n.pos[r+1]-t;if(o>.13)continue;let c=n.pos[r]-e,l=n.pos[r+2]-i,h=`${Math.round(c/.09)},${Math.round(l/.09)}`,g=s.get(h);(!g||o<g[1])&&s.set(h,[c,o,l])}return[...s.values()]};function aA(n,e,[t,,i,s={}]){let r=s.size||1,o=.75*r,{pos:c,idx:l}=n,h=[],g=new Ts(0,0,0,"YXZ"),y=new de,p=new Map;for(let f=0;f<l.length;f+=3){let[m,_,E]=[l[f]*3,l[f+1]*3,l[f+2]*3];zu(c[m],c[_],c[E])<t+o&&Bu(c[m],c[_],c[E])>t-o&&zu(c[m+2],c[_+2],c[E+2])<i+o&&Bu(c[m+2],c[_+2],c[E+2])>i-o&&h.push(l[f],l[f+1],l[f+2])}let x=(f,m)=>{let _=Math.round(f/.04),E=Math.round(m/.04),S=_*4096+E;if(!p.has(S)){let A=fa({pos:c,idx:h},[_*.04+.003,9,E*.04+.003],[0,-1,0]);p.set(S,A?A.p[1]:-9)}return p.get(S)},v=s.lean??.5,T=null;for(let f=-v;f<v+.01;f+=v/5||1)for(let m of s.level?[0]:[-.2,-.1,0,.1,.2]){g.set(f,s.turn||0,m);let _=e.map(A=>(y.set(...A).multiplyScalar(r).applyEuler(g),y.y-x(t+y.x,i+y.z))),E=zu(..._),S=0;for(let A of _)S+=zu(A-E,.3*r);S=S/_.length+.02*r*(Hu(f)+Hu(m)),(!T||S<T.air)&&(T={air:S,y:-E,tip:f,roll:m})}return{...s,at:[t,T.y-(s.sink??.03)*r,i],tip:T.tip,turn:s.turn||0,roll:T.roll,size:r}}var lA=(n,e)=>Bu(-e,zu(e,n));function s_(n,e,t){let i=Et({lump:.4,freq:.7,round:!0,rider:!0}),s={},r=(I,D,P)=>{let C=new wt(I,i);return P&&C.position.set(...P),C.frustumCulled=!1,D.add(C),C},o=(I,D,P)=>r(n.get(I),D,P);for(let I of Gp){let D=new It,P=new It;D.rotation.order="YXZ",D.add(P),P.visible=!1,s[I]={seat:D,g:P,t:9}}let c=(I,D,P)=>r(P||n.get(I),s[D].g,Xp[D].slice(0,3).map(C=>-C)),l=[c("toySurf","surf"),r(n.get("toyBoard"),s.surf.g,iA.map(I=>-I))];c("toyDuck","duck"),c("toyTeddy","teddy"),c("toyHorns","horns"),c("toyPuss","cat"),c("toySunnies","sunnies");let h=c("toyGarland","flowers"),g=h.geometry,y=s.dog.g,p=o("pup",y),x=o("pupHead",y,[0,.78,-.06]),v=o("pupTail",y,[0,.2,.33]),T=s.flag.g,f=s.balloons.g;o("toyFlag",T),o("balloons",f);let m=s.pinwheel.g;o("pinStick",m);let _=o("pinWheel",m,[0,.9,.07]),E=["rocketL","rocketR"].map((I,D)=>(c("",I,Bt(n_(e.toyRockets,P=>D?P>0:P<0))),o("flame",s[I].g,[0,0,.92]))),S=I=>I==="rockets"?[s.rocketL,s.rocketR]:[s[I]],A=["rocketL","rocketR"].map(I=>{let D=r(Bt(e.strut),s[I].g);return D.visible=!1,D}),M=new Map,d=I=>{let D=I.c.toys,P={};for(let C of Gp){if(C==="flowers"){P[C]=I.id==="ute"?{to:t[1],at:[0,0,0],geo:g}:D.flowers?{to:I.seatFor(D.flowers.on,1),at:[0,0,0],geo:tA(e,I.surface(D.flowers.on),D.flowers)}:null;continue}let F=I.id==="ute"?Xp[C]:C==="rocketL"&&D.rockets?[D.rockets[0]&&-D.rockets[0],...D.rockets.slice(1)]:C==="rocketR"?D.rockets:D[C];if(!F){P[C]=null;continue}let[Y,H,q,z={}]=F;if(I.id==="ute"){P[C]={to:t[z],at:[Y,H,q],turn:C==="dog"?-.25:0};continue}if(C==="surf"&&typeof q=="object"){P[C]={to:I.seatFor(q.on,H),...sA(I.surface(q.on),F)};continue}if(Y===null){let O=C==="rocketL"?-1:1,$=fa(I.surface(z.on),[O*6,H,q],[-O,0,0]);Y=$?$.p[0]-O*.02:O}if(H===null&&C==="cat"){P[C]={to:I.seatFor(z.on,q),...aA(I.surface(z.on),rA||=oA(e.toyPuss,Xp.cat),F)};continue}if(H===null){let O=fa(I.surface(z.on),[Y,9,q],[0,-1,0]);H=O?O.p[1]:1}P[C]={to:I.seatFor(z.on,q),at:[Y,H,q],...z},(C==="rocketL"||C==="rocketR")&&(P[C].arms=nA(e,I.surface(z.on),P[C]))}if(D&&P.surf&&((D.rockets||[])[3]||{}).board){let{at:C,tip:F,turn:Y,roll:H,size:q}=P.surf,z=new de(0,1,0).applyEuler(ry.set(F,Y,H,"YXZ")).multiplyScalar(.13*q+.2*(D.rockets[3].size||1));z.x<0&&z.negate(),P.rocketB=[C[0]+z.x,C[1]+z.y,D.rockets[2]+.1]}return M.set(I,P),P},b=null,L=[],R=()=>{let I=b&&M.get(b);I&&I.rocketB&&s.rocketR.seat.position.set(...L.includes("surf")?I.rocketB:I.rocketR.at),A.forEach((D,P)=>{let C=I&&I[P?"rocketR":"rocketL"],F=C&&C.arms;D.visible=!!F&&!(P&&I.rocketB&&L.includes("surf")),F&&(D.geometry=F)})};return{all:s,fit(I){if(b===I)return;b=I;let D=M.get(I)||d(I);l.forEach((P,C)=>{P.visible=I.id==="ute"==!C});for(let P of Gp){let{seat:C}=s[P],F=D[P];if(!F){C.removeFromParent();continue}F.to.add(C),C.position.set(...F.at),C.rotation.set(F.tip||0,F.turn||0,F.roll||0),C.scale.setScalar(F.size||1),F.geo&&(h.geometry=F.geo)}R()},show(I){L=I;for(let{id:D}of Hr)for(let P of S(D))P.g.visible=I.includes(D);R()},pop(I){for(let D of S(I))D.g.visible=!0,D.t=0},boost:0,get flames(){return E},get lit(){return s.rocketL.g.visible},step(I,D,P,C,F){let Y=zu(1,P/9),H=.2+.8*Y;for(let q of Gp){let z=s[q];z.t>1.2||(z.t+=I,z.g.scale.setScalar(z.t>1.2?1:Bu(.01,1-QT(-z.t*6)*If(z.t*15))))}y.visible&&(x.rotation.set(.1*or(D*2.3),F*.8,.1*or(D*1.3)),v.rotation.z=.7*or(D*13),p.rotation.z=-C*.25,y.position.y=.03*Hu(or(D*9))*Y),T.visible&&T.rotation.set(.1*H+.05*or(D*7),.35*or(D*6)*H,.07*or(D*5)-C*.4),f.visible&&f.rotation.set(.32*H+.08*or(D*2.7),0,.12*or(D*2.1)-C*.6+.12),m.visible&&(_.rotation.z-=I*(1.2+P*1.1)),s.rocketL.g.visible&&E.forEach((q,z)=>{let O=this.boost,$=1+.55*O;q.scale.set($,$,.45+.75*Y+1.5*O+(.18+.22*O)*or(D*31+z*2)),q.rotation.z=eA(D*12+z)*1.3%(t_*2)})}}}var Rc="own",o_=n=>n.map(e=>(e/255)**2),oy=n=>{let[e,t,i]=o_(n);return .3*e+.55*t+.15*i};function Vu(n,e,t){let i=e.map(g=>typeof g=="string"?vs(fr[g]):g),s=oy(i[0]),r=n.attributes.col.array,o=r.length/4,c=new Uint8Array(o*2),l=new Map(i.map(g=>[g.join(),[255,r_(oy(g)/s)]]));t&&l.set(vs(fr[t]).join(),[118,128]);for(let g=0;g<o;g++){let y=[r[g*4],r[g*4+1],r[g*4+2]],p=y.join(),x=l.get(p);x||l.set(p,x=cA(y,i)?[255,r_(oy(y)/s)]:[0,128]),c[g*2]=x[0],c[g*2+1]=x[1]}let h=new Zi;for(let g in n.attributes)h.setAttribute(g,n.attributes[g]);return h.setAttribute("coat",new wi(c,2,!0)),h.setIndex(n.index),h.boundingSphere=n.boundingSphere,h}var r_=n=>Math.round(Math.max(.35,Math.min(1.35,n))/2*255),cA=(n,e)=>e.some((t,i)=>e.some((s,r)=>{if(r<=i)return!1;let o=s.map((l,h)=>l-t[h]),c=Math.max(0,Math.min(1,o.reduce((l,h,g)=>l+h*(n[g]-t[g]),0)/o.reduce((l,h)=>l+h*h,0)));return t.every((l,h)=>Math.abs(l+o[h]*c-n[h])<5)}));function $p({front:n=2.8,back:e=2.8,low:t=.6,high:i=1.3,rows:s=[0,0,0,0],trim:r}={}){let o={uCoat:{value:new de(1,1,1)},uKind:{value:0},uBare:{value:1},uShape:{value:new Pi(-n,(n+e)*.8,t,i)},uRows:{value:new Pi(...s)},uTrim:{value:r?1:0}},c={id:Rc,mat(l,[h,g,y]=[0,0,0],p=1,[x,v,T,...f]=[0,0,0]){let m=Et({round:!0,...l,coat:!0,rider:!0});return Object.assign(m.uniforms,o,{uAt:{value:new Pi(h,g,y,p)},uClimb:{value:new de(x,v,T)},uWrap:{value:new de(f[0]||0,f[1]||0,f.length)}}),m},set(l){let h=mr.find(g=>g.id===l);c.id=h?l:Rc,o.uBare.value=h?0:1,o.uKind.value=h&&h.kind||0,h&&o.uCoat.value.set(...o_(vs(h.c)))}};return c}var{sin:Fn,cos:Pf,max:Rr,min:Lo,abs:Wu,exp:uA,floor:Lf,atan2:hA,PI:ts}=Math,ls=(n,e)=>1-uA(-n*e),Gr=(n,e,t)=>n+(e-n)*t,vr=(n,e,t)=>n<e?e:n>t?t:n,Po=n=>(n=vr(n,0,1),n*n*(3-2*n)),fA=n=>"car"+n[0].toUpperCase()+n.slice(1);function dA(n,e,t){let{pos:i,nrm:s,col:r,idx:o}=n,c=[],l=[],h=[],g=[],y=new Map,p=T=>(i[T*3+2]-e)*t,x=T=>{let f=y.get(T);if(f===void 0){f=c.length/3,y.set(T,f),c.push(i[T*3],i[T*3+1],i[T*3+2]);for(let m=0;m<4;m++)l.push(s[T*4+m]),h.push(r[T*4+m])}return f},v=(T,f)=>{let m=T<f?`${T},${f}`:`${f},${T}`,_=y.get(m);if(_===void 0){let E=p(T)/(p(T)-p(f));_=c.length/3,y.set(m,_);for(let S=0;S<3;S++)c.push(Gr(i[T*3+S],i[f*3+S],E));for(let S=0;S<4;S++)l.push(Math.round(Gr(s[T*4+S],s[f*4+S],E))),h.push(Math.round(Gr(r[T*4+S],r[f*4+S],E)))}return _};for(let T=0;T<o.length;T+=3){let f=[o[T],o[T+1],o[T+2]],m=[];for(let _=0;_<3;_++){let E=f[_],S=f[(_+1)%3];p(E)>=0&&m.push(x(E)),p(E)>=0!=p(S)>=0&&m.push(v(E,S))}for(let _=2;_<m.length;_++)g.push(m[0],m[_-1],m[_])}return Bt({pos:new Float32Array(c),nrm:new Int8Array(l),col:new Uint8Array(h),idx:c.length/3>65535?new Uint32Array(g):new Uint16Array(g)})}function f_({kit:n,M:e,ute:t,scene:i,fetchFile:s}){let r={lump:.45,freq:.36},o={lump:.4,freq:.7},c=Et({lump:.4,freq:.7,round:!0,rider:!0}),l={},h={},g=(f,m,_=c,E)=>{let S=new wt(n.get(f,E),_);return S.frustumCulled=!1,m.add(S),S},y=(f,m)=>{let _=new It;return m&&_.position.set(...m),f.add(_),_},p=new Yi(2,2,12,12);p.rotateX(-ts/2);{let f=p.attributes.uv;for(let m=0;m<f.count;m++)f.setY(m,1-f.getY(m))}let x=new wt(p,xi(null,.66));x.renderOrder=-3,x.material.depthTest=!1,x.frustumCulled=!1,x.visible=!1,x.position.y=.055,i.add(x);function v(f,m){let _=vl(f),E=fA(f),S=y(t);S.visible=!1;let A=(_.cut===void 0?[0]:[0,1]).map(()=>{let $=y(S);return{g:$,shell:y($)}}),M=A[A.length-1],d=$=>_.cut===void 0||$<_.cut?A[0]:M,b=_.walks||_.float!==void 0?y(A[0].shell):A[0].shell,L=e[E].pos.reduce(($,V,Q)=>Q%3===2?Rr($,-V):$,0),R=e[E].pos.reduce(($,V,Q)=>Q%3===2?Rr($,V):$,0),I=$p({front:L,back:R,low:_.walks?1.1:.55,high:_.walks?1:1.3,rows:_.rows,trim:_.trim}),D=I.mat(r,void 0,1,_.climb&&_.climb[""]),P=($,V,Q,X,he=_.coat)=>{let fe=n.get($,X),u=new wt(Vu(fe,he),I.mat(o,Q,1,_.climb&&_.climb[$.slice(E.length)]));return u.frustumCulled=!1,V.add(u),u},C=new wt(Vu(n.get(E),_.coat,_.trim),D),F=(_.wheels||[]).map(([$,V,Q,X,he,fe,u])=>{let j=d(V),Be=y(j.g,[$,Q,V]),He=_.rims?P(he,Be,[$,Q,V],{hub:_.rims},[_.rims]):g(he,Be,c),We=Q/(he==="wheel"?.52:.5);return He.scale.set(We*X,We,We),{hub:Be,w:He,x:$,y:Q,z:V,r:Q,up:0,steers:fe}});C.frustumCulled=!1,b.add(C);let Y=null,H={id:f,c:_,coat:I,root:S,halves:A,wheels:F,body:b,mate:_.mate,driver:_.driver,mateIn:_.walks||_.float!==void 0?b:d(_.mate[2]).shell,driverIn:_.walks||_.float!==void 0?b:d(_.driver[2]).shell,shadow:m,move:()=>!1,fleece:null,head:null,perch:null,front:0,back:0,seatFor:($,V)=>$==="head"?H.head:_.walks||_.float!==void 0?b:d(V).shell,surface:$=>e[$==="head"?E+"Head":E],part($){if(!(_.cut===void 0||$===!C.visible)&&(C.visible=!$,$&&!Y&&(Y=[-1,1].map((V,Q)=>{let X=A[Q].shell,he=new wt(Vu(dA(e[E],_.cut,V),_.coat,_.trim),D),fe=P(E+"Cut",X);return he.frustumCulled=!1,X.add(he),fe.position.z=_.cut+V*.059,[he,fe]})),Y))for(let V of Y)for(let Q of V)Q.visible=$}};h_[f]&&(H.move=h_[f]({car:H,c:_,own:E,add:g,dab:P,group:y,fine:c,kit:n,body:b,root:S}));let[q,z,O]=_.perch;return H.front=L,H.back=R,H.wide=Lo(1.5,Rr(.75,e[E].pos.reduce(($,V,Q)=>Q%3?$:Rr($,Wu(V)),0),...(_.wheels||[]).map($=>Wu($[0])+Rr(.28,.48*$[2])))),H.perch=[q,z??(fa(e[E],[q,9,O],[0,-1,0])||{p:[0,1.4]}).p[1],O],H.fleece=new wt(Yp(e,e[E],{low:.95,keep:[_.mate,[_.driver[0],_.driver[1]+.6,_.driver[2]]]}),c),H.fleece.frustumCulled=!1,H.fleece.visible=!1,b.add(H.fleece),H}function T(f){return l[f]?Promise.resolve(l[f]):h[f]||=s(`rides/${f}.bin`).then(m=>{for(let[E,S]of Object.entries(Kh(m)))e[E]||(e[E]=S);let _=new Nr(new Uint8Array(m,m.byteLength-65536,65536),256,256,gu);return _.magFilter=ss,_.minFilter=no,_.generateMipmaps=!0,_.anisotropy=4,_.needsUpdate=!0,l[f]=v(f,_)}).catch(m=>{throw delete h[f],m})}return{load:T,made:l,shade:x,dress(f){x.material.uniforms.map.value=f.shadow,x.scale.set(f.c.shade,1,f.c.shade)}}}var Jp=({hip:n,front:e,wide:t,back:i,neck:s,tail:r,beat:o,stride:c=.5,brisk:l=1,wild:h=0})=>({own:g,dab:y,group:p,body:x,car:v})=>{let T=[[-t,e],[t,e],[-t,i],[t,i]].map(([R,I])=>{let D=p(v.halves[0].shell,[R,n,I]);return y(g+"Leg",D,[R,n,I]),D}),f=p(x,s),m=p(x,r);y(g+"Head",f,s),y(g+"Tail",m,r),f.rotation.order="YXZ",v.head=f;let _=0,E=0,S=0,A=0,M=-1,d=1,b=2.2,L=0;return(R,I,D)=>{let P=D.brace?0:Lo(1,D.speed/9),C=D.speed>.4&&!D.brace?(1.1+P*1.9)*l:0,F=Lf(_*2),Y=D.up>.4&&!D.brace,H=D.fun>0&&!h?Fn((1.6-D.fun)/1.6*ts):0;_+=C*R;let q=0,z=0,O=0;if(h){let fe=D.brace||Y||D.dive>.05||D.shock;D.fun>L+.5&&!fe&&(M=0,d=1.45),L=D.fun,M>=0?(M+=R/(.95*d),(M>1||fe)&&(M=-1,b=2.4+2.2*Math.random())):C&&P>.4&&!fe&&(b-=R)<0&&(M=0,d=.85+.25*Math.random()),M>=0&&(q=Fn(ts*vr(M/.4,0,1)),z=Fn(ts*vr((M-.3)/.62,0,1)),O=Fn(ts*M)*d)}let $=(.24*q-.42*z)*d,V=Pf($),Q=Fn($);T.forEach((fe,u)=>{let j=(_+o[u])*2*ts,Be=D.brace?(u<2?.13:-.13)+.035*Fn(I*2.3+u%2*ts):Y?u<2?Gr(.8,1.4,D.dive):-.8:z>.02&&u>1?Gr(Fn(j)*.4,-1.45,z):q>.02&&u<2?1.15*q:H&&u<2&&A?1.1*H+.25*Fn(I*14+u*3):C?Fn(j)*(.14+c*P):0;if(fe.rotation.x+=(Be-fe.rotation.x)*ls(Y?9:30,R),fe.position.y=n+(Y||!C?0:Rr(0,Pf(j))*.16*P),h){let He=u<2?e:i,We=n*V-He*Q+.32*O-n;fe.position.z=n*Q+He*V,fe.position.y+=Rr(u<2?-.16:0,We)}});let X=C?Wu(Fn(_*2*ts+.6)):0;A=l>1?1:0,x.position.y=X*.12*P+.02*Fn(I*2.1)+.3*H*A+.32*O,x.rotation.set((C?.03*P*Fn(_*4*ts):0)+.2*H*A+$,0,D.brace?.035*Fn(I*2.3):.022*P*Fn(_*2*ts));let he=.5*Fn(I*.7)*Rr(0,Fn(I*.23));return E+=((D.look!==null?vr(D.look,-.8,.8):-D.steer*1.1+he)*(1-D.dive)-E)*ls(4,R),S+=((D.shock?.35:.05*Fn(I*1.5)+.07*Fn(_*4*ts+1)*P+.42*H*(1-A))-.5*D.dive+.3*q-.45*z-S)*ls(9,R),f.rotation.set(S,E,.04*Fn(I*1.9)),m.rotation.set(-.35*P-.1*Fn(I*2.3)-1.3*z,0,.42*Fn(I*3.1)*(.5+.5*Fn(I*.9))),!!C&&!Y&&Lf(_*2)!==F}},ay=({own:n,add:e,car:t,group:i},[s,r,o])=>{let c=[-.44,.44].map((g,y)=>{let p=i(t.halves[o<t.c.cut?0:1].shell,[s+g,r,o]),x=Et({lump:.4,freq:.7,round:!0});return e(n+"Lamp",p,x,y?void 0:{lampBlue:[236,52,40]}),{g:p,lit:x}}),l=0,h=0;return(g,y,p)=>(h+=((p.siren||p.party?1:0)-h)*ls(6,g),l+=g*(1.1+.7*h),c.forEach(({g:x,lit:v},T)=>{let f=Fn((l+T*.5)*2*ts),m=Rr(0,f)*(.45+.55*h);x.scale.set(1+.26*m,.86+.5*m,1+.26*m),v.uniforms.uGlow.value=h*Po(f*2.4+.2)*.85}),!1)},pA=[-.42,2.02,1.72],a_=[-.42,1.28,1.02],l_=[[.13,2.05,.62],[.36,1.5,2.35],[.72,1.25,4.3]],ly=[.46,1.46,-.72],c_=[0,1.78,-1.62],mA=[0,-1.42,0],u_=[[.62,.02,.02],[-.1,.36,.3],[-.34,1.72,1.7]],gA=n=>{let e=vr(n,-1,1),t=e<0?0:1,i=e<0?e+1:e;return u_[t].map((s,r)=>Gr(s,u_[t+1][r],i))},h_={cow:Jp({hip:1.16,front:-.66,wide:.38,back:.98,neck:[0,1.66,-.86],tail:[0,1.8,1.36],beat:[0,.5,.55,.05]}),unicorn:Jp({hip:1.28,front:-.62,wide:.29,back:.84,neck:[0,1.72,-.72],tail:[0,1.82,1.22],beat:[0,.5,.55,.05],stride:.62,brisk:1.12}),camel:Jp({hip:1.36,front:-.66,wide:.3,back:.88,neck:[0,1.74,-.92],tail:[0,1.8,1.18],beat:[0,.5,.08,.58],stride:.46,brisk:.86}),bull:Jp({hip:1.16,front:-.68,wide:.4,back:.98,neck:[0,1.62,-.92],tail:[0,1.8,1.36],beat:[0,.5,.55,.05],stride:.56,brisk:1,wild:1}),dodgem({own:n,add:e,car:t,group:i}){let s=i(t.halves[1].shell,[0,3.66,1]),r=e(n+"Spark",s);return(o,c,l)=>{let h=Lf(c*11),g=Fn(h*12.9898)*43758.5453,y=g-Lf(g),p=l.fun>0||l.speed>1&&y<.42+.5*Lo(1,l.slide||0);return s.visible=p,p&&(s.rotation.set(y*7,y*40,0),s.scale.setScalar(.55+.75*y+(l.fun>0?.5:0)),r.position.y=.03),!1}},fire(n){let e=ay(n,[0,2.5,-1.94]),t=n.group(n.car.halves[1].shell,[.52,2.44,2.62]);n.add(n.own+"Ladder",t);let i=0;return(s,r,o)=>(e(s,r,o),i+=((o.fun>0?1:o.party?.55+.35*Fn(r*2.4):0)-i)*ls(4.5,s),t.rotation.x=(.95*i+.004*Fn(r*17)*Lo(1,o.speed/9))*(1-o.dive),!1)},ambo:n=>ay(n,[0,2.59,-.62]),police:n=>ay(n,[0,2.06,-.06]),crane({own:n,add:e,group:t,car:i}){let s=i.halves[1].shell,r=t(s,pA),o=t(r),c=t(s),l=t(c),h=t(l),g=t(l),y=t(s,a_),p=t(s,a_);r.rotation.order="YXZ",l.rotation.order="ZXY",e(n+"Boom",r),e(n+"Tip",o),e(n+"Hook",h),e(n+"Rope",g),e(n+"Tube",y),e(n+"Ram",p),i.arm=r,i.bucket=h;let x=0,v=0,T=.3,f=1,m=2.2,_=0,E=0,S=0,A=0,M=0,d=0,b=new de,L=new de;return(R,I,D)=>{let P=D.fun>0?1-D.fun/1.6:0,C=P?Po(P/.28)*(1-Po((P-.52)/.46)):0,F=D.party&&!P?.45+.45*Fn(I*5):D.lift||0;x+=(F-x)*ls(4.5,R);let Y=vr(x,-1,1),H=Y<0?0:1,q=Y<0?Y+1:Y,[z,O,$]=l_[H].map((j,Be)=>Gr(j,l_[H+1][Be],q)),V=D.dive;T+=(Gr(Gr(z,.16,C),.05,V)+.008*Fn(I*1.4)-T)*ls(7,R),f+=(Gr(m<1.85||C>0?2.05:O,.35,V)-f)*ls(8,R),m+=(Rr(Gr(Gr($,.8,C),2.1,V),2.05*(1-Po((f-1.55)/.35)))-m)*ls(9,R);let Q=vr(-.4*(D.swing||0)-.1*D.steer,vr(-(T-.16)*1.8,-.4,0),.4);v+=(Q*(1-V)-v)*ls(4,R),r.rotation.set(T,v,0),o.position.z=-2.4-f,b.set(0,-.02,-2.56-f).applyEuler(r.rotation).add(r.position),c.position.copy(b);let X=Rr(.3,b.y-.16-m),he=vr((D.steer-M)/Rr(R,.004),-6,6),fe=vr((D.speed-d)/Rr(R,.004),-14,14);M=D.steer,d=D.speed,A+=(-(9/(.7+X))*E-1.1*A+.3*he+.5*Fn(I*1.9))*R,S+=(-(9/(.7+X))*_-1.1*S+.1*fe+.3*Fn(I*1.3))*R,E=vr(E+A*R,-.45,.45)*(1-.8*V),_=vr(_+S*R,m<2?-.03:-.35,.3)*(1-.8*V),l.rotation.set(_,0,E),g.scale.y=X,h.position.y=-X,L.set(0,-.16,-1.15).applyEuler(r.rotation).add(r.position).sub(y.position);let u=L.length();for(let j of[y,p])j.rotation.set(Math.asin(vr(L.y/u,-1,1)),hA(-L.x,-L.z),0,"YXZ");return p.scale.z=u,!1}},hover({own:n,add:e,group:t,body:i}){let s=[-.6,.6].map(o=>{let c=t(i,[o,1.52,2]);return e(n+"Fan",c),c}),r=0;return(o,c,l)=>(r+=o*(9+l.speed*1.6+(l.fun>0?14:0)),s.forEach((h,g)=>{h.rotation.z=g?r:-r}),!1)},ship({add:n,group:e,body:t}){let i=[-.92,.92].map(s=>{let r=e(t,[s,.7,1.9]);return n("flame",r).scale.setScalar(1.35),r});return(s,r,o)=>{let c=Lo(1,o.speed/9)+(o.fun>0?.8:0);return i.forEach((l,h)=>{l.scale.set(1,1,.45+.75*c+.18*Fn(r*31+h*2)),l.rotation.z=Lf(r*12+h)*1.3%(ts*2)}),!1}},boat({own:n,add:e,group:t,body:i,car:s,c:r}){let o=t(i,[0,.78,2.58]);o.rotation.order="YXZ",e(n+"Motor",o),s.tow=t(i,r.river.pole);let c=0,l=0,h=0,g=0,y=0;return(p,x,v)=>{y+=((p>.002?vr((v.speed-g)/p,-12,12):0)-y)*ls(4,p),g=v.speed;let T=Lo(1,v.speed/11),f=v.brace?0:1-v.dive;return h+=(.045*T+.01*y-h)*ls(5,p),i.rotation.set(f*(h+(.016+.012*T)*Fn(x*(1.9+1.6*T))+(v.fun>0?.16*Wu(Fn((1.6-v.fun)/1.6*ts*3))*Lo(1,v.fun):0)),0,f*.026*Fn(x*1.35+1)),i.position.y=f*(.03*Fn(x*2.3)*(1-.4*T)+.04*T+(v.fun>0?.3*Wu(Fn((1.6-v.fun)/1.6*ts*3))*Lo(1,v.fun):0)),c+=(vr(v.steer*.62,-.62,.62)-c)*ls(9,p),l+=(v.dive-l)*ls(8,p),o.rotation.set(.9*l+.012*Fn(x*43)*Lo(1,.4+v.speed/9),c,.01*Fn(x*37)),!1}},plane({own:n,add:e,dab:t,group:i,body:s,car:r}){let o=[[1.95,-.5,-1.7,.53],[4.15,-.24,-.22,.46]],c=[],l=new oi().setFromRotationMatrix(new $n().makeBasis(new de(0,0,1),new de(-1,0,0),new de(0,-1,0))),h=new oi,g=[1,-1].map(_=>{let E=i(s,[_*.92,1.16,0]),S=i(E);S.scale.x=_,t(n+"Wing",S,[.92,1.16,0]);for(let[A,M,d,b]of o){let L=i(S,[A,M,d+.1]);L.scale.setScalar(b/.53),e(n+"Fan",L),c.push(L)}return E}),y=e(n+"Gear",s),p=0,x=0,v=0,T=0,f=1,m=0;return(_,E,S)=>{let A=S.fun>0?1-S.fun/1.6:0;return m+=_*(S.sky?15:5+(S.fun>0?12:0)),c.forEach((M,d)=>{M.rotation.z=m+d}),x+=(S.dive-x)*ls(12,_),v+=((S.party?.34*Fn(E*7):S.sky?.045+.022*Fn(E*2.1)+.05*Wu(S.steer):.012*Fn(E*1.7))-v)*ls(9,_),p=v*(1-x),g.forEach((M,d)=>{M.rotation.set(0,0,p),h.copy(M.quaternion).slerp(l,Po(x)),d&&h.set(h.x,-h.y,-h.z,h.w),M.quaternion.copy(h),M.position.y=1.16+1.4*Po(x)}),T=S.sky&&A?Po(A/.86)*2*ts*(S.spin||1):0,s.rotation.z=T,s.position.set(1.75*Fn(T),1.75*(1-Pf(T))+(T?4.6*Fn(Lo(1,A/.9)*ts):0),0),f+=((S.sky?0:1)-f)*ls(3,_),y.visible=f>.03,y.position.y=.55*(1-f),y.scale.y=Rr(.05,f),!1}},digger({c:n,own:e,add:t,dab:i,group:s,fine:r,root:o,car:c}){let l=s(c.halves[0].shell,ly),h=s(l,c_),g=s(h,mA);i(e+"Boom",l,ly),i(e+"Dipper",h,ly.map((b,L)=>b+c_[L])),t(e+"Bucket",g);let y=0,p=0,x=0,v=0,T=0,f=0;c.arm=l,c.bucket=g;let m=26,_=1.32,E=.345,S=2*ts*E+4*_,A=t(e+"Pad",o).geometry;o.children.pop();let M=[0,1].map(b=>{let L=new xs(A,r,m*2);return L.frustumCulled=!1,L.instanceMatrix.setUsage(Ea),c.halves[b].g.add(L),L}),d=new Qr;return(b,L,R)=>{f+=R.speed*b;let I=Lo(1,R.speed/9),D=R.dive,P=R.fun>0?1-R.fun/1.6:0,C=P?Po(P/.26)*(1-Po((P-.56)/.4)):0,F=P?Po((P-.28)/.3)*(1-Po((P-.86)/.14)):0,Y=ls(9,b),H=R.party&&!P?.5+.5*Fn(L*6):R.lift||0;y+=(H-y)*ls(5.5,b),p+=((R.swing||0)-p)*ls(5,b);let[q,z,O]=gA(Gr(y,-1,C)*(1-D));x+=(q+.03*Fn(L*1.3)+.02*I*Fn(L*9)+.3*D-x)*ls(14,b),v+=(z+.04*Fn(L*1.3+1)+.5*D-v)*ls(14,b),T+=(O+.04*Fn(L*1.7)+.95*F-T)*Y,l.rotation.set(-x,-R.steer*.35-.42*p,0),h.rotation.x=v,g.rotation.x=-T;let $=[0,0];for(let V=0;V<m*2;V++){let Q=(V%m/m*S-f)%S;Q<0&&(Q+=S);let X,he,fe;if(Q<2*_)X=2*E,he=_-Q,fe=0;else if(Q<2*_+ts*E){let j=(Q-2*_)/E;X=E+E*Pf(j),he=-_-E*Fn(j),fe=j}else if(Q<4*_+ts*E)X=0,he=-_+Q-2*_-ts*E,fe=ts;else{let j=(Q-4*_-ts*E)/E;X=E-E*Pf(j),he=_+E*Fn(j),fe=ts+j}let u=he<n.cut?0:1;d.position.set(V<m?-.82:.82,X+.075,he),d.rotation.set(fe,0,0),d.updateMatrix(),M[u].setMatrixAt($[u]++,d.matrix)}return M.forEach((V,Q)=>{V.count=$[Q],V.instanceMatrix.needsUpdate=!0}),!1}}};var{sin:Ys,cos:d_,max:p_,min:yA,abs:m_,exp:xA,PI:Cc}=Math,Df=(n=0,e=0,t=0)=>new de(n,e,t),Nf=(n,e)=>1-xA(-n*e),kf=(n,e,t)=>n+(e-n)*t,Uf=.55,Ff={mate:[0,2.76,.86],driver:[0,2.66,-.22]},vA=[[-1,-.9],[1,-.9],[-1,2],[1,2]],_A=[0,.5,.55,.05];function g_(n){let e=new It,t=new It,i=new It,s=new It,r=[Df(),Df(),Df(),Df()],{coat:o}=vl("dino"),c=$p({front:3.4,back:3.2,low:1.2,high:1.6}),l={lump:.5,freq:.2},h={lump:.4,freq:.6},g=(S,A,M,d=[0,0,0])=>{let b=new wt(Vu(n.get(S),o),c.mat(A,d.map(L=>L*Uf),Uf));return b.frustumCulled=!1,M.add(b),b},y=(S,A,M)=>{let d=new wt(n.get(S),A);return d.frustumCulled=!1,M.add(d),d};e.add(t,s),t.scale.setScalar(Uf),t.add(i),g("rideBody",l,i),g("dinoNeck",{...l,neck:r},i,[0,2,-3]);let p=new It;p.rotation.order="YXZ",i.add(p),g("dinoHead",h,p,[0,8.3,-4.9]);let x=y("dinoJaw",Et({...h,round:!0}),p);x.position.y=-.08;let v=vA.map(([S,A])=>{let M=new It;return M.position.set(S,3,A),g("rideLeg",l,M,[S,3,A]),t.add(M),M}),T=y("saddle",Et({lump:.4,freq:.5,round:!0}),s),f=Df(0,8.3,-4.9),m=0,_=0,E=0;return e.visible=!1,{root:e,deck:s,head:p,coat:c,hide(S){let A=S.rideBody,M=S.saddle,d=A.pos.length/3;return{pos:new Float32Array([...A.pos.map(b=>b*Uf),...M.pos]),idx:new Uint32Array([...A.idx,...[...M.idx].map(b=>b+d)])}},colour(S){T.geometry=n.get("saddle",{blanket:S})},step(S,A,{speed:M,steer:d,up:b,brace:L,shock:R,party:I,look:D,dive:P=0,low:C=!1}){let F=L?0:yA(1,M/9),Y=M>.4&&!L?.9+F*1.75:0,H=Math.floor(m*2);m+=Y*S;let q=.12+.46*F,z=b>.4&&!L;v.forEach((he,fe)=>{let u=(m+_A[fe])*2*Cc,j=L?(fe<2?.1:-.1)+.03*Ys(A*2.3+fe%2*Cc):z?fe<2?kf(.75,1.5,P):-.75:Y?Ys(u)*q:0;he.rotation.x+=(j-he.rotation.x)*Nf(z?9:30,S),he.position.y=3+(z||!Y?0:p_(0,d_(u))*.42*F)});let O=Y?m_(Ys(m*2*Cc+.6)):0,$=O*.34*F+.05*Ys(A*2.1);i.position.y=$,i.rotation.set(Y?.035*F*Ys(m*4*Cc):0,0,.03*F*Ys(m*2*Cc)),s.position.y=$*Uf,s.rotation.set(i.rotation.x*.8,0,i.rotation.z*.8);let V=.55*Ys(A*.7)*p_(0,Ys(A*.23)),Q=D!==null?D:-d*1.5+V;E+=(Q-E)*Nf(4,S),f.x+=(-Ys(E)*2.6-f.x)*Nf(5,S),f.y+=((R?9:(C?6.6:8.3)+.35*Ys(m*4*Cc)*F+.15*Ys(A*1.4))-f.y)*Nf(8,S),f.z=kf(C?-5.3:-4.9,-4.2,m_(Ys(E))),P&&(f.x*=1-P,f.y=kf(f.y,3.7,P),f.z=kf(f.z,-7.2,P),E*=1-P),p.position.copy(f);let X=R?.35:-.12+.1*Ys(m*4*Cc+1)*F;return p.rotation.set(X,E*.9,.06*Ys(A*1.9)),_+=((R||I?.55+.2*Ys(A*14):.1+.05*Ys(A*2.4))-_)*Nf(14,S),x.rotation.x=-_,r[0].set(0,3.55,.1),r[3].copy(f),r[2].set(f.x+Ys(E)*1.9,f.y+.7*(1-P),f.z+d_(E)*2.2),r[1].set(f.x*.12,kf(C?5.9:6.6,3.7,P),-2.7),Y&&!z&&Math.floor(m*2)!==H}}}var{sin:Ht,cos:zi,max:En,min:ns,abs:Qn,exp:zf,sign:_r,hypot:Cl,atan2:Ds,asin:x_,random:Ic,floor:Of,PI:vi}=Math,$s=(n=0,e=0,t=0)=>new de(n,e,t),Cn=(n,e,t)=>n<e?e:n>t?t:n,Gi=(n,e)=>1-zf(-n*e),cs=(n,e,t)=>n+(e-n)*t,Mi=n=>(n=Cn(n,0,1),n*n*(3-2*n)),Il={hip:[.27,.6,.04],arm:[.36,1.02,-.2],tail:[0,.72,.3],neck:[0,1.22,-.06],jaw:[0,.2,-.14]},Zp=1.12,cy=$s(0,.5,-.05),uy=$s(0,-.52,-.95),bA=$s(0,-.47,-.57),y_=[x_(-.52/uy.length()),uy.length()],wA=new oi().setFromAxisAngle($s(1,0,0),-vi/2);function SA(n){let e=Et({lump:.4,freq:.6,round:!0,rider:!0}),t=new It,i=new It,s=(R,I)=>{let D=new It;return D.position.set(...R),I.add(D),D},r=(R,I,D)=>{let P=new wt(n.get(R),e);return P.frustumCulled=!1,D&&(P.scale.x=-1),I.add(P),P};t.scale.setScalar(Zp),t.add(i),r("babyBody",i);let o=s(Il.tail,i),c=s(Il.neck,i),l=s(Il.jaw,c);r("babyTail",o),r("babyHead",c),r("babyJaw",l);let h=r("babyLids",c);o.rotation.order=c.rotation.order="YXZ";let g=r("eggTop",c);g.scale.setScalar(.66),g.position.set(.04,.34,.1),g.rotation.set(-.12,.4,-.1);let y={babyPuffer:"babyBeanie",babyCoat:"babyHood"},p=(R,[I,D,P],C)=>[-1,1].map(F=>{let Y=s([F*I,D,P],C);return r(R,Y,F<0),Y}),x=p("babyLeg",Il.hip,t),v=p("babyArm",Il.arm,i),T=p("babyWing",[.17,1.16,.2],i),f=Object.keys(y).map(R=>[r(R,i),r(y[R],c),...[0,1].map(I=>r(R+"Arm",v[I],!I))]),m=0,_=0,E=0,S=0,A=2,M=0,d=0,b=0,L=$s();return{root:t,head:c,cap:g,mouth:L,skin:e,wear(R){f.forEach((I,D)=>I.forEach((P,C)=>{P.visible=D===R&&(C!==1||!g.visible)}))},land(R=1){S=R},step(R,I,{speed:D,up:P,rise:C=0,trick:F=0,kind:Y=0,swim:H=0,want:q=0,look:z=[0,0],glad:O=!1,steer:$=0,eating:V=!1,fly:Q=0,hold:X=0,sit:he=0}){let fe=Of(m);m+=(2.7+.12*En(0,C))*R*(Q>.02?1:0),T.forEach((Ge,be)=>{let Ee=be?1:-1,at=Ht(m*2*vi);if(Ge.visible=Q>.02,!Ge.visible)return;let Ne=1.32*Mi(Q)*(1+.25*Ht(ns(1,Q)*vi));Ge.scale.setScalar(En(.01,Ne)),Ge.rotation.set(.1+.22*zi(m*2*vi),0,Ee*(.3+.78*at)*Q+Ee*1.2*(1-Q))});let u=ns(1,D/7),j=P>.12&&!H&&X<.5&&he<.5,Be=H?2:D>.4?1.7+u*2:0,He=Of(_*2);_+=Be*R;let We=_*2*vi,tt=1-u;S*=zf(-6*R);let rt=S*zi(S*9)*.22+(j?-Cn(C*.02,-.1,.12):0)-.02*Ht(I*2.6)*tt,pt=j||H?0:Qn(Ht(We))*.13*u+(O?Qn(Ht(I*8))*.2:0);t.scale.set(Zp*(1+rt*.55),Zp*(1-rt),Zp*(1+rt*.55)),i.position.y=pt;let mt=j?-.1:-.2*u-.09*En(X,he);return i.rotation.set(cs(mt,.5,H),0,.07*Ht(We)*u-$*.16+(O?.1*Ht(I*8):0)),x.forEach((Ge,be)=>{let Ee=We+be*vi,at=H?Ht(Ee)*.7+.5:j?cs(be?.7:-.5,-.55+.28*Ht(I*7+be*vi),Q):Be?Ht(Ee)*.95*u:0;Ge.rotation.x+=(at*(1-En(X,he))-Ge.rotation.x)*Gi(j?12:40,R),Ge.position.y=Il.hip[1]+(j||H||!Be?pt*.8:En(0,zi(Ee))*.2*u),Ge.position.z=Il.hip[2]+(j?0:.03)}),v.forEach((Ge,be)=>{let Ee=be?1:-1,at=V?0:O?2.5+.35*Ht(I*13+be):j?cs(1.9,1.5+.15*Ht(I*5+be),Q):0,Ne=at||(X>.5?.74:he>.5?.36+.22*Ee*$:H?1+.7*Ht(We+be*vi):.35+.45*Ht(We+be*vi)*u+.08*Ht(I*2.2+be));Ge.rotation.x+=(Ne-Ge.rotation.x)*Gi(V?34:16,R),Ge.rotation.z+=((at?Ee*.55:X>.5?0:he>.5?Ee*-.52:Ee*.22)-Ge.rotation.z)*Gi(12,R)}),b+=(O?9:2.6+5*u)*R,o.rotation.set(-.1+(j?cs(-.35,.34,Q):0)+.1*Ht(We*2)*u,(.22+.16*u+(O?.3:0))*Ht(b)+$*.35,0),M+=(Cn(z[0],-1.1,1.1)-M)*Gi(7,R),d+=(Cn(z[1],-.5,.6)-d)*Gi(7,R),c.position.y=Il.neck[1]+pt*.12,c.rotation.set(-i.rotation.x*.85+d+.06*Ht(We*2+.8)*u+(O?.16:0),M-$*.2,.09*Ht(I*1.7)*tt-i.rotation.z*.7),E+=(En(q,O?.55:.07+.05*Ht(I*2.4))-E)*Gi(22,R),l.rotation.x=-E,(A-=R)<0&&(A=1.6+Ic()*3.2),h.visible=A<.12,i.updateWorldMatrix(!0,!0),L.set(0,.22,-.62).applyMatrix4(c.matrixWorld),Q>.5&&Of(m)!==fe?"flap":!j&&!H&&!!Be&&Of(_*2)!==He}}}function v_(n,{G:e,ute:t,scene:i,shade:s,camera:r,coins:o,coinX:c,coinS:l,ours:h,ahead:g,roadX:y,roadSlope:p,gap:x,fork:v,act:T,sound:f,level:m,rivers:_,FOLLOW:E,END:S}){let A=SA(n),{root:M}=A,d=(B,ee=i)=>{let ae=new wt(n.get(B),A.skin);return ae.frustumCulled=!1,ae.visible=!1,ee.add(ae),ae},b=new It,L=new It;i.add(b),b.add(L),L.add(M),b.visible=!1;let R=d("eggWhole"),I=[d("eggTop"),d("eggBottom")].map(B=>({m:B,t:9,v:$s(),r:$s()})),D=$s(),P=$s(),C=.66,F=[.3,.12],Y=new It,H=new It,q=null;L.add(Y,H),Y.visible=H.visible=!1;let z=(B,ee)=>{if(B.children.length)return!0;if(!ee.every(ae=>n.has(ae)))return!1;for(let ae of ee){let le=new wt(n.get(ae),A.skin);le.frustumCulled=!1,B.add(le)}return!0},O=B=>En(.001,B*(1+.35*Ht(ns(1,B)*vi))),$=new It,V=[$s(),$s(),$s(),$s()],Q=(()=>{let ae=[],le=[],Z=[],re=[],Ce=[[255,238,196],[238,78,58]];for(let N=0;N<=68;N++)for(let ge=0;ge<=7;ge++){let De=ge/7*2*vi,Ue=.052*(1+.16*Ht(De*2+N*1.1));if(ae.push(Ue*zi(De),N/68*8,Ue*Ht(De)),le.push(127*zi(De),0,127*Ht(De),127),Z.push(...Ce[Of((De/vi+N*.36)%2)],255),N&&ge){let Je=N*8+ge,Qe=Je-7-1;re.push(Qe-1,Je-1,Qe,Qe,Je-1,Je)}}let Pe=new wt(Bt({pos:new Float32Array(ae),nrm:new Int8Array(le),col:new Uint8Array(Z),idx:new Uint16Array(re)}),Et({lump:.4,freq:1.4,neck:V}));return Pe.material.side=to,Pe.frustumCulled=!1,Pe.visible=!1,i.add(Pe),Pe})();L.add($),$.visible=!1;let X=12,he=1.5,fe=12,u={on:!1,player:!1,idle:99,x:0,y:0,press:0,wing:!1,fly:0,up:!1,spring:!1,po:0,hops:!1,dip:0,big:!1,kart:0,slide:0,slew:0,spun:0,way:1,bang:0,ram:0,next:0,run:6,o:-3,vs:0,vo:0,h:0,vh:0,yaw:0,kind:0,air:0,long:.85,twist:0,eat:0,chew:0,hatch:-1,capT:0,swim:0,wet:!1,happy:0,side:-1,target:null,leapt:null,squeak:0,ride:0,bump:0,held:0,whip:null,mouth:A.mouth,root:b,tot:A,egg:R,get size(){return e.sky?e.sky.tot:1},fresh(B,ee){Object.assign(u,{on:B,idle:u.player?0:99,vs:0,vo:0,h:ee?13:0,vh:ee?-1:0,yaw:0,twist:0,eat:0,chew:0,swim:0,wet:!1,happy:ee?1.6:0,side:-1,run:e.run+5.5,o:e.mode==="title"?0:-3.2,target:null,leapt:null,ride:0,bump:0,held:0,whip:null,fly:0,up:!1,po:0,hops:!1,dip:0,big:!1,slide:0,slew:0,spun:0,bang:1,ram:0,next:e.time+9,kart:ee&&e.car==="dodgem"&&e.mode!=="title"?1:0,hatch:B&&!ee&&e.mode!=="title"&&!e.sky?0:-1,press:0,air:ee?.01:0,long:1.2,kind:0}),A.cap.visible=u.hatch>=0,u.capT=0;for(let ae of I)ae.t=9;R.visible=!1,b.visible=B&&u.hatch<0,s.visible=!1,b.scale.setScalar(u.size),L.position.set(0,0,0),L.rotation.set(0,0,0),$.visible=Q.visible=!1,L.rotation.order="XYZ",e.river&&(Object.assign(u,{run:e.run-e.river.pole[2]-e.river.line-.4,o:0,v:e.speed,h:ee?13:0,whirl:0,arc:null,kart:0,hatch:-1,sway:0,fell:0,pick:0}),A.cap.visible=!1,Y.visible=H.visible=!1,b.visible=B),e.sky&&(Object.assign(u,{run:e.run+24,o:-7,h:30,vh:0,loop:0,fly:0,air:1,happy:1.2}),M.position.set(0,0,0),Y.visible=H.visible=!1)},join(){if(!(u.on||e.stage!=="go")){if(u.fresh(!0,!1),e.sky){u.side=e.o>0?-1:1,u.o=e.o+u.side*7,f.whee();return}u.side=e.o>0?-1:1,u.run=e.run+7*e.f,u.o=Cn(e.o+u.side*3.4,-6,6),u.hatch=-.55,f.whee()}},takes(B,ee,ae,le){if(!u.on||u.leapt||e.stage!=="go"&&e.stage!=="shop")return!1;let Z=u.hatch>-.9,re=Z?R.position:b.position,Ce=Qn(ee-re.x),Pe=Qn(ae+re.z),N=re.y;return e.sky?Ce<5&&Pe<5&&Qn(N+4.4-le)<(B.kind==="loon"?7.5:5.5)&&(B.kind!=="loon"||B.low):Z?u.hatch>-.15&&B.kind!=="loon"&&Ce<1.4&&Pe<1.4&&le<2.7:B.kind==="loon"?B.low&&Ce<1.9&&Pe<1.9&&u.h>.35||Ce<1&&Pe<1.3&&N+2.8>le-1.9&&N<le+.8:B.kind==="high"||u.ride>.3?Ce<1.4&&Pe<1.4&&N+2.8>le-.85&&N<le+1.1:Ce<1.5&&Pe<1.5&&N<le+(u.up||u.hops?2.6:1.1)},bite(B,ee,ae,le){A.head.worldToLocal(P.copy(ee)).sub(cy);let Z=En(.01,P.length());B.big=ae,B.way=[Ds(P.x,-P.z),x_(Cn(P.y/Z,-1,1)),Z],B.turned=(B.turned||new oi).setFromEuler(le)},gulp(B,ee,ae,le){let Z=Mi(ee/.72),re=Cn((ee-.72)/.28,0,1),Ce=cs(cs(B.big,.45,Z),.16,re),Pe=.54*Ce,[N,ge,De]=B.way,Ue=N*(1-Z),Je=cs(ge,y_[0],Z);ee<.92&&(u.eat=.05);let Qe=En(cs(De,y_[1],Z),.64+Pe+.21*En(0,zi(Ue)*zi(Je+.22))**3+.4*En(0,Ht(Je))**4),dt=Qe*Ht(Je),Xe=En(Qe*zi(Je),(.54+Pe)*Mi((dt+2.25)/.35)*Mi((-.35-dt)/.3));return A.head.localToWorld(ae.set(Xe*Ht(Ue),dt,-Xe*zi(Ue)).lerp(bA,re).add(cy)),A.head.getWorldQuaternion(le).multiply(wA),le.slerp(B.turned,1-Z),Ce},over:(B,ee,ae,le,Z)=>u.on&&b.visible?En(ee,cs(ee,b.position.y+2.95*u.size+.62*le,Mi((2.5-Cl(B-b.position.x,ae-b.position.z)/u.size)/1.2)*Mi(Z*5))):ee,lips:B=>A.head.localToWorld(B.copy(uy).add(cy)),out:$s(0,0,-1),ate(){u.eat=0,u.chew=.42,u.happy=En(u.happy,0),f.nibble()},hop(B=1){if(u.on){if(e.sky){u.squeak<=0&&(f.squeak(u.kind),u.squeak=.16),u.loop>0||(u.loop=1.1,u.kind=(u.kind+1)%4,f.whee()),A.cap.visible&&Fe();return}if(u.hatch>=0){u.hatch=En(u.hatch,.9);return}if(u.squeak<=0&&(f.squeak(u.kind),u.squeak=.16),u.hops){u.big=!0,u.eat=En(u.eat,.2);return}u.h<.05||u.swim>.5?(u.vh=7.4*B,u.h=En(u.h,.01),u.air=.001,u.long=2*u.vh/17,u.kind=(u.kind+1)%4,u.swim>.5&&T.drops(D.copy(b.position).setY(.2),9,2.6),u.capT>1.5&&A.cap.visible&&Fe()):u.twist<=0&&(u.twist=.5),u.eat=En(u.eat,.2)}},step(B,ee){if(!u.on)return;let ae=e.mode!=="title",le=e.back?-1:1,Z=(u.run-e.run)*e.f,re=u.o-e.o;for(u.squeak-=B,u.idle+=B,(Qn(u.x)>.25||Qn(u.y)>.25||u.press||u.wing||u.spring)&&(u.idle=0);u.press>0;)u.press--,u.hop();for(let Ye of I)k(Ye,B);if(e.sky){Ut(B,ee);return}if(e.river){ke(B,ee);return}if(u.hatch>-.9&&(a(B,ee,Z),u.hatch>=0||R.visible))return;let Ce=u.player&&u.idle<fe,Pe=e.stage==="chest"||e.stage==="open"||e.stage==="end",N=m().cutting,ge=e.stage==="shop",De=0,Ue=0,Je=e.stage!=="go"||N;Ce&&ae&&!Pe&&!N?(De=u.x*le,Ue=-u.y*le*e.f):ae&&!Je&&([De,Ue]=Ge(Z));{let Ye=u.up;u.up=Ce&&ae&&!Pe&&!N&&!ge&&u.wing&&u.ride<=0&&!u.leapt&&e.stage==="go"&&(u.h>.02||u.vh>0),u.up&&!Ye&&(f.whee(),T.count("fly"),u.capT>.8&&A.cap.visible&&Fe())}{let Ye=u.hops;u.hops=Ce&&ae&&!Pe&&!N&&!ge&&u.spring&&!u.up&&u.ride<=0&&!u.leapt&&e.stage==="go"&&u.swim<.5&&!(u.wet&&u.h<.05)&&z(Y,["pogo","pogoSpring"]),u.hops&&!Ye&&(u.dip=0,u.big=!1,u.h<.05&&tt(7.4),f.twang(1.3),T.count("pogo"),u.capT>.8&&A.cap.visible&&Fe())}let Qe=u.leapt?u.kart>.5:ae&&e.car==="dodgem"&&u.ride<=0&&!u.hops&&u.po<.4&&z(H,["carDodgemTot"]);Qe&&u.kart<.02&&!H.visible&&f.pop(),u.kart+=Cn((Qe?1:0)-u.kart,-B/.22,B/.32),u.spun=En(0,u.spun-B),u.bang-=B;let dt=u.kart>.5;if(!ae){be(B,ee,0,e.speed);return}if(u.leapt||e.stage==="leap"||e.stage==="gone"){ue(B,ee);return}if(Pe||N||ge){let Ye=Pe?[e.place===2?4.2:Me[0],Me[1]]:ge?[9.5,5.4]:[8.4,-2.6],tn=Ye[1]+(Ce&&Pe?u.x*.8:0),Kt=tn-u.o,bn=Ye[0]-Z,Tt=Cl(Kt,bn),$t=ns(7,Tt*4);u.vs+=((Tt>.05?bn/Tt*$t*e.f:0)-u.vs)*Gi(10,B),u.vo+=((Tt>.05?Kt/Tt*$t:0)-u.vo)*Gi(10,B),u.run+=u.vs*B,u.o+=u.vo*B,mt(B,-8,8),be(B,ee,u.vo,u.vs);return}let Xe=e.f*e.speed*(e.turn>0?zi(e.spin)*e.f:1),qt=ns(X,(S-3.4-e.run)*e.f>0&&e.f>0?En(he,S-(e.place===2?4.4:3.6)-e.run):X),bt=e.tall,ct=bt?13:7.6,Vt=Xe+Ue*7*e.f,un=De*8.4,Dn=Z;u.spun>.35&&(Vt=cs(Vt,Xe,.8),un*=.2);let xe=Cn(Dn,dt?-.3:he,qt)-Dn;xe&&(Vt=Xe+e.f*Cn(xe*5,-14,16)+(_r(xe)===_r(Ue)?Ue*3*e.f:0));let Ve=En(3.4,r.aspect*.4245*(En(Dn,0)+8.6)-1.5),Te=E*e.o,Re=En(-ns(7,m().edge(-1,u.run)+.4),e.peek>.3?-9:Te-Ve),gt=ns(ns(7,m().edge(1,u.run)+.4),e.peek>.3?9:Te+Ve),Mt=bt?2.5:2.1,Ft=!dt&&Dn<ct&&Dn>-e.reach[1]-.8;if(Ft&&Qn(re)<Mt){let Ye=Qn(De)>.3?_r(De):re?_r(re):u.side;(Ye>0?gt-e.o<Mt+.1:e.o-Re<Mt+.1)&&(Ye=-Ye),Ye*re<0&&Dn<e.reach[0]+.8?(Vt=Xe+e.f*9,un=-Ye*En(0,1.9-Qn(re))*6):un=Ye*En(Qn(un),6.5+(e.vo*Ye>0?Qn(e.vo):0))}u.o<Re?un=En(un,ns(9,(Re-u.o)*5)):u.o>gt?un=ns(un,En(-9,(gt-u.o)*5)):un=Cn(un,(Re-u.o)*6,(gt-u.o)*6),Ft&&Qn(re)<Mt&&(u.o<=Re+.2||u.o>=gt-.2)&&(Vt=Xe+e.f*9);{let Ye=dt?Cn((un-u.vo)*.1*e.f,-.75,.75):0;u.slew+=(70*(Ye-u.slide)-7.5*u.slew)*B,u.slide+=u.slew*B}if(u.vs+=(Vt-u.vs)*Gi(dt?4:9,B),u.vo+=(un-u.vo)*Gi(dt?3.4:11,B),u.run+=u.vs*B,u.o+=u.vo*B,dt&&(u.o<Re-.2||u.o>gt+.2)){let Ye=u.o<Re?1:-1;u.o=Ye>0?Re-.2:gt+.2,u.vo*Ye<0&&(u.vo*Ye<-3.5&&f.bonk(.4),u.vo*=-.55)}if(Qn(re)>1&&(u.side=_r(re)),dt)Be(B,Re,gt);else{let Ye=(u.run-e.run)*e.f,tn=u.o-e.o;if(Ye>-e.reach[1]&&Ye<e.reach[0]&&Qn(tn)<1.65)if(u.o>gt-.3&&tn>0||u.o<Re+.3&&tn<0)u.run+=e.f*(e.reach[0]-Ye)*Gi(12,B);else{let Kt=_r(tn||u.side)*1.65-tn;u.o+=Qn(Kt)<.5?Kt:Kt*Gi(16,B)}}u.ride>0||mt(B,Re,gt),be(B,ee,u.vo,u.vs)},showAll(B){Q.visible=B,b.visible=R.visible=s.visible=A.cap.visible=B;for(let ee of I)ee.m.visible=B;Y.visible=B&&z(Y,["pogo","pogoSpring"]),B&&Y.scale.setScalar(1)}},j=(B,ee,ae)=>{let le=Qn(zi(B)),Z=Qn(Ht(B)),re=(le+Z-1)*.75;return[le*ae+Z*ee-re,le*ee+Z*ae-re]};function Be(B,ee,ae){let le=e.s+u.run-e.run,Z=u.o-e.o,re=(u.run-e.run)*e.f,[Ce,Pe]=j(t.rotation.y+Math.atan(p(e.s)),1.94,1.3),[N,ge]=j(b.rotation.y+Math.atan(p(le)),1.38,1.04),De=Ce+N-Qn(Z),Ue=Pe+ge-Qn(re);if(De<=0||Ue<=0||e.turn>0)return;let Je=_r(Z)||u.side,Qe=_r(re)||1,dt=De<Ue,Xe=ns(dt?De:Ue,14*B),qt=dt?(e.vo-u.vo)*Je:(e.speed-u.vs*e.f)*Qe;if(dt?(Je>0?u.o>ae-.2:u.o<ee+.2)?T.shove(-Je*Xe,0):u.o+=Je*Xe:u.run+=Qe*e.f*Xe,qt>3&&u.bang<=0){let bt=Cn(qt,5,12),ct=qt>8.5?2:1,Vt=dt?_r(re||.1)*Je:_r(Z||.1)*Qe;u.bang=1.8,u.ram=0,u.spun=1.25,u.way=Vt*ct,u.happy=.9,dt?(u.vo=Je*(bt*.75+2),T.knock(-Je*(bt*.5+1.5),.88)):(u.vs=e.f*(e.speed+Qe*(bt*.7+4)),T.knock(-(_r(Z)||1)*1.5,Qe>0?.5:1.1)),T.spinOut(-Vt*ct),D.copy(b.position).lerp(t.position,.45).setY(.75),T.burst(D,18,6),T.puffs(D,5),f.bonk(1),f.giggle(.25),f.squeak(3),T.count("bang");return}if(qt>0)if(dt){let bt=(e.vo+u.vo)/2;u.vo=bt+Je*1.4,T.shove(0,bt-Je*1-e.vo)}else u.vs=e.f*(e.speed+Qe*1.5)}let He=2.3,We=.72,tt=B=>{u.swim>.5&&T.drops(D.copy(b.position).setY(.2),9,2.6),u.vh=B,u.h=En(u.h,.01),u.air=.001,u.long=2*B/17,u.kind=(u.kind+1)%4},rt=(B,ee)=>Cn((B+8.5*ee*ee)/ee,5,10.8),pt=tt;function mt(B,ee,ae){let le=e.s+u.run-e.run,Z=y(le)+u.o,re=-le,Ce=!1,Pe=()=>u.h<.05&&u.vh<=0,N=(Ue,Je)=>{Z+=Ue,re+=Je,u.o+=Ue,u.run-=Je};u.bump=En(0,u.bump-B);for(let Ue of m().solid()){let Je=Z-Ue.x,Qe=re-Ue.z,dt=Cl(Je,Qe),Xe=Ue.r+.5+(e.river?.85:.45*u.kart);if(dt>14)continue;if(!Ue.tall&&Ue.low<1&&Ue.top>.3){if(dt<Ue.r+.25&&u.vh<0&&u.h>Ue.top-1.1&&u.h<Ue.top+.1){u.h=Ue.top,tt(7.2),u.happy=En(u.happy,.3),Ue.hit&&Ue.hit(Ue.who),f.boing(),u.bump<=0&&(f.giggle(),u.bump=1.2),T.count("tot");continue}if(Pe()){let Dn=-u.vs,xe=u.vo*u.vo+Dn*Dn,Ve=xe>1?-(Je*u.vo+Qe*Dn)/xe:9;if(Ve>.1&&Ve<We&&Cl(Je+u.vo*Ve,Qe+Dn*Ve)<Ue.r){tt(rt(Ue.top+.12,Ve));continue}dt<Xe&&tt(9.6)}}if(dt>=Xe||u.h>Ue.top-(Ue.tall?.15:.5)||u.h+1.7<Ue.low)continue;dt<.02&&(Je=.02,Qe=0,dt=.02);let qt=Je/dt,bt=Qe/dt,ct=u.vo*qt-u.vs*bt,Vt=Xe-dt<.4?1:Gi(30,B);Ce=!0,N(qt*(Xe-dt)*Vt,bt*(Xe-dt)*Vt),ct<0&&(u.vo-=ct*qt,u.vs+=ct*bt);let un=u.o>ae-.7?-1:u.o<ee+.7?1:Qn(qt)>.12?_r(qt):u.o>e.o?1:-1;N(un*8*B*(1-Qn(qt)),0),Ue.tall&&ct<-3&&u.bump<=0&&(u.bump=.6,Pe()&&tt(4.4),u.vo+=qt*5,f.boing(),f.squeak(1),Ue.hit&&Ue.hit(Ue.who,Z),T.count("totBump"))}u.held=Ce?u.held+B:En(0,u.held-B*2),u.held>.75&&u.h<1&&e.stage==="go"&&(u.held=0,tt(15.5),f.whee());let ge=m().whip(Z),De=u.whip;if(u.duck=ge&&u.up&&Qn(ge.z-re)<7?En(0,ge.y+1.1-He):0,u.whip=ge?ge.z-re:null,ge&&De!==null&&Pe()){let Ue=(u.whip-De)/En(B,.001),Je=Ue?-u.whip/Ue:9;Je>.08&&Je<.6&&ge.y<3.4&&(tt(Cn((ge.y+.9+8.5*Je*Je)/Je,7,12.5)),f.giggle(),T.count("totOver"))}}let Ge=B=>{if(u.kart>.9&&!u.wet&&!e.wet&&!m().tied&&(e.time>u.next&&(u.next=e.time+11+Ic()*8,u.ram=2.2,f.squeak(3)),u.ram>0))return u.ram-=e.time-(u.last||e.time),u.last=e.time,[Cn((e.o-u.o)*.8,-1,1),Cn((.4-B)*.5,-1,1)];u.last=e.time;let ee=null,ae=1e9;for(let re of o){if(re.gone||re.fly>=0||re.pay>=0||re.drop<1||!h(re)||re.kind==="high"||re.kind==="loon"&&!re.low)continue;let Ce=g(re)-B;if(Ce<-.5||Ce>26)continue;let Pe=Ce+(re.baby?0:9)+Qn(re.o-u.o)*.7;Pe<ae&&(ae=Pe,ee=re)}ee&&ee.kind==="loon"&&g(ee)-B<2.6&&u.h<.05&&Qn(ee.o-u.o)<1.6?u.hop():u.h<.05&&e.time>(u.again||0)&&(u.again&&u.hop(.85),u.again=e.time+5+Ic()*6);let le=ee?ee.o:e.o+u.side*3.4;for(let re of m().solid()){let Ce=e.s+u.run-e.run,Pe=(-Ce-re.z)*e.f,N=re.x-y(Ce);re.tall&&Pe>0&&Pe<8&&re.low<1.6&&Qn(le-N)<re.r+1&&(le=N+(u.o>N?1:-1)*(re.r+1.2))}let Z=5.2+1.6*Ht(e.time*.6);return[Cn((le-u.o)*.7,-.85,.85),Cn((Z-B)*.4,-.8,.8)*1]};function be(B,ee,ae,le){let Z=T.sky();A.wear(Z.snow?0:Z.wet?1:-1);let re=e.s+u.run-e.run,Ce=e.mode!=="title",Pe=Ce&&_(e).some(Ye=>Qn(u.run-Ye.at)<4.6),N=e.stage!=="go"&&Ce;if(!Ce){let Ye=e.reach[0]>7;u.run=e.run+(Ye?9.8:qe[0]),u.o=Ye?1.5:qe[1]}Pe!==u.wet&&(u.wet=Pe,f.splash(),T.drops(D.copy(b.position).setY(.2),12,3));let ge=Pe&&u.h<.3&&u.kart<.5?1:0;if(u.swim+=(ge-u.swim)*Gi(10,B),Pe&&(u.drip=(u.drip||0)-B)<0&&(u.drip=.06,T.drops(D.set(b.position.x+(Ic()-.5)*.9,.12,b.position.z+.4),1,1.4,!0)),u.fly+=((u.up?1:0)-u.fly)*Gi(u.up?8:6,B),u.fly<.02&&!u.up&&(u.fly=0),u.up)u.vh+=(Cn((He+(u.duck||0)+.18*Ht(ee*3.1)-u.h)*4.5,-5,7.5)-u.vh)*Gi(7,B),u.h=En(.03,u.h+u.vh*B),u.air+=B;else if(u.hops)u.vh>0&&u.h>.02&&(u.dip=0),u.dip>0?(u.h=u.vh=0,(u.dip-=B)<=0&&(u.dip=0,f.twang(u.big?1.5:1+.12*(u.kind%3)),pt(u.big?10.4:8.6),u.big=!1)):(u.vh-=17*B,u.h+=u.vh*B,u.air+=B,u.h<=0&&(u.h=u.vh=0,u.air=0,u.dip=.17,f.pat(),T.puffs(D.copy(b.position),2)));else if((u.h>0||u.vh>0)&&(u.vh-=17*(1-.45*u.fly)*B,u.h+=u.vh*B,u.air+=B,u.h<=0)){let Ye=-u.vh;u.h=u.vh=0,u.air=0,A.land(ns(1,Ye/7)),Pe?(T.drops(D.copy(b.position).setY(.2),10,2.8),f.splash()):(f.pat(),T.puffs(D.copy(b.position),3))}let De=y(re)+u.o,Ue=p(re),Je=Cl(le,ae),Qe=Ce&&(e.party>0||u.happy>0||u.ride>.9)&&u.h<.05&&!u.hops;u.po+=Cn((u.hops?1:0)-u.po,-B/.2,B/.22),u.happy-=B,u.eat-=B,u.chew-=B,u.twist=En(0,u.twist-B),A.cap.visible&&(u.capT+=B);let dt=Ce?Je>1.2?Ds(-(Ue*le+ae),le):N||e.speed<.5?Ds(-(r.position.x-De),-(r.position.z+re)):u.yaw:.12*Ht(ee*.8);u.yaw+=Ds(Ht(dt-u.yaw),zi(dt-u.yaw))*Gi(Je>1.2?12:6,B);let Xe=u.air>0?Cn(u.air/u.long,0,1):0,qt=u.kind===1&&Xe?-2*vi*Mi((Xe-.1)/.8):0,bt=(u.kind===2&&Xe?2*vi*Mi((Xe-.05)/.85):0)+(u.twist>0?2*vi*Mi(1-u.twist/.5):0);b.position.set(De,u.h-.72*u.swim+.07*u.swim*Ht(ee*5),-re),b.rotation.set(0,u.yaw+bt-u.slide*u.kart+(u.spun>0?u.way*2*vi*(1-(u.spun/1.25)**2.2):0),0),u.out.set(-Ht(u.yaw),0,-zi(u.yaw));let ct=qt-.42*u.fly*(u.up?1:u.fly)+.05*u.fly*Ht(ee*3.1);L.position.y=.95*(1-zi(ct)),L.position.z=-.95*Ht(ct),L.rotation.x=ct,L.rotation.z=-(.28*u.fly+.2*u.po)*Cn(ae/8,-1,1)*e.f+.1*u.kart*Cn(u.slide,-.6,.6),b.visible=!0;let Vt=u.dip>0?.3*Ht(vi*(1-u.dip/.17)):0,un=O(u.po),Dn=Mi(u.kart);if(M.position.set(0,F[0]*Dn+C*ns(1,un)-Vt,F[1]*Dn),Y.visible=u.po>.01,Y.visible){Y.scale.setScalar(un);let[Ye,tn]=Y.children;Ye.position.y=-Vt/un,tn.scale.y=1-Vt/.52}H.visible=u.kart>.01,H.visible&&(H.scale.setScalar(O(u.kart)),H.rotation.set(.012*Ht(ee*23),0,.016*Ht(ee*17)));let xe=e.fly&&e.fly.on?1:0;if(u.ride+=Cn(xe-u.ride,-B/.5,B/.35),u.ride>0){P.set(...e.perch).applyMatrix4(t.matrixWorld);let Ye=Mi(u.ride);b.position.lerp(P,Ye),b.position.y+=1.6*Ht(Ye*vi),u.h=0}let Ve=null,Te=9;if(Ce&&!N)for(let Ye of o){if(Ye.gone||Ye.fly>=0||!h(Ye)||Ye.kind==="high")continue;let tn=Cl(l(Ye)-re,Ye.o-u.o);tn<Te&&(l(Ye)-re)*e.f>-.5&&(Te=tn,Ve=Ye)}let Re=.5*Ht(ee*.9)*En(0,Ht(ee*.31)),gt=0;if(Ve){P.set(c(Ve)-De,0,re-l(Ve));let Ye=Ds(-P.x,-P.z)-u.yaw;Re=Ds(Ht(Ye),zi(Ye)),gt=Ve.kind==="loon"?.35:0}Ce||(Re=-.75+.2*Ht(ee*.7),gt=.05);let Mt=A.step(B,ee,{fly:u.fly,hold:u.po,sit:u.kart,speed:Je*(1-En(u.po,u.kart)),up:u.h,rise:u.vh,swim:u.swim,want:u.eat>0?.72:Ve&&Te<(u.chew>0?2.4:4)?.5:u.chew>0?.3*Qn(Ht(u.chew*15)):0,look:[Re,gt],glad:Qe,steer:Cn(ae/9,-1,1)*e.f,eating:u.eat>0||!!Ve&&Te<2.3});Mt&&Ce&&(Mt==="flap"?f.flap():f.patter(u.foot=!u.foot));let Ft=En(0,u.h);s.visible=u.swim<.4&&u.ride<.3,s.position.set(De+en*Ft,.056,-re+Ze*Ft),s.rotation.y=u.yaw,s.scale.setScalar(Cn(1-Ft*.1,.6,1)*(1+.42*u.kart))}let Ee=$s(),at=$s(),Ne=$s(),Ae=1.5;function ke(B,ee){if(!z($,["carBoatDonut"]))return;let ae=e.mode!=="title",le=ae?e.river.line:3.6,Z=ns(le,5.6),re=e.stage==="go"||!ae,Ce=u.player&&u.idle<fe&&ae,Pe=e.stage==="chest"||e.stage==="open"||e.stage==="end",N=e.stage==="leap"||e.stage==="gone",ge=e.f,De=T.sky(),Ue=e.fly&&e.fly.on,Je=()=>u.h<.05&&u.vh<=0;A.wear(De.snow?0:De.wet?1:-1),$.visible=!0,T.pole(Ee);let Qe=e.run-Ee.z-e.s,dt=Ee.x-y(-Ee.z);u.happy-=B,u.eat-=B,u.chew-=B,u.twist=En(0,u.twist-B);let Xe=!1,qt=0;if(Ce&&re)qt=u.x*(e.back?-1:1);else if(!ae)qt=.42+.5*Ht(ee*.55);else if(re){let Wt=(u.run-e.run)*ge,pn=null,Pt=1e9;for(let U of o){if(U.gone||U.fly>=0||U.pay>=0||U.drop<1||!h(U)||U.kind==="high"||U.kind==="loon"&&!U.low)continue;let se=g(U)-Wt;if(se<0||se>20||Qn(U.o-e.o)>Z+1)continue;let ve=se+(U.baby?0:5);ve<Pt&&(Pt=ve,pn=U)}qt=pn?Cn((pn.o-e.o)/(Z*.86),-1,1):.75*Ht(ee*.7),pn&&pn.kind==="loon"&&g(pn)-Wt<3.4&&Je()&&Qn(pn.o-u.o)<1.9?u.hop():Je()&&e.time>(u.again||0)&&(u.again&&u.hop(.85),u.again=e.time+5+Ic()*6)}{let Wt=u.up;u.up=Ce&&e.stage==="go"&&u.wing&&!Ue&&(u.h>.02||u.vh>0),u.up&&!Wt&&(f.whee(),T.count("fly")),u.fly+=((u.up?1:0)-u.fly)*Gi(u.up?8:6,B),u.fly<.02&&!u.up&&(u.fly=0)}{let Wt=Ce&&u.spring&&e.stage==="go";Wt&&!u.hops&&(f.whee(),T.count("whirl")),u.hops=Wt,u.whirl+=Wt?7.5*B:(Math.round(u.whirl/(2*vi)+.2)*2*vi-u.whirl)*Gi(5,B)}let bt=.25-m().edge(-1,u.run),ct=m().edge(1,u.run)-.25;if(N){if(Xe=te(B),Xe){b.visible=s.visible=Q.visible=!1,T.wash(0,0,0,0);return}}else if(Ue){u.arc=null;let Wt=Gi(3.2,B),pn=le*.6,Pt=En(0,Ee.y-pn),U=En(0,(u.py??Ee.y)-pn);u.run+=Qe-(u.pr??Qe),u.h+=Pt-U,u.o+=(dt+.5*Ht(ee*2.1)-u.o)*Wt,u.run+=(Qe-ge*le*.6-u.run)*Wt,u.h=En(0,u.h+(Pt-u.h)*Wt),u.vh=0,u.v=0,u.vo=0,u.happy=.3}else if(e.turn>0){u.arc||(u.arc={d:u.run-e.run,o:u.o,h:u.h},f.squeak(2),T.drops(D.copy(b.position).setY(Oi+.1),12,3),u.happy=1.6);let Wt=Mi(1-e.turn/Ae),pn=u.arc;u.run=e.run+cs(pn.d,-pn.d,Wt),u.o=Cn(cs(pn.o,e.o,Wt),bt,ct),u.h=pn.h*(1-Wt)+5.6*Ht(vi*Wt),u.vh=0,u.vo=0,u.v=e.speed}else{u.arc&&(u.arc=null,u.h=0,u.v=e.speed,nt(1));let Wt=ns(1,.35+e.speed/9),pn=Cn(Pe?4.2+dt*.3:e.stage==="shop"?-3.4:dt+Z*Ht(qt*1.12),bt,ct);if(u.vo+=((Pe?5:Ce?9:6.5)*(pn-u.o)-(Pe?3.4:3.3)*u.vo)*B*Wt*(u.h>.3?.5:1),u.vo=Cn(u.vo,-11,11),u.o+=u.vo*B,u.o<bt||u.o>ct){let Se=u.o<bt?1:-1,Ie=Se>0?bt-u.o:u.o-ct;u.o+=Se*ns(Ie,En(10*B,-u.vo*Se*B)),u.vo*Se<0&&(u.vo*Se<-3.2&&(f.boing(),T.drops(D.copy(b.position).setY(Oi+.1),8,2.6),u.happy=En(u.happy,.4)),u.vo*=-.5)}let Pt=Cn(u.o-dt,-le*.95,le*.95);u.o=dt+Pt;let U=(Qe-u.run)*ge,se=Math.sqrt(En(1,le*le-Pt*Pt)),ve=Pe?Pt>3.1?-1.9:2:Qn(Pt)>2.8?.4:2;if(u.v*=zf(-.8*B),U-=u.v*B,Pe&&Pt>3.1&&(U+=(ve-U)*Gi(2.4,B)),U>se&&(U=se+(U-se)*zf(-14*B),u.v=En(u.v,e.speed)),U<ve&&(U+=(ve-U)*(1-zf(-(Pe?6:26)*B)),u.v=ns(u.v,e.speed)),u.run=Qe-ge*U,e.y>.7&&!u.sway&&Je()&&(u.sway=.3),u.sway>0&&(u.sway-=B)<=0&&(u.sway=0,Je()&&tt(6.6)),u.vs=ge*e.speed,e.stage==="go"&&mt(B,bt,ct),u.up)u.vh+=(Cn((3.3+(u.duck||0)+.25*Ht(ee*2.6)-u.h)*4,-5,7)-u.vh)*Gi(6,B),u.h=En(.03,u.h+u.vh*B),u.air+=B;else if((u.h>0||u.vh>0)&&(u.vh-=17*(1-.6*u.fly)*B,u.h+=u.vh*B,u.air+=B,u.h<=0)){let Se=-u.vh;u.h=0,u.vh=Se>5?Se*.36:0,u.air=u.vh?.001:0,u.kind=0,nt(ns(1,Se/7))}}if(!N&&!Ue&&!(e.turn>0)&&u.h<1){let Wt=u.o-e.o,pn=2.6-Qn(Wt),Pt=4.3-(e.run-u.run)*ge;pn>0&&Pt>0&&Pt<7.4&&(Pt<pn?u.run-=ge*ns(Pt,14*B):u.o+=(_r(Wt)||1)*ns(pn,14*B))}u.pr=Qe,u.py=Ee.y;let Vt=e.s+u.run-e.run,un=y(Vt)+u.o,Dn=u.h<.12,xe=Dn?ns(1,e.speed/10):0,Ve=Oi-.3+u.h+.03*Ht(ee*2.7+1)+xe*(.05+.07*Qn(Ht(ee*7.3))),Te=Pe?Ds(-(r.position.x-un),-(r.position.z+Vt)):Ds(-(Ee.x-un),-(Ee.z+Vt));u.yaw+=Ds(Ht(Te-u.yaw),zi(Te-u.yaw))*Gi(Pe?4:14,B);let Re=u.air>0&&u.h>0&&!u.up?Cn(u.air/u.long,0,1):0,gt=(u.kind%2&&Re?2*vi*Mi(Re/.92):0)+(u.twist>0?2*vi*Mi(1-u.twist/.5):0)+u.whirl;b.visible=!0,b.scale.setScalar(1),b.position.set(un,Ve,-Vt),b.rotation.set(0,u.yaw+gt,0),u.out.set(-Ht(u.yaw),0,-zi(u.yaw));let Mt=zi(gt),Ft=Ht(gt),Ye=N?u.leapt.nose:.1*xe+Cn(u.vh*.035,-.25,.3)+(Ue?.25:0)+(Dn?.025*Ht(ee*2.1):0),tn=-.045*Cn(u.vo,-8,8)*ge-.25*u.fly*Ht(ee*2.2)+(Dn?.03*Ht(ee*1.6):0);L.rotation.set(Ye*Mt+tn*Ft,0,tn*Mt-Ye*Ft),L.position.set(0,0,0),M.position.set(0,.1,.16);let Kt=null,bn=9;if(ae&&re)for(let Wt of o){if(Wt.gone||Wt.fly>=0||!h(Wt)||Wt.kind==="high")continue;let pn=Cl(l(Wt)-Vt,Wt.o-u.o);pn<bn&&(l(Wt)-Vt)*ge>-.5&&(bn=pn,Kt=Wt)}let Tt=.5*Ht(ee*.9)*En(0,Ht(ee*.31)),$t=0;if(Kt){let Wt=Ds(-(c(Kt)-un),l(Kt)-Vt)-b.rotation.y;Tt=Ds(Ht(Wt),zi(Wt)),$t=Kt.kind==="loon"?.35:0}let zn=e.party>0||u.happy>0||!ae&&Ht(ee*.7)>.55;A.step(B,ee,{fly:Mi(u.fly),sit:1,speed:0,up:u.h,rise:u.vh,want:u.eat>0?.72:Kt&&bn<(u.chew>0?2.4:4)?.5:u.chew>0?.3*Qn(Ht(u.chew*15)):u.h>.6?.55:0,look:[Tt,$t],glad:zn,steer:Cn(u.vo/9,-1,1)*ge,eating:u.eat>0||!!Kt&&bn<2.3})==="flap"&&Ce&&f.flap(),$.updateWorldMatrix(!0,!1),at.set(-1.66*Ht(u.yaw),.44-1.66*-Ye,-1.66*zi(u.yaw)).add(b.position);let vn=at.distanceTo(Ee),Nn=Cn((le-1.2-vn)*.35,.05,1.3);if(Q.visible=!(N&&u.leapt&&u.leapt.t>2.15),V[0].copy(Ee),V[3].copy(at),V[1].lerpVectors(Ee,at,.33),V[2].lerpVectors(Ee,at,.67),V[1].y-=Nn,V[2].y-=Nn,N){Ne.set(0,0,1).applyQuaternion(t.quaternion);let Wt=_r(at.x-Ee.x)||1;V[1].copy(Ee).addScaledVector(Ne,1.7),V[1].x+=Wt*1.1,V[2].x+=Wt*1.3}let Tn=Oi+.03;if(u.h<2)for(let Wt of[V[1],V[2]])Wt.y=En(Wt.y,Tn);if(s.visible=!Ue&&!(N&&u.leapt&&u.leapt.t>1.7),s.position.set(un+en*En(0,u.h),Oi+.02,-Vt+Ze*En(0,u.h)),s.rotation.y=u.yaw,s.scale.setScalar(Cn(1-u.h*.06,.6,1)*1.62),T.wash(un,-Vt,Ds(-(p(Vt)*ge*e.speed+u.vo),ge*e.speed||.001),Dn&&!N?Mi((e.speed-.6)/7):0),Dn&&e.speed>3&&(u.drip=(u.drip||0)-B)<0){u.drip=.5/e.speed;let Wt=Ic()<.5+Cn(u.vo*.1,-.4,.4)?1:-1;T.drops(D.set(un+Wt*1.35,Oi+.1,-Vt+(Ic()-.5)*1.6),1,1.3+Qn(u.vo)*.25,Qn(u.vo)<3)}}let nt=B=>{A.land(B),T.drops(D.copy(b.position).setY(Oi+.12),5+9*B,1.8+1.6*B),B>.3&&f.splash()};function te(B){u.leapt||(u.leapt={t:0,o:u.o,run:u.run,nose:0});let ee=u.leapt,ae=ee.t;ee.t+=B;let le=ee.t,Z=Cn((le-1.45)/.9,0,1);return ae<1.45&&le>=1.45&&(f.squeak(2),nt(1)),u.happy=1,u.vo=0,u.run=cs(ee.run,S-.75,Mi(Z*1.15)*.5+.5*ns(1,Z*1.15)),ee.nose=.35*Ht(ns(1,Z*2)*vi)-1.45*Mi((Z-.42)/.34),u.o=cs(ee.o,0,Mi(Z)),u.h=Z<=0?0:Z<.5?(e.high+7.4)*Ht(Z*vi):cs(e.high+7.4,e.high+.4,((Z-.5)/.5)**2),u.vh=Z>0&&Z<.5?6:0,u.whirl=2*vi*Mi(Z/.5),Z>=1}function Ut(B,ee){let{k:ae,wide:le,tot:Z}=e.sky,re=e.back?-1:1,Ce=u.player&&u.idle<fe,Pe=e.stage==="go",N=e.stage==="chest"||e.stage==="open"||e.stage==="end",ge=(u.run-e.run)*e.f,De=u.o-e.o,Ue=T.sky(),Je=0,Qe=0;if(A.wear(Ue.snow?0:Ue.wet?1:-1),u.leapt||e.stage==="leap"||e.stage==="gone"){Yt(B,ee);return}if(Ce&&Pe)Je=u.x*re,Qe=-u.y*re*e.f;else if(Pe){let Nn=null,Tn=1e9;for(let Wt of o){if(Wt.gone||Wt.fly>=0||Wt.pay>=0||Wt.drop<1||!h(Wt)||Wt.kind==="high"||Wt.kind==="loon"&&!Wt.low)continue;let pn=g(Wt)-ge;if(pn<0||pn>80)continue;let Pt=pn+(Wt.baby?0:30)+Qn(Wt.o-u.o)*3;Pt<Tn&&(Tn=Pt,Nn=Wt)}Je=Cn(((Nn?Nn.o:e.o+u.side*5)-u.o)*.7,-1,1),Qe=Cn((18+4*Ht(ee*.5)-ge)*.1,-1,1)}let dt=e.f*e.speed*(e.turn>0?zi(e.spin)*e.f:1),Xe=Pe?Cn(ge,-9,33):19,qt=N?0:Cn(u.o,-9.2,9.2),bt=dt+Qe*22*e.f,ct=Je*8;Xe!==ge&&(bt=dt+e.f*Cn((Xe-ge)*2,-30,34)),(N||qt!==u.o)&&(ct=Cn((qt-u.o)*3,-9,9)),u.vs+=(bt-u.vs)*Gi(6,B),u.vo+=(ct-u.vo)*Gi(6,B),u.run+=u.vs*B,u.o+=u.vo*B,Qn(De)>1.5&&(u.side=_r(De));let Vt=Mi((4.6-Qn(De))/1.6)*Mi((ge+26)/5)*Mi((25-ge)/5),un=Mi((13-Qn(ge))/4)*Mi((10.5-Qn(De))/1.5),Dn=En(0,-De*le*e.f*Ht(t.rotation.z+e.lean*3.2)),xe=N?ae*3.5:En(ae*2.05,Vt*ae*5.4,un*(ae*1.75+Dn))+(Ce&&u.wing&&Pe?8:0)+.7*Ht(ee*1.9),Ve=u.h;u.h+=(xe-u.h)*Gi(3.6,B),u.vh=(u.h-Ve)/En(B,.001),u.fly=ns(1,u.fly+B*3),u.loop=En(0,(u.loop||0)-B),u.happy-=B,u.eat-=B,u.chew-=B,A.cap.visible&&(u.capT+=B)>2&&Fe();let Te=e.s+u.run-e.run,Re=y(Te)+u.o*le,gt=u.vs,Mt=N?Ds(-(r.position.x-Re),-(r.position.z+Te)):Qn(gt)>2?Ds(-(p(Te)*gt+u.vo*1.2),gt):u.yaw;u.yaw+=Ds(Ht(Mt-u.yaw),zi(Mt-u.yaw))*Gi(6,B);let Ft=u.loop>0?Mi(1-u.loop/1.1):0,Ye=u.kind%2?-2*vi*Ft:0,tn=u.kind%2?0:2*vi*Ft*(u.kind?1:-1),Kt=-.42*(N?.2:1)+Ye+Cn(u.vh*.012,-.2,.2);b.scale.setScalar(Z),b.visible=!0,b.position.set(Re,e.alt+u.h+(Ft?3*Ht(Ft*vi):0),-Te),b.rotation.set(0,u.yaw,0),u.out.set(-Ht(u.yaw),0,-zi(u.yaw)),L.rotation.set(Kt,0,tn-.45*Cn(u.vo/8,-1,1)*e.f),L.position.set(.95*Ht(L.rotation.z),.95*(1-zi(Kt)*zi(L.rotation.z)),-.95*Ht(Kt));let bn=null,Tt=26;if(Pe)for(let Nn of o){if(Nn.gone||Nn.fly>=0||!h(Nn)||Nn.kind==="high")continue;let Tn=Cl(l(Nn)-Te,(Nn.o-u.o)*le);Tn<Tt&&(l(Nn)-Te)*e.f>-1&&(Tt=Tn,bn=Nn)}let $t=.4*Ht(ee*.9),zn=.1;if(bn){let Nn=Ds(-(c(bn)-Re),l(bn)-Te)-u.yaw;$t=Ds(Ht(Nn),zi(Nn))}A.step(B,ee,{fly:Mi(u.fly),speed:0,up:2,rise:Cn(u.vh*.3,-3,5),want:u.eat>0?.72:bn&&Tt<14?.5:u.chew>0?.3*Qn(Ht(u.chew*15)):0,look:[$t,zn],steer:Cn(u.vo/9,-1,1)*e.f,eating:u.eat>0||!!bn&&Tt<9})==="flap"&&Pe&&Ce&&f.flap();let vn=e.alt+u.h;s.visible=!0,s.position.set(Re+en/.6*1.41*vn,.056,-Te+Ze/.6*1.41*vn),s.rotation.y=u.yaw,s.scale.setScalar(Z*1.2)}function Yt(B,ee){let{wide:ae,tot:le}=e.sky;u.leapt||(u.leapt={t:0,o:u.o,run:u.run,y:e.alt+u.h});let Z=u.leapt,re=Z.t;Z.t+=B;let Ce=Cn((Z.t-.05)/1.35,0,1);if(re||f.squeak(2),Ce>=1){b.visible=s.visible=!1;return}u.run=cs(Z.run,S-.5,Mi(Ce*1.15)),u.o=cs(Z.o,0,Mi(Ce*1.15));let Pe=e.s+u.run-e.run;b.scale.setScalar(le),b.position.set(y(Pe)+u.o*ae,Ce<.5?cs(Z.y,Z.y+7,Ht(Ce*vi)):cs(Z.y+7,e.high-2,((Ce-.5)/.5)**2),-Pe),b.rotation.set(0,Ds(Z.o*ae,En(3,S-Z.run)),0),L.rotation.set(-2*vi*Mi((Ce-.15)/.6),0,0),L.position.set(0,.95*(1-zi(L.rotation.x)),-.95*Ht(L.rotation.x)),s.visible=!1,A.step(B,ee,{fly:1-Mi((Ce-.5)*3),speed:0,up:2,rise:2,want:.6})}let en=0,Ze=0;u.light=B=>{en=-B[0]*.6,Ze=-B[2]*.6};let qe=[5.3,-.5],Me=[4.6,3.9];function Fe(){A.cap.visible=!1;let B=I[0];A.cap.getWorldPosition(B.m.position),Object.assign(B,{t:0,k:.74}),B.v.set(u.side*2.4,5.5,-e.speed*e.f*.9),B.r.set(5,2,-4),B.m.rotation.set(0,0,0),B.m.visible=!0}function k(B,ee){if(B.t>2.4){B.m.visible=!1;return}B.t+=ee,B.v.y-=15*ee,B.m.position.addScaledVector(B.v,ee),B.m.position.y<.1&&B.v.y<0&&(B.m.position.y=.1,B.v.set(B.v.x*.6,-B.v.y*.4,B.v.z*.55),B.r.multiplyScalar(.5)),B.m.rotation.x+=B.r.x*ee,B.m.rotation.y+=B.r.y*ee,B.m.rotation.z+=B.r.z*ee,B.m.scale.setScalar(B.k*Cn((2.4-B.t)*2.5,.001,1))}function a(B,ee,ae){let le=u.hatch;u.hatch+=B;let Z=u.hatch,re=1.12,Ce=e.speed*e.f;u.run+=(Ce+Cn(5.5-ae,-3,3)*e.f)*B;let Pe=e.s+u.run-e.run,N=y(Pe)+u.o,ge=Z<0?40*Z*Z:0,De=Z>0&&Z<.3?.7*Ht(Z/.3*vi):0;le<0&&Z>=0&&(f.thud(),T.puffs(D.set(N,0,-Pe),5)),u.roll=(u.roll||0)-Ce*B/.9;let Ue=Z>.35?.22*Ht(Z*38):0;R.visible=!0,R.scale.setScalar(re),R.rotation.set(0,p(Pe)*-1,Ue);let Je=.8*re;if(R.rotation.x=Z<1?u.roll%(2*vi):0,R.position.set(N,ge+De+Je-Je*zi(R.rotation.x),-Pe-Je*Ht(R.rotation.x)),b.visible=!1,s.visible=Z>-.1,s.position.set(N,.056,-Pe),s.scale.setScalar(.72),s.rotation.y=0,Z>1.25){R.visible=!1,u.hatch=-1,u.idle=u.player?0:99,u.vs=Ce,u.happy=1.2,u.vh=7.4,u.h=.1,u.air=.001,u.long=.87,u.kind=0,u.yaw=p(Pe)*-1;let Qe=I[1];Qe.m.position.set(N,.2,-Pe),Object.assign(Qe,{t:0,k:re}),Qe.v.set(-u.side*1.6,3.2,-Ce*.7),Qe.r.set(-3,1,3),Qe.m.rotation.set(0,0,0),Qe.m.visible=!0,A.cap.visible=!0,u.capT=0,f.crack(),f.squeak(0),T.burst(D.set(N,1.2,-Pe),12,5),T.count("hatch")}}function ue(B,ee){u.leapt||(u.leapt={t:0,o:u.o,run:u.run});let ae=u.leapt,le=ae.t;ae.t+=B;let Z=Cn((ae.t-.05)/.85,0,1);if(le||f.squeak(2),Z>=1){b.visible=s.visible=!1;return}let re=cs(ae.run,S-.1,Mi(Z)),Ce=cs(ae.o,0,Mi(Z));u.run=re,u.o=Ce;let Pe=e.s+re-e.run;u.h=0;let N=Z<.55?(e.high+4.6)*Ht(Z/.55*vi/2):cs(e.high+4.6,e.high+.4,((Z-.55)/.45)**2);b.position.set(y(Pe)+Ce,N,-Pe),b.rotation.set(0,Ds(-(0-ae.o),En(.5,S-ae.run)),0),L.rotation.x=-2*vi*Mi((Z-.15)/.7),L.position.set(0,.95*(1-zi(L.rotation.x)),-.95*Ht(L.rotation.x)),s.visible=!1,A.step(B,ee,{speed:0,up:2,rise:2,want:.6,sit:u.kart})}return u}var Bf=[287,252];function __(n){let[e,t]=Bf,i=new ba,s=new Es(17,e/t,10,80),r={uHeave:[0,0,0,0],uHills:[0,0]};return function({things:c,hide:l=[],list:h,set:g,turn:y=.86}){let p=Math.min(4,h.length),x=Math.ceil(h.length/p),v=new qs(e*p,t*x,{samples:4,minFilter:Fi,magFilter:Fi});n.properties.get(v).__useRenderToTexture=!1;let T=c.map(V=>[V,V.parent,V.position.clone(),V.quaternion.clone(),V.visible]),f=l.map(V=>[V,V.visible]),m={};for(let V in r)m[V]=xt[V].value.clone(),xt[V].value.set(...r[V]);let _=xt.uSunDir.value.clone(),E=xt.uMist.value,S=xt.uStorm.value,A=xt.uSnow.value;xt.uSunDir.value.copy(jl),xt.uMist.value=xt.uStorm.value=xt.uSnow.value=0;for(let V of c)i.add(V),V.position.set(0,0,0),V.rotation.set(0,0,0),V.visible=!0;for(let V of l)V.visible=!1;let M=Math.PI+y,d=.26,b=new de(-Math.sin(M)*Math.cos(d),Math.sin(d),Math.cos(M)*Math.cos(d)),L=new de(0,1,0).cross(b).normalize(),R=b.clone().cross(L),I=[9,-9,9,-9],D=new eo,P=new de;i.updateMatrixWorld(!0),i.traverseVisible(V=>{if(!(!V.isMesh||V.material.uniforms.uP)){V.geometry.boundingBox||V.geometry.computeBoundingBox(),D.copy(V.geometry.boundingBox);for(let Q=0;Q<8;Q++){P.set(Q&1?D.max.x:D.min.x,Q&2?D.max.y:D.min.y,Q&4?D.max.z:D.min.z).applyMatrix4(V.matrixWorld);let X=P.dot(L),he=P.dot(R);I[0]=Math.min(I[0],X),I[1]=Math.max(I[1],X),I[2]=Math.min(I[2],he),I[3]=Math.max(I[3],he)}}});let C=Math.max((I[1]-I[0])*t/e,I[3]-I[2])*1.06,F=C/2/Math.tan(8.5*Math.PI/180),Y=L.clone().multiplyScalar((I[0]+I[1])/2).addScaledVector(R,(I[2]+I[3])/2);s.position.copy(Y).addScaledVector(b,F),s.lookAt(Y),s.near=F*.6,s.far=F*1.5,s.updateProjectionMatrix();let H=n.getClearColor(new yi),q=n.getClearAlpha(),z=n.autoClear,O=n.getRenderTarget();n.setClearColor(0,0),n.autoClear=!1,v.scissorTest=!0,h.forEach((V,Q)=>{g(V);let X=Q%p*e,he=Math.floor(Q/p)*t;v.viewport.set(X,he,e,t),v.scissor.set(X,he,e,t),n.setRenderTarget(v),n.clear(),n.render(i,s)}),n.setRenderTarget(O),n.setClearColor(H,q),n.autoClear=z;for(let[V,Q,X,he,fe]of T)Q.add(V),V.position.copy(X),V.quaternion.copy(he),V.visible=fe;for(let[V,Q]of f)V.visible=Q;for(let V in m)xt[V].value.copy(m[V]);xt.uSunDir.value.copy(_),xt.uMist.value=E,xt.uStorm.value=S,xt.uSnow.value=A;let $=new Uint8Array(e*p*t*x*4);return n.readRenderTargetPixelsAsync(v,0,0,e*p,t*x,$).then(()=>(v.dispose(),h.map((V,Q)=>{let X=document.createElement("canvas");X.width=e,X.height=t;let he=X.getContext("2d"),fe=he.createImageData(e,t),u=Q%p*e,j=Math.floor(Q/p)*t,Be=fe.data;for(let He=0;He<t;He++)for(let We=0;We<e;We++){let tt=((j+t-1-He)*e*p+u+We)*4,rt=(He*e+We)*4,pt=$[tt+3];if(!pt)continue;let mt=255/pt;Be[rt]=$[tt]*mt,Be[rt+1]=$[tt+1]*mt,Be[rt+2]=$[tt+2]*mt,Be[rt+3]=pt}return he.putImageData(fe,0,0),X})))}}var MA=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],Pc=(n,e)=>{let t=String(e);n.dataset.n!==t&&(n.dataset.n=t,n.setAttribute("aria-label",t),n.setAttribute("role","img"),n.replaceChildren(...[...t].map(i=>{let s=document.createElement("i"),r=MA[i];return s.className="digit",s.style.backgroundPosition=`${i*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var zs=n=>document.getElementById(n),{sin:Js,cos:Kp,PI:Lc,min:jp,max:b_,exp:S_,abs:w_}=Math,hy=(n,e)=>1-S_(-n*e),Qp=["hat","hair","top","legs"],EA={hat:Mr,hair:Mu,top:hc,legs:Eu};function M_({kit:n,near:e,blob:t,ute:i,ride:s,pose:r,recolour:o,photos:c,portrait:l,shadow:h,toys:g,onDone:y,onCoins:p,worn:x}){let v=new ba,T=new Es(17,16/9,1,200),f=zs("builder"),m=new wt(new Yi(2,2),new fs({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:xt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));m.renderOrder=-10,m.frustumCulled=!1,v.add(m);let _=Et({lump:.4,freq:.7,round:!0}),E=ff(e,_),S=new wt(n.get("stand"),Et({lump:.4,freq:.4,round:!0}));v.add(E.root,S);let A=new Yi(1,1);A.rotateX(-Lc/2);let M=new wt(A,xi(t,.8));M.position.y=.012,M.renderOrder=-4,S.renderOrder=-8,v.add(M);let d=new wh(3.7,40);d.rotateX(-Lc/2);let b=new wt(d,xi(null,.8));b.renderOrder=-4,v.add(b);let L=()=>{let{map:be,half:Ee,cell:[at,Ne,Ae,ke]}=h(),nt=d.attributes.position,te=C.zoom;b.material.uniforms.map.value=be;for(let Ut=0;Ut<nt.count;Ut++)d.attributes.uv.setXY(Ut,at+Ae*(nt.getX(Ut)*te/Ee+1)/2,Ne+ke*(nt.getZ(Ut)*te/Ee+1)/2);d.attributes.uv.needsUpdate=!0},R=new de(0,-1,0),I=new de,D=new oi,P=new de,C={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,paint:"teal",turn:0,box:!1,back:!1,zoom:1,shot:""},F=(be,Ee)=>{let at=document.createElement("div");at.innerHTML=be;let Ne=at.firstElementChild;return Ee.appendChild(Ne),Ne},Y=Qp.flatMap((be,Ee)=>[-1,1].map(at=>{let Ne=F(`<button class="arr r${Ee} ${at<0?"l":""}" aria-label="${at<0?"previous":"next"} ${be}"><img src="${f.dataset.arrow}" alt=""></button>`,f);return Ne.onclick=()=>tt(be,at),Ne}));Qp.forEach((be,Ee)=>{let at=F(`<img class="what r${Ee}" src="${f.dataset[be]}" alt="">`,f);at.onclick=()=>tt(be,1)});let H=Array.from({length:12},(be,Ee)=>{let at=F(`<button class="tile"><i></i><canvas width="${Bf[0]}" height="${Bf[1]}"></canvas><span></span></button>`,zs("shelf"));return at.onclick=()=>pt(Ee),at}),z=["skin","tint","dye"].map(be=>{let Ee=zs("pot-"+be);return Ee.onclick=()=>mt(be),Ee}).map(be=>{let Ee=be.querySelector("canvas"),at=Ee.getContext("2d"),Ne=new Image,Ae="#fff",ke=()=>{if(!Ne.naturalWidth)return;let[nt,te]=[Ee.width,Ee.height];at.globalCompositeOperation="source-over",at.clearRect(0,0,nt,te),at.drawImage(Ne,0,0,nt,te),at.globalCompositeOperation="multiply",at.fillStyle=Ae,at.fillRect(0,0,nt,te),at.globalCompositeOperation="destination-in",at.drawImage(Ne,0,0,nt,te)};return Ne.onload=ke,Ne.src=Ee.dataset.pot,nt=>{nt!==Ae&&(Ae=nt,ke())}}),O=[0,1,2].map(be=>{let Ee=zs("who"+be);return Ee.onclick=()=>{C.who!==be&&(fe(),j(be),ao())},Ee});zs("done").onclick=()=>{fe(),u(),y()},zs("buy").onclick=Ge,zs("tabpaint").onclick=()=>$(!1),zs("tabtoys").onclick=()=>$(!0);let $=be=>{C.box!==be&&(fe(),C.box=be,C.back=!1,ao(),He())},V=be=>!be.price||At.owned.includes(be.id),Q=be=>Ru.find(Ee=>Ee.id===be&&!V(Ee)),X=()=>{let{id:be,like:Ee}=s().c;return be==="ute"?mr:[{id:Rc},...mr.filter(at=>at.id!==Ee)]},he=()=>C.who===2?mr.find(be=>be.id===C.paint&&!V(be)):C.look&&["hat","top","legs"].map(be=>Q(C.look[be])).find(Boolean);function fe(){if(C.who===2){let{id:be}=s();he()&&(C.paint=Cu(be)),R2(be,C.paint),o(C.paint)}else if(C.look){for(let be of["hat","top","legs"])Q(C.look[be])&&(C.look[be]=C.before[be]);At.looks[C.who]=C.look}}let u=()=>mc();function j(be){C.who=be,C.paint=Cu(s().id),C.back=!1,be<2?(C.look={...At.looks[be]},C.before={...C.look},E.wear(C.look)):(C.look=null,o(C.paint)),E.root.visible=be<2,i.visible=be===2,C.pop=0,f.classList.toggle("car",be===2),O.forEach((Ee,at)=>Ee.classList.toggle("on",at===be)),He()}let Be=()=>{let{id:be}=s();if(be==="ute"||C.shot===be)return;C.shot=be;let Ee=X().map(at=>at.id);H.forEach(at=>at.children[1].getContext("2d").clearRect(0,0,...Bf)),c(Ee).then(at=>{C.shot===be&&at.forEach((Ne,Ae)=>H[Ae].children[1].getContext("2d").drawImage(Ne,0,0))},()=>{C.shot=""})};function He(){let be=C.who===2&&!C.box&&s().id!=="ute",Ee=C.who===2?X():Ru,at=he(),Ne=C.who===2&&C.box;if(zs("tabpaint").classList.toggle("on",!C.box),zs("tabtoys").classList.toggle("on",C.box),l(zs("who2").lastChild,s().id,C.who===2?C.paint:void 0),be&&Be(),H.forEach((Ae,ke)=>{if(Ae.classList.toggle("snap",be),Ae.classList.toggle("toy",Ne),Ae.classList.toggle("shut",Ne&&!At.won.includes(Hr[ke].id)),Ne){let{id:Yt}=Hr[ke],en=At.won.includes(Yt),Ze=en?ke:12;Ae.firstChild.style.backgroundPosition=`${Ze%7*100/6}% ${Math.floor(Ze/7)*100}%, center`,Ae.classList.toggle("on",en&&x().includes(Yt)),Ae.lastChild.textContent="",delete Ae.lastChild.dataset.n,Ae.setAttribute("aria-label",en?Yt:"a present still to win");return}let nt=Ee[ke],te=ke+(C.who===2?12:0),Ut=C.who===2?C.paint===nt.id:Qp.every(Yt=>Yt==="hair"||C.look[Yt]===nt.wear[Yt]);Ae.firstChild.style.backgroundPosition=be?"":`${te%6*20}% ${Math.floor(te/6)*100/3}%`,Ae.classList.toggle("on",Ut),V(nt)?(Ae.lastChild.textContent="",delete Ae.lastChild.dataset.n):Pc(Ae.lastChild,nt.price),Ae.setAttribute("aria-label",nt.id)}),C.look){let Ae=hc[C.look.top],ke=fr[Object.keys(Ae.dye)[0]];[Au[C.look.skin],uc[C.look.tint],fc[C.look.dye]||ke].forEach((nt,te)=>z[te](nt))}zs("buy").style.display=at?"":"none",at&&(Pc(zs("cost2"),at.price),zs("buy").classList.toggle("poor",At.coins<at.price)),Pc(zs("jar"),At.coins),zs("heap2").style.transform=`translateY(${(100-96*jp(1,At.coins/pc)**.9).toFixed(1)}%)`}let We=()=>{C.look?E.wear(C.look):o(C.paint),C.pop=0,He()};function tt(be,Ee){{let at=Object.keys(EA[be]).filter(Ae=>!Q(Ae)),Ne=at.indexOf(C.look[be]);C.look[be]=at[(Ne+Ee+at.length)%at.length]}C.air=be==="hair"?4:0,Oa(),We()}let rt=["dog","flag","balloons","pinwheel","rockets","flowers"];function pt(be){if(C.who===2&&C.box){let{id:Ee}=Hr[be];if(!At.won.includes(Ee)){Ps();let Ne=H[be];Ne.classList.remove("no"),Ne.offsetWidth,Ne.classList.add("no");return}let at=x().indexOf(Ee);for(let Ne of new Set([At.toys,x()])){let Ae=Ne.indexOf(Ee);at<0&&Ae<0?Ne.push(Ee):at>=0&&Ae>=0&&Ne.splice(Ae,1)}g.show(x()),C.back=rt.includes(Ee),at<0?(g.pop(Ee),Fs()):Oa(),mc(),C.pop=0,He();return}if(C.who===2){let Ee=X()[be];if(C.paint===Ee.id&&!V(Ee))return Ge();C.paint=Ee.id}else{let Ee=Ru[be];if(!V(Ee)&&Qp.every(at=>at==="hair"||C.look[at]===Ee.wear[at]))return Ge();Object.assign(C.look,Ee.wear,{dye:be?0:C.look.dye})}C.air=0,yc(),We()}function mt(be){let Ee={skin:Au,tint:uc,dye:fc}[be].length;C.air=be==="tint"?4:0,be==="tint"&&C.look.hair==="bald"?C.look.hair="short":C.look[be]=(C.look[be]+1)%Ee,yc(),We()}function Ge(){let be=he();if(!be)return;let Ee=at=>{at.classList.remove("no"),at.offsetWidth,at.classList.add("no")};if(At.coins<be.price){oa(),Ee(zs("buy")),Ee(zs("jar").parentNode);return}At.coins-=be.price,At.owned.push(be.id),p(),bf(jp(8,be.price)),ra(),C.party=2.2,C.pop=0,fe(),mc(),He()}return{S:C,scene:v,camera:T,redress(){C.look&&E.wear(C.look)},open(be=0){C.on=!0,be===2&&(C.box=!1),C.zoom=s().c.zoom||1,L(),C.t=0,C.air=C.up=0,C.home=i.parent,v.add(i),i.matrixAutoUpdate=!0,i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.set(1,1,1);for(let Ee of i.children)Ee.position.z=0,Ee.rotation.x=0;document.body.classList.add("build"),j(be)},close(){C.on=!1,C.home.add(i),i.visible=!0,document.body.classList.remove("build")},step(be){C.t+=be,C.pop+=be,C.party=b_(0,C.party-be);let Ee=C.t,at=C.who===2,Ne=innerHeight,Ae=jp(Ne/100,innerWidth/178),ke=at?C.zoom:1,nt=at?8.4*ke:3.3,te=at?28.7*ke:11.3;xt.uTime.value=Ee;let Ut=C.pop<.55?Js(C.pop/.55*Lc):0,Yt=C.pop<.9?.1*Js(C.pop*16)*S_(-C.pop*4):0;if(at)i.position.y=.22*Ut+(C.party>0?.2*w_(Js(Ee*9)):0),i.scale.set(1-Yt*.3,1+Yt*.7,1-Yt*.3),C.turn+=((C.back?1.75:0)-C.turn)*hy(3.5,be),r(be,Ee,C.party>0),g.step(be,Ee,3,0,.6*Js(Ee*.8));else{let ee=jp(1,C.pop/.75),ae=(1-(1-ee)*(1-ee))*Lc*2,le=C.party>0;E.root.rotation.y=Lc+.35+.42*Js(Ee*.6)+(C.pop<.75?ae:0),E.root.position.y=.24*Ut+(le?.18*w_(Js(Ee*9)):0),E.root.scale.set(1-Yt*.5,1+Yt,1-Yt*.5),E.head.rotation.set(0,.1*Js(Ee*.9),.05*Js(Ee*1.7)),E.legs.rotation.y=0,E.sway(Ee,3+4*Ut),C.air=b_(0,C.air-be),C.up+=((C.air>0?1:0)-C.up)*hy(C.air>0?9:12,be),!C.air&&C.up<.02&&(C.up=0),E.air(C.up,Ee),E.arms.forEach((Z,re)=>{let Ce=re?1:-1;le||C.pop<.5?I.set(Ce*(.6+.2*Js(Ee*16)),1,.1):re&&Ee%9<1.6?I.set(.7+.3*Js(Ee*9),1,-.15):I.set(Ce*.62,-.8+.05*Js(Ee*2.2),-.05),D.setFromUnitVectors(R,I.normalize()),Z.quaternion.slerp(D,hy(12,be))})}let en=at?3.75*ke:.86;S.scale.set(en,at?1.6:1,en),b.scale.set(ke,1,ke),M.scale.set(1.35,1,1.35),M.position.y=.014,M.visible=!at,b.visible=at,b.position.set(-Yn[0]*i.position.y*.6,.03,-Yn[2]*i.position.y*.6);let Ze=at?Lc+.8+C.turn+(.55-.1*C.turn)*Js(Ee*.45):.35,qe=43.5/100*nt,Me=at?.3:.12,Fe=Kp(Ze),k=at?Js(Ze):-Js(Ze),a=at?-Js(Ze):Js(Ze),ue=Kp(Ze),B=at?1.75*ke:1.3;T.aspect=innerWidth/Ne,T.fov=2*Math.atan(nt/2*(Ne/(100*Ae))/te)*180/Lc,T.near=te*.7,T.far=te*1.5,T.updateProjectionMatrix(),m.material.uniforms.a.value=T.aspect,P.set(Fe*qe,B,k*qe),T.position.set(P.x+a*te*Kp(Me),B+Js(Me)*te,P.z+ue*te*Kp(Me)),T.lookAt(P)}}}var{min:xP,max:TA,sin:Dc,cos:fy,random:Ya,PI:AA}=Math,RA=n=>n<0?0:n>1?1:n,em=n=>(n=RA(n),n*n*(3-2*n)),ar=(...n)=>new de(...n),E_={uSunC:ar(.56,.52,.54),uSkyC:ar(.46,.48,.58),uGndC:ar(.36,.25,.22),uRimC:ar(.34,.33,.42),uFogC:Aa("#ad948f")},dy={uSunC:ar(.5,.46,.45),uSkyC:ar(.6,.59,.62),uGndC:ar(.46,.39,.36),uRimC:ar(.4,.38,.4),uFogC:Aa("#dccdbb")},CA={uSunC:ar(.88,.88,.92),uSkyC:ar(.56,.62,.76),uGndC:ar(.46,.5,.6),uRimC:ar(.7,.76,.95),uFogC:Aa("#e3e8ef")},T_=tr[0].light,IA=dy.uFogC,A_=40;function Nc(n,e,t,i="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=Bt(n),o=new Rh;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let c=new Float32Array(e*4),l=11;for(let g=0;g<c.length;g++)l=l*16807%2147483647,c[g]=g%4===3?((g-3)/4+.5)/e:l/2147483647;o.setAttribute("seed",new Wl(c,4));let h=new wt(o,new fs({uniforms:{uTime:xt.uTime,uL:xt.uL,uSunC:xt.uSunC,uSkyC:xt.uSkyC,uGndC:xt.uGndC,uFogC:xt.uFogC,uDent:xt.uDent,uBend:xt.uBend,uHeave:xt.uHeave,uHills:xt.uHills,uHigh:xt.uHigh,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain, uHigh; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${cp}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${A_}.0) - 35.0 + cameraPosition.z); }
      vec2 close(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 20.0) - 10.0 + cameraPosition.x, mod(p.y - cameraPosition.z, 20.0) - 14.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${i}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return h.frustumCulled=!1,h.visible=!1,h}function R_({scene:n,M:e,world:t,camera:i}){let s=(()=>{let Be=Array.from({length:14},(rt,pt)=>{let mt=(pt+.5)/14*2*AA,Ge=.15*fy(mt),be=.28*Dc(mt),Ee=Math.hypot(Ge,be);return[Ge/Ee,be/Ee]}),He=[0,0,0],We=[0,0,127,127],tt=[];return Be.forEach(([rt,pt],mt)=>{let Ge=.5*(1+.03*Dc(mt*.9));He.push(rt*Ge,pt*Ge,0),We.push(rt*122,pt*122,34,127),tt.push(0,mt+1,(mt+1)%14+1)}),{n:15,pos:Float32Array.from(He),nrm:Int8Array.from(We),col:new Uint8Array(60).fill(255),idx:Uint16Array.from(tt)}})(),r="smoothstep(7.0, 9.6, distance(q, cameraPosition.xz))",o=(u,j,Be,He)=>`float big = fract(seed.x * 53.0); vec2 q = ${u===20?"close(seed.xz * 20.0)":u===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${u}.0 - cameraPosition.x, ${u}.0) - ${u/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${j}.0 - uTime * (14.0 + 5.0 * big), ${j}.0);
    float k = ${Be} * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${He}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); vec3 c = vec3(q.x + y * 0.16, y + uHigh, q.y); ${u===20?"":"vec3 to = normalize(cameraPosition - c), side = normalize(vec3(to.z, 0.0, -to.x)), top = cross(to, side); mat3 face = mat3(side, top, to);"}
    ${u===20?"p.xz = spin * p.xz; N.xz = spin * N.xz;":""} p.xy = tip * p.xy; N.xy = tip * N.xy; ${u===20?"":"p = face * p; N = face * N;"} w = c + p * k;`,c=Nc(e.crumb,48,o(20,16,`smoothstep(2.5, 6.0, distance(q, cameraPosition.xz)) * (1.0 - ${r})`,"1.0")),l=Nc(s,190,o(40,16,r,"1.0")),h=Nc(s,460,o(120,30,"smoothstep(28.0, 40.0, distance(q, cameraPosition.xz))","2.2")),[g,y]=[[e.splat,23,20,`smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)) * (1.0 - ${r})`],[e.splatFar,90,40,r]].map(([u,j,Be,He])=>Nc(u,j,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = ${Be===20?"close(h * 20.0)":`around(h * vec2(40.0, ${A_}.0))`};
    float on = step(seed.w, uRain) * ${He}, out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`)),p=(u,j,Be)=>`float big = fract(seed.x * 53.0); vec2 q = ${u===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${u}.0 - cameraPosition.x, ${u}.0) - ${u/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${u===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${j}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${Be}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y + uHigh, q.y + 0.6 * cos(a * 0.8)) + p * k;`,x=new Sh(.55).attributes.position,v={n:x.count,pos:x.array,nrm:Int8Array.from({length:x.count*4},(u,j)=>j%4===3?127:x.array[(j>>2)*3+j%4]*254),col:new Uint8Array(x.count*4).fill(255),idx:Uint16Array.from({length:x.count},(u,j)=>j)},T=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],f=[Nc(e.crumbFar,200,p(40,"2.0, 5.0","1.0"),...T),Nc(v,420,p(120,"28.0, 40.0","1.2"),...T)],m=Nc(e.jungleLeafDot,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y + uHigh, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),_=new It,E=Et({backdrop:!0,up:!0,afar:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),S=[],A=7,M=()=>(A=A*16807%2147483647)/2147483647;for(let[u,j,Be,He]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let We=-1.75+M()*.1;We<1.75;We+=He*(.85+.3*M())){let tt=u+M()*14,rt=j+(M()-.5)*5;S.push({m:e[M()<.5?"cloud1Far":"cloud2Far"],x:Dc(We)*tt,y:rt,z:-fy(We)*tt,s:Be*(.85+.4*M()),r:-We+(M()-.5)*.5,tint:.8+M()*.2})}let d=new wt(Bt(Li(S)),E);d.frustumCulled=!1;let b={uDown:{value:0}},L=["bolt1","bolt2"].map(u=>new wt(Bt(e[u]),new fs({uniforms:b,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),R=[c,l,h,g,y],I=new It;I.add(...L),I.visible=!1,_.add(d,I),_.visible=!1,n.add(...R,...f,m,_);for(let u of[...f,m])u.renderOrder=8;for(let u of L)u.frustumCulled=!1;L.forEach(u=>{u.renderOrder=-8.4}),d.renderOrder=-8.3,g.renderOrder=y.renderOrder=-2,c.renderOrder=l.renderOrder=h.renderOrder=8;let D=12,P=6,C=Et({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),F=new xs(Bt(e.cloud1Far),C,D);F.frustumCulled=!1,F.visible=!1,n.add(F);let Y=new $n,H=ar(),q=ar(),z=new oi,O=ar(0,1,0),$=(u,j)=>{let Be=Dc(u*127.1+j*311.7)*43758.5;return Be-Math.floor(Be)},V=u=>{let j=Math.floor(-i.position.z/P)-1;for(let Be=0;Be<D;Be++){let He=j+Be,We=(He%80+80)%80,tt=He%2?1:-1,rt=He*P,pt=tt*(11+9*$(We,1))+1.8*Dc(u*.16+We),mt=.22+.13*$(We,2);F.setMatrixAt(Be,Y.compose(H.set(_n(rt)+pt,mt*3.1+.2*Dc(u*.3+We*2)+Zg(_n(rt)+pt,-rt,i.position),-rt),z.setFromAxisAngle(O,$(We,3)*6.28),q.set(mt*1.15,mt*1.45,mt*1.5)))}F.instanceMatrix.needsUpdate=!0},Q=ar(),X={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},he=(u,j,Be,He=0)=>{for(let rt in E_)xt[rt].value.lerpVectors(T_[rt],E_[rt],u),He&&xt[rt].value.lerp(dy[rt],He),X.snow&&xt[rt].value.lerp(CA[rt],X.snow);xt.uMist.value=He,xt.uSkyC.value.addScalar(j*.3),xt.uSunC.value.addScalar(j*.16),xt.uStorm.value=u,xt.uFlash.value=j,xt.uShade.value=(1-.55*u)*(1-.45*He),xt.uWet.value=Be,E.uniforms.uGlow.value=.03+.22*j;let We=1-.3*Be;t.ground.uniforms.uTint.value.set(We,We*.99,1-.24*Be);let tt=1-.5*u;t.clouds.uniforms.uTint.value.set(tt,tt,tt*1.04)},fe=u=>{X.kind=u,X.mist=u==="fog"?1:0,X.wet=u==="rain"||u==="storm"?1:0,X.cloud=X.wet?u==="storm"?1:.78:0,X.snow=u==="snow"?1:0,X.wind=u==="wind"?1:0,xt.uSnow.value=X.snow,xt.uSky.value=X.snow&&tr[X.place].snow||tr[X.place].sky,t.snowy(X.snow>0),X.next=3,X.flash=9,X.boom=0,t.rainy(X.wet>0),t.foggy(X.mist>0)};return{S:X,plan(u){if(!u)return fe("sun");let j=tt=>At[tt]>0?(At[tt]--,!1):!0,Be=j("dry"),He=j("mist");X.place===3&&j("snow")?(At.snow=A2(),fe("snow")):He?(At.mist=x1(),fe("fog")):Be?(At.dry=Ya()<.5?4:5,fe(Ya()<.55?"rain":"storm")):X.place===3&&Ya()<.22?fe("wind"):fe("sun"),sa()},go(u){X.place=u,T_=tr[u].light,dy.uFogC=tr[u].mist||IA,xt.uSky.value=tr[u].sky},force:fe,clear(){let u=X.snow;X.snow=0,he(0,0,0),X.snow=u,Pu(0)},step(u){if(X.flash+=u,X.kind==="storm"&&(X.next-=u)<=0){X.next=8+Ya()*7,X.flash=0,X.boom=.9+Ya()*.9,i.getWorldDirection(Q);let tt=Math.atan2(Q.x,-Q.z)+(Ya()-.5)*.75,rt=36,pt=176,mt=rt*(1.15+Ya()*.3),Ge=Ya()<.5;I.position.set(Dc(tt)*pt,-.075*pt,-fy(tt)*pt),I.rotation.y=-tt,I.scale.set(Ya()<.5?-mt:mt,rt+.075*pt-1,mt),L.forEach((be,Ee)=>{be.visible=Ee===0===Ge})}X.boom>0&&(X.boom-=u)<=0&&w1(.9);let j=X.flash,Be=j<.12?em(j/.12):Math.exp(-(j-.12)*4.2);b.uDown.value=em(j/.13)*(j<.5?1.1:TA(0,1.1*(1-em((j-.5)/.3)))),he(em(X.cloud),j<2?Be:0,X.wet,X.mist),F.visible=X.mist>0,X.mist&&V(xt.uTime.value);let He=X.wet>0,We=X.kind==="storm"?1:He?.7:0;for(let tt of R)tt.visible=He,tt.material.uniforms.uRain.value=We;Pu(We);for(let tt of f)tt.visible=X.snow>0;m.visible=X.wind>0,_.visible=He,He&&_.position.set(i.position.x,xt.uHigh.value?xt.uHigh.value-34:0,i.position.z),I.visible=j<1.6},get wet(){return X.wet},get slip(){return X.wet||X.snow*.6},showAll(u){for(let j of[...R,...f,m,F,_,I,...L])j.visible=u}}}var C_=[.36,.15,.27],on=n=>document.getElementById(n),I_=n=>window.ASSETS&&window.ASSETS[n]||`${n}?v=${42}`,{min:Ui,max:In,abs:Zt,sin:Xt,cos:ps,exp:Uc,atan2:Pl,floor:co,PI:Di,hypot:kc,random:Ni}=Math,Zn=(n,e,t)=>n<e?e:n>t?t:n,Gn=(n,e,t)=>n+(e-n)*t,Ss=(n,e)=>1-Uc(-n*e),Cr=(n=0,e=0,t=0)=>new de(n,e,t),py=n=>{on("problem").textContent||(on("problem").textContent=`problem: ${n} \xB7 v${42}`)};window.addEventListener("error",n=>py(n.message));window.addEventListener("unhandledrejection",n=>py(n.reason&&n.reason.message||n.reason));async function PA(){let n=on("view"),e;try{e=new tp({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{on("loading").classList.add("no"),on("stats").textContent=`no 3D \xB7 v${42} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Hl,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new ba,i=new Es(46,16/9,.5,700);xt.uTex.value=Hv(),xt.uDent.value=Vv(),xt.uBend.value=lp;let s=async w=>{if(window.ASSETS){if(!window.ASSETS[w])throw new Error(w);return Uint8Array.from(atob(window.ASSETS[w].split(",")[1]),G=>G.charCodeAt(0)).buffer}for(let G=1;;G++){let J=new AbortController,ye=0,oe=()=>{clearTimeout(ye),ye=setTimeout(()=>J.abort(),3e4)};try{oe();let pe=await fetch(I_(w),{signal:J.signal});if(!pe.ok)throw new Error(pe.status);let st=pe.body.getReader(),ft=[];for(;;){let{done:St,value:kt}=await st.read();if(St)break;oe(),ft.push(kt)}return await new Blob(ft).arrayBuffer()}catch(pe){if(G===3)throw new Error(`${w} didn't arrive (${pe.message})`)}finally{clearTimeout(ye)}await new Promise(pe=>{setTimeout(pe,G*1e3)})}},r=async w=>Kh(await s(w)),o=async w=>{let G=URL.createObjectURL(new Blob([await s(w)],{type:"image/png"}));try{return await new Th().loadAsync(G)}catch{throw new Error(`${w} can't be read`)}finally{URL.revokeObjectURL(G)}},[c,l,h,g,y,p,x,v,T]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),o("shadows.png"),o("shadows2.png"),o("shadows3.png"),o("shadows4.png"),o("shadows5.png")]),f={...c,...l,...h,...g},m={};for(let w of["coin","coinFar","puff","loon"])m[w]=Bt(f[w]);let _=g1(f);for(let w of dc)m[w]=_.get(w);let E=[e2(t,f,y),c2(t,f,x),f2(t,f,v),x2(t,f,T)],S=E[0];t.onBeforeRender=(w,G,J)=>{var ye;return(ye=S.focus)==null?void 0:ye.call(S,J)},t.add(Yv());let A=R_({scene:t,M:f,camera:i,world:{get ground(){return S.ground},get clouds(){return S.clouds},rainy:w=>S.rainy(w),foggy:w=>S.foggy(w),snowy:w=>{S.snowy&&S.snowy(w)}}}),M=Et({lump:.45,freq:.36,round:!0}),d=Et({lump:.4,freq:.7,round:!0,rider:!0}),b=new It;b.name="ute",t.add(b);let L=M2(_,f),R=E2();R.set(At.ute);let I=[["panels","front"],["tray","back"]].map((w,G)=>{let J=new It,ye=new It;return ye.add(new wt(L[w[0]],R.mats[G]),new wt(L[w[1]],M)),J.add(ye),b.add(J),{g:J,shell:ye}}),D=I[1].shell,P=sp.map(([w,G,J],ye)=>{let oe=new It,pe=new wt(_.get("wheel"),d);return oe.position.set(w,G,J),oe.add(pe),I[ye<2?0:1].g.add(oe),{hub:oe,w:pe,x:w,y:G,z:J,up:0}}),C={y:0,pitch:0,roll:0},F=(w,G,J)=>{let ye=0;for(let oe of[-.24,0,.24,J])for(let pe of[-.11,.11])ye=In(ye,S.under.at(oe-G,w+pe-_n(oe-G))-(Zt(oe)===.24?.05:0));return ye},Y=[[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]].map(([w,G])=>({x:w,y:0,z:G,up:0})),H=new $n,q=new $n,z=new oi,O=new de(0,1,0),$=w=>{if(b.matrixAutoUpdate=!w||!w.flat,b.matrixAutoUpdate)return;let{x:G,y:J,z:ye}=b.position,oe=w.flat,pe=1.1,st=oe*(er(G+pe,ye)-er(G-pe,ye))/(2*pe),ft=oe*(er(G,ye+pe)-er(G,ye-pe))/(2*pe);b.updateMatrix(),z.setFromUnitVectors(O,Uo.copy(O).lerp(w.lean,oe).normalize()),H.makeRotationFromQuaternion(z),b.matrix.setPosition(0,0,0).premultiply(H).premultiply(q.set(1,0,0,0,-st,1,-ft,0,0,0,1,0,0,0,0,1)).setPosition(G,J,ye),b.matrixWorldNeedsUpdate=!0},V=(w,G,J,ye,oe)=>{let pe=ke.wheels.length?ke.wheels:Y,st=ps(J),ft=Xt(J),St=a.speed*.045*(ps(a.spin)<0?-1:1);for(let Ii of pe){let Ku=ye*F(w+Ii.x*st+Ii.z*ft,G-Ii.x*ft+Ii.z*st,St);Ii.up+=(Ku-Ii.up)*Ss(Ku>Ii.up?30:12,oe)}let kt=0,Hn=0,bi=0,An=0,Ei=0,fn=0;for(let Ii of pe)kt+=Ii.up/pe.length,Hn+=Ii.z/pe.length,bi+=Ii.x*Ii.up,An+=Ii.x*Ii.x;for(let Ii of pe)Ei+=(Ii.z-Hn)*Ii.up,fn+=(Ii.z-Hn)**2;let ci=An?bi/An:0,Ws=Ei/fn,ho=kt-Hn*Ws;if(C.y=ho,C.roll=.6*ci,C.pitch=-.6*Ws,ke.wheels.length)for(let Ii of pe)Ii.hub.position.y=Ii.y+Zn(Ii.up-ho-.6*(ci*Ii.x+Ws*Ii.z),-.14,.14)},Q=null,X=!1,he={get:(w,G)=>(X&&Q?Q:_).get(w,G)},fe=ff(he,d),{root:u,chest:j,head:Be,arms:He}=fe;u.position.set(...Yo),D.add(u);let We=[.74,.7,.72],tt=Et({lump:.4,freq:.7,round:!0,tint:We,rider:!0}),rt=ff(_,tt,{seated:!0}),pt=s_(_,f,[I[0].shell,D]),mt=g_(_);b.add(mt.root);let Ge=f_({kit:_,M:f,ute:b,scene:t,fetchFile:s}),be={id:"ute",c:vl("ute"),halves:I,wheels:P,mate:Yo,driver:[.44,.85,-.5],mateIn:D,driverIn:I[0].shell,coat:R,small:.82,dim:!0,front:2.8,back:2.8,perch:[0,1.42,-1.75],fleece:null},Ee={id:"dino",c:vl("dino"),halves:[],wheels:[],mate:Ff.mate,driver:Ff.driver,mateIn:mt.deck,driverIn:mt.deck,coat:mt.coat,small:1,dim:!1,front:3,back:3,perch:[0,3,1.6],fleece:null,head:mt.head,seatFor:w=>w==="head"?mt.head:mt.deck,surface:w=>w==="head"?f.dinoHead:Ee.hide||=mt.hide(f)};Ee.fleece=new wt(Yp(f,mt.hide(f),{low:1.5,n:60,size:1.35,keep:[Ff.mate,Ff.driver,[0,2.7,.3,1]]}),d),Ee.fleece.frustumCulled=Ee.fleece.visible=!1,mt.deck.add(Ee.fleece);let at=w=>w==="dino"?Promise.resolve(Ee):w==="ute"?Promise.resolve(be):Ge.load(w),Ne=w=>w==="dino"?Ee:Ge.made[w]||be,Ae,ke=be,nt=Yo,te=!1,Ut=()=>a.mode==="title"?At.toys:a.toys,Yt=()=>{},en=w=>{let G=(mr.find(J=>J.id===w)||mr[0]).c;mt.colour([1,3,5].map(J=>parseInt((w==="rainbow"?"#f07db0":G).slice(J,J+2),16)))},Ze=(w=Cu(ke.id))=>{ke.coat.set(w),w===Rc&&(w=At.ute),R.set(w),en(w===mt.coat.id?w==="yellow"?"red":"yellow":w)},qe=Sp.map((w,G)=>"raceHelmet"+G),Me=w=>{let G=w.c;Yt(),ke.fleece&&(ke.fleece.visible=!1),ke=w,a.car=w.id,a.whole=w.c.cut===void 0,a.reach=[w.front+.6,w.back+.4],a.body=[w.front+(G.walks&&w!==Ee?1:G.nose||0),w.back,w.wide||1.25],a.perch=w.perch,pt.fit(w),te=w!==be;let J=w.c,ye=w.dim??J.dim;I.forEach(oe=>{oe.g.visible=!te}),mt.root.visible=w===Ee;for(let oe in Ge.made)Ge.made[oe].root.visible=Ge.made[oe]===w;w.shadow&&Ge.dress(w),Ze(),nt=w.mate,w.mateIn.add(u),w.driverIn.add(rt.root),u.position.set(...nt),rt.root.position.set(...w.driver),rt.root.scale.setScalar(w.small??J.small),tt.uniforms.uTint.value.set(...ye?We:[1,1,1]),rt.open=!ye,rt.astride(J.legs?J.legs:null),rt.look&&Fe()};function Fe(){let{helmets:w}=ke.c,[G,J]=(w||[]).map(ye=>_.get("carRacerHelmet",Object.fromEntries(Object.entries(ye).map(([oe,pe])=>[oe,vs(pe)]))));m.mine=G||y1(he,At.looks[0]),fe.wear(At.looks[0]),rt.wear(rt.look),G&&qe.forEach((ye,oe)=>{m[ye]=m[ye+"Far"]||=_.get("carRacerHelmet",{helmet1:vs(Sp[oe][0]),helmet2:vs(Sp[oe][1])})}),G&&(fe.setHat(G,"all"),rt.setHat(J,"all")),!a.lost&&(!a.hat||a.hat==="mine"||qe.includes(a.hat)===!G)&&(a.hat=m.mine?"mine":null),Ae=void 0}let k=()=>a.place===3?Mo:dr,a={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Us(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0,slew:0,bang:0,bangWay:1,squeal:0,facing:0,siren:0,sky:null,left:1,alt:0,zoom:1,roll:1};Me(be);let ue=w=>{if(w=w&&!!Q,w!==X){X=w;for(let G of dc)m[G]=he.get(G);Fe()}},B=()=>{rt.look=At.looks[1],Fe(),rt.arms.forEach((w,G)=>{let J=G?1:-1;w.quaternion.setFromUnitVectors(Cr(0,-1,0),Cr(-J*.06,-.16,-1).normalize())}),Ze(),pt.show(Ut())};B();let ee=(()=>{let w=new Yi(ul.ute*2,ul.ute*2,5,5);w.rotateX(-Di/2);let G=w.attributes.uv;for(let ye=0;ye<G.count;ye++)G.setXY(ye,G.getX(ye)/4,.75+G.getY(ye)/4);let J=new wt(w,xi(y,.66));return J.position.y=.055,J.renderOrder=-3,J.material.depthTest=!1,J.frustumCulled=!1,t.add(J),J})(),[ae,le,Z]=["ride","robot","baby"].map(w=>{let G=hl[w],J=new Yi(G*2,G*2,5,5),ye=Object.keys(hl).indexOf(w),oe=J.attributes.uv;J.rotateX(-Di/2);for(let st=0;st<oe.count;st++)oe.setXY(st,(ye%4+oe.getX(st))/4,(1-co(ye/4)+oe.getY(st))/2);let pe=new wt(J,xi(p,.66));return pe.position.y=.055,pe.renderOrder=-3,pe.material.depthTest=!1,pe.frustumCulled=!1,pe.visible=!1,t.add(pe),pe}),re=new wt(Bt(f.woolly),d);re.visible=!1,re.t=9,I[0].shell.add(re),be.fleece=re;let Ce=new wt(_.get("gift"),d);Ce.visible=!1,b.add(Ce);let Pe=$2(_,f,R,M,d),N={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};b.add(Pe.root),a.bot=N,Object.defineProperty(a,"tall",{get:()=>ke===Ee||N.k>.5});let ge=new wt(_.get("key"),d);ge.position.set(...Wp),ge.scale.setScalar(qp),ge.visible=!1,D.add(ge);let De=new wt(ge.geometry,d);De.visible=!1,De.frustumCulled=!1,t.add(De);let Ue=w=>{if(w!==N.up&&(N.up=w,Pe.root.visible=w,I.forEach(G=>{G.g.visible=!w}),(w?Pe.torso:D).add(u),(w?Pe.torso:I[0].shell).add(rt.root),nt=w?Pe.seat:Yo,u.position.set(...nt),rt.root.position.set(.44,w?.32:.85,w?-.2:-.5),!w)){pt.show(Ut());for(let G of Ut())pt.pop(G)}};Yt=()=>{N.k=N.to=N.dash=N.face=0,N.show=-1,De.visible=!1,Ue(!1)};for(let w of[b])w.traverse(G=>{G.frustumCulled=!1});let Je=14,Qe=64,dt=56,Xe=40,qt=56,bt=(w,G,J)=>{let ye=new xs(w,G,J);return ye.frustumCulled=!1,ye.instanceMatrix.setUsage(Ea),t.add(ye),ye},ct=bt(m.coin,Et({lump:.5,freq:.62,glow:.07,rider:!0}),Qe),Vt=bt(m.coinFar,ct.material,Qe),un=bt(Bt(f.coinTiny),ct.material,Qe),Dn=Et({lump:.4,freq:.4,round:!0,rider:!0}),xe=["loon","loonFar"].flatMap(w=>[null,[150,104,214],[84,156,226]].map(G=>bt(_.get(w,G?{pink:G}:void 0),Dn,6))),Ve=bt(m.puff,Et({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),dt),Te=bt(Bt(f.crumb),Et({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12,rider:!0}),Xe),Re=(()=>{let G=new Uint8Array(4096);for(let ye=0;ye<1024;ye++){let oe=kc(ye%32-15.5,co(ye/32)-15.5)/15.5;G[ye*4]=255*Zn(1-oe,0,1)**1.3*1,G[ye*4+3]=255}let J=new Nr(G,32,32);return J.magFilter=J.minFilter=ss,J.needsUpdate=!0,J})(),gt=new Yi(1,1);gt.rotateX(-Di/2);let Mt=bt(gt,xi(Re,.7),Qe);Mt.position.y=.07,Mt.renderOrder=-3,Mt.material.depthTest=!1;let Ft=bt(Bt(f.crumb),Et({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),qt),Ye=[],tn=[],Kt=[],bn=[];for(let w=0;w<qt;w++)bn.push({t:9,life:1});for(let w=0;w<dt;w++)tn.push({t:9,life:1});for(let w=0;w<Xe;w++)Kt.push({t:9,life:1});a.hat=m.mine?"mine":null;let Tt={x:0,y:0,seen:!1},$t={l:0,r:0},zn=()=>a.sky?a.sky.wide:1,vn=(w,G)=>a.sky.high[a.place]+(a.place===3?a.sky.climb*G*Qi((w-245)/95)*(1-Qi((w-890)/90)):0),Nn=w=>a.sky?vn(w.run,w.lane===-1?1:0)+a.sky.k*w.y:w.y,Tn=(w,G)=>a.sky?-Jg(w,G,i.position):Zh(w,G,i.position),Wt=w=>Object.assign(w,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,by:0,gone:!!w.extra}),pn=w=>a.s+w.run-a.run,Pt=w=>(w.lane?Kl(w.run,w.lane):_n(pn(w)))+w.o*zn(),U=w=>!w.lane||!yt.lane||w.lane===yt.lane,se=w=>(w.run-a.run)*a.f,ve=w=>!w.low&&(w.kind==="high"||w.kind==="loon");function Se(){Ye.length=0;for(let pe=0;pe<Je;pe++)Ye.push(Wt({extra:!0,i:pe,run:0,o:0,y:1.35}));if(a.mode==="title")return;let w=0,G=nt[1]+3.5,J=(pe,st,ft,St)=>Ye.push(Wt({i:Ye.length,run:pe,o:st,y:ft,kind:St,lane:w})),ye=(pe,st=pe)=>!!a.sky||!Sn.tight(pe,w)&&!Sn.tight(st,w)&&!Tc(a).some(ft=>pe<ft.at+13&&st>ft.at-13)&&!(a.place===3?yl.filter(ft=>!ft.lane||ft.lane===w):Bp).some(ft=>pe<ft.at+8&&st>ft.at-8),oe=(pe,st)=>Sn.coinAt(pe)||3.4*Xt(st*.95)+.9*Xt(st*2.3);for(let[pe,st,ft]of a.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,si-26]]:[[0,34,si-26]]){w=pe;for(let St=st,kt=0,Hn=0;St<ft;kt++){if(!ye(St)){St+=3,kt--;continue}if(a.mode!=="collect"){if(ke.bucket&&kt%4===2&&!Sn.busy(St,w)&&ye(St,St+6)){let Ei=.6*oe(St,kt);[-.15,.15,-.15].forEach((fn,ci)=>J(St+ci*2.2,Ei,4.35+fn,"high")),St+=4.4+15;continue}J(St,oe(St,kt),a.sky?3.2:1.35,"road"),St+=17;continue}let bi="ccaccl"[Hn%6],An=!Sn.busy(St,w)&&ye(St,St+6);Hn++,bi==="a"&&An?([-.2,.15,-.2].forEach((Ei,fn)=>J(St+fn*2.7,.25*(fn-1),G+Ei,"high")),St+=5.4+14):bi==="l"&&An?(J(St,.3*Xt(kt),G+1.15,"loon"),St+=15):(J(St,(kt%2?1:-1)*(3.3+2.9*Zt(Xt(kt*1.7))),(a.sky?3.2:1.9)+1.7*Zt(Xt(kt*2.9+1)),"side"),St+=13)}}W.on&&Ie(0)}function Ie(w){for(let[G,J,ye]of a.place===3?[[0,30,200],[-1,262,940],[1,262,940],[0,1036,si-30]]:[[0,30,si-30]])for(let oe=J,pe=0;oe<ye;oe+=15,pe++){if(oe<w||!a.sky&&(Sn.tight(oe,G)||Sn.coinAt(oe)||Tc(a).some(Hn=>Zt(oe-Hn.at)<13)||(a.place===3?yl.filter(Hn=>!Hn.lane||Hn.lane===G):Bp).some(Hn=>Zt(oe-Hn.at)<10)||Zt(oe-k())<8||a.place===3&&Zt(oe-La)<14))continue;let st=pe%2?1:-1,ft=4.5+1.3*Zt(Xt(pe*1.9)),St=a.sky?3.2:1.15,kt=(Hn,bi,An,Ei)=>Ye.push(Wt({i:Ye.length,run:Hn,o:bi,y:An,kind:Ei,lane:G,baby:!0,low:Ei==="loon"}));pe%3===1?kt(oe,st*ft,St+1.85,"loon"):pe%3===2?(kt(oe,st*(ft-.4),St,"road"),kt(oe+(a.sky?5:2.4),st*ft,St,"road")):kt(oe,st*ft,St,"road")}}let Rt=Ni()<.5?1:-1;function zt(w){let G=a.place===3;if(yt.on=G&&a.mode!=="title",yt.shift=a.run-a.s,xt.uHills.value.set(G?yt.on?2:1:0,yt.shift),!yt.on){yt.m=yt.lane=0;return}let J=Jn(a.run),ye=yt.m*J+a.o*zn(),oe=a.mode!=="collect";if(a.run<op-14)yt.lane=0;else if(a.run>=op&&a.run<1020&&(!yt.lane||oe&&a.run<op+10&&ye*yt.lane<-.5)){let st=yt.lane;yt.lane=oe&&Zt(ye)>.6?Math.sign(ye):st||a.plan.lane,st||(Rt=-yt.lane)}let pe=yt.m+Zn(yt.lane-yt.m,-w/.6,w/.6);a.o-=(pe-yt.m)*J/zn(),W.o-=(pe-yt.m)*Jn(W.run)/zn(),yt.m=pe}function Dt(w){a.place=w,So(w),S=E[w],a.river=ke.c.river||null,Xu.show(w,!!a.river)&&e.compile(t,i),E.forEach(J=>{J.root.visible=J===S}),A.go(w),xt.uDusk.value.set(...tr[w].dusk||C_),Ve.material.uniforms.uTint.value.set(...tr[w].dust);for(let J of[ee,ae,le,Z,Mt])J.material.depthTest=w===3;let G=document.documentElement.classList;E.forEach((J,ye)=>G.toggle("in"+ye,ye===w))}function Nt(w,G=!1){let{hat:J,lost:ye}=a,oe=G&&a.place<E.length-1;{let st=Ne(At.car);st!==ke&&Me(st)}G&&(At.place=oe?a.place+1:0,At.found=In(At.found,At.place),sa()),Dt(At.place),a.paused=!1,a.mode=w,a.stage="go",document.body.className=w;let pe=w!=="title";Yt(),a.sky=pe&&ke.c.sky||null,a.alt=0,a.zoom=0,xt.uAloft.value=a.sky?1:0,xt.uBend.value=a.sky?8e-4:lp,xt.uUnder.value=xt.uHigh.value=0,Object.assign(gi,{t:0,k:0,cool:0,auto:0,due:0}),N.wind=1,N.dash=N.quake=N.think=0,a.gift&&(a.gift=null,Ce.visible=!1),on("prize").className="",on("counter").classList.remove("full"),ne(),oe||(a.toys=[...At.toys]),pt.show(Ut()),Object.assign(a,{s:pe?0:20,run:pe?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,slew:0,bang:0,squeal:0,siren:6,brace:!1,chestT:0,target:null,hat:m.mine?"mine":null,lost:!1,view:pe?1:0,speed:pe?2:8,tally:{},plan:{hat:Ni()<.6?0:1,cut:Ni()<.4?0:1,bee:co(Ni()*3),grub:co(Ni()*3),lane:Rt},fly:null}),oe&&Object.assign(a,{hat:J,lost:ye}),G&&(Object.assign(a,a.sky?{party:1.6}:{y:10.5,vy:-1,party:1.6}),C1()),yt.m=yt.lane=0,zt(0),a.camYaw=Us(a.s),pe&&a.next?A.force(a.next):A.plan(pe),a.sky&&A.S.mist&&A.force("sun"),A.S.snow&&Ve.material.uniforms.uTint.value.set(.86,.9,.98),pe&&(a.next=null,me());for(let st of[tn,Kt,bn])for(let ft of st)ft.t=9;Sn&&Sn.fresh(),vt.price(0),ht.t=-1,ht.long=Gt,pe||(W.player=!1,tm=!1),W.fresh(!!a.river||w==="both"||(pe?tm:ot.on),G),Pn(oe?a.count:0,!0),Se(),da.fresh(),Tt.x=0,Tt.seen=!1,Tt.steer=je!=="pad",nn=null,b.visible=!0,b.scale.setScalar(a.sky?a.sky.k:1)}let ln=(w,G,J)=>{w.style.transform=`translateY(${(100-96*Ui(1,G/J)**.9).toFixed(1)}%)`},yn=w=>{At.coins=Zn(At.coins+w,0,pc),sa(),ln(on("heap2"),At.coins,pc)},Pn=(w,G)=>{a.count=w,a.gift&&a.gift.t<1.3&&(w=df),Pc(on("count"),w),ln(on("heap"),w,df);let J=on("counter");J.classList.remove("bump"),J.offsetWidth,w&&!G&&J.classList.add("bump")},vt={pole:w=>ke.tow.getWorldPosition(w),wash(w,G,J,ye){let{ring:oe}=Xu;if(oe){if(!(ye>.03)){oe.visible=!1,oe.forget();return}oe.visible=!0,oe.position.set(w,Oi-.02,G),oe.scale.y=ye*(1+.1*Xt(a.time*8)),oe.lay(w,a.run-a.s-G,J,.8+.2*ye,.4+.6*ye)}},under(w,G){let J=a.s+w-a.run;return a.river?Xu.floor(G-_n(a.s+si-a.run),w-si):S.under.at(J,G-_n(J))},travel(){ce(()=>Nt(a.mode,!0),!0)},mateHead(w,G){Be.updateWorldMatrix(!0,!1),w.set(0,G?0:.3,0).applyMatrix4(Be.matrixWorld)},leap(w){ht.t=0,ht.got=!0,ht.kind=0,ht.long=Zn(w+Gt/2,Gt,1.9),vc(),vt.count("jump")},hang(w){ht.t>=0&&(ht.long=In(ht.long,ht.t+w+Gt/2))},bump(){a.bump=14,a.speed=0,a.vy=3.4,a.y=In(a.y,.01),a.nose=.1,a.shock=.9,Fs()},slow(w,G){a.slowV=w,a.slowT=G},shove(w,G){a.o+=w,a.vo=Zn(a.vo+G,-11,11)},knock(w,G){let J=In(0,Sn.edge(Math.sign(w))-Zt(a.o)*(a.o*w>0?1:-1));a.vo=Zn(w,-J*3,J*3),a.speed*=G},spinOut(w){a.bang=1.25,a.bangWay=w,a.shock=.9,vt.slow(In(6.5,a.speed*.75),.4)},hop(w){a.vy=w,a.y=In(a.y,.01)},party(w){a.party=w},count(w){a.tally[w]=(a.tally[w]||0)+1},stock:()=>ke.c.helmets?qe:dc,price(w){on("price").style.display=w?"":"none",Pc(on("cost"),w)},spill(){let w=Ui(5,a.count);if(!w){oa();return}let G=0;vt.mateHead(Uo);for(let J of _e(w))Object.assign(Wt(J),{gone:!1,run:a.run+14+G*5,o:Zn(a.o*.5+(G%2?1:-1)*(.6+Ni()*2.4),-4,4),y:1.35,drop:0,wait:G*.05,from:Uo.clone()}),G++;Pn(a.count-G),yn(-G),oa(),S1(G)},pay(w,G){let J=0;vt.mateHead(Uo);for(let ye of _e(w))Object.assign(Wt(ye),{gone:!1,pay:0,wait:J*.11,from:Uo.clone(),to:G.clone()}),J++;Pn(In(0,a.count-w)),yn(-w)},treat(w,G,J=0){let ye=0;for(let oe of _e(G))Object.assign(Wt(oe),{by:J,gone:!1,run:a.run,fly:0,dur:.45+ye*.16,from:Cr(w.x+(ye-(G-1)/2)*(J?.8:.5),w.y+.3*(ye%2),w.z)}),J&&W.bite(oe,oe.from,a.sky?.5:.6,rm.set(0,-a.camYaw,0)),ye++},puffs(w,G){if(a.river){vt.drops(Uo.set(w.x,Oi+.12,w.z),G+2,2.6);return}for(let J of tn){if(!G)break;if(J.t<J.life)continue;G--;let ye=Ni()*6.283;Object.assign(J,{t:0,life:.7+Ni()*.4,x:w.x+ps(ye)*.4,y:.25,z:w.z+Xt(ye)*.4,vx:ps(ye)*3,vy:.8+Ni(),vz:Xt(ye)*3,size:.45+Ni()*.4,r:Ni()*6})}},drops(w,G,J,ye){for(let oe of bn){if(!G)break;if(oe.t<oe.life)continue;G--;let pe=Ni()*6.283,st=.4+Ni()*.6;Object.assign(oe,{t:0,life:ye?.45:.8,x:w.x,y:w.y,z:w.z,vx:ps(pe)*J*st,vz:Xt(pe)*J*st,vy:(ye?1.6:3)+Ni()*J,size:(ye?.1:.16)+Ni()*.14})}},wool(w){re.t=w?0:9,ke.fleece&&(ke.fleece.visible=w)},woolly:()=>!!ke.fleece&&ke.fleece.visible,sky:()=>A.S,mills:w=>{S.windy&&S.windy(w)},reveal(){return N.show=0,At.robot||(At.robot=1,sa()),te?4.4:q_},fold(){N.show=-1,N.face=0,Zu=0,a.party=0,De.visible=!1,N.up&&Gf(.45)},five(w){N.five=w,N.fiveT=1.1,Ef()},burst:(...w)=>ze(...w),hand:w=>w.copy(Ja),ended(){let w=on("won");w.innerHTML="",a.toys.forEach(G=>{let J=Hr.findIndex(oe=>oe.id===G),ye=document.createElement("i");ye.style.backgroundPosition=`${J%7*100/6}% ${co(J/7)*100}%`,w.appendChild(ye)}),on("end").classList.toggle("loot",a.toys.length>0)}},Bn=.5,W=v_(_,{G:a,ute:b,scene:t,shade:Z,camera:i,coins:Ye,coinX:Pt,coinS:pn,ours:U,ahead:se,roadX:_n,roadSlope:Us,gap:Jn,fork:yt,act:vt,sound:Ha,level:()=>Sn,rivers:Tc,FOLLOW:Bn,END:si});W.light(Yn);let _e=w=>{let G=Ye.filter(J=>J.extra&&J.fly<0&&J.pay<0&&J.drop>=1);return[...G.filter(J=>J.gone),...G.filter(J=>!J.gone&&se(J)<-14)].slice(0,w)};function Le(w,G,J=0){if(w.gone||w.fly>=0||w.drop<1)return;let ye=pn(w),oe=Nn(w);if(ve(w)&&vt.count("high"),w.kind==="loon"){w.gone=!0,Ln.set(Pt(w),oe,-ye),ze(Ln,16,5,J?W.out:null),Du(),vt.treat(Ln.setY(oe-(J?.4:1.2)*(a.sky?2.3:1)),2,J),vt.count("pop"),J&&(W.happy=.8);return}if(w.fly=0,w.dur=J?.24:0,w.from=Cr(Pt(w),oe,-ye),w.by=J,J){vt.count("baby");return}a.grab=.45,a.target=w,G||Oa()}function et(){let w=Hr.map(pe=>pe.id),G=w.filter(pe=>!a.toys.includes(pe)),J=G.filter(pe=>!At.won.includes(pe)),ye=J.length&&Ni()<.6?J:G.length?G:w,oe=ye[co(Ni()*ye.length)];At.won.includes(oe)||At.won.push(oe),a.toys.includes(oe)||a.toys.push(oe),a.gift={id:oe,t:0},Pn(In(0,a.count-df),!0),sa(),A1(),on("counter").classList.add("full")}function Oe(w,G){let J=a.gift;if(!J)return;let ye=J.t;J.t+=w;let oe=J.t,pe=nt[1]+2.65,st=ft=>ye<ft&&oe>=ft;if(st(1.3)&&(on("counter").classList.remove("full"),Pn(a.count,!0),vt.party(3.2)),Ce.visible=oe>1&&oe<2.5,Ce.visible){let ft=Ui(1,(oe-1)/.45),St=In(0,oe-1.45),kt=.22*Uc(-St*6)*ps(St*24)*(oe>1.45?1:0),Hn=oe>2.25?1+(oe-2.25)*1.6:1;Ce.position.set(0,Gn(pe+7,pe,ft*ft),a.sky?nt[2]:.6),Ce.scale.set(Hn*(1+kt*.6),Hn*(1-kt),Hn*(1+kt*.6)),Ce.rotation.set(0,.5,oe>1.6?.13*Xt((oe-1.6)*34)*Ui(1,(oe-1.6)*2):0)}if(st(1.45)&&Ps(),st(2.5)){Ce.getWorldPosition(Uo),vt.burst(Uo.clone(),40,8),wf(),ra(),pt.show(Ut()),pt.pop(J.id);let ft=Hr.findIndex(St=>St.id===J.id);on("prize").firstElementChild.style.backgroundPosition=`${ft%7*100/6}% ${co(ft/7)*100}%`,on("prize").className="on"}st(2.7)&&(Fs(),J.id==="rockets"&&(gi.due=9)),oe>5.4&&(on("prize").className="",a.gift=null)}function ut(w,G){Pn(a.count+1),yn(1),Iu(a.count-1),w.gone=!0;let J=w.by?W.out:null;ze(G,7,3,J),a.count>=df&&!a.gift?et():a.count%10===0&&(a.party=2.2,ra(),ze(G,26,6,J))}function ze(w,G,J,ye){let oe=a.sky?2.4:1;J*=oe;for(let pe of Kt){if(!G)break;if(pe.t<pe.life)continue;G--;let st=Ni()*6.283,ft=Ni();if(pe.t=0,pe.life=.6+Ni()*.5,pe.x=w.x,pe.y=w.y,pe.z=w.z,pe.vx=ps(st)*J*ft,pe.vz=Xt(st)*J*ft,ye){let St=pe.vx*ye.x+pe.vz*ye.z;St<.5&&(pe.vx+=ye.x*(.5-2*St),pe.vz+=ye.z*(.5-2*St))}pe.vz-=a.speed*a.f*(ye?1:.8),pe.vy=2*oe+Ni()*J,pe.size=(.12+Ni()*.14)*(ye?.7:1)*oe}}let an=()=>{let w=null,G=1,J=Cr(),ye=i.aspect;for(let oe of Ye){if(oe.gone||oe.fly>=0||oe.drop<1||!U(oe))continue;let pe=se(oe),st=pn(oe),ft=Pt(oe);if(pe>(a.sky?125:A.S.mist?40:62)||pe<(a.sky?4:-9)||(J.set(ft,Nn(oe)+Tn(ft,-st),-st).project(i),J.z>1||Zt(J.x)>1.1))continue;let St=kc(i.position.x-ft,i.position.z+st),kt=.6*(a.sky?2.3:1)/(St*.4245),Hn=kc((J.x-Tt.x)*ye,J.y-Tt.y)/In(.17,kt*1.7);Hn<G&&(G=Hn,w=oe)}return w},nn=null,je="remote",sn={t:0,sum:0},it=(w,G)=>{if(im())return;let J=w.clientX/innerWidth*2-1,ye=1-w.clientY/innerHeight*2;if(G!==!0&&ot.on&&Tt.steer===!1&&(a.mode==="drive"||a.mode==="both")&&!Ci.S.on){let oe=performance.now(),pe=Math.hypot(J-Tt.x,ye-Tt.y);if(oe-sn.t>500?sn.sum=0:sn.sum+=pe,sn.t=oe,Tt.x=J,Tt.y=ye,xn()||a.stage!=="go"){je="remote",Tt.seen=!0;return}if(sn.sum<1.8||ot.t-ot.drove<2.5)return}je="remote",Tt.x=J,Tt.y=ye,Tt.seen=Tt.steer=!0,$t.l=$t.r=0},rn=window.PointerEvent?"pointer":"mouse";addEventListener(rn+"move",it,{passive:!0}),addEventListener(rn+"down",w=>{it(w,!0),oo(),!(Ci.S.on||a.paused||im())&&(w.target.closest&&w.target.closest("button")||Sn.press(!0)||wn("pointer"))});let ht={t:-1,kind:3,land:9,got:!1},Gt=.9,mn=1.55;function wn(w){if(!(a.mode==="title"||a.stage!=="go"||a.paused||Ci.S.on||a.tapBy!==w&&a.time-a.tapped<.3)){if(a.tapped=a.time,a.tapBy=w,At.robot&&!te&&(a.mode!=="collect"||w==="driver")){if(Ey()||w==="driver")return}else if((a.mode!=="collect"||w==="driver")&&(Ju(),a.fun>0||(a.fun=1.6,a.roll=Zt(a.vo)>.6?Math.sign(a.vo):-a.roll,Fp(ke.c.voice)?a.siren=a.siren>0?0:12:Op(ke.c.voice)),w==="driver"))return;if((a.mode==="both"||a.river)&&!W.player&&W.press++,Sn.feed(Ja)){a.grab=.35,a.target=null;return}if(w==="pointer"&&a.mode==="collect"){let G=an();if(G&&!ve(G)){Le(G);return}}ht.t<0&&!(a.sky&&a.mode!=="collect")&&(ht.t=0,ht.got=!1,ht.long=Gt,ht.kind=(ht.kind+1)%4,vc(),vt.count("jump"))}}let ri=()=>a.sky?2.4:1.5,pi=()=>si-(a.sky?175:58),Ri=()=>Ye.some(w=>!w.gone&&U(w)&&w.fly<0&&se(w)<-5&&se(w)>-170),is=()=>a.mode!=="title"&&a.stage==="go"&&!a.paused&&!(a.turn>0)&&a.y<.2&&a.run<pi()&&!Sn.cutting&&!Sn.tied&&(a.f<0||a.run>14),Bs=()=>{a.turn>0||(a.asked=1.6,ms())},ms=()=>{if(is()){let w=a.f>0;a.asked=0,Hs(),a.roam=w&&!Ri()?7:0}};function Hs(){is()&&(a.turn=ri(),a.from0=a.spin,a.swing=a.o*a.f>0?1:-1,Tt.steer=!1,Tt.x=0,a.river?Sl():P1(),vt.count("turn"))}on("bot").onclick=()=>{wn("driver"),on("bot").blur()},on("turn").onclick=()=>{Bs(),on("turn").blur()};let K="",me=()=>{on("about").textContent=a.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",wind:"windy",snow:"snow"}[a.next]}`:K};on("corner").onclick=()=>{if(a.mode!=="title"||$e)return;let w=[null,"fog","rain","storm",...a.place===3?["wind","snow"]:[]];a.next=w[(w.indexOf(a.next||null)+1)%w.length],oo(),ao(),me()};let ne=()=>{let w=a.mode!=="title"&&ot.on;on("tip").className=w?"on":"",a.tip=w?8:0},$e=!1,ce=(w,G)=>{$e||($e=!0,G||(oo(),ao(),w!=="title"&&_t()),on("wipe").className="on",setTimeout(()=>{typeof w=="function"?w():Nt(w),setTimeout(()=>{on("wipe").className="",$e=!1},90)},230))},_t=()=>{try{if(!document.fullscreenElement){let w=document.documentElement.requestFullscreen();w&&w.catch(()=>{})}}catch{}};on("drive").onclick=()=>ce("drive"),on("collect").onclick=()=>ce("collect"),on("both").onclick=()=>ce("both"),on("build").onclick=on("me").onclick=()=>ce(()=>Ci.open(a.mode==="drive"?1:0)),on("home").onclick=()=>ce("title"),on("again").onclick=()=>{Sn.choosing?ce(a.mode):Sn.poke()},on("next").onclick=()=>{if(!Sn.choosing||$e){Sn.poke();return}ao(),Sn.dive(),on("next").blur()},E.forEach((w,G)=>{on("to"+G).onclick=()=>{G===a.place?(oo(),Fs(),a.party=1.2):ce(()=>{At.place=G,At.found=In(At.found,G),sa(),Nt("title")})}}),on("pads").onclick=()=>{oo(),ao(),setTimeout(()=>{location.href=`pads.html?v=${42}`},150)};let lt={on:!1},we=w=>`${w%7*100/6}% ${co(w/7)*100/3}%, center`,Ct=ia.map((w,G)=>{let J=document.createElement("button"),ye=document.createElement("i");return J.className="tile",J.setAttribute("aria-label",w.name),ye.style.backgroundPosition=we(G),J.appendChild(ye),J.onclick=()=>ni(w.id,J),on("garage").insertBefore(J,on("shut")),J}),Jt=()=>{Ct.forEach((w,G)=>w.classList.toggle("on",ia[G].id===At.car)),mi(on("cars").lastElementChild,At.car)},hn=__(e),Wn=new Map,Un=(w,G,J)=>{let ye=w.coat.id,oe=[u,rt.root,Ce,re,w.fleece,Pe.root,...Object.values(pt.all).map(st=>st.seat)].filter(Boolean);if(w.move)w.move(.5,1,{speed:0,steer:0,lean:0,up:0,look:null,dive:0,fun:0});else if(w===Ee)for(let st=0;st<60;st++)mt.step(.05,1,{speed:0,steer:0,up:0,look:null});let pe=hn({things:w===be?I.map(st=>st.g):w===Ee?[mt.root]:[w.root],hide:oe,list:G,turn:J,set:st=>w.coat.set(st)});return w.coat.set(ye),pe};function mi(w,G=At.car,J=Cu(G)){let ye=In(0,ia.findIndex(ft=>ft.id===G)),oe=G+J,pe=ft=>{let St=w.firstChild;St||(St=document.createElement("canvas"),[St.width,St.height]=[ft.width,ft.height],w.appendChild(St));let kt=St.getContext("2d");kt.clearRect(0,0,ft.width,ft.height),kt.drawImage(ft,0,0),w.classList.add("snapped")};if(w.style.backgroundPosition=we(ye),w.dataset.of=oe,w.classList.remove("snapped"),J===Rc||G==="ute"&&J==="teal")return;let st=Ne(G);if(Wn.has(oe))return pe(Wn.get(oe));st.id===G&&Un(st,[J],-.86).then(([ft])=>{Wn.set(oe,ft),w.dataset.of===oe&&pe(ft)},()=>{})}let kn=w=>{lt.on=w,document.body.classList.toggle("garage",w),document.activeElement&&document.activeElement.blur(),w&&(_i(),Jt(),lt.all||(lt.all=ia.reduce((G,J)=>G.then(()=>at(J.id)).catch(()=>{}),Promise.resolve())))};async function ni(w,G){if(!($e||lt.wait)){lt.wait=!0,oo(),ao(),Op(vl(w).voice),G.classList.remove("picked"),G.offsetWidth,G.classList.add("picked"),Ct.forEach(J=>J.classList.toggle("on",J===G));try{await Promise.all([at(w),new Promise(J=>{setTimeout(J,750)})]),At.car=w,sa(),ce(()=>{kn(!1),Nt("title"),lt.fresh=!0,Ci.open(2)},!0)}catch{Ps(),Jt()}lt.wait=!1}}on("cars").onclick=()=>{oo(),G1(),ce(()=>kn(!0),!0)},on("shut").onclick=()=>ce(()=>kn(!1)),Jt();let ei={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},xn=()=>Ci.S.on||a.paused||a.mode==="title"||a.stage==="end",_i=()=>{Up(null,0),vf(0),Ep(!1,0),Pu(0),Lu(0),Nu(0)},ji=w=>{w===!!a.paused||w&&($e||Ci.S.on||a.mode==="title"||a.stage==="end")||(a.paused=w,document.body.classList.toggle("paused",w),w?(_i(),$t.l=$t.r=0):(Tt.seen=!1,Tt.steer=je!=="pad",document.activeElement&&document.activeElement.blur()),ao())};on("onward").onclick=()=>ji(!1),on("home3").onclick=()=>ce("title"),on("halt").onclick=()=>ji(!0),on("me3").onclick=on("me").onclick,addEventListener("keydown",w=>{if(im()){w.preventDefault();return}let G=ei[w.key];if(w.key==="Enter"&&!xn()&&!(document.activeElement&&document.activeElement.closest("button"))&&!w.repeat){w.preventDefault(),Sn.press(!1)||wn("key");return}if(G){if(G[1]>0&&!xn()&&!w.repeat&&!(ot.on&&Zt(ot.y)>.3)&&Bs(),w.preventDefault(),xn()){je="pad",w.repeat||Ms(...G);return}!G[0]||ot.on&&performance.now()-ot.at<1500||($t.t=performance.now(),G[0]<0?$t.l=1:$t.r=1,w.repeat||Sn.pick(G[0]))}});function Ms(w,G){let J=document.activeElement,ye=[...document.querySelectorAll("button")].filter(kt=>kt.offsetWidth&&getComputedStyle(kt).visibility!=="hidden"),oe=kt=>{let Hn=kt.getBoundingClientRect();return[Hn.left+Hn.width/2,Hn.top+Hn.height/2]};if(!ye.includes(J)){(lt.on?Ct.find(Hn=>Hn.classList.contains("on")):Ci.S.on?on("shelf").querySelector(".on")||on("shelf").firstChild:a.paused?on("onward"):a.stage==="end"?on("next"):w>0?on("collect"):on("drive")).focus({focusVisible:!0});return}let[pe,st]=oe(J),ft=null,St=1e9;for(let kt of ye){if(kt===J)continue;let[Hn,bi]=oe(kt),An=(Hn-pe)*w+(bi-st)*G,Ei=Zt((Hn-pe)*G)+Zt((bi-st)*w);if(An<8||Ei>An*2.2)continue;let fn=An*(Ei<(w?J.offsetHeight:J.offsetWidth)*.4?.4:1)+Ei*1.8;fn<St&&(St=fn,ft=kt)}ft&&(ft.focus({focusVisible:!0}),Oa())}let ot={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,lead:null,gone:0,t:0,last:0,kid:0,used:-99,hold:0,told:!1,boss:null,lost:0,drove:-99,two:!1,at:-1e9,pull:0},Do=()=>{let w=document.activeElement&&document.activeElement.closest("button");return w&&w.offsetWidth&&getComputedStyle(w).visibility!=="hidden"?w:null},No=!1,ko=()=>{let w=je==="pad"&&xn();if(w!==No&&(No=w,document.documentElement.classList.toggle("steer",w)),w&&!$e&&!Do()){let G=lt.on?Ct.find(J=>J.classList.contains("on")):Ci.S.on?on("shelf").querySelector(".on")||on("shelf").firstChild:a.paused?on("onward"):a.stage==="end"?on("next"):on("drive");G&&G.focus({focusVisible:!0})}},Xr=new Map,$a=(w,G)=>G==null?void 0:w.find(J=>J.i===G);function P_(w,G){let J=w.n.mid||(w.n.mid={v:[0,0],at:[0,0],t:[0,0]});["x","y"].forEach((ye,oe)=>{let pe=w[ye];Zt(pe)>.3||Zt(pe-J.at[oe])>.03?(J.at[oe]=pe,J.t[oe]=0):(J.t[oe]+=G)>1.6&&(J.v[oe]+=(J.at[oe]-J.v[oe])*Ss(3,G));let st=J.v[oe];Zt(pe)<1&&(w[ye]=Zn((pe-st)/(1-st*Math.sign(pe-st)),-1,1))})}function L_(w,G){let J=ot.t;for(let pe of Xr.keys())$a(w,pe)||Xr.delete(pe);let ye=(pe,st)=>{let ft=Xr.get(st.i);ft.ghost=!0,ft.was=st.i===ot.lead?"lead":st.i===W.pad?"pal":"",ft.was==="lead"?(ot.lead=pe.i,ot.used=J,W.pad===pe.i&&(W.pad=null)):ft.was&&(W.pad=pe.i),ot.lost++};for(let pe of w){let st=0;for(let St of pe.q.axes)st=st*1.37+St;for(let St of pe.q.buttons)st=st*1.37+St.value+(St.pressed?1:0);let ft=Xr.get(pe.i);ft||Xr.set(pe.i,ft={born:J,at:J,sum:st,ghost:!1,was:"",push:pe.push}),pe.n=ft,pe.held=pe.push||pe.back||Zt(pe.x)>.5||Zt(pe.y)>.5,pe.fresh=pe.push&&!ft.push,ft.push=pe.push,st!==ft.sum&&(ft.sum=st,ft.at=J,ft.ghost&&pe.held&&(ft.ghost=!1,ft.was==="lead"?(W.pad===null&&(W.pad=ot.lead),ot.lead=pe.i):ft.was==="pal"&&(W.pad=pe.i)))}let oe=w.filter(pe=>!pe.n.ghost);W.pad===null||$a(oe,W.pad)?ot.kid=J:J-ot.kid>10&&(W.pad=null),G&&!$a(oe,ot.lead)&&!$a(oe,W.pad)&&ot.lead!==null&&ot.gone>1&&(ot.lead=W.pad=null,W.player=!1);for(let pe of oe){if(!pe.held||pe.n.ghost)continue;for(let kt of oe)kt!==pe&&!kt.n.ghost&&kt.held&&kt.n.at<pe.n.born&&ye(pe,kt);if(!G||ot.lead===null||pe.i===ot.lead||pe.i===W.pad)continue;let st=$a(oe,ot.lead),ft=$a(oe,W.pad),St=kt=>kt&&!kt.n.ghost&&kt.n.at<pe.n.born&&kt.n.at>pe.n.born-25;st?W.pad!==null&&!ft?W.pad=pe.i:(St(st)||St(ft))&&(J-pe.n.born<1.2?pe.n.soon=!0:ye(pe,St(st)?st:ft)):(W.pad!==null||!pe.n.born)&&(ot.lead=pe.i,ot.used=J)}for(let pe of oe)pe.n.soon&&(J-pe.n.born>1.2||pe.i===ot.lead||pe.i===W.pad)&&(pe.n.soon=!1);return oe.filter(pe=>!pe.n.ghost)}function Gu(w){if(ot.t+=w,ko(),(ot.wait-=w)>0)return;let G=[],J=a.mode!=="title"&&!Ci.S.on,ye=ot.t-ot.last;ot.last=ot.t;let oe=0,pe=0,st=!1,ft=!1;try{for(let fn of navigator.getGamepads?navigator.getGamepads():[])if(fn&&fn.connected&&fn.axes.length>1&&fn.buttons.length){let ci=Ii=>!!(fn.buttons[Ii]&&fn.buttons[Ii].pressed),Ws=(ci(15)?1:0)-(ci(14)?1:0)||fn.axes[0],ho=(ci(13)?1:0)-(ci(12)?1:0)||fn.axes[1];G.push({q:fn,i:fn.index,x:Ws,y:ho,push:ci(0)||ci(1)||ci(2)||ci(3),back:ci(8)||ci(9)||ci(16)||ci(17)||ci(4)&&ci(5),menu:ci(8)||ci(9)||ci(16)||ci(17)})}G=L_(G,J);for(let fn of G)P_(fn,ye)}catch{G=[]}!!G.length!==ot.on&&(ot.on=!!G.length,document.documentElement.classList.toggle("pad",ot.on),ne(),a.mode==="title"&&W.fresh(ot.on)),G.length>1!==ot.two&&(ot.two=G.length>1,document.documentElement.classList.toggle("duo",ot.two)),ot.lead!==null&&!$a(G,ot.lead)?(a.paused||(ot.gone+=ye),ot.gone>1&&J&&!ot.told&&ot.t-ot.used<25&&(ji(!0),a.paused&&(ot.told=!0,ot.lost++,je="pad")),ot.gone>15&&(ot.lead=W.pad=null,W.player=!1)):(ot.gone=0,ot.told=!1);for(let fn of G){let ci=fn.push||Zt(fn.x)>.5||Zt(fn.y)>.5;ci&&(ot.at=performance.now()),(J?ot.lead===null&&(xn()?fn.push:ci)&&fn.i!==W.pad:fn.fresh)&&(ot.lead=fn.i),ci&&fn.i===ot.lead&&(ot.used=ot.t)}xn()||(ot.boss=null);let St=null,kt=$a(G,ot.lead);for(let fn of G){if(J&&ot.lead!==null&&fn.i!==ot.lead&&!(xn()&&(!kt||fn.i===ot.boss))){if(fn.n.soon){ft=ft||fn.menu;continue}(!St||fn.i===W.pad)&&(St=fn);continue}Zt(fn.x)>Zt(oe)&&(oe=fn.x),Zt(fn.y)>Zt(pe)&&(pe=fn.y),st=st||fn.push,ft=ft||fn.back}ot.rx=ot.ry=0;for(let fn of G)if(fn!==St&&fn.q.mapping==="standard"){let[,,ci=0,Ws=0]=fn.q.axes;Zt(ci)>Zt(ot.rx)&&(ot.rx=ci),Zt(Ws)>Zt(ot.ry)&&(ot.ry=Ws)}if(St&&St.menu&&!xn()?(ot.hold+=ye)>.8&&(ji(!0),a.paused&&(ot.boss=St.i,ot.back=ft=!0,je="pad")):ot.hold=0,D_(St),!G.length){ot.wait=.5,ot.x=ot.y=0;return}ot.y=pe;let Hn=je==="pad";(st||ft||Zt(oe)>.5||Zt(pe)>.5)&&(je="pad"),ot.x=Zt(oe)<.18?0:(oe-.18*Math.sign(oe))/.82,ot.x&&(ot.drove=ot.t);let bi=Zt(pe)>Zt(oe)&&Zt(pe)>.6?Math.sign(pe):0,An=bi?0:oe>.6?1:oe<-.6?-1:0,Ei=(An||bi)&&(An!==ot.side||bi!==ot.tilt);if(Ei?ot.again=.45:(An||bi)&&xn()&&(ot.again-=w)<=0&&(ot.again=.17,Ei=!0),Ei&&(xn()?Hn&&Do()&&Ms(An,bi):An&&a.stage!=="go"&&Sn.pick(An)),ot.side=An,ot.tilt=bi,pe>.5&&pe>Zt(oe)*.85&&!xn()){let fn=ot.pull;ot.pull+=w,fn<.13&&ot.pull>=.13&&Bs()}else pe<.35&&(ot.pull=0);if(st&&!ot.down)if(oo(),xn()){let fn=Do();fn&&No&&fn.click()}else Sn.press(!1)||wn("pad");ot.down=st,ft&&!ot.back&&(lt.on?on("shut").click():Ci.S.on?on("done").click():a.stage==="end"?ce("title"):ji(!a.paused)),ot.back=ft,ko()}let my=5,gy=4,tm=!1,nm=0;function D_(w){if(!w){W.x=W.y=0,W.wing=W.spring=!1,nm=0;return}let[G,J]=[0,1].map(st=>{let ft=st?w.y:w.x,St=w.q.axes[st+2]||0,kt=Zt(St)>Zt(ft)?St:ft;return Zt(kt)<.18?0:Zn(kt*1.15,-1,1)}),ye=0,oe=0;if(w.q.buttons.forEach((st,ft)=>{ft>11&&ft<16||st&&(st.pressed||st.value>.4)&&(ye|=1<<ft,!(nm&1<<ft)&&(ft!==my&&ft!==gy||W.h<.05&&!W.hops||W.swim>.5)&&(oe=1))}),nm=ye,a.paused||$e){W.x=W.y=0,W.wing=W.spring=!1;return}if(W.wing=!!(ye&1<<my),W.spring=!!(ye&1<<gy),W.x=G,W.y=J,!oe&&!W.wing&&!W.spring&&Zt(G)<.5&&Zt(J)<.5)return;oo(),W.pad=w.i;let pe=W.on;!pe&&a.stage!=="go"||(W.player=!0,pe?W.press=Ui(2,W.press+oe):(tm=!0,Ie(a.run+45),W.join()))}let im=()=>ot.two&&a.mode!=="title"&&!Ci.S.on&&performance.now()-ot.at<1500;on("swap").onclick=()=>{let w=[...navigator.getGamepads()].filter(J=>J&&J.connected&&J.index!==ot.lead&&!(Xr.get(J.index)||{}).ghost),G=w.find(J=>J.index===W.pad)||w[0];G&&(W.pad=ot.lead,ot.lead=G.index,W.on&&(W.player=!0)),ji(!1)},addEventListener("keyup",w=>{w.key==="ArrowLeft"&&($t.l=0),w.key==="ArrowRight"&&($t.r=0)}),addEventListener("contextmenu",w=>w.preventDefault());let Hf=[720,810,900,990,1080],N_=[24,25,30,48,50,60,72,75,90,100,120,144,165],yy=+new URLSearchParams(location.search).get("q")||0,Vf=!1,da={size:Hf.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],away:0,rest(){this.n=this.t0=this.work=0,this.gaps.length=0,this.skip=2},fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,Fc())},to(w){this.size=w,this.slow=this.sum=this.good=0,this.skip=1,Fc()},tick(w,G=0){if(!this.t0){this.t0=this.last=w;return}if(w-this.last>400){!document.hidden&&a.mode!=="title"&&a.run>2&&this.away++,this.rest(),this.t0=this.last=w;return}this.gaps.push(w-this.last),this.last=w,this.work+=G,this.n++;let J=w-this.t0;if(J<1e3)return;xy(),this.fps=this.n*1e3/J;let ye=this.work/this.n,oe=this.gaps.sort((ft,St)=>ft-St),pe=1e3/oe[co(oe.length*.25)],st=N_.find(ft=>Zt(ft-pe)<ft*.03);this.hz=st||Math.round(pe),this.n=0,this.t0=w,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!yy&&!Vf&&this.judge(this.fps)),on("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${n.height}p \xB7 screen ${this.hz} \xB7 work ${ye.toFixed(1)} \xB7 v${42}${this.sound?` \xB7 sound restarted ${this.sound}`:""}${ot.lost?` \xB7 controller lost ${ot.lost}`:""}${this.away?` \xB7 interrupted ${this.away}`:""}`},judge(w){this.hold--;let G=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let J=this.trial;if(J.sum+=w,++J.n<2)return;this.trial=null,J.sum/2>J.before+2.5?(this.need=Ui(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=Ui(600,this.wait*4),this.to(J.from))}else w<G*.9?(this.good=0,this.sum+=w,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(In(0,this.size-(this.size===Hf.length-1?2:1))))):(this.slow=this.sum=0,w>G*.95&&++this.good>=this.need&&this.size<Hf.length-1&&this.to(this.size+1))}};function Fc(){let w=innerWidth/innerHeight,G=Math.round(innerHeight*(devicePixelRatio||1)),J=yy||Ui(Vf?1440:Hf[da.size],G);e.setSize(Math.round(J*w),J,!1),i.aspect=w,i.fov=w<1.4?62:46,i.updateProjectionMatrix()}addEventListener("resize",Fc),Fc();let uo=null;function xy(){let w=a.mode!=="title"&&!document.hidden;try{w&&!uo&&navigator.wakeLock?(uo="asked",navigator.wakeLock.request("screen").then(G=>{uo=G,G.addEventListener("release",()=>{uo=null}),a.mode==="title"&&G.release()},()=>{uo="no"})):!w&&uo&&uo.release&&uo.release()}catch{uo="no"}}document.addEventListener("visibilitychange",()=>{b1(document.hidden),document.hidden?(da.away++,uo==="no"&&(uo=null)):xy(),da.rest()});let Ci=M_({kit:_,near:{get:(w,G,J)=>(Q||_).get(w,G,J)},blob:Re,ute:b,toys:pt,worn:Ut,recolour:Ze,portrait:mi,ride:()=>ke,photos:w=>Un(ke,w),onCoins:()=>yn(0),shadow:()=>{let w=Object.keys(hl).indexOf("ride");return ke===be?{map:y,half:ul.ute,cell:[0,1,.25,-.25]}:ke===Ee?{map:p,half:hl.ride,cell:[w%4/4,1-co(w/4)/2,.25,-.5]}:{map:ke.shadow,half:ke.c.shade,cell:[0,0,1,1]}},pose:(w,G,J)=>{let ye={speed:0,steer:0,lean:0,up:0,brace:!1,shock:!1,party:J,look:null,dive:0,low:!1,fun:0};if(ke!==be){if(ke===Ee){mt.root.rotation.z=mt.root.position.y=0,mt.step(w,G,ye);return}ke.root.rotation.z=0;for(let oe of ke.halves)oe.shell.rotation.set(0,0,0),oe.shell.position.y=(ke.c.float||0)*(1+.35*Xt(G*2.3));ke.move(w,G,ye)}},onDone:()=>ce(()=>{let w=Ci.S.hatWas,G=At.looks[0];Ci.close(),Vf=!1,Ir&&(Ir.dispose(),Ir=null),da.fresh(),Fc(),B();let J=G.hat+G.dye;((a.mode==="title"||!a.lost)&&(a.hat==="mine"||!a.hat)||J!==w)&&(a.hat=m.mine?"mine":null,a.lost=!1,Sn.skipShop()),Pn(a.count,!0),ke!==Ne(At.car)&&Me(Ne(At.car)),a.paused&&(zc(1e-4),_i()),Tt.seen=!1,$t.l=$t.r=0,cm=performance.now(),Jt(),lt.fresh&&(lt.fresh=!1,a.party=1.6,a.fun=1.6)})}),Ir=null,sm=new wt(new Yi(2,2),new fs({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));sm.frustumCulled=!1,Ci.paint=()=>{let w=n.width,G=n.height;Ir?(Ir.width!==w||Ir.height!==G)&&Ir.setSize(w,G):(Ir=new qs(w,G,{samples:4,minFilter:Fi,magFilter:Fi}),e.properties.get(Ir).__useRenderToTexture=!1),e.setRenderTarget(Ir),e.render(Ci.scene,Ci.camera),e.setRenderTarget(null),sm.material.uniforms.map.value=Ir.texture,e.render(sm,Ci.camera)};let vy=Ci.open;Ci.open=w=>{Ci.S.hatWas=At.looks[0].hat+At.looks[0].dye,_i(),A.clear(),xt.uHeave.value.set(0,0,0,0),xt.uHills.value.set(0,0),xt.uAloft.value=xt.uUnder.value=xt.uHigh.value=0,xt.uBend.value=lp,xt.uDusk.value.set(...C_),xt.uSunDir.value.copy(jl),Yt(),ke!==Ne(At.car)&&Me(Ne(At.car)),ae.visible=le.visible=Ge.shade.visible=!1,vy(w),Vf=!0,da.fresh(),Fc()};let Xu=w2(t,E,{X:w=>_n(a.s+w-a.run),Z:w=>-(a.s+w-a.run)}),Sn=G2({scene:t,M:f,geo:m,bigShadow:p,greenShadow:x,wildShadow:v,farmShadow:T,blob:Re,G:a,ptr:Tt,camera:i,act:vt}),_y=new $n,k_=new oi,Wf=new oi,rm=new Ts,Uo=Cr(),by=Cr(),Ja=Cr(),Vs=Cr(),U_=Cr(0,-1,0),lr=Cr(),wy=Cr(),Sy=Cr(),Ln=Cr(),Za=(w,G,J,ye,oe,pe,st,ft,St=0,kt=0,Hn=0)=>{w.setMatrixAt(G,_y.compose(Uo.set(J,ye,oe),k_.setFromEuler(rm.set(St,kt,Hn)),by.set(pe,st,ft)))},Qi=w=>(w=Zn(w,0,1),w*w*(3-2*w)),F_=w=>{let G=Zn((w-.6)/.2,0,1),J=Xt(G*Di);return{along:Qi(w/.46),y:w<.3?5.7*Xt(w/.3*Di/2):w<.6?Gn(5.7,2.3,((w-.3)/.3)**2):w<.8?2.3+.1*Xt(G*38)*J:Gn(2.3,-5.2,((w-.8)/.2)**2),pitch:w<.14?.5*Qi(w/.14):Gn(.5,-Di/2,Qi((w-.14)/.38)),roll:.13*Xt(G*32)*J}},O_=(w,G)=>{let J=a.sky.k,ye=Zn((w-.6)/.18,0,1),oe=Xt(ye*Di),pe=37,st=20.5;return{along:Qi(w/.5),y:w<.34?Gn(G,pe,Xt(w/.34*Di/2)):w<.6?Gn(pe,st,((w-.34)/.26)**2):w<.78?st+.35*Xt(ye*30)*oe:Gn(st,-9.4*J,((w-.78)/.22)**2),pitch:w<.16?.32*Qi(w/.16):Gn(.32,-Di/2,Qi((w-.16)/.4)),roll:.06*Xt(ye*26)*oe}},Yu=w=>{let G=(J,ye,oe)=>w>J-ye&&w<J+oe;return w>si-62||G(k(),24,4)||a.place===3&&(G(Is,28,14)||gl.some(J=>J.lane===yt.lane&&G(J.at,38,10)))||a.lost&&Ec(a).some(J=>G(J.at,34,6))},$u=()=>!!At.robot&&!te&&!N.up&&N.wind>=1&&a.mode!=="title"&&a.stage==="go"&&!(a.turn>0)&&!Sn.cutting&&!Sn.tied&&!a.fly&&a.y<.3&&a.run>6&&[0,15,30,45].every(w=>!Yu(a.run+w*a.f));function qf(w=1.25){Ue(!0),Object.assign(N,{to:1,k:0,rate:w,wind:0,left:a.mode==="collect"?8:14,clicks:0}),a.stage==="go"&&(a.vy=2.8,a.y=In(a.y,.01)),Dp(!0),vt.count("robot"),re.visible&&(vt.wool(!1),vt.puffs(b.position,12)),b.getWorldPosition(Ln),vt.burst(Ln.setY(Ln.y+1.4).clone(),22,6)}let Gf=(w=.95)=>{N.to&&(N.to=0,N.rate=w,Dp(!1))},z_=()=>a.place===2?r1.some(w=>{let G=Zt(w-a.s)%dn;return Ui(G,dn-G)<17}):a.place===3&&yt.lane===1&&Zt(rs.at-a.run)<24,om=w=>{a.y>.02||(a.vy=z_()?Ui(w,4.6):w,a.y=.01,Fs(),vt.count("bound"))};function B_(){Pe.land(1),N.quake=1,z1(),vt.puffs(Ln.set(_n(a.s)+a.o,0,-a.s-.5),12);for(let w of Ye)!w.gone&&w.fly<0&&w.pay<0&&w.drop>=1&&U(w)&&!ve(w)&&se(w)>-7&&se(w)<13&&Le(w,!0)}let gi={t:0,k:0,cool:0,auto:0,due:0},My=()=>pt.lit&&!N.up&&a.mode!=="title"&&a.stage==="go"&&!a.paused&&!(a.turn>0)&&!a.wet&&!(a.slowT>0)&&!(a.bump>0)&&!Sn.cutting&&!Sn.tied&&!(a.fly&&a.fly.on)&&a.run<si-(a.sky?200:80)&&!(a.lost&&Ec(a).some(w=>w.at-a.run>-4&&w.at-a.run<45));function Ju(w){return gi.t>0||gi.cool>0||!My()?!1:(gi.t=w?5:3,gi.cool=gi.t+2.5,gi.auto=gi.t+11,gi.due=0,vf(gi.t),w&&(vt.party(2),Ba()),a.vy=In(a.vy,2.2),a.y=In(a.y,.01),vt.count("boost"),!0)}function H_(w){gi.cool=In(0,gi.cool-w),gi.auto=In(0,gi.auto-w),gi.t>0&&(gi.t-=w)>0&&!My()&&(gi.t=0,vf(0)),gi.due>0&&(gi.due-=w)<3?Ju(!0):!gi.t&&!gi.due&&!gi.auto&&!a.gift&&pt.lit&&[0,15,30,45].every(G=>!Yu(a.run+G*a.f)&&!Sn.busy(a.run+G*a.f,yt.lane))&&Ju(!1),gi.k+=((gi.t>0?1:0)-gi.k)*Ss(gi.t>0?5:2.2,w),gi.k<.002&&(gi.k=0),pt.boost=gi.k}function Ey(){return N.up?(N.to&&N.k>.85&&!(a.turn>0)&&om(9.4),!0):$u()?(qf(),At.robot<2&&(At.robot=2,sa()),!0):Ju()?!0:(N.wiggle=.5,!1)}function V_(w){if(N.show>=0)G_(w);else if(N.up){let G=Tc(a).find(J=>(J.at-a.run)*a.f>-12&&(J.at-a.run)*a.f<44);if(N.to&&N.k>=1&&(N.left-=w,N.left<=0&&a.y<=0&&!G&&!(a.turn>0)&&Gf()),N.to&&(Yu(a.run)||a.stage!=="go")&&Gf(.8),N.to&&N.k>.9&&a.y<=0&&!(a.turn>0)){let J=G?(G.at-a.run)*a.f:99;if(J<12.5&&J>-9.5){let ye=(J+12.5)/15.5;J<9&&(Sl(),vt.puffs(Ln.set(_n(a.s)+a.o,0,-a.s),6)),om(In(5,8.5*ye)),N.dash=ye,a.speed=In(a.speed,15.5),vt.count("river")}else a.place===1&&Ca.some(ye=>(ye.at-a.run)*a.f<6.5&&(ye.at-a.run)*a.f>2)&&om(9.4)}}else if(At.robot&&a.mode!=="title"&&!te&&a.stage==="go"){if(N.wind<1&&a.speed>1){let G=co(N.wind*12);N.wind=Ui(1,N.wind+w/(a.mode==="collect"?20:9)),co(N.wind*12)>G&&(N.turnTo=(N.turnTo||0)-Di/3),N.wind>=1&&(Iu(7),ge.getWorldPosition(Ln),vt.burst(Ln.clone(),8,3))}if(a.mode==="collect"&&(N.think=(N.think||0)-w)<=0){N.think=.4;let G=Tc(a)[1],J=G?G.at-a.run:0;a.f>0&&$u()&&(J>44&&J<58||!(J>-10&&J<260)&&[0,12,24,36,48,60,72].every(ye=>!Yu(a.run+ye)&&!Sn.busy(a.run+ye,yt.lane)))&&qf()}}N.up&&(N.k=Zn(N.k+(N.to?w:-w)/N.rate,0,1),!N.to&&N.k<=0&&Ue(!1)),N.fiveT=In(0,N.fiveT-w),N.wiggle=In(0,N.wiggle-w),ge.visible=!!At.robot&&!De.visible&&!N.up,N.spin+=((N.turnTo||0)-N.spin)*Ss(14,w),N.up&&N.to&&N.show<0&&(N.turnTo=(N.turnTo||0)+w*2.4),ge.rotation.z=N.spin+.4*N.wiggle*Xt(a.time*40)}function W_(w,G,J,ye){if(!N.up)return;let oe=Sn.friend,pe=0;oe&&(pe=Zn(Pl(-(oe.x-b.position.x),-(oe.z-b.position.z)),-1,1)),Pe.step(w,G,{k:N.k,speed:ye>=0?0:a.speed,steer:a.steer,lean:a.lean,up:J,party:a.party>0&&(a.stage!=="go"||a.speed<1),five:N.fiveT>0?N.five:0,face:N.face,look:pe,spin:N.spin,roll:a.wheel,still:a.speed<.6})&&(N.foot=!N.foot,B1(N.foot))}let Ll=2.5,am=4.3,lm=6.3,q_=9.2;function G_(w){let G=N.show;N.show+=w;let J=N.show,ye=St=>G<St&&J>=St,oe=si-a.run,pe=_n(a.s+oe),st=-(a.s+oe),ft=er(pe,st);if(te){De.visible=J>.4&&J<3.4;let St=Qi((J-.4)/.9),kt=Qi((J-1.7)/1);vt.mateHead(Ln);let Hn=a.sky?3:1;De.position.set(Gn(pe,Ln.x,kt),Gn(ft+Gn(1.6,5.8,St)*Hn,Ln.y+2.4*Hn,kt),Gn(st,Ln.z,kt)),De.rotation.set(0,J*5,0),De.scale.setScalar(1.5*St*Hn),ye(.45)&&wf(),ye(3.4)&&(vt.burst(De.position.clone(),40,8),ra(),vt.party(3),N.show=-1);return}if(De.visible=J>.4&&J<Ll,De.visible){let St=Qi((J-.4)/.8),kt=Qi((J-1.3)/(Ll-1.3)),Hn=kt*kt;ge.getWorldPosition(Ln),De.position.set(Gn(pe,Ln.x,kt)+2.6*Xt(kt*Di),Gn(ft+Gn(1.6,5.4,St),Ln.y,Hn)+1.8*Xt(kt*Di),Gn(st,Ln.z+1.4*Xt(kt*Di),kt)),De.rotation.set(0,(1-kt)*J*6,0),De.scale.setScalar(Gn(2.1*St+.01,qp,Hn))}ye(.45)&&wf(),ye(Ll)&&(Ps(),ao(),N.turnTo=N.spin=0,a.vy=1.6,a.y=In(a.y,.01),ge.getWorldPosition(Ln),vt.burst(Ln.clone(),14,4));for(let St=0;St<6;St++)ye(Ll+.25+St*.27)&&(F1(St),N.turnTo-=Di*.72,N.quake=.3+St*.08);if(J>Ll&&J<am&&!N.up?Zu=.05*((J-Ll)/(am-Ll)):Zu=0,ye(am)&&(qf(1.9),N.turnTo=0),ye(lm-.4)){let St=i.position.x-b.position.x,kt=i.position.z-b.position.z;N.face=Pl(-St,-kt)+a.yaw}ye(lm)&&(O1(),N.quake=.5),ye(lm+.55)&&(vt.party(1e3),ra(),b.getWorldPosition(Ln),vt.burst(Ln.setY(Ln.y+5).clone(),40,8))}let Zu=0,Ns={up:0,wait:0,dug:-99,fun:0,at:new de};function X_(w,G,J){let ye=0,oe=0;if(J)if(Tt.seen&&Tt.steer!==!1)ye=Zn((Zt(Tt.y)<.1?0:Tt.y-.1*Math.sign(Tt.y))/.42,-1,1);else{let st=Zn((-ot.y-.25)/.6,0,1),ft=Zt(ot.ry||0)>.15?-ot.ry:0;ye=Zt(ft)>st?Zn(ft*1.1,-1,1):st,oe=Zt(ot.rx||0)>.15?ot.rx:0,!ye&&!oe&&a.run>4&&a.run<30&&(ye=.9*Xt((a.run-4)/26*2*Di))}else a.mode==="collect"&&(ye=.35*Xt(G*.7));let pe=Sn.headroom();return ye=Ui(ye,pe||(ke.c.id==="crane"?-.5:0)),Ns.wait-=w,J&&Zt(ye-Ns.up)>.45&&Ns.wait<0&&(E1(ye>Ns.up),Ns.up=ye,Ns.wait=.45),{lift:ye,swing:oe}}function Y_(w){ke.bucket.updateWorldMatrix(!0,!1),Ns.at.set(0,-.36,0).applyMatrix4(ke.bucket.matrixWorld),w&&(a.scoop=Ns.at);let G=Ns.fun>1.08&&a.fun<=1.08;Ns.fun=a.fun,!(!G||a.stage!=="go"||a.wet)&&(ke.c.id==="crane"?q1():M1(),vt.puffs(Ln.set(Ns.at.x,0,Ns.at.z),6),vt.count("scoop"),Ns.dug>a.run&&(Ns.dug=-99),a.run-Ns.dug>45&&(a.tally.dig||0)<6&&(Ns.dug=a.run,vt.count("dig"),vt.treat(Ln.set(Ns.at.x,.3,Ns.at.z),1+(a.tally.dig%3===0)),za()))}let Ty=(w,G,J,ye)=>{let oe=a.scoop;return!!oe&&kc(G-oe.x,(J-oe.y)*.9,ye-oe.z)<(ve(w)?1.8:1.3)},$_=w=>In(...[[k(),3],...a.place===3?[[Is,10]]:[]].map(([G,J])=>1-Qi((Zt(w-G)-J)/5))),Oc=(w,G,J,ye,oe,pe,st,ft)=>{let{wake:St}=Xu,kt=!pe&&!(st&&st.on)&&a.y<.5,Hn=kt?Qi((a.speed-.6)/7)*(a.whirl>0?.35:1):0;Oc.k=(Oc.k||0)+(Hn-(Oc.k||0))*Ss(kt?5:14,w),St.visible=Oc.k>.03,St.position.set(J,Oi-.02,ye);let bi=Oc.k;if(St.scale.y=bi*(1+.1*Xt(G*9)),St.tail.lay(J,a.run-a.s-ye,a.spin-a.yaw-a.drift,.7+.3*bi,(.25+.75*bi)*(1+.03*Xt(G*7))),!kt||a.speed<2||(a.sprayT=(a.sprayT||0)-w)>0)return;a.sprayT=.22/a.speed,a.side=!a.side;let An=a.side?1:-1,Ei=ps(oe),fn=Xt(oe),ci=Ni()<.4,Ws=An*(ci?.35:1.15),ho=ci?3.1:-.9+Ni()*1.4;vt.drops(Ln.set(J+Ws*Ei+ho*fn,Oi+.12,ye-Ws*fn+ho*Ei),1,1.5+.5*Zt(a.vo)*.3+(ci?.5:0),!ft)};function zc(w){a.time+=w,xt.uTime.value=a.time,Gu(w),V_(w);let G=a.mode!=="title",J=a.mode==="drive"||a.mode==="both",ye=Sn.leap(),{sky:oe}=a,pe=oe?oe.k:1,st=zn(),ft=ri();a.zoom=Ui(1,a.zoom+w/3),a.left+=((oe&&a.stage!=="go"?0:1)-a.left)*Ss(4,w),oe&&(a.alt=vn(a.run,In(0,-yt.m))+.3*Xt(a.time*.9));let St=G&&ke.c.fast||1,kt=(a.mode==="drive"?13:a.mode==="both"?10:a.mode==="collect"?8.5:8)*St;a.slowT=In(0,a.slowT-w),a.shock=In(0,a.shock-w),H_(w),kt*=1+(a.mode==="collect"?.3:.5)*gi.k*(St>1?.5:1),a.siren=In(0,a.siren-w),a.wet&&!N.up&&(kt=Ui(kt,8.5)),a.slowT>0&&(kt=Ui(kt,a.slowV));let Hn=kt;G&&(kt=Sn.speed(kt)),N.dash>0&&(N.dash-=w,kt=In(kt,15.5));let bi=a.turn>0;bi&&(kt=Ui(kt,4.2)),a.speed+=(kt-a.speed)*Ss(a.slowT>0||kt<Hn?7:gi.t>0?3:1.7,w),kt===0&&a.speed<.05&&(a.speed=0),a.bump>0&&(a.speed=0,a.bump=a.bump<.6?0:a.bump*Uc(-4.6*w),a.bump||(a.nose=0)),ye>=0&&(a.speed=0);let An=ye>=0?oe?O_(ye,a.alt):F_(ye):null;An?a.from||(a.from={o:a.o,run:a.run}):a.from=null,An&&(a.vo=0,a.o=Gn(a.from.o,0,An.along));let Ei=1.2*Xt(a.time*.5),fn=null;J&&(($t.l||$t.r)&&ot.on&&performance.now()-($t.t||0)>1300&&($t.l=$t.r=0),($t.l||$t.r)&&a.stage==="go"&&(Tt.x=Zn(Tt.x+($t.r-$t.l)*w*1.4,-.75,.75),Tt.seen=Tt.steer=!0),ot.x?(fn=a.f*Math.sign(ot.x)*Math.pow(Zt(ot.x),1.4),Ei=a.o+fn*3,Tt.steer=!1):Tt.seen&&Tt.steer!==!1?Ei=a.f*Tt.x*i.aspect*.4245*(oe?oe.back/st:10.5)/(1-Bn):(Ei=ot.on?a.o:0,ot.on&&(fn=0)),Ei=Zn(Ei,-Sn.edge(-1),Sn.edge(1)));let ci=Ei;G&&(Ei=Sn.drift(Ei));let Ws=J&&a.stage==="go"&&Ei===ci,ho=G&&Ws&&ke.c.loose||0,Ii=Math.sign(a.vo),Ku=G&&Ws&&!oe?In(A.slip,ho):0,Ly=Ii&&a.o*Ii>Sn.edge(Ii)-.6?1:(1-.62*Ku-.08*ho)*(a.bang>.4?.35:1),ju;if(Ws&&fn!==null){let ie=Zn(fn*(St>1?9:6.5),(-Sn.edge(-1)-a.o)*3,(Sn.edge(1)-a.o)*3);ju=(ie-a.vo)*(Zt(ie)<Zt(a.vo)?8:5)*Ly,a.skid=ie-a.vo}else{let ie=Ws?4.4:J&&a.stage==="go"?6.5:2.4,jt=(Ei-a.o)*ie/2;ju=((Ws?Zn(jt,-7.5,7.5):jt)-a.vo)*2*ie*Ly,a.skid=Zn(jt,-7.5,7.5)-a.vo}let Xf=a.f;bi&&(a.turn=In(0,a.turn-w),a.spin=a.from0+a.swing*Di*Qi(1-a.turn/ft),Xf=ps(a.spin),a.f=Xf<0?-1:1,ju=0,a.skid=0,a.vo=-Xt(a.spin)*a.speed/st,Ei=a.o,!a.turn&&Zt(a.spin)>4&&(a.look-=a.spin,a.spin=0)),a.asked>0&&(a.asked-=w,ms()),a.look+=(a.spin-a.look)*Ss(bi?3.2:4.5,w),a.back=G&&ps(a.look)<0,a.f<0&&!bi&&(a.run<14||!Ye.some(ie=>!ie.gone&&U(ie)&&se(ie)>-3&&se(ie)<170)&&!((a.roam-=w)>0))?(a.done1=(a.done1||0)+w)>.35&&(a.done1=0,Hs()):a.done1=0,ho?(a.slew+=(62*(Zn(a.skid*a.f*.125,-.75,.75)-a.drift)-6.5*a.slew)*w,a.drift+=a.slew*w,a.squeal-=w,Zt(a.drift)>.34&&a.speed>5&&a.y<.05&&a.squeal<0&&(a.squeal=.09,Ln.set(_n(a.s)+a.o+1.6*Xt(a.drift),.1,-a.s+1.7*a.f),vt.puffs(Ln,1),a.time>(a.squeak||0)&&!a.river&&(a.squeak=a.time+1.7,L1()))):(a.slew=0,a.drift+=(Zn(a.skid*a.f*.055,-.26,.26)*Ku-a.drift)*Ss(6,w)),a.bang=In(0,a.bang-w),a.vo=Zn(a.vo+ju*w,-11,11),a.stage==="go"||ye>=0?a.o+=a.vo*w:a.vo=0;{let ie=(a.speed*Xf-a.bump*a.f)*w;a.s+=ie,a.run+=ie}let Dy=a.s>dn?1:a.s<0?-1:0;if(Dy){let ie=Dy*dn;a.s-=ie,G||(a.run-=ie);for(let jt of Ye)jt.from&&(jt.from.z+=ie),jt.to&&(jt.to.z+=ie);for(let jt of[tn,Kt,bn])for(let Kn of jt)Kn.z+=ie;Sn.shift(ie)}zt(w),(a.y>0||a.vy>0)&&(a.vy-=17*w,a.y+=a.vy*w,a.y<=0&&(a.y=0,N.up&&a.vy<-5?(a.vy=0,B_()):a.vy<-2.4&&!oe?(a.vy*=-.38,a.y=.01,a.river?(Sl(),vt.drops(Ln.set(_n(a.s)+a.o,Oi+.1,-a.s+1),14,3.4)):Ps(),!a.river&&Zt(a.o)<fi&&!a.wet&&vt.puffs(Ln.set(_n(a.s)+a.o,0,-a.s+1),5)):a.vy=0));let Ny=Us(a.s),fo=_n(a.s)+a.o*st,Yr=-a.s,Z_=Pl(Ny*In(a.speed,1)+(bi?0:a.f*a.vo*(oe?.8:1)),In(a.speed,1));a.yaw+=(Z_-a.yaw)*Ss(oe?5:16,w),a.steer+=((bi?-.55*a.swing:Zn(a.f*(Ei-a.o)*.16+(Us(a.s+6*a.f)-Ny)*1.2,-.55,.55))-a.steer)*Ss(18,w),a.lean+=((bi?.08*a.swing*Xt(Di*a.turn/ft):oe?Zn(-a.vo*a.f*.02,-.12,.12):Zn(-ju*a.f*.0016,-.09,.09))-a.lean)*Ss(oe?4:9,w);let $r=!!a.river,ky=!oe&&!$r&&Zt(a.o)<fi-.6,um=oe||$r?.002:ky?.012:.03,ai=a.time;Sn.lead(w,ai);let os=An?null:a.fly,Qu=An?An.y+a.high*An.along:oe?a.alt+pe*a.y:a.y+(os?os.y+(os.z?er(fo,Yr)-er(fo,Yr+os.z):0):0),eh=An?Yr-An.along*(si-(oe?6.8:1.5)-a.from.run):Yr+(os?os.z:0),th=An?Gn(fo,_n(a.s+si-a.run),An.along):fo;b.visible=ye<1,a.whirl=In(0,a.whirl-w);let Ka=(a.spin-a.yaw-a.drift+4*Di*(a.whirl>0?Qi(1-a.whirl/1.5):0)+(a.bang>0?a.bangWay*2*Di*(1-(a.bang/1.25)**2.2):0))*(An?1-An.along:1);a.facing=Ka,$r?(C.y=(Oi-a.river.sit)*(An?1-An.along:os&&os.on?0:1),C.roll=C.pitch=0):V(th,eh,Ka,oe?0:An?1-An.along:os&&os.on?0:1,w),b.position.set(th,Qu+C.y,eh),An?b.rotation.set(An.pitch,Ka,An.roll,"YXZ"):(a.tilt+=((a.y>.02?a.nose:0)-a.tilt)*Ss(11,w),b.rotation.set(Zn(a.vy*.02,-.12,.12)+(oe&&!bi?.9*a.f*Pl(vn(a.run+9,In(0,-yt.m))-vn(a.run-9,In(0,-yt.m)),18):0)+a.tilt+(a.tall||ke.c.walks?0:C.pitch),Ka,a.tall||ke.c.walks?0:C.roll,"YXZ")),$(os);{let ie=oe?1/Yn[1]:.6,jt=(ke.c.shade||1)*pe,Kn=Qu*ie-($r?a.river.sit/Yn[1]:0);ee.position.set(th-Yn[0]*Kn,$r?Oi+.02:.055,eh-Yn[2]*Kn),Ge.shade.scale.set(jt,1,jt)}ee.rotation.y=ae.rotation.y=Ge.shade.rotation.y=Ka-(ps(a.spin)<0?Di:0),ae.position.copy(ee.position),Ge.shade.position.copy(ee.position),Ge.shade.visible=ye<.36&&!!ke.shadow&&!(os&&os.on),le.position.copy(ee.position),le.rotation.y=ae.rotation.y+N.face,le.visible=ye<.36&&N.k>.4,le.scale.setScalar(Zn(N.k*1.4-.4,.1,1)),ee.visible=ye<.36&&!te&&N.k<=.4&&!(os&&os.on),ae.visible=ye<.36&&ke===Ee&&!(os&&os.on),re.t<1.5&&ke.fleece&&(re.t+=w,ke.fleece.scale.setScalar(In(.4,1-Uc(-re.t*5)*ps(re.t*16)*.5)));let hm=Ui(1,a.speed/6),K_=um*(Xt(ai*21)+Xt(ai*33.7))*hm+.006*Xt(ai*40)+.012,{c:Dl}=ke,j_=Dl.walks||Dl.float!==void 0;for(let ie of ke.halves)j_?(ie.shell.rotation.set(0,0,Dl.bank?0:-a.lean*1.2),ie.shell.position.y=(Dl.float||0)*(1+.35*Xt(ai*2.3))*(An?1-An.along:1)):(ie.shell.rotation.set(um*.35*Xt(ai*17)*hm,0,-a.lean*(Dl.bank?0:1)+um*.4*Xt(ai*13.3)*hm),ie.shell.position.y=K_+.9*Zt(ie.shell.rotation.z)+1.7*Zt(ie.shell.rotation.x));if(Dl.bank&&(ke.root.rotation.z=a.lean*Dl.bank*(An?1-An.along:1)),Zu)for(let ie of I)ie.shell.rotation.z+=Zu*Xt(ai*47);if(ke.halves.length>1){let[ie,jt]=ke.halves;ie.g.position.z=-a.gap,jt.g.position.z=a.gap*.85,ie.g.rotation.x=Zn(a.gap,-.2,1.3)*.14,jt.g.rotation.x=-Zn(a.gap,-.2,1.3)*.12,ke.part&&ke.part(a.gap>.01)}if(b.scale.z=a.gap<0?1+a.gap:pe,a.wheel-=a.speed*w/.52,ke.wheels.forEach((ie,jt)=>{ie.w.rotation.x=a.wheel*.52/(ie.r||.52),ie.hub.rotation.y=(te?ie.steers:jt<2)?-a.steer:0}),a.fun=In(0,(a.fun||0)-w),te){let ie=Sn.friend,jt=null;if(ie){let Bi=Pl(-(ie.x-th),-(ie.z-eh));jt=Zn(Pl(Xt(Bi-Ka),ps(Bi-Ka)),-1.25,1.25)}let Kn={speed:a.speed,steer:a.steer,lean:a.lean,up:oe?0:Qu-(os?os.y:0),sky:!!oe,spin:a.roll,brace:!!(os&&os.on),shock:a.shock>0,party:a.party>0,look:jt,dive:An?An.along:0,low:!G,fun:a.fun,slide:Zt(a.drift)+(a.bang>0?1:0),siren:G&&a.siren>0,...ke.bucket?X_(w,ai,J&&a.stage==="go"&&!An):null};ke===Ee&&(mt.root.rotation.z=-a.lean*1.2,mt.root.position.y=An?-.9*An.along:0),(ke===Ee?mt.step(w,ai,Kn):ke.move(w,ai,Kn))&&G&&(ke===Ee?T1:W1)(a.foot=!a.foot),a.scoop=null,ke.bucket&&G&&!An&&Y_(J&&a.stage==="go")}N.up||pt.step(w,ai,a.speed,a.steer,Zn(-a.face,-1.2,1.2)),W_(w,ai,An?0:Qu,ye),Oe(w,ai),a.tip>0&&(a.tip-=w)<=0&&(on("tip").className="");let Bc=a.grab>0&&a.target?a.target:null,Uy=1e9;if(!Bc&&G)for(let ie of Ye){let jt=se(ie);!ie.gone&&!ie.low&&U(ie)&&ie.fly<0&&ie.pay<0&&ie.drop>=1&&jt>(oe?8:-2)&&jt<(oe?62:26)&&jt<Uy&&(Uy=jt,Bc=ie)}a.grab=In(0,a.grab-w),a.party=In(0,a.party-w),b.updateMatrixWorld();let Hc=.35*Xt(ai*.6),Yf=0,nh=0,Q_=0;if(Bc){let ie=pn(Bc);Vs.set(Pt(Bc),Nn(Bc),-ie),u.worldToLocal(Vs),Hc=Zn(Pl(Vs.x,-Vs.z+1.5)*1.15,-1.7,1.7),nh=Zn(1-(kc(Vs.x,Vs.z)-3)/14,.25,1),Yf=Zn((Vs.y-1)*.12,0,.5)}a.mode==="title"&&(Hc=Xt(ai*.7)*.5),Sn.lookAtStall?(Hc=1.25,Yf=.15,nh=0):(a.stage==="chest"||a.stage==="open"||a.stage==="end")&&(Hc=0,nh=0),a.party>0&&(Hc=a.party>.5?Di-.35:0),ue(a.stage==="shop"),a.hat!==Ae&&(Ae=a.hat,fe.setHat(a.hat?m[a.hat]:null,ke.c.helmets?"all":a.hat==="mine"?(Mr[At.looks[0].hat]||{}).over:S2(a.hat).over,a.hat==="mine"?(Mr[At.looks[0].hat]||{}).m:a.hat)),fe.sway(ai,a.speed*.5),rt.head.rotation.y=Zn(-a.steer*.7,-.4,.4),a.face+=(Hc-a.face)*Ss(a.party?7:8,w),j.rotation.y=-a.face,Be.rotation.set(-Yf*.6,0,.05*Xt(ai*3)),fe.legs.rotation.y=-a.face*.75;let Fy=0,Nl=0;ht.t>=0&&(ht.t+=w,Nl=Ui(1,ht.t/ht.long),Fy=(mn+.9*(ht.long-Gt))*(1-Math.pow(Zt(2*Nl-1),2+2.4*(ht.long-Gt))),Nl>=1&&(ht.t=-1,ht.land=0,Ps())),ht.land+=w,(a.party>0||a.stage!=="go")&&(ht.land=9);let fm=ht.t>=0&&ht.kind===1?-2*Di*Qi((Nl-.12)/.72):0,eb=ht.t>=0&&ht.kind===2?2*Di*Qi((Nl-.08)/.8):0,Oy=ht.t>=0&&ht.kind===3?Xt(Nl*Di):0,dm=ht.t>=0?-.1*Xt(Ui(1,Nl*3)*Di)-.2*Oy:ht.land<.6?.2*Uc(-ht.land*7)*ps(ht.land*22):0;u.rotation.set(fm,eb,.35*Oy*Xt(ai*20)),u.scale.set(1+dm*.5,1-dm,1+dm*.5),u.position.x=nt[0],u.position.z=nt[2]-1*Xt(fm),u.position.y=nt[1]+Fy+1*(1-ps(fm))+(a.party>0&&ht.t<0?Zt(Xt(ai*9))*.28:0)+(te||N.up?0:In(0,D.position.y));let $f=a.grab>0;He.forEach((ie,jt)=>{let Kn=jt?1:-1,Bi=jt===1;Q_=Bi,a.shock>0?Vs.set(Kn*(.35+.1*Xt(ai*30)),1,-.1):ht.t>=0?Vs.set(Kn*(ht.kind===0?1.1:ht.kind===3?.25:.45),ht.kind===3?.2:1,ht.kind===3?-.9:-.1):a.brace?Vs.set(Kn*.16,1,.02):a.five===Kn?Vs.set(Kn*.95,.85+.12*Xt(ai*9),-.35):a.hold&&Bi?Vs.set(.42+.22*Xt(ai*9),1,-.25):a.party>0?Vs.set(Kn*(.55+.25*Xt(ai*16)),1,.1):a.mode==="title"&&Bi?Vs.set(.75+.35*Xt(ai*7),1,-.2):Bi&&(nh>0||$f)?Vs.set(.25,Gn(-.1,.75,$f?1:nh)+Yf,$f?-1.1:-.75):Vs.set(Kn*.85,-.75+.08*Xt(ai*5),.15),Wf.setFromUnitVectors(U_,Vs.normalize()),ie.quaternion.slerp(Wf,Ss($f?26:9,w))}),He[1].updateWorldMatrix(!0,!1),Ja.set(0,-.55,0).applyMatrix4(He[1].matrixWorld),W.step(w,ai);let zy=(ie,jt,Kn,Bi,Zr,Xi)=>{ie.drop=1,Le(ie,!0,1),!(ie.fly<0)&&(Ln.set(jt,Kn,Bi),W.hatch>=-.9?(ie.fly=-1,ie.dur=0,ut(ie,Ln)):W.bite(ie,Ln,ie.big*Jf/W.size,rm.set(0,Zr,Xi)))};nn=a.mode==="collect"&&Tt.seen&&a.stage==="go"?an():null;let Vc=a.camYaw-a.look,tb=bi||Zt(a.spin-a.look)>.3,pm=[0,0,0,0,0,0],mm=oe?230:95,Jf=oe?2.3:1,Jr=0,gm=0,By=0,Hy=0;if(Ye.forEach(ie=>{if(ie.gone)return;let jt=se(ie);if(ie.fly<0&&ie.pay<0&&ie.drop>=1&&(jt>mm||jt<(tb?-mm:oe?-34:-12)))return;let Kn=pn(ie),Bi=.22*Xt(ie.i*2.3),Zr=1+.045*Xt(ie.i*3.7),Xi=Pt(ie),us=Nn(ie)+(ve(ie)?3.4*Qi(N.k):0)+.12*Jf*Xt(ai*2.6+ie.i),ks=-Kn,Hi=1,pa=.55*Xt(ai*2.1+ie.i*.8);if(ie.pay>=0){ie.wait-=w,ie.wait<0&&(ie.pay+=w/.55);let gs=Ui(1,ie.pay);Xi=Gn(ie.from.x,ie.to.x,gs),us=Gn(ie.from.y,ie.to.y,gs)+Xt(gs*Di)*1.6,ks=Gn(ie.from.z,ie.to.z,gs),Hi=ie.pay>0?.75:0,pa=gs*10,ie.pay>=1&&(ie.pay=-1,ie.gone=!0,Hi=0)}else if(ie.drop<1){ie.wait-=w,ie.wait<0&&(ie.drop=Ui(1,ie.drop+w/.75));let gs=ie.drop;Xi=Gn(ie.from.x,Xi,gs),ks=Gn(ie.from.z,ks,gs),us=Gn(ie.from.y,ie.y,gs)+Xt(gs*Di)*3,Hi=ie.wait<0?Ui(1,gs*8):0,pa=gs*12,gs>.12&&gs<1&&W.takes(ie,Xi,-ks,us)&&zy(ie,Xi,us,ks,pa-Vc,Bi)}else if(ie.fly<0){let gs=ht.t>=0&&a.stage==="go",po=Zt(Xi-fo);if(oe&&Zt(jt)<14&&(us=In(us,Qu+pe*1.75+2.2+In(0,-(Xi-fo)*a.f*Xt(ke.root.rotation.z)))),W.takes(ie,Xi,Kn,us)?zy(ie,Xi,us,ks,pa-Vc,Bi):ie.low||((oe?ve(ie)?gs&&jt>0&&jt<19&&po<11:J&&a.stage==="go"&&jt>4&&jt<15&&po<8:ve(ie)?gs&&Zt(jt)<3.2&&po<4.2||Ty(ie,Xi,us,ks):J&&a.stage==="go"&&Zt(jt-.6)<2.3&&po<2.7+1.3*N.k||Ty(ie,Xi,us,ks))?Le(ie,!0):gs&&a.mode==="collect"&&!ve(ie)&&U(ie)&&!ht.got&&jt>(oe?6:-3)&&jt<(oe?36:10)&&(ht.got=!0,Le(ie))),ie.gone)return;ie.fly<0&&(ie.big+=((ie===nn?1.4:a.mode==="collect"?1.12:1)-ie.big)*Ss(14,w)),Hi=a.mode==="title"?0:Jf*ie.big*Zn((mm-Zt(jt))/(oe?60:15),0,1)*a.left}if(ie.gone)return;if(ie.fly>=0&&ie.by){if(ie.fly+=w/ie.dur,Hi=W.gulp(ie,Ui(1,ie.fly),Ln,Wf)*W.size,Xi=Ln.x,us=Ln.y,ks=Ln.z,ie.fly>=1){ie.fly=-1,ie.dur=0,W.ate(),ut(ie,W.lips(Ln));return}}else if(ie.fly>=0){let gs=ie.from.distanceTo(Ja);ie.dur=ie.dur&&ie.fly>0?ie.dur:Zn(gs*.018,.2,.5),ie.fly+=w/ie.dur;let po=Ui(1,ie.fly),ed=po*po*(3-2*po);Xi=Gn(ie.from.x,Ja.x,ed),us=Gn(ie.from.y,Ja.y+.35*pe,ed)+Xt(po*Di)*.8*pe,ks=Gn(ie.from.z,Ja.z,ed),Hi=Gn(ie.big*Jf,.55*pe,ed),pa=po*9,us=W.over(Xi,us,ks,Hi,po),a.grab=In(a.grab,.1),a.target=ie,ie.fly>=1&&(ie.fly=-1,ie.dur=0,ut(ie,Ja),Hi=0)}if(jt<0&&Hi>0&&(Hi*=Zn((kc(i.position.x-Xi,i.position.y-us,i.position.z-ks)-1.6)/3,0,1)),Hi<.01||ie.gone||Jr>=Qe)return;let cb=Jr++,Sm=ie.i%3+(Zt(jt)>24?3:0);ie.kind==="loon"?pm[Sm]<6&&Za(xe[Sm],pm[Sm]++,Xi,us,ks,Hi,Hi,Hi,.05*Xt(ai*1.7+ie.i),pa*.6-Vc,.1*Xt(ai*1.3+ie.i*2)):ie.fly>=0&&ie.by?ct.setMatrixAt(gm++,_y.compose(Uo.set(Xi,us,ks),Wf,by.set(Hi,Hi*Zr,Hi))):ie.fly<0&&Zt(jt)>(oe?95:56)?Za(un,Hy++,Xi,us,ks,Hi,Hi*Zr,Hi,0,-Vc+pa,Bi):ie.fly<0&&Zt(jt)>(oe?11:24)?Za(Vt,By++,Xi,us,ks,Hi,Hi*Zr,Hi,0,-Vc+pa,Bi):Za(ct,gm++,Xi,us,ks,Hi,Hi*Zr,Hi,0,-Vc+pa,Bi);let Gy=In(0,us)/Yn[1];Za(Mt,cb,Xi-Yn[0]*Gy,$r?Oi-.05:0,ks-Yn[2]*Gy,1.5*Hi,1,1.15*Hi)}),xe.forEach((ie,jt)=>{ie.count=pm[jt],ie.instanceMatrix.needsUpdate=!0}),Mt.count=Jr,ct.count=gm,Vt.count=By,un.count=Hy,un.instanceMatrix.needsUpdate=Vt.instanceMatrix.needsUpdate=ct.instanceMatrix.needsUpdate=Mt.instanceMatrix.needsUpdate=!0,a.puffT-=w,a.puffT<=0&&!oe&&!$r&&A.wet>.35&&!a.wet&&a.speed>3&&a.y<.1&&ye<0){a.puffT=.11-.07*Ui(1,Zt(a.drift)*4),a.side=!a.side;let ie=a.side?1:-1;vt.drops(Ln.set(fo+ie*1,.12,Yr+1.7*a.f),1,.9,!0)}if(a.puffT<=0&&ky&&!a.wet&&a.speed>1&&a.y<.1&&ye<0){a.puffT=(bi?.14:.34)/a.speed,a.side=!a.side;let ie=tn.find(jt=>jt.t>=jt.life);if(ie){let jt=a.side?1:-1,Kn=ps(a.yaw-a.spin),Bi=Xt(a.yaw-a.spin),Zr=jt*.98,Xi=1.75+Ni()*.3;Object.assign(ie,{t:0,life:.75+Ni()*.5,x:fo+Zr*Kn-Xi*Bi,y:.16,z:Yr+Xi*Kn+Zr*Bi,vx:jt*(.9+Ni()*1.9)+a.vo*.4,vy:.5+Ni()*1,vz:-a.speed*Xf*.8,size:.3+Ni()*.32,r:Ni()*6})}}Jr=0,tn.forEach(ie=>{if(ie.t+=w,ie.t>=ie.life)return;let jt=Jr++,Kn=ie.t/ie.life,Bi=ie.size*Ui(1,Kn*5)*(.45+Kn*1.5)*Ui(1,(1-Kn)*2.2);ie.vz*=Uc(-1.5*w),ie.vx*=Uc(-1.2*w),ie.x+=ie.vx*w,ie.y+=ie.vy*w,ie.z+=ie.vz*w,Za(Ve,jt,ie.x,ie.y,ie.z,Bi,Bi*.86,Bi,ie.r+Kn*1.5,ie.r,Kn)}),Ve.count=Jr,Ve.instanceMatrix.needsUpdate=!0,Jr=0,Kt.forEach(ie=>{if(ie.t+=w,ie.t>=ie.life)return;let jt=Jr++;ie.vy-=9*pe*w,ie.x+=ie.vx*w,ie.y+=ie.vy*w,ie.z+=ie.vz*w;let Kn=ie.size*Ui(1,(1-ie.t/ie.life)*3);Za(Te,jt,ie.x,ie.y,ie.z,Kn*1.25,Kn*(.75+jt%3*.15),Kn,ie.t*7,ie.t*5,jt)}),Te.count=Jr,Te.instanceMatrix.needsUpdate=!0,Jr=0,bn.forEach(ie=>{if(ie.t+=w,ie.t>=ie.life||ie.y<(a.river?.16:0)){ie.t=9;return}let jt=Jr++;ie.vy-=12*w,ie.x+=ie.vx*w,ie.y+=ie.vy*w,ie.z+=ie.vz*w;let Kn=ie.size*Ui(1,(1-ie.t/ie.life)*3);Za(Ft,jt,ie.x,ie.y,ie.z,Kn,Kn*1.25,Kn,ie.t*4,0,0)}),Ft.count=Jr,Ft.instanceMatrix.needsUpdate=!0,$r&&Oc(w,ai,th,eh,Ka,An,os,G);let ym=Sn.step(w,ai);if(ym&&!a.wet&&G&&Sl(),a.wet=ym&&!(N.up&&a.y>.6),ym&&a.speed>1&&(a.sprayT=(a.sprayT||0)-w)<0){a.sprayT=.045,a.side=!a.side;let ie=a.side?1:-1;vt.drops(Ln.set(fo+ie*1.05,.15,Yr+(Ni()-.4)*3),1,1.8)}let nb=(a.place!==2?1:G?.55:0)*Pl(a.f*(_n(a.s+16*a.f)-_n(a.s)),16);a.camYaw+=(nb-a.camYaw)*Ss(3,w),a.view+=((G?1:0)-a.view)*Ss(2.6,w),Zt(a.view-(G?1:0))<.002&&(a.view=G?1:0);let cr=a.view,kl=In(ke.c.tall||0,1.25*Qi(N.k)),ih=ke.c.sky?1-cr:0,ib=Gn(Di+.86-.36*ih+(a.place===2?0:.1*Xt(ai*.25)),0,cr),sb=Gn(10.4+2.6*kl+11.5*ih,9.3+2.4*kl+1.1*In(0,ke.back-2.95),cr)+Xt(cr*Di)*2.5,rb=Gn(2.3+.5*kl+3.2*ih,4.7+2.1*kl,cr),ob=Gn(1,Bn,cr),Vy=(a.run-rs.at)*a.f,ab=G&&a.place===3&&yt.lane===1?Qi((Vy+14)/10)*Qi((32-Vy)/9):0,xm=_n(a.s)+ob*a.o*st,sh=a.camYaw-a.look,Wy=sh+ib;a.tug=(a.tug||0)+((["chest","open","end","leap","gone"].includes(a.stage)&&G?.22:1)-(a.tug||0))*Ss(1.6,w);let vm=sb+($r?a.river.back*Gn(.22,a.tug,cr)*(1-Xt(a.look)**2):0)+1.5*In(gi.k,.7*Qi((a.speed-15)/9))*cr;i.position.set(xm-Xt(Wy)*vm,rb+.8*Xt(a.look)**2-($r?((2.2+a.river.up)*$_(a.run-vm*ps(sh)*cr)-a.river.up*a.tug)*cr:Sn.low()*Gn(.7,2,ke.c.tall||0))-ab*2.1*kl,Yr+ps(Wy)*vm);let qy=Gn(0,$r?4.4:7,cr);if(lr.set(xm+Xt(sh)*qy,Gn(.1+1.1*kl+1.5*ih,1.15+.3*kl,cr),Yr-ps(sh)*qy),oe){let ie=Qi(a.zoom),jt=sh,Kn=Gn(1.5,oe.back+7*In(gi.k,0),ie),Bi=Gn(16,24,ie),Zr=Gn(_n(a.s)+a.o*st,xm,ie);i.position.set(Zr-Xt(jt)*Kn,a.alt+Gn(13.5,oe.up,ie)+7*Xt(ie*Di)+2*Xt(a.look)**2,Yr+ps(jt)*Kn),lr.set(Zr+Xt(jt)*Bi,a.alt+Gn(7,-2.5,ie),Yr-ps(jt)*Bi)}i.lookAt(lr);let _m=G&&Sn.camera(wy,Sy);if(a.peek+=((_m?1:0)-a.peek)*Ss(Sn.cutting?6:_m?2.6:3.2,w),!_m&&a.peek<.003&&(a.peek=0),a.peek>0){let ie=a.peek*a.peek*(3-2*a.peek);i.position.lerp(wy,ie),lr.lerp(Sy,ie)}if(a.place===2&&!oe&&(a.quake=In(0,a.quake-w*1.6),i.position.y+=Jh(i.position.z)+.1*a.quake*Xt(ai*38),lr.y+=Jh(lr.z)+.55*cr*(1-a.peek)),a.place===3&&!oe){let ie=er(fo,Yr),jt=er(i.position.x,i.position.z);i.position.y+=Gn(In(Gn(ie,jt,.45),jt-1.4),ie,a.peek),lr.y+=Gn(Gn(ie,er(lr.x,lr.z),.5),ie,a.peek)+1.1*Sn.gaze(w)*(1-a.peek)}if(N.up&&a.y>0&&!An&&(i.position.y+=.5*a.y*(1-a.peek),lr.y+=.62*a.y*(1-a.peek)),N.quake>0&&(N.quake=In(0,N.quake-w*2.6),i.position.y+=.16*N.quake*Xt(ai*40)),cr<1){let ie=lr.x-i.position.x,jt=lr.z-i.position.z,Kn=kc(ie,jt),Bi=(1.15+1.7*ih)*(1-cr);lr.x+=jt/Kn*Bi,lr.z-=ie/Kn*Bi}i.lookAt(lr),i.updateMatrixWorld(),oe&&(xt.uUnder.value=(a.place===2?1.2:.85)*qv(i.position.y),xt.uHigh.value=In(0,i.position.y-10));let Zf=on("hint"),Kf=G&&Sn.hint(Ln);Kf&&(Ln.y+=Zh(Ln.x,Ln.z,i.position),Ln.project(i),Zf.style.transform=`translate(${((Ln.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Ln.y)/2*innerHeight).toFixed(1)}px)`),Kf!==Zf.on&&(Zf.on=Kf,Zf.style.display=Kf?"block":"none");let lb=a.mode==="collect",jf=J&&At.robot===1&&$u()||G&&lb&&a.stage==="go"&&a.f>0&&!bi&&ht.t<0&&(Sn.hungry||(a.tally.high||0)<5&&Ye.some(ie=>!ie.gone&&ve(ie)&&ie.fly<0&&se(ie)>(oe?6:-1)&&se(ie)<(oe?34:9)&&U(ie)&&Zt(Pt(ie)-fo)<4.2*st)),Qf=on("tap");jf&&(vt.mateHead(Ln),Ln.y+=Tn(Ln.x,Ln.z),Ln.project(i),Qf.style.transform=`translate(${((Ln.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Ln.y)/2*innerHeight).toFixed(1)}px)`),jf!==Qf.on&&(Qf.on=jf,Qf.className=jf?"on":"");let bm=J&&$u();bm!==N.shown&&(N.shown=bm,document.body.classList.toggle("botready",bm));let wm=G&&a.stage==="go"&&a.run<pi()&&!Sn.cutting&&!Sn.tied&&(a.f<0||bi||a.run>14&&Ri());wm!==a.able&&(a.able=wm,document.body.classList.toggle("turnable",wm)),S.update(a.s,i.position,ai,!G,a.back),$r&&Xu.step(si,G,si-a.run<300),A.step(w),Ep(G&&ye<0&&!!ke.c.engine&&!N.up,Zn(Zt(a.vo)/8+(St>1?.7*Ui(1,a.speed/26):0),0,1),ke.c.engine),Up(ke.c.voice,G&&Fp(ke.c.voice)&&a.stage==="go"&&a.siren>0?.85:0)}let J_=function(){this.array=null};for(let w of E)w.root.traverse(G=>{if(G.geometry&&G.geometry.boundingSphere)for(let J of[...Object.values(G.geometry.attributes),G.geometry.index])J&&J.onUpload(J_)});n.addEventListener("webglcontextlost",()=>location.reload()),At.car!=="ute"&&At.car!=="dino"&&await Ge.load(At.car).catch(()=>{At.car="ute"});for(let w of E)w.showAll(!0);Me(Ee),mt.colour([24,154,148]),Ce.visible=!0,pt.show(Hr.map(w=>w.id)),zc(.016),I.forEach(w=>{w.g.visible=!0}),ae.visible=Ge.shade.visible=le.visible=Pe.root.visible=De.visible=ge.visible=Ce.visible=re.visible=!0,W.showAll(!0),Sn.showAll(!0),A.showAll(!0);for(let w of[ct,Vt,Mt,...xe,Ve,Te,Ft])w.count=1;e.compile(t,i),e.render(t,i),vy(0),Ci.step(.016),b.visible=!0,e.compile(Ci.scene,Ci.camera),Ci.paint(),Ci.close(),Ir.dispose(),Ir=null,A.showAll(!1),Ge.shade.visible=le.visible=Pe.root.visible=De.visible=ge.visible=!1,W.showAll(!1),Me(Ne(At.car)),Ce.visible=re.visible=!1,B(),yn(0),Pn(0,!0),zc(.016);for(let w of E)w.showAll(!1);Sn.showAll(!1),Dt(At.place),a.camYaw=Us(a.s),Sn.fresh(),W.fresh(!!a.river),A.force("sun"),zc(.016),Jt(),document.body.className="title",on("loading").remove();let cm=performance.now(),Ay=0;window.ASSETS||fetch(I_("people.bin")).then(w=>w.ok?w.arrayBuffer():Promise.reject(w.status)).then(w=>{Q=g1(Kh(w)),Ci.redress()}).catch(()=>{});function Ry(w){requestAnimationFrame(Ry);let G=Zn((w-cm)/1e3,.001,.05);cm=w;let J=performance.now();da.sound=_1(G),da.tick(w,Ay),lt.on?Gu(G):Ci.S.on?(Gu(G),Ci.step(G),Ci.paint()):(a.paused?Gu(G):zc(G),e.render(t,i)),Ay=performance.now()-J}requestAnimationFrame(Ry);let Cy=e.getContext(),Iy=Cy.getExtension("WEBGL_debug_renderer_info"),Py=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);K=`${Py?"Chromium "+Py[1]:"browser ?"} \xB7 ${Iy?Cy.getParameter(Iy.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,me(),window.__game={jets:gi,fire:Ju,yard:lt,pad:Gu,bot:Pe,B:N,canStand:$u,noRoom:Yu,standUp:qf,foldUp:Gf,robotPress:Ey,tailKey:ge,flyKey:De,fork:yt,gap:Jn,mid:li,laneX:Kl,hillAt:er,split:zt,wool:re,coinX:Pt,layCoins:Se,heave:Jh,ute:b,roadX:_n,settle:Dt,lands:E,mount:Me,ride:mt,garage:Ge,bring:at,quick:Ne,get car(){return ke},pal:W,treats:Ie,toys:pt,spring:ht,tap:wn,turnRound:Hs,grabCoin:Le,coinS:pn,ahead:se,full:et,gift:Ce,about:me,get riding(){return te},G:a,coins:Ye,renderer:e,stats:da,ptr:Tt,camera:i,step:zc,scene:t,level:Sn,go:Nt,act:vt,choose:ce,stick:ot,builder:Ci,saved:At,dress:B,buddy:fe,driver:rt,weather:A},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(w=>w.json()).then(({version:w})=>{w!==42&&new URLSearchParams(location.search).get("v")!==String(w)&&location.replace(`?v=${w}`)}).catch(()=>{})}PA().catch(n=>{py(n&&n.message||n),on("loading")&&window.stuck()});})();
