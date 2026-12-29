/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var ub=Object.defineProperty;var hb=(n,e)=>{for(var t in e)ub(n,t,{get:e[t],enumerable:!0})};var xx=0,Qm=1,vx=2;var Rh=1,_x=2,hu=3,al=0,Gs=1,to=2,Gl=0,fu=1,eg=2,tg=3,ng=4,c0=5;var Xl=100,bx=101,wx=102,Sx=103,Mx=104,Ch=200,u0=201,h0=202,Ex=203,ig=204,sg=205,Tx=206,Ax=207,Rx=208,Cx=209,Ix=210,Px=211,Lx=212,Dx=213,Nx=214,Id=0,Pd=1,Ld=2,iu=3,Dd=4,Nd=5,kd=6,Ud=7,rg=0,kx=1,Ux=2,Wo=0,og=1,ag=2,lg=3,cg=4,ug=5,hg=6,fg=7;var dg=300,wa=301,ll=302,Ih=303,Ph=304,nl=1e3,zo=1001,Od=1002,Oi=1003,f0=1004;var pg=1005;var ss=1006,Ox=1007;var no=1008;var Ur=1009,mg=1010,gg=1011,du=1012,d0=1013,_o=1014,Or=1015,bo=1016,p0=1017,m0=1018,Yl=1020,yg=35902,xg=35899,vg=1021,_g=1022,hr=1023,Ho=1026,qo=1027,pu=1028,g0=1029,cl=1030,y0=1031;var x0=1033,Lh=33776,Dh=33777,Nh=33778,kh=33779,v0=35840,_0=35841,b0=35842,w0=35843,S0=36196,M0=37492,E0=37496,T0=37488,A0=37489,Uh=37490,R0=37491,C0=37808,I0=37809,P0=37810,L0=37811,D0=37812,N0=37813,k0=37814,U0=37815,O0=37816,F0=37817,z0=37818,B0=37819,H0=37820,V0=37821,W0=36492,q0=36494,G0=36495,X0=36283,Y0=36284,Oh=36285,$0=36286;var uh=2300,Fd=2301,Ad=2302,Ym=2303,$m=2400,Jm=2401,Zm=2402;var Fx=3200;var bg=0,zx=1,Sa="",Dr="srgb",Hl="srgb-linear",hh="linear",ki="srgb";var Rd=7680;var Bx=519,Hx=512,Vx=513,Wx=514,wg=515,qx=516,Gx=517,Sg=518,Mg=519,Xx=35044,Ma=35048;var Eg="300 es",jr=2e3,fh=2001;function fb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var db={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(db.Float16Array=Float16Array);function pb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function su(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yx(){let n=su("canvas");return n.style.display="block",n}var Gy={},ru=null;function Tg(...n){let e="THREE."+n.shift();ru?ru("log",e,...n):console.log(e,...n)}function $x(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vn(...n){n=$x(n);let e="THREE."+n.shift();if(ru)ru("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Fn(...n){n=$x(n);let e="THREE."+n.shift();if(ru)ru("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Bo(...n){let e=n.join(" ");e in Gy||(Gy[e]=!0,Vn(...n))}function Jx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Zx={[Id]:Id,[Ld]:kd,[Dd]:Dd,[iu]:Nd,[Pd]:Pd,[kd]:Ld,[Ud]:Ud,[Nd]:iu},Vo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zs=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mm=Math.PI/180,zd=180/Math.PI;function Fh(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zs[n&255]+Zs[n>>8&255]+Zs[n>>16&255]+Zs[n>>24&255]+"-"+Zs[e&255]+Zs[e>>8&255]+"-"+Zs[e>>16&15|64]+Zs[e>>24&255]+"-"+Zs[t&63|128]+Zs[t>>8&255]+"-"+Zs[t>>16&255]+Zs[t>>24&255]+Zs[i&255]+Zs[i>>8&255]+Zs[i>>16&255]+Zs[i>>24&255]).toLowerCase()}function hi(n,e,t){return Math.max(e,Math.min(t,n))}function mb(n,e){return(n%e+e)%e}function Em(n,e,t){return(1-t)*n+t*e}function J0(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ag(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ag(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function yb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ag(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Lg=class Lg{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(hi(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(hi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lg.prototype.isVector2=!0;var ti=Lg,oi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,c){let l=i[s+0],h=i[s+1],y=i[s+2],g=i[s+3],p=r[o+0],x=r[o+1],v=r[o+2],T=r[o+3];if(g!==T||l!==p||h!==x||y!==v){let f=l*p+h*x+y*v+g*T;f<0&&(p=-p,x=-x,v=-v,T=-T,f=-f);let m=1-c;if(f<.9995){let _=Math.acos(f),E=Math.sin(_);m=Math.sin(m*_)/E,c=Math.sin(c*_)/E,l=l*m+p*c,h=h*m+x*c,y=y*m+v*c,g=g*m+T*c}else{l=l*m+p*c,h=h*m+x*c,y=y*m+v*c,g=g*m+T*c;let _=1/Math.sqrt(l*l+h*h+y*y+g*g);l*=_,h*=_,y*=_,g*=_}}e[t]=l,e[t+1]=h,e[t+2]=y,e[t+3]=g}static multiplyQuaternionsFlat(e,t,i,s,r,o){let c=i[s],l=i[s+1],h=i[s+2],y=i[s+3],g=r[o],p=r[o+1],x=r[o+2],v=r[o+3];return e[t]=c*v+y*g+l*x-h*p,e[t+1]=l*v+y*p+h*g-c*x,e[t+2]=h*v+y*x+c*p-l*g,e[t+3]=y*v-c*g-l*p-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,c=Math.cos,l=Math.sin,h=c(i/2),y=c(s/2),g=c(r/2),p=l(i/2),x=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=p*y*g+h*x*v,this._y=h*x*g-p*y*v,this._z=h*y*v+p*x*g,this._w=h*y*g-p*x*v;break;case"YXZ":this._x=p*y*g+h*x*v,this._y=h*x*g-p*y*v,this._z=h*y*v-p*x*g,this._w=h*y*g+p*x*v;break;case"ZXY":this._x=p*y*g-h*x*v,this._y=h*x*g+p*y*v,this._z=h*y*v+p*x*g,this._w=h*y*g-p*x*v;break;case"ZYX":this._x=p*y*g-h*x*v,this._y=h*x*g+p*y*v,this._z=h*y*v-p*x*g,this._w=h*y*g+p*x*v;break;case"YZX":this._x=p*y*g+h*x*v,this._y=h*x*g+p*y*v,this._z=h*y*v-p*x*g,this._w=h*y*g-p*x*v;break;case"XZY":this._x=p*y*g-h*x*v,this._y=h*x*g-p*y*v,this._z=h*y*v+p*x*g,this._w=h*y*g+p*x*v;break;default:Vn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],c=t[5],l=t[9],h=t[2],y=t[6],g=t[10],p=i+c+g;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(y-l)*x,this._y=(r-h)*x,this._z=(o-s)*x}else if(i>c&&i>g){let x=2*Math.sqrt(1+i-c-g);this._w=(y-l)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+h)/x}else if(c>g){let x=2*Math.sqrt(1+c-i-g);this._w=(r-h)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(l+y)/x}else{let x=2*Math.sqrt(1+g-i-c);this._w=(o-s)/x,this._x=(r+h)/x,this._y=(l+y)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hi(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,c=t._x,l=t._y,h=t._z,y=t._w;return this._x=i*y+o*c+s*h-r*l,this._y=s*y+o*l+r*c-i*h,this._z=r*y+o*h+i*l-s*c,this._w=o*y-i*c-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,c=this.dot(e);c<0&&(i=-i,s=-s,r=-r,o=-o,c=-c);let l=1-t;if(c<.9995){let h=Math.acos(c),y=Math.sin(h);l=Math.sin(l*h)/y,t=Math.sin(t*h)/y,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dg=class Dg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xy.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xy.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,c=e.z,l=e.w,h=2*(o*s-c*i),y=2*(c*t-r*s),g=2*(r*i-o*t);return this.x=t+l*h+o*g-c*y,this.y=i+l*y+c*h-r*g,this.z=s+l*g+r*y-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(hi(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,c=t.y,l=t.z;return this.x=s*l-r*c,this.y=r*o-i*l,this.z=i*c-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tm.copy(this).projectOnVector(e),this.sub(Tm)}reflect(e){return this.sub(Tm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(hi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dg.prototype.isVector3=!0;var de=Dg,Tm=new de,Xy=new oi,Ng=class Ng{constructor(e,t,i,s,r,o,c,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,c,l,h)}set(e,t,i,s,r,o,c,l,h){let y=this.elements;return y[0]=e,y[1]=s,y[2]=c,y[3]=t,y[4]=r,y[5]=l,y[6]=i,y[7]=o,y[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],c=i[3],l=i[6],h=i[1],y=i[4],g=i[7],p=i[2],x=i[5],v=i[8],T=s[0],f=s[3],m=s[6],_=s[1],E=s[4],M=s[7],A=s[2],S=s[5],d=s[8];return r[0]=o*T+c*_+l*A,r[3]=o*f+c*E+l*S,r[6]=o*m+c*M+l*d,r[1]=h*T+y*_+g*A,r[4]=h*f+y*E+g*S,r[7]=h*m+y*M+g*d,r[2]=p*T+x*_+v*A,r[5]=p*f+x*E+v*S,r[8]=p*m+x*M+v*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],h=e[7],y=e[8];return t*o*y-t*c*h-i*r*y+i*c*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],h=e[7],y=e[8],g=y*o-c*h,p=c*l-y*r,x=h*r-o*l,v=t*g+i*p+s*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/v;return e[0]=g*T,e[1]=(s*h-y*i)*T,e[2]=(c*i-s*o)*T,e[3]=p*T,e[4]=(y*t-s*l)*T,e[5]=(s*r-c*t)*T,e[6]=x*T,e[7]=(i*l-h*t)*T,e[8]=(o*t-i*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,c){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*c)+o+e,-s*h,s*l,-s*(-h*o+l*c)+c+t,0,0,1),this}scale(e,t){return Bo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Am.makeScale(e,t)),this}rotate(e){return Bo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Am.makeRotation(-e)),this}translate(e,t){return Bo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Am.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ng.prototype.isMatrix3=!0;var Xn=Ng,Am=new Xn,Yy=new Xn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$y=new Xn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xb(){let n={enabled:!0,workingColorSpace:Hl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ki&&(s.r=va(s.r),s.g=va(s.g),s.b=va(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ki&&(s.r=nu(s.r),s.g=nu(s.g),s.b=nu(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sa?hh:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hl]:{primaries:e,whitePoint:i,transfer:hh,toXYZ:Yy,fromXYZ:$y,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dr},outputColorSpaceConfig:{drawingBufferColorSpace:Dr}},[Dr]:{primaries:e,whitePoint:i,transfer:ki,toXYZ:Yy,fromXYZ:$y,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dr}}}),n}var ui=xb();function va(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nu(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Hc,Bd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hc===void 0&&(Hc=su("canvas")),Hc.width=e.width,Hc.height=e.height;let s=Hc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Hc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=su("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=va(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(va(t[i]/255)*255):t[i]=va(t[i]);return{data:t,width:e.width,height:e.height}}else return Vn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vb=0,ou=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=Fh(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(Rm(s[o].image)):r.push(Rm(s[o]))}else r=Rm(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Rm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vn("Texture: Unable to serialize Texture."),{})}var _b=0,Cm=new de,ur=class n extends Vo{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zo,s=zo,r=ss,o=no,c=hr,l=Ur,h=n.DEFAULT_ANISOTROPY,y=Sa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=Fh(),this.name="",this.source=new ou(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=l,this.offset=new ti(0,0),this.repeat=new ti(1,1),this.center=new ti(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cm).x}get height(){return this.source.getSize(Cm).y}get depth(){return this.source.getSize(Cm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Vn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Vn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nl:e.x=e.x-Math.floor(e.x);break;case zo:e.x=e.x<0?0:1;break;case Od:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nl:e.y=e.y-Math.floor(e.y);break;case zo:e.y=e.y<0?0:1;break;case Od:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ur.DEFAULT_IMAGE=null;ur.DEFAULT_MAPPING=dg;ur.DEFAULT_ANISOTROPY=1;var kg=class kg{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=hi(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],y=l[4],g=l[8],p=l[1],x=l[5],v=l[9],T=l[2],f=l[6],m=l[10];if(Math.abs(y-p)<.01&&Math.abs(g-T)<.01&&Math.abs(v-f)<.01){if(Math.abs(y+p)<.1&&Math.abs(g+T)<.1&&Math.abs(v+f)<.1&&Math.abs(h+x+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(h+1)/2,M=(x+1)/2,A=(m+1)/2,S=(y+p)/4,d=(g+T)/4,w=(v+f)/4;return E>M&&E>A?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=S/i,r=d/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=d/r,s=w/r),this.set(i,s,r,t),this}let _=Math.sqrt((f-v)*(f-v)+(g-T)*(g-T)+(p-y)*(p-y));return Math.abs(_)<.001&&(_=1),this.x=(f-v)/_,this.y=(g-T)/_,this.z=(p-y)/_,this.w=Math.acos((h+x+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this.w=hi(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this.w=hi(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(hi(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kg.prototype.isVector4=!0;var Pi=kg,Hd=class extends Vo{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ss,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pi(0,0,e,t),this.scissorTest=!1,this.viewport=new Pi(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ur({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ss,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let c=this.textures[r],l=c.images?c.images[0]:c.image;l.width=e,l.height=t,l.depth=i,c.isData3DTexture!==!0&&(c.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ou(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qs=class extends Hd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},dh=class extends ur{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=zo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vd=class extends ur{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=zo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var l0=class l0{constructor(e,t,i,s,r,o,c,l,h,y,g,p,x,v,T,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,c,l,h,y,g,p,x,v,T,f)}set(e,t,i,s,r,o,c,l,h,y,g,p,x,v,T,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=c,m[13]=l,m[2]=h,m[6]=y,m[10]=g,m[14]=p,m[3]=x,m[7]=v,m[11]=T,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new l0().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Vc.setFromMatrixColumn(e,0).length(),r=1/Vc.setFromMatrixColumn(e,1).length(),o=1/Vc.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s),y=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let p=o*y,x=o*g,v=c*y,T=c*g;t[0]=l*y,t[4]=-l*g,t[8]=h,t[1]=x+v*h,t[5]=p-T*h,t[9]=-c*l,t[2]=T-p*h,t[6]=v+x*h,t[10]=o*l}else if(e.order==="YXZ"){let p=l*y,x=l*g,v=h*y,T=h*g;t[0]=p+T*c,t[4]=v*c-x,t[8]=o*h,t[1]=o*g,t[5]=o*y,t[9]=-c,t[2]=x*c-v,t[6]=T+p*c,t[10]=o*l}else if(e.order==="ZXY"){let p=l*y,x=l*g,v=h*y,T=h*g;t[0]=p-T*c,t[4]=-o*g,t[8]=v+x*c,t[1]=x+v*c,t[5]=o*y,t[9]=T-p*c,t[2]=-o*h,t[6]=c,t[10]=o*l}else if(e.order==="ZYX"){let p=o*y,x=o*g,v=c*y,T=c*g;t[0]=l*y,t[4]=v*h-x,t[8]=p*h+T,t[1]=l*g,t[5]=T*h+p,t[9]=x*h-v,t[2]=-h,t[6]=c*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,x=o*h,v=c*l,T=c*h;t[0]=l*y,t[4]=T-p*g,t[8]=v*g+x,t[1]=g,t[5]=o*y,t[9]=-c*y,t[2]=-h*y,t[6]=x*g+v,t[10]=p-T*g}else if(e.order==="XZY"){let p=o*l,x=o*h,v=c*l,T=c*h;t[0]=l*y,t[4]=-g,t[8]=h*y,t[1]=p*g+T,t[5]=o*y,t[9]=x*g-v,t[2]=v*g-x,t[6]=c*y,t[10]=T*g+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bb,e,wb)}lookAt(e,t,i){let s=this.elements;return Pr.subVectors(e,t),Pr.lengthSq()===0&&(Pr.z=1),Pr.normalize(),ja.crossVectors(i,Pr),ja.lengthSq()===0&&(Math.abs(i.z)===1?Pr.x+=1e-4:Pr.z+=1e-4,Pr.normalize(),ja.crossVectors(i,Pr)),ja.normalize(),td.crossVectors(Pr,ja),s[0]=ja.x,s[4]=td.x,s[8]=Pr.x,s[1]=ja.y,s[5]=td.y,s[9]=Pr.y,s[2]=ja.z,s[6]=td.z,s[10]=Pr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],c=i[4],l=i[8],h=i[12],y=i[1],g=i[5],p=i[9],x=i[13],v=i[2],T=i[6],f=i[10],m=i[14],_=i[3],E=i[7],M=i[11],A=i[15],S=s[0],d=s[4],w=s[8],D=s[12],R=s[1],C=s[5],k=s[9],L=s[13],I=s[2],F=s[6],Y=s[10],B=s[14],q=s[3],H=s[7],P=s[11],J=s[15];return r[0]=o*S+c*R+l*I+h*q,r[4]=o*d+c*C+l*F+h*H,r[8]=o*w+c*k+l*Y+h*P,r[12]=o*D+c*L+l*B+h*J,r[1]=y*S+g*R+p*I+x*q,r[5]=y*d+g*C+p*F+x*H,r[9]=y*w+g*k+p*Y+x*P,r[13]=y*D+g*L+p*B+x*J,r[2]=v*S+T*R+f*I+m*q,r[6]=v*d+T*C+f*F+m*H,r[10]=v*w+T*k+f*Y+m*P,r[14]=v*D+T*L+f*B+m*J,r[3]=_*S+E*R+M*I+A*q,r[7]=_*d+E*C+M*F+A*H,r[11]=_*w+E*k+M*Y+A*P,r[15]=_*D+E*L+M*B+A*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],c=e[5],l=e[9],h=e[13],y=e[2],g=e[6],p=e[10],x=e[14],v=e[3],T=e[7],f=e[11],m=e[15],_=l*x-h*p,E=c*x-h*g,M=c*p-l*g,A=o*x-h*y,S=o*p-l*y,d=o*g-c*y;return t*(T*_-f*E+m*M)-i*(v*_-f*A+m*S)+s*(v*E-T*A+m*d)-r*(v*M-T*S+f*d)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],y=e[10];return t*(o*y-c*h)-i*(r*y-c*l)+s*(r*h-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],h=e[7],y=e[8],g=e[9],p=e[10],x=e[11],v=e[12],T=e[13],f=e[14],m=e[15],_=t*c-i*o,E=t*l-s*o,M=t*h-r*o,A=i*l-s*c,S=i*h-r*c,d=s*h-r*l,w=y*T-g*v,D=y*f-p*v,R=y*m-x*v,C=g*f-p*T,k=g*m-x*T,L=p*m-x*f,I=_*L-E*k+M*C+A*R-S*D+d*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return e[0]=(c*L-l*k+h*C)*F,e[1]=(s*k-i*L-r*C)*F,e[2]=(T*d-f*S+m*A)*F,e[3]=(p*S-g*d-x*A)*F,e[4]=(l*R-o*L-h*D)*F,e[5]=(t*L-s*R+r*D)*F,e[6]=(f*M-v*d-m*E)*F,e[7]=(y*d-p*M+x*E)*F,e[8]=(o*k-c*R+h*w)*F,e[9]=(i*R-t*k-r*w)*F,e[10]=(v*S-T*M+m*_)*F,e[11]=(g*M-y*S-x*_)*F,e[12]=(c*D-o*C-l*w)*F,e[13]=(t*C-i*D+s*w)*F,e[14]=(T*E-v*A-f*_)*F,e[15]=(y*A-g*E+p*_)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,c=e.y,l=e.z,h=r*o,y=r*c;return this.set(h*o+i,h*c-s*l,h*l+s*c,0,h*c+s*l,y*c+i,y*l-s*o,0,h*l-s*c,y*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,c=t._z,l=t._w,h=r+r,y=o+o,g=c+c,p=r*h,x=r*y,v=r*g,T=o*y,f=o*g,m=c*g,_=l*h,E=l*y,M=l*g,A=i.x,S=i.y,d=i.z;return s[0]=(1-(T+m))*A,s[1]=(x+M)*A,s[2]=(v-E)*A,s[3]=0,s[4]=(x-M)*S,s[5]=(1-(p+m))*S,s[6]=(f+_)*S,s[7]=0,s[8]=(v+E)*d,s[9]=(f-_)*d,s[10]=(1-(p+T))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Vc.set(s[0],s[1],s[2]).length(),c=Vc.set(s[4],s[5],s[6]).length(),l=Vc.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mo.copy(this);let h=1/o,y=1/c,g=1/l;return mo.elements[0]*=h,mo.elements[1]*=h,mo.elements[2]*=h,mo.elements[4]*=y,mo.elements[5]*=y,mo.elements[6]*=y,mo.elements[8]*=g,mo.elements[9]*=g,mo.elements[10]*=g,t.setFromRotationMatrix(mo),i.x=o,i.y=c,i.z=l,this}makePerspective(e,t,i,s,r,o,c=jr,l=!1){let h=this.elements,y=2*r/(t-e),g=2*r/(i-s),p=(t+e)/(t-e),x=(i+s)/(i-s),v,T;if(l)v=r/(o-r),T=o*r/(o-r);else if(c===jr)v=-(o+r)/(o-r),T=-2*o*r/(o-r);else if(c===fh)v=-o/(o-r),T=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=y,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=g,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,o,c=jr,l=!1){let h=this.elements,y=2/(t-e),g=2/(i-s),p=-(t+e)/(t-e),x=-(i+s)/(i-s),v,T;if(l)v=1/(o-r),T=o/(o-r);else if(c===jr)v=-2/(o-r),T=-(o+r)/(o-r);else if(c===fh)v=-1/(o-r),T=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=y,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=g,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=v,h[14]=T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};l0.prototype.isMatrix4=!0;var $n=l0,Vc=new de,mo=new $n,bb=new de(0,0,0),wb=new de(1,1,1),ja=new de,td=new de,Pr=new de,Jy=new $n,Zy=new oi,Ts=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],c=s[8],l=s[1],h=s[5],y=s[9],g=s[2],p=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(hi(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-y,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-hi(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(c,x),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(hi(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-hi(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(hi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-y,h),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(c,x));break;case"XZY":this._z=Math.asin(-hi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-y,x),this._y=0);break;default:Vn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jy,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zy.setFromEuler(this),this.setFromQuaternion(Zy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ts.DEFAULT_ORDER="XYZ";var ph=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sb=0,Ky=new de,Wc=new oi,pa=new $n,nd=new de,sh=new de,Mb=new de,Eb=new oi,jy=new de(1,0,0),Qy=new de(0,1,0),ex=new de(0,0,1),tx={type:"added"},Tb={type:"removed"},qc={type:"childadded",child:null},Im={type:"childremoved",child:null},Pm=!0,Lm=!0,Qr=class n extends Vo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=Fh(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new de,t=new Ts,i=new oi,s=new de(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $n},normalMatrix:{value:new Xn}}),this.matrix=new $n,this.matrixWorld=new $n,this.matrixAutoUpdate=Pm,this.matrixWorldAutoUpdate=Lm,this.matrixWorldNeedsUpdate=!1,this.layers=new ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wc.setFromAxisAngle(e,t),this.quaternion.multiply(Wc),this}rotateOnWorldAxis(e,t){return Wc.setFromAxisAngle(e,t),this.quaternion.premultiply(Wc),this}rotateX(e){return this.rotateOnAxis(jy,e)}rotateY(e){return this.rotateOnAxis(Qy,e)}rotateZ(e){return this.rotateOnAxis(ex,e)}translateOnAxis(e,t){return Ky.copy(e).applyQuaternion(this.quaternion),this.position.add(Ky.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jy,e)}translateY(e){return this.translateOnAxis(Qy,e)}translateZ(e){return this.translateOnAxis(ex,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pa.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nd.copy(e):nd.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sh.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pa.lookAt(sh,nd,this.up):pa.lookAt(nd,sh,this.up),this.quaternion.setFromRotationMatrix(pa),s&&(pa.extractRotation(s.matrixWorld),Wc.setFromRotationMatrix(pa),this.quaternion.premultiply(Wc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tx),qc.child=e,this.dispatchEvent(qc),qc.child=null):Fn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tb),Im.child=e,this.dispatchEvent(Im),Im.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pa.multiply(e.parent.matrixWorld)),e.applyMatrix4(pa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tx),qc.child=e,this.dispatchEvent(qc),qc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sh,e,Mb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sh,Eb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let h=0,y=l.length;h<y;h++){let g=l[h];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,h=this.material.length;l<h;l++)c.push(r(e.materials,this.material[l]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(r(e.animations,l))}}if(t){let c=o(e.geometries),l=o(e.materials),h=o(e.textures),y=o(e.images),g=o(e.shapes),p=o(e.skeletons),x=o(e.animations),v=o(e.nodes);c.length>0&&(i.geometries=c),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),y.length>0&&(i.images=y),g.length>0&&(i.shapes=g),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(c){let l=[];for(let h in c){let y=c[h];delete y.metadata,l.push(y)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bo('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bo('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bo('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bo('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lm=e}};Qr.DEFAULT_UP=new de(0,1,0);var It=class extends Qr{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ab={type:"move"},au=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new de,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new de),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new de,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new de,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,c=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let T of e.hand.values()){let f=t.getJointPose(T,i),m=this._getHandJoint(h,T);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let y=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],p=y.position.distanceTo(g.position),x=.02,v=.005;h.inputState.pinching&&p>x+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=x-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Ab)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Kx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},go={h:0,s:0,l:0},Ul={h:0,s:0,l:0};function Dm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var yi=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ui.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ui.workingColorSpace){return this.r=e,this.g=t,this.b=i,ui.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ui.workingColorSpace){if(e=mb(e,1),t=hi(t,0,1),i=hi(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Dm(o,r,e+1/3),this.g=Dm(o,r,e),this.b=Dm(o,r,e-1/3)}return ui.colorSpaceToWorking(this,s),this}setStyle(e,t=Dr){function i(r){r!==void 0&&parseFloat(r)<1&&Vn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Vn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Vn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dr){let i=Kx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Vn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}copyLinearToSRGB(e){return this.r=nu(e.r),this.g=nu(e.g),this.b=nu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dr){return ui.workingToColorSpace(Ks.copy(this),e),Math.round(hi(Ks.r*255,0,255))*65536+Math.round(hi(Ks.g*255,0,255))*256+Math.round(hi(Ks.b*255,0,255))}getHexString(e=Dr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ui.workingColorSpace){ui.workingToColorSpace(Ks.copy(this),t);let i=Ks.r,s=Ks.g,r=Ks.b,o=Math.max(i,s,r),c=Math.min(i,s,r),l,h,y=(c+o)/2;if(c===o)l=0,h=0;else{let g=o-c;switch(h=y<=.5?g/(o+c):g/(2-o-c),o){case i:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-i)/g+2;break;case r:l=(i-s)/g+4;break}l/=6}return e.h=l,e.s=h,e.l=y,e}getRGB(e,t=ui.workingColorSpace){return ui.workingToColorSpace(Ks.copy(this),t),e.r=Ks.r,e.g=Ks.g,e.b=Ks.b,e}getStyle(e=Dr){ui.workingToColorSpace(Ks.copy(this),e);let t=Ks.r,i=Ks.g,s=Ks.b;return e!==Dr?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(go),this.setHSL(go.h+e,go.s+t,go.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(go),e.getHSL(Ul),go.s===0&&(go.h=Ul.h),Ul.s===0&&(Ul.h=go.h);let i=Em(go.h,Ul.h,t),s=Em(go.s,Ul.s,t),r=Em(go.l,Ul.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ks=new yi;yi.NAMES=Kx;var _a=class extends Qr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ts,this.environmentIntensity=1,this.environmentRotation=new Ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yo=new de,ma=new de,Nm=new de,ga=new de,Gc=new de,Xc=new de,nx=new de,km=new de,Um=new de,Om=new de,Fm=new Pi,zm=new Pi,Bm=new Pi,mh=class n{constructor(e=new de,t=new de,i=new de){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yo.subVectors(e,t),s.cross(yo);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){yo.subVectors(s,t),ma.subVectors(i,t),Nm.subVectors(e,t);let o=yo.dot(yo),c=yo.dot(ma),l=yo.dot(Nm),h=ma.dot(ma),y=ma.dot(Nm),g=o*h-c*c;if(g===0)return r.set(0,0,0),null;let p=1/g,x=(h*l-c*y)*p,v=(o*y-c*l)*p;return r.set(1-x-v,v,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ga)===null?!1:ga.x>=0&&ga.y>=0&&ga.x+ga.y<=1}static getInterpolation(e,t,i,s,r,o,c,l){return this.getBarycoord(e,t,i,s,ga)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ga.x),l.addScaledVector(o,ga.y),l.addScaledVector(c,ga.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Fm.setScalar(0),zm.setScalar(0),Bm.setScalar(0),Fm.fromBufferAttribute(e,t),zm.fromBufferAttribute(e,i),Bm.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fm,r.x),o.addScaledVector(zm,r.y),o.addScaledVector(Bm,r.z),o}static isFrontFacing(e,t,i,s){return yo.subVectors(i,t),ma.subVectors(e,t),yo.cross(ma).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yo.subVectors(this.c,this.b),ma.subVectors(this.a,this.b),yo.cross(ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,c;Gc.subVectors(s,i),Xc.subVectors(r,i),km.subVectors(e,i);let l=Gc.dot(km),h=Xc.dot(km);if(l<=0&&h<=0)return t.copy(i);Um.subVectors(e,s);let y=Gc.dot(Um),g=Xc.dot(Um);if(y>=0&&g<=y)return t.copy(s);let p=l*g-y*h;if(p<=0&&l>=0&&y<=0&&l-y>0)return o=l/(l-y),t.copy(i).addScaledVector(Gc,o);Om.subVectors(e,r);let x=Gc.dot(Om),v=Xc.dot(Om);if(v>=0&&x<=v)return t.copy(r);let T=x*h-l*v;if(T<=0&&h>=0&&v<=0)return c=h/(h-v),t.copy(i).addScaledVector(Xc,c);let f=y*v-x*g;if(f<=0&&g-y>=0&&x-v>=0)return nx.subVectors(r,s),c=(g-y)/(g-y+(x-v)),t.copy(s).addScaledVector(nx,c);let m=1/(f+T+p);return o=T*m,c=p*m,t.copy(i).addScaledVector(Gc,o).addScaledVector(Xc,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eo=class{constructor(e=new de(1/0,1/0,1/0),t=new de(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,xo):xo.fromBufferAttribute(r,o),xo.applyMatrix4(e.matrixWorld),this.expandByPoint(xo);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),id.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),id.copy(i.boundingBox)),id.applyMatrix4(e.matrixWorld),this.union(id)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xo),xo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(rh),sd.subVectors(this.max,rh),Yc.subVectors(e.a,rh),$c.subVectors(e.b,rh),Jc.subVectors(e.c,rh),!Hm(Rb,Yc,$c,Jc,sd)))return!1;Qa.subVectors($c,Yc),el.subVectors(Jc,$c),Ol.subVectors(Yc,Jc);let t=[0,-Qa.z,Qa.y,0,-el.z,el.y,0,-Ol.z,Ol.y,Qa.z,0,-Qa.x,el.z,0,-el.x,Ol.z,0,-Ol.x,-Qa.y,Qa.x,0,-el.y,el.x,0,-Ol.y,Ol.x,0];return Hm(t,Yc,$c,Jc,sd)?(rd.crossVectors(Qa,el),t=[rd.x,rd.y,rd.z],Hm(t,Yc,$c,Jc,sd)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ya),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ya=[new de,new de,new de,new de,new de,new de,new de,new de],xo=new de,id=new eo,Yc=new de,$c=new de,Jc=new de,Qa=new de,el=new de,Ol=new de,rh=new de,sd=new de,rd=new de,Fl=new de,Rb=[1,0,0,0,1,0,0,0,1];function Hm(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fl.fromArray(n,r);let c=s.x*Math.abs(Fl.x)+s.y*Math.abs(Fl.y)+s.z*Math.abs(Fl.z),l=e.dot(Fl),h=t.dot(Fl),y=i.dot(Fl);if(Math.max(-Math.max(l,h,y),Math.min(l,h,y))>c)return!1}return!0}var ys=new de,od=new ti,Cb=0,wi=class extends Vo{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xx,this.updateRanges=[],this.gpuType=Or,this.version=0,this._normalizationScale=e!==void 0?Ag(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)od.fromBufferAttribute(this,t),od.applyMatrix3(e),this.setXY(t,od.x,od.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix3(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix4(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.applyNormalMatrix(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.transformDirection(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gb(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yb(e,this.array)}};var gh=class extends wi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var yh=class extends wi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var hs=class extends wi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ib=new eo,oh=new de,Vm=new de,il=class{constructor(e=new de,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ib.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oh.subVectors(e,this.center);let t=oh.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(oh,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oh.copy(e.center).add(Vm)),this.expandByPoint(oh.copy(e.center).sub(Vm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pb=0,Kr=new $n,Wm=new Qr,Zc=new de,Lr=new eo,ah=new eo,Oo=new de,ad=new de,ld=new de,Zi=class n extends Vo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=Fh(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fb(e)?yh:gh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xn().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kr.makeRotationFromQuaternion(e),this.applyMatrix4(Kr),this}rotateX(e){return Kr.makeRotationX(e),this.applyMatrix4(Kr),this}rotateY(e){return Kr.makeRotationY(e),this.applyMatrix4(Kr),this}rotateZ(e){return Kr.makeRotationZ(e),this.applyMatrix4(Kr),this}translate(e,t,i){return Kr.makeTranslation(e,t,i),this.applyMatrix4(Kr),this}scale(e,t,i){return Kr.makeScale(e,t,i),this.applyMatrix4(Kr),this}lookAt(e){return Wm.lookAt(e),Wm.updateMatrix(),this.applyMatrix4(Wm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zc).negate(),this.translate(Zc.x,Zc.y,Zc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new hs(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Vn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new eo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new de(-1/0,-1/0,-1/0),new de(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Lr.setFromBufferAttribute(r),this.morphTargetsRelative?(ad.addVectors(this.boundingBox.min,Lr.min),ld.addVectors(this.boundingBox.max,Lr.max),this.boundingBox.expandByPoint(ad),this.boundingBox.expandByPoint(ld)):(this.boundingBox.expandByPoint(Lr.min),this.boundingBox.expandByPoint(Lr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new il);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new de,1/0);return}if(e){let i=this.boundingSphere.center;if(Lr.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let c=t[r];ah.setFromBufferAttribute(c),this.morphTargetsRelative?(ad.addVectors(Lr.min,ah.min),ld.addVectors(Lr.max,ah.max),Lr.expandByPoint(ad),Lr.expandByPoint(ld)):(Lr.expandByPoint(ah.min),Lr.expandByPoint(ah.max))}Lr.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Oo.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Oo));if(t)for(let r=0,o=t.length;r<o;r++){let c=t[r],l=this.morphTargetsRelative;for(let h=0,y=c.count;h<y;h++)Oo.fromBufferAttribute(c,h),l&&(Zc.fromBufferAttribute(e,h),Oo.add(Zc)),s=Math.max(s,i.distanceToSquared(Oo))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new wi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let c=[],l=[],h=new Uint8Array(i.count);for(let D=0;D<i.count;D++)c[D]=new de,l[D]=new de;let y=new de,g=new de,p=new de,x=new ti,v=new ti,T=new ti,f=new de,m=new de;function _(D,R,C){h[D]=h[R]=h[C]=1,y.fromBufferAttribute(i,D),g.fromBufferAttribute(i,R),p.fromBufferAttribute(i,C),x.fromBufferAttribute(r,D),v.fromBufferAttribute(r,R),T.fromBufferAttribute(r,C),g.sub(y),p.sub(y),v.sub(x),T.sub(x);let k=1/(v.x*T.y-T.x*v.y);isFinite(k)&&(f.copy(g).multiplyScalar(T.y).addScaledVector(p,-v.y).multiplyScalar(k),m.copy(p).multiplyScalar(v.x).addScaledVector(g,-T.x).multiplyScalar(k),c[D].add(f),c[R].add(f),c[C].add(f),l[D].add(m),l[R].add(m),l[C].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,R=E.length;D<R;++D){let C=E[D],k=C.start,L=C.count;for(let I=k,F=Math.min(e.count,k+L);I<F;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new de,A=new de,S=new de,d=new de;function w(D){S.fromBufferAttribute(s,D),d.copy(S);let R=c[D];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(d.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(d,M).normalize()),A.crossVectors(d,R);let k=A.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,k)}for(let D=0,R=i.count;D<R;++D)h[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new wi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let s=new de,r=new de,o=new de,c=new de,l=new de,h=new de,y=new de,g=new de;if(e)for(let p=0,x=e.count;p<x;p+=3){let v=e.getX(p+0),T=e.getX(p+1),f=e.getX(p+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,T),o.fromBufferAttribute(t,f),y.subVectors(o,r),g.subVectors(s,r),y.cross(g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,f),c.add(y),l.add(y),h.add(y),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(T,l.x,l.y,l.z),i.setXYZ(f,h.x,h.y,h.z)}else for(let p=0,x=t.count;p<x;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),y.subVectors(o,r),g.subVectors(s,r),y.cross(g),i.setXYZ(p+0,y.x,y.y,y.z),i.setXYZ(p+1,y.x,y.y,y.z),i.setXYZ(p+2,y.x,y.y,y.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Oo.fromBufferAttribute(e,t),Oo.normalize(),e.setXYZ(t,Oo.x,Oo.y,Oo.z)}toNonIndexed(){function e(c,l){let h=c.array,y=c.itemSize,g=c.normalized,p=new h.constructor(l.length*y),x=0,v=0;for(let T=0,f=l.length;T<f;T++){c.isInterleavedBufferAttribute?x=l[T]*c.data.stride+c.offset:x=l[T]*y;for(let m=0;m<y;m++)p[v++]=h[x++]}return new wi(p,y,g)}if(this.index===null)return Vn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let c in s){let l=s[c],h=e(l,i);t.setAttribute(c,h)}let r=this.morphAttributes;for(let c in r){let l=[],h=r[c];for(let y=0,g=h.length;y<g;y++){let p=h[y],x=e(p,i);l.push(x)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,l=o.length;c<l;c++){let h=o[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],y=[];for(let g=0,p=h.length;g<p;g++){let x=h[g];y.push(x.toJSON(e.data))}y.length>0&&(s[l]=y,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let y=s[h];this.setAttribute(h,y.clone(t))}let r=e.morphAttributes;for(let h in r){let y=[],g=r[h];for(let p=0,x=g.length;p<x;p++)y.push(g[p].clone(t));this.morphAttributes[h]=y}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,y=o.length;h<y;h++){let g=o[h];this.addGroup(g.start,g.count,g.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qm=new de,Lb=new de,Db=new Xn,vo=class{constructor(e=new de(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=qm.subVectors(i,t).cross(Lb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(qm),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Db.getNormalMatrix(e),s=this.coplanarPoint(qm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nb=0,Vl=class extends Vo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nb++}),this.uuid=Fh(),this.name="",this.type="Material",this.blending=fu,this.side=al,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ig,this.blendDst=sg,this.blendEquation=Xl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yi(0,0,0),this.blendAlpha=0,this.depthFunc=iu,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rd,this.stencilZFail=Rd,this.stencilZPass=Rd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Vn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Vn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let c in r){let l=r[c];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vo().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ti().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ti().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xa=new de,Gm=new de,cd=new de,ud=new de,Wd=class{constructor(e=new de,t=new de(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xa.copy(this.origin).addScaledVector(this.direction,t),xa.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Gm.copy(e).add(t).multiplyScalar(.5),cd.copy(t).sub(e).normalize(),ud.copy(this.origin).sub(Gm);let r=e.distanceTo(t)*.5,o=-this.direction.dot(cd),c=ud.dot(this.direction),l=-ud.dot(cd),h=ud.lengthSq(),y=Math.abs(1-o*o),g,p,x,v;if(y>0)if(g=o*l-c,p=o*c-l,v=r*y,g>=0)if(p>=-v)if(p<=v){let T=1/y;g*=T,p*=T,x=g*(g+o*p+2*c)+p*(o*g+p+2*l)+h}else p=r,g=Math.max(0,-(o*p+c)),x=-g*g+p*(p+2*l)+h;else p=-r,g=Math.max(0,-(o*p+c)),x=-g*g+p*(p+2*l)+h;else p<=-v?(g=Math.max(0,-(-o*r+c)),p=g>0?-r:Math.min(Math.max(-r,-l),r),x=-g*g+p*(p+2*l)+h):p<=v?(g=0,p=Math.min(Math.max(-r,-l),r),x=p*(p+2*l)+h):(g=Math.max(0,-(o*r+c)),p=g>0?r:Math.min(Math.max(-r,-l),r),x=-g*g+p*(p+2*l)+h);else p=o>0?-r:r,g=Math.max(0,-(o*p+c)),x=-g*g+p*(p+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Gm).addScaledVector(cd,p),x}intersectSphere(e,t){if(e.radius<0)return null;xa.subVectors(e.center,this.origin);let i=xa.dot(this.direction),s=xa.dot(xa)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=i-o,l=i+o;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,c,l,h=1/this.direction.x,y=1/this.direction.y,g=1/this.direction.z,p=this.origin;return h>=0?(i=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(i=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),y>=0?(r=(e.min.y-p.y)*y,o=(e.max.y-p.y)*y):(r=(e.max.y-p.y)*y,o=(e.min.y-p.y)*y),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),g>=0?(c=(e.min.z-p.z)*g,l=(e.max.z-p.z)*g):(c=(e.max.z-p.z)*g,l=(e.min.z-p.z)*g),i>l||c>s)||((c>i||i!==i)&&(i=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,xa)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,c=this.direction,l=c.x,h=c.y,y=c.z,g=e.x-o.x,p=e.y-o.y,x=e.z-o.z,v=t.x-o.x,T=t.y-o.y,f=t.z-o.z,m=i.x-o.x,_=i.y-o.y,E=i.z-o.z,M=Math.abs(l),A=Math.abs(h),S=Math.abs(y),d,w,D,R,C,k,L,I,F,Y,B,q;if(M>=A&&M>=S?(D=l,k=g,F=v,q=m,l>=0?(d=h,w=y,R=p,C=x,L=T,I=f,Y=_,B=E):(d=y,w=h,R=x,C=p,L=f,I=T,Y=E,B=_)):A>=S?(D=h,k=p,F=T,q=_,h>=0?(d=y,w=l,R=x,C=g,L=f,I=v,Y=E,B=m):(d=l,w=y,R=g,C=x,L=v,I=f,Y=m,B=E)):(D=y,k=x,F=f,q=E,y>=0?(d=l,w=h,R=g,C=p,L=v,I=T,Y=m,B=_):(d=h,w=l,R=p,C=g,L=T,I=v,Y=_,B=m)),D===0)return null;let H=d/D,P=w/D,J=1/D,V=R-H*k,X=C-P*k,$=L-H*F,re=I-P*F,ue=Y-H*q,u=B-P*q,te=ue*re-u*$,He=V*u-X*ue,Je=$*X-re*V;if(s){if(te<0||He<0||Je<0)return null}else if((te<0||He<0||Je<0)&&(te>0||He>0||Je>0))return null;let Ze=te+He+Je;if(Ze===0)return null;let _t=J*(te*k+He*F+Je*q);return(Ze>0?_t<0:_t>0)?null:this.at(_t/Ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qd=class extends Vl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yi(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=rg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ix=new $n,zl=new Wd,hd=new il,sx=new de,fd=new de,dd=new de,pd=new de,rx=new de,ox=new de,ax=new de,md=new ti,gd=new ti,yd=new ti,Xm=new Pi,xd=new Pi,lx=new de,vd=new de,xt=class extends Qr{constructor(e=new Zi,t=new qd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],c=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){xd.setScalar(0);for(let h=0,y=o.length;h<y;h++){let g=l[h];g!==0&&(Xm.fromBufferAttribute(o[h],t),c?xd.addScaledVector(Xm,g):xd.addScaledVector(Xm.sub(i),g))}i.add(xd)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hd.copy(i.boundingSphere),hd.applyMatrix4(r),zl.copy(e.ray).recast(e.near),!(hd.containsPoint(zl.origin)===!1&&(zl.intersectSphere(hd,sx)===null||zl.origin.distanceToSquared(sx)>(e.far-e.near)**2))&&(ix.copy(r).invert(),zl.copy(e.ray).applyMatrix4(ix),!(i.boundingBox!==null&&zl.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zl)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,c=r.index,l=r.attributes.position,h=r.attributes.uv,y=r.attributes.uv1,g=r.attributes.normal,p=r.groups,x=r.drawRange;if(c!==null)if(Array.isArray(o))for(let v=0,T=p.length;v<T;v++){let f=p[v],m=o[f.materialIndex],_=Math.max(f.start,x.start),E=Math.min(c.count,Math.min(f.start+f.count,x.start+x.count));for(let M=_,A=E;M<A;M+=3){let S=c.getX(M),d=c.getX(M+1),w=c.getX(M+2);s=_d(this,m,e,i,h,y,g,S,d,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let v=Math.max(0,x.start),T=Math.min(c.count,x.start+x.count);for(let f=v,m=T;f<m;f+=3){let _=c.getX(f),E=c.getX(f+1),M=c.getX(f+2);s=_d(this,o,e,i,h,y,g,_,E,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,T=p.length;v<T;v++){let f=p[v],m=o[f.materialIndex],_=Math.max(f.start,x.start),E=Math.min(l.count,Math.min(f.start+f.count,x.start+x.count));for(let M=_,A=E;M<A;M+=3){let S=M,d=M+1,w=M+2;s=_d(this,m,e,i,h,y,g,S,d,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let v=Math.max(0,x.start),T=Math.min(l.count,x.start+x.count);for(let f=v,m=T;f<m;f+=3){let _=f,E=f+1,M=f+2;s=_d(this,o,e,i,h,y,g,_,E,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function kb(n,e,t,i,s,r,o,c){let l;if(e.side===Gs?l=i.intersectTriangle(o,r,s,!0,c):l=i.intersectTriangle(s,r,o,e.side===al,c),l===null)return null;vd.copy(c),vd.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(vd);return h<t.near||h>t.far?null:{distance:h,point:vd.clone(),object:n}}function _d(n,e,t,i,s,r,o,c,l,h){n.getVertexAttribute("position",c,fd),n.getVertexAttribute("position",l,dd),n.getVertexAttribute("position",h,pd);let y=kb(n,e,t,i,fd,dd,pd,lx);if(y){let g=new de;mh.getBarycoord(lx,fd,dd,pd,g),s&&(n.getVertexAttribute("uv",c,md),n.getVertexAttribute("uv",l,gd),n.getVertexAttribute("uv",h,yd),y.uv=new ti().addScaledVector(md,g.x).addScaledVector(gd,g.y).addScaledVector(yd,g.z)),r&&(n.getVertexAttribute("uv1",c,md),n.getVertexAttribute("uv1",l,gd),n.getVertexAttribute("uv1",h,yd),y.uv1=new ti().addScaledVector(md,g.x).addScaledVector(gd,g.y).addScaledVector(yd,g.z)),o&&(n.getVertexAttribute("normal",c,rx),n.getVertexAttribute("normal",l,ox),n.getVertexAttribute("normal",h,ax),y.normal=new de().addScaledVector(rx,g.x).addScaledVector(ox,g.y).addScaledVector(ax,g.z),y.normal.dot(i.direction)>0&&y.normal.multiplyScalar(-1));let p={a:c,b:l,c:h,normal:new de,materialIndex:0};mh.getNormal(fd,dd,pd,p.normal),y.face=p,y.barycoord=g}return y}var Nr=class extends ur{constructor(e=null,t=1,i=1,s,r,o,c,l,h=Oi,y=Oi,g,p){super(null,o,c,l,h,y,s,r,g,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wl=class extends wi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Kc=new $n,cx=new $n,bd=[],ux=new eo,Ub=new $n,lh=new xt,ch=new il,xs=class extends xt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ub)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new eo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Kc),ux.copy(e.boundingBox).applyMatrix4(Kc),this.boundingBox.union(ux)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new il),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Kc),ch.copy(e.boundingSphere).applyMatrix4(Kc),this.boundingSphere.union(ch)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let c=0;c<i.length;c++)i[c]=s[o+c]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(lh.geometry=this.geometry,lh.material=this.material,lh.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ch.copy(this.boundingSphere),ch.applyMatrix4(i),e.ray.intersectsSphere(ch)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kc),cx.multiplyMatrices(i,Kc),lh.matrixWorld=cx,lh.raycast(e,bd);for(let o=0,c=bd.length;o<c;o++){let l=bd[o];l.instanceId=r,l.object=this,t.push(l)}bd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Nr(new Float32Array(s*this.count),s,this.count,pu,Or));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let c=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=c,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bl=new il,Ob=new ti(.5,.5),wd=new de,ql=class{constructor(e=new vo,t=new vo,i=new vo,s=new vo,r=new vo,o=new vo){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jr,i=!1){let s=this.planes,r=e.elements,o=r[0],c=r[1],l=r[2],h=r[3],y=r[4],g=r[5],p=r[6],x=r[7],v=r[8],T=r[9],f=r[10],m=r[11],_=r[12],E=r[13],M=r[14],A=r[15];if(s[0].setComponents(h-o,x-y,m-v,A-_).normalize(),s[1].setComponents(h+o,x+y,m+v,A+_).normalize(),s[2].setComponents(h+c,x+g,m+T,A+E).normalize(),s[3].setComponents(h-c,x-g,m-T,A-E).normalize(),i)s[4].setComponents(l,p,f,M).normalize(),s[5].setComponents(h-l,x-p,m-f,A-M).normalize();else if(s[4].setComponents(h-l,x-p,m-f,A-M).normalize(),t===jr)s[5].setComponents(h+l,x+p,m+f,A+M).normalize();else if(t===fh)s[5].setComponents(l,p,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bl)}intersectsSprite(e){Bl.center.set(0,0,0);let t=Ob.distanceTo(e.center);return Bl.radius=.7071067811865476+t,Bl.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bl)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(wd.x=s.normal.x>0?e.max.x:e.min.x,wd.y=s.normal.y>0?e.max.y:e.min.y,wd.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hx=new $n,Gd=class n{constructor(){this.coordinateSystem=jr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ql),i[s].setFromProjectionMatrix(hx,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ql),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var xh=class extends ur{constructor(e=[],t=wa,i,s,r,o,c,l,h,y){super(e,t,i,s,r,o,c,l,h,y),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ba=class extends ur{constructor(e,t,i=_o,s,r,o,c=Oi,l=Oi,h,y=Ho,g=1){if(y!==Ho&&y!==qo)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:g};super(p,s,r,o,c,l,y,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ou(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vh=class extends ba{constructor(e,t=_o,i=wa,s,r,o=Oi,c=Oi,l,h=Ho){let y={width:e,height:e,depth:1},g=[y,y,y,y,y,y];super(e,e,t,i,s,r,o,c,l,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_h=class extends ur{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lu=class n extends Zi{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],y=[],g=[],p=0,x=0;v("z","y","x",-1,-1,i,t,e,o,r,0),v("z","y","x",1,-1,i,t,-e,o,r,1),v("x","z","y",1,1,e,i,t,s,o,2),v("x","z","y",1,-1,e,i,-t,s,o,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new hs(h,3)),this.setAttribute("normal",new hs(y,3)),this.setAttribute("uv",new hs(g,2));function v(T,f,m,_,E,M,A,S,d,w,D){let R=M/d,C=A/w,k=M/2,L=A/2,I=S/2,F=d+1,Y=w+1,B=0,q=0,H=new de;for(let P=0;P<Y;P++){let J=P*C-L;for(let V=0;V<F;V++){let X=V*R-k;H[T]=X*_,H[f]=J*E,H[m]=I,h.push(H.x,H.y,H.z),H[T]=0,H[f]=0,H[m]=S>0?1:-1,y.push(H.x,H.y,H.z),g.push(V/d),g.push(1-P/w),B+=1}}for(let P=0;P<w;P++)for(let J=0;J<d;J++){let V=p+J+F*P,X=p+J+F*(P+1),$=p+(J+1)+F*(P+1),re=p+(J+1)+F*P;l.push(V,X,re),l.push(X,$,re),q+=6}c.addGroup(x,q,D),x+=q,p+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var bh=class n extends Zi{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],c=[],l=[],h=new de,y=new ti;o.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let g=0,p=3;g<=t;g++,p+=3){let x=i+g/t*s;h.x=e*Math.cos(x),h.y=e*Math.sin(x),o.push(h.x,h.y,h.z),c.push(0,0,1),y.x=(o[p]/e+1)/2,y.y=(o[p+1]/e+1)/2,l.push(y.x,y.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new hs(o,3)),this.setAttribute("normal",new hs(c,3)),this.setAttribute("uv",new hs(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Xd=class n extends Zi{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];c(s),h(i),y(),this.setAttribute("position",new hs(r,3)),this.setAttribute("normal",new hs(r.slice(),3)),this.setAttribute("uv",new hs(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(_){let E=new de,M=new de,A=new de;for(let S=0;S<t.length;S+=3)x(t[S+0],E),x(t[S+1],M),x(t[S+2],A),l(E,M,A,_)}function l(_,E,M,A){let S=A+1,d=[];for(let w=0;w<=S;w++){d[w]=[];let D=_.clone().lerp(M,w/S),R=E.clone().lerp(M,w/S),C=S-w;for(let k=0;k<=C;k++)k===0&&w===S?d[w][k]=D:d[w][k]=D.clone().lerp(R,k/C)}for(let w=0;w<S;w++)for(let D=0;D<2*(S-w)-1;D++){let R=Math.floor(D/2);D%2===0?(p(d[w][R+1]),p(d[w+1][R]),p(d[w][R])):(p(d[w][R+1]),p(d[w+1][R+1]),p(d[w+1][R]))}}function h(_){let E=new de;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(_),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function y(){let _=new de;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let M=f(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;o.push(M,1-A)}v(),g()}function g(){for(let _=0;_<o.length;_+=6){let E=o[_+0],M=o[_+2],A=o[_+4],S=Math.max(E,M,A),d=Math.min(E,M,A);S>.9&&d<.1&&(E<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function x(_,E){let M=_*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function v(){let _=new de,E=new de,M=new de,A=new de,S=new ti,d=new ti,w=new ti;for(let D=0,R=0;D<r.length;D+=9,R+=6){_.set(r[D+0],r[D+1],r[D+2]),E.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),S.set(o[R+0],o[R+1]),d.set(o[R+2],o[R+3]),w.set(o[R+4],o[R+5]),A.copy(_).add(E).add(M).divideScalar(3);let C=f(A);T(S,R+0,_,C),T(d,R+2,E,C),T(w,R+4,M,C)}}function T(_,E,M,A){A<0&&_.x===1&&(o[E]=_.x-1),M.x===0&&M.z===0&&(o[E]=A/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var wh=class n extends Xd{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Yi=class n extends Zi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,c=Math.floor(i),l=Math.floor(s),h=c+1,y=l+1,g=e/c,p=t/l,x=[],v=[],T=[],f=[];for(let m=0;m<y;m++){let _=m*p-o;for(let E=0;E<h;E++){let M=E*g-r;v.push(M,-_,0),T.push(0,0,1),f.push(E/c),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<c;_++){let E=_+h*m,M=_+h*(m+1),A=_+1+h*(m+1),S=_+1+h*m;x.push(E,M,S),x.push(M,A,S)}this.setIndex(x),this.setAttribute("position",new hs(v,3)),this.setAttribute("normal",new hs(T,3)),this.setAttribute("uv",new hs(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Sh=class n extends Zi{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+c,Math.PI),h=0,y=[],g=new de,p=new de,x=[],v=[],T=[],f=[];for(let m=0;m<=i;m++){let _=[],E=m/i,M=o+E*c,A=e*Math.cos(M),S=Math.sqrt(e*e-A*A),d=0;m===0&&o===0?d=.5/t:m===i&&l===Math.PI&&(d=-.5/t);for(let w=0;w<=t;w++){let D=w/t,R=s+D*r;g.x=-S*Math.cos(R),g.y=A,g.z=S*Math.sin(R),v.push(g.x,g.y,g.z),p.copy(g).normalize(),T.push(p.x,p.y,p.z),f.push(D+d,1-E),_.push(h++)}y.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let E=y[m][_+1],M=y[m][_],A=y[m+1][_],S=y[m+1][_+1];(m!==0||o>0)&&x.push(E,M,S),(m!==i-1||l<Math.PI)&&x.push(M,A,S)}this.setIndex(x),this.setAttribute("position",new hs(v,3)),this.setAttribute("normal",new hs(T,3)),this.setAttribute("uv",new hs(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function $l(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(fx(s))s.isRenderTargetTexture?(Vn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(fx(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function js(n){let e={};for(let t=0;t<n.length;t++){let i=$l(n[t]);for(let s in i)e[s]=i[s]}return e}function fx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Fb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Rg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ui.workingColorSpace}var jx={clone:$l,merge:js},zb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fs=class extends Vl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zb,this.fragmentShader=Bb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$l(e.uniforms),this.uniformsGroups=Fb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new yi().setHex(s.value);break;case"v2":this.uniforms[i].value=new ti().fromArray(s.value);break;case"v3":this.uniforms[i].value=new de().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pi().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xn().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $n().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yd=class extends fs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $d=class extends Vl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jd=class extends Vl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Sd(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var sl=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let c=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(i=2,r=c);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let c=i+o>>>1;e<t[c]?o=c:i=c+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zd=class extends sl{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$m,endingEnd:$m}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,c=s[r],l=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case Jm:r=e,c=2*t-i;break;case Zm:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jm:o=e,l=2*i-t;break;case Zm:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let h=(i-t)*.5,y=this.valueSize;this._weightPrev=h/(t-c),this._weightNext=h/(l-i),this._offsetPrev=r*y,this._offsetNext=o*y}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,y=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,x=this._weightNext,v=(i-t)/(s-t),T=v*v,f=T*v,m=-p*f+2*p*T-p*v,_=(1+p)*f+(-1.5-2*p)*T+(-.5+p)*v+1,E=(-1-x)*f+(1.5+x)*T+.5*v,M=x*f-x*T;for(let A=0;A!==c;++A)r[A]=m*o[y+A]+_*o[h+A]+E*o[l+A]+M*o[g+A];return r}},Kd=class extends sl{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,y=(i-t)/(s-t),g=1-y;for(let p=0;p!==c;++p)r[p]=o[h+p]*g+o[l+p]*y;return r}},jd=class extends sl{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qd=class extends sl{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,y=this.inTangents,g=this.outTangents;if(!y||!g){let v=(i-t)/(s-t),T=1-v;for(let f=0;f!==c;++f)r[f]=o[h+f]*T+o[l+f]*v;return r}let p=c*2,x=e-1;for(let v=0;v!==c;++v){let T=o[h+v],f=o[l+v],m=x*p+v*2,_=g[m],E=g[m+1],M=e*p+v*2,A=y[M],S=y[M+1],d=Vb(i,t,_,A,s);r[v]=Qx(d,T,E,S,f)}return r}};function Qx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Hb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Vb(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let c=Qx(r,e,t,i,s)-n;if(Math.abs(c)<1e-10)break;let l=Hb(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-c/l))}return r}var kr=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jc(t,this.TimeBufferType),this.values=jc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:jc(e.times,Array),values:jc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Sd(e.settings)&&(i.settings={inTangents:jc(e.settings.inTangents,Array),outTangents:jc(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new jd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case uh:t=this.InterpolantFactoryMethodDiscrete;break;case Fd:t=this.InterpolantFactoryMethodLinear;break;case Ad:t=this.InterpolantFactoryMethodSmooth;break;case Ym:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vn("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uh;case this.InterpolantFactoryMethodLinear:return Fd;case this.InterpolantFactoryMethodSmooth:return Ad;case this.InterpolantFactoryMethodBezier:return Ym}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Sd(this.settings)&&(dx(this.settings.inTangents,e),dx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Sd(this.settings)&&(px(this.settings.inTangents,e),px(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fn("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Fn("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==r;c++){let l=i[c];if(typeof l=="number"&&isNaN(l)){Fn("KeyframeTrack: Time is not a valid number.",this,c,l),e=!1;break}if(o!==null&&o>l){Fn("KeyframeTrack: Out of order keys.",this,c,l,o),e=!1;break}o=l}if(s!==void 0&&pb(s))for(let c=0,l=s.length;c!==l;++c){let h=s[c];if(isNaN(h)){Fn("KeyframeTrack: Value is not a valid number.",this,c,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ad,r=e.length-1,o=1;for(let c=1;c<r;++c){let l=!1,h=e[c],y=e[c+1];if(h!==y&&(c!==1||h!==e[0]))if(s)l=!0;else{let g=c*i,p=g-i,x=g+i;for(let v=0;v!==i;++v){let T=t[g+v];if(T!==t[p+v]||T!==t[x+v]){l=!0;break}}}if(l){if(c!==o){e[o]=e[c];let g=c*i,p=o*i;for(let x=0;x!==i;++x)t[p+x]=t[g+x]}++o}}if(r>0){e[o]=e[r];for(let c=r*i,l=o*i,h=0;h!==i;++h)t[l+h]=t[c+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function dx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function px(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}kr.prototype.ValueTypeName="";kr.prototype.TimeBufferType=Float32Array;kr.prototype.ValueBufferType=Float32Array;kr.prototype.DefaultInterpolation=Fd;var rl=class extends kr{constructor(e,t,i){super(e,t,i)}};rl.prototype.ValueTypeName="bool";rl.prototype.ValueBufferType=Array;rl.prototype.DefaultInterpolation=uh;rl.prototype.InterpolantFactoryMethodLinear=void 0;rl.prototype.InterpolantFactoryMethodSmooth=void 0;var e0=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}};e0.prototype.ValueTypeName="color";var t0=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}};t0.prototype.ValueTypeName="number";var n0=class extends sl{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=(i-t)/(s-t),h=e*c;for(let y=h+c;h!==y;h+=4)oi.slerpFlat(r,0,o,h-c,o,h,l);return r}},Mh=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new n0(this.times,this.values,this.getValueSize(),e)}};Mh.prototype.ValueTypeName="quaternion";Mh.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends kr{constructor(e,t,i){super(e,t,i)}};ol.prototype.ValueTypeName="string";ol.prototype.ValueBufferType=Array;ol.prototype.DefaultInterpolation=uh;ol.prototype.InterpolantFactoryMethodLinear=void 0;ol.prototype.InterpolantFactoryMethodSmooth=void 0;var i0=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}};i0.prototype.ValueTypeName="vector";var Cd={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(mx(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!mx(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function mx(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var s0=class{constructor(e,t,i){let s=this,r=!1,o=0,c=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(y){c++,r===!1&&s.onStart!==void 0&&s.onStart(y,o,c),r=!0},this.itemEnd=function(y){o++,s.onProgress!==void 0&&s.onProgress(y,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(y){s.onError!==void 0&&s.onError(y)},this.resolveURL=function(y){return y=y.normalize("NFC"),l?l(y):y},this.setURLModifier=function(y){return l=y,this},this.addHandler=function(y,g){return h.push(y,g),this},this.removeHandler=function(y){let g=h.indexOf(y);return g!==-1&&h.splice(g,2),this},this.getHandler=function(y){for(let g=0,p=h.length;g<p;g+=2){let x=h[g],v=h[g+1];if(x.global&&(x.lastIndex=0),x.test(y))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ev=new s0,cu=class{constructor(e){this.manager=e!==void 0?e:ev,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qc=new WeakMap,r0=class extends cu{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Cd.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let g=Qc.get(o);g===void 0&&(g=[],Qc.set(o,g)),g.push({onLoad:t,onError:s})}return o}let c=su("img");function l(){y(),t&&t(this);let g=Qc.get(this)||[];for(let p=0;p<g.length;p++){let x=g[p];x.onLoad&&x.onLoad(this)}Qc.delete(this),r.manager.itemEnd(e)}function h(g){y(),s&&s(g),Cd.remove(`image:${e}`);let p=Qc.get(this)||[];for(let x=0;x<p.length;x++){let v=p[x];v.onError&&v.onError(g)}Qc.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function y(){c.removeEventListener("load",l,!1),c.removeEventListener("error",h,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Cd.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Eh=class extends cu{constructor(e){super(e)}load(e,t,i,s){let r=new ur,o=new r0(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var Md=new de,Ed=new oi,Fo=new de,Th=class extends Qr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $n,this.projectionMatrix=new $n,this.projectionMatrixInverse=new $n,this.coordinateSystem=jr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Md,Ed,Fo),Fo.x===1&&Fo.y===1&&Fo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Md,Ed,Fo.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Md,Ed,Fo),Fo.x===1&&Fo.y===1&&Fo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Md,Ed,Fo.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},tl=new de,gx=new ti,yx=new ti,Es=class extends Th{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zd*2*Math.atan(Math.tan(Mm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){tl.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tl.x,tl.y).multiplyScalar(-e/tl.z),tl.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tl.x,tl.y).multiplyScalar(-e/tl.z)}getViewSize(e,t){return this.getViewBounds(e,gx,yx),t.subVectors(yx,gx)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mm*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var o0=class extends Th{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,c=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,c-=y*this.view.offsetY,l=c-y*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ah=class extends Zi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var eu=-90,tu=1,uu=class extends Qr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Es(eu,tu,e,t);s.layers=this.layers,this.add(s);let r=new Es(eu,tu,e,t);r.layers=this.layers,this.add(r);let o=new Es(eu,tu,e,t);o.layers=this.layers,this.add(o);let c=new Es(eu,tu,e,t);c.layers=this.layers,this.add(c);let l=new Es(eu,tu,e,t);l.layers=this.layers,this.add(l);let h=new Es(eu,tu,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,c,l]=t;for(let h of t)this.remove(h);if(e===jr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fh)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,l,h,y]=this.children,g=e.getRenderTarget(),p=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let T=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=T,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,y),e.setRenderTarget(g,p,x),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},a0=class extends Es{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cg="\\[\\]\\.:\\/",Wb=new RegExp("["+Cg+"]","g"),Ig="[^"+Cg+"]",qb="[^"+Cg.replace("\\.","")+"]",Gb=/((?:WC+[\/:])*)/.source.replace("WC",Ig),Xb=/(WCOD+)?/.source.replace("WCOD",qb),Yb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ig),$b=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ig),Jb=new RegExp("^"+Gb+Xb+Yb+$b+"$"),Zb=["material","materials","bones","map"],Td=["__proto__","constructor","prototype"],Km=class{constructor(e,t,i){let s=i||Ji.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ji=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wb,"")}static parseTrackName(e){let t=Jb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===t||c.uuid===t)return c;let l=i(c.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Vn("PropertyBinding: No target node found for track: "+this.path+".");return}if(Td.includes(i)||Td.includes(t.objectIndex)||Td.includes(s)||Td.includes(r)){Fn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){Fn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let y=0;y<e.length;y++)if(e[y].name===h){h=y;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Fn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){Fn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;Fn("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Fn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ji.Composite=Km;Ji.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ji.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ji.prototype.GetterByBindingType=[Ji.prototype._getValue_direct,Ji.prototype._getValue_array,Ji.prototype._getValue_arrayElement,Ji.prototype._getValue_toArray];Ji.prototype.SetterByBindingTypeAndVersioning=[[Ji.prototype._setValue_direct,Ji.prototype._setValue_direct_setNeedsUpdate,Ji.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ji.prototype._setValue_array,Ji.prototype._setValue_array_setNeedsUpdate,Ji.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ji.prototype._setValue_arrayElement,Ji.prototype._setValue_arrayElement_setNeedsUpdate,Ji.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ji.prototype._setValue_fromArray,Ji.prototype._setValue_fromArray_setNeedsUpdate,Ji.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LA=new Float32Array(1);var Ug=class Ug{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ug.prototype.isMatrix2=!0;var jm=Ug;function Pg(n,e,t,i){let s=Kb(i);switch(t){case vg:return n*e;case pu:return n*e/s.components*s.byteLength;case g0:return n*e/s.components*s.byteLength;case cl:return n*e*2/s.components*s.byteLength;case y0:return n*e*2/s.components*s.byteLength;case _g:return n*e*3/s.components*s.byteLength;case hr:return n*e*4/s.components*s.byteLength;case x0:return n*e*4/s.components*s.byteLength;case Lh:case Dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nh:case kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _0:case w0:return Math.max(n,16)*Math.max(e,8)/4;case v0:case b0:return Math.max(n,8)*Math.max(e,8)/2;case S0:case M0:case T0:case A0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case E0:case Uh:case R0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case C0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case I0:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case P0:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case L0:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case D0:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case N0:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case k0:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case U0:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case O0:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case F0:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case z0:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case B0:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case H0:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case V0:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case W0:case q0:case G0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case X0:case Y0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Oh:case $0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kb(n){switch(n){case Ur:case mg:return{byteLength:1,components:1};case du:case gg:case bo:return{byteLength:2,components:1};case p0:case m0:return{byteLength:2,components:4};case _o:case d0:case Or:return{byteLength:4,components:1};case yg:case xg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wv(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Qb(n){let e=new WeakMap;function t(l,h){let y=l.array,g=l.usage,p=y.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,y,g),l.onUploadCallback();let v;if(y instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&y instanceof Float16Array)v=n.HALF_FLOAT;else if(y instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(y instanceof Int16Array)v=n.SHORT;else if(y instanceof Uint32Array)v=n.UNSIGNED_INT;else if(y instanceof Int32Array)v=n.INT;else if(y instanceof Int8Array)v=n.BYTE;else if(y instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(y instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+y);return{buffer:x,type:v,bytesPerElement:y.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,h,y){let g=h.array,p=h.updateRanges;if(n.bindBuffer(y,l),p.length===0)n.bufferSubData(y,0,g);else{p.sort(s);let x=0;for(let v=1;v<p.length;v++){let T=p[x],f=p[v];f.start<=T.start+T.count+1?T.count=Math.max(T.count,f.start+f.count-T.start):(++x,p[x]=f)}p.length=x+1;for(let v=0,T=p.length;v<T;v++){let f=p[v];n.bufferSubData(y,f.start*g.BYTES_PER_ELEMENT,g,f.start,f.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(n.deleteBuffer(h.buffer),e.delete(l))}function c(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let y=e.get(l);if(y===void 0)e.set(l,t(l,h));else if(y.version<l.version){if(y.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(y.buffer,l,h),y.version=l.version}}return{get:r,remove:o,update:c}}var ew=`#ifdef USE_ALPHAHASH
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
#endif`,Ow=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fw=`#ifdef USE_FOG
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
#endif`,OS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FS=`float getShadowMask() {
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
}`,ii={alphahash_fragment:ew,alphahash_pars_fragment:tw,alphamap_fragment:nw,alphamap_pars_fragment:iw,alphatest_fragment:sw,alphatest_pars_fragment:rw,aomap_fragment:ow,aomap_pars_fragment:aw,batching_pars_vertex:lw,batching_vertex:cw,begin_vertex:uw,beginnormal_vertex:hw,bsdfs:fw,iridescence_fragment:dw,bumpmap_pars_fragment:pw,clipping_planes_fragment:mw,clipping_planes_pars_fragment:gw,clipping_planes_pars_vertex:yw,clipping_planes_vertex:xw,color_fragment:vw,color_pars_fragment:_w,color_pars_vertex:bw,color_vertex:ww,common:Sw,defaultnormal_vertex:Mw,displacementmap_pars_vertex:Ew,displacementmap_vertex:Tw,emissivemap_fragment:Aw,emissivemap_pars_fragment:Rw,colorspace_fragment:Cw,colorspace_pars_fragment:Iw,envmap_fragment:Pw,envmap_common_pars_fragment:Lw,envmap_pars_fragment:Dw,envmap_pars_vertex:Nw,envmap_physical_pars_fragment:Gw,envmap_vertex:kw,fog_vertex:Uw,fog_pars_vertex:Ow,fog_fragment:Fw,fog_pars_fragment:zw,gradientmap_pars_fragment:Bw,lightmap_pars_fragment:Hw,lights_lambert_fragment:Vw,lights_lambert_pars_fragment:Ww,lights_pars_begin:qw,lights_toon_fragment:Xw,lights_toon_pars_fragment:Yw,lights_phong_fragment:$w,lights_phong_pars_fragment:Jw,lights_physical_fragment:Zw,lights_physical_pars_fragment:Kw,lights_fragment_begin:jw,lights_fragment_maps:Qw,lights_fragment_end:eS,lightprobes_pars_fragment:tS,logdepthbuf_fragment:nS,logdepthbuf_pars_fragment:iS,logdepthbuf_pars_vertex:sS,logdepthbuf_vertex:rS,map_fragment:oS,map_pars_fragment:aS,map_particle_fragment:lS,map_particle_pars_fragment:cS,metalnessmap_fragment:uS,metalnessmap_pars_fragment:hS,morphinstance_vertex:fS,morphcolor_vertex:dS,morphnormal_vertex:pS,morphtarget_pars_vertex:mS,morphtarget_vertex:gS,normal_fragment_begin:yS,normal_fragment_maps:xS,normal_pars_fragment:vS,normal_pars_vertex:_S,normal_vertex:bS,normalmap_pars_fragment:wS,clearcoat_normal_fragment_begin:SS,clearcoat_normal_fragment_maps:MS,clearcoat_pars_fragment:ES,iridescence_pars_fragment:TS,opaque_fragment:AS,packing:RS,premultiplied_alpha_fragment:CS,project_vertex:IS,dithering_fragment:PS,dithering_pars_fragment:LS,roughnessmap_fragment:DS,roughnessmap_pars_fragment:NS,shadowmap_pars_fragment:kS,shadowmap_pars_vertex:US,shadowmap_vertex:OS,shadowmask_pars_fragment:FS,skinbase_vertex:zS,skinning_pars_vertex:BS,skinning_vertex:HS,skinnormal_vertex:VS,specularmap_fragment:WS,specularmap_pars_fragment:qS,tonemapping_fragment:GS,tonemapping_pars_fragment:XS,transmission_fragment:YS,transmission_pars_fragment:$S,uv_pars_fragment:JS,uv_pars_vertex:ZS,uv_vertex:KS,worldpos_vertex:jS,background_vert:QS,background_frag:eM,backgroundCube_vert:tM,backgroundCube_frag:nM,cube_vert:iM,cube_frag:sM,depth_vert:rM,depth_frag:oM,distance_vert:aM,distance_frag:lM,equirect_vert:cM,equirect_frag:uM,linedashed_vert:hM,linedashed_frag:fM,meshbasic_vert:dM,meshbasic_frag:pM,meshlambert_vert:mM,meshlambert_frag:gM,meshmatcap_vert:yM,meshmatcap_frag:xM,meshnormal_vert:vM,meshnormal_frag:_M,meshphong_vert:bM,meshphong_frag:wM,meshphysical_vert:SM,meshphysical_frag:MM,meshtoon_vert:EM,meshtoon_frag:TM,points_vert:AM,points_frag:RM,shadow_vert:CM,shadow_frag:IM,sprite_vert:PM,sprite_frag:LM},Hh=class extends qs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new xh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lu(5,5,5),r=new fs({name:"CubemapFromEquirect",uniforms:$l(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gs,blending:Gl});r.uniforms.tEquirect.value=t;let o=new xt(s,r),c=t.minFilter;return t.minFilter===no&&(t.minFilter=ss),new uu(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},j0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new uu(1,10,null),this._boxMesh=new xt(new lu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===wa||e.mapping===ll?(this._cubemapMaterial===null&&(this._cubemapMaterial=nv(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tv(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Q0(n,e,t){return new Hh(n,{minFilter:no,generateMipmaps:e,type:bo,colorSpace:Hl,depthBuffer:t})}function gu(n,e,t){return new fs({name:n,uniforms:e,vertexShader:ii.cube_vert,fragmentShader:t,side:Gs,blending:Gl,depthTest:!1,depthWrite:!1})}function tv(n){return gu(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nv(n){return gu(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var DM=256,iv=256,NM=512,zg=class{constructor(e){this._cubeMapGenerator=new j0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(J0(6/r),16),DM),c=Math.min(2*o,iv),l=2/c,h=2/o,y=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Q0(o,!1,!1),i.texture.minFilter=ss);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=kM());let p=this._blurMaterial.uniforms;return p.envMap.value=g.texture,p.falloff.value=-.5/(y*y),p.level.value=Math.log2(g.width/c),p.sourceSize.value=c,p.radius.value=o>16?Math.ceil(4*y/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===wa||e.mapping===ll?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(J0(s),iv),NM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Q0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function kM(){return gu("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Qt={common:{diffuse:{value:new yi(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xn},alphaMap:{value:null},alphaMapTransform:{value:new Xn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xn}},envmap:{envMap:{value:null},envMapRotation:{value:new Xn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xn},normalScale:{value:new ti(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yi(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new yi(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xn},alphaTest:{value:0},uvTransform:{value:new Xn}},sprite:{diffuse:{value:new yi(16777215)},opacity:{value:1},center:{value:new ti(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xn},alphaMap:{value:null},alphaMapTransform:{value:new Xn},alphaTest:{value:0}}},Xo={basic:{uniforms:js([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.fog]),vertexShader:ii.meshbasic_vert,fragmentShader:ii.meshbasic_frag},lambert:{uniforms:js([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new yi(0)},envMapIntensity:{value:1}}]),vertexShader:ii.meshlambert_vert,fragmentShader:ii.meshlambert_frag},phong:{uniforms:js([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new yi(0)},specular:{value:new yi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ii.meshphong_vert,fragmentShader:ii.meshphong_frag},standard:{uniforms:js([Qt.common,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.roughnessmap,Qt.metalnessmap,Qt.fog,Qt.lights,{emissive:{value:new yi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ii.meshphysical_vert,fragmentShader:ii.meshphysical_frag},toon:{uniforms:js([Qt.common,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.gradientmap,Qt.fog,Qt.lights,{emissive:{value:new yi(0)}}]),vertexShader:ii.meshtoon_vert,fragmentShader:ii.meshtoon_frag},matcap:{uniforms:js([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,{matcap:{value:null}}]),vertexShader:ii.meshmatcap_vert,fragmentShader:ii.meshmatcap_frag},points:{uniforms:js([Qt.points,Qt.fog]),vertexShader:ii.points_vert,fragmentShader:ii.points_frag},dashed:{uniforms:js([Qt.common,Qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ii.linedashed_vert,fragmentShader:ii.linedashed_frag},depth:{uniforms:js([Qt.common,Qt.displacementmap]),vertexShader:ii.depth_vert,fragmentShader:ii.depth_frag},normal:{uniforms:js([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,{opacity:{value:1}}]),vertexShader:ii.meshnormal_vert,fragmentShader:ii.meshnormal_frag},sprite:{uniforms:js([Qt.sprite,Qt.fog]),vertexShader:ii.sprite_vert,fragmentShader:ii.sprite_frag},background:{uniforms:{uvTransform:{value:new Xn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ii.background_vert,fragmentShader:ii.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xn}},vertexShader:ii.backgroundCube_vert,fragmentShader:ii.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ii.cube_vert,fragmentShader:ii.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ii.equirect_vert,fragmentShader:ii.equirect_frag},distance:{uniforms:js([Qt.common,Qt.displacementmap,{referencePosition:{value:new de},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ii.distance_vert,fragmentShader:ii.distance_frag},shadow:{uniforms:js([Qt.lights,Qt.fog,{color:{value:new yi(0)},opacity:{value:1}}]),vertexShader:ii.shadow_vert,fragmentShader:ii.shadow_frag}};Xo.physical={uniforms:js([Xo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xn},clearcoatNormalScale:{value:new ti(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xn},sheen:{value:0},sheenColor:{value:new yi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xn},transmissionSamplerSize:{value:new ti},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xn},attenuationDistance:{value:0},attenuationColor:{value:new yi(0)},specularColor:{value:new yi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xn},anisotropyVector:{value:new ti},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xn}}]),vertexShader:ii.meshphysical_vert,fragmentShader:ii.meshphysical_frag};var Z0={r:0,b:0,g:0},UM=new $n,Sv=new Xn;Sv.set(-1,0,0,0,1,0,0,0,1);function OM(n,e,t,i,s,r){let o=new yi(0),c=s===!0?0:1,l,h,y=null,g=0,p=null,x=new WeakMap,v=null;function T(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let d=S.mapping;(d===wa||d===ll||d===Ih||d===Ph)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(A):S=e.get(S)}return S}function f(A){let S=A.background,d=x.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},x.set(A,d));let w=A.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==w){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;v===null&&(v=new zg(n)),d.renderTarget=v.fromTexture(S,w,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=w}return d.renderTarget.texture}function m(A){let S=!1,d=T(A);d===null?E(o,c):d&&d.isColor&&(E(d,1),S=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,S){let d=T(S);d&&d.isCubeTexture?(h===void 0&&(h=new xt(new lu(1,1,1),new fs({name:"BackgroundCubeMaterial",uniforms:$l(Xo.backgroundCube.uniforms),vertexShader:Xo.backgroundCube.vertexShader,fragmentShader:Xo.backgroundCube.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=d,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(UM.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Sv),h.material.toneMapped=ui.getTransfer(d.colorSpace)!==ki,(y!==d||g!==d.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,y=d,g=d.version,p=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new xt(new Yi(2,2),new fs({name:"BackgroundMaterial",uniforms:$l(Xo.background.uniforms),vertexShader:Xo.background.vertexShader,fragmentShader:Xo.background.fragmentShader,side:al,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ui.getTransfer(d.colorSpace)!==ki,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(y!==d||g!==d.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,y=d,g=d.version,p=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,S){A.getRGB(Z0,Rg(n)),t.buffers.color.setClear(Z0.r,Z0.g,Z0.b,S,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),c=S,E(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,E(o,c)},render:m,addToRenderList:_,dispose:M}}function FM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function c(C,k,L,I,F){let Y=!1,B=g(C,I,L,k);r!==B&&(r=B,h(r.object)),Y=x(C,I,L,F),Y&&v(C,I,L,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(C,k,L,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function h(C){return n.bindVertexArray(C)}function y(C){return n.deleteVertexArray(C)}function g(C,k,L,I){let F=I.wireframe===!0,Y=i[k.id];Y===void 0&&(Y={},i[k.id]=Y);let B=C.isInstancedMesh===!0?C.id:0,q=Y[B];q===void 0&&(q={},Y[B]=q);let H=q[L.id];H===void 0&&(H={},q[L.id]=H);let P=H[F];return P===void 0&&(P=p(l()),H[F]=P),P}function p(C){let k=[],L=[],I=[];for(let F=0;F<t;F++)k[F]=0,L[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:L,attributeDivisors:I,object:C,attributes:{},index:null}}function x(C,k,L,I){let F=r.attributes,Y=k.attributes,B=0,q=L.getAttributes();for(let H in q)if(q[H].location>=0){let J=F[H],V=Y[H];if(V===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),J===void 0||J.attribute!==V||V&&J.data!==V.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function v(C,k,L,I){let F={},Y=k.attributes,B=0,q=L.getAttributes();for(let H in q)if(q[H].location>=0){let J=Y[H];J===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));let V={};V.attribute=J,J&&J.data&&(V.data=J.data),F[H]=V,B++}r.attributes=F,r.attributesNum=B,r.index=I}function T(){let C=r.newAttributes;for(let k=0,L=C.length;k<L;k++)C[k]=0}function f(C){m(C,0)}function m(C,k){let L=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;L[C]=1,I[C]===0&&(n.enableVertexAttribArray(C),I[C]=1),F[C]!==k&&(n.vertexAttribDivisor(C,k),F[C]=k)}function _(){let C=r.newAttributes,k=r.enabledAttributes;for(let L=0,I=k.length;L<I;L++)k[L]!==C[L]&&(n.disableVertexAttribArray(L),k[L]=0)}function E(C,k,L,I,F,Y,B){B===!0?n.vertexAttribIPointer(C,k,L,F,Y):n.vertexAttribPointer(C,k,L,I,F,Y)}function M(C,k,L,I){T();let F=I.attributes,Y=L.getAttributes(),B=k.defaultAttributeValues;for(let q in Y){let H=Y[q];if(H.location>=0){let P=F[q];if(P===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(P=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(P=C.instanceColor)),P!==void 0){let J=P.normalized,V=P.itemSize,X=e.get(P);if(X===void 0)continue;let $=X.buffer,re=X.type,ue=X.bytesPerElement,u=re===n.INT||re===n.UNSIGNED_INT||P.gpuType===d0;if(P.isInterleavedBufferAttribute){let te=P.data,He=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Je=P.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let Ze=0;Ze<H.locationSize;Ze++)m(H.location+Ze,te.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ze=0;Ze<H.locationSize;Ze++)f(H.location+Ze);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ze=0;Ze<H.locationSize;Ze++)E(H.location+Ze,V/H.locationSize,re,J,He*ue,(Je+V/H.locationSize*Ze)*ue,u)}else{if(P.isInstancedBufferAttribute){for(let te=0;te<H.locationSize;te++)m(H.location+te,P.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let te=0;te<H.locationSize;te++)f(H.location+te);n.bindBuffer(n.ARRAY_BUFFER,$);for(let te=0;te<H.locationSize;te++)E(H.location+te,V/H.locationSize,re,J,V*ue,V/H.locationSize*te*ue,u)}}else if(B!==void 0){let J=B[q];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(H.location,J);break;case 3:n.vertexAttrib3fv(H.location,J);break;case 4:n.vertexAttrib4fv(H.location,J);break;default:n.vertexAttrib1fv(H.location,J)}}}}_()}function A(){D();for(let C in i){let k=i[C];for(let L in k){let I=k[L];for(let F in I){let Y=I[F];for(let B in Y)y(Y[B].object),delete Y[B];delete I[F]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;let k=i[C.id];for(let L in k){let I=k[L];for(let F in I){let Y=I[F];for(let B in Y)y(Y[B].object),delete Y[B];delete I[F]}}delete i[C.id]}function d(C){for(let k in i){let L=i[k];for(let I in L){let F=L[I];if(F[C.id]===void 0)continue;let Y=F[C.id];for(let B in Y)y(Y[B].object),delete Y[B];delete F[C.id]}}}function w(C){for(let k in i){let L=i[k],I=C.isInstancedMesh===!0?C.id:0,F=L[I];if(F!==void 0){for(let Y in F){let B=F[Y];for(let q in B)y(B[q].object),delete B[q];delete F[Y]}delete L[I],Object.keys(L).length===0&&delete i[k]}}}function D(){R(),o=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:D,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:d,initAttributes:T,enableAttribute:f,disableUnusedAttributes:_}}function zM(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,y){y!==0&&(n.drawArraysInstanced(i,l,h,y),t.update(h,i,y))}function c(l,h,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,y);let p=0;for(let x=0;x<y;x++)p+=h[x];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function BM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==hr&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(d){let w=d===bo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Ur&&d!==Or&&!w&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",y=l(h);y!==h&&(Vn("WebGLRenderer:",h,"not supported, using",y,"instead."),h=y);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Vn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Vn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:v,maxTextureSize:T,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:M,maxSamples:A,samples:S}}function HM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new vo,c=new Xn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let x=g.length!==0||p||i!==0||s;return s=p,i=g.length,x},this.beginShadows=function(){r=!0,y(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){t=y(g,p,0)},this.setState=function(g,p,x){let v=g.clippingPlanes,T=g.clipIntersection,f=g.clipShadows,m=n.get(g);if(!s||v===null||v.length===0||r&&!f)r?y(null):h();else{let _=r?0:i,E=_*4,M=m.clippingState||null;l.value=M,M=y(v,p,E,x);for(let A=0;A!==E;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function y(g,p,x,v){let T=g!==null?g.length:0,f=null;if(T!==0){if(f=l.value,v!==!0||f===null){let m=x+T*4,_=p.matrixWorldInverse;c.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,M=x;E!==T;++E,M+=4)o.copy(g[E]).applyMatrix4(_,c),o.normal.toArray(f,M),f[M+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,f}}var sv=256,VM=3,WM=20,Mv=256,Ev=16,qM=3,GM=new de,XM=new yi,ep=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new j0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:c=GM}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),y=this._getSourceTarget(!0);t>0&&(y.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,p=l.autoClearColor,x=l.autoClearDepth,v=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(XM));let f=new uu(i,s,y);return f.position.copy(c),f.update(l,e),l.autoClear=g,l.autoClearColor=p,l.autoClearDepth=x,l.autoClearStencil=v,e.background=T,t>0&&(y.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sv,J0(e))}_fromTexture(e,t){e.mapping===wa||e.mapping===ll?this._setSize(e.image.length===0?sv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Q0(e,!1,!1),i=Math.log2(e)-VM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Q0(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=YM(),this._integrationMaterial=$M());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ev);for(let o=0;o<=i;o++){let c=n.lodToRoughness(o,i);if(o>i-qM)r.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=c>0?Math.log2(t)+.5*Math.log2(6/(Mv*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=JM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function YM(){return gu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mv}u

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
	`)}function $M(){return gu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ev}},`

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
	`)}function JM(){return gu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function ZM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,x=!1){return p==null?null:x?o(p):r(p)}function r(p){if(p&&p.isTexture){let x=p.mapping;if(x===Ih||x===Ph)if(e.has(p)){let v=e.get(p).texture;return c(v,p.mapping)}else{let v=p.image;if(v&&v.height>0){let T=new Hh(v.height);return T.fromEquirectangularTexture(n,p),e.set(p,T),p.addEventListener("dispose",h),c(T.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let x=p.mapping,v=x===Ih||x===Ph,T=x===wa||x===ll;if(v||T){let f=t.get(p),m=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return i===null&&(i=new ep(n)),f=v?i.fromEquirectangular(p,f):i.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),f.texture;if(f!==void 0)return f.texture;{let _=p.image;return v&&_&&_.height>0||T&&_&&l(_)?(i===null&&(i=new ep(n)),f=v?i.fromEquirectangular(p):i.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),p.addEventListener("dispose",y),f.texture):null}}}return p}function c(p,x){return x===Ih?p.mapping=wa:x===Ph&&(p.mapping=ll),p}function l(p){let x=0,v=6;for(let T=0;T<v;T++)p[T]!==void 0&&x++;return x===v}function h(p){let x=p.target;x.removeEventListener("dispose",h);let v=e.get(x);v!==void 0&&(e.delete(x),v.dispose())}function y(p){let x=p.target;x.removeEventListener("dispose",y);let v=t.get(x);v!==void 0&&(t.delete(x),v.dispose())}function g(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function KM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Bo("WebGLRenderer: "+i+" extension not supported."),s}}}function jM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function c(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let f in v.attributes)e.remove(v.attributes[f]);v.removeEventListener("dispose",c),delete s[v.id],o.unregister(v);let T=r.get(v);T&&(e.remove(T),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function h(v,T){return s[T.id]!==void 0||(T.addEventListener("dispose",c),s[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function y(v){let T=v.attributes;for(let f in T)e.update(T[f],n.ARRAY_BUFFER)}function g(v){let T=v.index,f=v.attributes.position,m=0;if(f===void 0)return;let _=T!==null?T.count:f.count-1,E=f.count>=65535?yh:gh,M=new E(Math.ceil(_/3)*6,1),A=M.array;if(T!==null){let d=T.array;m=T.version;for(let w=0,D=0;w<_;w+=3){let R=d[w+0],C=d[w+1],k=d[w+2];A[D++]=R,A[D++]=C,A[D++]=C,A[D++]=k,A[D++]=k,A[D++]=R}}else{m=f.version;for(let d=0,w=0;d<_;d+=3){let D=d+0,R=d+1,C=d+2;A[w++]=D,A[w++]=R,A[w++]=R,A[w++]=C,A[w++]=C,A[w++]=D}}M.version=m;let S=r.get(v);S&&e.remove(S),r.set(v,M)}function p(v){let T=r.get(v);if(T){let f=v.index;f!==null&&T.version<f.version&&g(v)}else g(v);return r.get(v)}function x(){for(let v in s){let T=s[v].deref();T!==void 0&&l(T)}}return{get:h,update:y,getWireframeAttribute:p,dispose:x}}function QM(n,e,t){let i;function s(g){i=g}let r,o;function c(g){r=g.type,o=g.bytesPerElement}function l(g,p){n.drawElements(i,p,r,g*o),t.update(p,i,1)}function h(g,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,g*o,x),t.update(p,i,x))}function y(g,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,g,0,x);let T=0;for(let f=0;f<x;f++)T+=p[f];t.update(T,i,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=h,this.renderMultiDraw=y}function e3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=c*(r/3);break;case n.LINES:t.lines+=c*(r/2);break;case n.LINE_STRIP:t.lines+=c*(r-1);break;case n.LINE_LOOP:t.lines+=c*r;break;case n.POINTS:t.points+=c*r;break;default:Fn("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function t3(n,e,t){let i=new WeakMap,s=new Pi;function r(o,c,l){let h=o.morphTargetInfluences,y=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=y!==void 0?y.length:0,p=i.get(c);if(p===void 0||p.count!==g){let D=function(){d.dispose(),i.delete(c),c.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let x=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,T=c.morphAttributes.color!==void 0,f=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],_=c.morphAttributes.color||[],E=0;x===!0&&(E=1),v===!0&&(E=2),T===!0&&(E=3);let M=c.attributes.position.count*E,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*A*4*g),d=new dh(S,M,A,g);d.type=Or,d.needsUpdate=!0;let w=E*4;for(let R=0;R<g;R++){let C=f[R],k=m[R],L=_[R],I=M*A*4*R;for(let F=0;F<C.count;F++){let Y=F*w;x===!0&&(s.fromBufferAttribute(C,F),S[I+Y+0]=s.x,S[I+Y+1]=s.y,S[I+Y+2]=s.z,S[I+Y+3]=0),v===!0&&(s.fromBufferAttribute(k,F),S[I+Y+4]=s.x,S[I+Y+5]=s.y,S[I+Y+6]=s.z,S[I+Y+7]=0),T===!0&&(s.fromBufferAttribute(L,F),S[I+Y+8]=s.x,S[I+Y+9]=s.y,S[I+Y+10]=s.z,S[I+Y+11]=L.itemSize===4?s.w:1)}}p={count:g,texture:d,size:new ti(M,A)},i.set(c,p),c.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let T=0;T<h.length;T++)x+=h[T];let v=c.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function n3(n,e,t,i,s){let r=new WeakMap;function o(h){let y=s.render.frame,g=h.geometry,p=e.get(h,g);if(r.get(p)!==y&&(e.update(p),r.set(p,y)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==y&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,y))),h.isSkinnedMesh){let x=h.skeleton;r.get(x)!==y&&(x.update(),r.set(x,y))}return p}function c(){r=new WeakMap}function l(h){let y=h.target;y.removeEventListener("dispose",l),i.releaseStatesOfObject(y),t.remove(y.instanceMatrix),y.instanceColor!==null&&t.remove(y.instanceColor)}return{update:o,dispose:c}}var i3={[og]:"LINEAR_TONE_MAPPING",[ag]:"REINHARD_TONE_MAPPING",[lg]:"CINEON_TONE_MAPPING",[cg]:"ACES_FILMIC_TONE_MAPPING",[hg]:"AGX_TONE_MAPPING",[fg]:"NEUTRAL_TONE_MAPPING",[ug]:"CUSTOM_TONE_MAPPING"};function s3(n,e,t,i,s,r){let o=new qs(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,h=null,y=new Zi;y.setAttribute("position",new hs([-1,3,0,-1,-1,0,3,-1,0],3)),y.setAttribute("uv",new hs([0,2,0,0,2,0],2));let g=new Yd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new xt(y,g),x=new o0(-1,1,1,-1,0,1),v=null,T=null,f=!1,m,_=null,E=[],M=!1,A=performance.now();this.setSize=function(S,d){o.setSize(S,d),c!==null&&c.setSize(S,d),l!==null&&l.setSize(S,d);for(let w=0;w<E.length;w++){let D=E[w];D.setSize&&D.setSize(S,d)}},this.setEffects=function(S){E=S,M=E.length>0&&E[0].isRenderPass===!0;let d=o.width,w=o.height;E.length>0&&c===null&&(c=new qs(d,w,{type:bo,depthBuffer:!1,stencilBuffer:!1}),l=new qs(d,w,{type:bo,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(R=>R.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&h===null&&(h=new ba(d,w),r===!0&&(h.format=qo,h.type=Yl)),o.dispose(),o.depthTexture=D?h:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let R=0;R<E.length;R++){let C=E[R];C.setSize&&C.setSize(d,w),D&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(S,d){if(f||S.toneMapping===Wo&&E.length===0)return!1;if(_=d,d!==null){let w=d.width,D=d.height;(o.width!==w||o.height!==D)&&this.setSize(w,D)}return M===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Wo,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,f=!0;let d=performance.now(),w=(d-A)/1e3;A=d;let D=o,R=c;for(let C=0;C<E.length;C++){let k=E[C];k.enabled!==!1&&(k.render(S,R,D,w),k.needsSwap!==!1&&(D=R,R=R===c?l:c))}if(v!==S.outputColorSpace||T!==S.toneMapping){v=S.outputColorSpace,T=S.toneMapping,g.defines={},ui.getTransfer(v)===ki&&(g.defines.SRGB_TRANSFER="");let C=i3[T];C&&(g.defines[C]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(_),S.render(p,x),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),y.dispose(),g.dispose()}}var Tv=new ur,Av=new ba(1,1),Rv=new vh(1),Cv=new dh,Iv=new Vd,Pv=new xh,rv=[],ov=[],av=new Float32Array(16),lv=new Float32Array(9),cv=new Float32Array(4);function yu(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=rv[s];if(r===void 0&&(r=new Float32Array(s),rv[s]=r),e!==0){i.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,n[o].toArray(r,c)}return r}function As(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rs(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function np(n,e){let t=ov[e];t===void 0&&(t=new Int32Array(e),ov[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function r3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function o3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(As(t,e))return;n.uniform2fv(this.addr,e),Rs(t,e)}}function a3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(As(t,e))return;n.uniform3fv(this.addr,e),Rs(t,e)}}function l3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(As(t,e))return;n.uniform4fv(this.addr,e),Rs(t,e)}}function c3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(As(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rs(t,e)}else{if(As(t,i))return;cv.set(i),n.uniformMatrix2fv(this.addr,!1,cv),Rs(t,i)}}function u3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(As(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rs(t,e)}else{if(As(t,i))return;lv.set(i),n.uniformMatrix3fv(this.addr,!1,lv),Rs(t,i)}}function h3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(As(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rs(t,e)}else{if(As(t,i))return;av.set(i),n.uniformMatrix4fv(this.addr,!1,av),Rs(t,i)}}function f3(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function d3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(As(t,e))return;n.uniform2iv(this.addr,e),Rs(t,e)}}function p3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(As(t,e))return;n.uniform3iv(this.addr,e),Rs(t,e)}}function m3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(As(t,e))return;n.uniform4iv(this.addr,e),Rs(t,e)}}function g3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function y3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(As(t,e))return;n.uniform2uiv(this.addr,e),Rs(t,e)}}function x3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(As(t,e))return;n.uniform3uiv(this.addr,e),Rs(t,e)}}function v3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(As(t,e))return;n.uniform4uiv(this.addr,e),Rs(t,e)}}function ip(n){return n.version===0&&(n.compareFunction=Mg,n.needsUpdate=!0),n}function _3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ip(Av):r=Tv,t.setTexture2D(e||r,s)}function b3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Iv,s)}function w3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ip(Rv):r=Pv,t.setTextureCube(e||r,s)}function S3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cv,s)}function M3(n){switch(n){case 5126:return r3;case 35664:return o3;case 35665:return a3;case 35666:return l3;case 35674:return c3;case 35675:return u3;case 35676:return h3;case 5124:case 35670:return f3;case 35667:case 35671:return d3;case 35668:case 35672:return p3;case 35669:case 35673:return m3;case 5125:return g3;case 36294:return y3;case 36295:return x3;case 36296:return v3;case 35678:case 36198:case 36298:case 36306:case 35682:return _3;case 35679:case 36299:case 36307:return b3;case 35680:case 36300:case 36308:case 36293:return w3;case 36289:case 36303:case 36311:case 36292:return S3}}function E3(n,e){n.uniform1fv(this.addr,e)}function T3(n,e){let t=yu(e,this.size,2);n.uniform2fv(this.addr,t)}function A3(n,e){let t=yu(e,this.size,3);n.uniform3fv(this.addr,t)}function R3(n,e){let t=yu(e,this.size,4);n.uniform4fv(this.addr,t)}function C3(n,e){let t=yu(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function I3(n,e){let t=yu(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function P3(n,e){let t=yu(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function L3(n,e){n.uniform1iv(this.addr,e)}function D3(n,e){n.uniform2iv(this.addr,e)}function N3(n,e){n.uniform3iv(this.addr,e)}function k3(n,e){n.uniform4iv(this.addr,e)}function U3(n,e){n.uniform1uiv(this.addr,e)}function O3(n,e){n.uniform2uiv(this.addr,e)}function F3(n,e){n.uniform3uiv(this.addr,e)}function z3(n,e){n.uniform4uiv(this.addr,e)}function B3(n,e,t){let i=this.cache,s=e.length,r=np(t,s);As(i,r)||(n.uniform1iv(this.addr,r),Rs(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ip(Av):o=Tv;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||o,r[c])}function H3(n,e,t){let i=this.cache,s=e.length,r=np(t,s);As(i,r)||(n.uniform1iv(this.addr,r),Rs(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Iv,r[o])}function V3(n,e,t){let i=this.cache,s=e.length,r=np(t,s);As(i,r)||(n.uniform1iv(this.addr,r),Rs(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ip(Rv):o=Pv;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||o,r[c])}function W3(n,e,t){let i=this.cache,s=e.length,r=np(t,s);As(i,r)||(n.uniform1iv(this.addr,r),Rs(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cv,r[o])}function q3(n){switch(n){case 5126:return E3;case 35664:return T3;case 35665:return A3;case 35666:return R3;case 35674:return C3;case 35675:return I3;case 35676:return P3;case 5124:case 35670:return L3;case 35667:case 35671:return D3;case 35668:case 35672:return N3;case 35669:case 35673:return k3;case 5125:return U3;case 36294:return O3;case 36295:return F3;case 36296:return z3;case 35678:case 36198:case 36298:case 36306:case 35682:return B3;case 35679:case 36299:case 36307:return H3;case 35680:case 36300:case 36308:case 36293:return V3;case 36289:case 36303:case 36311:case 36292:return W3}}var Bg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=M3(t.type)}},Hg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q3(t.type)}},Vg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(e,t[c.id],i)}}},Og=/(\w+)(\])?(\[|\.)?/g;function uv(n,e){n.seq.push(e),n.map[e.id]=e}function G3(n,e,t){let i=n.name,s=i.length;for(Og.lastIndex=0;;){let r=Og.exec(i),o=Og.lastIndex,c=r[1],l=r[2]==="]",h=r[3];if(l&&(c=c|0),h===void 0||h==="["&&o+2===s){uv(t,h===void 0?new Bg(c,n,e):new Hg(c,n,e));break}else{let g=t.map[c];g===void 0&&(g=new Vg(c),uv(t,g)),t=g}}}var mu=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let c=e.getActiveUniform(t,o),l=e.getUniformLocation(t,c.name);G3(c,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let c=t[r],l=i[c.id];l.needsUpdate!==!1&&c.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function hv(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var X3=37297,Y3=0;function $3(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let c=o+1;i.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}var fv=new Xn;function J3(n){ui._getMatrix(fv,ui.workingColorSpace,n);let e=`mat3( ${fv.elements.map(t=>t.toFixed(4))} )`;switch(ui.getTransfer(n)){case hh:return[e,"LinearTransferOETF"];case ki:return[e,"sRGBTransferOETF"];default:return Vn("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function dv(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$3(n.getShaderSource(e),c)}else return r}function Z3(n,e){let t=J3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K3={[og]:"Linear",[ag]:"Reinhard",[lg]:"Cineon",[cg]:"ACESFilmic",[hg]:"AgX",[fg]:"Neutral",[ug]:"Custom"};function j3(n,e){let t=K3[e];return t===void 0?(Vn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var K0=new de;function Q3(){ui.getLuminanceCoefficients(K0);let n=K0.x.toFixed(4),e=K0.y.toFixed(4),t=K0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bh).join(`
`)}function tE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:c}}return t}function Bh(n){return n!==""}function pv(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wg(n){return n.replace(iE,sE)}function sE(n,e){let t=ii[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wg(t)}var rE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gv(n){return n.replace(rE,oE)}function oE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var aE={[Rh]:"SHADOWMAP_TYPE_PCF",[hu]:"SHADOWMAP_TYPE_VSM"};function lE(n){return aE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cE={[ll]:"ENVMAP_MODE_REFRACTION"};function uE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hE={[rg]:"ENVMAP_BLENDING_MULTIPLY",[kx]:"ENVMAP_BLENDING_MIX",[Ux]:"ENVMAP_BLENDING_ADD"};function fE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hE[n.combine]||"ENVMAP_BLENDING_NONE"}function dE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,c=t.fragmentShader,l=lE(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",y=uE(t),g=fE(t),p=eE(t),x=tE(r),v=s.createProgram(),T,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bh).join(`
`),T.length>0&&(T+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bh).join(`
`),f.length>0&&(f+=`
`)):(T=[yv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+y:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bh).join(`
`),f=[yv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+y:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wo?"#define TONE_MAPPING":"",t.toneMapping!==Wo?ii.tonemapping_pars_fragment:"",t.toneMapping!==Wo?j3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ii.colorspace_pars_fragment,Z3("linearToOutputTexel",t.outputColorSpace),Q3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bh).join(`
`)),o=Wg(o),o=pv(o,t),o=mv(o,t),c=Wg(c),c=pv(c,t),c=mv(c,t),o=gv(o),c=gv(c),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,T=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,f=["#define varying in",t.glslVersion===Eg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=m+T+o,E=m+f+c,M=hv(s,s.VERTEX_SHADER,_),A=hv(s,s.FRAGMENT_SHADER,E);s.attachShader(v,M),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(R){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(A)||"",I=C.trim(),F=k.trim(),Y=L.trim(),B=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,M,A);else{let H=dv(s,M,"vertex"),P=dv(s,A,"fragment");Fn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+H+`
`+P)}else I!==""?Vn("WebGLProgram: Program Info Log:",I):(F===""||Y==="")&&(q=!1);q&&(R.diagnostics={runnable:B,programLog:I,vertexShader:{log:F,prefix:T},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(M),s.deleteShader(A),d=new mu(s,v),w=nE(s,v)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(v,X3)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=A,this}var pE=0,qg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gg(e),t.set(e,i)),i}},Gg=class{constructor(e){this.id=pE++,this.code=e,this.usedTimes=0}};function mE(n){return n===cl||n===Uh||n===Oh}function gE(n,e,t,i,s,r){let o=new ph,c=new qg,l=new Set,h=[],y=new Map,g=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(d){return l.add(d),d===0?"uv":`uv${d}`}function v(d,w,D,R,C,k){let L=R.fog,I=C.geometry,F=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,Y=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,B=e.get(d.envMap||F,Y),q=p[d.type],H=i.precision;d.precision!==null&&(H=i.getMaxPrecision(d.precision),H!==d.precision&&Vn("WebGLProgram.getParameters:",d.precision,"not supported, using",H,"instead."));let P=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=P!==void 0?P.length:0,V=0;I.morphAttributes.position!==void 0&&(V=1),I.morphAttributes.normal!==void 0&&(V=2),I.morphAttributes.color!==void 0&&(V=3);let X,$,re,ue;if(q){let at=Xo[q];X=at.vertexShader,$=at.fragmentShader}else{X=d.vertexShader,$=d.fragmentShader;let at=c.getVertexShaderStage(d),Ht=c.getFragmentShaderStage(d);c.update(d,at,Ht),re=at.id,ue=Ht.id}let u=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),He=C.isInstancedMesh===!0,Je=C.isBatchedMesh===!0,Ze=!!d.map,_t=!!d.matcap,St=!!B,Mt=St&&B.isPMREMTexture===!0,Rt=!!d.aoMap,Ye=!!d.lightMap,we=!!d.bumpMap&&d.wireframe===!1,Re=!!d.normalMap,rt=!!d.displacementMap,Ne=!!d.emissiveMap,Te=!!d.metalnessMap,ke=!!d.roughnessMap,tt=d.anisotropy>0,ee=d.clearcoat>0,Ut=d.diffuseRoughness>0,Yt=d.dispersion>0,en=d.retroreflectivity>0,$e=d.iridescence>0,Ve=d.sheen>0,Me=d.transmission>0,Oe=tt&&!!d.anisotropyMap,U=ee&&!!d.clearcoatMap,a=ee&&!!d.clearcoatNormalMap,fe=ee&&!!d.clearcoatRoughnessMap,z=Ut&&!!d.diffuseRoughnessMap,Q=$e&&!!d.iridescenceMap,le=$e&&!!d.iridescenceThicknessMap,ce=Ve&&!!d.sheenColorMap,K=Ve&&!!d.sheenRoughnessMap,oe=!!d.specularMap,Ce=!!d.specularColorMap,Pe=!!d.specularIntensityMap,N=Me&&!!d.transmissionMap,ge=Me&&!!d.thicknessMap,De=!!d.gradientMap,Ue=!!d.alphaMap,Xe=d.alphaTest>0,Qe=!!d.alphaHash,ht=!!d.extensions,We=Wo;d.toneMapped&&(u===null||u.isXRRenderTarget===!0)&&(We=n.toneMapping);let qt=Mt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,yt={shaderID:q,shaderType:d.type,shaderName:d.name,vertexShader:X,fragmentShader:$,defines:d.defines,customVertexShaderID:re,customFragmentShaderID:ue,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:H,batching:Je,batchingColor:Je&&C._colorsTexture!==null,instancing:He,instancingColor:He&&C.instanceColor!==null,instancingMorph:He&&C.morphTexture!==null,outputColorSpace:u===null?n.outputColorSpace:u.isXRRenderTarget===!0?u.texture.colorSpace:ui.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ze,matcap:_t,envMap:St,envMapMode:St&&B.mapping,envMapPMREM:Mt,envMapMaxLod:Mt?qt.length-1:null,envMapSize:Mt?qt[0].width:null,aoMap:Rt,lightMap:Ye,bumpMap:we,normalMap:Re,displacementMap:rt,emissiveMap:Ne,normalMapObjectSpace:Re&&d.normalMapType===zx,normalMapTangentSpace:Re&&d.normalMapType===bg,packedNormalMap:Re&&d.normalMapType===bg&&mE(d.normalMap.format),metalnessMap:Te,roughnessMap:ke,anisotropy:tt,anisotropyMap:Oe,clearcoat:ee,clearcoatMap:U,clearcoatNormalMap:a,clearcoatRoughnessMap:fe,diffuseRoughness:Ut,diffuseRoughnessMap:z,dispersion:Yt,retroreflection:en,iridescence:$e,iridescenceMap:Q,iridescenceThicknessMap:le,sheen:Ve,sheenColorMap:ce,sheenRoughnessMap:K,specularMap:oe,specularColorMap:Ce,specularIntensityMap:Pe,transmission:Me,transmissionMap:N,thicknessMap:ge,gradientMap:De,opaque:d.transparent===!1&&d.blending===fu&&d.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Xe,alphaHash:Qe,combine:d.combine,mapUv:Ze&&x(d.map.channel),aoMapUv:Rt&&x(d.aoMap.channel),lightMapUv:Ye&&x(d.lightMap.channel),bumpMapUv:we&&x(d.bumpMap.channel),normalMapUv:Re&&x(d.normalMap.channel),displacementMapUv:rt&&x(d.displacementMap.channel),emissiveMapUv:Ne&&x(d.emissiveMap.channel),metalnessMapUv:Te&&x(d.metalnessMap.channel),roughnessMapUv:ke&&x(d.roughnessMap.channel),anisotropyMapUv:Oe&&x(d.anisotropyMap.channel),clearcoatMapUv:U&&x(d.clearcoatMap.channel),clearcoatNormalMapUv:a&&x(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&x(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:z&&x(d.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&x(d.iridescenceMap.channel),iridescenceThicknessMapUv:le&&x(d.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&x(d.sheenColorMap.channel),sheenRoughnessMapUv:K&&x(d.sheenRoughnessMap.channel),specularMapUv:oe&&x(d.specularMap.channel),specularColorMapUv:Ce&&x(d.specularColorMap.channel),specularIntensityMapUv:Pe&&x(d.specularIntensityMap.channel),transmissionMapUv:N&&x(d.transmissionMap.channel),thicknessMapUv:ge&&x(d.thicknessMap.channel),alphaMapUv:Ue&&x(d.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Re||tt),vertexNormals:!!I.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Ze||Ue),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||I.attributes.normal===void 0&&Re===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:te,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:V,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(at=>at.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:Ze&&d.map.isVideoTexture===!0&&ui.getTransfer(d.map.colorSpace)===ki,decodeVideoTextureEmissive:Ne&&d.emissiveMap.isVideoTexture===!0&&ui.getTransfer(d.emissiveMap.colorSpace)===ki,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===to,flipSided:d.side===Gs,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ht&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&d.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function T(d){let w=[];if(d.shaderID?w.push(d.shaderID):(w.push(d.customVertexShaderID),w.push(d.customFragmentShaderID)),d.defines!==void 0)for(let D in d.defines)w.push(D),w.push(d.defines[D]);return d.isRawShaderMaterial===!1&&(f(w,d),m(w,d)),w.push(d.customProgramCacheKey),w.join()}function f(d,w){d.push(w.precision),d.push(w.outputColorSpace),d.push(w.envMapMode),d.push(w.envMapPMREM),d.push(w.envMapMaxLod),d.push(w.envMapSize),d.push(w.mapUv),d.push(w.alphaMapUv),d.push(w.lightMapUv),d.push(w.aoMapUv),d.push(w.bumpMapUv),d.push(w.normalMapUv),d.push(w.displacementMapUv),d.push(w.emissiveMapUv),d.push(w.metalnessMapUv),d.push(w.roughnessMapUv),d.push(w.anisotropyMapUv),d.push(w.clearcoatMapUv),d.push(w.clearcoatNormalMapUv),d.push(w.clearcoatRoughnessMapUv),d.push(w.diffuseRoughnessMapUv),d.push(w.iridescenceMapUv),d.push(w.iridescenceThicknessMapUv),d.push(w.sheenColorMapUv),d.push(w.sheenRoughnessMapUv),d.push(w.specularMapUv),d.push(w.specularColorMapUv),d.push(w.specularIntensityMapUv),d.push(w.transmissionMapUv),d.push(w.thicknessMapUv),d.push(w.combine),d.push(w.fogExp2),d.push(w.sizeAttenuation),d.push(w.morphTargetsCount),d.push(w.numSunLights),d.push(w.numDirLights),d.push(w.numPointLights),d.push(w.numSpotLights),d.push(w.numSpotLightMaps),d.push(w.numHemiLights),d.push(w.numRectAreaLights),d.push(w.numSunLightShadows),d.push(w.numDirLightShadows),d.push(w.numPointLightShadows),d.push(w.numSpotLightShadows),d.push(w.numSpotLightShadowsWithMaps),d.push(w.numLightProbeGrids),d.push(w.shadowMapType),d.push(w.toneMapping),d.push(w.numClippingPlanes),d.push(w.numClipIntersection),d.push(w.depthPacking)}function m(d,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function _(d){let w=p[d.type],D;if(w){let R=Xo[w];D=jx.clone(R.uniforms)}else D=d.uniforms;return D}function E(d,w){let D=y.get(w);return D!==void 0?++D.usedTimes:(D=new dE(n,w,d,s),h.push(D),y.set(w,D)),D}function M(d){if(--d.usedTimes===0){let w=h.indexOf(d);h[w]=h[h.length-1],h.pop(),y.delete(d.cacheKey),d.destroy()}}function A(d){c.remove(d)}function S(){c.dispose()}return{getParameters:v,getProgramCacheKey:T,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:S}}function yE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function s(o,c,l){n.get(o)[c]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function xE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function xv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vv(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function c(p,x,v,T,f,m){let _=n[e];return _===void 0?(_={id:p.id,object:p,geometry:x,material:v,materialVariant:o(p),groupOrder:T,renderOrder:p.renderOrder,z:f,group:m},n[e]=_):(_.id=p.id,_.object=p,_.geometry=x,_.material=v,_.materialVariant=o(p),_.groupOrder=T,_.renderOrder=p.renderOrder,_.z=f,_.group=m),e++,_}function l(p,x,v,T,f,m,_){_.reversedDepth===!0&&(f=-f);let E=c(p,x,v,T,f,m);v.transmission>0?i.push(E):v.transparent===!0?s.push(E):t.push(E)}function h(p,x,v,T,f,m){let _=c(p,x,v,T,f,m);v.transmission>0?i.unshift(_):v.transparent===!0?s.unshift(_):t.unshift(_)}function y(p,x){t.length>1&&t.sort(p||xE),i.length>1&&i.sort(x||xv),s.length>1&&s.sort(x||xv)}function g(){for(let p=e,x=n.length;p<x;p++){let v=n[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:g,sort:y}}function vE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new vv,n.set(i,[o])):s>=r.length?(o=new vv,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function _E(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new de,color:new yi};break;case"SpotLight":t={position:new de,direction:new de,color:new yi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new de,color:new yi,distance:0,decay:0};break;case"HemisphereLight":t={direction:new de,skyColor:new yi,groundColor:new yi};break;case"RectAreaLight":t={color:new yi,position:new de,halfWidth:new de,halfHeight:new de};break}return n[e.id]=t,t}}}function bE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ti};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ti};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ti,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var wE=0;function SE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ME(n){let e=new _E,t=bE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new de,r=new $n,o=new $n;function c(h){let y=0,g=0,p=0,x=0,v=0,T=0,f=0,m=0,_=0,E=0,M=0,A=0,S=0,d=0,w=0,D=0;h.sort(SE);for(let C=0,k=h.length;C<k;C++){let L=h[C],I=L.color,F=L.intensity,Y=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===cl?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)y+=I.r*F,g+=I.g*F,p+=I.b*F;else if(L.isSunLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,P=t.get(L);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[v]=P,i.sunShadowMap[v]=B;let J=H.getViewportCount();for(let V=0;V<J;V++)i.sunShadowMatrix[T+V]=H.getMatrix(V),i.sunShadowCascade[T+V]=H._cascadeData[V];T+=J,v++}i.sun[x]=q,x++}else if(L.isDirectionalLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,P=t.get(L);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,i.directionalShadow[f]=P,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=L.shadow.matrix,A++}i.directional[f]=q,f++}else if(L.isSpotLight){let q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(I).multiplyScalar(F),q.distance=Y,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[_]=q;let H=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,H.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[_]=H.matrix,L.castShadow){let P=t.get(L);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,i.spotShadow[_]=P,i.spotShadowMap[_]=B,d++}_++}else if(L.isRectAreaLight){let q=e.get(L);q.color.copy(I).multiplyScalar(F),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[E]=q,E++}else if(L.isPointLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let H=L.shadow,P=t.get(L);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,P.shadowCameraNear=H.camera.near,P.shadowCameraFar=H.camera.far,i.pointShadow[m]=P,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=L.shadow.matrix,S++}i.point[m]=q,m++}else if(L.isHemisphereLight){let q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(F),q.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[M]=q,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Qt.LTC_FLOAT_1,i.rectAreaLTC2=Qt.LTC_FLOAT_2):(i.rectAreaLTC1=Qt.LTC_HALF_1,i.rectAreaLTC2=Qt.LTC_HALF_2)),i.ambient[0]=y,i.ambient[1]=g,i.ambient[2]=p;let R=i.hash;(R.sunLength!==x||R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==E||R.hemiLength!==M||R.numSunShadows!==v||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==d||R.numSpotMaps!==w)&&(i.sun.length=x,i.directional.length=f,i.spot.length=_,i.rectArea.length=E,i.point.length=m,i.hemi.length=M,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,R.sunLength=x,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=E,R.hemiLength=M,R.numSunShadows=v,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=d,R.numSpotMaps=w,i.version=wE++)}function l(h,y){let g=0,p=0,x=0,v=0,T=0,f=0,m=y.matrixWorldInverse;for(let _=0,E=h.length;_<E;_++){let M=h[_];if(M.isSunLight){let A=i.sun[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),g++}else if(M.isDirectionalLight){let A=i.directional[p];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(M.isSpotLight){let A=i.spot[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),v++}else if(M.isRectAreaLight){let A=i.rectArea[T];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),T++}else if(M.isPointLight){let A=i.point[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),x++}else if(M.isHemisphereLight){let A=i.hemi[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),f++}}}return{setup:c,setupView:l,state:i}}function _v(n){let e=new ME(n),t=[],i=[],s=[];function r(g){y.camera=g,t.length=0,i.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):t.push(g)}function c(g){i.push(g)}function l(){e.setup(t),s.sort((g,p)=>g.priority-p.priority||g.id-p.id)}function h(g){e.setupView(t,g)}let y={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:y,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:c}}function EE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),c;return o===void 0?(c=new _v(n),e.set(s,[c])):r>=o.length?(c=new _v(n),o.push(c)):c=o[r],c}function i(){e=new WeakMap}return{get:t,dispose:i}}var TE=`void main() {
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
}`,RE=[new de(1,0,0),new de(-1,0,0),new de(0,1,0),new de(0,-1,0),new de(0,0,1),new de(0,0,-1)],CE=[new de(0,-1,0),new de(0,-1,0),new de(0,0,1),new de(0,0,-1),new de(0,-1,0),new de(0,-1,0)],bv=new $n,zh=new de,Fg=new de;function IE(n,e,t){let i=new ql,s=new ti,r=new ti,o=new Pi,c=new $d,l=new Jd,h={},y=t.maxTextureSize,g={[al]:Gs,[Gs]:al,[to]:to},p=new fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ti},radius:{value:4}},vertexShader:TE,fragmentShader:AE}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let v=new Zi;v.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new xt(v,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let m=this.type;this.render=function(S,d,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===_x&&(Vn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rh);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Gl),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=m!==this.type;L&&d.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=S.length;I<F;I++){let Y=S[I],B=Y.shadow;if(B===void 0){Vn("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();s.multiply(q),r.copy(B.mapSize),(s.x>y||s.y>y)&&(s.x>y&&(r.x=Math.floor(y/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>y&&(r.y=Math.floor(y/q.y),s.y=r.y*q.y,B.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===hu){if(Y.isPointLight){Vn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new qs(s.x,s.y,{format:cl,type:bo,minFilter:ss,magFilter:ss,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new ba(s.x,s.y,Or),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=Ho,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Oi,B.map.depthTexture.magFilter=Oi}else Y.isPointLight?(B.map=new Hh(s.x),B.map.depthTexture=new vh(s.x,_o)):(B.map=new qs(s.x,s.y),B.map.depthTexture=new ba(s.x,s.y,_o)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=Ho,this.type===Rh?(B.map.depthTexture.compareFunction=H?Sg:wg,B.map.depthTexture.minFilter=ss,B.map.depthTexture.magFilter=ss):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Oi,B.map.depthTexture.magFilter=Oi);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let P=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,w);let J=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let V=0;V<P;V++){let X=B.getCamera(V);if(Y.isPointLight){let $=B.camera,re=B.matrix,ue=Y.distance||$.far;ue!==$.far&&($.far=ue,$.updateProjectionMatrix()),zh.setFromMatrixPosition(Y.matrixWorld),$.position.copy(zh),Fg.copy($.position),Fg.add(RE[V]),$.up.copy(CE[V]),$.lookAt(Fg),$.updateMatrixWorld(),re.makeTranslation(-zh.x,-zh.y,-zh.z),bv.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(bv,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,V),n.clear();else{V===0&&(n.setRenderTarget(B.map),n.clear());let $=B.getViewport(V);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(o)}i=B.getFrustum(V),M(d,w,X,Y,J,this.type)}B.isPointLightShadow!==!0&&this.type===hu&&_(B,w),B.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(D,R,C)};function _(S,d){let w=e.update(T);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,x.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),S.mapPass===null?S.mapPass=new qs(s.x,s.y,{format:cl,type:bo}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(d,null,w,p,T,null),x.uniforms.shadow_pass.value=S.mapPass.texture,x.uniforms.resolution.value.set(S.map.width,S.map.height),x.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(d,null,w,x,T,null)}function E(S,d,w,D){let R=null,C=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)R=C;else if(R=w.isPointLight===!0?l:c,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let k=R.uuid,L=d.uuid,I=h[k];I===void 0&&(I={},h[k]=I);let F=I[L];F===void 0&&(F=R.clone(),I[L]=F,d.addEventListener("dispose",A)),R=F}if(R.visible=d.visible,R.wireframe=d.wireframe,D===hu?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:g[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=n.properties.get(R);k.light=w}return R}function M(S,d,w,D,R,C){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===hu)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let I=e.update(S),F=S.material;if(Array.isArray(F)){let Y=I.groups;for(let B=0,q=Y.length;B<q;B++){let H=Y[B],P=F[H.materialIndex];if(P&&P.visible){let J=E(S,P,D,C);S.onBeforeShadow(n,S,d,w,I,J,H),n.renderBufferDirect(w,null,I,J,S,H),S.onAfterShadow(n,S,d,w,I,J,H)}}}else if(F.visible){let Y=E(S,F,D,C);S.onBeforeShadow(n,S,d,w,I,Y,null),n.renderBufferDirect(w,null,I,Y,S,null),S.onAfterShadow(n,S,d,w,I,Y,null)}}let L=S.children;for(let I=0,F=L.length;I<F;I++)M(L[I],d,w,D,R,C)}function A(S){S.target.removeEventListener("dispose",A);for(let w in h){let D=h[w],R=S.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function PE(n,e){function t(){let N=!1,ge=new Pi,De=null,Ue=new Pi(0,0,0,0);return{setMask:function(Xe){De!==Xe&&!N&&(n.colorMask(Xe,Xe,Xe,Xe),De=Xe)},setLocked:function(Xe){N=Xe},setClear:function(Xe,Qe,ht,We,qt){qt===!0&&(Xe*=We,Qe*=We,ht*=We),ge.set(Xe,Qe,ht,We),Ue.equals(ge)===!1&&(n.clearColor(Xe,Qe,ht,We),Ue.copy(ge))},reset:function(){N=!1,De=null,Ue.set(-1,0,0,0)}}}function i(){let N=!1,ge=!1,De=null,Ue=null,Xe=null;return{setReversed:function(Qe){if(ge!==Qe){let ht=e.get("EXT_clip_control");Qe?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),ge=Qe;let We=Xe;Xe=null,this.setClear(We)}},getReversed:function(){return ge},setTest:function(Qe){Qe?te(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(Qe){De!==Qe&&!N&&(n.depthMask(Qe),De=Qe)},setFunc:function(Qe){if(ge&&(Qe=Zx[Qe]),Ue!==Qe){switch(Qe){case Id:n.depthFunc(n.NEVER);break;case Pd:n.depthFunc(n.ALWAYS);break;case Ld:n.depthFunc(n.LESS);break;case iu:n.depthFunc(n.LEQUAL);break;case Dd:n.depthFunc(n.EQUAL);break;case Nd:n.depthFunc(n.GEQUAL);break;case kd:n.depthFunc(n.GREATER);break;case Ud:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=Qe}},setLocked:function(Qe){N=Qe},setClear:function(Qe){Xe!==Qe&&(Xe=Qe,ge&&(Qe=1-Qe),n.clearDepth(Qe))},reset:function(){N=!1,De=null,Ue=null,Xe=null,ge=!1}}}function s(){let N=!1,ge=null,De=null,Ue=null,Xe=null,Qe=null,ht=null,We=null,qt=null;return{setTest:function(yt){N||(yt?te(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(yt){ge!==yt&&!N&&(n.stencilMask(yt),ge=yt)},setFunc:function(yt,at,Ht){(De!==yt||Ue!==at||Xe!==Ht)&&(n.stencilFunc(yt,at,Ht),De=yt,Ue=at,Xe=Ht)},setOp:function(yt,at,Ht){(Qe!==yt||ht!==at||We!==Ht)&&(n.stencilOp(yt,at,Ht),Qe=yt,ht=at,We=Ht)},setLocked:function(yt){N=yt},setClear:function(yt){qt!==yt&&(n.clearStencil(yt),qt=yt)},reset:function(){N=!1,ge=null,De=null,Ue=null,Xe=null,Qe=null,ht=null,We=null,qt=null}}}let r=new t,o=new i,c=new s,l={},h=new WeakMap,y={},g={},p={},x=new WeakMap,v=[],T=null,f=!1,m=null,_=null,E=null,M=null,A=null,S=null,d=null,w=new yi(0,0,0),D=0,R=!1,C=null,k=null,L=null,I=null,F=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=q>=2);let P=null,J={},V=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),$=new Pi().fromArray(V),re=new Pi().fromArray(X);function ue(N,ge,De,Ue){let Xe=new Uint8Array(4),Qe=n.createTexture();n.bindTexture(N,Qe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ht=0;ht<De;ht++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,Xe):n.texImage2D(ge+ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Xe);return Qe}let u={};u[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),u[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),u[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),u[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),te(n.DEPTH_TEST),o.setFunc(iu),Re(!1),rt(Qm),te(n.CULL_FACE),Ye(Gl);function te(N){y[N]!==!0&&(n.enable(N),y[N]=!0)}function He(N){y[N]!==!1&&(n.disable(N),y[N]=!1)}function Je(N,ge){return N===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===ge&&p[n.READ_FRAMEBUFFER]===ge?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ge),p[n.DRAW_FRAMEBUFFER]=ge,p[n.READ_FRAMEBUFFER]=ge,!0):p[N]===ge?!1:(n.bindFramebuffer(N,ge),p[N]=ge,!0)}function Ze(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),p[N]||null}function _t(N,ge){let De=v,Ue=!1;if(N){De=x.get(ge),De===void 0&&(De=[],x.set(ge,De));let Xe=N.textures;if(De.length!==Xe.length||De[0]!==n.COLOR_ATTACHMENT0){for(let Qe=0,ht=Xe.length;Qe<ht;Qe++)De[Qe]=n.COLOR_ATTACHMENT0+Qe;De.length=Xe.length,Ue=!0}}else De[0]!==n.BACK&&(De[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(De)}function St(N){return T!==N?(n.useProgram(N),T=N,!0):!1}let Mt={[Xl]:n.FUNC_ADD,[bx]:n.FUNC_SUBTRACT,[wx]:n.FUNC_REVERSE_SUBTRACT};Mt[Sx]=n.MIN,Mt[Mx]=n.MAX;let Rt={[Ch]:n.ZERO,[u0]:n.ONE,[h0]:n.SRC_COLOR,[ig]:n.SRC_ALPHA,[Ix]:n.SRC_ALPHA_SATURATE,[Rx]:n.DST_COLOR,[Tx]:n.DST_ALPHA,[Ex]:n.ONE_MINUS_SRC_COLOR,[sg]:n.ONE_MINUS_SRC_ALPHA,[Cx]:n.ONE_MINUS_DST_COLOR,[Ax]:n.ONE_MINUS_DST_ALPHA,[Px]:n.CONSTANT_COLOR,[Lx]:n.ONE_MINUS_CONSTANT_COLOR,[Dx]:n.CONSTANT_ALPHA,[Nx]:n.ONE_MINUS_CONSTANT_ALPHA};function Ye(N,ge,De,Ue,Xe,Qe,ht,We,qt,yt){if(N===Gl){f===!0&&(He(n.BLEND),f=!1);return}if(f===!1&&(te(n.BLEND),f=!0),N!==c0){if(N!==m||yt!==R){if((_!==Xl||A!==Xl)&&(n.blendEquation(n.FUNC_ADD),_=Xl,A=Xl),yt)switch(N){case fu:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case eg:n.blendFunc(n.ONE,n.ONE);break;case tg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ng:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Fn("WebGLState: Invalid blending: ",N);break}else switch(N){case fu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case eg:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tg:Fn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ng:Fn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fn("WebGLState: Invalid blending: ",N);break}E=null,M=null,S=null,d=null,w.set(0,0,0),D=0,m=N,R=yt}return}Xe=Xe||ge,Qe=Qe||De,ht=ht||Ue,(ge!==_||Xe!==A)&&(n.blendEquationSeparate(Mt[ge],Mt[Xe]),_=ge,A=Xe),(De!==E||Ue!==M||Qe!==S||ht!==d)&&(n.blendFuncSeparate(Rt[De],Rt[Ue],Rt[Qe],Rt[ht]),E=De,M=Ue,S=Qe,d=ht),(We.equals(w)===!1||qt!==D)&&(n.blendColor(We.r,We.g,We.b,qt),w.copy(We),D=qt),m=N,R=!1}function we(N,ge){N.side===to?He(n.CULL_FACE):te(n.CULL_FACE);let De=N.side===Gs;ge&&(De=!De),Re(De),N.blending===fu&&N.transparent===!1?Ye(Gl):Ye(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ue=N.stencilWrite;c.setTest(Ue),Ue&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Te(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(N){C!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),C=N)}function rt(N){N!==xx?(te(n.CULL_FACE),N!==k&&(N===Qm?n.cullFace(n.BACK):N===vx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),k=N}function Ne(N){N!==L&&(B&&n.lineWidth(N),L=N)}function Te(N,ge,De){N?(te(n.POLYGON_OFFSET_FILL),(I!==ge||F!==De)&&(I=ge,F=De,o.getReversed()&&(ge=-ge,De=-De),n.polygonOffset(ge,De))):He(n.POLYGON_OFFSET_FILL)}function ke(N){N?te(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function tt(N){N===void 0&&(N=n.TEXTURE0+Y-1),P!==N&&(n.activeTexture(N),P=N)}function ee(N,ge,De){De===void 0&&(P===null?De=n.TEXTURE0+Y-1:De=P);let Ue=J[De];Ue===void 0&&(Ue={type:void 0,texture:void 0},J[De]=Ue),(Ue.type!==N||Ue.texture!==ge)&&(P!==De&&(n.activeTexture(De),P=De),n.bindTexture(N,ge||u[N]),Ue.type=N,Ue.texture=ge)}function Ut(){let N=J[P];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Yt(){try{n.compressedTexImage2D(...arguments)}catch(N){Fn("WebGLState:",N)}}function en(){try{n.compressedTexImage3D(...arguments)}catch(N){Fn("WebGLState:",N)}}function $e(){try{n.texSubImage2D(...arguments)}catch(N){Fn("WebGLState:",N)}}function Ve(){try{n.texSubImage3D(...arguments)}catch(N){Fn("WebGLState:",N)}}function Me(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Fn("WebGLState:",N)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Fn("WebGLState:",N)}}function U(){try{n.texStorage2D(...arguments)}catch(N){Fn("WebGLState:",N)}}function a(){try{n.texStorage3D(...arguments)}catch(N){Fn("WebGLState:",N)}}function fe(){try{n.texImage2D(...arguments)}catch(N){Fn("WebGLState:",N)}}function z(){try{n.texImage3D(...arguments)}catch(N){Fn("WebGLState:",N)}}function Q(N){return g[N]!==void 0?g[N]:n.getParameter(N)}function le(N,ge){g[N]!==ge&&(n.pixelStorei(N,ge),g[N]=ge)}function ce(N){$.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function K(N){re.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),re.copy(N))}function oe(N,ge){let De=h.get(ge);De===void 0&&(De=new WeakMap,h.set(ge,De));let Ue=De.get(N);Ue===void 0&&(Ue=n.getUniformBlockIndex(ge,N.name),n.uniformBlockBinding(ge,Ue,Ue),De.set(N,Ue))}function Ce(N,ge,De){let Xe=h.get(ge).get(N);l[Xe]!==De&&(n.bindBufferBase(n.UNIFORM_BUFFER,Xe,De),l[Xe]=De)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),y={},g={},P=null,J={},p={},l={},x=new WeakMap,v=[],T=null,f=!1,m=null,_=null,E=null,M=null,A=null,S=null,d=null,w=new yi(0,0,0),D=0,R=!1,C=null,k=null,L=null,I=null,F=null,$.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:te,disable:He,bindFramebuffer:Je,getBoundFramebuffer:Ze,drawBuffers:_t,useProgram:St,setBlending:Ye,setMaterial:we,setFlipSided:Re,setCullFace:rt,setLineWidth:Ne,setPolygonOffset:Te,setScissorTest:ke,activeTexture:tt,bindTexture:ee,unbindTexture:Ut,compressedTexImage2D:Yt,compressedTexImage3D:en,texImage2D:fe,texImage3D:z,pixelStorei:le,getParameter:Q,updateUBOMapping:oe,uniformBlockBinding:Ce,texStorage2D:U,texStorage3D:a,texSubImage2D:$e,texSubImage3D:Ve,compressedTexSubImage2D:Me,compressedTexSubImage3D:Oe,scissor:ce,viewport:K,reset:Pe}}function LE(n,e,t,i,s,r,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ti,y=new WeakMap,g=new Set,p,x=new WeakMap,v=new Set,T=new FinalizationRegistry(U=>v.delete(U)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,a){return f?new OffscreenCanvas(U,a):su("canvas")}function _(U,a,fe){let z=1,Q=Oe(U);if((Q.width>fe||Q.height>fe)&&(z=fe/Math.max(Q.width,Q.height)),z<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let le=Math.floor(z*Q.width),ce=Math.floor(z*Q.height);p===void 0&&(p=m(le,ce));let K=a?m(le,ce):p;return K.width=le,K.height=ce,K.getContext("2d").drawImage(U,0,0,le,ce),Vn("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+le+"x"+ce+")."),K}else return"data"in U&&Vn("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),U;return U}function E(U){return U.type===Or&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function M(U){n.generateMipmap(U)}function A(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(U,a,fe,z,Q,le=!1){if(U!==null){if(n[U]!==void 0)return n[U];Vn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ce;z&&(ce=e.get("EXT_texture_norm16"),ce||Vn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=a;if(a===n.RED&&(fe===n.FLOAT&&(K=n.R32F),fe===n.HALF_FLOAT&&(K=n.R16F),fe===n.UNSIGNED_BYTE&&(K=n.R8),fe===n.UNSIGNED_SHORT&&ce&&(K=ce.R16_EXT),fe===n.SHORT&&ce&&(K=ce.R16_SNORM_EXT)),a===n.RED_INTEGER&&(fe===n.UNSIGNED_BYTE&&(K=n.R8UI),fe===n.UNSIGNED_SHORT&&(K=n.R16UI),fe===n.UNSIGNED_INT&&(K=n.R32UI),fe===n.BYTE&&(K=n.R8I),fe===n.SHORT&&(K=n.R16I),fe===n.INT&&(K=n.R32I)),a===n.RG&&(fe===n.FLOAT&&(K=n.RG32F),fe===n.HALF_FLOAT&&(K=n.RG16F),fe===n.UNSIGNED_BYTE&&(K=n.RG8),fe===n.UNSIGNED_SHORT&&ce&&(K=ce.RG16_EXT),fe===n.SHORT&&ce&&(K=ce.RG16_SNORM_EXT)),a===n.RG_INTEGER&&(fe===n.UNSIGNED_BYTE&&(K=n.RG8UI),fe===n.UNSIGNED_SHORT&&(K=n.RG16UI),fe===n.UNSIGNED_INT&&(K=n.RG32UI),fe===n.BYTE&&(K=n.RG8I),fe===n.SHORT&&(K=n.RG16I),fe===n.INT&&(K=n.RG32I)),a===n.RGB_INTEGER&&(fe===n.UNSIGNED_BYTE&&(K=n.RGB8UI),fe===n.UNSIGNED_SHORT&&(K=n.RGB16UI),fe===n.UNSIGNED_INT&&(K=n.RGB32UI),fe===n.BYTE&&(K=n.RGB8I),fe===n.SHORT&&(K=n.RGB16I),fe===n.INT&&(K=n.RGB32I)),a===n.RGBA_INTEGER&&(fe===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),fe===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),fe===n.UNSIGNED_INT&&(K=n.RGBA32UI),fe===n.BYTE&&(K=n.RGBA8I),fe===n.SHORT&&(K=n.RGBA16I),fe===n.INT&&(K=n.RGBA32I)),a===n.RGB&&(fe===n.UNSIGNED_SHORT&&ce&&(K=ce.RGB16_EXT),fe===n.SHORT&&ce&&(K=ce.RGB16_SNORM_EXT),fe===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),fe===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),a===n.RGBA){let oe=le?hh:ui.getTransfer(Q);fe===n.FLOAT&&(K=n.RGBA32F),fe===n.HALF_FLOAT&&(K=n.RGBA16F),fe===n.UNSIGNED_BYTE&&(K=oe===ki?n.SRGB8_ALPHA8:n.RGBA8),fe===n.UNSIGNED_SHORT&&ce&&(K=ce.RGBA16_EXT),fe===n.SHORT&&ce&&(K=ce.RGBA16_SNORM_EXT),fe===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),fe===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function d(U,a){let fe;return U?a===null||a===_o||a===Yl?fe=n.DEPTH24_STENCIL8:a===Or?fe=n.DEPTH32F_STENCIL8:a===du&&(fe=n.DEPTH24_STENCIL8,Vn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===_o||a===Yl?fe=n.DEPTH_COMPONENT24:a===Or?fe=n.DEPTH_COMPONENT32F:a===du&&(fe=n.DEPTH_COMPONENT16),fe}function w(U,a){return E(U)===!0||U.isFramebufferTexture&&U.minFilter!==Oi&&U.minFilter!==ss?Math.log2(Math.max(a.width,a.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?a.mipmaps.length:1}function D(U){let a=new WeakRef(U);i.get(U).__ref=a,v.add(a),T.register(U,a,a)}function R(U){let a=i.get(U).__ref;a!==void 0&&(v.delete(a),T.unregister(a))}function C(U){L(U.target)}function k(U){I(U.target)}function L(U){U.removeEventListener("dispose",C),R(U),Y(U),U.isVideoTexture&&y.delete(U),U.isHTMLTexture&&g.delete(U)}function I(U){U.removeEventListener("dispose",k),R(U),q(U)}function F(){for(let U of v){let a=U.deref();a!==void 0&&(a.isRenderTarget===!0?I(a):L(a))}v.clear(),g.clear()}function Y(U){let a=i.get(U);if(a.__webglInit===void 0)return;let fe=U.source,z=x.get(fe);if(z){let Q=z[a.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(U),Object.keys(z).length===0&&x.delete(fe)}i.remove(U)}function B(U){let a=i.get(U);n.deleteTexture(a.__webglTexture);let fe=U.source,z=x.get(fe);delete z[a.__cacheKey],o.memory.textures--}function q(U){let a=i.get(U);a.__depthDisposeCallback&&a.__depthDisposeCallback();let fe=U.depthTexture;if(fe&&fe.renderTarget===U&&L(fe),U.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(a.__webglFramebuffer[Q]))for(let le=0;le<a.__webglFramebuffer[Q].length;le++)n.deleteFramebuffer(a.__webglFramebuffer[Q][le]);else n.deleteFramebuffer(a.__webglFramebuffer[Q]);a.__webglDepthbuffer&&n.deleteRenderbuffer(a.__webglDepthbuffer[Q])}else{if(Array.isArray(a.__webglFramebuffer))for(let Q=0;Q<a.__webglFramebuffer.length;Q++)n.deleteFramebuffer(a.__webglFramebuffer[Q]);else n.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&n.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&n.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let Q=0;Q<a.__webglColorRenderbuffer.length;Q++)a.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(a.__webglColorRenderbuffer[Q]);a.__webglDepthRenderbuffer&&n.deleteRenderbuffer(a.__webglDepthRenderbuffer)}let z=U.textures;for(let Q=0,le=z.length;Q<le;Q++){let ce=i.get(z[Q]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),o.memory.textures--),i.remove(z[Q])}i.remove(U)}let H=0;function P(){H=0}function J(){return H}function V(U){H=U}function X(){let U=H;return U>=s.maxTextures&&Vn("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,U}function $(U){let a=[];return a.push(U.wrapS),a.push(U.wrapT),a.push(U.wrapR||0),a.push(U.magFilter),a.push(U.minFilter),a.push(U.anisotropy),a.push(U.internalFormat),a.push(U.format),a.push(U.type),a.push(U.generateMipmaps),a.push(U.mipmapsAutoUpdate),a.push(U.premultiplyAlpha),a.push(U.flipY),a.push(U.unpackAlignment),a.push(U.colorSpace),a.join()}function re(U,a){let fe=i.get(U);if(U.isVideoTexture&&Ve(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&fe.__version!==U.version){let z=U.image;if(z===null)Vn("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)Vn("WebGLRenderer: Texture marked for update but image is incomplete");else{Ye(fe,U,a);return}}else U.isExternalTexture&&(fe.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,fe.__webglTexture,n.TEXTURE0+a)}function ue(U,a){let fe=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&fe.__version!==U.version){Ye(fe,U,a);return}else U.isExternalTexture&&(fe.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,fe.__webglTexture,n.TEXTURE0+a)}function u(U,a){let fe=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&fe.__version!==U.version){Ye(fe,U,a);return}t.bindTexture(n.TEXTURE_3D,fe.__webglTexture,n.TEXTURE0+a)}function te(U,a){let fe=i.get(U);if(U.version>0&&fe.__version!==U.version){we(fe,U,a);return}t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture,n.TEXTURE0+a)}let He={[nl]:n.REPEAT,[zo]:n.CLAMP_TO_EDGE,[Od]:n.MIRRORED_REPEAT},Je={[Oi]:n.NEAREST,[f0]:n.NEAREST_MIPMAP_NEAREST,[pg]:n.NEAREST_MIPMAP_LINEAR,[ss]:n.LINEAR,[Ox]:n.LINEAR_MIPMAP_NEAREST,[no]:n.LINEAR_MIPMAP_LINEAR},Ze={[Hx]:n.NEVER,[Mg]:n.ALWAYS,[Vx]:n.LESS,[wg]:n.LEQUAL,[Wx]:n.EQUAL,[Sg]:n.GEQUAL,[qx]:n.GREATER,[Gx]:n.NOTEQUAL};function _t(U,a){let fe=a.magFilter,z=a.minFilter;if(a.type===Or&&a.format!==Ho&&a.format!==qo&&e.has("OES_texture_float_linear")===!1&&((fe!==Oi||z!==Oi&&z!==f0)&&Bo("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),fe=Oi,z=z!==Oi&&z!==ss&&a.mipmaps.length>0?f0:Oi),n.texParameteri(U,n.TEXTURE_WRAP_S,He[a.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,He[a.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,He[a.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Je[fe]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Je[z]),a.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Ze[a.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===Oi||a.minFilter!==pg&&a.minFilter!==no||a.type===Or&&e.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,s.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function St(U,a){let fe=!1;U.__webglInit===void 0&&(U.__webglInit=!0,a.addEventListener("dispose",C),D(a));let z=a.source,Q=x.get(z);Q===void 0&&(Q={},x.set(z,Q));let le=$(a);if(le!==U.__cacheKey){Q[le]===void 0&&(Q[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,fe=!0),Q[le].usedTimes++;let ce=Q[U.__cacheKey];ce!==void 0&&(Q[U.__cacheKey].usedTimes--,ce.usedTimes===0&&B(a)),U.__cacheKey=le,U.__webglTexture=Q[le].texture}return fe}function Mt(U,a,fe){return Math.floor(Math.floor(U/fe)/a)}function Rt(U,a,fe,z){let le=U.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,a.width,a.height,fe,z,a.data);else{le.sort((Pe,N)=>Pe.start-N.start);let ce=0;for(let Pe=1;Pe<le.length;Pe++){let N=le[ce],ge=le[Pe],De=N.start+N.count,Ue=Mt(ge.start,a.width,4),Xe=Mt(N.start,a.width,4);ge.start<=De+1&&Ue===Xe&&Mt(ge.start+ge.count-1,a.width,4)===Ue?N.count=Math.max(N.count,ge.start+ge.count-N.start):(++ce,le[ce]=ge)}le.length=ce+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),Ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,a.width);for(let Pe=0,N=le.length;Pe<N;Pe++){let ge=le[Pe],De=Math.floor(ge.start/4),Ue=Math.ceil(ge.count/4),Xe=De%a.width,Qe=Math.floor(De/a.width),ht=Ue,We=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Qe),t.texSubImage2D(n.TEXTURE_2D,0,Xe,Qe,ht,We,fe,z,a.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function Ye(U,a,fe){let z=n.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(z=n.TEXTURE_2D_ARRAY),a.isData3DTexture&&(z=n.TEXTURE_3D);let Q=St(U,a),le=a.source;t.bindTexture(z,U.__webglTexture,n.TEXTURE0+fe);let ce=i.get(le);if(le.version!==ce.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+fe),(typeof ImageBitmap<"u"&&a.image instanceof ImageBitmap)===!1){let We=ui.getPrimaries(ui.workingColorSpace),qt=a.colorSpace===Sa?null:ui.getPrimaries(a.colorSpace),yt=a.colorSpace===Sa||We===qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}t.pixelStorei(n.UNPACK_ALIGNMENT,a.unpackAlignment);let oe=_(a.image,!1,s.maxTextureSize);oe=Me(a,oe);let Ce=r.convert(a.format,a.colorSpace),Pe=r.convert(a.type),N=S(a.internalFormat,Ce,Pe,a.normalized,a.colorSpace,a.isVideoTexture);_t(z,a);let ge,De=a.mipmaps,Ue=a.isVideoTexture!==!0,Xe=ce.__version===void 0||Q===!0,Qe=le.dataReady,ht=w(a,oe);if(a.isDepthTexture)N=d(a.format===qo,a.type),Xe&&(Ue?t.texStorage2D(n.TEXTURE_2D,1,N,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,N,oe.width,oe.height,0,Ce,Pe,null));else if(a.isDataTexture)if(De.length>0){Ue&&Xe&&t.texStorage2D(n.TEXTURE_2D,ht,N,De[0].width,De[0].height);for(let We=0,qt=De.length;We<qt;We++)ge=De[We],Ue?Qe&&t.texSubImage2D(n.TEXTURE_2D,We,0,0,ge.width,ge.height,Ce,Pe,ge.data):t.texImage2D(n.TEXTURE_2D,We,N,ge.width,ge.height,0,Ce,Pe,ge.data);a.generateMipmaps=!1}else Ue?(Xe&&t.texStorage2D(n.TEXTURE_2D,ht,N,oe.width,oe.height),Qe&&Rt(a,oe,Ce,Pe)):t.texImage2D(n.TEXTURE_2D,0,N,oe.width,oe.height,0,Ce,Pe,oe.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){Ue&&Xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ht,N,De[0].width,De[0].height,oe.depth);for(let We=0,qt=De.length;We<qt;We++)if(ge=De[We],a.format!==hr)if(Ce!==null)if(Ue){if(Qe)if(a.layerUpdates.size>0){let yt=Pg(ge.width,ge.height,a.format,a.type);for(let at of a.layerUpdates){let Ht=ge.data.subarray(at*yt/ge.data.BYTES_PER_ELEMENT,(at+1)*yt/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,We,0,0,at,ge.width,ge.height,1,Ce,Ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,We,0,0,0,ge.width,ge.height,oe.depth,Ce,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,We,N,ge.width,ge.height,oe.depth,0,ge.data,0,0);else Vn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?Qe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,We,0,0,0,ge.width,ge.height,oe.depth,Ce,Pe,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,We,N,ge.width,ge.height,oe.depth,0,Ce,Pe,ge.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{Ue&&Xe&&t.texStorage2D(n.TEXTURE_2D,ht,N,De[0].width,De[0].height);for(let We=0,qt=De.length;We<qt;We++)ge=De[We],a.format!==hr?Ce!==null?Ue?Qe&&t.compressedTexSubImage2D(n.TEXTURE_2D,We,0,0,ge.width,ge.height,Ce,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,We,N,ge.width,ge.height,0,ge.data):Vn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?Qe&&t.texSubImage2D(n.TEXTURE_2D,We,0,0,ge.width,ge.height,Ce,Pe,ge.data):t.texImage2D(n.TEXTURE_2D,We,N,ge.width,ge.height,0,Ce,Pe,ge.data)}else if(a.isDataArrayTexture)if(Ue){if(Xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ht,N,oe.width,oe.height,oe.depth),Qe)if(a.layerUpdates.size>0){let We=Pg(oe.width,oe.height,a.format,a.type);for(let qt of a.layerUpdates){let yt=oe.data.subarray(qt*We/oe.data.BYTES_PER_ELEMENT,(qt+1)*We/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qt,oe.width,oe.height,1,Ce,Pe,yt)}a.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Ce,Pe,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,oe.width,oe.height,oe.depth,0,Ce,Pe,oe.data);else if(a.isData3DTexture)Ue?(Xe&&t.texStorage3D(n.TEXTURE_3D,ht,N,oe.width,oe.height,oe.depth),Qe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Ce,Pe,oe.data)):t.texImage3D(n.TEXTURE_3D,0,N,oe.width,oe.height,oe.depth,0,Ce,Pe,oe.data);else if(a.isFramebufferTexture){if(Xe)if(Ue)t.texStorage2D(n.TEXTURE_2D,ht,N,oe.width,oe.height);else{let We=oe.width,qt=oe.height;for(let yt=0;yt<ht;yt++)t.texImage2D(n.TEXTURE_2D,yt,N,We,qt,0,Ce,Pe,null),We>>=1,qt>>=1}}else if(a.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let We=n.canvas;if(We.getAttribute("content")!=="drawable"&&We.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==We){We.appendChild(oe),g.add(a),We.onpaint=Ht=>{let un=Ht.changedElements;for(let Dn of g)un.includes(Dn.image)&&(Dn.needsUpdate=!0)},We.requestPaint();return}let qt;try{qt=We.getElementImageDefaultSize(oe)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;We.requestPaint();return}let yt=Math.ceil(qt.width),at=Math.ceil(qt.height);if(yt===0||at===0)return;(Xe||U.__width!==yt||U.__height!==at)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,yt,at,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=yt,U.__height=at),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,oe,{width:yt,height:at}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(De.length>0){if(Ue&&Xe){let We=Oe(De[0]);t.texStorage2D(n.TEXTURE_2D,ht,N,We.width,We.height)}for(let We=0,qt=De.length;We<qt;We++)ge=De[We],Ue?Qe&&t.texSubImage2D(n.TEXTURE_2D,We,0,0,Ce,Pe,ge):t.texImage2D(n.TEXTURE_2D,We,N,Ce,Pe,ge);a.generateMipmaps=!1}else if(Ue){if(Xe){let We=Oe(oe);t.texStorage2D(n.TEXTURE_2D,ht,N,We.width,We.height)}Qe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Pe,oe)}else t.texImage2D(n.TEXTURE_2D,0,N,Ce,Pe,oe);E(a)&&a.mipmapsAutoUpdate===!0&&M(z),ce.__version=le.version,a.onUpdate&&a.onUpdate(a)}U.__version=a.version}function we(U,a,fe){if(a.image.length!==6)return;let z=St(U,a),Q=a.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+fe);let le=i.get(Q);if(Q.version!==le.__version||z===!0){t.activeTexture(n.TEXTURE0+fe);let ce=ui.getPrimaries(ui.workingColorSpace),K=a.colorSpace===Sa?null:ui.getPrimaries(a.colorSpace),oe=a.colorSpace===Sa||ce===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Ce=a.isCompressedTexture||a.image[0].isCompressedTexture,Pe=a.image[0]&&a.image[0].isDataTexture,N=[];for(let at=0;at<6;at++)!Ce&&!Pe?N[at]=_(a.image[at],!0,s.maxCubemapSize):N[at]=Pe?a.image[at].image:a.image[at],N[at]=Me(a,N[at]);let ge=N[0],De=r.convert(a.format,a.colorSpace),Ue=r.convert(a.type),Xe=S(a.internalFormat,De,Ue,a.normalized,a.colorSpace),Qe=a.isVideoTexture!==!0,ht=le.__version===void 0||z===!0,We=Q.dataReady,qt=w(a,ge);_t(n.TEXTURE_CUBE_MAP,a);let yt;if(a.isDepthTexture){if(Xe=d(a.format===qo,a.type),ht)if(Qe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Xe,ge.width,ge.height);else for(let at=0;at<6;at++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Xe,ge.width,ge.height,0,De,Ue,null)}else if(Ce){Qe&&ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Xe,ge.width,ge.height);for(let at=0;at<6;at++){yt=N[at].mipmaps;for(let Ht=0;Ht<yt.length;Ht++){let un=yt[Ht];a.format!==hr?De!==null?Qe?We&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht,0,0,un.width,un.height,De,un.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht,Xe,un.width,un.height,0,un.data):Vn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?We&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht,0,0,un.width,un.height,De,Ue,un.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht,Xe,un.width,un.height,0,De,Ue,un.data)}}}else{if(yt=a.mipmaps,Qe&&ht){yt.length>0&&qt++;let at=Oe(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Xe,at.width,at.height)}for(let at=0;at<6;at++)if(Pe){Qe?We&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,N[at].width,N[at].height,De,Ue,N[at].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Xe,N[at].width,N[at].height,0,De,Ue,N[at].data);for(let Ht=0;Ht<yt.length;Ht++){let Dn=yt[Ht].image[at].image;Qe?We&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht+1,0,0,Dn.width,Dn.height,De,Ue,Dn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht+1,Xe,Dn.width,Dn.height,0,De,Ue,Dn.data)}}else{Qe?We&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,De,Ue,N[at]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Xe,De,Ue,N[at]);for(let Ht=0;Ht<yt.length;Ht++){let un=yt[Ht];Qe?We&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht+1,0,0,De,Ue,un.image[at]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht+1,Xe,De,Ue,un.image[at])}}}E(a)&&a.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),le.__version=Q.version,a.onUpdate&&a.onUpdate(a)}U.__version=a.version}function Re(U,a,fe,z,Q,le){let ce=r.convert(fe.format,fe.colorSpace),K=r.convert(fe.type),oe=S(fe.internalFormat,ce,K,fe.normalized,fe.colorSpace),Ce=i.get(a),Pe=i.get(fe);if(Pe.__renderTarget=a,!Ce.__hasExternalTextures){let N=Math.max(1,a.width>>le),ge=Math.max(1,a.height>>le);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,le,oe,N,ge,a.depth,0,ce,K,null):t.texImage2D(Q,le,oe,N,ge,0,ce,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),$e(a)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,Q,Pe.__webglTexture,0,en(a)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,z,Q,Pe.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(U,a,fe){if(n.bindRenderbuffer(n.RENDERBUFFER,U),a.depthBuffer){let z=a.depthTexture,Q=z&&z.isDepthTexture?z.type:null,le=d(a.stencilBuffer,Q),ce=a.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;$e(a)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,en(a),le,a.width,a.height):fe?n.renderbufferStorageMultisample(n.RENDERBUFFER,en(a),le,a.width,a.height):n.renderbufferStorage(n.RENDERBUFFER,le,a.width,a.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,U)}else{let z=a.textures;for(let Q=0;Q<z.length;Q++){let le=z[Q],ce=r.convert(le.format,le.colorSpace),K=r.convert(le.type),oe=S(le.internalFormat,ce,K,le.normalized,le.colorSpace);$e(a)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,en(a),oe,a.width,a.height):fe?n.renderbufferStorageMultisample(n.RENDERBUFFER,en(a),oe,a.width,a.height):n.renderbufferStorage(n.RENDERBUFFER,oe,a.width,a.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(U,a,fe){let z=a.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(a.depthTexture);Q.__renderTarget=a;let le=z?a.depthTexture.image[0]:a.depthTexture.image;(!Q.__webglTexture||le.width!==a.width||le.height!==a.height)&&(le.width=a.width,le.height=a.height,a.depthTexture.needsUpdate=!0),z?te(a.depthTexture,0):re(a.depthTexture,0);let ce=Q.__webglTexture,K=en(a),oe=z?n.TEXTURE_CUBE_MAP_POSITIVE_X+fe:n.TEXTURE_2D,Ce=a.depthTexture.format===qo?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(a.depthTexture.format===Ho)$e(a)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,oe,ce,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,oe,ce,0);else if(a.depthTexture.format===qo)$e(a)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,oe,ce,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,oe,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(U){let a=i.get(U),fe=U.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==U.depthTexture){let z=U.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),z){let Q=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,z.removeEventListener("dispose",Q)};z.addEventListener("dispose",Q),a.__depthDisposeCallback=Q}a.__boundDepthTexture=z}if(U.depthTexture&&!a.__autoAllocateDepthBuffer)if(fe)for(let z=0;z<6;z++)Ne(a.__webglFramebuffer[z],U,z);else U.texture.mipmaps.length>0?Ne(a.__webglFramebuffer[0],U,0):Ne(a.__webglFramebuffer,U,0);else if(fe){a.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(n.FRAMEBUFFER,a.__webglFramebuffer[z]),a.__webglDepthbuffer[z]===void 0)a.__webglDepthbuffer[z]=n.createRenderbuffer(),rt(a.__webglDepthbuffer[z],U,!1);else{let Q=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=a.__webglDepthbuffer[z];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,le)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,a.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=n.createRenderbuffer(),rt(a.__webglDepthbuffer,U,!1);else{let Q=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=a.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(U,a,fe){let z=i.get(U);a!==void 0&&Re(z.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),fe!==void 0&&Te(U)}function tt(U){let a=U.texture,fe=i.get(U),z=i.get(a);U.addEventListener("dispose",k),D(U);let Q=U.textures,le=U.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(ce||(z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture()),z.__version=a.version,o.memory.textures++),le){fe.__webglFramebuffer=[];for(let K=0;K<6;K++)if(a.mipmaps.length>0){fe.__webglFramebuffer[K]=[];for(let oe=0;oe<a.mipmaps.length;oe++)fe.__webglFramebuffer[K][oe]=n.createFramebuffer()}else fe.__webglFramebuffer[K]=n.createFramebuffer()}else{if(a.mipmaps.length>0){fe.__webglFramebuffer=[];for(let K=0;K<a.mipmaps.length;K++)fe.__webglFramebuffer[K]=n.createFramebuffer()}else fe.__webglFramebuffer=n.createFramebuffer();if(ce)for(let K=0,oe=Q.length;K<oe;K++){let Ce=i.get(Q[K]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&$e(U)===!1){fe.__webglMultisampledFramebuffer=n.createFramebuffer(),fe.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let oe=Q[K];fe.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,fe.__webglColorRenderbuffer[K]);let Ce=r.convert(oe.format,oe.colorSpace),Pe=r.convert(oe.type),N=S(oe.internalFormat,Ce,Pe,oe.normalized,oe.colorSpace,U.isXRRenderTarget===!0),ge=en(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,N,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,fe.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(fe.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(fe.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture),_t(n.TEXTURE_CUBE_MAP,a);for(let K=0;K<6;K++)if(a.mipmaps.length>0)for(let oe=0;oe<a.mipmaps.length;oe++)Re(fe.__webglFramebuffer[K][oe],U,a,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,oe);else Re(fe.__webglFramebuffer[K],U,a,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(a)?M(n.TEXTURE_CUBE_MAP):a.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let K=0,oe=Q.length;K<oe;K++){let Ce=Q[K],Pe=i.get(Ce),N=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(N=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Pe.__webglTexture),_t(N,Ce),Re(fe.__webglFramebuffer,U,Ce,n.COLOR_ATTACHMENT0+K,N,0),E(Ce)&&M(N)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(K=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,z.__webglTexture),_t(K,a),a.mipmaps.length>0)for(let oe=0;oe<a.mipmaps.length;oe++)Re(fe.__webglFramebuffer[oe],U,a,n.COLOR_ATTACHMENT0,K,oe);else Re(fe.__webglFramebuffer,U,a,n.COLOR_ATTACHMENT0,K,0);E(a)?M(K):a.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Te(U)}function ee(U){let a=U.textures;for(let fe=0,z=a.length;fe<z;fe++){let Q=a[fe];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let le=A(U),ce=i.get(Q).__webglTexture;t.bindTexture(le,ce),M(le),t.unbindTexture()}}}let Ut=[];function Yt(U){if(U.samples>0){if($e(U)===!1){let a=U.textures,fe=U.width,z=U.height,Q=n.COLOR_BUFFER_BIT,le=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(U),K=a.length>1;if(K)for(let Ce=0;Ce<a.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Ce=0;Ce<a.length;Ce++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[Ce]);let Pe=i.get(a[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,fe,z,0,0,fe,z,Q,n.NEAREST),l===!0&&(Ut.length=0,Ut.push(n.COLOR_ATTACHMENT0+Ce),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Ut.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let Ce=0;Ce<a.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,ce.__webglColorRenderbuffer[Ce]);let Pe=i.get(a[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let a=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[a])}}}function en(U){return Math.min(s.maxSamples,U.samples)}function $e(U){let a=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function Ve(U){let a=o.render.frame;y.get(U)!==a&&(y.set(U,a),U.update())}function Me(U,a){let fe=U.colorSpace,z=U.format,Q=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||fe!==Hl&&fe!==Sa&&(ui.getTransfer(fe)===ki?(z!==hr||Q!==Ur)&&Vn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fn("WebGLTextures: Unsupported texture color space:",fe)),a}function Oe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=P,this.getTextureUnits=J,this.setTextureUnits=V,this.setTexture2D=re,this.setTexture2DArray=ue,this.setTexture3D=u,this.setTextureCube=te,this.rebindTextures=ke,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=$e,this.dispose=F}function DE(n,e){function t(i,s=Sa){let r,o=ui.getTransfer(s);if(i===Ur)return n.UNSIGNED_BYTE;if(i===p0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===m0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xg)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mg)return n.BYTE;if(i===gg)return n.SHORT;if(i===du)return n.UNSIGNED_SHORT;if(i===d0)return n.INT;if(i===_o)return n.UNSIGNED_INT;if(i===Or)return n.FLOAT;if(i===bo)return n.HALF_FLOAT;if(i===vg)return n.ALPHA;if(i===_g)return n.RGB;if(i===hr)return n.RGBA;if(i===Ho)return n.DEPTH_COMPONENT;if(i===qo)return n.DEPTH_STENCIL;if(i===pu)return n.RED;if(i===g0)return n.RED_INTEGER;if(i===cl)return n.RG;if(i===y0)return n.RG_INTEGER;if(i===x0)return n.RGBA_INTEGER;if(i===Lh||i===Dh||i===Nh||i===kh)if(o===ki)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===v0||i===_0||i===b0||i===w0)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===v0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===b0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===w0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===S0||i===M0||i===E0||i===T0||i===A0||i===Uh||i===R0)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===S0||i===M0)return o===ki?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===E0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===T0)return r.COMPRESSED_R11_EAC;if(i===A0)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Uh)return r.COMPRESSED_RG11_EAC;if(i===R0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===C0||i===I0||i===P0||i===L0||i===D0||i===N0||i===k0||i===U0||i===O0||i===F0||i===z0||i===B0||i===H0||i===V0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===C0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===I0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===P0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===L0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===D0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===N0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===k0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===U0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===O0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===F0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===z0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===B0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===H0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===V0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===W0||i===q0||i===G0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===W0)return o===ki?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===q0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===G0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===X0||i===Y0||i===Oh||i===$0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===X0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Y0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yl?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var NE=`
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

}`,Xg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new _h(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new fs({vertexShader:NE,fragmentShader:kE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yg=class extends Vo{constructor(e,t){super();let i=this,s=null,r=1,o=null,c="local-floor",l=1,h=null,y=null,g=null,p=null,x=null,v=null,T=typeof XRWebGLBinding<"u",f=new Xg,m={},_=t.getContextAttributes(),E=null,M=null,A=[],S=[],d=new ti,w=null,D=null,R=new Es;R.viewport=new Pi;let C=new Es;C.viewport=new Pi;let k=[R,C],L=new a0,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=A[$];return re===void 0&&(re=new au,A[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=A[$];return re===void 0&&(re=new au,A[$]=re),re.getGripSpace()},this.getHand=function($){let re=A[$];return re===void 0&&(re=new au,A[$]=re),re.getHandSpace()};function Y($){let re=S.indexOf($.inputSource);if(re===-1)return;let ue=A[re];ue!==void 0&&(ue.update($.inputSource,$.frame,h||o),ue.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let $=0;$<A.length;$++){let re=S[$];re!==null&&(S[$]=null,A[$].disconnect(re))}I=null,F=null,f.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(E),x=null,p=null,g=null,s=null,M=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(d.width,d.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Vn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){c=$,i.isPresenting===!0&&Vn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(d),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,u=null,te=null;_.depth&&(te=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=_.stencil?qo:Ho,u=_.stencil?Yl:_o);let He={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};g=this.getBinding(),p=g.createProjectionLayer(He),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new qs(p.textureWidth,p.textureHeight,{format:hr,type:Ur,depthTexture:new ba(p.textureWidth,p.textureHeight,u,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ue={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),M=new qs(x.framebufferWidth,x.framebufferHeight,{format:hr,type:Ur,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(c),X.setContext(s),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function q($){for(let re=0;re<$.removed.length;re++){let ue=$.removed[re],u=S.indexOf(ue);u>=0&&(S[u]=null,A[u].disconnect(ue))}for(let re=0;re<$.added.length;re++){let ue=$.added[re],u=S.indexOf(ue);if(u===-1){for(let He=0;He<A.length;He++)if(He>=S.length){S.push(ue),u=He;break}else if(S[He]===null){S[He]=ue,u=He;break}if(u===-1)break}let te=A[u];te&&te.connect(ue)}}function H($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let re=$.near,ue=$.far;f.texture!==null&&(f.depthNear>0&&(re=f.depthNear),f.depthFar>0&&(ue=f.depthFar)),L.near=C.near=R.near=re,L.far=C.far=R.far=ue,(I!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,F=L.far),L.layers.mask=$.layers.mask|6,R.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let u=$.parent,te=L.cameras;H(L,u);for(let He=0;He<te.length;He++)H(te[He],u);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),P($,L,u)};function P($,re,ue){ue===null?$.matrix.copy(re.matrixWorld):($.matrix.copy(ue.matrixWorld),$.matrix.invert(),$.matrix.multiply(re.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=zd*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function($){return m[$]};let J=null;function V($,re){if(y=re.getViewerPose(h||o),v=re,y!==null){let ue=y.views;x!==null&&(e.setRenderTargetFramebuffer(M,x.framebuffer),e.setRenderTarget(M));let u=!1;ue.length!==L.cameras.length&&(L.cameras.length=0,u=!0);for(let Ze=0;Ze<ue.length;Ze++){let _t=ue[Ze],St=null;if(x!==null)St=x.getViewport(_t);else{let Rt=g.getViewSubImage(p,_t);St=Rt.viewport,Ze===0&&(e.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(M))}let Mt=k[Ze];Mt===void 0&&(Mt=new Es,Mt.layers.enable(Ze),Mt.viewport=new Pi,k[Ze]=Mt),Mt.matrix.fromArray(_t.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(_t.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(St.x,St.y,St.width,St.height),Ze===0&&(L.matrix.copy(Mt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),u===!0&&L.cameras.push(Mt)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){g=i.getBinding();let Ze=g.getDepthInformation(ue[0]);Ze&&Ze.isValid&&Ze.texture&&f.init(Ze,s.renderState)}if(te&&te.includes("camera-access")&&T){e.state.unbindTexture(),g=i.getBinding();for(let Ze=0;Ze<ue.length;Ze++){let _t=ue[Ze].camera;if(_t){let St=m[_t];St||(St=new _h,m[_t]=St);let Mt=g.getCameraImage(_t);St.sourceTexture=Mt}}}}for(let ue=0;ue<A.length;ue++){let u=S[ue],te=A[ue];u!==null&&te!==void 0&&te.update(u,re,h||o)}J&&J($,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),v=null}let X=new wv;X.setAnimationLoop(V),this.setAnimationLoop=function($){J=$},this.dispose=function(){}}},UE=new $n,Lv=new Xn;Lv.set(-1,0,0,0,1,0,0,0,1);function OE(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Rg(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),g(f,m)):m.isMeshPhongMaterial?(r(f,m),y(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),p(f,m),m.isMeshPhysicalMaterial&&x(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),v(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),T(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&c(f,m)):m.isPointsMaterial?l(f,m,_,E):m.isSpriteMaterial?h(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Gs&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Gs&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=e.get(m),E=_.envMap,M=_.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(UE.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Lv),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function c(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,_,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=E*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function y(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function g(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function x(f,m,_){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gs&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,m){m.matcap&&(f.matcap.value=m.matcap)}function T(f,m){let _=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function FE(n,e,t,i){let s={},r={};function o(_,E){let M=E.program;i.uniformBlockBinding(_,M,s[_.id])}function c(_,E){let M=s[_.id];M===void 0&&(v(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",f));let A=E.program;i.updateUBOMapping(_,A);let S=e.render.frame;r[_.id]!==S&&(h(_),r[_.id]=S)}function l(_){let E=n.createBuffer(),M=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function h(_){let E=s[_.id],M=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let S=0,d=M.length;S<d;S++){let w=M[S];if(Array.isArray(w))for(let D=0,R=w.length;D<R;D++)y(w[D],S,D,A);else y(w,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function y(_,E,M,A){if(p(_,E,M,A)===!0){let S=_.__offset,d=_.value;if(Array.isArray(d)){let w=0;for(let D=0;D<d.length;D++){let R=d[D],C=T(R,!0);g(R,_.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else g(d,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function g(_,E,M){typeof _=="number"||typeof _=="boolean"?E[M]=_:_.isMatrix3?(E[M]=_.elements[0],E[M+1]=_.elements[1],E[M+2]=_.elements[2],E[M+3]=0,E[M+4]=_.elements[3],E[M+5]=_.elements[4],E[M+6]=_.elements[5],E[M+7]=0,E[M+8]=_.elements[6],E[M+9]=_.elements[7],E[M+10]=_.elements[8],E[M+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-M),M):_.toArray(E,M)}function p(_,E,M,A){let S=_.value,d=E+"_"+M;if(Array.isArray(S)){A[d]===void 0&&(A[d]=[]);let w=A[d],D=!1;for(let R=0;R<S.length;R++)x(S[R],w,R)===!0&&(D=!0);return D}return x(S,A,d)}function x(_,E,M){if(E[M]===void 0)return typeof _=="number"||typeof _=="boolean"?E[M]=_:ArrayBuffer.isView(_)?E[M]=_.slice():E[M]=_.clone(),!0;{let A=E[M];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return E[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function v(_){let E=_.uniforms,M=0,A=16;for(let d=0,w=E.length;d<w;d++){let D=Array.isArray(E[d])?E[d]:[E[d]];for(let R=0,C=D.length;R<C;R++){let k=D[R],L=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(E[d])||Array.isArray(k.value),F=M;for(let B=0,q=L.length;B<q;B++){let H=L[B],P=T(H,I),J=M%A,V=J%P.boundary,X=J+V;M+=V,X!==0&&A-X<P.storage&&(M+=A-X),B===0&&(F=M),M+=P.storage}let Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((M-F)/Float32Array.BYTES_PER_ELEMENT),k.__offset=F}}let S=M%A;return S>0&&(M+=A-S),_.__size=M,_.__cache={},this}function T(_,E){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Vn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Vn("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(_){let E=_.target;E.removeEventListener("dispose",f),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:c,dispose:m}}var zE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Go=null;function BE(){return Go===null&&(Go=new Nr(zE,16,16,cl,bo),Go.name="DFG_LUT",Go.minFilter=ss,Go.magFilter=ss,Go.wrapS=zo,Go.wrapT=zo,Go.generateMipmaps=!1,Go.needsUpdate=!0),Go}var tp=class{constructor(e={}){let{canvas:t=Yx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:x=Ur}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;let T=x,f=new Set([x0,y0,g0]),m=new Set([Ur,_o,du,Yl,p0,m0]),_=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,d=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wo,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,k=null,L=null,I=null,F=null;this._outputColorSpace=Dr;let Y=0,B=0,q=null,H=-1,P=null,J=new Pi,V=new Pi,X=null,$=new yi(0),re=0,ue=t.width,u=t.height,te=1,He=null,Je=null,Ze=new Pi(0,0,ue,u),_t=new Pi(0,0,ue,u),St=!1,Mt=new ql,Rt=new Gd,Ye=!1,we=!1,Re=new $n,rt=new de,Ne=new Pi,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function tt(){return q===null?te:1}let ee=i;function Ut(O,se){return t.getContext(O,se)}let Yt,en,$e,Ve,Me,Oe,U,a,fe,z,Q,le,ce,K,oe,Ce,Pe,N,ge,De,Ue,Xe,Qe;try{let O={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:y,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qt,!1),t.addEventListener("webglcontextrestored",yt,!1),t.addEventListener("webglcontextcreationerror",at,!1),ee===null){let se="webgl2";if(ee=Ut(se,O),ee===null)throw Ut(se)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(O){throw t.removeEventListener("webglcontextlost",qt,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",at,!1),Fn("WebGLRenderer: "+O.message),O}function ht(){Yt=new KM(ee),Yt.init(),Ue=new DE(ee,Yt),en=new BM(ee,Yt,e,Ue),$e=new PE(ee,Yt),en.reversedDepthBuffer&&p&&$e.buffers.depth.setReversed(!0),L=ee.createFramebuffer(),I=ee.createFramebuffer(),F=ee.createFramebuffer(),Ve=new e3(ee),Me=new yE,Oe=new LE(ee,Yt,$e,Me,en,Ue,Ve),U=new ZM(R),a=new Qb(ee),Xe=new FM(ee,a),fe=new jM(ee,a,Ve,Xe),z=new n3(ee,fe,a,Xe,Ve),N=new t3(ee,en,Oe),oe=new HM(Me),Q=new gE(R,U,Yt,en,Xe,oe),le=new OE(R,Me),ce=new vE,K=new EE(Yt),Pe=new OM(R,U,$e,z,v,l),Ce=new IE(R,z,en),Qe=new FE(ee,Ve,en,$e),ge=new zM(ee,Yt,Ve),De=new QM(ee,Yt,Ve),Ve.programs=Q.programs,R.capabilities=en,R.extensions=Yt,R.properties=Me,R.renderLists=ce,R.shadowMap=Ce,R.state=$e,R.info=Ve}T!==Ur&&(D=new s3(T,t.width,t.height,c,s,r));let We=new Yg(R,ee);this.xr=We,this.getContext=function(){return ee},this.getContextAttributes=function(){return ee.getContextAttributes()},this.forceContextLoss=function(){let O=Yt.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Yt.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(O){O===void 0||O===te||(te=O,this.setSize(ue,u,!1))},this.getSize=function(O){return O.set(ue,u)},this.setSize=function(O,se,ve=!0){if(We.isPresenting){Vn("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=O,u=se,t.width=Math.floor(O*te),t.height=Math.floor(se*te),ve===!0&&(t.style.width=O+"px",t.style.height=se+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,O,se)},this.getDrawingBufferSize=function(O){return O.set(ue*te,u*te).floor()},this.setDrawingBufferSize=function(O,se,ve){ue=O,u=se,te=ve,t.width=Math.floor(O*ve),t.height=Math.floor(se*ve),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,O,se)},this.setEffects=function(O){if(T===Ur){Fn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let se=0;se<O.length;se++)if(O[se].isOutputPass===!0){Vn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(J)},this.getViewport=function(O){return O.copy(Ze)},this.setViewport=function(O,se,ve,Se){O.isVector4?Ze.set(O.x,O.y,O.z,O.w):Ze.set(O,se,ve,Se),$e.viewport(J.copy(Ze).multiplyScalar(tt()).round())},this.getScissor=function(O){return O.copy(_t)},this.setScissor=function(O,se,ve,Se){O.isVector4?_t.set(O.x,O.y,O.z,O.w):_t.set(O,se,ve,Se),$e.scissor(V.copy(_t).multiplyScalar(tt()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(O){$e.setScissorTest(St=O)},this.setOpaqueSort=function(O){He=O},this.setTransparentSort=function(O){Je=O},this.getClearColor=function(O){return O.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(O=!0,se=!0,ve=!0){let Se=0;if(O){let Ie=!1;if(q!==null){let At=q.texture.format;Ie=f.has(At)}if(Ie){let At=q.texture.type,zt=m.has(At),Dt=Pe.getClearColor(),Nt=Pe.getClearAlpha(),ln=Dt.r,yn=Dt.g,Pn=Dt.b;zt?(_[0]=ln,_[1]=yn,_[2]=Pn,_[3]=Nt,ee.clearBufferuiv(ee.COLOR,0,_)):(E[0]=ln,E[1]=yn,E[2]=Pn,E[3]=Nt,ee.clearBufferiv(ee.COLOR,0,E))}else Se|=ee.COLOR_BUFFER_BIT}se&&(Se|=ee.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ve&&(Se|=ee.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Se!==0&&ee.clear(Se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),k=O},this.dispose=function(){t.removeEventListener("webglcontextlost",qt,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",at,!1),D!==null&&D.dispose(),Pe.dispose(),ce.dispose(),K.dispose(),Oe.dispose(),Me.dispose(),U.dispose(),z.dispose(),fe.dispose(),Xe.dispose(),Qe.dispose(),Q.dispose(),We.dispose(),We.removeEventListener("sessionstart",Ae),We.removeEventListener("sessionend",ft),bt.stop()};function qt(O){O.preventDefault(),Tg("WebGLRenderer: Context Lost."),C=!0}function yt(){Tg("WebGLRenderer: Context Restored."),C=!1;let O=Ve.autoReset,se=Ce.enabled,ve=Ce.autoUpdate,Se=Ce.needsUpdate,Ie=Ce.type;ht(),Ve.autoReset=O,Ce.enabled=se,Ce.autoUpdate=ve,Ce.needsUpdate=Se,Ce.type=Ie}function at(O){Fn("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Ht(O){let se=O.target;se.removeEventListener("dispose",Ht),un(se)}function un(O){Dn(O),Me.remove(O)}function Dn(O){let se=Me.get(O).programs;se!==void 0&&(se.forEach(function(ve){Q.releaseProgram(ve)}),(O.isShaderMaterial||O.isNodeMaterial)&&Q.releaseShaderCache(O))}this.renderBufferDirect=function(O,se,ve,Se,Ie,At){se===null&&(se=Te);let zt=Ie.isMesh&&Ie.matrixWorld.determinantAffine()<0,Dt=Tn(O,se,ve,Se,Ie);$e.setMaterial(Se,zt);let Nt=ve.index,ln=1;if(Se.wireframe===!0){if(Nt=fe.getWireframeAttribute(ve),Nt===void 0)return;ln=2}let yn=ve.drawRange,Pn=ve.attributes.position,mt=yn.start*ln,Bn=(yn.start+yn.count)*ln;At!==null&&(mt=Math.max(mt,At.start*ln),Bn=Math.min(Bn,(At.start+At.count)*ln)),Nt!==null?(mt=Math.max(mt,0),Bn=Math.min(Bn,Nt.count)):Pn!=null&&(mt=Math.max(mt,0),Bn=Math.min(Bn,Pn.count));let W=Bn-mt;if(W<0||W===1/0)return;Xe.setup(Ie,Se,Dt,ve,Nt);let _e,Le=ge;if(Nt!==null&&(_e=a.get(Nt),Le=De,Le.setIndex(_e)),Ie.isMesh)Se.wireframe===!0?($e.setLineWidth(Se.wireframeLinewidth*tt()),Le.setMode(ee.LINES)):Le.setMode(ee.TRIANGLES);else if(Ie.isLine){let et=Se.linewidth;et===void 0&&(et=1),$e.setLineWidth(et*tt()),Ie.isLineSegments?Le.setMode(ee.LINES):Ie.isLineLoop?Le.setMode(ee.LINE_LOOP):Le.setMode(ee.LINE_STRIP)}else Ie.isPoints?Le.setMode(ee.POINTS):Ie.isSprite&&Le.setMode(ee.TRIANGLES);if(Ie.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))Le.renderMultiDraw(Ie._multiDrawStarts,Ie._multiDrawCounts,Ie._multiDrawCount);else{let et=Ie._multiDrawStarts,Fe=Ie._multiDrawCounts,lt=Ie._multiDrawCount,ze=Nt?a.get(Nt).bytesPerElement:1,an=Me.get(Se).currentProgram.getUniforms();for(let nn=0;nn<lt;nn++)an.setValue(ee,"_gl_DrawID",nn),Le.render(et[nn]/ze,Fe[nn])}else if(Ie.isInstancedMesh)Le.renderInstances(mt,W,Ie.count);else if(ve.isInstancedBufferGeometry){let et=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,Fe=Math.min(ve.instanceCount,et);Le.renderInstances(mt,W,Fe)}else Le.render(mt,W)};function xe(O,se,ve,Se){k!==null&&O.isNodeMaterial&&k.setObject(Se,O),Ye===!0&&oe.setState(O,ve,!1),O.transparent===!0&&O.side===to&&O.forceSinglePass===!1?(O.side=Gs,O.needsUpdate=!0,$t(O,se,Se),O.side=al,O.needsUpdate=!0,$t(O,se,Se),O.side=to):$t(O,se,Se)}this.compile=function(O,se,ve=null){ve===null&&(ve=O),k!==null&&k.renderStart(O,se,ve),S=K.get(ve),S.init(se),w.push(S),ve.traverseVisible(function(Ie){Ie.isLight&&Ie.layers.test(se.layers)&&(S.pushLight(Ie),Ie.castShadow&&S.pushShadow(Ie))}),O!==ve&&O.traverseVisible(function(Ie){Ie.isLight&&Ie.layers.test(se.layers)&&(S.pushLight(Ie),Ie.castShadow&&S.pushShadow(Ie))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),we=this.localClippingEnabled,Ye=oe.init(this.clippingPlanes,we),Ye===!0&&oe.setGlobalState(this.clippingPlanes,se),k!==null&&Ce.render(S.state.shadowsArray,ve,se);let Se=new Set;return O.traverse(function(Ie){if(!(Ie.isMesh||Ie.isPoints||Ie.isLine||Ie.isSprite))return;let At=Ie.material;if(At)if(Array.isArray(At))for(let zt=0;zt<At.length;zt++){let Dt=At[zt];xe(Dt,ve,se,Ie),Se.add(Dt)}else xe(At,ve,se,Ie),Se.add(At)}),S=w.pop(),k!==null&&k.renderEnd(),Se},this.compileAsync=function(O,se,ve=null){let Se=this.compile(O,se,ve);return new Promise(Ie=>{function At(){if(Se.forEach(function(zt){let Nt=Me.get(zt).currentProgram;(Nt===void 0||Nt.isReady())&&Se.delete(zt)}),Se.size===0){Ie(O);return}setTimeout(At,10)}Yt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Be=null;function Ee(O){Be&&Be(O)}function Ae(){bt.stop()}function ft(){bt.start()}let bt=new wv;bt.setAnimationLoop(Ee),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(O){Be=O,We.setAnimationLoop(O),O===null?bt.stop():bt.start()},We.addEventListener("sessionstart",Ae),We.addEventListener("sessionend",ft),this.render=function(O,se){if(se!==void 0&&se.isCamera!==!0){Fn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;k!==null&&k.renderStart(O,se);let ve=We.enabled===!0&&We.isPresenting===!0,Se=D!==null&&(q===null||ve)&&D.begin(R,q);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(We.cameraAutoUpdate===!0&&We.updateCamera(se),se=We.getCamera()),O.isScene===!0&&O.onBeforeRender(R,O,se,q),S=K.get(O,w.length),S.init(se),S.state.textureUnits=Oe.getTextureUnits(),w.push(S),Re.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),se.isArrayCamera?Rt.setFromArrayCamera(se):Mt.setFromProjectionMatrix(Re,jr,se.reversedDepth),we=this.localClippingEnabled,Ye=oe.init(this.clippingPlanes,we),A=ce.get(O,d.length),A.init(),d.push(A),this.info.render.frame++,We.enabled===!0&&We.isPresenting===!0){let zt=R.xr.getDepthSensingMesh();zt!==null&&Ot(zt,se,-1/0,R.sortObjects)}Ot(O,se,0,R.sortObjects),A.finish(),k!==null&&k.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(He,Je),ke=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,ke&&Pe.addToRenderList(A,O),this.info.autoReset===!0&&this.info.reset(),Ye===!0&&oe.beginShadows();let Ie=S.state.shadowsArray;if(Ce.render(Ie,O,se),Ye===!0&&oe.endShadows(),(Se&&D.hasRenderPass())===!1){let zt=A.opaque,Dt=A.transmissive;if(S.setupLights(),se.isArrayCamera){let Nt=se.cameras;if(Dt.length>0)for(let ln=0,yn=Nt.length;ln<yn;ln++){let Pn=Nt[ln];tn(zt,Dt,O,Pn)}ke&&Pe.render(O);for(let ln=0,yn=Nt.length;ln<yn;ln++){let Pn=Nt[ln];qe(A,O,Pn,Pn.viewport)}}else Dt.length>0&&tn(zt,Dt,O,se),ke&&Pe.render(O),qe(A,O,se)}q!==null&&B===0&&(Oe.updateMultisampleRenderTarget(q),Oe.updateRenderTargetMipmap(q)),Se&&D.end(R),O.isScene===!0&&O.onAfterRender(R,O,se),Xe.resetDefaultState(),H=-1,P=null,w.pop(),w.length>0?(S=w[w.length-1],Oe.setTextureUnits(S.state.textureUnits),Ye===!0&&oe.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,k!==null&&k.renderEnd()};function Ot(O,se,ve,Se){if(O.visible===!1)return;if(O.layers.test(se.layers)){if(O.isGroup)ve=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(se);else if(O.isLight)S.pushLight(O),O.castShadow&&S.pushShadow(O);else if(O.isSprite){let zt=se.isArrayCamera?Rt:Mt;if(!O.frustumCulled||O.intersectsFrustum(zt)){Se&&Ne.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Re);let Dt=z.update(O),Nt=O.material;Nt.visible&&A.push(O,Dt,Nt,ve,Ne.z,null,se)}}else if(O.isMesh||O.isLine||O.isPoints){let zt=se.isArrayCamera?Rt:Mt;if(!O.frustumCulled||O.intersectsFrustum(zt)){let Dt=z.update(O),Nt=O.material;if(Se&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Ne.copy(O.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Ne.copy(Dt.boundingSphere.center)),Ne.applyMatrix4(O.matrixWorld).applyMatrix4(Re)),Array.isArray(Nt)){let ln=Dt.groups;for(let yn=0,Pn=ln.length;yn<Pn;yn++){let mt=ln[yn],Bn=Nt[mt.materialIndex];Bn&&Bn.visible&&A.push(O,Dt,Bn,ve,Ne.z,mt,se)}}else Nt.visible&&A.push(O,Dt,Nt,ve,Ne.z,null,se)}}}let At=O.children;for(let zt=0,Dt=At.length;zt<Dt;zt++)Ot(At[zt],se,ve,Se)}function qe(O,se,ve,Se){let{opaque:Ie,transmissive:At,transparent:zt}=O;S.setupLightsView(ve),Ye===!0&&oe.setGlobalState(R.clippingPlanes,ve),Se&&$e.viewport(J.copy(Se)),Ie.length>0&&Kt(Ie,se,ve),At.length>0&&Kt(At,se,ve),zt.length>0&&Kt(zt,se,ve),$e.buffers.depth.setTest(!0),$e.buffers.depth.setMask(!0),$e.buffers.color.setMask(!0),$e.setPolygonOffset(!1)}function tn(O,se,ve,Se){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Se.id]===void 0){let mt=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Se.id]=new qs(1,1,{generateMipmaps:!0,type:mt?bo:Ur,minFilter:no,samples:Math.max(4,en.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ui.workingColorSpace})}let At=S.state.transmissionRenderTarget[Se.id],zt=Se.viewport||J;At.setSize(zt.z*R.transmissionResolutionScale,zt.w*R.transmissionResolutionScale);let Dt=R.getRenderTarget(),Nt=R.getActiveCubeFace(),ln=R.getActiveMipmapLevel();R.setRenderTarget(At),R.getClearColor($),re=R.getClearAlpha(),re<1&&R.setClearColor(16777215,.5),R.clear(),ke&&Pe.render(ve);let yn=R.toneMapping;R.toneMapping=Wo;let Pn=Se.viewport;if(Se.viewport!==void 0&&(Se.viewport=void 0),S.setupLightsView(Se),Ye===!0&&oe.setGlobalState(R.clippingPlanes,Se),Kt(O,ve,Se),Oe.updateMultisampleRenderTarget(At),Oe.updateRenderTargetMipmap(At),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Bn=0,W=se.length;Bn<W;Bn++){let _e=se[Bn],{object:Le,geometry:et,material:Fe,group:lt}=_e;if(Fe.side===to&&Le.layers.test(Se.layers)){let ze=Fe.side;Fe.side=Gs,Fe.needsUpdate=!0,bn(Le,ve,Se,et,Fe,lt),Fe.side=ze,Fe.needsUpdate=!0,mt=!0}}mt===!0&&(Oe.updateMultisampleRenderTarget(At),Oe.updateRenderTargetMipmap(At))}R.setRenderTarget(Dt,Nt,ln),R.setClearColor($,re),Pn!==void 0&&(Se.viewport=Pn),R.toneMapping=yn}function Kt(O,se,ve){let Se=se.isScene===!0?se.overrideMaterial:null;for(let Ie=0,At=O.length;Ie<At;Ie++){let zt=O[Ie],{object:Dt,geometry:Nt,group:ln}=zt,yn=zt.material;yn.allowOverride===!0&&Se!==null&&(yn=Se),Dt.layers.test(ve.layers)&&bn(Dt,se,ve,Nt,yn,ln)}}function bn(O,se,ve,Se,Ie,At){k!==null&&Ie.isNodeMaterial&&k.setObject(O,Ie),O.onBeforeRender(R,se,ve,Se,Ie,At),O.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),Ie.onBeforeRender(R,se,ve,Se,O,At),Ie.transparent===!0&&Ie.side===to&&Ie.forceSinglePass===!1?(Ie.side=Gs,Ie.needsUpdate=!0,R.renderBufferDirect(ve,se,Se,Ie,O,At),Ie.side=al,Ie.needsUpdate=!0,R.renderBufferDirect(ve,se,Se,Ie,O,At),Ie.side=to):R.renderBufferDirect(ve,se,Se,Ie,O,At),O.onAfterRender(R,se,ve,Se,Ie,At)}function Et(O){let se=0;for(let ve of O)ve.texture!==null&&se++;return se}function $t(O,se,ve){se.isScene!==!0&&(se=Te);let Se=Me.get(O),Ie=S.state.lights,At=S.state.shadowsArray,zt=Ie.state.version,Dt=Q.getParameters(O,Ie.state,At,se,ve,S.state.lightProbeGridArray),Nt=Q.getProgramCacheKey(Dt),ln=Se.programs;Se.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?se.environment:null,Se.fog=se.fog;let yn=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;Se.envMap=U.get(O.envMap||Se.environment,yn),Se.envMapRotation=Se.environment!==null&&O.envMap===null?se.environmentRotation:O.envMapRotation,ln===void 0&&(O.addEventListener("dispose",Ht),ln=new Map,Se.programs=ln,Se.programVariants=new Map);let Pn=ln.get(Nt);if(Pn!==void 0){if(Se.currentProgram===Pn&&Se.lightsStateVersion===zt)return Nn(O,Dt),Pn}else Dt.uniforms=Q.getUniforms(O),k!==null&&O.isNodeMaterial&&k.build(O,ve,Dt),O.onBeforeCompile(Dt,R),Pn=Q.acquireProgram(Dt,Nt),ln.set(Nt,Pn),Se.uniforms=Dt.uniforms;let mt=Se.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(mt.clippingPlanes=oe.uniform),Nn(O,Dt),Se.needsLights=pn(O),Se.lightsStateVersion=zt,Se.needsLights&&(mt.ambientLightColor.value=Ie.state.ambient,mt.sunLights.value=Ie.state.sun,mt.sunLightShadows.value=Ie.state.sunShadow,mt.directionalLights.value=Ie.state.directional,mt.directionalLightShadows.value=Ie.state.directionalShadow,mt.spotLights.value=Ie.state.spot,mt.spotLightShadows.value=Ie.state.spotShadow,mt.rectAreaLights.value=Ie.state.rectArea,mt.ltc_1.value=Ie.state.rectAreaLTC1,mt.ltc_2.value=Ie.state.rectAreaLTC2,mt.pointLights.value=Ie.state.point,mt.pointLightShadows.value=Ie.state.pointShadow,mt.hemisphereLights.value=Ie.state.hemi,mt.sunShadowMatrix.value=Ie.state.sunShadowMatrix,mt.sunShadowCascade.value=Ie.state.sunShadowCascade,mt.directionalShadowMatrix.value=Ie.state.directionalShadowMatrix,mt.spotLightMatrix.value=Ie.state.spotLightMatrix,mt.spotLightMap.value=Ie.state.spotLightMap,mt.pointShadowMatrix.value=Ie.state.pointShadowMatrix),Se.numLightProbeGrids=Et(S.state.lightProbeGridArray),Se.currentProgram=Pn,Se.uniformsList=null,Pn}function zn(O,se,ve,Se,Ie){let At=Me.get(O),zt=At.currentProgram.id+","+Se+","+Ie,Dt=At.programVariants.get(zt);return Dt===void 0?(Dt=$t(O,se,ve),At.programVariants.set(zt,Dt)):(At.currentProgram=Dt,At.uniformsList=null,At.outputColorSpace=Se,At.toneMapping=Ie),Dt}function vn(O){if(O.uniformsList===null){let se=O.currentProgram.getUniforms();O.uniformsList=mu.seqWithValue(se.seq,O.uniforms)}return O.uniformsList}function Nn(O,se){let ve=Me.get(O);ve.outputColorSpace=se.outputColorSpace,ve.batching=se.batching,ve.batchingColor=se.batchingColor,ve.instancing=se.instancing,ve.instancingColor=se.instancingColor,ve.instancingMorph=se.instancingMorph,ve.skinning=se.skinning,ve.morphTargets=se.morphTargets,ve.morphNormals=se.morphNormals,ve.morphColors=se.morphColors,ve.morphTargetsCount=se.morphTargetsCount,ve.numClippingPlanes=se.numClippingPlanes,ve.numIntersection=se.numClipIntersection,ve.vertexAlphas=se.vertexAlphas,ve.vertexTangents=se.vertexTangents,ve.toneMapping=se.toneMapping}function Tn(O,se,ve,Se,Ie){se.isScene!==!0&&(se=Te),Oe.resetTextureUnits();let At=se.fog,zt=Se.isMeshStandardMaterial||Se.isMeshLambertMaterial||Se.isMeshPhongMaterial?se.environment:null,Dt=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ui.workingColorSpace,Nt=Se.isMeshStandardMaterial||Se.isMeshLambertMaterial&&!Se.envMap||Se.isMeshPhongMaterial&&!Se.envMap,ln=U.get(Se.envMap||zt,Nt),yn=Se.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,Pn=!!ve.attributes.tangent&&(!!Se.normalMap||Se.anisotropy>0),mt=!!ve.morphAttributes.position,Bn=!!ve.morphAttributes.normal,W=!!ve.morphAttributes.color,_e=Wo;Se.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(_e=R.toneMapping);let Le=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,et=Le!==void 0?Le.length:0,Fe=Me.get(Se),lt=S.state.lights;if(Ye===!0&&(we===!0||O!==P)){let mn=O===P&&Se.id===H;oe.setState(Se,O,mn)}let ze=!1,an=!1;Se.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==lt.state.version||Ie.isBatchedMesh&&Fe.batching===!1||!Ie.isBatchedMesh&&Fe.batching===!0||Ie.isBatchedMesh&&Fe.batchingColor===!0&&Ie._colorsTexture===null||Ie.isBatchedMesh&&Fe.batchingColor===!1&&Ie._colorsTexture!==null||Ie.isInstancedMesh&&Fe.instancing===!1||!Ie.isInstancedMesh&&Fe.instancing===!0||Ie.isSkinnedMesh&&Fe.skinning===!1||!Ie.isSkinnedMesh&&Fe.skinning===!0||Ie.isInstancedMesh&&Fe.instancingColor===!0&&Ie.instanceColor===null||Ie.isInstancedMesh&&Fe.instancingColor===!1&&Ie.instanceColor!==null||Ie.isInstancedMesh&&Fe.instancingMorph===!0&&Ie.morphTexture===null||Ie.isInstancedMesh&&Fe.instancingMorph===!1&&Ie.morphTexture!==null||Fe.envMap!==ln||Se.fog===!0&&Fe.fog!==At||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==oe.numPlanes||Fe.numIntersection!==oe.numIntersection)||Fe.vertexAlphas!==yn||Fe.vertexTangents!==Pn||Fe.morphTargets!==mt||Fe.morphNormals!==Bn||Fe.morphColors!==W||Fe.morphTargetsCount!==et||Fe.numLightProbeGrids!==Et(S.state.lightProbeGridArray)?ze=!0:(Fe.outputColorSpace!==Dt||Fe.toneMapping!==_e)&&(an=!0):(ze=!0,Fe.__version=Se.version);let nn=Fe.currentProgram;(ze===!0||an===!0)&&(nn=an===!0?zn(Se,se,Ie,Dt,_e):$t(Se,se,Ie),k&&Se.isNodeMaterial&&k.onUpdateProgram(Se,nn,Fe));let je=!1,sn=!1,nt=!1,rn=nn.getUniforms(),ct=Fe.uniforms;if($e.useProgram(nn.program)&&(je=!0,sn=!0,nt=!0),Se.id!==H&&(H=Se.id,sn=!0),je||P!==O){$e.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),rn.setValue(ee,"projectionMatrix",O.projectionMatrix),rn.setValue(ee,"viewMatrix",O.matrixWorldInverse);let wn=rn.map.cameraPosition;wn!==void 0&&wn.setValue(ee,rt.setFromMatrixPosition(O.matrixWorld)),en.logarithmicDepthBuffer&&rn.setValue(ee,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(Se.isMeshPhongMaterial||Se.isMeshToonMaterial||Se.isMeshLambertMaterial||Se.isMeshBasicMaterial||Se.isMeshStandardMaterial||Se.isShaderMaterial)&&rn.setValue(ee,"isOrthographic",O.isOrthographicCamera===!0),P!==O&&(P=O,sn=!0,nt=!0)}if(Fe.needsLights&&(lt.state.sunShadowMap.length>0&&rn.setValue(ee,"sunShadowMap",lt.state.sunShadowMap,Oe),lt.state.directionalShadowMap.length>0&&rn.setValue(ee,"directionalShadowMap",lt.state.directionalShadowMap,Oe),lt.state.spotShadowMap.length>0&&rn.setValue(ee,"spotShadowMap",lt.state.spotShadowMap,Oe),lt.state.pointShadowMap.length>0&&rn.setValue(ee,"pointShadowMap",lt.state.pointShadowMap,Oe)),Ie.isSkinnedMesh){rn.setOptional(ee,Ie,"bindMatrix"),rn.setOptional(ee,Ie,"bindMatrixInverse");let mn=Ie.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),rn.setValue(ee,"boneTexture",mn.boneTexture,Oe))}Ie.isBatchedMesh&&(rn.setOptional(ee,Ie,"batchingTexture"),rn.setValue(ee,"batchingTexture",Ie._matricesTexture,Oe),rn.setOptional(ee,Ie,"batchingIdTexture"),rn.setValue(ee,"batchingIdTexture",Ie._indirectTexture,Oe),rn.setOptional(ee,Ie,"batchingColorTexture"),Ie._colorsTexture!==null&&rn.setValue(ee,"batchingColorTexture",Ie._colorsTexture,Oe));let Gt=ve.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&N.update(Ie,ve,nn),(sn||Fe.receiveShadow!==Ie.receiveShadow)&&(Fe.receiveShadow=Ie.receiveShadow,rn.setValue(ee,"receiveShadow",Ie.receiveShadow)),(Se.isMeshStandardMaterial||Se.isMeshLambertMaterial||Se.isMeshPhongMaterial)&&Se.envMap===null&&se.environment!==null&&(ct.envMapIntensity.value=se.environmentIntensity),ct.dfgLUT!==void 0&&(ct.dfgLUT.value=BE()),sn){if(rn.setValue(ee,"toneMappingExposure",R.toneMappingExposure),Fe.needsLights&&Vt(ct,nt),At&&Se.fog===!0&&le.refreshFogUniforms(ct,At),le.refreshMaterialUniforms(ct,Se,te,u,S.state.transmissionRenderTarget[O.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let mn=M,wn=0;for(let ri of S.state.lightProbeGridArray)ri.texture!==null&&(mn.textures[wn]=ri.texture,mn.min[wn]=ri.boundingBox.min,mn.max[wn]=ri.boundingBox.max,mn.resolution[wn]=ri.resolution,mn.intensity[wn]=ri.intensity,wn++);for(let ri in mn)mn[ri].length=wn;ct.probesSH.value=mn.textures,ct.probesMin.value=mn.min,ct.probesMax.value=mn.max,ct.probesResolution.value=mn.resolution,ct.probesIntensity.value=mn.intensity}mu.upload(ee,vn(Fe),ct,Oe)}if(Se.isShaderMaterial&&Se.uniformsNeedUpdate===!0&&(mu.upload(ee,vn(Fe),ct,Oe),Se.uniformsNeedUpdate=!1),Se.isSpriteMaterial&&rn.setValue(ee,"center",Ie.center),rn.setValue(ee,"modelViewMatrix",Ie.modelViewMatrix),rn.setValue(ee,"normalMatrix",Ie.normalMatrix),rn.setValue(ee,"modelMatrix",Ie.matrixWorld),Se.uniformsGroups!==void 0){let mn=Se.uniformsGroups;for(let wn=0,ri=mn.length;wn<ri;wn++){let pi=mn[wn];Qe.update(pi,nn),Qe.bind(pi,nn)}}return nn}function Vt(O,se){O.ambientLightColor.needsUpdate=se,O.sunLights.needsUpdate=se,O.sunLightShadows.needsUpdate=se,O.directionalLights.needsUpdate=se,O.directionalLightShadows.needsUpdate=se,O.pointLights.needsUpdate=se,O.pointLightShadows.needsUpdate=se,O.spotLights.needsUpdate=se,O.spotLightShadows.needsUpdate=se,O.rectAreaLights.needsUpdate=se,O.hemisphereLights.needsUpdate=se}function pn(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(O,se,ve){let Se=Me.get(O);Se.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,Se.__autoAllocateDepthBuffer===!1&&(Se.__useRenderToTexture=!1),Me.get(O.texture).__webglTexture=se,Me.get(O.depthTexture).__webglTexture=Se.__autoAllocateDepthBuffer?void 0:ve,Se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,se){let ve=Me.get(O);ve.__webglFramebuffer=se,ve.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(O,se=0,ve=0){q=O,Y=se,B=ve;let Se=null,Ie=!1,At=!1;if(O){let Dt=Me.get(O);if(Dt.__useDefaultFramebuffer!==void 0){$e.bindFramebuffer(ee.FRAMEBUFFER,Dt.__webglFramebuffer),J.copy(O.viewport),V.copy(O.scissor),X=O.scissorTest,$e.viewport(J),$e.scissor(V),$e.setScissorTest(X),H=-1;return}else if(Dt.__webglFramebuffer===void 0)Oe.setupRenderTarget(O);else if(Dt.__hasExternalTextures)Oe.rebindTextures(O,Me.get(O.texture).__webglTexture,Me.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let yn=O.depthTexture;if(Dt.__boundDepthTexture!==yn){if(yn!==null&&Me.has(yn)&&(O.width!==yn.image.width||O.height!==yn.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(O)}}let Nt=O.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(At=!0);let ln=Me.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(ln[se])?Se=ln[se][ve]:Se=ln[se],Ie=!0):O.samples>0&&Oe.useMultisampledRTT(O)===!1?Se=Me.get(O).__webglMultisampledFramebuffer:Array.isArray(ln)?Se=ln[ve]:Se=ln,J.copy(O.viewport),V.copy(O.scissor),X=O.scissorTest}else J.copy(Ze).multiplyScalar(te).round(),V.copy(_t).multiplyScalar(te).round(),X=St;if(ve!==0&&(Se=L),$e.bindFramebuffer(ee.FRAMEBUFFER,Se)&&$e.drawBuffers(O,Se),$e.viewport(J),$e.scissor(V),$e.setScissorTest(X),Ie){let Dt=Me.get(O.texture);ee.framebufferTexture2D(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_CUBE_MAP_POSITIVE_X+se,Dt.__webglTexture,ve)}else if(At){let Dt=se;for(let Nt=0;Nt<O.textures.length;Nt++){let ln=Me.get(O.textures[Nt]);ee.framebufferTextureLayer(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0+Nt,ln.__webglTexture,ve,Dt)}}else if(O!==null&&ve!==0){let Dt=Me.get(O.texture);ee.framebufferTexture2D(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_2D,Dt.__webglTexture,ve)}H=-1};function Pt(O){let se=Me.get(O);return(se.__readFormat!==O.format||se.__readType!==O.type)&&(se.__readFormat=O.format,se.__readType=O.type,se.__formatReadable=en.textureFormatReadable(O.format),se.__typeReadable=en.textureTypeReadable(O.type)),se}this.readRenderTargetPixels=function(O,se,ve,Se,Ie,At,zt,Dt=0){if(!(O&&O.isWebGLRenderTarget)){Fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Me.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let ln=$e.getBoundFramebuffer(ee.READ_FRAMEBUFFER);$e.bindFramebuffer(ee.READ_FRAMEBUFFER,Nt);try{let yn=O.textures[Dt],Pn=yn.format,mt=yn.type;O.textures.length>1&&ee.readBuffer(ee.COLOR_ATTACHMENT0+Dt);let Bn=Pt(yn);if(Bn.__formatReadable===!1){Fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bn.__typeReadable===!1){Fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=O.width-Se&&ve>=0&&ve<=O.height-Ie&&ee.readPixels(se,ve,Se,Ie,Ue.convert(Pn),Ue.convert(mt),At)}finally{$e.bindFramebuffer(ee.READ_FRAMEBUFFER,ln)}}},this.readRenderTargetPixelsAsync=async function(O,se,ve,Se,Ie,At,zt,Dt=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Me.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(se>=0&&se<=O.width-Se&&ve>=0&&ve<=O.height-Ie){let ln=$e.getBoundFramebuffer(ee.READ_FRAMEBUFFER);$e.bindFramebuffer(ee.READ_FRAMEBUFFER,Nt);let yn=O.textures[Dt],Pn=yn.format,mt=yn.type;O.textures.length>1&&ee.readBuffer(ee.COLOR_ATTACHMENT0+Dt);let Bn=Pt(yn);if(Bn.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bn.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let W=ee.createBuffer();ee.bindBuffer(ee.PIXEL_PACK_BUFFER,W),ee.bufferData(ee.PIXEL_PACK_BUFFER,At.byteLength,ee.STREAM_READ),ee.readPixels(se,ve,Se,Ie,Ue.convert(Pn),Ue.convert(mt),0),ee.bindBuffer(ee.PIXEL_PACK_BUFFER,null),$e.bindFramebuffer(ee.READ_FRAMEBUFFER,ln);let _e=ee.fenceSync(ee.SYNC_GPU_COMMANDS_COMPLETE,0);return ee.flush(),await Jx(ee,_e,4),ee.bindBuffer(ee.PIXEL_PACK_BUFFER,W),ee.getBufferSubData(ee.PIXEL_PACK_BUFFER,0,At),ee.bindBuffer(ee.PIXEL_PACK_BUFFER,null),ee.deleteBuffer(W),ee.deleteSync(_e),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,se=null,ve=0){let Se=Math.pow(2,-ve),Ie=Math.floor(O.image.width*Se),At=Math.floor(O.image.height*Se),zt=se!==null?se.x:0,Dt=se!==null?se.y:0;Oe.setTexture2D(O,0),$e.activeTexture(ee.TEXTURE0),ee.copyTexSubImage2D(ee.TEXTURE_2D,ve,0,0,zt,Dt,Ie,At),$e.unbindTexture()},this.copyTextureToTexture=function(O,se,ve=null,Se=null,Ie=0,At=0){let zt,Dt,Nt,ln,yn,Pn,mt,Bn,W,_e=O.isCompressedTexture?O.mipmaps[At]:O.image;if(ve!==null)zt=ve.max.x-ve.min.x,Dt=ve.max.y-ve.min.y,Nt=ve.isBox3?ve.max.z-ve.min.z:1,ln=ve.min.x,yn=ve.min.y,Pn=ve.isBox3?ve.min.z:0;else{let rn=Math.pow(2,-Ie);zt=Math.floor(O.width*rn),Dt=Math.floor(O.height*rn),O.isDataArrayTexture?Nt=_e.depth:O.isData3DTexture?Nt=Math.floor(_e.depth*rn):Nt=1,ln=0,yn=0,Pn=0}Se!==null?(mt=Se.x,Bn=Se.y,W=Se.z):(mt=0,Bn=0,W=0);let Le=Ue.convert(se.format),et=Ue.convert(se.type),Fe;se.isData3DTexture?(Oe.setTexture3D(se,0),Fe=ee.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Oe.setTexture2DArray(se,0),Fe=ee.TEXTURE_2D_ARRAY):(Oe.setTexture2D(se,0),Fe=ee.TEXTURE_2D),$e.activeTexture(ee.TEXTURE0),$e.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,se.flipY),$e.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),$e.pixelStorei(ee.UNPACK_ALIGNMENT,se.unpackAlignment);let lt=$e.getParameter(ee.UNPACK_ROW_LENGTH),ze=$e.getParameter(ee.UNPACK_IMAGE_HEIGHT),an=$e.getParameter(ee.UNPACK_SKIP_PIXELS),nn=$e.getParameter(ee.UNPACK_SKIP_ROWS),je=$e.getParameter(ee.UNPACK_SKIP_IMAGES);$e.pixelStorei(ee.UNPACK_ROW_LENGTH,_e.width),$e.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,_e.height),$e.pixelStorei(ee.UNPACK_SKIP_PIXELS,ln),$e.pixelStorei(ee.UNPACK_SKIP_ROWS,yn),$e.pixelStorei(ee.UNPACK_SKIP_IMAGES,Pn);let sn=O.isDataArrayTexture||O.isData3DTexture,nt=se.isDataArrayTexture||se.isData3DTexture;if(O.isDepthTexture){let rn=Me.get(O),ct=Me.get(se),Gt=Me.get(rn.__renderTarget),mn=Me.get(ct.__renderTarget);$e.bindFramebuffer(ee.READ_FRAMEBUFFER,Gt.__webglFramebuffer),$e.bindFramebuffer(ee.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let wn=0;wn<Nt;wn++)sn&&(ee.framebufferTextureLayer(ee.READ_FRAMEBUFFER,ee.COLOR_ATTACHMENT0,Me.get(O).__webglTexture,Ie,Pn+wn),ee.framebufferTextureLayer(ee.DRAW_FRAMEBUFFER,ee.COLOR_ATTACHMENT0,Me.get(se).__webglTexture,At,W+wn)),ee.blitFramebuffer(ln,yn,ln+zt,yn+Dt,mt,Bn,mt+zt,Bn+Dt,ee.DEPTH_BUFFER_BIT,ee.NEAREST);$e.bindFramebuffer(ee.READ_FRAMEBUFFER,null),$e.bindFramebuffer(ee.DRAW_FRAMEBUFFER,null)}else if(Ie!==0||O.isRenderTargetTexture||Me.has(O)){let rn=Me.get(O),ct=Me.get(se);$e.bindFramebuffer(ee.READ_FRAMEBUFFER,I),$e.bindFramebuffer(ee.DRAW_FRAMEBUFFER,F);for(let Gt=0;Gt<Nt;Gt++)sn?ee.framebufferTextureLayer(ee.READ_FRAMEBUFFER,ee.COLOR_ATTACHMENT0,rn.__webglTexture,Ie,Pn+Gt):ee.framebufferTexture2D(ee.READ_FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_2D,rn.__webglTexture,Ie),nt?ee.framebufferTextureLayer(ee.DRAW_FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ct.__webglTexture,At,W+Gt):ee.framebufferTexture2D(ee.DRAW_FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_2D,ct.__webglTexture,At),Ie!==0?ee.blitFramebuffer(ln,yn,ln+zt,yn+Dt,mt,Bn,mt+zt,Bn+Dt,ee.COLOR_BUFFER_BIT,ee.NEAREST):nt?ee.copyTexSubImage3D(Fe,At,mt,Bn,W+Gt,ln,yn,zt,Dt):ee.copyTexSubImage2D(Fe,At,mt,Bn,ln,yn,zt,Dt);$e.bindFramebuffer(ee.READ_FRAMEBUFFER,null),$e.bindFramebuffer(ee.DRAW_FRAMEBUFFER,null)}else nt?O.isDataTexture||O.isData3DTexture?ee.texSubImage3D(Fe,At,mt,Bn,W,zt,Dt,Nt,Le,et,_e.data):se.isCompressedArrayTexture?ee.compressedTexSubImage3D(Fe,At,mt,Bn,W,_e.width,_e.height,Nt,Le,_e.data):ee.texSubImage3D(Fe,At,mt,Bn,W,zt,Dt,Nt,Le,et,_e):O.isDataTexture?ee.texSubImage2D(ee.TEXTURE_2D,At,mt,Bn,zt,Dt,Le,et,_e.data):O.isCompressedTexture?ee.compressedTexSubImage2D(ee.TEXTURE_2D,At,mt,Bn,_e.width,_e.height,Le,_e.data):ee.texSubImage2D(ee.TEXTURE_2D,At,mt,Bn,zt,Dt,Le,et,_e);$e.pixelStorei(ee.UNPACK_ROW_LENGTH,lt),$e.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,ze),$e.pixelStorei(ee.UNPACK_SKIP_PIXELS,an),$e.pixelStorei(ee.UNPACK_SKIP_ROWS,nn),$e.pixelStorei(ee.UNPACK_SKIP_IMAGES,je),At===0&&se.generateMipmaps===!0&&se.mipmapsAutoUpdate===!0&&ee.generateMipmap(Fe),$e.unbindTexture()},this.initRenderTarget=function(O){Me.get(O).__webglFramebuffer===void 0&&Oe.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?Oe.setTextureCube(O,0):O.isData3DTexture?Oe.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?Oe.setTexture2DArray(O,0):Oe.setTexture2D(O,0),$e.unbindTexture()},this.resetState=function(){Y=0,B=0,q=null,$e.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ui._getDrawingBufferColorSpace(e),t.unpackColorSpace=ui._getUnpackColorSpace()}};var Yn=[.6101936608636911,.7086119932610606,.3543059966305303],sp=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Yo=[-.42,1.06,1.3],ul={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},hl={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5,baby:2.6,signDino:17},Vh={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5,signBee:17},Jl={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5,signCroc:17},Zl={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},Wh={ute:[-.766,-.828,.453,.719],gum1:[-.938,-.68,.195,.195],gum2:[-.992,-.688,.203,.203],gum3:[-.961,-.664,.273,.273],spinifex:[-.992,-.984,.992,.977],rock1:[-.945,-.953,.992,.945],rock2:[-.984,-.93,1,.953],mound:[-.695,-.57,.656,.563],dune:[-.93,-.492,.945,.531],daisy:[-1,-.797,.195,.172],bloom:[-1,-.797,.328,.203],tulip:[-.977,-.906,.289,.367],wattle:[-.977,-.867,.211,.18],brush:[-1,-.836,.203,.18],toadstool:[-.914,-.703,.422,.359],tuft:[-.891,-.594,.43,.438],clover:[-.93,-.711,.93,.82],ladybird:[-.977,-.977,.977,.984],can:[-.852,-.57,.398,.398],snapPot:[-.938,-.75,.352,.344],signBee:[-1,-.906,.578,.148],fig:[-.938,-.68,.313,.336],fanpalm:[-.922,-.664,.227,.211],treefern:[-.93,-.672,.305,.297],bigleaf:[-1,-.852,.594,.633],fern:[-1,-.992,1,1],hibiscus:[-.992,-.82,.828,.766],scute:[-.867,-.961,.883,.953],walker:[-.992,-.742,.297,.289],crocFace:[-.75,-.75,.5,.813],thicket:[-1,-.727,.875,.578],banana:[-1,-1,.344,.406],signCroc:[-1,-.703,.625,.172],sheep:[-.875,-.914,.766,.859],graze:[-.859,-.977,.859,.859],doze:[-.938,-.992,.938,.977],turbine:[-.969,-.711,.188,.188],shed:[-.906,-.961,.531,.547],fence:[-1,-.352,.938,.344],bale:[-1,-.797,.781,.789],pine:[-.961,-.672,.195,.195],homestead:[-.813,-.586,.852,.477],signpost:[-1,-.602,.273,.25],bigBody:[-1,-.672,.375,.211],swing:[-.969,-.711,.188,.188],posy:[-.992,-.992,1,1],spike:[-1,-.969,.969,.961],snowman:[-1,-.797,.617,.594],welcome:[-1,-.719,.742,.188],cow:[-1,-1,.516,.68],cowGraze:[-.789,-.953,.594,.813]},Dv=[2.073639537722758,-2.073639537722758],Nv={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},fr={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#fbd02a",wattleLeaf:"#7ea25a",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c",wombat:"#8f6b53",wombat2:"#6f513e",wombatPale:"#c9a88a",wombatNose:"#3d2c2b",wagonBody:"#dfc08c",wagonRoof:"#f6f1e6",swag:"#5f7f4a",jerry:"#d8402c",taxiBody:"#f8c51f",taxiSign:"#ff9d2e",limoBody:"#f7f3ee",limoRoof:"#ece5da",busTop:"#f7f4ec",busBlue:"#2f7fd0",busGold:"#f9c32b",signRed:"#dd3127",farmRed:"#d92f22",dumpYellow:"#f2a713",dumpDark:"#c47f0c",ore:"#b8482a",oreLight:"#cf6238",digOrange:"#f0781c",digDark:"#4a4453",postRed:"#dc2c22",crate:"#3b8fd8",crateDark:"#2c74b8",whip:"#ff8a1e",hoverRed:"#e23222",hoverYellow:"#fccb22",skirting:"#3a3548",hull:"#6fa8dc",hullPale:"#dfe9f2",shipRed:"#e8402e",starGold:"#ffd23c",hideWhite:"#f8f3e8",hideBlack:"#36303a",cowPink:"#f0a79a",horsey:"#fbf7f2",horseyShade:"#eadff0",maneBlue:"#7cc4ee",manePurple:"#b48be6",manePink:"#f79cc8",maneGold:"#ffd76a",hornGold:"#f8bf2c",camelTan:"#d49a5a",camelLight:"#e8bd84",camelTuft:"#a56a36",rugBlue:"#3a7fc4",rugRed:"#cf3b2c",rugCream:"#f4e2bf",lash:"#4a3226",dodgemPink:"#ef4a95",dodgemGold:"#ffc928",dodgemSeat:"#3f9fd8",totBlue:"#2f9fe0",raceGreen:"#1f8f4c",raceGold:"#ffc61a",helmet1:"#e2301f",helmet2:"#fbf6ea",visor:"#5fb4dc",visorEdge:"#2b2f52",quadBlue:"#2f80dc",monsterPurple:"#8a4fd0",monsterLime:"#a6dc2c",spring:"#ffcf2a",vanRed:"#e2281f",parcel:"#cf9d62",parcelBlue:"#6fb6e8",string:"#f3e6cf",engineRed:"#d9241c",checkYellow:"#fbd02a",checkWhite:"#fbf6ea",hose:"#ffd23c",amboWhite:"#fbf7f0",amboOrange:"#f2672a",heart:"#e8303a",plaster:"#eeb98d",plasterPad:"#f8dcc0",lampBlue:"#2f8df2",bullHide:"#9c4a28",bullDark:"#6d2f1c",bullNose:"#5a3430",bullHorn:"#f4e6c6",bullRope:"#f4d9a0",policeWhite:"#fbf8f4",policeBlue:"#2152c4",craneBlue:"#22a6d6",craneGold:"#ffbe1e",hookRed:"#e6382c",jetWhite:"#fbf8f2",jetGreen:"#1f8a5b",jetGold:"#ffc528",jetGrey:"#cfd9e0",jetWindow:"#33506c",jetFan:"#e9eef2",jetInk:"#3a4350",boatOrange:"#ff7420",boatCream:"#fff6e2",boatNavy:"#24457c",boatGlass:"#8fd3ea",teak:"#c98a4e",teakDark:"#8f5a30",motorInk:"#39414f",eskyRed:"#e5402c",donutTan:"#eeb071",donutPink:"#ff86bd",donutWhite:"#fff8ee",donutBlue:"#48b4ea",donutGreen:"#79c94c",donutRed:"#ee4636",handleGold:"#ffcd2e"};var{sin:rp,cos:kv,abs:HE,PI:Xh}=Math,Ea=(n,e,t)=>{let i=t<=n?0:t>=e?1:(t-n)/(e-n);return i*i*(3-2*i)},VE=480,fl=2*Xh/VE,br=[[8,1,.9],[2.6,3,2.2]],Uv=34,qh=[180,330],Gh=[870,1020],op=204;var Ov=5.6,Jn=n=>n<=qh[0]||n>=Gh[1]?0:Uv*(Ea(qh[0],qh[1],n)-Ea(Gh[0],Gh[1],n)),li=n=>br[0][0]*rp(br[0][1]*fl*n+br[0][2])+br[1][0]*rp(br[1][1]*fl*n+br[1][2]),Kl=(n,e)=>li(n)+e*Jn(n),dt={on:!1,shift:0,m:0,lane:0};function wr(n,e){let t=dt.on&&n>330&&n<870,i=dt.on?Jn(n):0,s=HE(e)-i,r=0;if(t&&(r=Ea(0,.9,.5+.5*kv((n-375)/90*2*Xh))*Ov*(1-Ea(-22,-3,e))*(1-Ea(34,106,s))+(.5-.5*kv((n-330)/60*2*Xh))*.9*Ea(3,22,e)*(1-Ea(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=Ea(15,58,s)*(1-Ea(62,104,s))*(5.2+3.1*rp(n*fl*3+o)+1.5*rp(n*fl*7+o*2.3))}return r}var er=(n,e)=>{let t=dt.shift-e;return wr(t,n-li(t))},Qs=n=>{let e=n.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},Fv=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${Qs(br[0][0])} * sin(${Qs(br[0][1]*fl)} * s + ${Qs(br[0][2])}) + ${Qs(br[1][0])} * sin(${Qs(br[1][1]*fl)} * s + ${Qs(br[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${Qs(Uv)} * (smoothstep(${Qs(qh[0])}, ${Qs(qh[1])}, run) - smoothstep(${Qs(Gh[0])}, ${Qs(Gh[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${Qs(2*Xh/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${Qs(2*Xh/60)});
  return inside * (big * ${Qs(Ov)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${Qs(fl*3)} + side) + 1.5 * sin(run * ${Qs(fl*7)} + side * 2.3));
}
`;var Ta=n=>{let e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255);return new de(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var jl=new de(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),WE="#f2b067",qn=(...n)=>new de(...n),tr=[{sky:[qn(.957,.694,.396),qn(.892,.7,.462),qn(.725,.69,.625),qn(.44,.655,.735),qn(.285,.615,.755),qn(1,.885,.63)],light:{uSunC:qn(1.12,.9,.66),uSkyC:qn(.4,.42,.56),uGndC:qn(.46,.24,.16),uRimC:qn(1,.55,.22),uFogC:Ta(WE)},dust:[.8,.29,.12]},{sky:[qn(.985,.8,.765),qn(.955,.795,.8),qn(.825,.79,.86),qn(.555,.745,.9),qn(.36,.665,.88),qn(1,.945,.84)],light:{uSunC:qn(1.1,.97,.8),uSkyC:qn(.44,.47,.6),uGndC:qn(.3,.34,.17),uRimC:qn(.95,.66,.46),uFogC:Ta("#f3cbbd")},dust:[.5,.25,.12]},{sky:[qn(.975,.62,.66),qn(.83,.525,.73),qn(.56,.415,.76),qn(.34,.335,.69),qn(.185,.215,.53),qn(.9,.7,.86)],light:{uSunC:qn(1,.93,.98),uSkyC:qn(.46,.46,.76),uGndC:qn(.27,.27,.34),uRimC:qn(.85,.66,1),uFogC:Ta("#c08fc4")},mist:Ta("#d3bfdb"),dust:[.42,.21,.17]},{sky:[qn(.975,.93,.815),qn(.9,.915,.87),qn(.745,.865,.92),qn(.455,.725,.925),qn(.255,.59,.88),qn(1,.965,.84)],light:{uSunC:qn(1.13,1.02,.82),uSkyC:qn(.43,.5,.62),uGndC:qn(.31,.36,.18),uRimC:qn(.95,.8,.54),uFogC:Ta("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[qn(.93,.925,.945),qn(.89,.905,.94),qn(.825,.865,.93),qn(.69,.775,.89),qn(.56,.675,.84),qn(.985,.96,.945)]}],pt={uL:{value:new de(...Yn)},uSunDir:{value:jl.clone()},uSunC:{value:tr[0].light.uSunC.clone()},uSkyC:{value:tr[0].light.uSkyC.clone()},uGndC:{value:tr[0].light.uGndC.clone()},uRimC:{value:tr[0].light.uRimC.clone()},uFogC:{value:tr[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new Pi},uHills:{value:new ti},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uAloft:{value:0},uHigh:{value:0},uUnder:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:qn(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:tr[0].sky}};function Bv(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],i=new Float32Array(4096),s=7;for(let l=0;l<4096;l++)s=s*16807%2147483647,i[l]=s/2147483647;let r=(l,h,y)=>i[l*57+h*911+y*1733+l*h%13*71&4095],o=new Float32Array(256*256*4);for(let[l,h]of t)for(let y=0;y<256;y++){let g=y/256*l,p=Math.floor(g),x=(p+1)%l,v=g-p;v=v*v*(3-2*v);for(let T=0;T<256;T++){let f=T/256*l,m=Math.floor(f),_=(m+1)%l,E=f-m;E=E*E*(3-2*E);for(let M=0;M<4;M++){let A=r(m,p,M+l),S=r(_,p,M+l),d=r(m,x,M+l),w=r(_,x,M+l),D=A+(S-A)*E;o[(y*256+T)*4+M]+=h*(D+(d+(w-d)*E-D)*v)}}}for(let l=0;l<o.length;l++)e[l]=Math.max(0,Math.min(255,o[l]*255));let c=new Nr(e,256,256,hr);return c.wrapS=c.wrapT=nl,c.magFilter=ss,c.minFilter=no,c.generateMipmaps=!0,c.anisotropy=2,c.needsUpdate=!0,c}var $g=n=>n<0?0:n>1?1:n*n*(3-2*n);function Hv(){let t=new Float32Array(262144),i=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,c=(T,f,m)=>{let _=Float32Array.from({length:f*f},o);for(let E=0;E<512;E++){let M=E/512*f,A=M|0,S=(A+1)%f,d=M-A;d=d*d*(3-2*d);for(let w=0;w<512;w++){let D=w/512*f,R=D|0,C=(R+1)%f,k=D-R;k=k*k*(3-2*k);let L=_[A*f+R],I=_[A*f+C],F=_[S*f+R],Y=_[S*f+C],B=L+(I-L)*k;T[E*512+w]+=m*(B+(F+(Y-F)*k-B)*d-.5)}}};c(i,5,.75),c(i,13,.45),c(t,7,9),c(t,19,2.2);let l=Array.from({length:6},()=>o()*9);for(let T=0;T<120;T++){let f=o()*6.283,m=Math.cos(f),_=Math.sin(f),E=T%9===2,M=E?48+o()*30:24+o()*30,A=E?19+o()*9:M*(.6+o()*.3),S=Math.floor(o()*512),d=Math.floor(o()*512),w=2.3+o()*2.4,D=(o()-.5)*2.6,R=o()*9,C=T%11===3,k=Math.ceil(M*1.35),L=t[d*512+S];for(let I=-k;I<=k;I++)for(let F=-k;F<=k;F++){let Y=(F*m+I*_)/M,B=(I*m-F*_)/A,q=1+.1*Math.sin(Math.atan2(B,Y)*2+R)+.06*Math.sin(Math.atan2(B,Y)*3+R*2),H=Math.sqrt(Y*Y+B*B)/q;if(H>1.34)continue;let P=(d+I&511)*512+(S+F&511),J=$g((1.12-H)/.62)*.82,V=Math.exp(-(H-1.06)*(H-1.06)*26);t[P]+=(L-w*(1-H*H*.8)+D*Y-t[P])*J+.42*V,C&&H<.7&&(t[P]+=.17*$g((.7-H)/.4)*Math.sin(I*1.15+5*Math.exp(-F*F/160)+Math.sin(F*.2+l[T%6])*1.4)*$g(.5+.7*Math.sin(F*.31+R)+.6*Math.sin(I*.23+R*2)))}}for(let T=0;T<16;T++){let f=o()*512,m=o()*512,_=o()*6.283,E=(o()-.5)*.12,M=7+o()*16;for(let A=0;A<M;A++){_+=E,f+=Math.cos(_),m+=Math.sin(_);let S=Math.sin((A+.5)/M*Math.PI);for(let d=-4;d<=4;d++)for(let w=-4;w<=4;w++){let D=Math.round(f)+w-f,R=Math.round(m)+d-m,C=D*D+R*R;t[(Math.round(m)+d&511)*512+(Math.round(f)+w&511)]-=.16*S*Math.exp(-C/2.6)}}}c(t,59,.4),c(t,101,.16);let h=T=>T/(1+Math.abs(T)*1.7),y=T=>Math.max(0,Math.min(255,Math.round(T*255)));for(let T=0;T<512;T++)for(let f=0;f<512;f++){let m=T*512+f,_=t[T*512+(f+1&511)]-t[T*512+(f-1&511)],E=t[(T+1&511)*512+f]-t[(T-1&511)*512+f];s[m*4]=y(.5+h(_*.44)),s[m*4+1]=y(.5+h(E*.44)),s[m*4+2]=y(.55+t[m]*.045),s[m*4+3]=y(.5+i[m])}let g=new Nr(s,512,512,hr);g.wrapS=g.wrapT=nl,g.magFilter=ss,g.minFilter=no,g.generateMipmaps=!0,g.anisotropy=2,g.needsUpdate=!0;let p=512/4,x=new Uint8Array(p*p*4);for(let T=0;T<p;T++)for(let f=0;f<p;f++)for(let m=0;m<4;m++){let _=0;for(let E=-2;E<6;E++)for(let M=-2;M<6;M++)_+=s[((T*4+E&511)*512+(f*4+M&511))*4+m];x[(T*p+f)*4+m]=Math.round(_/64)}let v=new Nr(x,p,p,hr);return v.wrapS=v.wrapT=nl,v.magFilter=v.minFilter=ss,v.needsUpdate=!0,pt.uSoft.value=v,g}var Vv=25,lp=36e-5,Wv=n=>pt.uAloft.value?2*Math.sqrt(Math.max(1,n)*pt.uBend.value):0,Jg=(n,e,t)=>pt.uBend.value*Math.max(0,Math.hypot(n-t.x,e-t.z)-Vv)**2,dl=44,qv=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${dl}.0, d)); }`,Gv=12*Math.PI/480,$h=n=>{let e=pt.uHeave.value;return e.x*(.5-.5*Math.cos(n*Gv+e.y))},Zg=(n,e,t)=>$h(e)+(pt.uHills.value.x?er(n,e):0)-pt.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(n-t.x)-14))**2,Jh=(n,e,t)=>Zg(n,e,t)-Jg(n,e,t),cp=`uniform float uBend, uAloft; uniform vec4 uHeave; ${Fv}
#ifdef HIGH
attribute float high;
#endif
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${Vv}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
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
  w.y += (1.0 - uAloft) * uHeave.x * (0.5 - 0.5 * cos(w.z * ${Gv.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - (1.0 - uAloft) * uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,qE=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${qv}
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
}`,XE={value:0};function wt({tint:n=[1,1,1],lump:e=.5,freq:t=.62,glow:i=0,ground:s=!1,water:r=!1,neck:o=null,paint:c=!1,coat:l=!1,round:h=c,backdrop:y=!1,up:g=!1,haze:p=.3,tracks:x=!1,foam:v=!1,melt:T=!1,baked:f=!1,stiff:m=!1,snowy:_=!1,high:E=!1,rider:M=!1,along:A=!1}={}){let S=new fs({vertexShader:qE,fragmentShader:GE,defines:{},uniforms:{...pt,uAloft:M?pt.uAloft:XE,uTint:{value:new de(...n)},uLump:{value:e},uFreq:{value:t},uGlow:{value:i},uHaze:{value:p}}});return(s||r)&&(S.defines.GROUND=1),r&&(S.defines.WATER=1),A&&(S.defines.ALONG=1),o&&(S.defines.NECK=1,S.uniforms.uP={value:o}),(c||l)&&(S.defines.PAINT=1,S.uniforms.uKind={value:0}),l&&(S.defines.COAT=1),h&&(S.defines.ROUND=1),y&&(S.defines.BACKDROP=1),g&&(S.defines.UP=1),x&&(S.defines.TRACKS=1),v&&(S.defines.FOAM=1),f&&(S.defines.BAKED=1),m&&(S.defines.STIFF=1),_&&(S.defines.SNOWY=1),E&&(S.defines.HIGH=1),T&&(S.defines.MELT=1,S.uniforms.uMelt={value:new de(...T)}),S}function xi(n,e=.62,t=!1){return new fs({defines:t?{BAKED:1,STIFF:1}:{},blending:c0,blendSrc:Ch,blendDst:h0,blendSrcAlpha:Ch,blendDstAlpha:u0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:n},k:{value:e},uShade:pt.uShade,uDusk:pt.uDusk,uBend:pt.uBend,uHeave:pt.uHeave,uHills:pt.uHills,uMist:pt.uMist},vertexShader:`varying vec3 vT; ${cp} ${qv}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Xv(){let n=new xt(new Sh(1,48,24,0,Math.PI*2,0,Math.PI*.72),new fs({side:Gs,depthWrite:!1,uniforms:{uSoft:pt.uSoft,uSunDir:pt.uSunDir,uFogC:pt.uFogC,uStorm:pt.uStorm,uFlash:pt.uFlash,uMist:pt.uMist,uSky:pt.uSky,uMoon:pt.uMoon,uUnder:pt.uUnder},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-10,n}function Zh(n){let e=new Uint32Array(n,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,s={};for(let r in t){if(r==="_spots")continue;let o=t[r],c=new Int16Array(n,i+o.p,o.n*4),l=new Float32Array(o.n*3),h=o.s/32767;for(let y=0;y<o.n;y++)l[y*3]=c[y*4]*h,l[y*3+1]=c[y*4+1]*h,l[y*3+2]=c[y*4+2]*h;s[r]={n:o.n,pos:l,nrm:new Int8Array(n,i+o.r,o.n*4),col:new Uint8Array(n,i+o.c,o.n*4),idx:new Uint16Array(n,i+o.i,o.t)}}return s}function Wt(n){let e=new Zi;return e.setAttribute("position",new wi(n.pos,3)),e.setAttribute("nrm",new wi(n.nrm,4,!0)),e.setAttribute("col",new wi(n.col,4,!0)),n.high&&e.setAttribute("high",new wi(n.high,1,!0)),e.setIndex(new wi(n.idx,1)),e.computeBoundingSphere(),e}function Li(n){let e=0,t=0;for(let o of n)e+=o.m.n,t+=o.m.idx.length;let i={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)};n.some(o=>o.foot!==void 0)&&(i.high=new Uint16Array(e));let s=0,r=0;for(let{m:o,x:c=0,y:l=0,z:h=0,s:y=1,r:g=0,tint:p=1,foot:x=0}of n){let v=Math.cos(g)*y,T=Math.sin(g)*y,f=Math.cos(g),m=Math.sin(g);for(let _=0;_<o.n;_++){let E=s+_,M=o.pos[_*3],A=o.pos[_*3+2],S=o.nrm[_*4],d=o.nrm[_*4+2];i.pos[E*3]=M*v+A*T+c,i.pos[E*3+1]=o.pos[_*3+1]*y+l,i.pos[E*3+2]=A*v-M*T+h,i.high&&(i.high[E]=Math.max(0,Math.min(1,(i.pos[E*3+1]-x)/16))*65535),i.nrm[E*4]=S*f+d*m,i.nrm[E*4+1]=o.nrm[_*4+1],i.nrm[E*4+2]=d*f-S*m,i.nrm[E*4+3]=o.nrm[_*4+3];for(let w=0;w<3;w++)i.col[E*4+w]=Math.min(255,o.col[_*4+w]*p);i.col[E*4+3]=o.col[_*4+3]}for(let _=0;_<o.idx.length;_++)i.idx[r+_]=o.idx[_]+s;s+=o.n,r+=o.idx.length}return i}function up(n){let e=n.slice().sort((l,h)=>(h.key??h.z??0)-(l.key??l.z??0)),t=Li(e),i=e.length,s={z0:new Float32Array(i),z1:new Float32Array(i),x0:new Float32Array(i),x1:new Float32Array(i),at:new Uint32Array(i+1)},r=0,o=0;e.forEach(({m:l},h)=>{let y=1e9,g=-1e9,p=1e9,x=-1e9;for(let v=r;v<r+l.n;v++){let T=t.pos[v*3],f=t.pos[v*3+2];f<y&&(y=f),f>g&&(g=f),T<p&&(p=T),T>x&&(x=T)}s.x0[h]=p,s.x1[h]=x,s.z0[h]=y,s.z1[h]=g,r+=l.n,s.at[h+1]=o+=l.idx.length});let c=Wt(t);return c.marks=s,c}function hp(n,e=3){let t=n.idx.length/3,i=new Int16Array(t),s=new Float32Array(t),r=1e9,o=-1e9;for(let p=0;p<t;p++){let[x,v,T]=[0,1,2].map(f=>n.pos[n.idx[p*3+f]*3+2]);s[p]=Math.min(x,v,T),i[p]=Math.floor(-Math.max(x,v,T)/e),r=Math.min(r,i[p]),o=Math.max(o,i[p])}let c=o-r+1,l={z0:new Float32Array(c).fill(1e9),z1:new Float32Array(c),at:new Uint32Array(c+1)},h=new n.idx.constructor(n.idx.length);for(let p=0;p<t;p++)l.at[i[p]-r+1]+=3;for(let p=0;p<c;p++)l.at[p+1]+=l.at[p];let y=l.at.slice();for(let p=0;p<t;p++){let x=i[p]-r;h.set(n.idx.subarray(p*3,p*3+3),y[x]),y[x]+=3,l.z0[x]=Math.min(l.z0[x],s[p])}for(let p=0;p<c;p++)l.z1[p]=-(p+r)*e;let g=Wt({...n,idx:h});return g.marks=l,g}var wo=[0,0],Yh=({z0:n,z1:e},t,i,s=0,r=n.length)=>{for(;s<r&&(n[s]>i||e[s]<t);)s++;for(;r>s&&(n[r-1]>i||e[r-1]<t);)r--;return wo[0]=s,wo[1]=r,r>s},zv=({x0:n,x1:e,z0:t,z1:i},s,r,o)=>{for(let[c,l,h]of o)if(c*(c>0?e[s]:n[s])+l*((l>0?i[s]:t[s])+r)+h<-2.5)return!1;return!0},YE=(n,e,{sides:t})=>{let[i,s]=wo;for(;i<s&&!zv(n,i,e,t);)i++;for(;s>i&&!zv(n,s-1,e,t);)s--;return wo[0]=i,wo[1]=s,s>i},$o=new de,ap=new de;function Yv(n,e,t){let i=n.position.z,s=i,r=i;n.updateMatrixWorld(),n.getWorldDirection(ap);for(let l of[-1,1])for(let h of[-1,1]){$o.set(l,h,.5).unproject(n).sub(n.position);let y=i+$o.z*e/$o.dot(ap);s=Math.min(s,y),r=Math.max(r,y)}t.lo=s-3,t.hi=r+3,t.z=i;let{x:o,y:c}=n.position;for(let l of[0,1]){let h=0,y=0,g=-1e9;for(let x of[-1,1]){$o.set(l?1:-1,x,.5).unproject(n).sub(n.position);let v=Math.hypot($o.x,$o.z),T=(l?$o.z:-$o.z)/v,f=(l?-$o.x:$o.x)/v,m=T*ap.x+f*ap.z;m>g&&(g=m,h=T,y=f)}let p=t.sides[l];p[0]=h,p[1]=y,p[2]=-(h*o+y*i)}return t}function $v(n,e,{lo:t,hi:i}){if(Yh(n.geometry.marks,t-e,i-e)){let{at:s}=n.geometry.marks;n.geometry.setDrawRange(s[wo[0]],s[wo[1]]-s[wo[0]]),n.visible=!0}else n.visible=!1}function fp(n,e,t,i,s,r,o,c){let l=n.geometry,h=l.marks,y=t.z-e,g=Math.max(t.lo-e,s&&!i?y+s:y-r),p=Math.min(t.hi-e,s&&i?y-s:y+r);if(!Yh(h,g,p)||!YE(h,e,t)){n.visible=!1;return}let[x,v]=wo,T=v,f=v,m=v,_=v;o&&Yh(h,i?y-o[1]:-1e9,i?1e9:y+o[1],x,v)&&([T,f]=wo),c&&(i?Yh(h,-1e9,y-c[0],x,v):Yh(h,y+c[0],1e9,x,v))&&([m,_]=wo);let E=n.pool||=Array.from({length:5},()=>({start:0,count:0,materialIndex:0})),M=l.groups,A=0,S=x;for(M.length=0;S<v&&A<5;){let d=S>=T&&S<f,w=!d&&S>=m&&S<_,D=d?1:w?n.material.length>2?2:1:0,R=v;for(let k of[T,f,m,_])k>S&&k<R&&(R=k);let C=E[A];A&&E[A-1].materialIndex===D?E[A-1].count+=h.at[R]-h.at[S]:(C.start=h.at[S],C.count=h.at[R]-h.at[S],C.materialIndex=D,M.push(C),A++),S=R}n.visible=!0}var dn=480,Ft=60,fi=4.7,nr=450,Zv=8,Ql=205,Ko=275,Fr=160,dr=62,Jv=(n,e)=>(n=(n%dn+dn)%dn,Math.abs(n-nr)<17||Math.abs(n-dr)<5&&Math.abs(e)<17||Math.abs(n-Ql)<17&&Math.abs(e)<24||Math.abs(n-Ko)<14&&e>2&&e<15||Math.abs(n-Fr)<14&&Math.abs(e)<9),Aa=Math.PI*2/dn,Kv=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],br],[pl,ml]=Kv[0],So=n=>{[pl,ml]=Kv[n]},_n=n=>pl[0]*Math.sin(pl[1]*Aa*n+pl[2])+ml[0]*Math.sin(ml[1]*Aa*n+ml[2])+(dt.m?dt.m*Jn(n+dt.shift):0),Us=n=>pl[0]*pl[1]*Aa*Math.cos(pl[1]*Aa*n+pl[2])+ml[0]*ml[1]*Aa*Math.cos(ml[1]*Aa*n+ml[2])+(dt.m?dt.m*(Jn(n+dt.shift+.5)-Jn(n+dt.shift-.5)):0),as=n=>()=>(n=n*16807%2147483647,n/2147483647),xu=(n,e)=>.22*Math.sin(Aa*17*n+e)+.14*Math.sin(Aa*41*n+e*2.3)+.075*Math.sin(Aa*97*n+e*5.1),jn=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Kg=jn("#ff9d5c"),jv=jn("#c45f40"),$E=jn("#ad4f36"),JE=jn("#db7a50"),ZE=[Kg,jv,$E,JE],jg=([n,e,t,i])=>[[-fi-.16,0,.15,n,1],[-fi-.03,.02,1.1,n,1],[-fi,.05,1.5,i,1],[-fi+.14,.13,.55,i,1],[-fi+.36,.15,-.1,e,1],[-fi+.68,.07,-.32,e,1],[-fi+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[fi-1.15,0,.04,e,2],[fi-.68,.07,.32,e,2],[fi-.36,.15,.1,e,2],[fi-.14,.13,-.55,i,2],[fi,.05,-1.5,i,2],[fi+.03,.02,-1.1,n,2],[fi+.16,0,-.15,n,2]];function Kh(n,e,t=ZE,i=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(x=>[-x,0,0,r]),...jg(t),...s.slice().reverse().map(x=>[x,0,0,r])],c=(e+1)*o.length,l=new Float32Array(c*3),h=new Int8Array(c*4),y=new Uint8Array(c*4),g=[],p=0;for(let x=0;x<=e;x++)for(let v=0;v<o.length;v++,p++){let T=n*Ft+x/e*Ft,[f,m,_,E,M,A=0]=o[v],S=i?Math.min(1,Math.max(0,(Math.abs((T%dn+dn)%dn-nr)-9.6)/3)):1,d=m*S,w=_*S;l.set([_n(T)+f+(M?xu(T,M):0),d,-x/e*Ft],p*3);let D=Math.hypot(w,1);if(h.set([-w/D*127,127/D,0,127-32*A],p*4),y.set([E[0],E[1],E[2],255],p*4),x<e&&v<o.length-1){let R=p,C=p+o.length;g.push(R,R+1,C,C,R+1,C+1)}}return{n:c,pos:l,nrm:h,col:y,idx:new Uint16Array(g)}}function jh(){let i=dn/.25,s=new Uint8Array(93*i),r=(o,c)=>c<-46||c>46?0:s[(o%i+i)%i*93+c+46];return{press(o,c){let l=o.attributes.position.array,h=o.index.array;for(let y=0;y<h.length;y+=3){let g=h[y]*3,p=h[y+1]*3,x=h[y+2]*3,v=l[g+1],T=l[p+1],f=l[x+1];if(Math.max(v,T,f)<.012)continue;let m=l[g],_=l[p],E=l[x],M=-l[g+2],A=-l[p+2],S=-l[x+2],d=(A-S)*(m-E)+(E-_)*(M-S);if(!(Math.abs(d)<1e-9))for(let w=Math.ceil(Math.min(M,A,S)/.25);w<=Math.max(M,A,S)/.25;w++){let D=w*.25,R=_n(c*Ft+D);for(let C=Math.max(-46,Math.ceil((Math.min(m,_,E)-R)/.25));C<=Math.min(46,(Math.max(m,_,E)-R)/.25);C++){let k=R+C*.25,L=((A-S)*(k-E)+(E-_)*(D-S))/d,I=((S-M)*(k-E)+(m-E)*(D-S))/d;if(L<-.001||I<-.001||L+I>1.001)continue;let F=Math.round((L*v+I*T+(1-L-I)*f)*500),Y=((w+c*Ft/.25)%i+i)%i*93+C+46;F>s[Y]&&(s[Y]=Math.min(255,F))}}}},at(o,c){let l=o/.25,h=c/.25,y=Math.floor(l),g=Math.floor(h),p=l-y,x=h-g;return((r(y,g)*(1-x)+r(y,g+1)*x)*(1-p)+(r(y+1,g)*(1-x)+r(y+1,g+1)*x)*p)/500}}}var dp=n=>nr+6*Math.sin(n*.03)*Math.min(1,Math.abs(n)/14),pp=n=>Zv+1.4*Math.sin(n*.06+1)*Math.min(1,Math.abs(n)/10);function KE(n){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,fi+.01,fi,3,1.5],t=[...e.map(f=>-f),0,...e.slice().reverse()],i=jn("#c98350"),s=jn("#9c4a30"),r=jn("#3f9fd8"),o=jn("#2f86c6"),c=dp,l=pp,h=[],y=[],g=[],p=[],x=(f,m,_,E,M)=>{let A=Math.abs(m)<fi+.1&&Math.abs(m)>fi-.1;h.push(_n(f)+m+(A?xu(f,m<0?1:2):0),_,-(f-420));let S=Math.hypot(1,E);y.push(0,127/S,E/S*127,127),g.push(...M,255)},v=f=>{let m=h.length/3;f.forEach((_,E)=>t.forEach((M,A)=>{if(_(M),E&&A){let S=m+E*t.length+A,d=S-t.length,w=h[S*3+2]<h[d*3+2];p.push(...w?[d-1,d,S-1,d,S,S-1]:[d-1,S-1,d,d,S-1,S])}}))},T=f=>Math.abs(f)<=fi;if(n)v([-1,-.6,0,.6,1].map(f=>m=>x(c(m)+f*(l(m)-.1),m,.075,0,Math.abs(f)===1?r:o)));else for(let f of[-1,1])v([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([m,_,E],M)=>A=>x(c(A)+f*(l(A)+m),A,_<0?_:_*(T(A)?.45:1),E*f*(T(A)?.5:1),T(A)?M>2?s:jv:M>2?i:Kg)));return{n:h.length/3,pos:new Float32Array(h),nrm:new Int8Array(y),col:new Uint8Array(g),idx:new Uint16Array(p)}}function Jo(n,e,t,i,s,r){let o=(t+1)*i,c={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(i-1)*6)},l=jn(s),h=jn(r),y=(g,p)=>{let x=Math.min(1,Math.max(0,g/t)),v=n(x),T=n(Math.min(1,x+.01)),f=n(Math.max(0,x-.01)),m=T[0]-f[0],_=T[1]-f[1],E=Math.hypot(m,_)||1,M=-.25+p/(i-1)*(Math.PI+.5),A=e(x,M);return[v[0]-_/E*Math.cos(M)*A,Math.sin(M)*A*.82,v[1]+m/E*Math.cos(M)*A]};for(let g=0,p=0,x=0;g<=t;g++)for(let v=0;v<i;v++,p++){let T=y(g,v),f=y(Math.max(0,g-.3),v),m=y(Math.min(t,g+.3),v),_=y(g,v-.3),E=y(g,v+.3),M=m.map((D,R)=>D-f[R]),A=E.map((D,R)=>D-_[R]),S=[M[1]*A[2]-M[2]*A[1],M[2]*A[0]-M[0]*A[2],M[0]*A[1]-M[1]*A[0]],d=Math.hypot(...S)||1;S=S.map(D=>D/d),S[1]<0&&v>0&&v<i-1&&(S=S.map(D=>-D));let w=Math.min(1,Math.max(0,1.15-T[1]/(e(.5,1.5)*.6)));c.pos.set(T,p*3),c.nrm.set([S[0]*127,S[1]*127,S[2]*127,127-w*45],p*4),c.col.set([...l.map((D,R)=>D+(h[R]-D)*w),255-w*105],p*4),g&&v&&(c.idx.set([p-i-1,p-1,p-i,p-i,p-1,p],x),x+=6)}return c}function Qg(n=0){let e=as(77),t=[];for(let i=0;i<4;i++)for(let s=-64+e()*5;s<64;s+=6.4+e()*3.6){let r=dp(s)+((i-1.5)/1.9+(e()-.5)*.12)*(pp(s)-.6),o=1.5+e()*1.5,c=e()*9,l=(e()-.5)*.22,h=.2+e()*.1,y=Math.abs(s)<36,g=p=>.3*Math.sin((p*2-1)*2.4+c);for(let p of[0,1]){let x=o*(p?.78:1),v=p?-.3-h*.5:0;t.push({m:Jo(T=>[-Math.cos(T*Math.PI)*x+v*.7,g(.5-.5*Math.cos(T*Math.PI))+v],(T,f)=>h*(p?1.05:1)*Math.sqrt(Math.sin(T*Math.PI))*(1-.25*Math.cos(T*Math.PI)**2)*(1+.13*Math.sin(T*9+c)+.08*Math.sin(T*17+f*2+c))+.004,y?11:7,y?6:5,p?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:_n(r)+s,y:.075,z:-(r-420),r:l})}}if(n){for(let i=t.length;i--;)Math.abs(t[i].x-_n(420-t[i].z))<n+2.2&&t.splice(i,1);for(let i of[-1,1])for(let s of[-1,1])t.push({m:Jo(r=>{let o=s*(n+r*(66-n)),c=dp(o)+i*(pp(o)+.04+.07*Math.sin(o*1.7+i));return[_n(c)+o,-(c-420)]},(r,o)=>{let c=s*(n+r*(66-n));return .27*(1+.16*Math.sin(c*2.1+i)+.12*Math.sin(c*3.3+i*2+o))*Math.min(1,(66.3-Math.abs(c))/6,r*14+.05)},80,5,"#9fd0e8","#4a92c4"),y:.045})}else for(let i of[-1,1])t.push({m:Jo(s=>{let r=-66+s*132,o=dp(r)+i*(pp(r)+.04+.07*Math.sin(r*1.7+i));return[_n(o)+r,-(o-420)]},(s,r)=>{let o=-66+s*132;return .25*(1+.16*Math.sin(o*2.1+i)+.12*Math.sin(o*3.3+i*2+r)+.06*Math.sin(o*.7))*Math.min(1,(66.3-Math.abs(o))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Li(t)}function jE(){let n=[];for(let e of[-1,1])for(let t of[-1,1]){let i=Zv+.35,s=15,r=Jo(o=>{let c=nr+t*QE(i,s,o);return[_n(c)+e*(fi-.3)+xu(c,e<0?1:2),-(c-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;n.push({m:r,y:-.13})}return n}var QE=(n,e,t)=>n+(e-n)*t;function Zo(n,e,t,i=e,s=!1){let r=as(n*7919+13),o=[2,3,5].map(T=>[T,r()*6.283,.13/Math.sqrt(T)*(.6+.8*r())]),c=s?9:18,l=s?[[1,.2,.5]]:[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],h=[],y=[],g=[],p=[];l.forEach(([T,f,m],_)=>{for(let E=0;E<=c;E++){let M=E/c*Math.PI*2,A=T*o.reduce((d,[w,D,R])=>d+R*Math.sin(w*M+D),1),S=Math.hypot(1,m);if(h.push(Math.cos(M)*A,f*t,Math.sin(M)*A*.8),y.push(Math.cos(M)*m/S*127,127/S,Math.sin(M)*m/S*127,127),g.push(..._<2?i:e,_?255:190),_&&E<c){let d=_*(c+1)+E,w=d-c-1;p.push(w,d,w+1,w+1,d,d+1)}}});let x=h.length/3,v=(l.length-1)*(c+1);h.push(0,t*.92,0),y.push(0,127,0,127),g.push(...e,255);for(let T=0;T<c;T++)p.push(v+T,x,v+T+1);return{n:x+1,pos:new Float32Array(h),nrm:new Int8Array(y),col:new Uint8Array(g),idx:new Uint16Array(p)}}function e1(n,e,t=ul,i=1){if(i>1)return eT(n,e,t,i);let s=n.length,r=new Float32Array(s*12),o=new Float32Array(s*8),c=new Uint16Array(s*6);n.forEach(({name:h,x:y,z:g,s:p},x)=>{let v=t[h]*p,T=e.indexOf(h),f=T%4/4,m=1-(T>>2)/4,[_,E,M,A]=Wh[h];[[_,E],[M,E],[M,A],[_,A]].forEach(([S,d],w)=>{r.set([y+S*v,.02,g+d*v],(x*4+w)*3),o.set([f+(S+1)/8,m-(d+1)/8],(x*4+w)*2)}),c.set([0,2,1,0,3,2].map(S=>S+x*4),x*6)});let l=new Zi;return l.setAttribute("position",new wi(r,3)),l.setAttribute("uv",new wi(o,2)),l.setIndex(new wi(c,1)),l.computeBoundingSphere(),l}function eT(n,e,t,i){let s=[],r=[],o=[];for(let{name:l,x:h,z:y,s:g}of n){let p=t[l]*g,x=e.indexOf(l),v=s.length/3,[T,f,m,_]=Wh[l],E=p*(m-T)>7?i:p>4?2:1;for(let M=0;M<=E;M++)for(let A=0;A<=E;A++){let S=T+A/E*(m-T),d=f+M/E*(_-f);if(s.push(h+S*p,.02,y+d*p),r.push(x%4/4+(S+1)/8,1-(x>>2)/4-(d+1)/8),A<E&&M<E){let w=v+M*(E+1)+A,D=w+E+1;o.push(w,D,w+1,w+1,D,D+1)}}}let c=new Zi;return c.setAttribute("position",new wi(new Float32Array(s),3)),c.setAttribute("uv",new wi(new Float32Array(r),2)),c.setIndex(s.length/3>65535?new wi(new Uint32Array(o),1):new wi(new Uint16Array(o),1)),c.computeBoundingSphere(),c}function ec(n,e){let i=[],s=[],r=[],o=[],c=[30,50,70,90,110,130,155,190,240,320];c.forEach((h,y)=>{for(let g=0;g<=40;g++){let p=g/40*Math.PI*2;if(i.push(Math.sin(p)*h,-.3,-Math.cos(p)*h),s.push(0,127,0,127),r.push(...n,255),y<c.length-1&&g<40){let x=y*41+g,v=x+40+1;o.push(x,x+1,v,v,x+1,v+1)}}});let l=new xt(Wt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return l.frustumCulled=!1,l.renderOrder=-8,l}function Qv(n,e,t){let i=jh(),s={ground:wt({ground:!0,lump:.5}),floor:wt({ground:!0,tracks:!0,lump:.5}),dunes:wt({round:!0,lump:.55,freq:.085}),stuff:wt({lump:.5,freq:.24}),back:wt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:wt({foam:!0,round:!0,lump:.6,freq:.3}),shade:xi(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new It;n.add(r);let o=wt({water:!0,lump:.5}),c=wt({ground:!0,lump:.4}),l=Object.keys(ul),h=[],y=[],g=null,p=null,x=jn("#3f97cc"),v=jn("#7cc3e6");for(let d=0;d<dn/Ft;d++){let w=as(1e3+d*77),D=[],R=[],C=[],k=[],L=[],I=as(500+d*131),F=(V,X,$,re,ue,u,te=.25)=>{for(let He=0;He<12;He++){let Je=w()*Ft,Ze=d*Ft+Je,_t=X*($+(re-$)*Math.pow(w(),1.4)),St=ue+(u-ue)*w(),Mt=_n(Ze)+_t,Rt=-Je,Ye=(V.startsWith("gum")?5.5:1.6)*St;if(!(Jv(Ze,_t)||Math.abs(_t)-Math.abs(Us(Ze))*2<$-.5||D.some(we=>Math.hypot(we.x-Mt,we.z-Rt)<Ye+we.room))){D.push({n:V,x:Mt,z:Rt,s:St,r:(w()-.5)*te*2,tint:.94+w()*.1,room:Ye*.6}),ul[V]&&R.push({name:V,x:Mt,z:Rt,s:St});return}}},Y=()=>w()<.5?-1:1,B=V=>V[Math.floor(w()*V.length)];for(let V of[-1,1])if(I()<.75){let X=I()*Ft,$=d*Ft+X,re=V*(34+I()*22),ue=.8+I()*.6;if(Math.abs(($%dn+dn)%dn-nr)<32)continue;let u=_n($)+re;D.push({x:u,z:-X,room:11*ue}),k.push({x:u,z:-X,s:ue,r:(I()-.5)*.9}),R.push({name:"dune",x:u,z:-X,s:ue})}for(let V=0;V<13;V++){let X=I()*Ft,$=d*Ft+X,re=1.6+I()*I()*5,ue=I()<.5?-1:1,u=ue*(fi+3.6+re*1.3+I()*34);if(Math.abs(($%dn+dn)%dn-nr)<14+re*1.3||Math.abs(u)-Math.abs(Us($))*re<fi+re*1.3)continue;let te=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(I()*4)];C.push({m:Zo(d*20+V,te,.15/re),x:_n($)+u,z:-X,s:re,r:I()*6})}for(let V=0;V<5;V++){let X=(V+.2+I()*.6)*Ft/5,$=d*Ft+X,re=.7+I()*.9,ue=(I()-.5)*2*(V%2?9:3.6);Jv($,ue)||(L.push({m:Zo(d*9+V+700,x,.06/re,v),x:_n($)+ue,z:-X,s:re,r:I()*6,y:.012}),y.push({s:$,o:ue,r:re}))}for(let V=0;V<6;V++)F(B(["gum1","gum2","gum3"]),V%2?1:-1,12,52,.85,1.2);for(let V=0;V<13;V++)F("spinifex",Y(),11,34,.8,1.45,3);for(let V=0;V<4;V++)F(B(["rock1","rock2"]),V%2?1:-1,12.8,28,.7,1.7);F("mound",Y(),13,26,.9,1.3);for(let V=0;V<26;V++){let X=w()*Ft,$=d*Ft+X,re=Y(),ue=re*(fi+.5+w()*w()*6.5),u=.12+w()*.24,te=w()<.5?[205,98,62]:[240,188,138];Math.abs($-nr)<13||D.push({n:"crumb",c:te,x:_n($)+ue,y:u*.25,z:-X,s:u,r:w()*6,room:0})}let q=new It,H=["","Far"].map(V=>{let X=new It,$=new xt(Wt(Li([{m:Kh(d,V?24:60)},...C,...d===Math.floor(nr/Ft)?jE():[]])),s.floor);if($.renderOrder=-7,V||i.press($.geometry,d),X.add($,new xt(Wt(Li(D.filter(re=>re.n).map(({n:re,c:ue,...u})=>{let te=e[re+V];return{...u,m:ue?{...te,col:te.col.map((He,Je)=>(Je&3)===3?He:ue[Je&3])}:te}}))),s.stuff)),k.length){let re=new xt(Wt(Li(k.map(ue=>({...ue,m:e["dune"+V]})))),s.dunes);re.renderOrder=-1,X.add(re)}return q.add(X),X}),P=new xt(e1(R,l),s.shade);if(P.renderOrder=-4,q.add(P),d===Math.floor(nr/Ft)&&(g=new xt(Wt(Qg()),s.foam),g.frustumCulled=!1,q.add(g)),d===Math.floor(nr/Ft))for(let V of[!1,!0]){let X=new xt(Wt(KE(V)),V?o:s.ground);X.renderOrder=V?-5:-6,q.add(X),V&&(p=X)}let J=new xt(Wt(Li(L)),c);J.renderOrder=-5,J.visible=!1,q.add(J),r.add(q),h.push({g:q,detail:H,pool:J})}let T=as(5),f=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([d,w,D])=>f.push({m:e["hill"+w],x:Math.sin(d)*265,z:-Math.cos(d)*265,y:5,s:D,r:-d}));let m=new It;for(let d of f){let w=new xt(Wt(Li([d])),s.back);w.renderOrder=-9,m.add(w)}let _=[];for(let d=0;d<11;d++){let w=d/11*6.283+T()*.3-.2,D=(d%3?30:48)+T()*20;_.push({m:e[d%2?"cloud1":"cloud2"],x:Math.sin(w)*270,y:D,z:-Math.cos(w)*270,s:1.5+T()*1,r:-w})}let E=new xt(Wt(Li(_)),wt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));E.frustumCulled=!1;let M=ec(Kg,s.ground),A=!1,S=!1;return E.renderOrder=-9,r.add(m,E,M),{root:r,ground:s.ground,clouds:E.material,pools:y,under:i,chunks:h,cross:{water:p,foam:g},foggy(d){S=d,m.visible=E.visible=!d},rainy(d){for(let w of h)w.pool.visible=A||d},update(d,w,D,R=!1,C=!1){let k=R?380:130,L=R?-240:-Ft-40,I=R?-360:-Ft-18;for(let Y=0;Y<h.length;Y++){let B=C?d-(Y+1)*Ft:Y*Ft-d;B-=Math.floor((B+k)/dn)*dn;let q=h[Y],H=B>62||B<L;q.g.position.z=C?B+Ft-d:-(d+B),q.g.visible=A||(S?B<dl+8&&B>I:B<(w.y>14?345:300)&&B>I),q.detail[0].visible=A||!H,q.detail[1].visible=A||H}let F=g.parent.position.z-w.z;g.visible=A||(R||C?F>-62&&F<220:F>-220&&F<62),m.position.set(w.x*.85,0,w.z),M.position.set(w.x,0,w.z),E.position.copy(m.position),E.rotation.y=D*.002},showAll(d){A=d,d&&(m.visible=E.visible=!0);for(let w of h)w.pool.visible=d;for(let w of h)w.g.traverse(D=>{D.frustumCulled=!d})}}}var e2=[250,244,250,246,244,234,250,245,251,247,249,235,252,243,247,245],t2=[293,289,243,278,291,311,258,272,267,298,284,258,271,293,261,271],n2=[999,999,339,307,295,308,282,370,321,372,299,370,312,274,341,999,195,225,255,285,243,293,339,265,290,263,339,291,300,284,340,302,290,238,340,313,328,259,320,371,297,306,258,371];var{sin:Qh,cos:ef,abs:Sr,min:AC,max:RC,floor:mp,PI:t1,hypot:i2}=Math;var o2=jn("#8cc04c"),tT=[o2,jn("#a86d47"),jn("#93593a"),jn("#c18a5c")],a2=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],tc=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],Ra=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],vu=(n,e)=>{let t=Sr(((n-e)%dn+dn)%dn);return Math.min(t,dn-t)},s2=(n,e)=>vu(n,dr)<5&&Sr(e)<13||vu(n,Ql)<17&&Sr(e)<24||vu(n,Ko)<14&&e>2&&e<15||vu(n,Fr)<14&&Sr(e)<9||Ra.some(t=>vu(n,t.at)<5&&Sr(e)<19)||tc.some(t=>vu(n,t.at)<7&&Sr(e)<14),zr=(n,e,t)=>{let i=jn(fr[e]),s=jn(t),r=n.col.slice();for(let o=0;o<r.length;o+=4)Sr(r[o]-i[0])+Sr(r[o+1]-i[1])+Sr(r[o+2]-i[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...n,col:r}},nT="#f37fb4",iT="#a67be2",sT="#5ea9ee",rT=24,oT={bloom:["petal",nT,iT,sT,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},r2=(n,e)=>({...n,col:n.col.map((t,i)=>(i&3)===3?t:e[i&3])});function n1(n,{k:e,under:t,mats:i,models:s,kinds:r,shadows:o,blue:c,items:l,dark:h,pads:y,humps:g=[],wet:p,ground:x,cut:v}){let T=new It,f=["","Far","Dot"].map(M=>{let A=M&&"Far",S=new It,d=new xt(hp(Li([{m:x(M?24:60)},...typeof y=="function"?y(M):y])),i.floor);if(d.renderOrder=-7,M||t.press(d.geometry,e),S.add(d),g.length){let w=new xt(Wt(Li(g.map(D=>({...D,m:r2(s["dune"+A],a2[1])})))),i.dunes);w.renderOrder=-1,S.add(w)}return T.add(S),S}),m=[0,1].map(M=>["","Far","Dot"].map(A=>{let S=new xt(up(l.filter(d=>d.n&&-d.z>=Ft/2==!!M).map(({n:d,c:w,v:D,away:R,...C})=>({...C,m:w?r2(s[d+(A&&"Far")],w):r[d+(A||(R?"Far":""))][D]}))),i.stuff);return T.add(S),S})),_=new xt(e1(h,Object.keys(o),o,v),i.shade);_.renderOrder=-4,T.add(_);let E=new xt(Wt(Li(p)),c);return E.renderOrder=-5,E.visible=!1,T.add(E),n.add(T),{g:T,detail:f,halves:m,pool:E}}function l2(n,e,t){So(1);let i=jh(),s=new It;n.add(s);let r={ground:wt({ground:!0,lump:.5}),floor:wt({ground:!0,tracks:!0,lump:.5}),dunes:wt({round:!0,lump:.55,freq:.085}),stuff:wt({lump:.5,freq:.24}),back:wt({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:xi(t,.6),melt:[0,1,2,3].map(()=>wt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=wt({ground:!0,lump:.4}),c=[],l=[],h=jn("#3f97cc"),y=jn("#7cc3e6"),g={};for(let M of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let A of["","Far","Dot"]){let S=oT[M];g[M+A]=S?S.slice(1).map(d=>zr(e[M+A],S[0],d)):[e[M+A]]}for(let M=0;M<dn/Ft;M++){let A=as(3100+M*91),S=as(900+M*137),d=[],w=[],D=[],R=[],C=[],k=()=>A()<.5?-1:1,L=(F,Y,B,q,H,P,J,V)=>{for(let X=0;X<14;X++){let $=A()*Ft,re=M*Ft+$,ue=Y*(B+(q-B)*Math.pow(A(),1.35)),u=H+(P-H)*A(),te=_n(re)+ue,He=-$,Je=J*u;if(!(s2(re,ue)||Sr(ue)-Sr(Us(re))*2<B-.5||d.some(Ze=>i2(Ze.x-te,Ze.z-He)<Je+Ze.room))){d.push({n:F,away:Sr(ue)>rT,v:mp(A()*g[F].length),x:te,z:He,s:u,r:V===void 0?A()*6.28:(A()-.5)*V+(A()<.3?t1:0),tint:.95+A()*.08,room:Je*.6}),w.push({name:F,x:te,z:He,s:u});return}}};if(M===5){let F=M*Ft+26,Y=-23,B=_n(F)+Y;d.push({n:"can",v:0,x:B,z:-26,s:1.5,r:.5,tint:1,room:8}),w.push({name:"can",x:B,z:-26,s:1.5})}for(let F of[-1,1])if(S()<.8){let Y=S()*Ft,B=M*Ft+Y,q=F*(36+S()*22),H=.8+S()*.6,P=_n(B)+q;if(d.some(J=>i2(J.x-P,J.z+Y)<18))continue;R.push({x:P,z:-Y,s:H,r:(S()-.5)*.9,tint:.97+S()*.06}),d.push({x:P,z:-Y,room:10*H})}for(let F=0;F<13;F++){let Y=S()*Ft,B=M*Ft+Y,q=1.6+S()*S()*5,H=(S()<.5?-1:1)*(fi+3.6+q*1.3+S()*34);Sr(H)-Sr(Us(B))*q<fi+q*1.3||D.push({m:Zo(M*20+F+400,a2[mp(S()*4)],.15/q),x:_n(B)+H,z:-Y,s:q,r:S()*6})}for(let F=0;F<5;F++){let Y=(F+.2+S()*.6)*Ft/5,B=M*Ft+Y,q=.7+S()*.9,H=(S()-.5)*2*(F%2?9:3.6);s2(B,H)||(C.push({m:Zo(M*9+F+900,h,.06/q,y),x:_n(B)+H,z:-Y,s:q,r:S()*6,y:.012}),l.push({s:B,o:H,r:q}))}let I=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let F=0;F<14;F++)L(I[(F*3+M)%8],F%2?1:-1,F<9?12:24,F<9?24:56,.88,1.2,F<9?2.9:3.6,1);for(let F=0;F<2;F++)L("toadstool",F%2?1:-1,13.5,30,.6,1.25,3);for(let F=0;F<8;F++)L("tuft",k(),12.2,38,.8,1.4,1.5);for(let F=0;F<5;F++)L("clover",k(),11.5,24,.75,1.25,1.4,1.4);M%2&&L("ladybird",k(),12,15.5,1.1,1.5,1.4);for(let F=0;F<16;F++){let Y=A()*Ft,B=M*Ft+Y,q=k()*(fi+.5+A()*A()*5.5),H=.14+A()*.26;d.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][mp(A()*3)],x:_n(B)+q,y:H*.25,z:-Y,s:H,r:A()*6,room:0})}c.push(n1(s,{k:M,under:i,mats:r,models:e,kinds:g,shadows:Vh,blue:o,items:d,dark:w,pads:D,humps:R,wet:C,ground:F=>Kh(M,F,tT,!1)}))}So(0);let p=as(8),x=new It,v=18,T=2*t1,f=(M,A,S)=>{let d=[],w=[],D=[],R=[];for(let L=0;L<=4;L++){let I=M+(A-M)*L/4;[[S-2,.2],[S-1.4,0],[S+1.4,0],[S+2,-.6]].forEach(([F,Y],B)=>{if(d.push(Qh(I)*268,F,-ef(I)*268),w.push(-Qh(I)*120,-Y*127,ef(I)*120,90),D.push(248,239,225,B?235:190),L&&B){let q=L*4+B,H=q-4;R.push(H-1,q-1,H,H,q-1,q)}})}return{n:d.length/3,pos:new Float32Array(d),nrm:new Int8Array(w),col:new Uint8Array(D),idx:new Uint16Array(R)}};for(let M=0;M<v;M++){let A=T/v,S=-A/2,d=A/2,w=[{m:f(S,d,13)},{m:f(S,d,27)}];for(let R=0;R<6;R++){let C=S+(R+.5)/6*(d-S);w.push({m:e.picket,x:Qh(C)*266,z:-ef(C)*266,y:-4+p()*1.2,s:1.95+p()*.1,r:-C+(p()-.5)*.06})}for(let R=0;R<2;R++){let C=S+(R+.5)/2*(d-S),k=238+R%2*11,L=1.85+p()*.45;w.push({m:e.hedge,x:Qh(C)*k,z:-ef(C)*k,y:1+p()*2,s:L,r:-C+(p()<.5?t1:0)+(p()-.5)*.12,tint:.92+p()*.1})}let D=new xt(Wt(Li(w)),r.back);D.renderOrder=-9,D.rotation.y=-(M+.5)*A,x.add(D)}let m=[];for(let M=0;M<11;M++){let A=M/11*6.283+p()*.3,S=(M%3?36:54)+p()*20;m.push({m:e[M%2?"cloud1":"cloud2"],x:Qh(A)*275,y:S,z:-ef(A)*275,s:1.5+p()*1,r:-A})}let _=new xt(Wt(Li(m)),wt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));_.frustumCulled=!1,_.renderOrder=-8.9;let E=ec(o2,r.ground);return s.add(x,_,E),tf({root:s,under:i,mats:r,chunks:c,pools:l,back:x,clouds:_,plain:E,seen:e2})}function tf({root:n,under:e,mats:t,chunks:i,pools:s,back:r,clouds:o,plain:c,at:l=null,aside:h=null,sky:y=null,snug:g=!1,height:p=S=>S.y,bands:[x,v,T,f]=[30,32,78,81],lod:[m,_,E]=[330,-240,-370],seen:M=[],low:A=6}){let S=!1,d=!1,w=!1,D=!1,R={lo:0,hi:0,z:0,sides:[[0,0,0],[0,0,0]]},C=[x,v],k=[T,f],L=t.melt;L[0].uniforms.uMelt.value.set(x,v,1),L[1].uniforms.uMelt.value.set(x,v,0),L[2].uniforms.uMelt.value.set(T,f,1),L[3].uniforms.uMelt.value.set(T,f,0);for(let I of i)I.halves.forEach(F=>{F[0].material=[t.stuff,L[0]],F[1].material=[t.stuff,L[1],L[2]],F[2].material=[t.dots||t.stuff,L[3]]}),I.strips=I.detail.map(F=>F.children.filter(Y=>Y.geometry.marks));return{chunks:i,root:n,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(I){d=I,r.visible=o.visible=!I,y&&I&&(y.visible=!1)},rainy(I){for(let F of i)F.pool.visible=S||I;y&&(y.visible=S||!I)},update(I,F,Y,B=!1,q=!1){w=B||q||p(F)>A;let H=B?380:130,P=B?_:-Ft-40,J=B?E:-Ft-18;for(let V=0;V<i.length;V++){let X=i[V],$=q?I-(V+1)*Ft:V*Ft-I;$-=mp(($+H)/dn)*dn,l&&($=l(X,I,q,$));let re=$>140||$<P-60?2:$>50||$<P?1:0;X.g.position.z=q?$+Ft-I:-(I+$),X.g.visible=S||(d?$<dl+8&&$>J:$<(p(F)>14?345:m)&&$>J),X.detail.forEach((ue,u)=>{ue.visible=S||u===re})}r.position.set(F.x*.85,0,F.z),c.visible=S||!g||F.y>12,c.position.x=F.x,c.position.z=F.z,o.position.copy(r.position),o.rotation.y=Y*.002,y&&y.position.copy(r.position)},focus(I,F){if(S||!n.visible)return;if(Yv(I,(p(I)>14?345:m)+40,R),F){R.lo=-1e6,R.hi=1e6;for(let B of R.sides)B.fill(0)}let Y=d?dl+20:1e9;for(let B=0;B<i.length;B++){let q=i[B];if(!q.g.visible)continue;let H=q.g.position.z;q.strips.forEach((P,J)=>{if(q.detail[J].visible)for(let V of P)$v(V,H,R)}),q.halves.forEach((P,J)=>{let V=H-Ft*((J&1)+.5)/2<R.z,X=!!h&&h(q,J);X?P[0].visible=!1:fp(P[0],H,R,V,0,v,null,C),fp(P[1],H,R,V,X?0:x,f,X?null:C,k),V&&!w&&!D&&!F&&R.z-(H-(J&1)*Ft/2)>(M[B*2+(J&1)]??1e9)?P[2].visible=!1:fp(P[2],H,R,V,T,Y,k,null)})}},beyond(I){D=I},showAll(I){if(S=I,I)for(let F of i){for(let Y of F.halves)for(let B of Y){let q=B.geometry;q.groups.length=0,(F===i[0]?B.material:[0]).forEach((H,P)=>q.addGroup(0,1e9,P)),B.visible=!0}for(let Y of F.strips)for(let B of Y)B.geometry.setDrawRange(0,1/0)}I&&(r.visible=o.visible=!0),y&&I&&(y.visible=!0);for(let F of i)F.pool.visible=I;for(let F of[...i.map(Y=>Y.g),r])F.traverse(Y=>{Y.frustumCulled=!I})}}}var{sin:pr,cos:nc,abs:Ca,max:aT,floor:gp,PI:c2,hypot:u2}=Math,lT=jn("#4d8a5c"),cT=[lT,jn("#b0705f"),jn("#965a50"),jn("#c98b74")],uT=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(jn),hT=[75,62,52,44,37,31,25,20,15,10.5],ic=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],sf=[{at:205},{at:685}],sc=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],s1=13.8,r1=[84,104,146,228,318,408,432],nf=(n,e)=>{let t=Ca(((n-e)%dn+dn)%dn);return Math.min(t,dn-t)},fT=Fr+s1+3,i1=(n,e)=>nf(n,dr)<6&&Ca(e)<14||nf(n,Ko)<14&&e>2&&e<15||nf(n,fT)<25&&Ca(e)<14||ic.some(t=>nf(n,t.at)<6&&Ca(e)<20)||sc.some(t=>nf(n,t.at)<7&&e*t.side>0&&Ca(e)<26),dT={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function pT(n,e,t,i){let s=as(n*6151+7),r=[2,3].map(v=>[v,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],c=[],l=[],h=[],y=[],g=e.map(v=>v*.86);o.forEach(([v,T,f],m)=>{for(let _=0;_<=t;_++){let E=_/t*c2*2,M=v*(1+.05*nc(6*E)+r.reduce((S,[d,w,D])=>S+D*pr(d*E+w),0)),A=u2(1,f);if(c.push(nc(E)*M,T*i,pr(E)*M*.87),l.push(nc(E)*f/A*127,127/A,pr(E)*f/A*127,127),h.push(...m||t<10?e:g,m||t<10?255:170),m&&_<t){let S=m*(t+1)+_,d=S-t-1;y.push(d,S,d+1,d+1,S,S+1)}}});let p=c.length/3,x=(o.length-1)*(t+1);c.push(0,i*1.25,0),l.push(0,127,0,127),h.push(...e,255);for(let v=0;v<t;v++)y.push(x+v,p,x+v+1);return{n:p+1,pos:new Float32Array(c),nrm:new Int8Array(l),col:new Uint8Array(h),idx:new Uint16Array(y)}}function h2(n,e,t){So(2);let i=jh(),s=new It;n.add(s);let r={ground:wt({ground:!0,lump:.5}),floor:wt({ground:!0,tracks:!0,lump:.5}),dunes:wt({round:!0,lump:.55,freq:.085}),stuff:wt({lump:.5,freq:.24}),shade:xi(t,.6),melt:[0,1,2,3].map(()=>wt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=wt({ground:!0,lump:.4}),c=[],l=[],h=jn("#3f7fcc"),y=jn("#86a8ea"),g={};for(let E of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let M of["","Far","Dot"]){let A=dT[E];g[E+M]=A?A.slice(1).map(S=>zr(e[E+M],A[0],S)):[e[E+M]]}for(let E of["","Far","Dot"])g["garland"+E]=g["garland"+E].map(M=>{let A=M.nrm.slice();for(let S=3;S<A.length;S+=4)A[S]=-aT(1,A[S]);return{...M,nrm:A}});for(let E=0;E<dn/Ft;E++){let M=as(5200+E*97),A=as(1700+E*149),S=[],d=[],w=[],D=()=>M()<.5?-1:1,R=(F,Y,B,q,H,P,J,V)=>{for(let X=0;X<14;X++){let $=M()*Ft,re=E*Ft+$,ue=Y*(B+(q-B)*Math.pow(M(),1.3)),u=H+(P-H)*M(),te=_n(re)+ue,He=-$,Je=J*u;if(!(i1(re,ue)||Ca(ue)-Ca(Us(re))*2<B-.5||S.some(Ze=>u2(Ze.x-te,Ze.z-He)<Je+Ze.room))){S.push({n:F,away:Ca(ue)>24,v:gp(M()*g[F].length),x:te,z:He,s:u,r:V===void 0?M()*6.28:(M()-.5)*V,tint:.95+M()*.08,room:Je*.6}),Ca(ue)<22&&d.push({name:F,x:te,z:He,s:u});return}}};for(let F of[-1,1])for(let Y=0;Y<12;Y++){let B=(Y+.5+(F>0?.25:-.1))*5,q=E*Ft+B,H=F*(11.6+.25*pr(Y*2.1+E)),P=.98+.26*pr(Y*1.9+E*2+F);i1(q,H)||(S.push({n:"scute",v:0,x:_n(q)+H,z:-B,s:P,r:-Math.atan(Us(q))+.1*pr(Y*3.3),tint:.96+.06*pr(Y*2.7),room:.7}),d.push({name:"scute",x:_n(q)+H,z:-B,s:P}))}let C=F=>{let Y=[],B=F==="Dot"?2:F?3:5,q=F==="Dot"?5:F?6:10;for(let H=0;H<18;H++)for(let P of[-1,1])for(let J=0;J<B;J++){let V=as(E*5e3+H*40+J*2+(P>0?1:0)+3),X=(H+.25+J%2*.5)*Ft/18,$=E*Ft+X,re=1.72+.2*V(),ue=P*(7.5+J*3.15+.2*V());Y.push({m:pT(H*31+J*7+E,uT[gp(V()*5)],q,.17/re),x:_n($)+ue,z:-X,s:re,r:(V()-.5)*.3})}return Y};for(let F=0;F<5;F++){let Y=(F+.2+A()*.6)*Ft/5,B=E*Ft+Y,q=.7+A()*.9,H=(A()-.5)*2*3.6;i1(B,H)||(w.push({m:Zo(E*9+F+1100,h,.06/q,y),x:_n(B)+H,z:-Y,s:q,r:A()*6,y:.012}),l.push({s:B,o:H,r:q}))}let k=(F,Y,B,q,H,P=0,J=!0)=>{let V=_n(Y)+B,X=-(Y-E*Ft);S.push({n:F,away:!1,v:0,x:V,z:X,s:q,r:H-Math.atan(Us(Y)),tint:.95+M()*.08,room:P}),J&&d.push({name:F,x:V,z:X,s:q})},L=r1.filter(F=>gp(F/Ft)===E);for(let F of L){k("garland",F,0,1,0,0,!1);for(let Y of[-1,1])k("fig",F,Y*(15.4+.4*pr(F)),1.12+.08*pr(F*Y),Y+F,2.6)}for(let F of[-1,1])for(let Y=0;Y<7;Y++){let B=E*Ft+(Y+.5)*Ft/7;k("thicket",B,F*(21.8+.9*pr(Y*2.4+E+F)),1.04+.16*pr(Y*1.7+E*3+F),-F*c2/2+.12*pr(Y*3.1),0)}let I=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let F=0;F<12-L.length*2;F++)R(I[(F*2+E)%7],F%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let F=0;F<4;F++)R(["fig","fanpalm","fig"][F%3],F%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let F=0;F<6;F++)R("bigleaf",F%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let F=0;F<4;F++)R("hibiscus",F%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let F=0;F<8;F++)R("fern",D(),13,18.5,.8,1.35,1.1);for(let F=0;F<14;F++){let Y=M()*Ft,B=E*Ft+Y,q=D()*(fi+.4+M()*M()*4.5),H=.14+M()*.22;S.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][gp(M()*3)],x:_n(B)+q,y:H*.25,z:-Y,s:H,r:M()*6,room:0})}c.push(n1(s,{k:E,under:i,mats:r,models:e,kinds:g,shadows:Jl,blue:o,items:S,dark:d,pads:C,wet:w,cut:4,ground:F=>Kh(E,F,cT,!1,hT)}))}So(0);let p=as(15),x=new It,v=[],T=[];for(let E=0;E<9;E++){let M=E/9*6.283+p()*.3,A=(E%3?34:56)+p()*18;v.push({m:e[E%2?"cloud1":"cloud2"],x:pr(M)*285,y:A,z:-nc(M)*285,s:1.2+p()*.8,r:-M,tint:1})}for(let E of v)E.m={...E.m,col:E.m.col.map((M,A)=>M*[.93,.7,.9,1][A&3])};for(let E=0;E<64;E++){let M=E*2.39996,A=.055+.62*Math.pow(p(),1.5),S=330;T.push({m:e.star,x:pr(M)*nc(A)*S,y:pr(A)*S,z:-nc(M)*nc(A)*S,s:1.5+p()*1.7,r:-M})}let f=new xt(Wt(Li(v)),wt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));f.frustumCulled=!1,f.renderOrder=-8.9;let m=new xt(Wt(Li(T)),wt({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));m.frustumCulled=!1,m.renderOrder=-9.6;let _=ec(jn("#3f7d63"),r.ground);return _.position.y=-2.4,s.add(x,f,m,_),tf({root:s,under:i,mats:r,chunks:c,pools:l,back:x,clouds:f,plain:_,sky:m,snug:!0,bands:[21,23,54,57],seen:t2,low:8.4,lod:[262,-70,-262]})}var{sin:jo,cos:_u,abs:Cs,min:vp,max:cf,floor:Br,ceil:a1,PI:mT,hypot:of}=Math,Ia=2*mT,af=(n,e,t)=>n+(e-n)*t,Mo=44,Is=122,oc=232,rs={at:570,lane:1},ac=[{at:412,lane:1},{at:846,lane:1}],gl=[{at:465,lane:-1},{at:825,lane:-1}],u1=[{at:555,lane:-1},{at:655,lane:1}],yl=[{at:76},{at:735,lane:-1},{at:748,lane:1}],d2=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],p2=[{at:205},{at:345,lane:-1},{at:600,lane:-1},{at:775,lane:-1},{at:345,lane:1},{at:610,lane:1},{at:1076}],h1=[],Pa=300,bu=698,xl={from:886,to:1030,off:7.6},m2=[375,645],bp=jn("#83b84a"),gT=[bp,jn("#b3835a"),jn("#9a6c48"),jn("#c99c6e")],l1=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(jn),f2=[112,96,80,66,54,44,35,27,20,14,8.5],lf=fi+.16,yp=7,rc=jg(gT),c1=n=>{if(n<=rc[0][0]||n>=rc[rc.length-1][0])return[0,0,bp,0];let e=1;for(;rc[e][0]<n;)e++;let t=rc[e-1],i=rc[e],s=(n-t[0])/(i[0]-t[0]);return[af(t[1],i[1],s),af(t[2],i[2],s),t[3].map((r,o)=>af(r,i[3][o],s)),af(t[5]||0,i[5]||0,s)]},yT=(n,e)=>{let t=.5+.3*jo(n*Ia/480*9+e*.055)+.26*jo(n*Ia/480*23-e*.09+1)+.14*jo(e*.21+n*Ia/480*5),i=cf(0,vp(3.999,t*4)),s=Br(i);return l1[s].map((r,o)=>af(r,l1[s+1][o],i-s))};function xT(n,e){let i=[],s=[],r=[],[o,c,l]=[1,2,4].map(g=>Array.from({length:40/g},()=>[]));for(let g of e?[-1,1]:[0]){let p=[...g<=0?f2.map(f=>({out:-f})):[],...g>0?Array.from({length:yp},(f,m)=>({f:1-m/yp})):[],...rc.map(f=>({p:f})),...g<0?Array.from({length:yp},(f,m)=>({f:(m+1)/yp})):[],...g>=0?f2.slice().reverse().map(f=>({out:f})):[]],x=p.length,v=i.length/3;for(let f=0;f<=40;f++){let m=n+f/40*Ft,_=e?Jn(m):0,E=li(m),M=li(m+.5);for(let A of p){let S,d=0,w=0,D=null,R=0;if(A.out)S=g*_+A.out;else if(A.p){let[B,,,,q]=A.p,H=B+(q?xu(m,q):0);S=g*_+H,[,d,w,D,,R=0]=A.p,g&&S*g<0&&(S=0,[d,w,D,R]=c1(-g*_))}else{let B=vp(lf+A.f*cf(0,_-lf),_);S=g*(_-B),_<=lf&&([d,w,D,R]=c1(-g*_))}let C=wr(m,S),k=E+S,L=(wr(m,S+.5)-C)*2,I=(wr(m+.5,k-M)-C)*2,F=w+L,Y=of(F,1,I);(!D||D===bp)&&(D=yT(m,S)),i.push(k,C+d,-(m-n)),s.push(-F/Y*127,127/Y,I/Y*127,127-32*R),r.push(D[0],D[1],D[2],255)}}let T=(f,m)=>{for(let _=40-m;_>=0;_-=m)for(let E=0;E<x-1;E++){let M=v+_*x+E,A=M+m*x;f[40/m-1-_/m].push(M,M+1,A,A,M+1,A+1)}};T(o,1),T(c,2),T(l,4)}let h=Wt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o.flat())}),y=g=>{let p=new Zi;for(let x of["position","nrm","col"])p.setAttribute(x,h.attributes[x]);return p.setIndex(new wi(new Uint16Array(g.flat()),1)),p.boundingSphere=h.boundingSphere,p};return[h,y(c),y(l)].map((g,p)=>{let x=[o,c,l][p],v=x.length,T=Ft/v,f=new Uint32Array(v+1);return x.forEach((m,_)=>{f[_+1]=f[_]+m.length}),g.marks={z0:Float32Array.from({length:v},(m,_)=>-(v-_)*T),z1:Float32Array.from({length:v},(m,_)=>-(v-_-1)*T),at:f},g})}var o1=({m:n,x:e,z:t,s:i=1,r:s=0,tint:r},o)=>{let c=_u(s)*i,l=jo(s)*i,h=new Float32Array(n.n*3),y=n.nrm.slice(),g=_u(s),p=jo(s);for(let x=0;x<n.n;x++){let v=n.pos[x*3],T=n.pos[x*3+2],f=v*c+T*l+e,m=T*c-v*l+t,_=o-m;h[x*3]=f,h[x*3+1]=n.pos[x*3+1]*i+wr(_,f-li(_)),h[x*3+2]=m;let E=n.nrm[x*4],M=n.nrm[x*4+2];y[x*4]=E*g+M*p,y[x*4+2]=M*g-E*p}return{m:{...n,pos:h,nrm:y},tint:r}},g2=Object.keys(Zl),vT=a1(g2.length/4);function _T(n,e){let t=[],i=[],s=[];for(let{name:o,x:c,z:l,s:h}of n){let y=Zl[o]*h,g=g2.indexOf(o),[p,x,v,T]=Wh[o],f=cf(1,a1(y*(v-p)/3.6)),m=cf(1,a1(y*(T-x)/3.6)),_=t.length/3;for(let E=0;E<=m;E++)for(let M=0;M<=f;M++){let A=p+M/f*(v-p),S=x+E/m*(T-x),d=c+A*y,w=l+S*y,D=e-w;if(t.push(d,.04+wr(D,d-li(D)),w),i.push((g%4+(A+1)/2)/4,1-(Br(g/4)+(S+1)/2)/vT),M<f&&E<m){let R=_+E*(f+1)+M,C=R+f+1;s.push(R,C,R+1,R+1,C,C+1)}}}let r=new Zi;return r.setAttribute("position",new wi(new Float32Array(t),3)),r.setAttribute("uv",new wi(new Float32Array(i),2)),r.setIndex(new wi(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var xp=(n,e,t)=>t-(n.lane||0)*Jn(e),_p=(n,e)=>Cs(n-Mo)<5&&Cs(e)<10.5||yl.some(t=>{let i=xp(t,n,e);return Cs(n-t.at)<14&&i>2&&i<15.5})||Cs(n-Is)<13&&Cs(e)<13||Cs(n-oc)<7&&Cs(e)<9||ac.some(t=>Cs(n-t.at)<21&&Cs(xp(t,n,e))<15)||Cs(n-rs.at)<15&&Cs(xp(rs,n,e))<18||gl.some(t=>{let i=xp(t,n,e);return Cs(n-t.at)<20&&i>-14&&i<7.5})||Cs(n-(dn*2+Fr))<15&&Cs(e)<11,rf={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function y2(n,e,t){So(3);let i=new It;n.add(i);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},c={ground:wt({ground:!0,lump:.5,...r}),floor:wt({ground:!0,tracks:!0,lump:.5,...r}),stuff:wt({...o,high:!0}),stiff:wt({...o,stiff:!0}),back:wt({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:xi(t,.6,!0),melt:[0,1,2,3].map(H=>wt({...o,high:H<3,stiff:H>2,melt:[0,1,1]}))};c.dots=c.stiff,c.floor.uniforms.uTint=c.ground.uniforms.uTint;let l=wt({ground:!0,lump:.4,...r}),h=[],y=[],g=jn("#3f97cc"),p=jn("#7cc3e6"),x={},v=[],T=(H,P)=>e[H+P]||e[H+"Far"]||e[H];for(let H of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let P of["","Far","Dot",...rf[H]?["Low"]:[]]){let J=rf[H],V=T(H,P);x[H+P]=J?J.slice(1).map(X=>zr(V,J[0],X)):[V]}let f=["turbine","homestead","rock1","bale","fence"],m=[...Array.from({length:dn/Ft},(H,P)=>({k:P,base:P*Ft,split:!1})),...Array.from({length:14},(H,P)=>({k:P%8,base:180+P*Ft,split:!0}))];for(let{k:H,base:P,split:J}of m){dt.on=J;let V=P+(J?7e3:0),X=as(5100+V*13),$=as(2300+V*7),re=[],ue=[],u=[],te=[],He=[],Je=[],Ze=J?[-1,1]:[0],_t=(Ve,Me)=>{let Oe=J?Jn(Ve):0;return vp(Cs(Me+Oe),Cs(Me-Oe))},St=(Ve,Me)=>_p(Ve,Me)||!J&&_p(Ve+dn*2,Me),Mt=(Ve,Me,Oe,U,a,fe=0,z=0,Q={})=>{let le=li(Me)+Oe,ce=-(Me-P);return re.push({n:Ve,v:z,x:le,z:ce,s:U,r:a,tint:.95+X()*.08,room:fe,away:_t(Me,Oe)>21,...Q}),Zl[Ve]&&ue.push({name:Ve,x:le,z:ce,s:U}),re[re.length-1]},Rt=(Ve,Me,Oe)=>{for(let U=0;U<12;U++){let a=P+X()*Ft,fe=Ze[Br(X()*Ze.length)],z=J?Jn(a):0,Q=Ve+(Me-Ve)*Math.pow(X(),1.25),le=fe?X()<.42?-fe:fe:X()<.5?-1:1,ce=fe*z+le*Q;if(_t(a,ce)<Ve-.1||St(a,ce))continue;let K=li(a)+ce,oe=-(a-P);if(!re.some(Ce=>of(Ce.x-K,Ce.z-oe)<Oe+Ce.room))return{run:a,u:ce,e:_t(a,ce)}}return null};for(let Ve of Ze)for(let Me of[-1,1])for(let Oe=0;Oe<10;Oe++){let U=P+(Oe+.5)*6,a=z=>li(z)+Ve*(J?Jn(z):0)+Me*12.3,fe=a(U)-li(U);_t(U,fe)<12||St(U,fe)||re.push({n:"fence",v:0,x:a(U),z:-(U-P),s:1,r:Math.atan2(1,(a(U+3)-a(U-3))/6),tint:.94+X()*.1,room:1.4,away:!1,drape:!0})}let Ye=J?[...P>=300&&P<840?[[-1,27+6*X(),1.15]]:[],[H%2?1:-1,56+6*X(),1.5]]:[[H%2?1:-1,55+7*X(),1.5],...H%3===1?[[H%2?-1:1,60,1.35]]:[]];for(let[Ve,Me,Oe]of Ye){let U=P+12+X()*36,a=Ve*((J?Jn(U):0)+Me);if(St(U,a))continue;let fe=-Ve*.25+(X()-.5)*.5,z=Mt("turbine",U,a,Oe,fe,5*Oe);z.away=Me>40,v.push({c:h.length,x:z.x,y:wr(U,a)+15*Oe,z:z.z,s:Oe,yaw:fe,turn:X()*Ia,pace:.8+X()*.4})}if(P===600&&J){Mt("homestead",622,2,1.5,.4,13);for(let[Ve,Me]of[[606,-6],[602,4],[640,9],[643,-2]])Mt("pine",Ve,Me,1+.2*X(),X()*6,2.4)}!J&&H===5&&Mt("homestead",P+30,-33,1.4,.5,13);for(let Ve=0;Ve<5;Ve++){let Me=Rt(16,52,3.4);Me&&Mt("gum"+(1+Br(X()*3)),Me.run,Me.u,.95+X()*.45,(X()-.5)*1.2,2.4)}if($()<.7){let Ve=Rt(24,46,5);if(Ve)for(let Me=-2;Me<=2;Me++){let Oe=Ve.run+Me*4.4,U=Ve.u+Me*1.1;Oe>P&&Oe<P+Ft&&_t(Oe,U)>17&&!St(Oe,U)&&Mt("pine",Oe,U,.85+X()*.3,X()*6,1.8)}}for(let Ve=0;Ve<4;Ve++){let Me=Rt(15.5,40,3.2);if(!Me)continue;let Oe=3+Br(X()*4);for(let U=0;U<Oe;U++){let a=U*2.4+Ve,fe=1.5+.9*U**.7,z=Me.run+fe*_u(a),Q=Me.u+fe*jo(a);z<P+.5||z>P+Ft-.5||_t(z,Q)<14||St(z,Q)||Mt(["graze","sheep","graze","doze"][Br(X()*4)],z,Q,.95+X()*.25,X()*Ia,.6)}}if(J?H%2===0||H===5:H%3!==2){let Ve=Rt(18,34,5);if(Ve)for(let Me=0,Oe=2+Br($()*3);Me<Oe;Me++){let U=Me*2.1+$(),a=Me?3.4+$():0,fe=Ve.run+a*_u(U),z=Ve.u+a*jo(U);fe<P+2||fe>P+Ft-2||_t(fe,z)<15.5||St(fe,z)||Mt(Me%2?"cowGraze":"cow",fe,z,1+$()*.15,$()*Ia,1.8,0,{away:!0})}}if($()<.6){let Ve=Rt(15.5,30,3);if(Ve)for(let Me=0;Me<3;Me++)Mt("bale",Ve.run+Me*2.3,Ve.u+.5*jo(Me*2),1,.3+Me*.2,1.1)}let we=(Ve,Me,Oe,U,a,fe,z,Q)=>{for(let le=0;le<a;le++){let ce=Oe+(X()+X()-1)*z,K=U+(X()+X()-1)*fe,oe=_t(ce,K);ce<P+.3||ce>P+Ft-.3||oe<9.7||Cs(oe-12.3)<.75||St(ce,K)||Mt(Ve,ce,K,.62+X()*.5,X()*Ia,Q,Me,{away:oe>21?2:oe>14?1:0})}};for(let Ve of Ze)for(let Me of[-1,1])for(let Oe=0;Oe<(J?3:4);Oe++){let U=P+(Oe+.2+.6*X())*Ft/(J?3:4),a=X()<.62?"posy":"spike";we(a,Br(X()*x[a].length),U,Ve*(J?Jn(U):0)+Me*10.6,5,1,5.5,0)}for(let Ve=0;Ve<(J?9:7);Ve++){let Me=Rt(16,46,1.4),Oe=X()<.7?"posy":"spike";Me&&we(Oe,Br(X()*x[Oe].length),Me.run,Me.u,8,3.6,3.6,0)}for(let Ve=0;Ve<2;Ve++){let Me=Rt(14.5,34,2);Me&&Mt("rock1",Me.run,Me.u,1+X(),X()*6,1)}for(let Ve of Ze)for(let Me=0;Me<12;Me++){let Oe=P+X()*Ft,U=Ve*(J?Jn(Oe):0)+(X()<.5?-1:1)*(fi+.5+X()*X()*4),a=.13+X()*.2;_t(Oe,U)<fi+.4||re.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][Br(X()*3)],x:li(Oe)+U,y:a*.25,z:-(Oe-P),s:a,r:X()*6,room:0})}if(J?H%3===1:H%4===1){let Ve=Rt(10.2,11,1.2)||Rt(14,17,1.2);if(Ve){let Me=li(Ve.run)+Ve.u,Oe=J?Math.sign(Ve.u)||1:0,U=Ve.u-Oe*(J?Jn(Ve.run):0);Je.push({m:e.snowman,x:Me,y:wr(Ve.run,Ve.u),z:-(Ve.run-P),s:1.05,r:-Math.sign(U)*.5}),re.push({x:Me,z:-(Ve.run-P),room:2})}}for(let Ve=0;Ve<16;Ve++){let Me=P+$()*Ft,Oe=1.8+$()*$()*5,U=Ze[Br($()*Ze.length)],a=U*(J?Jn(Me):0)+($()<.5?-1:1)*(11+Oe+$()*38);if(_t(Me,a)<10+Oe||Me-P<Oe||P+Ft-Me<Oe)continue;let fe=l1[Br($()*5)],z={x:li(Me)+a,z:-(Me-P),s:Oe,r:$()*6};[te,He].forEach((Q,le)=>Q.push(o1({...z,m:Zo(V+Ve+40,fe,.14/Oe,fe,!!le)},P)))}for(let Ve of Ze)for(let Me=0;Me<4;Me++){let Oe=P+(Me+.2+$()*.6)*Ft/4,U=.7+$()*.8,a=($()-.5)*6.8,fe=Ve*(J?Jn(Oe):0)+a;St(Oe,fe)||J&&Jn(Oe)<9||u.push(o1({m:Zo(V+Me+900+Ve*9,g,.06/U,p),x:li(Oe)+fe,z:-(Oe-P),s:U,r:$()*6},P))}{let Ve=as(900+V*3);for(let Me=0,Oe=0;Me<90&&Oe<2;Me++){let U=P+5+Ve()*(Ft-10),a=Ze[Br(Ve()*Ze.length)],fe=a*(J?Jn(U):0)+(a?Ve()<.25?-a:a:Ve()<.5?-1:1)*(15.6+Ve()*3.4),z=li(U)+fe,Q=-(U-P),le=Math.sign(fe-a*(J?Jn(U):0));if(!(_t(U,fe)<15.4||St(U,fe)||re.some(ce=>ce.n!=="crumb"&&ce.n!=="fence"&&(of(ce.x-z,ce.z-Q)<2.9+ce.room||of(ce.x-z-le*3.3,ce.z-Q+.4)<1.6+ce.room)))){Oe++;for(let ce of J?[U]:[U,U+dn*2])(J||ce>25&&ce<205||ce>1045&&ce<1100)&&h1.push({at:ce,u:fe,split:J})}}}let Re=new It,rt=xT(P,J).map(Ve=>{let Me=new xt(Ve,c.floor);return Me.renderOrder=-7,Me}),Ne=te.length?[te,He].map(Ve=>hp(Li(Ve))):null,Te=({x:Ve,z:Me,y:Oe=0})=>Oe+wr(P-Me,Ve-li(P-Me))-.03,ke=({n:Ve,c:Me,v:Oe,away:U,room:a,drape:fe,...z},Q)=>{let le=Me?{...T(Ve,Q&&"Far"),col:T(Ve,Q&&"Far").col.map((ce,K)=>(K&3)===3?ce:Me[K&3])}:x[Ve+(Q||(U?rf[Ve]&&U<2?"Low":"Far":""))][Oe];return fe?{...o1({...z,m:le},P),key:z.z,foot:1e6}:{...z,m:le,y:Te(z),foot:f.includes(Ve)?1e6:Te(z)-(z.y||0)+.03}},tt=["","Far","Dot"].map((Ve,Me)=>{let Oe=new It;if(Oe.add(rt[Me]),Oe.children[0].renderOrder=-7,Ne){let U=new xt(Ne[Me?1:0],c.floor);U.renderOrder=-6.8,Oe.add(U)}return Re.add(Oe),Oe}),ee=Ve=>Ve.x<li(P-Ve.z),Ut=(J?[0,1,2,3]:[0,1]).map(Ve=>{let Me=re.filter(Oe=>Oe.n&&-Oe.z>=Ft/2==!!(Ve&1)&&(!J||ee(Oe)===Ve<2));return["","Far","Dot"].map(Oe=>{let U=new xt(up(Me.filter((a,fe)=>Oe!=="Dot"||a.n!=="crumb"&&!(rf[a.n]&&fe%2)).map(a=>ke(Oe==="Dot"&&rf[a.n]?{...a,s:a.s*1.3}:a,Oe))),c.stuff);return Re.add(U),U})}),Yt=new xt(_T(ue,P),c.shade);Yt.renderOrder=-4,Re.add(Yt);let en=new xt(Wt(Li(u)),l);en.renderOrder=-5,en.visible=!1,Re.add(en);let $e=Je.length?new xt(Wt(Li(Je)),c.stiff):null;$e&&($e.visible=!1,Re.add($e)),i.add(Re),h.push({g:Re,detail:tt,halves:Ut,pool:en,snow:$e,run:J?P:void 0,base:P})}So(0),dt.on=!1;let _=[["rotor",6],["rotorFar",14],["rotorDot",26]].map(([H,P])=>{let J=new xs(Wt(e[H]),wt({lump:.5,freq:.24,baked:!0,stiff:!0}),P);return J.frustumCulled=!1,i.add(J),J}),E=new $n,M=new $n,A=new $n,S=new de,d=as(27),w=new It;for(let H=0;H<11;H++){let P=H/11*Ia+d()*.2-.2,J=1.55+d()*.5,V=new xt(Wt(e[H%2?"down1":"down2"]),c.back);V.position.set(jo(P)*268,-6,-_u(P)*268),V.rotation.y=-P,V.scale.setScalar(J),V.renderOrder=-9,w.add(V)}let D=[];for(let H=0;H<12;H++){let P=H/12*Ia+d()*.3,J=(H%3?40:62)+d()*22;D.push({m:e[H%2?"cloud1":"cloud2"],x:jo(P)*285,y:J,z:-_u(P)*285,s:1.4+d()*1.1,r:-P})}let R=new xt(Wt(Li(D)),wt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));R.frustumCulled=!1,R.renderOrder=-8.9;let C=ec(bp,c.ground);i.add(w,R,C);let I=tf({root:i,under:{at(H,P){let J=0,V=0,X=H;if(dt.on){X=H+dt.shift,V=Jn(X);let re=dt.m*V+P;J=re<0?-1:1,P=re-J*V,V<lf&&P*J<-V&&(P=-J*V)}let $=Cs(P);return $>lf+.5?0:c1($>3.4?P-xu(X,P<0?1:2):P)[0]}},mats:c,chunks:h,pools:y,back:w,clouds:R,plain:C,at:(H,P,J,V)=>{if(!dt.on)return H.run===void 0?V:999;let X=P+dt.shift,$=re=>J?X-re-Ft:re-X;if(H.run!==void 0)return $(H.run);for(let re of[-1,0,2,3]){let ue=H.base+re*dn;if(ue>=180&&ue<1020)continue;let u=$(ue);if(u>-150&&u<345)return u}return 999},snug:!0,aside:(H,P)=>H.run!==void 0&&P<2!=dt.m<0&&Jn(H.run+(P&1?45:15))>9,bands:[21,23,54,57],height:H=>H.y-er(H.x,H.z),seen:n2,lod:[318,-70,-330]}),F=0,Y=.7,B=!1,q=!1;return{...I,ground:c.ground,windy(H){Y=.7+2.1*H},snowy(H){B=H;for(let P of h)P.snow&&(P.snow.visible=q||H)},update(H,P,J,V,X){I.update(H,P,J,V,X);let $=[0,0,0],re=vp(.1,cf(0,J-F));F=J;for(let ue of h)if(ue.g.visible){let u=Cs(ue.g.position.z-Ft/2+H);for(let te of ue.detail)te.children[0].renderOrder=-7-u*4e-4,te.children[1]&&te.children[1].renderOrder<-6&&(te.children[1].renderOrder=-6.8-u*4e-4)}for(let ue of v){ue.turn-=re*Y*ue.pace;let u=h[ue.c];if(!u.g.visible)continue;let te=ue.z+u.g.position.z,He=of(ue.x-P.x,te-P.z),Je=He>130?2:He>50?1:0,Ze=_[Je];$[Je]>=[6,14,26][Je]||(E.makeTranslation(ue.x,ue.y,te).multiply(M.makeRotationY(ue.yaw)).multiply(A.makeRotationZ(ue.turn)).scale(S.setScalar(ue.s)),E.multiply(A.makeTranslation(0,0,2.6)),Ze.setMatrixAt($[Je]++,E))}_.forEach((ue,u)=>{ue.count=q?1:$[u],ue.instanceMatrix.needsUpdate=!0})},showAll(H){q=H,I.showAll(H);for(let P of _)P.count=1,P.visible=!0;for(let P of h)P.snow&&(P.snow.visible=H||B)}}}var{sin:Vi,cos:cc,abs:wp,min:ta,max:Da,hypot:La,atan:bT,floor:wT,PI:na,sign:f1}=Math,ST=(n,e,t)=>Da(e,ta(t,n)),io=(n,e,t)=>n+(e-n)*t,Na=n=>(n=ST(n,0,1),n*n*(3-2*n)),Fi=.22,d1=.62,_2=8,MT=["#ff9d5c","#8cc04c","#4d8a5c","#83b84a"].map(jn),ET=["#b9683f","#93643c","#7a5a4c","#96693f"].map(jn),TT=jn("#f7d28c"),AT=jn("#d9a45e"),Qo=[[-.9,-.12],[-.35,.1],[.1,.3],[.5,.45],[.95,.5],[1.5,.4],[2.2,.16],[2.9,-.05]],RT=n=>{if(n<=Qo[0][0])return Qo[0][1];for(let e=1;e<Qo.length;e++)if(n<=Qo[e][0]){let[t,i]=Qo[e-1],[s,r]=Qo[e];return io(i,r,Na((n-t)/(s-t))*.35+(n-t)/(s-t)*.65)}return Qo[Qo.length-1][1]},x2=n=>wp(((n-nr)%dn+dn*1.5)%dn-dn/2),CT=(n,e)=>.24*Vi(2*na/dn*17*n+e)+.13*Vi(2*na/dn*41*n+e*2.3),ea=(n,e,t,i)=>{let s=_2+1.4*CT(e,i<0?3:4);if(i>0){let r=n===3?yl.filter(o=>!o.lane||o.lane===t).map(o=>wp(e-o.at)):[wp(((e-Ko)%dn+dn*1.5)%dn-dn/2)];for(let o of r)s=ta(s,io(5.7,9,Na((o-3.4)/9)))}return s},lc=(n,e)=>{let t=La(n,e*1.04)+.22*Vi(Math.atan2(n,e)*3+1)+.12*Vi(Math.atan2(n,e)*5);return d1*(1-Na((t-3.6)/2.5))-.1*Na((t-5)/1.4)};function IT(n,e,t,i){let s=e.base??t*Ft,r=e.run!==void 0,o=n===3,c=r?[-1,1]:[0],l=o?li:_n,h=o?wr:()=>0,y=MT[n],g=ET[n],p=dt.on;o&&(dt.on=r);let x=(C,k,L)=>C&&C*L<0?0:L,v=(C,k,L,I)=>{let F=[],Y=[],B=[],q=[],H=k(s,c[0],0).length,P=0;for(let J of c)for(let V=0;V<=C;V++){let X=s+V/C*Ft,$=J?Jn(X):0,re=k(X,J,$),ue=l(X);re.forEach((u,te)=>{let He=x(J,$,J*$+u),Je=He-J*$,Ze=L(Je,X,J),_t=.12,St=(L(Je+_t,X,J)-L(Je-_t,X,J))/(2*_t),Mt=La(1,St);if(F.push(ue+He,Ze+h(X,He),-(X-s)),Y.push(-St/Mt*127,127/Mt,0,127),B.push(...I(Je,X,J),255),V&&te){let Rt=P,Ye=P-H;q.push(Ye-1,Ye,Rt-1,Ye,Rt,Rt-1)}P++})}return{n:P,pos:new Float32Array(F),nrm:new Int8Array(Y),col:new Uint8Array(B),idx:new Uint16Array(q)}},T=(C,k,L)=>wp(L)-ea(n,C,k,L<0?-1:1),f=C=>n?1:Na((x2(C)-9)/4.5),m=(C,k)=>1+.16*Vi(C*.71+f1(k))+.1*Vi(C*1.63+k),_=(C,k,L)=>{let I=T(k,L,C),F=RT(I),Y=f(k);return(F>0?F*m(k,f1(C)*2):F)*Y-.45*(1-Y)},E=(C,k,L)=>{let I=T(k,L,C),F=Na((I+.1)/.75);return y.map((Y,B)=>io(g[B],Y,F))},M=C=>v(C,(k,L)=>[...Qo.map(([I])=>-ea(n,k,L,-1)-I).reverse(),...Qo.map(([I])=>ea(n,k,L,1)+I)],_,E),A=C=>v(C,(k,L)=>{let I=ea(n,k,L,-1)+.45,F=ea(n,k,L,1)+.45;return[-I,-I*.5,0,F*.5,F]},()=>Fi,()=>[80,160,220]),S=C=>{let k=[],L=C?20:100;for(let I of c)for(let F of[-1,1]){let Y=I&&F!==I,B=H=>{let P=s+H*Ft,J=I?Jn(P):0;return[l(P)+I*J+F*(ea(n,P,I,F)-.05+.05*Vi(P*1.3+F)),-(P-s)]},q=H=>{let P=s+H*Ft;return(Y?Na((Jn(P)-ea(n,P,I,F)-.2)/1.5):1)*Da(f(P),.62+.34*Vi(P*.95+F))};k.push({m:Jo(B,(H,P)=>{let J=s+H*Ft;return .004+.25*q(H)*(1+.15*Vi(J*1.5+F)+.1*Vi(J*2.6+F*2+P)+.08*Vi(J*.7))},L,C?4:8,"#a9d8f0","#4a92c4"),y:Fi-.05})}return d(Li(k))},d=C=>{if(o)for(let k=0;k<C.n;k++){let L=s-C.pos[k*3+2];C.pos[k*3+1]+=h(L,C.pos[k*3]-li(L))}return C},w=C=>{let k=[],L=as(300+s*7+t);for(let I of c)for(let F=0,Y=s+3+L()*4;Y<s+Ft-2;F++,Y+=5.2+L()*3.8){let B=I?Jn(Y):0,q=((F*.618+L()*.25)%1-.5)*2*6.2,H=I*B+q,P=1.05+L()*1,J=.21+L()*.09,V=L()*9,X=(L()-.5)*.4+bT(o?0:Us(Y)),$=L();if(!(I&&I*H<.6||T(Y,I,q+P*f1(q))>-.7||!n&&x2(Y)<14)&&!(C&&$<.45))for(let re of[0,1]){let ue=P*(re?.76:1),u=re?-.28-J*.5:0;k.push({m:Jo(te=>[-cc(te*na)*ue+u*.6,.34*Vi((.5-.5*cc(te*na))*4.8-2.4+V)+u],(te,He)=>J*(re?1.05:1)*Math.sqrt(Da(0,Vi(te*na)))*(1+.13*Vi(te*9+V)+.08*Vi(te*17+He*2+V))+.004,C?6:11,C?4:6,re?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:l(Y)+H,y:Fi-.02,z:-(Y-s),r:X})}}return Wt(d(Li(k)))},D=new It,R=[[100,0],[20,1]].map(([C,k])=>{let L=new It,I=[new xt(Wt(Li([{m:M(C)},{m:S(k)}])),i.dry),new xt(Wt(A(C)),i.water),new xt(w(k),i.lap)];I[0].renderOrder=-6,I[1].renderOrder=-5;for(let F of I)F.geometry.boundingSphere&&(F.geometry.boundingSphere.radius+=12);return L.add(...I),D.add(L),L});return dt.on=p,D.visible=!1,e.g.add(D),{g:D,detail:R,base:s}}function v2(n,e,t,i,s){let r=Li(n),o=r.pos.slice(),c=r.nrm.slice(),l=new xt(Wt(r),e),{position:h,nrm:y}=l.geometry.attributes,g=.35,p=48,x=i/(p-1),v=[],T=new Float32Array(p*4),f=new Float32Array(p*2);return l.frustumCulled=!1,h.usage=y.usage=Ma,l.forget=()=>{v.length=0},l.lay=(m,_,E,M,A)=>{let S=Vi(E),d=cc(E),w=m+S*t,D=-_+d*t;if(v.length&&La(v[0][0]-w,v[0][1]-D)>4&&(v.length=0),!v.length||La(v[0][0]-w,v[0][1]-D)>g){let q=v.length>60?v.pop():[0,0];q[0]=w,q[1]=D,v.unshift(q)}let R=0,C=0,k=w,L=D,I=0;for(let q=0;q<p;q++){let H=q*x,P=v[R],J=P?La(P[0]-k,P[1]-L):0;for(;P&&C+J<H;)C+=J,k=P[0],L=P[1],P=v[++R],J=P?La(P[0]-k,P[1]-L):0;if(P){let V=J?(H-C)/J:0;T[q*4]=k+(P[0]-k)*V,T[q*4+1]=L+(P[1]-L)*V,I=H}else T[q*4]=q?2*T[q*4-4]-(q>1?T[q*4-8]:w-S*x):w,T[q*4+1]=q?2*T[q*4-3]-(q>1?T[q*4-7]:D-d*x):D}for(let q=0;q<p;q++){let H=Da(0,q-5)*4,P=ta(p-1,q+5)*4,J=Na(q*x/3.2),V=T[P]-T[H],X=T[P+1]-T[H+1],$=La(V,X)||1;V=io(S,V/$,J),X=io(d,X/$,J);let re=La(V,X)||1;T[q*4+2]=V/re,T[q*4+3]=X/re}for(let q=0;q<p;q+=7)s(-T[q*4+1],f,q*2);f[p*2-2]=f[(p-6)*2],f[p*2-1]=f[(p-6)*2+1];for(let q=0;q<p;q++){let H=q-q%7,P=ta(H+7,42),J=(q-H)/7;f[q*2]=io(f[H*2],f[P*2],J),f[q*2+1]=io(f[H*2+1],f[P*2+1],J)}let F=ta(A,Da(.05,I/i))/x,Y=h.array,B=y.array;for(let q=0;q<r.n;q++){let H=o[q*3]*M,P=o[q*3+2],J=c[q*4],V=c[q*4+2],X,$,re=S,ue=d,u=0;if(P<=t)X=S*P,$=d*P;else{let Je=ta(p-1.001,(P-t)*F),Ze=wT(Je),_t=Je-Ze,St=Ze*4;u=Ze*2,X=io(T[St],T[St+4],_t)-m,$=io(T[St+1],T[St+5],_t)+_,re=io(T[St+2],T[St+6],_t),ue=io(T[St+3],T[St+7],_t)}let te=X+ue*H,He=Da(0,f[u]-te-m,te+m-f[u+1]);Y[q*3]=te,Y[q*3+1]=o[q*3+1]-ta(.9,.8*He),Y[q*3+2]=$-re*H,B[q*4]=ue*J+re*V,B[q*4+2]=ue*V-re*J}h.needsUpdate=y.needsUpdate=!0},l}function b2(n,e,{X:t,Z:i}){let s=[],r=new It,o=new It,c=!1,l=0,h=null;n.add(r,o),r.visible=o.visible=!1;let y=e.map((x,v)=>{let T=v===3?{baked:!0,stiff:!0}:{},f=wt({water:!0,along:!0,lump:.55,...T});return Object.assign(f,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),{dry:x.ground,water:f,lap:wt({foam:!0,round:!0,lump:.6,freq:.3,...v===3?{baked:!0}:{}})}}),g=(x,v,T)=>{let f=dt.lane&&l===3?dt.lane:0,m=t(x);for(let _ of[-1,1]){let E=ea(l,x,f,_),M=f&&_!==f&&Jn(x)<E+.4;v[T+(_>0?1:0)]=M?m+_*99:m+_*(E-.1)}};function p(x){if(s[x])return!1;if(s[x]=e[x].chunks.map((v,T)=>IT(x,v,T,y[x])),x||(h=new xt(Wt(Qg(_2+.8)),e[0].cross.foam.material),h.frustumCulled=!1,h.position.y=Fi-.075,e[0].cross.foam.parent.add(h)),!r.children.length){let T=[0,1.4,2.6,3.5,4,4.4,4.8,5.2,5.7,6.4],f=[],m=[],_=[],E=[];T.forEach((R,C)=>{for(let k=0;k<=40;k++){let L=k/40*2*na,I=R*Vi(L),F=R*cc(L),Y=lc(I,F),B=.08,q=(lc(I+B,F)-lc(I-B,F))/(2*B),H=(lc(I,F+B)-lc(I,F-B))/(2*B),P=La(q,1,H),J=Na((Y-Fi+.05)/.22);if(f.push(I,Y,F),_.push(-q/P*127,127/P,-H/P*127,127),m.push(...TT.map((V,X)=>io(AT[X],V,J)),255),C&&k){let V=C*41+k,X=V-40-1;E.push(X-1,V-1,X,X,V-1,V)}}});let M=new xt(Wt({pos:new Float32Array(f),nrm:new Int8Array(_),col:new Uint8Array(m),idx:new Uint16Array(E)}),wt({ground:!0,lump:.5}));M.renderOrder=-4.5,M.frustumCulled=!1;let A=R=>{let C=R*2*na,k=4.4;for(;k<6.4&&lc(k*Vi(C),k*cc(C))>Fi-.02;k+=.03);return[(k+.03)*Vi(C),(k+.03)*cc(C)]},S=new xt(Wt(Li([{m:Jo(R=>A(R%1),(R,C)=>.15*(1+.16*Vi(R*25)+.12*Vi(R*57+C)),56,5,"#b4def2","#4a92c4"),y:Fi-.05}])),wt({round:!0,lump:.6,freq:.3}));S.frustumCulled=!1,r.add(M,S);let d=wt({round:!0,lump:.7,freq:.4}),w=(R,C,k,L,I,F)=>({m:Jo(Y=>[R*(C+L*Y**.85)+.1*Vi(Y*22+R),-k+Y*F],(Y,B)=>I*Math.sqrt(Da(0,Vi(ta(1,Y*11)*na/2)))*(1-Y)**.6*(1+.22*Vi(Y*46+R)+.15*Vi(Y*79+B*2))+.004,60,6,"#cbe8f7","#5fabd9"),y:0});o.tail=v2([w(-1,.98,1.9,2.9,.36,13),w(1,.98,1.9,2.9,.36,13),w(-1,.24,-2.5,1,.3,10.5),w(1,.24,-2.5,1,.3,10.5)],d,2.45,11,g),o.add(o.tail);let D=v2([-1,1].map(R=>({m:Jo(C=>[R*(1.2*Vi(ta(1,C*3.2)*na/2)+1*C),-1.36*cc(ta(1,C*3.2)*na/2)+7.4*Da(0,C-.22)],(C,k)=>.28*(1-C)**.6*(1+.2*Vi(C*34+R)+.14*Vi(C*60+k*2))+.004,40,6,"#cbe8f7","#5fabd9")})),d,.2,5.8,g);D.visible=!1,n.add(D),o.ring=D}return!0}return{TIDE:Fi,isle:r,wake:o,get ring(){return o.ring},show(x,v){let T=v&&p(x);if(c=v,l=x,s.forEach((f,m)=>f&&f.forEach(_=>{_.g.visible=v&&m===x})),e[0].cross){let{water:f}=e[0].cross;f.position.y=v?Fi-.075:0,h&&(h.visible=v)}return v||(r.visible=o.visible=!1,o.ring&&(o.ring.visible=!1)),T},step(x,v,T){c&&(s[l].forEach((f,m)=>{let _=e[l].chunks[m],E=_.detail[0].visible;if(f.detail[0].visible=E,f.detail[1].visible=!E,l===3&&_.g.visible)for(let M of f.detail){let A=_.detail[0].children[0].renderOrder;M.children[0].renderOrder=A+.004,M.children[1].renderOrder=A+.008}}),l||(e[0].cross.foam.visible=!1),r.visible=v&&T&&l!==2,r.visible&&r.position.set(t(x),0,i(x)))},floor:(x,v)=>Da(Fi,l===2?0:lc(x,v)),all(x){for(let v of s)if(v)for(let T of v)T.g.visible=x}}}var{PI:so}=Math,Eo=(n,e,t,i,s=1,r="wheelRoad",o)=>[[-n,e,i,s,r,1,o],[n,e,i,s,r,1,o],[-n,t,i,s,r,0,o],[n,t,i,s,r,0,o]],ia=[{id:"ute",name:"The ute",cut:0,engine:"ute",voice:"toot"},{id:"wagon",name:"A four-wheel drive",coat:["wagonBody"],like:"teal",mate:[-.34,2.36,.95],driver:[.44,.72,-.42],small:.8,dim:!0,wheels:Eo(.92,-1.62,1.42,.52,1,"wheel"),cut:.02,shade:5.4,tall:.55,engine:"ute",voice:"toot",perch:[0,null,-2.1],toys:{surf:[.46,2.73,.45],duck:[0,null,-1.95],teddy:[0,1.12,-2.94],horns:[0,1.52,-2.86],cat:[-.14,null,-.46,{turn:so/2,size:.85,level:!0,sink:.05}],sunnies:[0,1.74,-1.3,{tip:.12}],dog:[-.4,null,1.72],flag:[-.84,2.48,-.9],pinwheel:[.84,2.48,-.58],balloons:[-.84,2.48,2.08],rockets:[1.3,1.15,0],flowers:{y:1.3,side:[-.72,-.05,.62,1.3,1.98],back:[[.44,1.3],[.74,1.3],[-.74,1.3]],size:.85}}},{id:"taxi",name:"A taxi",coat:["taxiBody"],like:"yellow",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:Eo(.88,-1.62,1.52,.46),cut:.28,shade:5,tall:0,engine:"car",voice:"beep",perch:[0,null,-1.9],toys:{surf:[.6,2.16,.55,{tip:.2}],duck:[-.46,null,-1.78],teddy:[0,.98,-2.7],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.98,{tip:.15}],dog:[.3,null,2.28],flag:[-.78,1.93,-.18],pinwheel:[.88,1.06,2.56],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1,side:[-.74,-.08,.58],top:[[-.55,2.44],[-.1,2.62],[.62,2.62]],size:.8}}},{id:"limo",name:"A limousine",zoom:1.08,coat:["limoBody"],like:"white",mate:[-.36,1.3,1.45],driver:[.42,.42,-.92],small:.8,dim:!0,wheels:Eo(.88,-2.52,2.42,.46),cut:.3,shade:6.2,tall:.25,engine:"car",voice:"posh",perch:[0,null,-2.6],toys:{surf:[.44,.85,{}],duck:[0,null,-2.72],teddy:[0,.98,-3.58],horns:[0,1.12,-3.34],cat:[-.36,null,-.42],sunnies:[0,1.55,-1.88,{tip:.15}],dog:[.42,null,3.04],flag:[-.78,1.93,-1.08],pinwheel:[.78,1.93,-1.08],balloons:[-.88,1.06,3.22],rockets:[1.28,.74,-.05],flowers:{y:.98,side:[-1.5,-.75,0,.75,1.5],top:[[-.55,3.3],[-.1,3.32],[.35,3.3]],size:.8}}},{id:"bus",name:"A school bus",zoom:1.1,coat:["busBlue"],like:"blue",mate:[-.3,2.5,.55],driver:[.5,.98,-1.95],small:.8,dim:!0,wheels:Eo(.9,-1.85,1.85,.5),cut:.1,shade:6,tall:.75,engine:"bus",voice:"bus",perch:[0,null,-1.9],toys:{surf:[.46,.4,{}],duck:[.36,null,-2.18],teddy:[0,.78,-3.18],horns:[0,2.5,-2.9],cat:[-.46,null,-1.36],sunnies:[0,1.8,-3.12,{size:1.05}],dog:[.4,null,2.42],flag:[-.92,2.54,-.95],pinwheel:[.92,2.54,-.6],balloons:[-.92,2.54,1.9],rockets:[1.36,.92,0],flowers:{y:1.06,side:[-.9,-.3,.3,.9,2.76],back:[[.02,1.14],[.44,1.14]],size:.9}}},{id:"van",name:"A post van",coat:["vanRed"],like:"red",mate:[-.38,1.46,.92],driver:[.42,.62,-.42],small:.8,dim:!0,wheels:Eo(.84,-1.42,1.38,.44),cut:.24,shade:5,tall:.2,engine:"van",voice:"ding",perch:[0,null,-1.75],toys:{surf:[.52,1.62,2.32,{tip:so/2-.04,size:.82}],duck:[.34,null,-.44,{size:.8}],teddy:[0,.86,-2.3,{size:.85}],horns:[0,1.1,-2.1,{size:.8}],cat:[-.36,null,-.3,{size:.85}],sunnies:[0,1.74,-1.2,{size:.9}],dog:[-.4,null,1.76,{size:.8}],flag:[-.8,2.24,.24],pinwheel:[.8,2.24,.66],balloons:[-.84,2.2,1.7],rockets:[1.28,.86,-.1],flowers:{y:.92,side:[-.7,-.16,.38],back:[[-.4,1.1],[.36,1.1]],size:.8}}},{id:"fire",name:"A fire engine",zoom:1.12,coat:["engineRed"],like:"red",mate:[-.42,2.04,.62],driver:[.5,.98,-1.98],small:.8,dim:!0,wheels:Eo(.92,-1.9,1.75,.54,1.1),cut:-.92,shade:6,tall:.75,engine:"truck",voice:"siren",perch:[0,null,-1.5],toys:{surf:[0,-1.42,{turn:so/2,size:.9}],duck:[0,null,-2.4,{size:.8}],teddy:[0,.72,-3.12],horns:[0,2.44,-2.76],cat:[-.42,null,1.86],sunnies:[0,1.8,-3.06,{size:1}],dog:[-.42,null,2.4,{size:.9}],flag:[-.98,2.4,-.4],pinwheel:[.98,2.4,-.4],balloons:[-.98,2.4,2.6],rockets:[1.28,1.86,.9],flowers:{y:1.36,wave:0,side:[-1.16,.94,1.38,1.82],back:[[-.62,.86],[.02,.86]],size:.85}}},{id:"ambo",name:"An ambulance",zoom:1.06,coat:["amboWhite"],like:"white",mate:[-.38,1.64,1.05],driver:[.42,.74,-.72],small:.8,dim:!0,wheels:Eo(.9,-1.72,1.66,.48),cut:.16,shade:5.6,tall:.4,engine:"car",voice:"yelp",perch:[0,null,-2.1],toys:{surf:[.5,.9,{}],duck:[.36,null,-2.06,{size:.8}],teddy:[0,.8,-2.78],horns:[0,1.2,-2.48],cat:[-.36,null,.04,{size:.78}],sunnies:[0,1.88,-1.46,{size:.95}],dog:[-.42,null,2.02,{size:.85}],flag:[-.92,2.46,.26],pinwheel:[.92,2.46,-.3],balloons:[-.92,2.46,2.1],rockets:[1.36,.92,-.1],flowers:{y:1,side:[-.86,-.28,.3,.88],back:[[-.5,1.48],[0,1.48],[.5,1.48]],size:.8}}},{id:"police",name:"A police car",coat:["policeWhite"],like:"white",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:Eo(.88,-1.62,1.52,.46),cut:.28,shade:5.2,tall:0,engine:"car",voice:"whoop",perch:[0,null,-1.9],toys:{surf:[.2,1.92,2.1,{tip:so/2-.12,size:.85}],duck:[-.46,null,-1.78],teddy:[0,1.06,-2.88,{size:.9}],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.9,{tip:.15}],dog:[.42,null,.72,{size:.8}],flag:[-.78,1.93,.02],pinwheel:[.88,1.06,2.4],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1.1,side:[-.7,.86],back:[[-.62,.72],[.62,.72]],size:.8}}},{id:"racer",name:"A racing car",coat:["raceGreen"],like:"green",trim:"raceGold",rows:[-.62,1.98,1.95,.95],mate:[0,1.01,1.28],driver:[0,.4,-.16],small:.8,wheels:[[-1.02,-1.72,.46,1.6,"wheelRoad",1],[1.02,-1.72,.46,1.6,"wheelRoad",1],[-1.02,1.55,.54,2,"wheelRoad",0],[1.02,1.55,.54,2,"wheelRoad",0]],cut:.58,shade:5.2,tall:0,engine:"racer",voice:"vroom",fast:1.95,helmets:[{},{helmet1:"#f7c21c",helmet2:"#24408e"}],perch:[0,null,-1.5],toys:{surf:[.6,.1,{size:.8}],duck:[0,null,-1.7,{size:.55}],teddy:[0,.62,-2.62,{size:.7}],horns:[0,.78,-1.98,{size:.55}],cat:[-.62,null,.16,{size:.6}],sunnies:[0,.98,-.92,{size:.5}],dog:[0,null,2.3,{size:.7}],flag:[-.83,1.52,2.2],pinwheel:[.83,1.52,2.2],balloons:[-.83,1.52,2.56],rockets:[1.1,.62,.3,{size:.8}],flowers:{y:.62,wave:0,side:[-.3,.2,.7],top:[[-.22,.78],[.22,.78],[-.6,-2.58],[.6,-2.58]],size:.7}}},{id:"monster",name:"A monster truck",zoom:1.12,coat:["monsterPurple"],like:"purple",mate:[-.36,1.7,1.46],driver:[.42,1.3,-.04],small:.8,dim:!0,wheels:Eo(1.02,-1.55,1.5,.92,1.2,"wheel","monsterLime"),rims:[166,220,44],cut:.74,shade:6,tall:.75,engine:"monster",voice:"roar",perch:[0,null,-1.6],toys:{surf:[.5,2.86,2,{tip:so/2-.1,size:.88}],duck:[0,null,-1.74,{size:.85}],teddy:[0,1.56,-2.56],horns:[0,2.86,-.42],cat:[-.26,null,.2,{size:.8}],sunnies:[0,2.4,-.9,{size:.95}],dog:[.4,1.68,1.36,{size:.85}],flag:[-.92,2.02,1],pinwheel:[.92,2.02,1],balloons:[-.9,2.02,2.1],rockets:[1.2,2.18,.1],flowers:{y:1.86,side:[-.5,.05,.6,1.15],back:[[-.4,1.8],[0,1.8],[.4,1.8]],size:.9}}},{id:"dodgem",name:"A dodgem car",coat:["dodgemPink"],like:"pink",mate:[-.42,1.18,1.1],driver:[.38,.52,.22],small:.9,legs:"sit",wheels:[],cut:.72,shade:4.6,tall:0,engine:"dodgem",voice:"boing",loose:1,perch:[0,null,-1.1],toys:{surf:[.4,1.62,1.64,{tip:so/2-.1,size:.8}],duck:[.4,null,-1.1,{size:.7}],teddy:[0,.72,-1.92,{size:.85}],horns:[0,1.02,-1.52,{size:.75}],cat:[-.36,null,-1.02,{size:.7}],sunnies:[0,1.12,-1.28,{size:.7}],dog:[.44,null,1.12,{size:.75}],flag:[-.62,1.52,1.46],pinwheel:[.86,.88,.66,{size:.9}],balloons:[-.62,1.5,1.46],rockets:[1.4,.66,.5,{size:.85}],flowers:{y:.46,wave:0,side:[-1,-.4,.2,.8],back:[[-.5,.46],[0,.46],[.5,.46]],size:.8}}},{id:"quad",name:"A quad bike",coat:["quadBlue"],like:"blue",mate:[0,1.26,1.16],driver:[0,.98,.1],small:.92,legs:"ride",wheels:[[-.8,-1.02,.46,1.45,"wheel",1],[.8,-1.02,.46,1.45,"wheel",1],[-.8,1.02,.48,1.6,"wheel",0],[.8,1.02,.48,1.6,"wheel",0]],cut:.62,shade:4.4,tall:0,engine:"quad",voice:"rev",bank:1.2,perch:[0,null,-1.1],toys:{surf:[0,.1,{side:1,y:1.24,size:.8,flat:!0,out:.1}],duck:[0,1.3,-1.12,{size:.6}],teddy:[0,1.02,-1.66,{size:.7}],horns:[0,1.52,-.6,{size:.5}],cat:[-.3,1.3,-1.1,{size:.55}],sunnies:[0,1.1,-1.46,{size:.55}],dog:[.32,1.28,-1.1,{size:.5}],flag:[.56,1.6,1.6],pinwheel:[-.56,1.5,-.34,{size:.7}],balloons:[-.56,1.6,1.6],rockets:[.82,1.3,1.12,{size:.62}],flowers:{y:.98,wave:0,side:[-1.2,-.8,.8,1.2],back:[[-.2,1],[.2,1]],size:.75}}},{id:"bike",name:"A motorbike",coat:["postRed"],like:"red",mate:[0,1.12,.98],driver:[0,1,-.02],small:.92,legs:"ride",wheels:[[0,-1.42,.52,1,"wheelBike",1],[0,1.18,.52,1,"wheelBike",0]],cut:.52,shade:4.2,tall:0,engine:"bike",voice:"meep",bank:4.5,perch:[0,null,-1.5],toys:{surf:[0,.52,{side:1,y:1.2,size:.8,flat:!0,out:.12}],duck:[0,1.32,-.8,{size:.5}],teddy:[0,1.36,1.47,{turn:so,size:.7}],horns:[0,1.44,-1.16,{size:.5}],cat:[-.366,null,1,{size:.45,level:!0,sink:.08}],sunnies:[0,1.28,-1.32,{size:.42}],dog:[0,1.16,-1.62,{size:.6}],flag:[.42,1.55,1.42],pinwheel:[-.56,1.4,-.68,{size:.7}],balloons:[-.42,1.55,1.42],rockets:[.36,.66,1.18,{size:.65}],flowers:{y:1.34,wave:0,side:[.75,1.23],back:[[-.27,1.34],[.27,1.34]],size:.75}}},{id:"tractor",name:"A tractor",coat:["farmRed"],like:"red",mate:[-.36,.98,2.26],driver:[0,1.18,.52],small:.9,legs:"sit",wheels:[[-.72,-1.72,.52,.9,"wheel",1,"cream"],[.72,-1.72,.52,.9,"wheel",1,"cream"],[-.98,.62,.98,1.35,"wheel",0,"cream"],[.98,.62,.98,1.35,"wheel",0,"cream"]],cut:-.3,shade:5.2,tall:.2,engine:"tractor",voice:"putt",perch:[0,null,-1.5],toys:{surf:[.6,2.2,1.4,{tip:so/2-.36,size:.85}],duck:[0,null,-1.5,{size:.75}],teddy:[0,1.06,-2.44,{size:.8}],horns:[0,1.74,-2.12,{size:.8}],cat:[-.08,null,-.86,{size:.85}],sunnies:[0,1.44,-2.42,{size:.72}],dog:[.42,null,2.42],flag:[-.54,2.74,1.12],pinwheel:[-.96,1.22,1.96],balloons:[-.9,1.22,2.82],rockets:[.7,1.34,-.95,{size:.9}],flowers:{y:1.2,wave:0,side:[1.9,2.3,2.7],back:[[-.6,.92],[0,.92],[.6,.92]],size:.8}}},{id:"dumper",name:"A dump truck",coat:["dumpYellow"],like:"yellow",mate:[-.38,2.1,1.1],driver:[.62,1.52,-1.35],small:.82,dim:!0,wheels:Eo(.94,-1.45,1.35,.8,1.35,"wheel","dumpYellow"),cut:-.55,shade:5.6,tall:.6,rims:[242,167,19],engine:"truck",voice:"airhorn",perch:[-.44,null,-1.6],toys:{surf:[.62,.8,{}],duck:[.6,3.02,-1.1,{size:.8}],teddy:[0,1.1,-2.56],horns:[0,1.52,-2.36],cat:[-.46,null,-1.55],sunnies:[.6,2.42,-2.04,{size:.55}],dog:[-.36,null,2.02],flag:[1.16,2.68,-.7],pinwheel:[-1.16,2.68,-.7],balloons:[-1.16,2.66,2.4],rockets:[1.44,1.88,.7],flowers:{y:2.4,side:[-.22,.42,1.08,1.72],size:.95}}},{id:"digger",name:"An excavator",nose:1.9,coat:["digOrange"],like:"teal",mate:[-.4,1.86,.88],driver:[-.5,1.02,-.42],small:.8,dim:!0,wheels:[],cut:.3,shade:5.6,tall:.45,engine:"truck",voice:"backing",perch:[-.5,null,-.6],toys:{surf:[0,1.46,{turn:so/2}],duck:[.44,null,-.12,{size:.65}],teddy:[-.5,1.24,-1.28,{size:.75}],horns:[-.5,2.5,-1,{size:.6}],cat:[-.52,null,-.46,{turn:-so/2,size:.72,level:!0}],sunnies:[-.5,1.92,-1.2,{size:.46}],dog:[.36,null,.66,{size:.85}],flag:[.92,2.04,.42],pinwheel:[.92,2.04,1.04],balloons:[-.9,2.4,-.8],rockets:[1.28,1.04,.9],flowers:{y:1.38,side:[.55,1,1.45],back:[[-.66,1.52],[-.16,1.62],[.8,1.56]],size:.95}}},{id:"crane",name:"A crane",nose:.35,coat:["craneBlue"],like:"blue",mate:[.4,1.22,.72],driver:[.48,1.06,-1.08],small:.8,dim:!0,wheels:Eo(.92,-1.42,1.36,.62,1.25,"wheel","craneGold"),rims:[255,190,30],cut:.02,shade:6,tall:.6,engine:"truck",voice:"winch",perch:[-.46,null,-.9],toys:{surf:[0,.4,{side:1,y:1.36,size:.8,flat:!0,out:.08}],duck:[.26,null,1.88,{size:.7}],teddy:[.36,.94,-2.62,{size:.85}],horns:[.48,2.5,-1.62,{size:.6}],cat:[.48,null,-1.06,{size:.72}],sunnies:[.48,1.94,-1.98,{size:.48}],dog:[-.5,null,.3,{size:.7}],flag:[.92,1.62,1.34],pinwheel:[.92,1.62,-.16,{size:.9}],balloons:[-.62,1.98,2.1],rockets:[1.36,1.14,.1],flowers:{y:1.06,wave:0,side:[-.66,-.22,.22,.66],back:[[-.1,1.16],[.36,1.12]],size:.85}}},{id:"hover",name:"A hovercraft",coat:["hoverRed"],like:"red",mate:[-.4,.82,.55],driver:[.42,.88,-.34],small:.9,legs:"sit",wheels:[],shade:5,tall:0,engine:"fan",voice:"whoosh",float:.1,slip:.35,bank:-.6,perch:[-.3,null,-1.5],toys:{surf:[-1.1,-.4,{}],duck:[-.32,null,-1.5,{size:.7}],teddy:[.86,.98,-2.3],horns:[0,1.06,-1.8],cat:[.48,null,.8],sunnies:[0,1.04,-2.46,{size:.8}],dog:[-.42,null,-.4],flag:[.98,.98,1.5],pinwheel:[.98,.98,-1.5],balloons:[-.98,.98,1.5],rockets:[1.44,.72,.5],flowers:{y:.86,wave:0,side:[-1.8,-.85,.2,1.3],back:[[-.5,.86],[0,.86],[.5,.86]],size:.9}}},{id:"ship",name:"A space ship",coat:["hull","hullPale"],like:"teal",mate:[0,1.48,1.1],driver:[0,.92,-.55],small:.9,wheels:[],shade:5.2,tall:.3,engine:"ship",voice:"zap",float:.42,bank:2.2,perch:[0,null,-1.5],toys:{surf:[0,2.06,{turn:so/2}],duck:[-.92,null,.95,{size:.7}],teddy:[0,.95,-2.4,{size:.75}],horns:[0,1.3,-1.72,{size:.6}],cat:[.09,null,-1.56,{size:.72,level:!0,lean:.3}],sunnies:[0,1.1,-2.14,{size:.42}],dog:[0,null,.3,{size:.7}],flag:[.56,1.84,1.7],pinwheel:[-.92,1.16,.2],balloons:[-.56,1.84,1.7],rockets:[1.52,.55,.9,{size:.8}],flowers:{y:.7,wave:0,side:[.55,1,1.45],back:[[0,1.24],[-.34,.95],[.34,.95],[0,.66]],size:.85}}},{id:"plane",name:"A jumbo jet",zoom:2.05,coat:["jetWhite"],like:"white",mate:[-.24,2.3,-3.52],driver:[.38,1.02,-5.36],small:.86,dim:!0,wheels:[],shade:9,tall:0,engine:"jet",voice:"chime",float:0,bank:3.2,fast:1.7,sky:{k:2.6,wide:2.4,high:[13,15,15,18],climb:14,back:42,up:23,stop:38,chest:4.6,tot:3},perch:[0,null,0],toys:{surf:[0,.2,{size:.95}],duck:[0,null,-4.72,{size:.8,sink:.07}],teddy:[0,1.5,-7.36],horns:[0,2.72,-6.42],cat:[0,null,-2.52,{size:.9}],sunnies:[0,2.24,-7.06,{size:1.05}],dog:[0,null,2.52,{size:.9}],flag:[.34,null,3.3,{size:1.1}],pinwheel:[0,5.06,7.3,{size:1.1}],balloons:[-.34,null,3.72,{size:1.15}],rockets:[1.42,1.62,3,{size:1.15}],flowers:{y:1.98,side:[-3.4,-2.4,-1.4,-.4,.6,1.6,2.6],size:.85}}},{id:"boat",name:"A speedboat",zoom:1.12,coat:["boatOrange"],like:"teal",mate:[-.4,.5,1.02],driver:[.42,.64,.16],small:.88,legs:"sit",wheels:[],shade:6,tall:1,engine:"boat",voice:"ahoy",float:0,bank:2.6,loose:.35,fast:1.2,river:{sit:.36,pole:[0,2,2.36],line:7,back:9,up:.5},perch:[0,null,-2.2],toys:{surf:[.7,1.02,1.3,{tip:so/2-.2,size:.85}],duck:[-.42,null,-1.62,{size:.8}],teddy:[0,1.2,-3.42,{size:.8}],horns:[0,null,-2.6,{size:.7}],cat:[.42,null,-1.66,{size:.8}],sunnies:[0,1.32,-1.62,{size:.9}],dog:[.4,null,1.9,{size:.7}],flag:[-.98,1.04,2.3],pinwheel:[.98,1.04,2.3],balloons:[-.98,1.04,.1],rockets:[1.4,.92,1,{size:.9}],flowers:{y:.92,side:[-1.1,-.45,.2,1,1.8],back:[[-.5,.8],[.5,.8]],size:.85}}},{id:"cow",name:"A cow",coat:["hideWhite"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"moo",walks:!0,perch:[0,null,1.1],toys:{surf:[0,.34,{side:1,y:1.64,size:.8}],duck:[0,null,-1.44,{on:"head",size:.36}],teddy:[0,1.18,-1.12,{size:.8}],horns:[0,null,-.66,{on:"head",size:.6}],cat:[.05,null,-1.06,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.76,-1.2,{on:"head",size:.44}],dog:[0,null,1.26,{size:.7}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.5,{size:.8}],balloons:[-.42,null,1.42],rockets:[.83,1.24,.34,{size:.8,board:!0}],flowers:{y:1.52,side:[-.62,.02,.46,.9],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"bull",name:"A bucking bull",coat:["bullHide"],like:"red",mate:[0,2.04,.88],driver:[0,1.82,.02],small:.9,legs:"ride",wheels:[],shade:4.6,tall:.35,voice:"snort",walks:!0,perch:[0,null,1.2],toys:{surf:[0,.6,{side:1,y:1.6,size:.8}],duck:[0,null,-1.5,{on:"head",size:.36}],teddy:[0,1.16,-1.2,{size:.8}],horns:[0,.98,-.72,{on:"head",size:.55}],cat:[.05,null,-.8,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.6,-1.24,{on:"head",size:.46}],dog:[0,null,1.32,{size:.65}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.46,{size:.8}],balloons:[-.42,null,1.42],rockets:[.84,1.24,.46,{size:.8,board:!0}],flowers:{y:1.52,side:[.42,.78,1.1],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"unicorn",name:"A unicorn",coat:["horsey"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"neigh",walks:!0,perch:[0,null,1],toys:{surf:[0,.3,{side:1,y:1.66,size:.8}],duck:[0,null,-1.02,{on:"head",size:.34}],teddy:[0,1.22,-1.06,{size:.75}],horns:[0,1.3,-.52,{on:"head",size:.5}],cat:[.045,null,-.32,{on:"head",size:.37,level:!0,sink:.12}],sunnies:[0,1.04,-.78,{on:"head",size:.44}],dog:[.04,null,1.16,{size:.62}],flag:[.38,null,.92,{size:.9}],pinwheel:[.32,null,1.38,{size:.8}],balloons:[-.4,null,1.3],rockets:[.74,1.32,.26,{size:.76,board:!0}],flowers:{y:1.56,side:[-.52,.08,.5,.9],back:[[-.25,1.5],[.25,1.5]],size:.8}}},{id:"camel",name:"A camel",coat:["camelTan","camelLight","camelTuft"],like:"teal",climb:{"":[1.1,.95,.75],Leg:[.24,1.1,4,0,0],Head:[1.52,1.15,6,-.34,-.95],Tail:[1.14,.62,2,.08,0]},mate:[0,2.12,1.02],driver:[0,1.8,-.72],small:.9,legs:"ride",wheels:[],shade:5,tall:.45,voice:"grumble",walks:!0,perch:[0,null,.2],toys:{surf:[0,.26,{side:1,y:1.78,size:.8}],duck:[0,null,-1.56,{on:"head",size:.34}],teddy:[0,1.32,-1.14,{size:.7}],horns:[0,2.36,-1.04,{size:.55}],cat:[.06,null,-1.1,{on:"head",size:.46,level:!0,sink:.34,lean:.12}],sunnies:[0,1.17,-1.4,{on:"head",size:.38}],dog:[0,null,.16,{size:.8}],flag:[.42,2,1.36,{size:.9}],pinwheel:[.44,1.7,1.62,{size:.8}],balloons:[-.5,2,1.62],rockets:[.8,1.36,.28,{size:.8,board:!0}],flowers:{y:1.68,side:[.62,1,1.36],size:.85}}},{id:"dino",name:"A dinosaur",zoom:1.12,coat:["dino","dinoDark"],like:"green",voice:"rumble",tall:1,walks:!0,toys:{surf:[0,.5,{side:1,y:2.88}],duck:[0,null,-1.5,{on:"head",size:.7}],teddy:[0,2.35,-1.15],horns:[0,.8,-.2,{on:"head",size:.95}],cat:[0,null,-.5,{on:"head",size:.55}],sunnies:[0,.42,-.95,{on:"head",size:.95}],dog:[0,null,1.98],flag:[.62,null,1.5],pinwheel:[-.62,null,1.5],balloons:[-.3,null,2.5],rockets:[null,1.6,.7],flowers:{y:2.02,side:[-.4,.2,.8,1.4],back:[],size:1}}}],Sp=[["#f28a1e","#2b2f52"],["#3f93e0","#fbf6ea"],["#8a5fd0","#f7c21c"],["#f27fb2","#fbf6ea"],["#8ccf3a","#24408e"],["#fbf6ea","#e2301f"],["#1fa39b","#f58a1f"],["#3a3c6e","#ff9ac4"]],vl=n=>ia.find(e=>e.id===n)||ia[0];var Eu=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],uc=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],fc=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Mr={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},dc=Object.values(Mr).filter(n=>n.m).map(n=>n.m),w2=n=>Object.values(Mr).find(e=>e.m===n)||{},wu={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},hc={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},Su={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},Tu=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(n=>({...n,wear:n.wear||{hat:n.id,top:n.id,legs:n.id}})),m1=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],vs=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),p1=n=>n[0]<<16|n[1]<<8|n[2],PT=(n,e)=>vs(n).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function g1(n){for(let x in n)if(x.startsWith("hat")){let v=n[x];if(!v.lit){v.lit=!0;for(let T=3;T<v.col.length;T+=4)v.col[T]=Math.max(v.col[T],118),v.nrm[T]=Math.sign(v.nrm[T]||1)*Math.max(Math.abs(v.nrm[T]),34)}}let e={},t=new Map,i=x=>e[x]||(e[x]=Wt(n[x])),s={},r=56,o=.76,c=x=>Math.floor((x/o+1)*r/2),l=x=>{if(s[x])return s[x];let{pos:v,idx:T}=n[x],f=s[x]=new Float32Array(r*r).fill(9);for(let m=0;m<T.length;m+=3){let[_,E,M]=[T[m]*3,T[m+1]*3,T[m+2]*3],A=(d,w)=>Math.hypot(v[d]-v[w],v[d+2]-v[w+2]),S=Math.min(24,Math.ceil(Math.max(A(_,E),A(E,M),A(M,_))/(o/r)));for(let d=0;d<=S;d++)for(let w=0;w<=S-d;w++){let D=d/S,R=w/S,C=1-D-R,k=c(v[_]*C+v[E]*D+v[M]*R),L=c(v[_+2]*C+v[E+2]*D+v[M+2]*R);k>=0&&L>=0&&k<r&&L<r&&(f[L*r+k]=Math.min(f[L*r+k],v[_+1]*C+v[E+1]*D+v[M+1]*R))}}return f},h={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},y=(x,v)=>{let T=`${x}<${v}`;if(e[T])return e[T];let f=n[x.slice(0,-3)],m=f.pos.slice(),[_,E,M]=h[v],A=x==="hairBunHat"?1:x==="hairMohawkHat"?.56:E;for(let S=0;S<m.length;S+=3){let d=m[S+1],w=Math.hypot(m[S],m[S+2]);if(!(d<=_))if(w<A){let D=Math.min(1,M/w);m[S]*=D,m[S+2]*=D,m[S+1]=Math.min(d,_+.05)}else m[S+1]=_+.09*Math.tanh((d-_)/.09)}return e[T]=Wt({...f,pos:p(m,x)})},g=(x,v)=>{if(h[v])return y(x,v);let T=`${x}<${v}`;if(e[T])return e[T];let f=l(v),m=n[x].pos.slice();for(let _=0;_<m.length;_+=3){let E=c(m[_]*1.015),M=c(m[_+2]*1.015);if(E<0||M<0||E>=r||M>=r)continue;let A=9;for(let S=-1;S<2;S++)for(let d=-1;d<2;d++)E+S>=0&&M+d>=0&&E+S<r&&M+d<r&&(A=Math.min(A,f[(M+d)*r+E+S]));m[_+1]=Math.min(m[_+1],A-.012)}return e[T]=Wt({...n[x],pos:p(m,x)})},p=(x,v)=>{let T=v==="hairCurlyHat"?1.05:1.5;for(let f=0;f<x.length;f+=3){let m=x[f]/.34,_=(x[f+1]-.3)/.32,E=x[f+2]/.32,M=Math.hypot(m,_,E);if(M>T||M<.5||_<-.1||E>-.27*M)continue;let A=Math.min(1,.9/M);x[f]*=A,x[f+1]=.3+_*.32*A,x[f+2]*=A}return x};return{has:x=>!!n[x],get(x,v,T){let f=v?Object.keys(v):[];if(!f.length)return i(x);let m=x+JSON.stringify(v)+(T||""),_=t.get(m);if(_)return _;let E=T?g(x,T):i(x),M=new Map(f.map(S=>[p1(vs(fr[S])),v[S]])),A=new Uint8Array(n[h[T]?x.slice(0,-3):x].col);for(let S=0;S<A.length;S+=4){let d=M.get(A[S]<<16|A[S+1]<<8|A[S+2]);d&&(A[S]=d[0],A[S+1]=d[1],A[S+2]=d[2])}return _=new Zi,_.setAttribute("position",E.attributes.position),_.setAttribute("nrm",E.attributes.nrm),_.setAttribute("col",new wi(A,4,!0)),_.setIndex(E.index),_.boundingSphere=E.boundingSphere,t.set(m,_),_}}}var uf=(n,e)=>{let t={};for(let i in n.paint||{})t[i]=vs(fr[n.paint[i]]);if(e)for(let i in n.dye||{})t[i]=PT(e,n.dye[i]);return t},y1=(n,e)=>{let t=Mr[e.hat];return t&&t.m?n.get(t.m,uf(t,fc[e.dye])):null},LT=(n,e,t)=>{let i=uf(n,e),s=(...o)=>{for(let c of o)if(i[c])return i[c]},r=s("navy","dino","skirt","robe")||vs(fr[n.m==="legsPaws"?"dino":n.m==="legsSkirt"?"skirt":n.m==="legsRobe"?"robe":"navy"]);return{navy:r,cuff:n.bare?t:r,boot:s("boot")||(n.m==="legsPaws"?r:vs(fr[n.m==="legsSkirt"?"shoe":"boot"]))}};function hf(n,e,{seated:t=!1}={}){let i=new It,s=new It,r=new It,o=new It,c=m=>{let _=new xt(n.get("face"),e);return _.frustumCulled=!1,m.add(_),_},l=c(i);i.add(s);let h=c(s);s.add(r,o),r.position.y=.98;let y=c(r),g=c(r),p=c(r),x=c(o),v=[-1,1].map(m=>{let _=c(s);return _.position.set(m*.27,.9,0),_});l.visible=!t,g.scale.set(1.015,1,1.015);let T=null,f={astride(m){T=m,l.visible=!t||!!m},root:i,chest:s,head:r,legs:l,arms:v,back:o,hat:p,look:null,kind:null,wear(m,_){f.look=m;let E=hc[m.top]||hc.tee,M=Su[m.legs]||Su.pants,A=fc[m.dye],S=uf(E,A),d=vs(Eu[m.skin]);h.geometry=n.get(E.m,S),l.geometry=T?n.get(T==="sit"?"legsSit":"legsRide",LT(M,A,d)):n.get(M.m,M.bare?{...uf(M,A),skin:d}:uf(M,A));let[w,D]=E.arm,R=C=>S[C]||vs(fr[C]);v.forEach(C=>{C.geometry=n.get("arm",{shirt:R(w),skin:D?R(D):d})}),y.geometry=n.get("face",{skin:d,cheek:d.map((C,k)=>Math.round(C*[.98,.76,.83][k]))}),f.kind=E.back||null,x.visible=!!E.back&&!t,x.visible&&(x.geometry=n.get("back"+E.back[0].toUpperCase()+E.back.slice(1),E.back==="cape"?{}:S),o.position.set(...Nv[E.back])),f.setHat(_?null:y1(n,m),(Mr[m.hat]||{}).over,(Mr[m.hat]||{}).m)},air(m,_){if(!p.visible)return;let E=m>.02;if(p.position.y=.66*m+(E?.025*Math.sin(_*3)*m:0),p.rotation.set(.1*m,0,.1*m*Math.sin(_*2.1)),E===f.up)return;f.up=E;let M=wu[f.look.hair],A=E?null:(Mr[f.look.hat]||{}).over;g.visible=!!M&&A!=="all",g.visible&&(g.geometry=n.get(A==="top"?M+"Hat":M,{hair:vs(uc[f.look.tint])},A==="top"&&Mr[f.look.hat].m))},setHat(m,_,E){f.up=!1,p.visible=!!m,m&&(p.geometry=m);let M=wu[f.look.hair],A=m?_:null;if(g.visible=!!M&&A!=="all",g.visible&&(g.geometry=n.get(A==="top"?M+"Hat":M,{hair:vs(uc[f.look.tint])},A==="top"&&E)),t&&m&&f.open)p.scale.y=1,p.position.y=0;else if(t&&m){let S=m.boundingBox||(m.computeBoundingBox(),m.boundingBox),d=S.max.y>.76?.31/(S.max.y-.45):1;p.scale.y=d,p.position.y=.45*(1-d)}},sway(m,_){x.visible&&(f.kind==="cape"?o.rotation.set(-.02-_*.022-.05*Math.sin(m*9),0,.03*Math.sin(m*5)):f.kind!=="pack"?o.rotation.set(.05*Math.sin(m*7),.28*Math.sin(m*5),0):o.rotation.set(0,0,0))}};return f}var Hr=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(n=>({id:n})),pc=100,ff=20,mr=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function Mu(n,e,t,i,s=n.get(t)){let r=p1(vs(fr[i])),o=e[t].col,c=[],l=[],h=s.index.array;for(let y=0;y<h.length;y+=3){let g=h[y]*4;(p1([o[g],o[g+1],o[g+2]])===r?c:l).push(h[y],h[y+1],h[y+2])}return[c,l].map(y=>{let g=new Zi;for(let p of["position","nrm","col"])g.setAttribute(p,s.attributes[p]);return g.setIndex(y),g})}function S2(n,e){let[t,i]=Mu(n,e,"uteFront","teal"),[s,r]=Mu(n,e,"uteBack","tray");return{panels:t,front:i,tray:s,back:r}}function M2(){let n=["teal","tray"].map(t=>{let i=wt({lump:.45,freq:.36,paint:!0,rider:!0});return i.userData.own=vs(fr[t]).map(s=>s/255),i}),e=t=>{let i=mr.find(r=>r.id===t)||mr[0],s=vs(i.c).map(r=>r/255);n.forEach((r,o)=>{let c=o===1&&!i.kind,l=c?r.userData.own:s;r.uniforms.uTint.value.set(...l.map((h,y)=>(h/r.userData.own[y])**2)),r.uniforms.uKind.value=c?0:i.kind||0})};return e("teal"),{mats:n,set:e}}var E2="outback-treasure-hunt",T2=()=>4+Math.floor(Math.random()*3),x1=()=>11+Math.floor(Math.random()*2),Tt={coins:0,owned:[],looks:m1.map(n=>({...n})),ute:"teal",dry:4,mist:x1(),snow:3,car:"ute",paints:{},won:[],toys:[],bare:1,found:0,place:0,robot:0},ka=(n,e)=>Number.isInteger(n)&&n>=0&&n<e?n:0,DT=(n,e)=>{n=n&&typeof n=="object"?n:{};let t=(i,s)=>Object.prototype.hasOwnProperty.call(s,n[i])?n[i]:e[i];return{hat:t("hat",Mr),hair:t("hair",wu),top:t("top",hc),legs:t("legs",Su),skin:ka(n.skin,Eu.length),tint:ka(n.tint,uc.length),dye:n.dye===void 0?e.dye:ka(n.dye,fc.length)}};try{let n=JSON.parse(localStorage.getItem(E2));if(n&&typeof n=="object"){Tt.coins=Number.isInteger(n.coins)&&n.coins>=0?Math.min(n.coins,pc):0;let e=[...Tu,...mr].filter(i=>i.price).map(i=>i.id);Tt.owned=Array.isArray(n.owned)?e.filter(i=>n.owned.includes(i)):[],Tt.found=ka(n.found,4),Tt.place=ka(n.place,Tt.found+1),Tt.robot=ka(n.robot,3),n.dry!==void 0&&(Tt.dry=ka(n.dry,6)),Number.isInteger(n.mist)&&(Tt.mist=ka(n.mist,13)),Number.isInteger(n.snow)&&(Tt.snow=ka(n.snow,7)),ia.some(i=>i.id===n.car)&&(Tt.car=n.car);let t=i=>Array.isArray(i)?Hr.map(s=>s.id).filter(s=>i.includes(s)):[];if(Tt.won=t(n.won),Tt.toys=n.bare===1?t(n.toys).filter(i=>Tt.won.includes(i)):[],Tt.looks=m1.map((i,s)=>DT(Array.isArray(n.looks)?n.looks[s]:null,i)),mr.some(i=>i.id===n.ute&&(!i.price||Tt.owned.includes(i.id)))&&(Tt.ute=n.ute),n.paints&&typeof n.paints=="object")for(let{id:i}of ia)i!=="ute"&&mr.some(s=>s.id===n.paints[i]&&(!s.price||Tt.owned.includes(s.id)))&&(Tt.paints[i]=n.paints[i])}}catch{}var Au=n=>n==="ute"?Tt.ute:Tt.paints[n]||"own",A2=(n,e)=>{n==="ute"?Tt.ute=e:e==="own"?delete Tt.paints[n]:Tt.paints[n]=e},Mp=0,mc=()=>{clearTimeout(Mp),Mp=0;try{localStorage.setItem(E2,JSON.stringify(Tt))}catch{}},sa=()=>{Mp||(Mp=setTimeout(mc,1500))};addEventListener("pagehide",mc);document.addEventListener("visibilitychange",()=>{document.hidden&&mc()});var Ba={};hb(Ba,{ah:()=>D1,baa:()=>sr,beep:()=>F1,boing:()=>Os,bonk:()=>OT,buzz:()=>Iu,chomp:()=>Tp,choo:()=>N1,chug:()=>I1,clap:()=>Mf,click:()=>ao,clonk:()=>q1,clop:()=>W1,cow:()=>gc,crack:()=>HT,creak:()=>xc,dig:()=>M1,ding:()=>Ru,drop:()=>C1,drum:()=>A1,flap:()=>VT,giggle:()=>Vr,gulp:()=>Ml,gust:()=>Np,hooray:()=>ra,hop:()=>vc,horn:()=>Ef,isSiren:()=>Op,jets:()=>xf,moo:()=>vf,motor:()=>Ep,munch:()=>Ap,nibble:()=>BT,oops:()=>oa,pat:()=>WT,patter:()=>V1,pay:()=>_f,pop:()=>Pu,present:()=>bf,rain:()=>Cu,ratchet:()=>O1,saw:()=>Rp,scatter:()=>S1,servo:()=>E1,shears:()=>H1,shutter:()=>G1,siren:()=>Up,skate:()=>B1,skid:()=>P1,sleep:()=>b1,snore:()=>Ip,snuffle:()=>kp,sparkle:()=>Fa,splash:()=>Sl,squeak:()=>zT,squeal:()=>L1,squelch:()=>yc,step:()=>T1,stomp:()=>z1,stretch:()=>k1,swipe:()=>Oa,swoosh:()=>Pp,tend:()=>_1,thud:()=>Ps,thunder:()=>w1,toot:()=>Cp,toss:()=>wf,twang:()=>UT,unfold:()=>Dp,voice:()=>Fp,wake:()=>oo,whee:()=>za,whistle:()=>U1,wind:()=>Lu,wink:()=>Lp,yum:()=>Sf,zoom:()=>R1});var Lt,ir,wl;function oo(){if(Lt){Lt.state==="suspended"&&Lt.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Lt=new n({latencyHint:.05})}catch{Lt=new n}ir=Lt.createGain(),ir.gain.value=.5,ir.connect(Lt.destination);let e=Lt.createOscillator(),t=Lt.createOscillator(),i=Lt.createBiquadFilter(),s=Lt.createGain(),r=Lt.createOscillator(),o=Lt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,i.type="lowpass",i.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(i),t.connect(i),i.connect(s),s.connect(ir),e.start(),t.start(),r.start(),wl={o1:e,o2:t,g:s,putt:r,pg:o,f:i}}var R2={ute:[50,16,260,12,.075,.025],car:[62,20,230,19,.06,.012],bus:[38,9,210,9,.09,.03],truck:[33,8,240,8,.095,.034],tractor:[44,7,330,6.2,.08,.052],bike:[74,40,420,21,.055,.026],fan:[118,26,520,33,.04,.016],ship:[146,60,620,5,.03,.012],van:[66,20,300,15,.055,.02],racer:[104,96,640,36,.042,.01],quad:[68,34,400,18,.055,.028],monster:[30,12,300,7,.1,.046],dodgem:[88,40,560,44,.036,.018],jet:[92,26,380,27,.034,.008],boat:[56,26,300,17,.052,.022]};function Ep(n,e,t="ute"){if(!Lt)return;let i=Lt.currentTime,[s,r,o,c,l,h]=R2[t]||R2.ute;wl.g.gain.setTargetAtTime(n?l:0,i,.2),wl.pg.gain.setTargetAtTime(n?h:0,i,.2),wl.f.frequency.setTargetAtTime(o,i,.2),wl.o1.frequency.setTargetAtTime(s+e*r,i,.12),wl.o2.frequency.setTargetAtTime((s+e*r)*2,i,.12),wl.putt.frequency.setTargetAtTime(c*(1+e*.42),i,.12)}var gr={t:0,was:-1,stuck:0,again:0};function _1(n){if(!Lt||document.hidden||(gr.t+=n)<.5)return gr.again;let e=Lt.state==="running"&&Lt.currentTime>gr.was;if(gr.was=Lt.currentTime,gr.stuck=e?0:gr.stuck+gr.t,gr.t=0,gr.stuck>.9&&Lt.state!=="running"&&Lt.resume().catch(()=>{}),gr.stuck>2.4){let t=Lt;Lt=ir=wl=pf=_l=Ua=bl=ro=void 0,mf=0,gr.stuck=gr.again<5?-2:-40,gr.was=-1,gr.again++,t.close().catch(()=>{}),oo()}return gr.again}var mf=0,NT=26,I2=n=>mf<NT||n>.25,gf=n=>{mf++,n.onended=()=>{mf=Math.max(0,mf-1)}};function Ke(n,e,t,i,s="sine",r=1){if(!Lt||!I2(i))return;let o=Lt.currentTime+e,c=Lt.createOscillator(),l=Lt.createGain();c.type=s,c.frequency.setValueAtTime(n,o),r!==1&&c.frequency.exponentialRampToValueAtTime(n*r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(i,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+t),c.connect(l),l.connect(ir),c.start(o),c.stop(o+t+.02),gf(c)}var kT=[523,587,659,784,880,1047,1175,1319,1568,1760],Ru=n=>{let e=kT[n%10];Ke(e,0,.12,.3,"triangle"),Ke(e*1.5,.07,.35,.28,"triangle"),Ke(e*3,.07,.25,.06)},Oa=()=>Ke(260,0,.12,.16,"sine",2.2),Ps=()=>Ke(150,0,.12,.2,"sine",.6),ao=()=>{Ke(420,0,.09,.3,"triangle",1.5),Ke(840,.06,.16,.2,"triangle")},ra=()=>[523,659,784,1047,784,1047,1319].forEach((n,e)=>{Ke(n,.18+e*.1,e===6?.6:.16,.24,"triangle"),Ke(n/2,.18+e*.1,.16,.12,"square")}),b1=n=>{Lt&&(n?Lt.suspend():Lt.resume()).catch(()=>{})},pf,_l,yf=()=>{if(!pf){pf=Lt.createBuffer(1,Lt.sampleRate,Lt.sampleRate);let e=pf.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let n=Lt.createBufferSource();return n.buffer=pf,n.loop=!0,n};function Cu(n){if(!Lt||!_l&&n<.01)return;if(!_l){let i=yf(),s=Lt.createBiquadFilter(),r=Lt.createBiquadFilter(),o=Lt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,i.connect(r),r.connect(s),s.connect(o),o.connect(ir),i.start(),_l={g:o,v:0}}if(Math.abs(n-_l.v)<.02&&(n>0||_l.v===0))return;_l.v=n;let e=_l.g.gain,t=Lt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(n*.055,t,.4),n>0&&e.setTargetAtTime(n*.016,t+4,2.5)}function w1(n=1){if(!Lt)return;let e=Lt.currentTime,t=yf(),i=Lt.createBiquadFilter(),s=Lt.createGain();t.playbackRate.value=.5,i.type="lowpass",i.frequency.setValueAtTime(260,e),i.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*n),e+r)),t.connect(i),i.connect(s),s.connect(ir),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Rn(n,e,t,i,s,r=1){if(!Lt||!I2(t))return;let o=Lt.currentTime+n,c=yf(),l=Lt.createBiquadFilter(),h=Lt.createGain();l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(i,o),l.frequency.exponentialRampToValueAtTime(s,o+e),h.gain.setValueAtTime(1e-4,o),h.gain.exponentialRampToValueAtTime(t,o+.015),h.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(l),l.connect(h),h.connect(ir),c.start(o,Math.random()*.5),c.stop(o+e+.02),gf(c)}var df=null;function xf(n){if(!Lt)return;let e=Lt.currentTime;if(df&&(df.gain.cancelScheduledValues(e),df.gain.setTargetAtTime(1e-4,e,.12),df=null),!n)return;let t=yf(),i=Lt.createBiquadFilter(),s=Lt.createGain();i.type="lowpass",i.Q.value=.8,i.frequency.setValueAtTime(300,e),i.frequency.exponentialRampToValueAtTime(1500,e+.5),i.frequency.exponentialRampToValueAtTime(420,e+n),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.3,e+.18),s.gain.setTargetAtTime(.17,e+.5,.4),s.gain.setTargetAtTime(1e-4,e+n-.3,.25),t.connect(i),i.connect(s),s.connect(ir),t.start(e,Math.random()*.5),t.stop(e+n+1.4),gf(t),df=s,Ke(130,0,.7,.14,"sawtooth",2.6),Ke(392,.05,.5,.1,"triangle",2)}var Sl=()=>{Rn(0,.7,.5,1800,500,.7),Rn(.08,.5,.25,3500,1200,.8)},vf=()=>{Ke(150,0,.55,.3,"sawtooth",.7),Ke(226,.02,.5,.14,"triangle",.7)},Tp=()=>{Rn(0,.12,.7,900,300,2),Ke(120,0,.14,.4,"triangle",.5),Rn(.14,.08,.4,700,300,2)},Ap=()=>{for(let n=0;n<4;n++)Rn(.45+n*.32,.12,.35,650,350,2)},Rp=()=>{for(let n=0;n<6;n++)Rn(n*.07,.07,.35,n%2?2600:1700,n%2?1800:2600,5)},yc=()=>{Rn(0,.25,.4,400,1500,3),Ke(180,.02,.2,.35,"sine",2.6),Ke(520,.2,.12,.25,"triangle",1.5)},oa=()=>{Ke(440,0,.16,.22,"triangle",.8),Ke(330,.15,.3,.22,"triangle",.7)},S1=n=>{for(let e=0;e<n;e++)Ke(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},_f=n=>{for(let e=0;e<n;e++)Ke(1100-e*60,e*.11,.12,.2,"triangle");Ke(1320,n*.11+.05,.4,.25,"triangle"),Ke(1980,n*.11+.05,.35,.12)},M1=()=>{Rn(0,.28,.42,260,900,1.2),Ke(92,0,.18,.28,"sine",.6),Rn(.34,.34,.2,1300,500,1)},E1=n=>{Ke(n?150:210,0,.42,.05,"sawtooth",n?1.5:.66),Rn(0,.4,.05,500,700,4)},xc=()=>{Ke(190,0,.6,.12,"sawtooth",1.7),Rn(0,.5,.12,500,900,6)},Fa=()=>[1047,1319,1568,2093,2637,3136].forEach((n,e)=>Ke(n,.35+e*.07,.5,.13)),za=()=>{Ke(300,0,1.1,.25,"triangle",4),Ke(303,0,1.1,.15,"sine",4)},T1=n=>{Ke(n?74:86,0,.13,.42,"sine",.55),Rn(0,.06,.1,420,200,1)},A1=()=>{for(let n=0;n<11;n++)Ke(170+n*9,n*.085,.07,.1+n*.018,"triangle",.7)},bf=()=>{Rn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((n,e)=>Ke(n,.04+e*.055,.5,.15,"triangle"))},Ua;function Iu(n){if(!(!Lt||!Ua&&n<.02)){if(!Ua){let e=Lt.createOscillator(),t=Lt.createOscillator(),i=Lt.createGain(),s=Lt.createBiquadFilter(),r=Lt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,i.gain.value=9,t.connect(i),i.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(ir),e.start(),t.start(),Ua={o:e,g:r,v:0}}Math.abs(n-Ua.v)<.015&&(n>0||Ua.v===0)||(Ua.v=n,Ua.g.gain.setTargetAtTime(n*.075,Lt.currentTime,.08),Ua.o.frequency.setTargetAtTime(118+n*52,Lt.currentTime,.1))}}var R1=()=>{Ke(190,0,.5,.16,"sawtooth",1.9),Ke(196,.02,.5,.12,"triangle",1.9)},Vr=()=>[620,740,660,800,700,900].forEach((n,e)=>Ke(n,.18+e*.075,.09,.14,"triangle",1.25)),Ml=()=>{Ke(120,0,.4,.26,"sawtooth",1.8),Ke(300,.3,.22,.2,"triangle",.6),Ke(180,.46,.25,.22,"triangle",1.7)},C1=()=>Ke(900,0,.75,.2,"triangle",.3),I1=n=>{Ke(n%2?74:66,0,.09,.2,"square",.7),Rn(0,.05,.1,500,260,1.5)},Cp=()=>{Ke(440,0,.12,.2,"square"),Ke(554,0,.12,.14,"square"),Ke(440,.18,.28,.2,"square"),Ke(554,.18,.28,.14,"square")},vc=()=>Ke(330,0,.22,.24,"triangle",2.1),Pu=()=>{Rn(0,.07,.6,1600,500,1),Ke(700,0,.09,.3,"triangle",.4)},wf=()=>{Ke(380,0,.35,.2,"sine",1.9),Rn(0,.2,.12,900,2200,1)},Sf=()=>{Ap(),Ke(294,.5,.28,.22,"triangle",1.25),Ke(392,.85,.5,.24,"triangle",.85)},P1=()=>{Rn(0,.9,.35,1500,420,1.6),Ke(250,0,.6,.12,"sawtooth",.6)},UT=(n=1)=>{Ke(190*n,0,.17,.16,"triangle",2.3),Ke(300*n,.05,.12,.06,"sine",1.7)},OT=(n=1)=>{Ke(120,0,.16,.3*n,"sine",.55),Ke(260,.01,.22,.2*n,"triangle",1.9),Rn(0,.09,.22*n,1800,500,1.2)},L1=()=>{Rn(0,.42,.11,2100,1300,5),Ke(760,0,.36,.035,"sawtooth",.82)},Os=()=>{Ke(210,0,.32,.3,"triangle",2.4),Ke(330,.16,.22,.2,"sine",1.7)};function FT(n){if(!Lt)return;let e=Lt.currentTime+.15,t=Lt.createOscillator(),i=Lt.createGain();t.type="sawtooth",i.gain.setValueAtTime(1e-4,Lt.currentTime);for(let s=0;s<12;s++){let r=e+s*.17,o=50+s*1.2;t.frequency.setValueAtTime(o,r),t.frequency.exponentialRampToValueAtTime(o*.85,r+.15),i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(.15*n,r+.008),i.gain.exponentialRampToValueAtTime(1e-4,r+.15)}t.connect(i),i.connect(ir),t.start(e),t.stop(e+2.1),gf(t)}var Ip=(n,e)=>{n?(Rn(0,2.5,.2*e,130,240,2.5),FT(e)):(Rn(0,1.7,.14*e,640,230,1.2),Ke(420,.1,1.2,.025*e,"sine",.6))},D1=n=>{Rn(0,.5+.1*n,.1+.07*n,380+90*n,800+260*n,2.2),Ke(130+26*n,0,.45+.1*n,.07+.035*n,"sawtooth",1.45)},N1=()=>{Rn(0,.1,.45,2600,3800,1.5),Rn(.1,1.5,.75,1500,210,.7),Ke(210,.1,.55,.3,"sawtooth",.4),Ke(105,.12,.7,.3,"triangle",.45)},Pp=n=>Rn(0,.45,.34*n,300,1500,1.1),Mf=()=>{Rn(0,.07,.7,1500,900,.9),Ke(520,.05,.12,.2,"triangle",1.6)},k1=()=>{Ke(150,0,.7,.13,"sawtooth",1.9),Ke(230,.55,.3,.16,"triangle",1.5)},Lp=()=>{Ke(880,0,.12,.2,"triangle",1.3),Ke(1320,.11,.4,.22,"triangle")};function sr(n=1,e=1,t=0){if(!Lt)return;let i=Lt.currentTime+t,s=.5+.35/n*.5,r=Lt.createOscillator(),o=Lt.createBiquadFilter(),c=Lt.createGain(),l=Lt.createOscillator(),h=Lt.createGain(),y=Lt.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*n,i),r.frequency.linearRampToValueAtTime(385*n,i+.09),r.frequency.linearRampToValueAtTime(290*n,i+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(n),l.frequency.value=8.5*Math.sqrt(n),h.gain.value=.42,y.gain.value=.58,l.connect(h),h.connect(y.gain),c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(.42*e,i+.05),c.gain.setValueAtTime(.42*e,i+s*.6),c.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o),o.connect(y),y.connect(c),c.connect(ir),r.start(i),l.start(i),r.stop(i+s+.03),l.stop(i+s+.03)}var U1=()=>{Ke(1500,0,.16,.2,"sine",1.5),Ke(2250,.17,.12,.16,"sine",.72),Ke(1500,.32,.34,.22,"sine",1.75)},O1=(n=0)=>{Rn(0,.05,.5,2600,1300,3),Ke(300+n*34,0,.09,.26,"triangle",.8),Ke(620+n*60,.05,.08,.12,"square",.9)},Dp=n=>{(n?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,i)=>{Ke(t,i*.13,.15,.16,"square",n?1.25:.8),Ke(t/2,i*.13,.16,.24,"triangle",n?1.3:.75),Rn(i*.13,.08,.35,n?500+i*260:1800-i*220,n?1400+i*300:700,2)})},F1=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([n,e],t)=>Ke(n,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),z1=()=>{Ke(92,0,.32,.6,"sine",.45),Rn(0,.16,.4,420,120,1)},B1=n=>Rn(0,.34,.13,n?900:1050,n?1700:1500,1.2),Ef=()=>{for(let n of[0,.24])Ke(392,n,.17,.14,"square"),Ke(494,n,.17,.12,"square")},H1=()=>{for(let n=0;n<9;n++)Rn(n*.1,.05,.2,3200,5200,4),Rn(n*.1+.05,.04,.16,5200,3e3,4)},Np=(n,e)=>{Rn(0,e,.34*n,260,900,1.4),Rn(e*.3,e,.26*n,700,240,1.2)},bl;function Lu(n){if(!(!Lt||!bl&&n<.01)){if(!bl){let e=yf(),t=Lt.createBiquadFilter(),i=Lt.createGain(),s=Lt.createOscillator(),r=Lt.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),i.gain.value=0,e.connect(t),t.connect(i),i.connect(ir),e.start(),s.start(),bl={g:i,v:0}}Math.abs(n-bl.v)<.03&&(n>0||bl.v===0)||(bl.v=n,bl.g.gain.setTargetAtTime(n*.1,Lt.currentTime,.4))}}function gc(n=1,e=1){if(!Lt)return;let t=Lt.currentTime,i=1.25,s=Lt.createOscillator(),r=Lt.createBiquadFilter(),o=Lt.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*n,t),s.frequency.linearRampToValueAtTime(172*n,t+.35),s.frequency.linearRampToValueAtTime(140*n,t+i),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+i*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(r),r.connect(o),o.connect(ir),s.start(t),s.stop(t+i+.05)}var zT=(n=0)=>{let e=[620,760,560,880][n%4];Ke(e,0,.11,.17,"triangle",1.7),Ke(e*1.55,.09,.16,.15,"triangle",n%4===2?1.35:.72),Ke(e*.5,0,.13,.08,"sawtooth",1.5)},BT=()=>{Ke(300,0,.09,.2,"sine",1.9),Ke(190,.08,.1,.2,"sine",.6)},HT=()=>{Rn(0,.05,.6,2600,1500,3),Rn(.07,.05,.5,3e3,1700,3),Rn(.13,.16,.6,2200,700,1.4)},VT=()=>{Rn(0,.16,.1,500,180,1)},WT=()=>{Ke(210,0,.09,.2,"sine",.6)},kp=(n=1)=>{for(let[e,t]of[[0,130],[.17,112],[.4,148]])Ke(t*n,e,.12,.2,"sawtooth",.72),Rn(e,.1,.12,620,300,1.6)},V1=n=>{Ke(n?250:285,0,.045,.05,"sine",.6)},W1=n=>{Ke(n?330:392,0,.05,.16,"triangle",.6),Rn(0,.035,.12,900,500,2)},P2={siren:[690,760,.3,"sine"],yelp:[830,260,.92,"square"],whoop:[800,640,2.3,"sawtooth"]},ro;function L2(n){let[e,t,i,s]=P2[n],r=Lt.createOscillator(),o=Lt.createOscillator(),c=Lt.createBiquadFilter(),l=Lt.createGain(),h=Lt.createOscillator(),y=Lt.createGain(),g=Lt.createGain();r.type="triangle",o.type="sawtooth",r.frequency.value=o.frequency.value=e,g.gain.value=.16,c.type="lowpass",c.frequency.value=1500,l.gain.value=0,h.type=s,h.frequency.value=i,y.gain.value=t,h.connect(y),y.connect(r.detune),y.connect(o.detune),r.connect(c),o.connect(g),g.connect(c),c.connect(l),l.connect(ir);for(let p of[r,o,h])p.start();return{kind:n,g:l,v:0,end(p){for(let x of[r,o,h])x.stop(p);gf(r)}}}function Up(n,e){if(!Lt||!ro&&e<.01)return;let t=Lt.currentTime;ro&&(e<.01||ro.kind!==n)&&(ro.g.gain.setTargetAtTime(0,t,.12),ro.end(t+.8),ro=null,e<.01)||(ro||(ro=L2(n)),Math.abs(e-ro.v)>.02&&(ro.v=e,ro.g.gain.setTargetAtTime(.075*e,t,.1)))}var v1=(n,e)=>{if(!Lt)return;let t=Lt.currentTime,i=L2(n);i.g.gain.setTargetAtTime(.1,t,.05),i.g.gain.setTargetAtTime(0,t+e,.14),i.end(t+e+.9)},C2={toot(){for(let n of[0,.22])Ke(349,n,.16,.15,"square"),Ke(440,n,.16,.11,"square")},beep(){for(let n of[0,.13,.26])Ke(587,n,.08,.13,"square"),Ke(740,n,.08,.1,"square")},posh(){[784,988,1175,1568].forEach((n,e)=>{Ke(n,e*.15,.9,.16,"triangle"),Ke(n*2.76,e*.15,.5,.03),Ke(n/2,e*.15,.5,.08)})},bus(){Rn(0,.55,.34,5200,2400,.8);for(let n of[233,294])Ke(n,.34,.42,.14,"square")},meep(){for(let n of[0,.15])Ke(880,n,.09,.12,"square"),Ke(1109,n,.09,.06,"square")},putt(){for(let n=0;n<7;n++)Ke(88,n*.1,.08,.34,"sawtooth",.6),Rn(n*.1,.05,.22,700,200,1);Ke(262,.72,.3,.14,"square"),Ke(330,.72,.3,.1,"square")},airhorn(){for(let n of[139,175,208])Ke(n,0,.32,.15,"sawtooth"),Ke(n,.36,.7,.15,"sawtooth")},backing(){for(let n of[0,.42,.84])Ke(1245,n,.22,.09,"square");Rn(0,1.1,.1,240,520,2)},whoosh(){Rn(0,1.1,.42,300,2100,.9),Ke(120,0,.9,.12,"sawtooth",2.1)},zap(){Ke(220,0,.55,.13,"sawtooth",5.2),Ke(1760,.16,.5,.1,"triangle",.28),[1319,1568,2093,2637].forEach((n,e)=>Ke(n,.5+e*.07,.16,.09,"triangle"))},ahoy(){[233,294].forEach(n=>{Ke(n,0,.75,.13,"sawtooth"),Ke(n/2,0,.75,.1,"triangle")}),Rn(.1,.9,.14,500,1800,.8)},chime(){[659,523].forEach((n,e)=>{Ke(n,e*.42,1.1,.2,"triangle"),Ke(n*2,e*.42,.7,.06),Ke(n*3.01,e*.42,.35,.025)}),Rn(.75,1.3,.12,260,1100,.8)},moo(){gc(.95,1.1)},ding(){for(let n of[0,.16,.32,.48])Ke(2093,n,.24,.1,"triangle"),Ke(2637,n,.2,.05,"triangle");for(let n of[.8,1])Ke(392,n,.14,.12,"square"),Ke(494,n,.14,.08,"square")},siren(){v1("siren",3.2)},yelp(){v1("yelp",2.2)},whoop(){v1("whoop",1.8)},winch(){for(let n=0;n<8;n++)Ke(150+n*9,n*.075,.06,.13,"square",1.1),Rn(n*.075,.035,.16,2200,1200,3);Ke(120,0,.62,.1,"sawtooth",1.5),Rn(.66,.06,.5,2600,1400,3),Ke(1180,.66,.42,.1,"triangle",.98),Ke(1770,.66,.26,.05,"triangle",.98)},vroom(){let n=0;for(let[e,t]of[[130,.42],[165,.42],[196,.75]])Ke(e,n,t,.13,"sawtooth",1.9),Ke(e*2,n,t,.05,"square",1.9),Rn(n,t,.08,700,2200,1),n+=t},rev(){for(let[n,e]of[[0,.32],[.36,.32],[.72,.62]])Ke(84,n,e,.24,"sawtooth",1.7),Ke(168,n,e,.07,"square",1.7)},roar(){for(let n=0;n<12;n++)Ke(58+22*Math.sin(n*.5),n*.085,.1,.28,"sawtooth",n%2?.8:1.2);Rn(0,1,.24,240,800,.8),Ke(110,.95,.5,.16,"sawtooth",.6)},boing(){Ke(220,0,.3,.24,"triangle",2.4),Ke(520,.22,.34,.14,"triangle",.45);for(let n=0;n<5;n++)Rn(.55+n*.07,.04,.16,5200,3600,3);[523,659,784].forEach((n,e)=>Ke(n,.6+e*.12,.16,.09,"square"))},snort(){Rn(0,.24,.34,520,260,1.4),Rn(.32,.3,.38,560,240,1.4),gc(.7,1)},neigh(){for(let n=0;n<9;n++)Ke(980-n*62+n%2*90,n*.075,.1,.11,"sawtooth",.86);Rn(.62,.35,.2,900,420,1.2),[1568,1976,2349,3136].forEach((n,e)=>Ke(n,.25+e*.09,.3,.06,"triangle"))},grumble(){for(let n=0;n<13;n++)Ke(96+26*Math.sin(n*.55),n*.075,.085,.24,"sawtooth",n%2?.8:1.15);Ke(210,.2,.7,.1,"triangle",.55)},rumble(){vf()}},Op=n=>n in P2,q1=()=>{Ke(620,0,.3,.16,"triangle",.97),Ke(1130,0,.2,.09,"triangle",.97),Ke(150,0,.12,.3,"sine",.6)},Fp=n=>(C2[n]||C2.toot)(),G1=()=>{for(let n=0;n<9;n++)Rn(n*.055,.05,.2,1500+n*130,700,2.2),Ke(150+n*14,n*.055,.04,.09,"square");Ke(420,.52,.12,.14,"triangle",1.5)};var{min:D2,max:Er,abs:Wr,sin:Si,cos:X1,exp:$1,floor:N2,atan2:qT,PI:Fs}=Math,lo=(n,e,t)=>n<e?e:n>t?t:n,Du=(n,e,t)=>n+(e-n)*t,Y1=(n,e)=>1-$1(-n*e),aa=n=>(n=lo(n,0,1),n*n*(3-2*n)),_c=(n=0,e=0,t=0)=>new de(n,e,t);function k2({scene:n,M:e,blob:t,G:i,act:s,X:r,Z:o,seen:c,camera:l,next:h,onward:y,met:g}){let p=new It;n.add(p);let x=wt({lump:.55,freq:.45,round:!0}),v=wt({lump:.4,freq:.6,round:!0}),T=(Ne,Te,ke)=>{let tt=new xt(Ne,Te);return tt.frustumCulled=!1,ke.add(tt),tt},f=new Yi(1,1);f.rotateX(-Fs/2);let m=Ne=>{let Te=T(f,xi(t,Ne),p);return Te.renderOrder=-3,Te.position.y=.07,Te},_=1.3,E=4.5,M=new It;M.rotation.order="YXZ",M.scale.setScalar(_),p.add(M),T(Wt(e.beeBody),x,M).name="bee";let A=Wt(e.beeWing),S=[0,1].map(Ne=>{let Te=T(A,v,M);return Te.position.set(Ne?-.42:.42,.74,0),Te}),d=m(.95),w=_c(),D=_c(),R=_c(),C=_c(),k=_c(),L=null;function I(Ne){let Te=r(i.run)+i.o,ke=o(i.run)+.3,tt=w.x-Te,ee=w.z-ke,Ut=Math.hypot(tt,ee)||1,Yt=3.9,en=i.y+8.4;Ut>Yt||w.y>en||w.y<i.y-1||(w.x=Te+tt/Ut*Yt,w.z=ke+ee/Ut*Yt,L.how||(g.add(Ne),Object.assign(L,{how:"bonk",t:0,lock:tt<0?-1:1,high:lo(w.y,3.5,6.5)}),Os(),Vr(.2),s.count("beebonk")))}function F(Ne,Te){let ke=i.mode==="title",tt=ke?tc[0]:h(tc,30);if(M.visible=d.visible=!!tt&&(ke||Wr(tt.at-i.run)<c()),!M.visible)return L=null,0;(!L||L.b!==tt)&&(L={b:tt,lock:null,how:null,t:0,said:!1},w.set(r(tt.at)+tt.side*7,5,o(tt.at+1))),R.copy(w);let ee=tt.side,Ut=tt.at-i.run,Yt=(Ut-E)/Er(i.speed,4),en=3.5,$e=Fs,Ve=0,Me=0;if(ke)C.set(.64+.03*Si(Te*.7),.36+.05*Si(Te*1.9),.5).unproject(l).sub(l.position).normalize().multiplyScalar(17).add(l.position),C.distanceTo(w)>8&&w.copy(C),en=7,$e=qT(w.x-l.position.x,w.z-l.position.z)+.35*Si(Te*.8),Ve=.14*Si(Te*2.6);else if(L.how){let le=L.t+=Ne;if(L.how==="bonk"&&le<1.7){let ce=aa(le/.5);C.set(r(i.run+5*ce)+i.o+L.lock*(4.2+2.6*ce),L.high+1.6*Si(D2(1,le/.7)*Fs)-1*ce,o(i.run+3+6*ce)),en=12,$e=Fs+le*11*(1-.5*ce),Ve=.9*Si(le*15)*(1-le/1.7),Me=.4*Si(le*12)}else if(L.how==="fed"&&le<2.6){let ce=le-L.wait,K=Er(i.run+9,tt.at-14);C.set(r(K)+ee*3.2+(ce>0?1.7*Si(ce*5.2):0),4.4+(ce>0?1.4*(1-X1(ce*5.2)):0),o(K)),en=ce>0?9:6,Ve=ce>0?.4*Si(ce*11):0}else if(L.how==="hit"&&le<1.9){let ce=aa(le/.7),K=i.run+E+.2+8.3*ce;C.set(r(K)+Du(L.lock,i.o*.4+3.4*Si(le*4.4),ce),2+2.8*aa(le/.45)+.6*ce*Si(le*8),o(K+1.5*ce*X1(le*4.4))),en=60,Ve=.55*Si(le*4.4+1.5)}else if(L.how==="miss"&&le<.8){let ce=L.lock-i.o;C.set(r(tt.at)+L.lock+(ce<0?-1:1)*Er(0,2.75-Wr(ce)),1.15,o(tt.at)),en=14,$e=Fs+le*9,Ve=.4*Si(le*20)}else C.set(r(Er(tt.at,i.run+16))+ee*26,15,o(Er(tt.at,i.run+16))),en=1.7,$e=ee>0?-Fs/2:Fs/2}else if(i.tall||!y()||g.has(tt)){L.lock=null,L.said=!1;let le=aa((26-Ut)/14);C.set(r(tt.at)+ee*Du(6.6,4.6,le)+.6*Si(Te*3),5+.5*le+.4*Si(Te*2.3),o(tt.at+1)),Ve=.3*le*Si(Te*7)}else if(Yt>2.5)C.set(r(tt.at)+ee*(6.4+.9*Si(Te*.9)),5+.45*Si(Te*2),o(tt.at+1));else if(Yt>.95){L.said||(L.said=!0,R1());let le=aa((2.5-Yt)/.9);C.set(r(tt.at)+Du(ee*6.4,i.o*.7+ee*1.6,le),5.2+1.7*le+.25*Si(Te*9),o(tt.at+1)),en=5,Ve=.28*le*Si(Te*13),Me=-.25*le}else{L.lock===null&&(L.lock=lo(i.o+i.vo*.12,-6.5,6.5),k.copy(w),k.z-=o(tt.at));let le=lo((.95-Yt)/.95,0,1),ce=le*le*(2.2-1.2*le);if(C.set(Du(k.x,r(tt.at)+L.lock,aa(le*1.15)),Du(k.y,2,ce),o(tt.at)+Du(k.z,0,le)),en=60,Me=-.75*Si(D2(1,le*1.2)*Fs),Ut<E+.1){let K=Wr(i.o-L.lock)<2.3?"hit":"miss";g.add(tt),L.how=K,L.t=0,K==="hit"?(s.spill(),s.hop(3),i.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(C.set(r(tt.at)+L.lock,.3,o(tt.at)),7),Ps(),s.count("beemiss")),C.copy(w)}}w.lerp(C,Y1(en,Ne)),i.tall&&!ke&&I(tt);let Oe=lo((w.x-R.x)/Er(Ne,.001)*.05,-.6,.6);M.position.copy(w);let U=($e-M.rotation.y)%(2*Fs);U>Fs&&(U-=2*Fs),U<-Fs&&(U+=2*Fs);let a=Y1(8,Ne);M.rotation.y+=U*a,M.rotation.z+=(Ve+Oe-M.rotation.z)*a,M.rotation.x+=(Me-M.rotation.x)*a;let fe=.3+.62*Si(Te*47);S[0].rotation.z=fe,S[1].rotation.z=Fs-fe;let z=w.y/Yn[1],Q=lo(4.4-w.y*.3,1.6,3.8);return d.position.x=w.x-Yn[0]*z*.5,d.position.z=w.z-Yn[2]*z*.5,d.scale.set(Q,1,Q),ke?0:lo(1.15-Wr(Ut)/34,0,1)*(L.lock!==null&&!L.how?1.4:1)}let Y=8,B=1.16,q=1.12,H=new It;p.add(H);let P=["#f58cc2","#a67be2","#5ea9ee"].map(Ne=>Wt(zr(e.grubSeg,"grub",Ne))),J=Object.assign(T(Wt(zr(e.grubHead,"grub","#f58cc2")),v,H),{name:"grubHead"}),V=(Ne,Te,ke)=>{let tt=new xs(Ne,Te,ke);return tt.frustumCulled=!1,H.add(tt),tt};J.rotation.order="YXZ";let X=P.map(Ne=>Object.assign(V(Ne,v,3),{name:"grubSeg"})),$=V(f,xi(t,.8),Y+1),re=Array.from({length:Y+1},(Ne,Te)=>({row:Te?X[Te%3]:null,at:N2((Te-1)/3),sq:0,v:0,x:0,y:0})),ue=new $n,u=new oi,te=_c(),He=_c(0,1,0);$.renderOrder=-3,X.forEach((Ne,Te)=>{Ne.count=re.filter(ke=>ke.row===Ne).length});let Je=null,Ze=.7,_t=Ne=>{Ne.v+=11,Je&&!Je.t&&(Je.t=.001)};function St(Ne,Te){let ke=i.mode==="title",tt=ke?null:h(Ra,24);if(H.visible=!!tt&&Wr(tt.at-i.run)<c(),!H.visible){Je=null;return}if(!Je||Je.g!==tt){Je={g:tt,o:-8.5,over:null,t:0,shy:0,f:i.f};for(let Q of re)Q.sq=Q.v=0}let ee=tt.dir,Ut=(i.run-tt.at)*i.f,Yt=-Ut/Er(i.speed,4);Je.f!==i.f&&!(i.turn>0)&&(Je.f=i.f,Wr(Ut)>5&&(Je.over=null,Je.t=0));let en=Ra.indexOf(tt),$e=0;i.f<0?$e=Ut>8||Je.o>Ze+.4?1.6:0:Ut<-9?$e=lo((Ze-Je.o)/Er(Yt-.7,.15),0,2.4):Ut>8&&($e=1.6),Je.o+=$e*Ne,Je.over===null&&Ut>-4.6&&(Je.over=!i.tall&&!i.sky&&ee*i.o<Je.o+2&&ee*i.o>Je.o-11,Je.over||s.count("dodge")),Je.over&&Je.t===0?Ut<-2.2?(i.y=Er(i.y,.75*aa((Ut+4.6)/2.4)),i.vy=0,i.nose=.42):(Je.t=.001,i.y=Er(i.y,.75),i.vy=6.6,i.nose=0,s.party(1.1),Os(),Vr(),s.count("bounce")):Je.t>0&&(Je.t+=Ne);let Ve=Je.over===!1&&Ut>-8&&Ut<5?Er(0,Je.o+2.1-ee*i.o):0;Je.shy+=(Ve-Je.shy)*Y1(14,Ne);let Me=Te*5.2,Oe=lo($e,0,1),U=Je.t>0?$1(-Je.t*1.6):0,a=o(tt.at),fe=r(tt.at);re.forEach((Q,le)=>{let ce=Je.o-Je.shy*$1(-le*.5)-(le?1.36+(le-1)*B:0)-.1*Si(Me-le*.8)*Oe,K=fe+ee*ce,oe=i.tall&&Wr(Ut)<3.6&&Wr(ee*ce-i.o)<2.8?.36*aa((3.6-Wr(Ut))/1.2):Je.over&&Ut>-3.4&&Ut<2.8&&Wr(ee*ce-i.o)<1.7?.42*aa((Ut+3.4)/1.6):0;Q.v+=((oe-Q.sq)*260-Q.v*11)*Ne,Q.sq+=Q.v*Ne;let Ce=lo(Q.sq,-.25,.5),Pe=a+.45*Si(le*.75+.6)*(le?1:0),N=.16*Er(0,Si(Me-le*.8))*Oe+U*.3*Wr(Si(Je.t*13-le*.7));Q.x=K,Q.y=N,Q.z=Pe,te.set(q*(1+Ce*.55),q*(1-Ce),q*(1+Ce*.55)),Q.row?Q.row.setMatrixAt(Q.at,ue.compose(D.set(K,N,Pe),u.setFromAxisAngle(He,-ee*Fs/2),te)):(J.position.set(K,N,Pe),J.scale.copy(te)),$.setMatrixAt(le,ue.compose(D.set(K-.35,.07,Pe-.2),u.identity(),te.set(le?2.5:2.9,1,le?2.4:2.8)))});for(let Q of[...X,$])Q.instanceMatrix.needsUpdate=!0;let z=aa((Ut+24)/12)*(Ut<6?1:0);J.rotation.y=-ee*Fs/2*(1-z)+-ee*Fs*.92*z,J.rotation.x=.1*Si(Te*2.3)*Oe,J.rotation.z=U*.25*Si(Je.t*12),!(!i.tall||Ut<-3||Ut>3||Je.t)&&(Je.t=.001,Vr())}let Mt=58,Rt=["#f58cc2","#5ea9ee","#ffb04a"].map(Ne=>Wt(zr(e.flutter,"flutter",Ne))),Ye=Wt(e.flutterBody),we=[0,1,2].map(Ne=>{let Te=new It,ke=[0,1].map(()=>T(Rt[Ne%3],v,Te));return T(Ye,v,Te),Te.rotation.order="YXZ",p.add(Te),ke[0].position.x=.05,ke[1].position.x=-.05,{g:Te,w:ke,shade:m(.6)}}),Re=(Ne,Te)=>{let ke=Si(Ne*91.7+Te*47.3)*9301.7;return ke-N2(ke)};function rt(Ne,Te){let ke=i.mode==="title"||i.back?130:8,tt=Math.ceil((i.s-ke)/Mt),ee=pt.uWet.value>0;we.forEach((Ut,Yt)=>{let en=tt+((Yt-tt)%3+3)%3,$e=(en%11+11)%11,Ve=en*Mt;if(Ut.g.visible=Ut.shade.visible=!ee&&Wr(Ve-i.s)<c(),!Ut.g.visible)return;let Me=Te*.7+$e*2,Oe=en%2?1:-1,U=_n(Ve)+Oe*(8.6+1.2*Re($e,1))+1.7*Si(Me),a=3.4+1.6*Re($e,2)+.7*Si(Me*2.1)+.12*Si(Te*15+Yt),fe=-Ve+1.7*X1(Me*.8),z=.95*Wr(Si(Te*8.5+Yt*1.3))+.12;Ut.g.position.set(U,a,fe),Ut.g.rotation.set(.5,Me*.6+$e,.2*Si(Me)),Ut.g.scale.setScalar(1.15),Ut.w[0].rotation.z=z,Ut.w[1].rotation.z=Fs-z,Ut.shade.position.set(U-Yn[0]*a*.6,.07,fe-Yn[2]*a*.6),Ut.shade.scale.set(1.5,1,1.5)})}return{root:p,step(Ne,Te){let ke=F(Ne,Te);St(Ne,Te),rt(Ne,Te),Iu(ke)},fresh(){L=Je=null,Iu(0)},solids(Ne){M.visible&&L&&i.mode!=="title"&&Ne(w.x,w.z,1.6,w.y-1.1,w.y+1.1,()=>{w.y=Er(1.2,w.y-.7)},null),H.visible&&re.forEach((Te,ke)=>Ne(Te.x,Te.z,ke?.9:1.02,Te.y,Te.y+(ke?1.66:2.32)*(1-lo(Te.sq,-.2,.4)),_t,Te))},hungry(Ne){let Te=L&&!L.how&&!g.has(L.b)&&M.visible?L.b:null,ke=Te?(Te.at-i.run-E)/Er(i.speed,4):9;return ke<Ne&&ke>.12?Te:null},feed(Ne){L.how="fed",L.t=0,L.wait=Ne},mouth(Ne){return Ne.set(w.x,w.y-.5,w.z)},shift(Ne){w.z+=Ne},drift(Ne){return Ra.forEach((Te,ke)=>{let tt=Te.at-i.run;tt<34&&tt>-5&&(Ne=i.plan.grub===ke?lo(Ne,-1,0)*Te.dir:Te.dir*5.6)}),tc.forEach(Te=>{let ke=Te.at-i.run;ke<24&&ke>-3&&(Ne=0)}),Ne},showAll(Ne){for(let Te of p.children)Te.visible=Ne},test:{get fly(){return L},get walk(){return Je},bee:M,parts:re,p:w}}}var{min:bc,max:yr,abs:rr,sin:Ti,cos:la,exp:Z1,floor:J1,atan2:U2,PI:El,random:_s,hypot:O2}=Math,wc=dn*2+Fr,ua=(n,e,t)=>n<e?e:n>t?t:n,ca=(n,e,t)=>n+(e-n)*t,To=(n,e)=>1-Z1(-n*e),Ao=n=>(n=ua(n,0,1),n*n*(3-2*n)),Tl=(n=0,e=0,t=0)=>new de(n,e,t),K1=2.1;function F2({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:c,Z:l,seen:h,camera:y,next:g,onward:p,met:x}){let v=new It;n.add(v);let T=wt({lump:.42,freq:.55,round:!0}),f=wt({lump:.5,freq:.13,round:!0}),m=(xe,Be,Ee)=>{let Ae=new xt(typeof xe=="string"?Wt(e[xe]):xe,Be);return typeof xe=="string"&&(Ae.name=xe),Ae.frustumCulled=!1,Ee.add(Ae),Ae},_=new Yi(1,1);_.rotateX(-El/2);let E=(xe,Be,Ee,Ae=v)=>{let ft=new xs(xe,Be,Ee);return ft.frustumCulled=!1,Ae.add(ft),ft},M=xe=>{let Be=Jl[xe],Ee=12,Ae=new Yi(Be*2,Be*2,Ee,Ee),ft=Object.keys(Jl).indexOf(xe),bt=Ae.attributes.uv;Ae.rotateX(-El/2);for(let qe=0;qe<bt.count;qe++)bt.setXY(qe,(ft%4+bt.getX(qe))/4,(3-J1(ft/4)+bt.getY(qe))/4);let Ot=m(Ae,xi(i,.6),v);return Ot.position.y=.06,Ot.renderOrder=-4,Ot},A=new $n,S=new oi,d=new Ts,w=Tl(),D=Tl(),R=Tl(),C=()=>r.mode==="collect",k=(xe,Be)=>{let Ee=Ti(xe*91.7+Be*47.3)*9301.7;return Ee-J1(Ee)},L=(xe,Be,Ee,Ae,ft,bt,Ot=0,qe=0,tn=0)=>xe.setMatrixAt(Be,A.compose(D.set(Ee,Ae,ft),S.setFromEuler(d.set(Ot,qe,tn)),w.set(bt,bt,bt))),I=44,F=["#46a04a","#7dc84c"].map(xe=>E(Wt(zr(e.jungleLeafFar,"jungle",xe)),T,I/2)),Y=Array.from({length:I},()=>({t:9,life:1}));function B(xe,Be,Ee,Ae,ft,bt,Ot=0){for(let qe of Y){if(!xe)break;if(qe.t<qe.life)continue;xe--;let tn=_s()*6.283;Object.assign(qe,{t:0,life:1.1+_s()*.8,x:Be+(_s()-.5)*ft,y:Ee+(_s()-.5)*ft*.6,z:Ae+(_s()-.5)*2,vx:la(tn)*bt,vy:bt*(.3+_s()*.7),vz:Ti(tn)*bt+Ot,r:_s()*6,w:(_s()-.5)*12,k:.32+_s()*.3,fall:Ot?1.5:7})}}function q(xe){let Be=[0,0];Y.forEach((Ee,Ae)=>{if(Ee.t+=xe,Ee.t>=Ee.life)return;Ee.vy-=Ee.fall*xe,Ee.vx*=Z1(-.8*xe),Ee.x+=Ee.vx*xe,Ee.y=yr(.1,Ee.y+Ee.vy*xe),Ee.z+=Ee.vz*xe,Ee.r+=Ee.w*xe;let ft=Ae%2;L(F[ft],Be[ft]++,Ee.x,Ee.y,Ee.z,Ee.k*bc(1,Ee.t*8,(Ee.life-Ee.t)*4),Ee.r,Ee.r*.7,Ee.r*.4)}),F.forEach((Ee,Ae)=>{Ee.count=Be[Ae],Ee.visible=Be[Ae]>0,Ee.instanceMatrix.needsUpdate=!0})}let H={p:0,swell:0,wind:0},P=null;function J(xe){let Be=H.p%1;H.p+=xe/6.8;let Ee=H.p%1,Ae=Ee<.42?Ao(Ee/.42):1-Ao((Ee-.5)/.42),ft=wc-r.run,bt=r.mode==="title"?.35:Ao((170-ft)/95),Ot=r.mode==="title"?.35:.35+.65*Ao((190-ft)/150);!(P&&P.big>0)&&Me.wake<.2&&(Ee<Be&&Ip(!0,Ot),Be<.5&&Ee>=.5&&Ip(!1,Ot));let qe=P?P.big:0;H.swell+=(qe-H.swell)*To(qe>H.swell?3:9,xe),H.wind+=((P?P.wind:0)-H.wind)*To(P&&P.wind>0?14:3,xe),pt.uHeave.value.set((.75+1.75*Ae)*(1-.8*bt)+1.5*H.swell,0,.0028,H.wind*(1+.13*Ti(pt.uTime.value*11)))}let V=1.12,X=-1.7,$=(xe,Be)=>{let Ee=new It,Ae=new It;v.add(Ee),Ee.scale.setScalar(xe),Ee.add(Ae);let ft=(zn,vn)=>m(Wt(Be?Be(e[zn]):e[zn]),T,vn),bt=[ft("walker",Ae)],Ot=[ft("walkerFar",Ae)],qe=new It;qe.position.set(0,2.9,.93),Ae.add(qe);let tn=m("walkerEyes",T,qe),Kt=m("walkerLids",T,qe),bn=m("walkerLidsFar",T,qe),Et=[-.5,.5].map(zn=>{let vn=m("walkerLeg",T,Ee);return vn.position.x=zn,vn}),$t=[-1,1].map(zn=>{let vn=new It;return Ae.add(vn),bt.push(ft("walkerArm",vn)),Ot.push(ft("walkerArmFar",vn)),vn.position.set(zn*.82,2.95,.15),vn.rotation.y=zn<0?El:0,vn});return{g:Ee,body:Ae,eyes:tn,lids:Kt,lids2:bn,legs:Et,arms:$t,whole:bt,rough:Ot,size:xe,shade:M("walker"),up:0,vu:0,eye:0,raise:[0,0]}},re=xe=>{let Be=xe.col.slice();for(let Ee=0;Ee<Be.length;Ee+=4){let[Ae,ft,bt]=[Be[Ee],Be[Ee+1],Be[Ee+2]];if(ft>Ae*1.15&&ft>110){let Ot=ua((Ae-40)/75,0,1);Be[Ee]=ca(214,255,Ot),Be[Ee+1]=ca(96,146,Ot),Be[Ee+2]=ca(190,214,Ot)}}return{...xe,col:Be}},ue=$(V,null),u=$(.52,re),te=null,He=new It,Je=wt({lump:.5,freq:.62,glow:.1});v.add(He),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([xe,Be,Ee],Ae)=>{let ft=m(s.coin,Je,He);ft.position.set(xe,Be,Ee),ft.rotation.z=[0,.35,-.35][Ae]});let Ze=0;function _t(xe,Be,Ee,Ae,ft,bt,Ot,qe,tn,Kt,bn){xe.vu+=(((qe?1:0)-xe.up)*150-xe.vu*11)*tn,xe.up+=xe.vu*tn,xe.eye+=((qe?1:0)-xe.eye)*To(11,tn);let Et=ua(xe.vu*.035,-.12,.12),$t=Ti(Kt*.9+xe.size*9)>.988;xe.g.position.set(Be,Ae,Ee),xe.g.rotation.y=ft,xe.body.position.y=xe.up+.1*rr(Ti(Ot))*bt,xe.body.rotation.z=.09*Ti(Ot)*bt+.02*Ti(Kt*1.1),xe.body.scale.set(1-Et*.5,1+Et,1-Et*.5),xe.eyes.visible=xe.eye>.15&&!$t,xe.eyes.scale.set(1,yr(.12,xe.eye),1),xe.lids2.visible=!xe.eyes.visible&&xe.far,xe.lids.visible=!xe.eyes.visible&&!xe.far;for(let zn of xe.whole)zn.visible=!xe.far;for(let zn of xe.rough)zn.visible=xe.far;xe.legs.forEach((zn,vn)=>{let Nn=Ot+vn*El;zn.position.y=xe.up+yr(0,la(Nn))*.22*bt,zn.rotation.x=Ti(Nn)*.55*bt,zn.visible=xe.up>.05}),xe.arms.forEach((zn,vn)=>{let Nn=bn&&bn[0]===(vn?1:-1)?bn[1]:0;xe.raise[vn]+=(Nn-xe.raise[vn])*To(12,tn),zn.rotation.z=-1.25+.25*Ti(Ot+vn*El)*bt+xe.raise[vn]}),xe.shade.position.set(Be,.06,Ee),xe.shade.scale.setScalar(xe.size*(1-bc(.5,Ae*.08)))}function St(xe,Be){let Ee=r.mode==="title"?null:g(ic,26),Ae=!!Ee&&rr(Ee.at-r.run)<h();for(let ve of[ue,u])ve.g.visible=ve.shade.visible=Ae;if(!Ae){te=null,Ze=0,He.visible=!1;return}if(!te||te.g!==Ee){te={g:Ee,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let ve of[ue,u])ve.up=ve.vu=ve.eye=0}let ft=Ee.dir,bt=(r.run-Ee.at)*r.f,Ot=-bt/yr(r.speed,4),qe=bt>-54||te.said;qe&&!te.said&&(te.said=!0,k1()),te.f!==r.f&&!(r.turn>0)&&(te.f=r.f,rr(bt)>7&&(te.how=null,te.five=!1));let tn=0;te.how==="bump"?tn=ua((te.aside-te.o)*9,-15,15):ue.up>.8&&(tn=r.f<0||bt>6?te.o<12.5?2.4:0:bt<-6.5?ua((X-te.o)/yr(Ot-.6,.15),0,3.6):0),te.o+=tn*xe,te.stride+=(2+bc(9,rr(tn))*2.2)*xe*(rr(tn)>.05?1:0);let Kt=ft*r.o,bn=Kt>te.o+2.3||Kt<te.o-5.6,Et=p()&&!r.tall&&(!x.has(Ee)||te.five);te.calm=yr(0,(te.calm||0)-xe),!te.how&&bt>-5&&(te.how="pass",bn&&Et&&!te.five&&o.count("dodge")),!C()&&te.how==="pass"&&bn&&Et&&!te.five&&bt<-1&&(te.five=!0,x.add(Ee)),qe&&!r.sky&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([ve,Se,Ie])=>{let At=Kt-(te.o+ve),zt=-3.6-Se*r.f-(r.tall?.6:0),Dt=At<0?-1:1;if(!(rr(At)>=Ie||te.y>2||bt<zt||bt>2.4)){if(bt>-1.6){r.o+=ft*Dt*(Ie-rr(At))*To(16,xe),r.vo*ft*Dt<0&&(r.vo=0);return}te.calm>0||(te.calm=.7,te.how="bump",te.five=!1,te.aside=r.f<0?yr(te.o,Kt+8):bc(te.o-2,Kt-4.6),te.vy=7.5,ue.vu-=7,u.vu-=7,o.bump(),B(16,c(Ee.at)+ft*te.o,4.6,l(Ee.at)+1.5*r.f,4,4),x.has(Ee)||o.spill(),x.add(Ee),Vr(),o.count("bump"))}}),(te.vy||te.y>0)&&(te.vy-=25*xe,te.y+=te.vy*xe,te.y<=0&&(te.y=te.vy=0,ue.vu-=5,u.vu-=5,Ps())),te.five&&!te.done&&bt>-.8&&(te.done=!0,o.hand(R),B(9,R.x,R.y,R.z,.8,3.4),Mf(),o.treat(He.position,3),o.party(1.1),o.count("five"),ue.vu+=6,u.vu+=7),ue.far=u.far=rr(bt)>58;let $t=ua(rr(tn),0,1),zn=Ao((bt+26)/16)*(bt<5?1:0),vn=ft*ca(.95,.12,zn)*($t||zn?1:.3),Nn=qe&&ue.up>.6&&bt<1.6&&!r.tall&&p()&&te.how!=="bump",Tn=Nn?[ft,te.five&&bt>-3.4?.36:1.15+.12*Ti(Be*8)]:bt>0&&bt<14?[ft,1.7+.35*Ti(Be*9)]:null,Vt=c(Ee.at)+ft*te.o,pn=l(Ee.at);_t(ue,Vt,pn,te.y,vn,$t,te.stride,qe,xe,Be,Tn);let Pt=Nn&&!te.done&&(te.five||!x.has(Ee));if(Ze+=((Pt?1:0)-Ze)*To(Pt?9:30,xe),He.visible=Ze>.03,He.visible){let ve=ue.arms[ft>0?1:0];ve.updateWorldMatrix(!0,!1),ve.localToWorld(He.position.set(2,1.25,0)),He.position.y+=.35,He.position.z+=.65,He.rotation.set(0,.5*Ti(Be*2.2),.05*Ti(Be*3)),He.scale.setScalar(1.5*Ze)}let O=te.o-3.5,se=te.o>-10.9?$t:0;_t(u,c(Ee.at)+ft*O,pn+1.1,te.y*.8+.22*rr(Ti(te.stride*1.9))*se,vn,se,te.stride*1.9,qe&&bt>-48,xe,Be+1,bt>-20&&bt<14?[ft,1.6+.4*Ti(Be*11)]:null)}let Mt=xe=>{xe.vu-=7,B(5,xe.g.position.x,4.6*xe.size,xe.g.position.z+1,3*xe.size,3)},Rt=Array.from({length:9},()=>({x:0,y:0,z:0})),Ye=[Tl(),Tl(),Tl(),Tl()],we=new It;v.add(we),m("crocTail",wt({lump:.5,freq:.3,round:!0,neck:Ye}),we);let Re=9,rt=E(_,xi(t,.62),Re);rt.renderOrder=-3;let Ne=17.5,Te=null,ke=Tl();function tt(xe,Be){let Ee=r.mode==="title"?null:g(sc,26),Ae=!!Ee&&rr(Ee.at-r.run)<h();if(we.visible=rt.visible=Ae,!Ae){Te=null;return}(!Te||Te.q!==Ee)&&(Te={q:Ee,how:null,phi:1.1,h:1.2,jump:!1,n:0});let ft=Ee.side,bt=(r.run-Ee.at)*r.f,Ot=-bt/yr(r.speed,4),qe=p()&&!Te.how&&!x.has(Ee),tn=.55,Kt=17.8;Te.jump&&qe&&o.hang(Ot);let bn=(Te.how?-1:1)*(1.1+.1*Ti(Be*1.3)),Et=1.1+.45*Ti(Be*1.9),$t=4,zn=3.2,vn=ft*r.o>-1.7;if(qe&&Ot<3.6&&Ot>tn){let pn=(3.6-Ot)*2.75;bn=1-.42*(.5-.5*la(pn)),Et=5+.5*Ti(pn),zn=6.4,$t=7;let Pt=J1(pn/El);Pt>Te.n&&(Te.n=Pt,Pt%2&&Pp(.5))}else if((qe||Te.how)&&Ot<=tn&&Ot>-tn){Te.sung||(Te.sung=!0,Pp(1));let pn=(tn-Ot)/(2*tn);bn=ca(1,-1,Ao(pn)),Et=ca(4.4,r.tall?.9:C()&&(vn||Te.jump)?2.75:1.35,Ao(pn*2.6)),zn=4.6,$t=40}qe&&r.tall&&Ot<.36&&(Te.leap||(Te.leap=!0,o.hop(6.6))),qe&&Ot<.03&&(x.add(Ee),r.tall?Te.how="over":Te.jump?(Te.how="over",o.mateHead(R),o.treat(R.setY(R.y-1),3),o.party(1.2),o.count("over")):vn?(Te.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,Os(),za(),o.count("swish")):(Te.how="miss",o.count("missed")));let Nn=To($t,xe);Te.phi+=(bn-Te.phi)*Nn,Te.h+=(Et-Te.h)*Nn,Te.arch=(Te.arch??zn)+(zn-(Te.arch??zn))*To($t,xe);let Tn=Te.phi,Vt=.1*Ti(Be*2.1);we.position.set(c(Ee.at)+ft*Ne,0,l(Ee.at)),we.rotation.y=ft*El/2,Ye[0].set(0,-.2,0),Ye[1].set(ft*Ti(Tn*.35)*Kt*.3,Te.arch,-la(Tn*.35)*Kt*.3),Ye[2].set(ft*Ti(Tn*.75+Vt)*Kt*.72,Te.arch*.75+Te.h*.4,-la(Tn*.75+Vt)*Kt*.72),Ye[3].set(ft*Ti(Tn)*Kt,Te.h,-la(Tn)*Kt);for(let pn=0;pn<Re;pn++){let Pt=(pn+.5)/Re,O=1-Pt,se=Rt[pn];ke.set(0,0,0).addScaledVector(Ye[0],O*O*O).addScaledVector(Ye[1],3*O*O*Pt).addScaledVector(Ye[2],3*O*Pt*Pt).addScaledVector(Ye[3],Pt*Pt*Pt);let ve=we.position.x+ft*ke.z,Se=we.position.z-ft*ke.x,Ie=ke.y/Yn[1],At=ca(4.2,2,Pt)*(1+ke.y*.05);se.x=ve,se.y=ke.y,se.z=Se,rt.setMatrixAt(pn,A.compose(D.set(ve-Yn[0]*Ie*.6,.075,Se-Yn[2]*Ie*.6),S.identity(),w.set(At,1,At)))}rt.instanceMatrix.needsUpdate=!0}let ee=new It;v.add(ee);let Ut=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([xe,Be,Ee])=>{let Ae=m("curl",wt({lump:.4,freq:.6,round:!0,glow:.16}),ee);return Ae.position.set(xe,Be,0),Ae.scale.setScalar(Ee),Ae}),Yt=m(_,xi(t,.7),v);Yt.renderOrder=-3,Yt.position.y=.07;let en=m(s.hatBush,T,v),$e={t:9};function Ve(xe,Be){let Ee=r.mode==="title"?null:g(sf,24);if(en.visible=$e.t<2,en.visible){let Kt=$e.t+=xe,bn=bc(1,Kt/1.7);en.position.set($e.x+$e.s*4.5*bn,$e.y+5.5*Kt-2.2*Kt*Kt,$e.z+(4+9*Kt)*Kt),en.rotation.set(Kt*5,Kt*7,Kt*3),en.scale.setScalar(bc(1,(2-Kt)*4))}if(!Ee||rr(Ee.at-r.run)>110){P=null,ee.visible=Yt.visible=!1;return}(!P||P.q!==Ee)&&(P={q:Ee,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let Ae=P,ft=(Ee.at-r.run)/yr(r.speed,4);if(p()&&!Ae.how&&!x.has(Ee)){for(let[Kt,bn,Et]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])ft<bn&&Ae.n<Kt&&(Ae.n=Kt,Ae.big=Et,Ae.wind=-.35*Kt,D1(Kt));ft<1.55&&Ae.n===3&&(Ae.n=4,Ae.big=0,Ae.wind=1.5,Ae.t=0,r.quake=1,N1(),Pe.wake=3,Ae.lock=ua(r.o+r.vo*.15,-6,6)),Ae.n<4&&Ae.n>1&&_s()<xe*9*Ae.n&&B(1,c(r.run+8)+(_s()-.5)*22,2+_s()*4,l(r.run+4+_s()*16),1,.6,-13),Ae.n===4&&ft<.02&&(Ae.how=r.tall?"pass":rr(r.o-Ae.lock)>2.7?"miss":Ae.held?"held":"blown",x.add(Ee),Ae.how==="held"?(o.mateHead(R),o.treat(R.setY(R.y+.8),3),o.party(1.2),Vr(),o.count("held")):Ae.how==="blown"?(o.mateHead(R),r.shock=1.4,o.slow(5,.9),B(8,R.x,R.y,R.z,2,3),oa(),r.hat?(en.geometry=s[r.hat],Object.assign($e,{t:0,x:R.x,y:R.y,z:R.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!Ae.how&&Ae.n<4&&(Ae.n=0,Ae.big=Ae.wind=0);if(Ae.n===4&&(Ae.t+=xe,Ae.wind=1.5*Z1(-yr(0,Ae.t-.9)*2.4),Ae.t<1.5)){for(let Kt=0;Kt<2;Kt++)if(_s()<.55){let bn=34+_s()*14;B(1,c(r.run+bn)+(_s()-.5)*26,1+_s()*5,l(r.run+bn),1,1.2,30+_s()*10)}}let Ot=Ae.n===4?Ae.how?Ae.t0=(Ae.t0??0)-xe*34:ft*(yr(r.speed,4)+24):99;if(ee.visible=Yt.visible=Ae.n===4&&Ot>-22&&Ot<60&&Ae.lock!==null,!ee.visible)return;let qe=r.run+Ot,tn=bc(1,Ae.t*5);ee.position.set(c(qe)+Ae.lock,1.75+.15*Ti(Be*17),l(qe)),ee.scale.setScalar(1.25*tn),Ut.forEach((Kt,bn)=>{Kt.rotation.z=-Be*(9+bn*2)+bn}),Yt.position.x=ee.position.x,Yt.position.z=ee.position.z,Yt.scale.set(5*tn,1,3.4*tn),_s()<xe*26&&B(1,ee.position.x,1.6,ee.position.z,3,2,20)}let Me={wake:0,look:[0,0],lids:[.42,.42]},Oe=new It;v.add(Oe);let U=m("crocFace",f,Oe),a=m("crocFaceFar",f,Oe),fe=M("crocFace"),z=.46,Q=wt({lump:.18,freq:.3,round:!0,glow:.06}),le=["crocEye","crocLid","crocEyeFar","crocLidFar"].map(xe=>Wt(e[xe])),ce=[-5.1,5.1].map(xe=>{let Be=new It;Be.position.set(xe,6.7,-4.6),Oe.add(Be);let Ee=m("crocEye",Q,Be),Ae=m("crocLid",f,Be);return Ee.rotation.order="YXZ",{g:Be,ball:Ee,lid:Ae,open:0,v:0}}),K=E(Wt(e.zed),wt({lump:.4,freq:.6,round:!0,glow:.22}),3);function oe(xe,Be){let Ee=wc-r.run,Ae=r.mode!=="title"&&Ee<h();if(Oe.visible=fe.visible=K.visible=Ae,!Ae){Me.wake=0;return}let ft=c(wc),bt=l(wc)-s1,Ot=r.chestT||0,qe=r.stage;U.visible=Ee<90,a.visible=!U.visible;for(let Et of ce)Et.ball.geometry=le[U.visible?0:2],Et.lid.geometry=le[U.visible?1:3];Oe.position.set(ft,0,bt),fe.position.set(ft,.06,bt),Oe.scale.set(1,1+.018*Ti(H.p*2*El-.6),1);let tn=0,Kt=0;if(qe==="go")tn=Ee<46&&Ee>27?.34:0;else if(qe==="chest")tn=Ot>2&&Ot%4>2.9?.3:0;else if(qe==="open")tn=Ot<.8?0:1,Ot>2.05&&Ot<2.4&&(tn=0),Ot>.8&&Ot<.8+xe*1.5&&xc(),Ot>2.05&&Ot<2.05+xe*1.5&&Lp();else if(qe==="end"){let Et=(Ot+.6)%5;tn=Et>4.4&&Et<4.7?0:.85,Et>4.4&&Et-xe<=4.4&&Lp()}else qe==="leap"&&(tn=Ot<2.7?1:0,Kt=Ot<2.6?1:0);let bn=qe==="open"?Ot>.7:qe==="end"||qe==="leap"&&Ot<2.7;Me.wake+=((bn?1:0)-Me.wake)*To(5,xe),qe==="open"&&Ot>.6&&!Me.told&&(Me.told=!0,Pe.wake=6),qe==="go"&&(Me.told=!1),R.set(c(r.run)+r.o,1.6,l(r.run)),ce.forEach((Et,$t)=>{let zn=$t?tn:Kt;Et.v+=((zn-Et.open)*190-Et.v*22)*xe,Et.open+=Et.v*xe,Et.lid.rotation.x=ca(z,-.72,ua(Et.open,0,1.1));let vn=R.x-(ft+Et.g.position.x),Nn=R.y-6.7,Tn=R.z-(bt-4.6),Vt=ua(U2(vn,Tn),-.45,.45),pn=ua(-U2(Nn,O2(vn,Tn)),-.2,.26),Pt=To(6,xe);Et.ball.rotation.y+=(Vt-Et.ball.rotation.y)*Pt,Et.ball.rotation.x+=(pn-Et.ball.rotation.x)*Pt});for(let Et=0;Et<3;Et++){let $t=(Be/5.4+Et/3)%1,zn=Ao($t*5)*Ao((1-$t)*4)*(1-Me.wake)*(.8+1.7*$t);L(K,Et,ft+8.6+3.2*$t+.7*Ti($t*9+Et),9.4+9*$t,bt-3+2*$t,zn,0,.25*Ti(Be+Et),.22*Ti(Be*1.4+Et*2))}K.instanceMatrix.needsUpdate=!0}let Ce=wt({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),Pe={wake:0,next:9,flick:0},N=new It;v.add(N);let ge=["moonCat","moonShut","moonOpen","moonTail"].map(xe=>{let Be=m(xe,Ce,N);return Be.renderOrder=-9.5,Be}),[,De,Ue,Xe]=ge;Xe.position.set(2.7,-4,-.6);let Qe=[.05,.088,4.9],ht=[-1.925,.034,3.3];N.rotation.order="YXZ";function We(xe,Be){N.visible=pt.uStorm.value<.3&&!pt.uMist.value,pt.uMoon.value=N.visible?1:0;let[Ee,Ae,ft]=r.mode==="title"?ht:Qe;R.set(Ti(Ee)*la(Ae),Ti(Ae),-la(Ee)*la(Ae)),pt.uSunDir.value.copy(R),N.position.copy(y.position).addScaledVector(R,300),N.rotation.set(Ae,-Ee,0),N.scale.setScalar(ft),Pe.wake=yr(0,Pe.wake-xe),(Pe.next-=xe)<0&&(Pe.next=13+_s()*10,Pe.wake=yr(Pe.wake,1.8));let bt=Pe.wake>0;Pe.flick+=((bt?1:0)-Pe.flick)*To(4,xe),Ue.visible=bt,De.visible=!bt,Xe.rotation.z=.16*Pe.flick*Ti(Be*2.6)}let qt=24,yt=3.4,at=E(Wt(e.crumbFar),wt({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),qt);function Ht(xe){if(at.visible=pt.uWet.value===0,!at.visible)return;let Be=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/yt);for(let Ee=0;Ee<qt;Ee++){let Ae=Be+((Ee-Be)%qt+qt)%qt,ft=(Ae%141+141)%141,bt=Ae*yt,Ot=xe*(.5+.3*k(ft,3))+ft,qe=_n(bt)+(ft%2?1:-1)*(6.4+5*k(ft,1))+1.3*Ti(Ot),tn=Ao((rr(bt-r.s)<72?72-rr(bt-r.s):0)/14)*Ao((O2(qe-y.position.x,-bt-y.position.z)-4)/4);L(at,Ee,qe,1.2+2.6*k(ft,2)+.6*Ti(Ot*1.7),-bt+1.2*la(Ot*.9),(.2+.09*Ti(xe*2.2+ft*2))*tn)}at.instanceMatrix.needsUpdate=!0}function un(){if(!p()||r.stage!=="go"||!C()||r.tall)return null;let xe=yr(r.speed,4);if(Te&&!Te.how&&!Te.jump&&!x.has(Te.q)&&we.visible){let Be=(Te.q.at-r.run)/xe;if(Be<1.7&&Be>.08&&Te.q.side*r.o>-2.4)return{kind:"jump",tb:Be}}if(P&&!P.how&&!P.held&&!x.has(P.q)&&P.n>2)return{kind:"hold"};if(te&&!te.how&&!te.five&&!x.has(te.g)){let Be=r.run-te.g.at,Ee=-Be/xe;if(Ee<2.2&&Ee>.1&&te.g.dir*r.o>te.o+2.3)return{kind:"five"}}return null}function Dn(){let xe=un();return xe?(o.count("fed"),xe.kind==="jump"?(Te.jump=!0,o.leap(yr(0,xe.tb-.45)),"jump"):xe.kind==="hold"?(P.held=!0,Ml(),"hold"):(te.five=!0,x.add(te.g),wf(),"five")):!1}return{root:v,step(xe,Be){J(xe),St(xe,Be),tt(xe,Be),Ve(xe,Be),oe(xe,Be),We(xe,Be),Ht(Be),q(xe)},fresh(){te=Te=P=null,$e.t=9,en.visible=!1;for(let xe of Y)xe.t=9;for(let xe of ce)xe.open=xe.v=0;Me.wake=0,Pe.wake=0,H.swell=H.wind=0,v.visible=r.place===2,r.place!==2&&(pt.uHeave.value.set(0,0,0,0),pt.uSunDir.value.copy(jl),pt.uMoon.value=0)},solids(xe){if(te)for(let Be of[ue,u])Be.up>.3&&xe(Be.g.position.x,Be.g.position.z,Be===ue?1.28:.72,Be.g.position.y,Be.g.position.y+5.6*Be.size,Mt,Be,!0);if(Oe.visible&&wc-r.run<40)for(let Be of[-5,-2.5,0,2.5,5])xe(c(wc-1.3)+Be,l(wc-1.3),2.2,0,3.2,null,null,!0)},whip(xe){if(!Te||Te.how&&rr(Te.phi)>.98)return null;for(let Be=1;Be<Re;Be++){let Ee=Rt[Be-1],Ae=Rt[Be];if((Ee.x-xe)*(Ae.x-xe)>0)continue;let ft=(xe-Ee.x)/(Ae.x-Ee.x||1);return{z:ca(Ee.z,Ae.z,ft),y:ca(Ee.y,Ae.y,ft)}}return null},shift(xe){for(let Be of Y)Be.z+=xe;$e.z+=xe},meal:un,press:Dn,get five(){let xe=un();return xe&&xe.kind==="five"||te&&te.five&&r.run-te.g.at<.8?-te.g.dir:0},get holding(){return!!P&&P.held&&!P.how},drift(xe){return ic.forEach(Be=>{let Ee=Be.at-r.run;Ee<36&&Ee>-5&&(xe=Be.dir*1.5)}),sc.forEach(Be=>{let Ee=Be.at-r.run;Ee<32&&Ee>-4&&(xe=Be.side*1.2)}),sf.forEach(Be=>{let Ee=Be.at-r.run;Ee<30&&Ee>-4&&(xe=0)}),xe},coinAt(xe){let Be=ic.find(Ae=>xe>Ae.at-28&&xe<Ae.at+10);if(Be)return Be.dir*3.6;let Ee=sc.find(Ae=>xe>Ae.at-28&&xe<Ae.at+9);return Ee?-Ee.side*3.6:0},showAll(xe){for(let Be of v.children)Be.visible=xe;xe&&(v.visible=Ue.visible=De.visible=!0)},test:{get walk(){return te},get lash(){return Te},get blow(){return P},face:Me,moon:Pe,mum:ue,kid:u,tail:we,head:Oe,eyes:ce,cat:N,lungs:H,leaves:Y,puff:ee,hat:en}}}var{min:Ls,max:Tr,abs:gn,sin:cn,cos:Wi,exp:Wa,floor:Nu,atan2:Ro,PI:Ai,random:di,hypot:zp}=Math,Ha=2*Ai,GT=dn*2+Fr,qr=(n,e,t)=>n<e?e:n>t?t:n,j1=(n,e,t)=>n+(e-n)*t,Co=(n,e)=>1-Wa(-n*e),Va=n=>(n=qr(n,0,1),n*n*(3-2*n)),ku=(n=0,e=0,t=0)=>new de(n,e,t),z2=1.12;function B2({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:c,Z:l,seen:h,camera:y,onward:g,met:p}){let x=new It;n.add(x),x.visible=!1;let v=wt({lump:.42,freq:.55,round:!0}),T=wt({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),f=wt({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),m=wt({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),_=wt({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),E=(j,me,ne=x)=>{let Ge=new xt(typeof j=="string"?Wt(e[j]):j,me);return typeof j=="string"&&(Ge.name=j),Ge.frustumCulled=!1,ne.add(Ge),Ge},M=[],A=j=>(j.geometry.boundingSphere.radius+=18,M.push(j),j),S=(j=x)=>{let me=new It;return j.add(me),me},d=new Yi(1,1);d.rotateX(-Ai/2);let w=(j,me,ne)=>{let Ge=new xs(typeof j=="string"?Wt(e[j]):j,me,ne);return Ge.frustumCulled=!1,Ge.instanceMatrix.setUsage(Ma),x.add(Ge),Ge},D=Object.keys(Zl),R=Math.max(4,Math.ceil(D.length/4)),C=(j,me=1)=>{let ne=Zl[j]*me,Ge=12,he=new Yi(ne*2,ne*2,Ge,Ge),gt=D.indexOf(j),ot=he.attributes.uv;he.rotateX(-Ai/2);for(let Ct=0;Ct<ot.count;Ct++)ot.setXY(Ct,(gt%4+ot.getX(Ct))/4,(R-1-Nu(gt/4)+ot.getY(Ct))/R);let be=E(he,xi(i,.6));return be.position.y=.06,be.renderOrder=-4,be},k=new $n,L=new oi,I=new Ts(0,0,0,"YXZ"),F=ku(),Y=ku(),B=ku(),q=()=>r.mode==="collect",H=(j,me)=>{let ne=cn(j*91.7+me*47.3)*9301.7;return ne-Nu(ne)},P=(j,me,ne,Ge,he,gt,ot=gt,be=gt,Ct=0,Jt=0,hn=0)=>j.setMatrixAt(me,k.compose(Y.set(ne,Ge,he),L.setFromEuler(I.set(Ct,Jt,hn)),F.set(gt,ot,be))),J=j=>j.lane&&dt.on?Kl(j.at,j.lane):c(j.at),V=j=>!j.lane||j.lane===dt.lane,X=()=>r.mode!=="title",$=()=>r.tall&&r.car!=="dino",re=(j,me)=>{let ne=j.filter(V);return r.back?ne.findLast(Ge=>Ge.at<r.run+me):ne.find(Ge=>r.run<Ge.at+me)},ue=j=>j.reduce((me,ne)=>!me||gn(ne.at-r.run)<gn(me.at-r.run)?ne:me,null),u=()=>Tr(r.speed,4),te=j=>X()&&gn(j-r.run)<h(),He=60,Je=w("woolTuft",v,He),Ze=Array.from({length:He},()=>({t:9,life:1}));function _t(j,me,ne,Ge,he,gt,ot=0){for(let be of Ze){if(!j)break;if(be.t<be.life)continue;j--;let Ct=di()*Ha;Object.assign(be,{t:0,life:1.3+di()*1,x:me+(di()-.5)*he,y:ne+(di()-.5)*he*.5,z:Ge+(di()-.5)*he,vx:Wi(Ct)*gt,vy:gt*(.3+di()*.7),vz:cn(Ct)*gt+ot,r:di()*6,w:(di()-.5)*7,k:.5+di()*.55})}}function St(j){let me=0;for(let ne of Ze)ne.t+=j,!(ne.t>=ne.life)&&(ne.vy-=5*j,ne.vx*=Wa(-.9*j),ne.x+=ne.vx*j,ne.y=Tr(.15,ne.y+ne.vy*j),ne.z+=ne.vz*j,ne.r+=ne.w*j,P(Je,me++,ne.x,ne.y,ne.z,ne.k*Ls(1,ne.t*8,(ne.life-ne.t)*4,Tr(0,zp(ne.x-y.position.x,ne.z-y.position.z)-1.5)/4),void 0,void 0,ne.r,ne.r*.7,ne.r*.4));Je.count=me,Je.visible=me>0,Je.instanceMatrix.needsUpdate=!0}let Mt=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([j,me])=>Object.assign(w(j,v,me),{name:"sheep"})),Rt=w(d,xi(t,.62),60),Ye=[0,0,0,0],we=0;Rt.renderOrder=-3;let Re=(j,me,ne,Ge,{pitch:he=0,k:gt=1,squash:ot=0,fine:be=!1,top:Ct=0}={})=>{let Jt=zp(j-y.position.x,ne-y.position.z),hn=be?0:Jt<36?1:Jt<105?2:3,Wn=Mt[hn];if(Ye[hn]<Wn.instanceMatrix.count&&P(Wn,Ye[hn]++,j,me,ne,gt*(1+ot*.5),gt*(1-ot),gt*(1+ot*.5),he,Ge),Ct||we>=60||Jt>170)return;let Un=Tr(0,me)/Yn[1]*.7,mi=(2.5+me*.12)*gt;P(Rt,we++,j-Yn[0]*Un,.05,ne-Yn[2]*Un,mi,1,mi)},rt=19,Ne={said:0,next:0,moo:8};function Te(j,me){Ne.next-=j,Ne.moo-=j,Ne.moo<0&&X()&&(Ne.moo=14+di()*14,gc(.9+di()*.25,.35+di()*.3));let ne=X()?r.run:r.s,Ge=X()&&!r.back?24:150,he=Math.ceil((ne-(r.back?280:Ge))/rt),gt=Nu((ne+(r.back?24:X()?285:60))/rt);for(let ot=he;ot<=gt&&ot<he+24;ot++){let be=ot*rt+6*H(ot,1),Ct=dt.on?Jn(be):0,Jt=Ct?ot%2?1:-1:0,hn=Jt&&Ct<26?Jt:H(ot,2)<.5?-1:1,Wn=Jt*Ct+hn*(10.3+.7*H(ot,3));if(H(ot,5)<.22||_p(be,Wn)||X()&&be>GT-20)continue;let Un=li(be)+Wn,mi=X()?l(be):-be,kn=be-ne,ni=gn(kn)<24&&(!Jt||Jt===dt.lane||!dt.lane),ei=ni?Va((24-gn(kn))/8):0,xn=me*8.5+ot*2,_i=gn(cn(xn))*ei*.95,ji=Ro(-(c(r.run)+r.o-Un),-(-r.s-mi)),Ms=H(ot,4)*Ha;Re(Un,_i,mi,Ms+Ro(cn(ji-Ms),Wi(ji-Ms))*ei,{k:1.08,pitch:.16*Wi(xn)*ei,squash:.1*ei*(gn(cn(xn))<.25?1:-.4)}),ni&&Ne.said!==ot&&Ne.next<0&&kn<16&&X()&&(Ne.said=ot,Ne.next=6+di()*6,sr(.9+.35*H(ot,6),.5))}}let ke=[["lamb",6],["lambFar",8],["lambDot",10]].map(([j,me])=>Object.assign(w(j,v,me),{name:"lamb"})),tt=[0,0,0],ee=[],Ut=0,Yt=()=>{let j=[];for(let me of h1)di()<.22&&!j.some(ne=>gn(ne.at-me.at)<18&&gn(ne.u-me.u)<14)&&j.push(me);ee=j.map((me,ne)=>({q:me,a:di()*Ha,v:0,k:di()*7,kids:[0,1].map(Ge=>({j:Ge,x:0,z:0,yaw:0,step:di(),hop:0}))}))};function en(j,me){if(tt.fill(0),Ut-=j,X())for(let ne of ee){let{q:Ge}=ne,he=Ge.at-r.run;if(!te(Ge.at)||!!Ge.split!==dt.on)continue;let gt=li(Ge.at)+Ge.u,ot=l(Ge.at),be=Math.sign(Ge.u-(Ge.split?Math.sign(Ge.u)*Jn(Ge.at):0))||1,Ct=gn(he)<34;ne.k=(ne.k+j)%7.5;let Jt=ne.k<4.4;ne.v+=((Jt?4.1:0)-ne.v)*Co(Jt?3:2.2,j),ne.a+=ne.v/1.55*j,Re(gt+be*3.3,0,ot-.4,be*1.2+.3*cn(me*.4+Ge.at),{k:1.05}),Ct&&Ut<0&&!Jt&&(Ut=5+di()*5,sr(1.75,.34),sr(1.9,.26,.35));for(let hn of ne.kids){let Wn=ne.a-hn.j*1.05,Un=Ls(1,ne.v/2.4),mi=gt+1.55*Wi(Wn),kn=ot+1.75*cn(Wn),ni=Ro(-(c(r.run)+r.o-mi),-(-r.s-kn)),ei=Un>.35?Ro(1.55*cn(Wn),-1.75*Wi(Wn)):ni;hn.yaw+=Ro(cn(ei-hn.yaw),Wi(ei-hn.yaw))*Co(9,j),hn.step+=j*(Un>.35?2.5:1.9);let xn=hn.step%1,_i=Un>.35||cn(me*.9+hn.j*2.4+Ge.at)>.1?1:0;hn.hop+=(_i-hn.hop)*Co(6,j);let ji=4*xn*(1-xn)*hn.hop,Ms=ji*(Un>.35?.42:.62),st=hn.hop*(Un>.35?.42:.1)*Wi(xn*Ai),Do=.13*hn.hop*Wa(-xn*9),No=zp(mi-y.position.x,kn-y.position.z),ko=No<34?0:No<90?1:2,Xr=ke[ko];tt[ko]<Xr.instanceMatrix.count&&P(Xr,tt[ko]++,mi,Ms,kn,1+Do*.5,1-Do,1+Do*.5,st,hn.yaw+(hn.j&&_i&&Un<.35?.5*cn(me*1.9):0)),we<60&&No<150&&P(Rt,we++,mi-Yn[0]*Ms,.05,kn-Yn[2]*Ms,1.35,1,1.35)}}ke.forEach((ne,Ge)=>{ne.count=tt[Ge],ne.visible=tt[Ge]>0,ne.instanceMatrix.needsUpdate=!0})}let $e=A(E("welcome",T)),Ve=C("welcome"),Me=A(E("signpost",T)),Oe=C("signpost",1.25);Me.scale.setScalar(1.25);function U(j){if($e.visible=Ve.visible=te(Mo),$e.visible){let me=li(Mo),ne=l(Mo),Ge=Va((26-gn(Mo-r.run))/10);$e.position.set(me,0,ne),Ve.position.set(me,.06,ne),[[-4.6,.5],[5.2,-.4]].forEach(([he,gt],ot)=>{let be=j*8+ot*1.7;Re(me+he,11.46+gn(cn(be))*.6*Ge,ne,Ai+gt,{k:.95,pitch:.12*Wi(be)*Ge,top:1})})}Me.visible=Oe.visible=te(oc),Me.visible&&(Me.position.set(li(oc),0,l(oc)),Oe.position.set(li(oc),.06,l(oc)))}let a=["shed","shedFar","shedDot"].map(j=>{let me=A(E(j,T));return me.scale.setScalar(z2),me}),fe=C("shed",z2),z={cut:!1,done:!1};function Q(j){let me=Is-r.run,ne=te(Is),Ge=gn(me)<62?0:gn(me)<150?1:2;a.forEach((he,gt)=>{he.visible=ne&&gt===Ge,he.position.set(li(Is),0,l(Is))}),fe.visible=ne,fe.position.set(li(Is),.06,l(Is)),!(!ne||!g())&&(!z.cut&&me<11&&me>0&&(z.cut=!0,H1()),z.cut&&!z.done&&me>-8&&di()<j*26&&_t(1,c(r.run)+r.o+(di()-.5)*3,1.2+di()*2.4,l(r.run+2),1,2.4),!z.done&&me<.5&&me>-20&&(z.done=!0,$()||(o.wool(!0),o.party(1.5),o.count("woolly")),_t(24,c(r.run)+r.o,2,l(r.run),2.6,4.4,-r.speed*.6),sr(.75,1)))}let le=8,ce=1.15,K=null,oe=0;function Ce(j,me){let ne=X()?re(ac,26)||ue(ac):null;if(!ne||!dt.on||gn(ne.at-r.run)>h()){K=null;return}(!K||K.q!==ne)&&(K={q:ne,how:null,wait:0,said:!1,crew:Array.from({length:le},(be,Ct)=>({i:Ct,run:ne.at-11+Ct*3.1,o:-10.6-2.4*H(Ct,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let Ge=V(ne)&&dt.lane&&g()&&!p.has(ne),he=ne.at-r.run;Ge&&he<74&&!K.said&&(K.said=!0,sr(.8,.9),sr(1.1,.7,.25)),Ge&&!K.how&&(!q()&&he<30?N():r.speed<1.2&&he<22&&(K.wait+=j,K.wait>3.2&&(K.how="shoo",p.add(ne),Ef(),o.count("shoo")))),K.how==="leap"&&he<-16&&p.add(ne),Ge&&(o.mateHead(B),K.top=Ls(K.top??9,B.y));let gt=r.tall?7.6:qr(((K.top??3)+1.3)/.88,5,7.6),ot=Ls(-6.3,r.o-5.2);for(let be of K.crew){let Ct=J(ne)-li(ne.at),Jt=()=>li(be.run)+ne.lane*Jn(be.run)+be.o,hn=l(be.run),Wn=be.o,Un=5.2,mi=0,kn=0,ni=Ai/2*.2*(be.i%3-1),ei=0;if(be.t>=0){be.t+=j/ce;let xn=Ls(1,be.t);xn<.62&&(be.mid+=qr(r.o-be.mid,-8*j,8*j),be.to=2*be.mid-be.from),be.o=j1(be.from,be.to,xn),be.y=gt*4*xn*(1-xn),mi=.75*(.5-xn),ni=-Ai/2,kn=-.1,!be.paid&&xn>.5&&(be.paid=!0,be.i%2&&o.treat(B.set(Jt(),be.y,hn),1)),xn>=1&&(be.t=-1,be.y=0,be.done=!0,be.land=0,Ps())}else{if(K.how==="leap"&&!be.done){Wn=ot,Un=13;let _i=Ge&&be.run-r.run<u()*ce*.5+3.6&&be.run>r.run-3;_i&&r.o-be.o<4.4?be.done=be.stay=!0:_i&&(be.t=0,be.from=be.o,be.mid=r.o,be.to=2*r.o-be.o,vc(),sr(.9+be.i*.07,.6),o.count("leaps"))}else K.how==="shoo"?(Wn=9.2+2*H(be.i,2),Un=6):be.stay?(Wn=Ls(be.o,ot-.4),Un=13):be.done?(Wn=Tr(be.o,8.4+2*H(be.i,2)),Un=3):Ge&&he<66&&(Wn=(be.i%3-1)*2.7+.8*H(be.i,3));let xn=qr((Wn-be.o)*6,-Un,Un);be.o+=xn*j,ei=Ls(1,gn(xn)/2),ei>.2?ni=xn>0?-Ai/2:Ai/2:be.done?ni=-Ai/2+1.2*H(be.i,4):ni=Ai+.5*cn(be.i*2),be.y=gn(cn(me*11+be.i))*.42*ei,mi=.1*cn(me*11+be.i)*ei,be.land=(be.land??9)+j,be.land<.5&&(kn=.22*Wa(-be.land*8)*Wi(be.land*24))}{let xn=be.run-r.run,_i=be.o-r.o;if(ne.lane===dt.lane&&xn>-r.reach[1]-.6&&xn<r.reach[0]+.8&&be.y<(K.top??3)+.5&&gn(_i)<1.95){let ji=(_i<0?-1.95:1.95)-_i;be.o+=ji,be.t>=0&&(be.from+=ji,be.to+=ji,be.mid+=ji)}}be.yaw+=Ro(cn(ni-be.yaw),Wi(ni-be.yaw))*Co(12,j),Re(Jt(),be.y,hn,be.yaw,{pitch:mi,squash:kn,fine:be.t>=0||gn(be.run-r.run)<9&&K.how==="leap",k:1.12})}}let Pe=j=>{j.t>=0||(j.land=0),sr(1.2,.5)},N=()=>{K.how="leap",U1(),o.party(.9),o.count("whistle")},ge=[0,1,2].map(j=>{let me=S(),ne=S(me),Ge=j>1,he=E(d,xi(t,.66));if(me.rotation.order="YXZ",he.renderOrder=-3,Ge){ne.position.y=.86;let be=S(ne);return be.position.y=-.86,E("wombat",v,be),{g:me,body:ne,sh:he,wom:Ge,q:null,step:0,feet:[[-.36,-.52],[.36,-.52],[-.4,.72],[.4,.72]].map(([Ct,Jt])=>{let hn=E("wombatLeg",v,be);return hn.position.set(Ct,.5,Jt),hn})}}let gt=E("rooLegs",v,ne),ot=E("rooTail",v,ne);return E("rooBody",v,ne),gt.position.set(0,1.1,.18),ot.position.set(0,.95,.62),{g:me,body:ne,legs:gt,tail:ot,sh:he,wom:Ge,q:null}}),De=.56,Ue=[],Xe=(j,me)=>{j.how==="over"||j.how==="away"||(j.how="over",j.hop=.02,j.dir=j.g.position.x<me?-1:1)},Qe=()=>{Ue=d2.filter(()=>di()<.38).map(j=>({...j,side:di()<.5?-1:1,early:1.75+di()*.75,stops:di()<.4})).concat(p2.filter(()=>di()<.5).map(j=>({...j,wom:!0,side:di()<.5?-1:1,early:2.5+di()*.8,stops:di()<.4})))},ht={z:0,x:0,dx:0,a:0};function We(j,me){if(!X()||r.sky||r.fly&&r.fly.on||j.y>2.2||r.y>(j.wom?1.5:2.6)||!V(j.q)||j.q.lane&&!dt.lane)return!1;let ne=$(),[Ge,he,gt]=ne?[1.2,1.2,1.4]:r.body,ot=r.facing,be=Wi(ot),Ct=cn(ot),Jt=Wi(j.yaw),hn=cn(j.yaw),Wn=j.wom?1.36:1.05,Un=j.wom?.6:.56,mi=(Ge+he)/2,kn=(Ge-he)/2;ht.dx=J(j.q)+j.o-c(r.run)-r.o;let ni=ht.dx+Ct*kn,ei=-me+(me>0?.022*r.speed:0)+be*kn,xn=gn(Wi(ot-j.yaw)),_i=gn(cn(ot-j.yaw)),ji=-ni*Ct-ei*be;return ht.a=ji,ht.z=mi+xn*Wn+_i*Un-gn(ji),ht.x=gt+_i*Wn+xn*Un-gn(ni*be-ei*Ct),ht.x>0&&ht.z>0&&xn*mi+_i*gt+Wn>gn(ni*hn+ei*Jt)&&_i*mi+xn*gt+Un>gn(ni*Jt-ei*hn)}function qt(j,me){let ne=ht.dx<0?-1:1,Ge=ht.a>0&&ht.z<ht.x;if(j.how==="over"){j.o+=ne*(Ge?Ls(ht.x,.12):ht.x);return}let he=!p.has(j.q);p.add(j.q),j.how="over",j.hop=.02,j.dir=ne,Ge&&r.stage==="go"?(o.bump(),he&&o.spill()):(j.o+=ne*ht.x,r.vo=-ne*3.4,Os()),j.wom&&kp(1.25),he&&(Vr(.4),o.count(j.wom?"wombat":"roo"))}function yt(j,me){let ne=(he,gt)=>X()?Ue.filter(ot=>!!ot.wom===he&&dt.on&&gn(ot.at-r.run)<h()&&(ot.at>r.run-40||r.back)).sort((ot,be)=>gn(ot.at-r.run)-gn(be.at-r.run)).slice(0,gt):[],Ge=[...ne(!1,2),...ne(!0,1)];for(let he of ge)if(!Ge.includes(he.q)){let gt=Ge.find(ot=>!!ot.wom===he.wom&&!ge.some(be=>be.q===ot));he.q=null,gt&&Object.assign(he,{q:gt,dir:0,stopped:!1,o:gt.side*11.4,y:0,k:0,how:null,wait:0,yaw:-gt.side*.6,hop:0,land:9,calm:0})}for(let he of ge){if(he.g.visible=he.sh.visible=!!he.q,!he.q)continue;let gt=he.q,ot=gt.at-r.run,be=ot/u(),Ct=V(gt)&&g()&&!p.has(gt)&&(gt.lane?!!dt.lane:!0),Jt=0,hn=.95,Wn=-gt.side*.6+.3*cn(me*.7);Ct&&!he.how&&be<gt.early&&ot>3&&(he.how="go",he.wom?kp():Os()),Ct&&he.how==="go"&&gt.stops&&!he.stopped&&gn(he.o)<1.4&&he.hop===0&&ot>2&&(he.stopped=!0,he.how="stare"),he.how==="stare"&&(he.wait+=j,(he.wait>1.5||ot<-4)&&(he.how="go")),he.how&&(he.calm-=j,ot<-10&&p.add(gt)),he.wom?he.how==="go"?Jt=4.3:he.how==="away"?Jt=6.2:he.how==="over"&&(Jt=7.4,hn=.8):he.how==="go"?Jt=6.4:he.how==="away"?(Jt=8.6,hn=1.7):he.how==="over"&&(Jt=9.5,hn=4.2);let Un=he.dir||-gt.side,mi=he.o*Un>13.5;if(he.wom&&Jt&&!mi&&he.how!=="over"){he.o+=Un*Jt*j,he.y=0,Wn=Un>0?-Ai/2:Ai/2;let Ms=Nu(he.step*2);he.step+=j*Jt*.62,Nu(he.step*2)!==Ms&&gn(ot)<40&&V1(Nu(he.step*2)%2)}else if(Jt&&!mi){let Ms=he.how==="over"?.95:he.how==="away"?.72:De;he.hop+=j/Ms,he.o+=Un*Jt*j,he.y=hn*4*he.hop*(1-he.hop),Wn=Un>0?-Ai/2:Ai/2,he.hop>=1&&(he.hop=0,he.y=0,he.land=0,gn(ot)<40&&!he.wom&&vc(),he.how!=="go"&&(he.how="away"))}else he.hop>0?(he.hop=Ls(1,he.hop+j/De),he.y=hn*4*he.hop*(1-he.hop),he.hop>=1&&(he.hop=0,he.land=0)):(he.y=0,he.how==="stare"?Wn=Ai:mi&&(Wn=Un>0?-2.4:2.4));We(he,ot)?qt(he,Ct):Ct&&he.how&&ot<-r.body[1]-1&&(p.add(gt),o.count(he.wom?"wombatPast":"rooPast")),he.land+=j,he.yaw+=Ro(cn(Wn-he.yaw),Wi(Wn-he.yaw))*Co(10,j);let kn=he.hop,ni=kn>0?cn(kn*Ai):0,ei=.16*Wa(-he.land*7)*Wi(he.land*22),xn=J(gt)+he.o,_i=l(gt.at);if(he.g.position.set(xn,he.y,_i),he.g.rotation.y=he.yaw,he.g.scale.set(1+ei*.5,1-ei,1+ei*.5),he.wom){let Ms=he.how==="over"||!Jt||mi?0:1,st=he.how==="over";he.body.rotation.set(st?-2*Ai*kn*kn*(3-2*kn):0,0,Ms*.085*cn(he.step*2*Ai)),he.body.position.y=.86+Ms*.05*gn(cn(he.step*2*Ai)),he.feet.forEach((No,ko)=>{let Xr=(he.step+(ko===0||ko===3?0:.5))*2*Ai;No.rotation.x=st?ko<2?1.1:-1.1:Ms*.62*cn(Xr),No.position.y=.5+Ms*.1*Tr(0,Wi(Xr))});let Do=he.y/Yn[1]*.7;he.sh.position.set(xn-Yn[0]*Do,.06,_i-Yn[2]*Do),he.sh.scale.set(2.3,1,2.3);continue}he.body.rotation.x=-.42*ni+.03*cn(me*1.7),he.legs.rotation.x=kn>0?(kn<.6?-1*cn(kn/.6*Ai*.5):j1(-1,.45,(kn-.6)/.4))+.42*ni:0,he.tail.rotation.x=kn>0?-.45*ni+.42*ni:0;let ji=he.y/Yn[1]*.7;he.sh.position.set(xn-Yn[0]*ji,.06,_i-Yn[2]*ji),he.sh.scale.set(2.9+he.y*.2,1,2.9+he.y*.2)}}let at=()=>dt.lane||1,Ht=[],un=["bale","baleFar"].map(j=>{let me=Wt(e[j]);return me.computeBoundingBox(),Ht.push(me.boundingBox.max.y),w(me,T,3)}),Dn=[0,1,2].map(j=>({k:j*.37,n:j,land:9})),xe=!1;function Be(j,me){let ne=te(Pa)&&dt.on,Ge=Pa-r.run,he=gn(Ge)>60?1:0;un.forEach((gt,ot)=>{gt.visible=ne&&ot===he}),ne&&(Dn.forEach((gt,ot)=>{let be=Pa+(ot-1)*3.9,Ct=at()*(Jn(be)+8.5),Jt=li(be)+Ct,hn=l(be),Wn=2.6+.7*H(gt.n,2);gt.k+=j/(.92+.1*Wn),gt.land+=j,gt.k>=1&&(gt.k-=1,gt.n++,gt.land=0,gn(Ge)<26&&!ot&&Os());let Un=Wa(-gt.land*7),mi=Ht[0]*(1-.26*Un*Wi(gt.land*16))-.06+Wn*4*gt.k*(1-gt.k),kn=gt.n%2?Ha*Va((gt.k-.12)/.76):0,ni=at()*.9+.7*cn(gt.n*2.1+ot),ei=.95;P(un[he],ot,Jt,0,hn,1.05*(1+.1*Un),1-.26*Un*Wi(gt.land*16),1.05*(1+.1*Un),0,.5+ot*.4);let xn=kn+.1*cn(gt.k*Ha),_i=ei*cn(xn);Re(Jt-_i*cn(ni),mi+ei-ei*Wi(xn),hn-_i*Wi(ni),ni,{pitch:xn,squash:gt.land<.4?.22*Un*Wi(gt.land*22):0,k:1}),P(Rt,we++,Jt,.05,hn,3.1,1,3.1)}),un[he].instanceMatrix.needsUpdate=!0,!xe&&g()&&Ge<3&&(xe=!0,o.treat(B.set(J({at:Pa,lane:dt.lane})+at()*8,4.5,l(Pa)),2),o.party(1.1),sr(1.15,.8),Vr(.3),o.count("bales")))}let Ee=S(),Ae=["cow","cowFar","cowDot"].map(j=>E(j,v,Ee)),ft=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([j,me,ne],Ge)=>["balloons","bunchFar"].map(he=>{let gt=E(he,v,Ee);return gt.position.set(j,2.2,me-.5),gt.scale.setScalar(1.75),gt.rotation.y=ne,gt.i=Ge,gt.far=he==="bunchFar",gt})),bt=0;Ee.rotation.order="YXZ";function Ot(j){let me=bu-r.run;if(!(Ee.visible=te(bu)&&dt.on&&!!dt.lane))return;let Ge=li(bu)+dt.lane*Jn(bu)-7.4-qr(me,-40,110)*.1+.9*cn(j*.37),he=5.6+.6*cn(j*.8),gt=l(bu),ot=gn(me)<26?0:gn(me)<80?1:2;Ae.forEach((be,Ct)=>{be.visible=Ct===ot}),Ee.position.set(Ge,he,gt),Ee.rotation.set(.1*cn(j*.9),-1.15+.25*cn(j*.31),.13*cn(j*.7));for(let be of ft)be.visible=be.far===gn(me)>34,be.rotation.z=.06*cn(j*1.3+be.i*2)-.08*cn(j*.7);P(Rt,we++,Ge-Yn[0]*4,.05,gt-Yn[2]*4,4.6,1,4.6),g()&&me<48&&bt<1&&(bt=1,gc(.85,.8)),g()&&me<5&&bt<2&&(bt=2,gc(1.2,.9),o.treat(B.set(Ge,he+.6,gt),3),o.party(1.1),o.count("daisy"))}let qe=S(),tn=["","Far"],Kt=tn.map(j=>E("tractor"+j,v,qe)),bn=S(qe),Et=tn.map(j=>E("cart"+j,v,bn)),$t=S(qe),zn=tn.map(j=>E("farmer"+j,v,$t)),vn=1.28;qe.rotation.order="YXZ",bn.position.set(0,0,vn);for(let j of Et)j.position.z=-vn;$t.position.set(0,.98,.62);let Nn=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([j,me,ne,Ge])=>{let he=E("wheel",v,qe);return he.position.set(j,me,ne),he.scale.setScalar(Ge),he.k=Ge,he}).concat([-.9,.9].map(j=>{let me=E("wheel",v,bn);return me.position.set(j,.46,2.45-vn),me.scale.setScalar(.88),me.k=.88,me})),Tn={run:xl.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function Vt(j,me){let ne=Tn,Ge=ne.run-r.run;if(!(qe.visible=te(ne.run)&&dt.on&&!!dt.lane))return;let gt=g()&&r.stage==="go"&&Ge<34&&Ge>-6&&ne.run<xl.to-.3,ot=gt?qr(r.speed+(9.5-Ge)*.9,Ge>14?3.5:0,19):0;ot=Ls(ot,(xl.to-ne.run)*1.3),ne.v+=(ot-ne.v)*Co(ot>ne.v?2.2:4,j),ne.run+=Tr(0,ne.v)*j,ne.rear+=j;let be=kn=>li(kn)+dt.lane*(Jn(kn)+xl.off+.35*cn(kn*.16)),Ct=be(ne.run),Jt=Ro(-(be(ne.run+1.5)-be(ne.run-1.5)),3),hn=Ls(1,ne.v/9),Wn=ne.rear<1.3?.42*cn(Ls(1,ne.rear/1.3)*Ai):0,Un=gn(Ge)<34?0:1,mi=gn(cn(me*13))*.05*hn+(ne.v<1&&gn(Ge)<30?.12*gn(cn(me*6)):0);qe.position.set(Ct,.8*(1-Wi(Wn))+.03*hn*cn(me*29)-.02,l(ne.run)),qe.rotation.set(Wn,Jt,.03*hn*cn(me*11)),bn.rotation.x=-Wn+.02*hn*cn(me*9),bn.rotation.y=.5*(Ro(-(be(ne.run-1.4)-be(ne.run-4.4)),3)-Jt),$t.position.y=.98+mi,$t.rotation.y=ne.v<1&&gn(Ge)<30?.3*cn(me*1.4):0;for(let kn of[Kt,Et,zn])kn.forEach((ni,ei)=>{ni.visible=ei===Un});ne.roll-=ne.v*j;for(let kn of Nn)kn.visible=!Un,kn.rotation.x=ne.roll/(.52*kn.k);for(let[kn,ni]of[[0,4],[2.5,3.2]])P(Rt,we++,Ct-Yn[0]*.6+cn(Jt)*kn,.05,l(ne.run)-Yn[2]*.6+Wi(Jt)*kn,ni,1,ni*1.1);ne.v>1&&gn(Ge)<45&&(ne.beat+=j*(5+ne.v*.35),ne.beat>=1&&(ne.beat-=1,ne.n=(ne.n||0)+1,I1(ne.n),ne.n%4===0&&o.puffs(B.set(Ct,0,l(ne.run)+1),1))),gt&&(!ne.met&&Ge<20&&(ne.met=!0,Cp(),sr(1.1,.7,.5),o.count("tractor")),ne.met&&!q()&&ne.rear>9&&ne.run>(xl.from+xl.to)/2&&!ne.tooted&&pn(),(ne.next-=j)<0&&Ge<15&&ne.left>0&&ne.v>3&&(ne.left--,ne.next=.95,o.treat(B.set(Ct+cn(Jt)*2.4,1.7,l(ne.run)+2.4),1),Pu(),o.count("spill2")))}let pn=()=>{Tn.tooted=!0,Tn.rear=0,Cp(),sr(1.3,.8,.4),o.party(1.2),o.treat(B.set(c(Tn.run),2.6,l(Tn.run)),2),o.count("wheelie")},Pt=()=>ge.find(j=>j.q&&V(j.q)&&g()&&!p.has(j.q)&&(j.how==="go"||j.how==="stare")&&j.q.at-r.run>3&&(j.q.at-r.run)/u()<1.9&&gn(j.o)<6),O=S(),se=["bigBody","bigBodyFar"].map(j=>E(j,f,O)),ve=S(O),Se=[E("bigHead",f,ve),E("bigEyes",v,ve),E("bigLids",f,ve),E("bigHeadFar",f,ve)],Ie=E("bigTail",f,O),At=C("bigBody");ve.position.set(-10.8,14.6,1.6),Ie.position.set(9,14,0),ve.rotation.order="YXZ";let zt={shake:9,said:!1,tickle:!1};function Dt(j,me){let ne=rs.at-r.run,Ge=dt.on&&te(rs.at);if(O.visible=At.visible=Ge,!Ge)return;let he=J(rs),gt=l(rs.at),ot=V(rs)&&dt.lane&&g()&&!p.has(rs),be=Va((26-gn(ne))/14)*(dt.lane===1?1:0);zt.shake+=j;let Ct=Wa(-zt.shake*1.4)*cn(zt.shake*17);O.position.set(he,0,gt),O.rotation.z=.022*Ct,O.scale.set(1,1+.008*cn(me*1.2)+.02*Ct,1),At.position.set(he,.06,gt),se.forEach((ei,xn)=>{ei.visible=gn(ne)>95==!!xn}),Se[0].visible=gn(ne)<=95,Se[3].visible=!Se[0].visible,ot&&ne<62&&!zt.said&&(zt.said=!0,sr(.42,1)),o.mateHead(B);let Jt=B.x-(he-10.8),hn=B.y-14.6,Wn=B.z-(gt+1.6),Un=qr(Ro(Jt,gn(Wn)+6),-.85,1),mi=qr(-Ro(hn,zp(Jt,Wn)),-.2,.62),kn=Co(3.5,j);ve.rotation.y+=((ne>-4?Un:.2)-ve.rotation.y)*kn,ve.rotation.x+=((ne>-4?mi*j1(.5,1,be):0)-ve.rotation.x)*kn,ve.rotation.z=.05*cn(me*1.1)+.05*Ct;let ni=cn(me*.8)>.985||zt.shake<.9;if(Se[1].visible=!ni,Se[2].visible=ni,Ie.rotation.z=(.1+.32*Wa(-zt.shake*.6))*cn(me*(zt.shake<4?11:3)),ot&&ne<.4){p.add(rs);let ei=zt.tickle||!q();zt.shake=ei?0:2,ei?(o.treat(B.set(c(r.run)+r.o,6.6,l(r.run)-1),4),o.party(1.6),Vr(),sr(.5,1,.35),_t(14,c(r.run)+r.o,6.6,l(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(sr(.42,.8),o.count("under"))}}let Nt=14.6,ln=15,yn=8.75,Pn=.42,mt=6.4,Bn=E("swing",m),W=E("bigRotor",m),_e=E("dish",m),Le=C("swing"),et=E(d,xi(t,.7));W.rotation.order="YXZ",et.renderOrder=-3;let Fe=[55,115,180,245,305],lt=w(s.coin,_,Fe.length),ze={q:null,a:0,t:-1,got:0},an=ku();function nn(j,me){let ne=X()?re(gl,60)||ue(gl):null,Ge=!!ne&&dt.on&&gn(ne.at-r.run)<h();for(let ei of[Bn,W,_e,Le,et,lt])ei.visible=Ge;if(!Ge){ze.q=null,r.fly=null;return}ze.q!==ne&&(ze={q:ne,a:dt.lane?0:1,t:-1,got:0});let he=J(ne),gt=l(ne.at),ot=wr(ne.at,ne.lane*Jn(ne.at)),be=ne.at-r.run,Ct=je(ne),Jt=null;if(ze.t>=0){let ei=ze.a;ze.t+=j;let xn=Ls(1,ze.t/mt);for(ze.a=Ha*(xn-.85*cn(Ha*xn)/Ha),ei<.35&&ze.a>=.35&&za(),ei<Ai&&ze.a>=Ai&&(Fa(),o.party(1.6));ze.got<Fe.length&&ze.a>Fe[ze.got]*Ai/180;){let _i=Fe[ze.got++]*Ai/180;o.treat(B.set(he,ot+ln-(Nt-4.6)*Wi(_i),gt-(Nt-4.6)*cn(_i)),1)}xn>=1&&(ze.t=-1,ze.a=0,ze.done=!0,p.add(ne),Ps(),o.count("ride"))}else Ct?(ze.a+=(.035*cn(me*1.4)*Va((gn(be)-9)/6)-ze.a)*Co(2.5,j),be<.14&&be>-2&&gn(ze.a)<.05&&(ze.t=0,xc(),o.party(1.2))):dt.lane!==ne.lane?ze.a=(ze.a+j*.45)%Ha:(be<-5.5||be>9||!ze.done)&&(ze.a+=(Ai-ze.a)*Co(1.8,j));let hn=ze.a,Wn=he,Un=ot+ln-Nt*Wi(hn),mi=gt-Nt*cn(hn);Bn.position.set(he-yn,ot,gt),Bn.rotation.y=Ai/2,W.position.set(he-yn+6,ot+ln,gt),W.rotation.set(0,Ai/2,Ai+hn),_e.position.set(Wn,Un,mi);let kn=Math.min(1.16,(Tr(...r.reach)-.1)/2.5);_e.scale.set(kn,1,kn),_e.rotation.set(.04*cn(me*2.3),hn,.05*cn(me*1.7)*(ze.t>=0?1:.3)),Le.position.set(he-yn,.06,gt);let ni=Un-ot-.4;et.position.set(Wn-Yn[0]*ni*.35,.07,mi-Yn[2]*ni*.35),et.scale.set(7.2+ni*.05,1,7.2+ni*.05),lt.visible=!p.has(ne)&&dt.lane===ne.lane&&!$(),Fe.forEach((ei,xn)=>{let _i=ei*Ai/180,ji=xn<ze.got;P(lt,xn,he,ot+ln-(Nt-4.6)*Wi(_i),gt-(Nt-4.6)*cn(_i),ji?0:1.1,void 0,void 0,0,me*2+xn)}),lt.instanceMatrix.needsUpdate=!0,V(ne)&&dt.lane&&(ze.t>=0||ze.done||Ct)&&gn(be)<6&&(Jt={y:ze.t>=0?Nt*(1-Wi(hn))+Pn:Pn*Va((4.9-gn(be))/1.3),z:ze.t>=0?-Nt*cn(hn):0,on:ze.t>=0,flat:ze.t>=0?1:Va((4.9-gn(be))/1.3),lean:an.set(0,1,0).applyQuaternion(_e.quaternion)}),r.fly=Jt}let je=j=>V(j)&&!!dt.lane&&g()&&!$()&&!p.has(j)&&r.stage==="go",sn=S(),nt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([j,me,ne])=>{let Ge=E("curl",wt({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),sn);return Ge.position.set(j,me,0),Ge.scale.setScalar(ne),Ge}),rn=E(d,xi(t,.7));rn.renderOrder=-3,rn.position.y=.07;let ct=E(s.hatBush,v),Gt={t:9},mn=null,wn=0;function ri(j,me){if(ct.visible=Gt.t<2,ct.visible){let ot=Gt.t+=j,be=Ls(1,ot/1.7);ct.position.set(Gt.x+Gt.s*4.5*be,Gt.y+5.5*ot-2.2*ot*ot,Gt.z+(4+9*ot)*ot),ct.rotation.set(ot*5,ot*7,ot*3),ct.scale.setScalar(Ls(1,(2-ot)*4))}let ne=o.sky().wind||0,Ge=X()&&dt.on&&dt.lane?re(u1,24):null,he=Ge&&gn(Ge.at-r.run)<100?mn&&mn.q===Ge?mn:mn={q:Ge,big:0,n:0,how:null,held:!1,lock:null,t:0}:mn=null,gt=ne*(.42+.2*cn(me*1.3)+.12*cn(me*3.1))-.05*cn(me*.9);if(sn.visible=rn.visible=!1,he){let ot=(Ge.at-r.run)/u();if(g()&&!he.how&&!p.has(Ge)){if(ot<3.6&&he.n<1&&(he.n=1,he.big=.55,Np(.5,2.6)),ot<1.6&&he.n===1&&(he.n=2,he.big=1.7,he.t=0,he.lock=qr(r.o+r.vo*.15,-6,6),Np(1,2)),he.n===2&&ot<.02){p.add(Ge),o.mateHead(B);let Ct=gn(r.o-he.lock)<2.9;o.woolly()&&(o.wool(!1),_t(46,c(r.run)+r.o,2,l(r.run),3.2,4.6,9),Pu(),o.count("fleeced")),he.how=$()?"pass":he.held?"held":Ct?"blown":"miss",he.how==="held"?(o.treat(B.setY(B.y+.8),3),o.party(1.2),Vr(),o.count("held")):he.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),oa(),r.hat&&(ct.geometry=s[r.hat],Object.assign(Gt,{t:0,x:B.x,y:B.y,z:B.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else he.how||(he.n=0,he.big=0);if(he.n===2){he.t+=j,he.big=1.7*Wa(-Tr(0,he.t-1.7)*2.2),he.t<2.2&&di()<j*14&&_t(1,c(r.run+20+di()*20)+(di()-.5)*22,1+di()*4,l(r.run+24+di()*14),1,1.2,26+di()*10);let Ct=he.how?he.d0=(he.d0??0)-j*34:ot*(u()+22);sn.visible=rn.visible=Ct>-22&&Ct<60;let Jt=r.run+Ct,hn=Ls(1,he.t*5);sn.position.set(c(Jt)+he.lock,1.75+.15*cn(me*17),l(Jt)),sn.scale.setScalar(1.3*hn),nt.forEach((Wn,Un)=>{Wn.rotation.z=-me*(9+Un*2)+Un}),rn.position.x=sn.position.x,rn.position.z=sn.position.z,rn.scale.set(5*hn,1,3.4*hn),di()<j*20&&_t(1,sn.position.x,1.6,sn.position.z,3,2,18)}gt=Tr(gt,he.big*(1+.12*cn(me*11)))}wn+=(gt-wn)*Co(gt>wn?5:2.2,j),pt.uHeave.value.set(0,0,0,wn),o.mills(qr(Tr(ne*.7,wn*.8),0,1.4)),Lu(X()?qr(ne*.6+(he?he.big*.35:0),0,1):0)}let pi=null;function Ri(){let j=m2.find(me=>r.run>me+2&&r.run<me+7);j&&j!==pi&&dt.lane===-1&&g()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(pi=j,o.hop(4.4),Os(),o.party(.7),o.count("hop"))}function is(){if(!g()||r.stage!=="go"||!q())return null;if(K&&!K.how&&V(K.q)&&dt.lane&&!p.has(K.q)){let j=K.q.at-r.run;if(j<44&&j>8)return{kind:"whistle"}}if(Tn.met&&!Tn.tooted&&Tn.v>3&&gn(Tn.run-r.run)<16)return{kind:"toot"};if(Pt())return{kind:"horn"};if(!zt.tickle&&V(rs)&&dt.lane&&!p.has(rs)){let j=(rs.at-r.run)/u();if(j<1.9&&j>.1)return{kind:"tickle",tb:j}}return mn&&!mn.how&&!mn.held&&mn.n>0&&!$()&&!p.has(mn.q)?{kind:"hold"}:null}function Bs(){let j=is();if(!j)return!1;if(o.count("fed"),j.kind==="whistle")N();else if(j.kind==="toot")Ef(),pn();else if(j.kind==="horn"){let me=Pt();p.add(me.q),me.how="over",me.hop=Tr(me.hop,.02),me.dir=me.o-r.o<0?-1:1,Ef(),o.party(1),o.treat(B.set(J(me.q)+me.o,2.4,l(me.q.at)),2),o.count("toot")}else j.kind==="tickle"?(zt.tickle=!0,o.leap(Tr(.1,j.tb))):(mn.held=!0,Ml());return j.kind}let ms=()=>ze.t>=0,Hs={on:!1,p:ku(),l:ku()};return{root:x,meal:is,press:Bs,lead:nn,step(j,me){Ye.fill(0),we=0,U(me),Q(j),Ce(j,me),yt(j,me),Be(j,me),Ot(me),Vt(j,me),Dt(j,me),ri(j,me),Ri(),Te(j,me),en(j,me),St(j),Mt.forEach((ne,Ge)=>{ne.count=Ye[Ge],ne.visible=Ye[Ge]>0,ne.instanceMatrix.needsUpdate=!0}),Rt.count=we,Rt.visible=we>0,Rt.instanceMatrix.needsUpdate=!0},fresh(){x.visible=r.place===3,K=mn=pi=null,Qe(),Yt();for(let j of ge)j.q=null;xe=!1,bt=0,Tn={run:xl.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},zt={shake:9,said:!1,tickle:!1},ze={q:null,a:0,t:-1,got:0},z={cut:!1,done:!1},Gt.t=9,ct.visible=!1,wn=0,r.fly=null,o.wool(!1);for(let j of Ze)j.t=9;r.place===3?pt.uHeave.value.set(0,0,0,0):Lu(0)},solids(j){if(K)for(let me of K.crew)j(li(me.run)+K.q.lane*Jn(me.run)+me.o,l(me.run),.8,me.y,me.y+1.62,Pe,me);for(let me of ge)me.q&&j(me.g.position.x,me.g.position.z,me.wom?.95:.72,me.y,me.y+(me.wom?1.5:3.3),Xe,me,!0);if(qe.visible){let{x:me,z:ne}=qe.position,Ge=qe.rotation.y;j(me,ne,1.35,0,3.4,null,null,!0),j(me+cn(Ge)*2.6,ne+Wi(Ge)*2.6,1.15,0,2.6,null,null,!0)}},shift(j){for(let me of Ze)me.z+=j;Gt.z+=j},five:0,get holding(){return!!mn&&mn.held&&!mn.how},get tied(){return ms()||!!ze.q&&je(ze.q)&&gn(ze.q.at-r.run)<9},speed(j){if(ms())return 0;let me=ne=>{let Ge=ne-r.run;Ge>-2&&(j=Ls(j,Tr(Ge*1.5,Ge<.12?0:.8)))};if(ze.q&&je(ze.q)&&me(gn(ze.a)<.12||ze.q.at-r.run<6?ze.q.at:ze.q.at-9),K&&V(K.q)&&dt.lane&&g()){let ne=K.q.at-r.run;!K.how&&!p.has(K.q)&&ne<60?me(K.q.at-17):K.how==="leap"&&ne<20&&ne>-14?j=Ls(j,7.2):K.how==="shoo"&&ne>4&&K.crew.some(Ge=>Ge.o<5)&&(j=Ls(j,1.5))}return j},edge(j,me,ne){if(ne(Mo,4,r.tall?4:4.8),ne(Is,8,3.3),me===dt.lane&&(ne(Pa,7,5.4),ne(Tn.run,4,5)),dt.lane===1&&ne(rs.at,8,3.8),dt.lane===-1)for(let Ge of gl)me<0&&ne(Ge.at,5,4.4);return j},inner(j,me){let ne=Jn(me);return dt.lane&&j===-dt.lane&&ne>.8?qr(ne-7,1.4,8.8):8.8},drift(j){return ze.q&&je(ze.q)&&ze.q.at-r.run<24?0:r.run>Is-20&&r.run<Is+10?qr(j,-2.6,2.6):j},wander(j){return j*.8},gaze(j){let me=K&&K.how==="leap"&&K.q.at+12>r.run||X()&&dt.lane===1&&!r.back&&r.run>rs.at-75&&r.run<rs.at-6;return oe+=((me?1:0)-oe)*Co(2,j),oe},headroom(){let j=(me,ne,Ge)=>me-r.run<ne&&me-r.run>-Ge;return j(Is,24,10)||j(Mo,14,3)||dt.lane&&(j(rs.at,20,12)&&rs.lane===dt.lane||ac.some(me=>me.lane===dt.lane&&j(me.at,44,14)))?0:1},low(){return Va((r.run-Is+12)/8)*Va((Is+24-r.run)/8)},busy(j,me){return gn(j-Is)<16||[rs,...ac,...u1].some(ne=>ne.lane===me&&j>ne.at-46&&j<ne.at+18)||Ue.some(ne=>(ne.lane||0)===me&&j>ne.at-24&&j<ne.at+8)},tight(j,me){return gn(j-Is)<11||gn(j-Mo)<3||[rs,...gl].some(ne=>ne.lane===me&&gn(j-ne.at)<11)||ac.some(ne=>ne.lane===me&&j>ne.at-18&&j<ne.at+17)},camera(j,me){if(!ms()&&!(Hs.on&&ze.done&&ze.q.at-r.run>-3))return Hs.on=!1,!1;Hs.on=!0;let ne=r.fly||{y:0,z:0},Ge=J(ze.q),he=l(ze.q.at);return j.set(Ge+18.5,5.4+.62*ne.y,he+15.5+.35*ne.z),me.set(Ge-1.5,2.6+.8*ne.y,he-1+.7*ne.z),!0},showAll(j){for(let me of x.children)me.visible=j;for(let me of M)me.frustumCulled=!j;if(j){x.visible=!0;for(let me of[...Mt,...ke,Rt,Je,lt])me.count=1}},test:{roos:ge,get twins(){return ee},set twins(j){ee=j},get leaps(){return Ue},set leaps(j){Ue=j},get mob(){return K},get huge(){return zt},get wheel(){return ze},get blow(){return mn},get shorn(){return z},get air(){return wn}}}}var si=dn*2+Fr,Mc=[{at:Ql,side:-1},{at:Ql+dn,side:1}],Al=[{at:nr,sharks:1},{at:nr+dn,sharks:2}],Bp=[{at:Ko},{at:Ko+dn}],Ec=n=>n.place===3?yl.filter(e=>!e.lane||e.lane===dt.lane):Bp,Tc=n=>n.place?[]:Al,Tf=1.7,H2=1,XT=8.5,YT=5,{min:Io,max:Ki,abs:$i,sin:Mn,cos:qa,exp:Q1,atan2:$T,asin:JT,floor:Af,PI:bs,random:Ar,sign:ZT}=Math,ws=(n,e,t)=>n<e?e:n>t?t:n,Ga=(n,e,t)=>n+(e-n)*t,ha=(n,e)=>1-Q1(-n*e),xr=n=>(n=ws(n,0,1),n*n*(3-2*n)),qi=(n=0,e=0,t=0)=>new de(n,e,t),V2=[[Mc[0],{...Mc[0],at:Ql-dn}],[Al[0],{...Al[0],at:nr-dn}]],W2=(n,e,t)=>n<e&&n>-t,Sc=()=>pt.uMist.value?dl+12:pt.uAloft.value?345:290;function q2({scene:n,M:e,geo:t,bigShadow:i,greenShadow:s,wildShadow:r,farmShadow:o,blob:c,G:l,ptr:h,camera:y,act:g}){let p=(W,_e,Le)=>{let et=new xt(t[W]||(t[W]=Wt(e[W])),_e);return et.name=W,et.frustumCulled=!1,Le.add(et),et},x=(W,_e=1,Le=hl,et=i,Fe=2)=>{let lt=Le[W]*_e,ze=new Yi(lt*2,lt*2,6,6),an=Object.keys(Le).indexOf(W),nn=ze.attributes.uv;ze.rotateX(-bs/2);for(let sn=0;sn<nn.count;sn++)nn.setXY(sn,(an%4+nn.getX(sn))/4,(Fe-1-Af(an/4)+nn.getY(sn))/Fe);let je=new xt(ze,xi(et,.66));return je.position.y=.06,je.renderOrder=-4,je.frustumCulled=!1,n.add(je),je},v=(W,_e)=>l.back?W.findLast(Le=>Le.at<l.run+_e):W.find(Le=>l.run<Le.at+_e),T=W=>$i(W.at-l.run)<Sc(),f=()=>l.river?Fi:0,m=()=>l.f>0&&!(l.turn>0)&&!l.sky,_=()=>si-(l.sky?l.sky.stop:8.5),E=()=>l.sky?l.sky.chest:1,M=()=>l.sky?3.8:2.5,A=new Set,S=W=>_n(l.s+W-l.run),d=W=>-(l.s+W-l.run),w=W=>W.lane&&dt.on?Kl(W.at,W.lane):S(W.at),D=()=>l.place===3?Tn:Nn,R=wt({lump:.5,freq:.2,round:!0}),C=wt({lump:.4,freq:.6,round:!0}),k=(W,_e,Le,et,Fe,lt,ze)=>{let an=new It,nn=new It,je=[qi(),qi(),qi(),qi()];n.add(an),p(W,R,an),p(_e,wt({lump:.5,freq:.2,round:!0,neck:je}),an),nn.rotation.order="YXZ",nn.scale.setScalar(lt),an.add(nn),p(Le,C,nn);let sn=p(et,C,nn),nt=p("hatBush",C,nn);return sn.position.set(...Fe),nt.visible=!1,{root:an,head:nn,jaw:sn,snack:nt,bend:je,shades:ze}},L=x("snapPot",1,Vh,s,4),I=[k("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[x("dinoLeft"),x("dinoRight")]),k("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[L,L])],F=new Yi(1,1);F.rotateX(-bs/2);let Y=new xt(F,xi(c,.85));Y.renderOrder=-3,Y.frustumCulled=!1,n.add(Y);let B=qi(),q=qi(),H=qi(),P=qi(),J=qi(),V=null,X=wt({lump:.45,freq:.3,round:!0,stiff:!0}),$=[["signDino",hl,i,2],["signBee",Vh,s,4],["signCroc",Jl,r,4]].map(([W,_e,Le,et])=>{let Fe=p(W,X,n);return Fe.geometry.boundingSphere.radius+=18,[Fe,x(W,1,_e,Le,et)]}),re=()=>$.forEach((W,_e)=>{let Le=_e===l.place&&$i(dr-l.run)<Sc();for(let et of W)et.visible=Le,Le&&(et.position.x=S(dr),et.position.z=d(dr),et===W[1]&&(et.position.y=.06+f()))});function ue(W,_e){if(l.place>1){for(let be of I){be.root.visible=!1;for(let Ct of be.shades)Ct.visible=!1}Y.visible=!1,V=null;return}let Le=l.place===1,et=I[l.place],Fe=et.root,lt=et.head,{jaw:ze,snack:an,bend:nn}=et,je=I[1-l.place];je.root.visible=!1;for(let be of je.shades)be.visible=!1;let sn=l.mode==="title",nt=sn?V2[0].find(be=>W2(be.at-l.run,80,Sc())):v(Mc,34);Fe.visible=!!nt&&T(nt);let rn=!sn&&!l.tall&&m()&&!(nt&&A.has(nt));if(et.shades.forEach((be,Ct)=>{be.visible=Fe.visible&&(Le||(nt.side<0?Ct===0:Ct===1))}),Y.visible=Fe.visible,!Fe.visible){V=null;return}let ct=nt.side,Gt=S(nt.at)+ct*10.6,mn=d(nt.at+2.6),wn=S(nt.at);(!V||V.d!==nt)&&(V={d:nt,t:99,how:null,lock:null},B.set(wn+ct*6.5,7.2,d(nt.at-1)),an.visible=!1),Fe.position.set(Gt,Le?0:.06*Mn(_e*1.7),mn),Fe.rotation.y=Dv[ct>0?0:1],et.shades.forEach(be=>{be.position.x=Gt,be.position.z=mn});let ri=(nt.at+1.3-l.run)/Ki(l.speed,4);g.mateHead(J);let pi=3,Ri=Le?.16+.14*Ki(0,Mn(_e*2.2)):.08+.05*Mn(_e*2),is=Le?.1*Mn(_e*1.6):0;if(q.set(wn+ct*(6.2+.7*Mn(_e*.9)),7.1+.35*Mn(_e*1.3),d(nt.at-1)),H.copy(J),!sn&&l.bot.up&&ri<.45&&ri>-.5&&!V.high&&(V.high=!0,g.five(ct),g.treat(B,3),g.party(1.2),g.count("high5")),!sn&&l.tall){let be=xr((26-(nt.at-l.run))/14)*xr((l.run-nt.at+24)/6+1);ri<2.6&&!V.said&&(V.said=!0,(Le?Ml:vf)()),H.set(S(l.run+3)+l.o,4,d(l.run+3));let Ct=ct*(S(l.run)+l.o-wn),Jt=xr((Ct-.4)/4);q.lerp(P.set(wn+ct*Ki(5.6,Ct+5.6),4.9+.25*Mn(_e*5)+2.4*Jt,d(nt.at-1)),be),pi=4.5,Ri+=.3*be*$i(Mn(_e*6)),is=.12*be*Mn(_e*7)}else if(!rn&&!V.how)V.lock=null,V.said=!1,!sn&&$i(nt.at-l.run)<30&&(Ri+=.12*Ki(0,Mn(_e*5)),is+=.1*Mn(_e*3));else if(!V.how){let be=Ct=>ct*ws(ct*Ct,0,4.5);if(ri<2.7&&ri>.72)V.said||(V.said=!0,(Le?Ml:vf)()),q.set(wn+be(l.o)+ct*.5,5.3+.2*Mn(_e*6),d(nt.at-.6)),pi=4.5,Ri=.35+.15*Mn(_e*7);else if(ri<=.72){V.lock===null&&(V.lock=be(l.o+l.vo*.12),V.rear=0),V.rear+=W,Ri=.85;let Ct=$i(l.o-V.lock),Jt=Le&&l.hat?Ct<2.9?"hat":"miss":Ct<1.3?"hit":Ct<2.9&&l.hat?"hat":"miss";ri>.42?(q.set(wn+V.lock+ct*.8,6.4,d(nt.at-.2)),pi=9):(pi=13,ri>.14||Jt==="miss"?q.set(wn+V.lock,Jt==="miss"?1.9:4.6,d(nt.at)-.5):(q.copy(J),q.x+=ct*.5,q.y+=Jt==="hat"?1.75:2,q.z-=.7),H.set(q.x,q.y-3,q.z+1.2)),Jt==="hat"&&ri<.26&&B.lerp(P.copy(J).add(u[l.place]),xr(1-ri/.26)),ri<.09&&Jt==="hat"&&(Ri=.1),ri<=0&&te(nt,Jt)}}if(V.how){V.t+=W;let be=V.t;if(V.how==="hat"&&be<2.3){q.set(wn+ct*Ga(1.5,3.2,xr(be)),Ga(4.2,5.4,xr(be*1.4)),d(Io(nt.at+5.5,l.run+1.5+be*1.6))),pi=6,H.copy(y.position),Ri=be<.35?.1:.25+.25*Mn(be*20),is=.12*Mn(be*10);let Ct=be<1.6?1-Af(Ki(0,be-.4)/.32)*.16:Ki(0,1-(be-1.6)*5);an.visible=Ct>.02,an.scale.setScalar(Ki(Ct,.01));let Jt=-1.15+.2*Mn(be*20),hn=.8*Ct;an.position.set(0,-.2-hn*qa(Jt),-1.75-.35*Ct-hn*Mn(Jt)),an.rotation.set(Jt,0,0)}else if(V.how==="fed"&&be<3.6){let Ct=be-V.wait;q.set(wn+ct*4.2,5.1+(Ct>0?.25*Mn(Ct*9):0),d(nt.at+.4)),pi=7,H.copy(Ct<0&&Pt?Pt.p:J),Ri=Ct<0?.95:Ct<.18?.06:Ct<2?.22+.24*Mn(Ct*20):.16,is=Ct>2?.22*Mn(Ct*10):.06*Mn(Ct*10),Ct>=0&&!V.ate&&(V.ate=!0,g.treat(B,3),g.party(1.2));let Jt=Ct<0?0:1-Af(Ki(0,Ct-.25)/.36)*.24;an.visible=Jt>.05,an.scale.setScalar(Ki(Jt,.01)*1.05),an.position.set(0,-.14,-1.42),an.rotation.set(.1,0,.1*Mn(Ct*20))}else V.how==="miss"&&be<1.2?(q.set(wn+V.lock+ct*.4*xr(be*2),be<.45?1.8:3.4,d(nt.at)-.5),pi=8,H.set(q.x,be<.45?-1.5:1.5,q.z+2),is=be>.45?.5*Mn(be*24):0,Ri=.05+(be>.45?.2:0)):V.how==="hit"&&be<1.2?(q.set(wn+ct*3,5.6,d(nt.at+2)),pi=7,Ri=.2+.2*$i(Mn(be*14))):an.visible=!1}if(B.lerp(q,ha(pi,W)),B.y=Ki(B.y,.7),!sn&&l.tall&&$i(B.z-d(l.run))<6.5){let be=S(l.run)+l.o+ct*5.2;ct*(B.x-be)<0&&(B.x=be)}Fe.updateMatrixWorld(),P.copy(B),Fe.worldToLocal(P),lt.position.copy(P);let Bs=P.x,ms=P.y,Hs=P.z;P.copy(H),Fe.worldToLocal(P),P.x-=Bs,P.y-=ms,P.z-=Hs,P.normalize();let j=ws($T(-P.x,-P.z),-1.5,1.5)*.8,me=ws(JT(ws(P.y,-1,1)),-1.2,.4),ne=ha(10,W);lt.rotation.y+=(j+is-lt.rotation.y)*ne,lt.rotation.x+=(me-lt.rotation.x)*ne,lt.rotation.z=is*.6,ze.rotation.x+=(-Ri-ze.rotation.x)*ha(22,W),nn[0].set(0,Le?2.7:3.55,Le?0:.1),nn[3].set(Bs,ms,Hs);let Ge=lt.rotation.y,he=lt.rotation.x;nn[2].set(Bs+Mn(Ge)*2.2*qa(he),ms+Ki(.5,-Mn(he)*2.4+.5),Hs+qa(Ge)*2.2*qa(he)),Le?nn[1].set(Bs*.05+.35*Mn(_e*1.3),7.2,Hs*.05):nn[1].set(Bs*.12,Ki(6.6,Ga(6.6,ms+.6,.35)),-2.9);let gt=B.y/Yn[1]*.6,ot=ws(3.8-B.y*.2,1.8,3.6);Y.position.set(B.x-Yn[0]*gt,.07,B.z-Yn[2]*gt),Y.scale.set(ot,1,ot)}let u=[qi(0,1.75,-.7),qi(0,1.75,-.7)];function te(W,_e){A.add(W),V.how=_e,V.t=0,Tp(),_e==="hat"?(I[l.place].snack.geometry=t[l.hat],l.hat=null,l.lost=!0,l.shock=2,g.slow(2.6,1.9),Ap(),g.count("hat")):_e==="hit"?(g.hop(5),l.shock=1.2,g.slow(6,.7),g.spill(),g.count("hit")):(g.puffs(P.set(S(W.at)+V.lock,.3,d(W.at)),9),Ps(),g.count("miss"))}let He=-3.4,Je=wt({lump:.6,freq:.5,round:!0}),Ze=wt({lump:.5,freq:.35,round:!0}),_t=[0,1].map(()=>{let W=new It;p("shark",Ze,W),n.add(W);let _e=p("foam",Je,n);return W.rotation.order="YXZ",{g:W,f:_e,o:4,dir:1,y:He,vy:0,v:0,turn:-bs/2,pitch:0,froth:0,duck:null,duckT:0}}),St=2.25,Mt=1.75,Rt=.02,Ye=-.16,we=null,Re=new Set;function rt(W,_e){if(l.place){for(let je of _t)je.g.visible&&(je.g.visible=je.f.visible=!1,je.y=He,je.vy=je.froth=je.pitch=0,je.duck=null);return!1}let Le=Ki(0,f()-.075),et=l.mode==="title",Fe=et?V2[1].find(je=>W2(je.at-l.run,100,170)):v(Al,26),lt=Al.indexOf(Fe),ze=Fe&&$i(Fe.at-l.run)<100,an=Fe&&A.has(Fe)?Fe.side||1:0,nn=!1;if(_t.forEach((je,sn)=>{if(je.g.visible=!!ze&&sn<Fe.sharks,je.f.visible=je.g.visible,!je.g.visible){je.y=He,je.vy=je.froth=je.pitch=0,je.duck=null;return}let nt=Fe.sharks>1?sn?1.7:-5.6:-5.2,rn=Fe.sharks>1?sn?5.6:-1.7:5.2,ct=(Fe.at-l.run)*l.f,Gt=we&&we.k===je,mn=Ga(nt,rn,.5+.5*Mn(_e*.8+sn*2.2)),wn=3.4;ct<-3&&(mn=ws(mn,nt,rn)),an?(mn=an*(Fe.sharks>1&&an>0==(sn===0)?5.2:7.9),wn=7.5):!et&&ct<40&&ct>-1&&(l.mode==="collect"?mn=l.plan.cut===lt&&sn===0?ws(l.o,nt,rn):Fe.sharks>1?sn?rn:nt:l.dodge>0?nt+1:rn-1:(mn=ws(l.o,nt,rn),wn=Fe.sharks>1?2:2.4));let ri=ws((mn-je.o)*3,-wn,wn);je.v+=(ri-je.v)*ha(5,W),Gt||(je.o+=je.v*W),$i(je.v)>.7&&(je.dir=ZT(je.v)),!et&&!je.duck&&!(an&&$i(je.o-l.o)>2.7)&&ct>-2&&(ct<9||(ct-2.6)/Ki(l.speed,4)<1.15)?(je.duck=Fe,je.duckT=0):je.duck&&(je.duck!==Fe||ct<-12||an&&$i(je.o-l.o)>3.2)&&(je.duck=null);let pi=Fe.at,Ri=0,is=je.y;if(Gt){let ne=we.t;Ri=xr((ne-.12)/.6)*(1-xr((ne-1.6)/.55)),je.y=Ga(He,Ye+.05*Mn(ne*21),Ri),je.vy=0,pi=l.run+Rt,je.dir=1,je.turn=-bs/2,je.v=0,je.o=l.o-.2+.45*Ri*Mn(ne*10.5)}else{let ne=je.duckT;je.duck&&(je.duckT+=W);let Ge=je.duck?ne<.18?-.6:He:an?-1+.8*$i(Mn(_e*5+sn*1.4)):-1.45+.65*Mn(_e*3.2+sn*2.6);je.vy+=((Ge-je.y)*42-13*je.vy)*W,je.y+=je.vy*W}let Bs=-2.75,ms=S(pi)+je.o;(is-Bs)*(je.y-Bs)<0&&g.drops(P.set(ms,.2,d(pi)),9,2.4),je.pitch+=(ws((je.y-is)/Ki(W,.001)*.1,-.55,.4)+Ri*(.07+.045*Mn(we?we.t*10.5+1.2:0))-je.pitch)*ha(9,W);let Hs=je.dir>0?-bs/2:bs/2;je.turn+=ws((Hs-je.turn)*6,-4.5,4.5)*W,je.g.position.set(ms,je.y+Le,d(pi)),je.g.rotation.set(je.pitch,je.turn+(Gt?0:.12*Mn(_e*7+sn)),Gt?0:.08*Mn(_e*3.1));let j=Gt?Ri>.1?1:0:je.duck?je.duckT<.3?1.15:ct>4.5?.55:0:1;je.froth+=(j-je.froth)*ha(Gt?7:9,W);let me=je.froth;if(je.f.visible=me>.02,je.f.position.set(ms,.06+Le,d(pi)),je.f.rotation.y=je.turn,je.f.scale.set(me*(1+.08*Mn(_e*9)),me*(1+.25*Mn(_e*7+sn)),me*(1+.05*Mn(_e*8+1))),je.drip=(je.drip||0)-W,je.drip<0&&je.y>-2.2&&(je.drip=.07,g.drops(P.set(ms+(Ar()-.5)*1.4,.15,d(pi)+(Ar()-.5)*.5),1,1.6,!0)),!et&&!we&&!Re.has(lt)&&m()&&l.run>=Fe.at-.25&&sn===Fe.sharks-1){Re.add(lt);let ne=!an&&l.run<Fe.at+3&&_t.slice(0,Fe.sharks).find(Ge=>$i(Ge.o-l.o)<1.65);ne&&!l.tall&&!l.whole?(we={k:ne,t:0},Rp(),g.slow(1.3,2.4),l.shock=2.6,g.count("cut")):g.count("swim")}}),Fe&&$i(Fe.at-l.run)<10&&(nn=!0),we){let je=we.t;we.t+=W;let sn=we.t;for(let nt of[.65,1.1,1.55])je<nt&&sn>=nt&&Rp();je<.7&&sn>=.7&&g.spill(),je<St&&sn>=St&&yc(),l.gap=sn<St?Mt*xr((sn-.02)/.3)+.03*Mn(sn*40):Mt*(1-xr((sn-St)/.16))-.14*Mn(ws((sn-St-.16)/.3,0,1)*bs),je<St+.16&&sn>=St+.16&&(g.hop(3.6),g.drops(P.set(S(l.run)+l.o,.3,d(l.run)),14,4)),sn>St+.6&&(we=null,l.gap=0)}return nn&&!l.sky&&!l.river}let Ne=new It;n.add(Ne);let Te=wt({lump:.45,freq:.4,round:!0}),ke=["stall","stallFar"].map(W=>{let _e=p(W,Te,Ne);return _e.scale.setScalar(H2),_e});for(let W of dc)t[W+"Far"]=Wt(e[W+"Far"]);let tt=x("stall",H2),ee=1.382,Ut=-.16,Yt=new WeakMap,en=["hatBush","hatCow"],$e=(W,_e)=>{if(Yt.has(W))return Yt.get(W);let Le=W.attributes.position,et=qa(Ut),Fe=Mn(Ut),lt=9,ze=-9,an=0;for(let je of new Set(W.index.array)){let sn=Le.getX(je),nt=Le.getY(je),rn=Le.getZ(je);if(ze=Ki(ze,nt),an=Ki(an,$i(sn),$i(rn)),!(_e&&Math.hypot(sn,rn)<.62))for(let ct of[bs-.2,bs,bs+.2])lt=Io(lt,nt*et-(rn*qa(ct)-sn*Mn(ct))*Fe)}let nn={low:lt,wide:an,mid:(lt+ze)/2,up:ws(.98-(ze-lt),.05,.3)};return Yt.set(W,nn),nn},Ve=new WeakMap,Me=W=>{let _e=t[W];if(W!=="hatPirate")return _e;if(Ve.has(_e))return Ve.get(_e);let Le=_e.attributes.position,et=_e.attributes.col,Fe=_e.index.array,lt=nn=>Le.getY(nn)<.53&&et.getX(nn)<.32&&et.getY(nn)<.32,ze=[];for(let nn=0;nn<Fe.length;nn+=3)lt(Fe[nn])&&lt(Fe[nn+1])&&lt(Fe[nn+2])||ze.push(Fe[nn],Fe[nn+1],Fe[nn+2]);let an=_e.clone();return an.setIndex(ze),Ve.set(_e,an),an},Oe=dc.slice(0,3).map((W,_e)=>{let Le=p(W,C,Ne);Le.renderOrder=2;let et=new xt(F,xi(c,.62));return et.renderOrder=1,et.frustumCulled=!1,Ne.add(et),{n:W,m:Le,dark:et,up:0,x:(_e-1)*1.42}}),U=null,a=null,fe=()=>{let W=Oe.map(Le=>Le.n),_e=g.stock().filter(Le=>!W.includes(Le)&&Le!==l.hat);Oe.forEach(Le=>{Le.n=_e.splice(Af(Ar()*_e.length),1)[0]})},z=p("hatBush",C,n);z.visible=!1;function Q(W,_e){let Le=v(Ec(l),30);if((Le!==a||!g.stock().includes(Oe[0].n))&&(a=Le,Le&&fe()),Ne.visible=tt.visible=l.mode!=="title"&&!!Le&&T(Le),!Ne.visible)return;Ne.position.set(w(Le)+XT,0,d(Le.at)),tt.position.x=Ne.position.x,tt.position.z=Ne.position.z;let et=$i(Le.at-l.run)>60;ke.forEach((lt,ze)=>{lt.visible=et===!!ze}),l.stage==="go"&&l.lost&&!U&&m()&&Le.at+1-l.run<.4&&Le.at+1-l.run>-3&&(U={q:Le,t:0,pick:1,done:-1,cost:Io(YT,Tt.coins)},l.stage="shop",document.body.classList.add("shop"),g.price(U.cost));let Fe=U&&U.done<0;if(U&&(U.t+=W),Fe&&h.seen){let lt=le();lt>=0&&(U.pick=lt)}if(Oe.forEach((lt,ze)=>{let an=Fe&&U.pick===ze;lt.up+=((an?1:0)-lt.up)*ha(12,W);let nn=$e(lt.m.geometry=Me(lt.n),en.includes(lt.n));lt.low=ee-nn.low,lt.mid=nn.mid;let je=nn.wide*2.5*(1-.35*lt.up);lt.dark.position.set(lt.x+.05,ee+.01,.1),lt.dark.scale.set(je,1,je*.9),lt.dark.visible=lt.m.visible=!(U&&U.done>=0&&U.pick===ze),et&&(lt.m.geometry=t[lt.n+"Far"]),lt.m.position.set(lt.x,lt.low+lt.up*nn.up*(1+.45*$i(Mn(_e*5))),.12+lt.up*.4),lt.m.rotation.set(Ut,bs+Ga(.2*Mn(_e+ze),.55*Mn(_e*3),lt.up),0)}),U&&U.done>=0){let lt=U.done;U.done+=W;let ze=ws((U.done-.35)/.7,0,1);g.mateHead(J,!0);let an=Oe[U.pick];ze<1?(z.visible=!0,P.set(Ne.position.x+an.x,1.3,Ne.position.z+.12).lerp(J,xr(ze)),P.y+=Mn(ze*bs)*2.6,z.position.copy(P),z.rotation.set(0,bs+xr(ze)*bs*5,0)):(z.visible=!1,l.hat||(l.hat=an.n,l.lost=!1,g.party(1.4),Ru(6))),U.done>1.9&&(U=null,l.stage="go",document.body.classList.remove("shop"))}}let le=()=>{let W=-1,_e=.34;return Oe.forEach((Le,et)=>{Le.m.getWorldPosition(P),P.y+=(Le.mid||.6)+Jh(P.x,P.z,y.position),P.project(y);let Fe=Math.hypot((P.x-h.x)*y.aspect,P.y-h.y);Fe<_e&&(_e=Fe,W=et)}),W},ce=new It,K=new It;n.add(ce),ce.scale.setScalar(Tf),ce.add(K),K.position.set(0,1.4,-1);let oe=p("chestBase",wt({lump:.45,freq:.5,round:!0}),ce);oe.geometry.computeBoundingBox();let Ce=oe.geometry.boundingBox.max.x*Tf,Pe=oe.geometry.boundingBox.max.z*Tf;p("chestLid",oe.material,K);let N=p("chestBaseFar",oe.material,ce),ge=p("chestLidFar",oe.material,K),De=K.children[0],Ue=x("chest",Tf),Xe=["#46a04a","#7dbb3c","#2f8a6b"],Qe=[["flowerPink","flowerPurple","flowerBlue"].map(W=>Wt(e[W])),Xe.map(W=>Wt(zr(e.jungleLeaf,"jungle",W))),[0,1,2].map(()=>Wt(e.lamb)),[0,1,2].map(()=>Wt(e.cog))],ht=9,We=9,qt=Qe[0].map(W=>{let _e=new xs(W,wt({lump:.4,freq:.8,glow:.05}),We);return _e.frustumCulled=!1,n.add(_e),_e}),yt=new xs(F,xi(c,.78),We*3);yt.renderOrder=-3,yt.frustumCulled=!1,n.add(yt);let at=[-1.35,-1.35,0,-1.48],Ht=[e.flowerPink,e.jungleLeaf,null,e.cog].map((W,_e)=>W&&Array.from({length:9},(Le,et)=>{let Fe=qa(at[_e]*et/8),lt=Mn(at[_e]*et/8),ze=0;for(let an=0;an<W.n;an++)ze=Ki(ze,Math.hypot(W.pos[an*3],W.pos[an*3+1])*Fe+W.pos[an*3+2]*lt);return ze})),un=W=>{let _e=ws(W,0,1)*8,Le=Io(7,Af(_e));return Ga(Ht[l.place][Le],Ht[l.place][Le+1],_e-Le)},Dn=[],xe=W=>{let _e=E(),Le=.7*W.k*_e;return Ki(...[[0,0],[Le,0],[-Le,0],[0,Le],[0,-Le]].map(([et,Fe])=>g.under(si-W.z*_e-Fe,S(si)+W.x*_e+et)))/_e},Be=(W,_e)=>{if(l.place!==2)return 0;let Le=E();W*=Le,_e*=Le;let et=Ki($i(W)/5.4,_e/2.9),Fe=1-xr((et-.82)/.26);return(K1*Fe-(l.river?.26*(1-Fe):0))/Le},Ee=9,Ae={t:0,lid:0,vl:0,hopT:9},ft=new $n,bt=new oi,Ot=new Ts,qe=qi();function tn(W,_e){for(let Le=0;Le<W;Le++)Dn.push({yaw:bs+(Ar()-.5)*2.4,x:(Ar()-.5)*2.6,y:2.4+l.high/E(),z:(Ar()-.5)*1.2,vx:(Ar()-.5)*8,vy:_e+Ar()*4.5,vz:(Ar()-.35)*6,r:Ar()*6,w:(Ar()-.5)*9,k:(.55+Ar()*.45)*(l.place===2?1.5:1),t:0});for(;Dn.length>We*3;)Dn.shift()}function Kt(W,_e){let Le=l.mode!=="title"&&si-l.run<Sc();ce.visible=Ue.visible=Le;for(let nt of[...qt,yt])nt.visible=Le&&Dn.length>0;if(!Le)return;N.visible=ge.visible=si-l.run>70,oe.visible=De.visible=!N.visible,l.stage==="gone"&&g.travel();let et=S(si),Fe=d(si);Ae.t+=W,Ae.hopT+=W,Ee+=W,l.chestT=Ae.t;let lt=l.place===2,ze=E(),an=M();ce.scale.setScalar(Tf*ze),l.stage==="go"&&l.run>=_()-.4&&(l.stage="chest",Ae.t=0,document.body.classList.add("chest"),Fa());let nn=0,je=0,sn=0;if(l.stage==="chest"){let nt=Ae.t%1.5;je=nt<.5?.45*Mn(nt/.5*bs):0,sn=nt<.5?.05*Mn(nt*38):0,nn=nt<.5?.12*Mn(nt/.5*bs):0}if(l.stage==="open"&&(nn=1.95,Ae.t>(lt?3.3:Ae.show||1.5)&&(l.stage="end",Ae.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),g.ended())),l.stage==="end"&&(nn=1.95),l.stage==="leap"&&(nn=Ae.t>an+.05?0:1.95,Ae.t>an*.6&&!Ae.stuck&&(Ae.stuck=!0,yc(),g.party(.9)),Ae.t>an+.05&&!Ae.shut&&(Ae.shut=!0,Ae.hopT=0,Ps(),Fa(),tn(lt?3:12,5)),Ae.t>an+1.4)){l.stage="gone";return}Ae.hopT<.45&&(je=.7*Mn(Ae.hopT/.45*bs),sn=.07*Mn(Ae.hopT*40)),Ae.vl+=((nn-Ae.lid)*160-Ae.vl*13)*W,Ae.lid=Ki(0,Ae.lid+Ae.vl*W),K.rotation.x=-Ae.lid,ce.position.set(et,je*ze+l.high,Fe),ce.rotation.z=sn,Ue.position.set(et,.06+l.high,Fe),Ue.scale.setScalar((lt?.62:1)*ze),Dn.forEach(nt=>{nt.t+=W,nt.bed=lt?0:xe(nt);let rn=nt.low=lt?Be(nt.x,nt.z):nt.bed+un(1)*nt.k;nt.y<rn&&!nt.vy&&(nt.y=rn),lt&&nt.y<=rn+.01&&nt.vy<=0&&Ar()<W*.55&&(nt.vy=3.4,nt.turn=(Ar()-.5)*2),nt.turn&&(nt.yaw+=nt.turn*W*2,nt.y<=rn&&(nt.turn=0)),(nt.y>rn||nt.vy>0)&&(nt.vy-=12*W,nt.x+=nt.vx*W,nt.y+=nt.vy*W,nt.z+=nt.vz*W,nt.r+=nt.w*W,nt.y<rn&&(nt.y=rn,nt.vy=nt.vy<-3?-nt.vy*.35:0,nt.vx*=.5,nt.vz*=.5,nt.vy||(nt.vx=nt.vz=0)))}),Dn.forEach((nt,rn)=>{if(nt.vy>0)return;let ct=.8*nt.k,Gt=ha(7,W);for(let ri=0;ri<rn;ri++){let pi=Dn[ri];if(pi.vy>0)continue;let Ri=nt.x-pi.x,is=nt.z-pi.z,Bs=ct+.8*pi.k,ms=Math.hypot(Ri,is)||.01;if(ms>=Bs)continue;let Hs=(Bs-ms)/ms*.5*Gt;Ri=(Ri||.01)*Hs,is*=Hs,nt.x+=Ri,nt.z+=is,pi.x-=Ri,pi.z-=is}let mn=Ce+ct-$i(nt.x),wn=Pe+ct-$i(nt.z);if(mn>0&&wn>0&&(mn<wn?nt.x+=(nt.x<0?-mn:mn)*Gt*1.6:nt.z+=(nt.z<0?-wn:wn)*Gt*1.6),lt&&!l.sky&&l.stage!=="leap"){let ri=nt.x-l.o,pi=nt.z-(si-l.run),Ri=1.3+ct-$i(ri),is=3+ct-$i(pi);Ri>0&&is>0&&(nt.x+=(ri<0?-Ri:Ri)*Gt*1.6)}}),qt.forEach((nt,rn)=>{for(let ct=0;ct<We;ct++){let Gt=Dn[ct*3+rn];if(!Gt)ft.makeScale(0,0,0);else{let ri=lt?Gt.landed=Gt.landed||Gt.y<Be(Gt.x,Gt.z)+.02:Gt.vy<=0&&Gt.y<Gt.low+.9*Gt.k?1:0;Gt.flat=(Gt.flat||0)+(ri-(Gt.flat||0))*ha(8,W),ft.compose(P.set(et+Gt.x*ze,(lt?Gt.y:Ki(Gt.y,Gt.bed+un(Gt.flat)*Gt.k))*ze,Fe+Gt.z*ze),lt?bt.setFromEuler(Ot.set(Mn(Gt.r)*.9*(1-Gt.flat),Gt.yaw,qa(Gt.r)*.9*(1-Gt.flat))):bt.setFromEuler(Ot.set(at[l.place]*Gt.flat,0,Gt.r)),qe.setScalar(Gt.k*ze*Io(1,Gt.t*6)))}nt.setMatrixAt(ct,ft);let mn=Gt&&!lt?ws(1-(P.y/ze-Gt.bed-.3)/3,0,1):0,wn=mn*ze*(Gt?Gt.k*(2.4+1.9*mn):0);ft.makeScale(wn,1,wn),mn&&ft.setPosition(et+(Gt.x-.14*Gt.k)*ze,Gt.bed*ze+.03,Fe+(Gt.z+.06)*ze),yt.setMatrixAt(ct*3+rn,ft)}nt.instanceMatrix.needsUpdate=!0}),yt.instanceMatrix.needsUpdate=!0}let bn=[[qi(4.4,8.4,24),qi(0,3.5,-4)],[qi(7.4,7,8.5),qi(3.9,5.7,-18)],[qi(7.6,8.4,30),qi(-.6,4.3,-2)]],Et=[[qi(50,26,58),qi(-4,10,19)],[qi(54,27,66),qi(-4,8.5,21)],[qi(52,25,72),qi(-3,19,9)]],$t={on:!1,p:qi(),l:qi()},zn=0,vn=k2({scene:n,M:e,blob:c,G:l,act:g,X:S,Z:d,seen:Sc,camera:y,next:v,onward:m,met:A}),Nn=F2({scene:n,M:e,blob:c,sheet:r,geo:t,G:l,act:g,X:S,Z:d,seen:Sc,camera:y,next:v,onward:m,met:A}),Tn=B2({scene:n,M:e,blob:c,sheet:o,geo:t,G:l,act:g,X:S,Z:d,seen:Sc,camera:y,onward:m,met:A}),Vt={snag:p("snag",C,n),fish:p("fish",C,n),flower:p("flowerPink",C,n)},pn=3.2;for(let W in Vt)Vt[W].visible=!1;let Pt=null,O=0,se=null,ve=qi(),Se=qi(),Ie=()=>{if(l.place>1||!m()||l.stage!=="go"||l.mode!=="collect"||l.tall||we||Pt)return null;let W=Ki(l.speed,4),_e=V&&!V.how&&!A.has(V.d)&&I[l.place].root.visible?V.d:null,Le=_e?(_e.at+1.3-l.run)/W:9;if(Le<pn&&Le>.1)return{food:"snag",long:Io(.55,Ki(.12,Le*.7)),who:_e};if(l.place){let lt=vn.hungry(pn);return lt?{food:"flower",long:.5,who:lt}:null}let et=Al.find(lt=>l.run<lt.at),Fe=et?(et.at-l.run)/W:9;return et&&!A.has(et)&&Fe<pn+.4&&Fe>.35?{food:"fish",long:.75,who:et}:null};function At(){if(l.place>1)return D().press();let W=Ie();return W?(g.hand(ve),Pt={...W,t:0,from:ve.clone(),p:ve.clone(),done:!1},A.add(W.who),wf(),g.count("fed"),W.food==="snag"?(V.how="fed",V.t=0,V.ate=!1,V.wait=W.long,I[l.place].snack.geometry=t.snag):W.food==="flower"?vn.feed(W.long):W.who.side=l.o>0?-1:1,!0):!1}function zt(W,_e){let Le=Ie();O+=((Le?1:0)-O)*ha(14,W),l.hold=!!Le,l.five=l.place>1?D().five:0,l.brace=l.place>1&&D().holding,Le&&(se=Le.food);for(let ze in Vt)Vt[ze].visible=!1;if(g.hand(ve),se&&O>.03&&!Pt){let ze=Vt[se];ze.visible=!0,ze.scale.setScalar(.72*O),ze.position.set(ve.x,ve.y+(se==="flower"?.5:se==="fish"?.42:.22)*O+.06*Mn(_e*9),ve.z),ze.rotation.set(se==="fish"?1.2:0,se==="fish"?0:.3,(se==="fish"?.35:.16)*Mn(_e*(se==="fish"?24:9)))}if(!Pt)return;let et=Vt[Pt.food],Fe=I[l.place].head;Pt.t+=W;let lt=Io(1,Pt.t/Pt.long);Pt.food==="snag"?(q.set(0,-.14,-1.42),Fe.updateWorldMatrix(!0,!1),Fe.localToWorld(q)):Pt.food==="flower"?vn.mouth(q):q.set(S(Pt.who.at)+Pt.who.side*7,.1,d(Pt.who.at)),Pt.done||(Se.copy(Pt.p),Pt.p.lerpVectors(Pt.from,q,lt),Pt.p.y+=Mn(lt*bs)*(Pt.food==="fish"?3:1.5),et.visible=!0,et.scale.setScalar(Ga(.72,1.05,lt)),et.position.copy(Pt.p),et.rotation.set(Pt.t*9,Pt.food==="fish"?bs/2*-Pt.who.side:0,0)),lt>=1&&!Pt.done&&(Pt.done=!0,Pt.food==="snag"?(Tp(),Sf()):Pt.food==="fish"?(Sl(),Sf(),g.drops(q,16,4),g.treat(P.copy(q).setY(1),3),g.party(1.2)):(Sf(),g.treat(q,3),g.party(1.2))),Pt.done&&Pt.food==="flower"&&vn.root.visible&&Pt.t<5?(et.visible=!0,et.scale.setScalar(1),et.position.copy(q),et.position.y-=.35,et.rotation.set(.5,0,.3*Mn(_e*6))):Pt.done&&(Pt=null)}function Dt(W){if(l.stage==="shop"&&U&&U.done<0&&U.t>.5){if(W){let Le=le();if(Le<0)return!0;U.pick=Le}let _e=U.cost;return U.done=0,z.geometry=t[Oe[U.pick].n],g.pay(_e,P.set(Ne.position.x,2.4,Ne.position.z)),_f(_e),g.price(0),!0}return l.stage==="chest"&&Ae.t>.4?(l.stage="open",Ae.t=0,Ae.vl=6,xc(),Fa(),l.place===3?Ae.show=g.reveal():ra(),tn(l.place===2?ht:We*3,6),g.burst(P.set(S(si),2.6*E()+l.high,d(si)),26,6),l.place!==3&&g.party(2),!0):(l.stage==="open"&&(Ee=0),l.stage!=="go")}let Nt=Array.from({length:40},()=>({})),ln=[],yn=0,Pn=(W,_e,Le,et,Fe,lt=null,ze=null,an=!1)=>{yn<Nt.length&&ln.push(Object.assign(Nt[yn++],{x:W,z:_e,r:Le,low:et,top:Fe,hit:lt,who:ze,tall:an}))},mt=W=>{W.vy-=7,g.drops(P.copy(W.g.position).setY(.2),8,2.6)};function Bn(){if(ln.length=yn=0,l.sky)return ln;if(l.place===1?vn.solids(Pn):l.place>1&&D().solids(Pn),l.place<2&&I[l.place].root.visible){let W=I[l.place].head.getWorldDirection(q);for(let _e of l.place?[.5,1.6]:[.2,1.2])Pn(B.x-W.x*_e,B.z-W.z*_e,l.place?1.15:.75,B.y-W.y*_e-(l.place?1.1+.5*_e:.6+.4*_e),B.y+1,null,null,!0)}for(let W of _t)W.g.visible&&W.y>-2.6&&Pn(W.g.position.x-Mn(W.turn)*-.5,W.g.position.z+qa(W.turn)*.5,.95,-1,W.y+2.5,mt,W);if(ce.visible&&l.place!==2)for(let W of[-1.45,0,1.45])Pn(S(si)+W,d(si),1.95,0,2.6,null,null,!0);return ln}return{solid:Bn,whip:W=>l.place===2?Nn.whip(W):null,press:Dt,skipShop(){U&&U.done<0&&(U=null,l.stage="go",document.body.classList.remove("shop"),g.price(0))},pick(W){U&&U.done<0&&(h.seen=!1,U.pick=ws(U.pick+W,0,2),Oa())},fresh(){qt.forEach((W,_e)=>{W.geometry=Qe[l.place][_e]}),l.high=l.place===2?K1:l.river?d1-.02:0,vn.root.visible=l.place===1,vn.fresh(),Nn.fresh(),Tn.fresh(),A.clear(),Pt=null,O=0,se=null,l.hold=!1;for(let W in Vt)Vt[W].visible=!1;V=null,we=null,Re.clear(),U=a=null,z.visible=I[0].snack.visible=I[1].snack.visible=!1,Dn.length=0,Ae={t:0,lid:0,vl:0,hopT:9};for(let W of _t)W.o=4,W.y=He,W.v=W.vy=W.froth=W.pitch=0,W.duck=null;l.gap=0},speed(W){if(l.stage!=="go")return 0;if(l.f<0)return W;let _e=(Le,et=1.5)=>{let Fe=Le-l.run;Fe>-3&&(W=Io(W,Ki(Fe*et,.8)))};if(l.sky)return l.run>si-150&&_e(_()+.2,.55),W;if(l.place===3&&(W=Tn.speed(W)),l.lost)for(let Le of Ec(l))l.run<Le.at+1.5&&_e(Le.at+1.2);return l.run>si-60&&_e(_()+.2),W},edge(W,_e){let Le=_e??l.run,et=l.tall&&_e===void 0?1:0;if(l.sky)return 8.8;let Fe=l.river?Io(6.3,ea(l.place,Le,dt.lane,W)-1.25):8.8,lt=(ze,an,nn)=>{let je=$i(ze-Le)-an;je<28&&(Fe=Io(Fe,Ga(nn,8.8,xr(ws(je/28,0,1)))))};for(let ze of Ec(l))W>0&&lt(ze.at,5+et,(l.river?4.1:5)-1.7*et);if(l.place<3&&lt(dr,4+et,4.7-.7*et),l.place===3)return Tn.edge(Fe,W,lt),Io(Fe,Tn.inner(W,Le));if(l.place<2)for(let ze of Mc)ze.side===W&&lt(ze.at,9+3*et,7.2-2.7*et);for(let ze of Tc(l))lt(ze.at,9,7.2);return Fe},drift(W){if(l.f<0)return W;if(l.sky)return l.run>si-125?0:l.mode==="collect"?W*2.2:W;if(l.run>si-45)return 0;if(l.lost){for(let _e of Ec(l))if($i(_e.at-6-l.run)<16)return 3.3}return l.place===3?Tn.drift(l.mode==="collect"?Tn.wander(W):W):l.mode!=="collect"?W:l.place>1?Nn.drift(W):(Mc.forEach(_e=>{_e.at-l.run<36&&l.run<_e.at+3&&(W=-_e.side*2)}),l.place?vn.drift(W):(Al.forEach((_e,Le)=>{let et=_e.at-l.run;et<40&&et>-4&&(et>38&&(l.dodge=_t[0].o>0?-1:1),W=l.plan.cut===Le?_t[0].o:_e.sharks>1?0:3.3*l.dodge)}),W))},get lookAtStall(){return!!U},get friend(){return l.f>0&&l.place<2&&I[l.place].root.visible&&B.z<d(l.run-6)?B:null},get cutting(){return!!we},get tied(){return l.place===3&&!l.sky&&Tn.tied},coinAt(W){if(l.place===3||l.sky)return 0;if(l.place>1)return Nn.coinAt(W);let _e=Mc.find(et=>W>et.at-30&&W<et.at+10);if(_e)return-_e.side*3.3;if(!l.place)return 0;let Le=Ra.find(et=>W>et.at-26&&W<et.at+9);return Le?Le.dir*4.4:0},get hungry(){return!!(l.place>1?D().meal():Ie())},feed:At,shift(W){B.z+=W,vn.shift(W),Nn.shift(W),Tn.shift(W),Pt&&(Pt.from.z+=W,Pt.p.z+=W)},busy(W,_e){return l.sky?!1:l.place===3?Tn.busy(W,_e):(l.place>1?[...ic,...sc,...sf]:[...Mc,...l.place?tc:Al]).some(Le=>W>Le.at-42&&W<Le.at+14)},lead(W,_e){l.place===3&&Tn.lead(W,_e)},step(W,_e){zn=W,zt(W,_e),re(),ue(W,_e),l.place===1&&vn.step(W,_e),l.place===2&&Nn.step(W,_e),l.place===3&&Tn.step(W,_e);let Le=rt(W,_e);return Q(W,_e),Kt(W,_e),Le},leap(){return l.stage==="leap"?ws(Ae.t/M(),0,1):l.stage==="gone"?1:-1},get choosing(){return l.stage==="end"&&Ae.t>.4&&Ee>.7},poke(){Ee=0},dive(){this.choosing&&(l.stage="leap",Ae.t=0,g.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),za())},camera(W,_e){if(U)return W.set(w(U.q)+5.9,3.1,d(U.q.at)+7.6),_e.set(w(U.q)+6.5,1.95,d(U.q.at)),!0;if(we&&we.t<St+.15)return W.set(S(l.run)+l.o+8.2,4.2,d(l.run)+6.2),_e.set(S(l.run)+l.o-.3,1.2,d(l.run)+.2),!0;if(l.sky){if(l.stage==="go")return $t.on=!1;let Le=S(si),et=d(si),Fe=$t.on?1-Q1(-2.6*zn):1,lt=Et[l.stage==="end"?1:l.stage==="leap"?2:0];return $t.on=!0,$t.p.lerp(lt[0],Fe),$t.l.lerp(lt[1],Fe),W.set(Le,0,et).add($t.p),_e.set(Le,0,et).add($t.l),!0}if(l.place===3&&Tn.camera(W,_e))return!0;if(l.stage!=="go"&&l.stage!=="shop"&&l.place===2){let Le=S(si),et=d(si),Fe=l.stage==="end"?bn[2]:l.stage==="open"&&Ae.t>.75&&Ae.t<2.85?bn[1]:bn[0],lt=$t.on?1-Q1(-3.4*zn):1;return $t.on=!0,$t.p.lerp(Fe[0],lt),$t.l.lerp(Fe[1],lt),W.set(Le,0,et).add($t.p),_e.set(Le,0,et).add($t.l),!0}if($t.on=!1,l.stage!=="go"&&l.stage!=="shop"){let Le=S(si),et=d(si);return l.stage==="end"?(W.set(Le+11.6,6,et+20.6),_e.set(Le-1.3,1.5,et+3.4)):(W.set(Le+9.6,5,et+16.2),_e.set(Le-1.2,2.3,et+3)),!0}return!1},hint(W){if(l.stage==="chest"&&Ae.t>1){let _e=E();return W.set(S(si)+.4*_e,1.2*_e+l.high,d(si)+1.6*_e),!0}return U&&U.done<0&&U.t>2.5&&!h.seen?(Oe[U.pick].m.getWorldPosition(W),W.y+=.4,!0):!1},showAll(W){for(let[_e]of $)_e.frustumCulled=!W;vn.showAll(W),Nn.showAll(W),Tn.showAll(W),W&&(vn.root.visible=!0);for(let _e of[Y,...I.flatMap(Le=>[Le.root,Le.snack,...Le.shades]),..._t.flatMap(Le=>[Le.g,Le.f]),Ne,tt,z,...Object.values(Vt),ce,Ue,...qt,yt,...$.flat()])_e.visible=W;W&&Dn.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:W=>l.place===3&&!l.sky?Tn.gaze(W):0,tight:(W,_e)=>l.place===3&&Tn.tight(W,_e)||l.place<3&&$i(W-dr)<3,headroom:()=>l.mode==="title"?1:l.place===3?Tn.headroom():dr-l.run<15&&dr-l.run>-3?0:1,low:()=>l.place===3&&l.mode!=="title"&&!l.sky?Tn.low():0,test:{sharks:_t,critters:vn,wild:Nn,flock:Tn,met:A,FOOD:Vt,hp:B,SIP:u,BEASTS:I,get toss(){return Pt},get bite(){return V},get shop(){return U},get chest(){return Ae},petals:Dn,hats:Oe}}}var{sin:Xs,cos:KT,max:Ac,min:G2,abs:ey,exp:X2,PI:Rf}=Math,sy=(n,e,t)=>n<e?e:n>t?t:n,es=(n,e,t)=>n+(e-n)*t,Hp=(n,e)=>1-X2(-n*e),jT=n=>(n=sy(n,0,1),n*n*(3-2*n)),ty=n=>(n=sy(n,0,1)-1,1+2.4*n*n*n+1.4*n*n),Uu=.53,Vp=3.4,ny=.72,Rl=-.3,iy=.88,Wp=[0,1.36,2.66],qp=.78;function Y2(n,e,t,i,s){let r=new It,o=new It,c=[...Yo];r.visible=!1,r.add(o);let l=(d,w,D)=>{let R=new xt(d,w);return R.frustumCulled=!1,D.add(R),R},h=d=>{let w=new It;return d.add(w),w},y={},g=(d,w,D,R=i)=>{let[C,k]=y[d]||(y[d]=Mu(n,e,d,w));return l(C,t.mats[w==="teal"?0:1],D),l(k,R,D),D},p=g("botCab","teal",h(o)),x=g("botNose","teal",h(o)),v=l(n.get("botHips"),i,o),T=g("botHead","teal",h(o),s);T.rotation.order="YXZ";let f=[-1,1].map(d=>{let w=g("botArm","teal",h(o),s),D=h(w);l(y.botFore?y.botFore[0]:(y.botFore=Mu(n,e,"botFore","tray"))[0],t.mats[1],D);let R=y.botCuff||(y.botCuff=Mu(n,e,"botFore","teal",y.botFore[1]));return l(R[0],t.mats[0],D),l(R[1],s,D),D.position.y=-1.02,{g:w,fore:D,s:d,x:0,z:.2,b:.5}}),m=[-1,1].map((d,w)=>{let D=h(r),R=g(w?"botLegR":"botLegL","tray",h(D)),C=g("botBoot","teal",h(D)),k=[w,w+2].map(L=>({m:l(n.get("wheel"),s,D),from:sp[L],z:L<2?-.6:.6}));return{g:D,tray:R,boot:C,wheels:k,s:d,x:0,z:0}}),_=l(n.get("key"),s,o),E=0,M=0,A=0,S=0;return{root:r,torso:o,head:T,seat:c,key:_,land(d){M=G2(1,d)},step(d,w,{k:D,speed:R,steer:C=0,lean:k=0,up:L=0,party:I=!1,five:F=0,face:Y=0,look:B=0,spin:q=0,roll:H=0,still:P=!1}){let J=(Ye,we)=>jT((D-Ye)/(we-Ye)),V=ty(J(.08,.66)),X=J(.1,.6),$=J(.3,.66),re=ty((D-.48)/.34),ue=ty((D-.7)/.3),u=G2(1,R/9)*J(.8,1),te=Math.floor(E*2);E+=d*(R>.5?.55+.35*u:0);let He=Xs(E*2*Rf)*u,Je=L>.5&&D>.8?1:0;M*=X2(-5*d),S+=(Je-S)*Hp(12,d);let Ze=M*KT(M*9)*.16;r.scale.set(es(1,iy,V)*(1+Ze*.4),es(1,iy,V)*(1-Ze),es(1,iy,V)*(1+Ze*.4)),A+=(Y-A)*Hp(5,d),r.rotation.set(0,A,0),r.position.x=.24*He*J(.8,1);let _t=P?.05*ey(Xs(w*5.2))+(I?.22*ey(Xs(w*7)):0):.1*ey(He),St=es(Uu,Vp,V);o.position.set(0,St+(_t-.16*J(0,.1)*(1-J(.1,.3)))*(D<1?D:1),Rl),o.rotation.set((.1*u-.16*S)*J(.7,1),-.16*He,(-k*1.4-.1*He+(P?(I?.1:.03)*Xs(w*(I?7:2.1)):0))*J(.6,1),"YXZ"),p.position.set(0,-Uu,-Rl),x.position.set(0,-Uu,-Rl+.95*J(.34,.74)),v.scale.setScalar(Ac(.01,$)),T.position.set(0,es(.9,1.77,ue),-.34),T.scale.setScalar(Ac(.01,ue)),T.rotation.set(-.1*u+.05*Xs(w*2.3)+.12*S,sy(B-C*1.2,-1,1),.07*Xs(w*1.7)+.1*He),f.forEach(Ye=>{let we=Ye.s*He,Re=.75*we,rt=.3+.12*u,Ne=.75+.35*we;S>.5?(Re=-.2,rt=2.35+.18*Xs(w*17+Ye.s),Ne=.25):F===Ye.s?(Re=.55,rt=1.75+.1*Xs(w*9),Ne=.35):I?(Re=.2,rt=Ye.s>0?2.45+.35*Xs(w*9):1.5+.35*Xs(w*7),Ne=Ye.s>0?.35+.3*Xs(w*9):.9):P&&(Re=.08*Xs(w*2.1),rt=.28+.05*Xs(w*2.1+Ye.s),Ne=.45);let Te=Hp(11,d);Ye.x+=(Re-Ye.x)*Te,Ye.z+=(rt-Ye.z)*Te,Ye.b+=(Ne-Ye.b)*Te,Ye.g.position.set(Ye.s*es(.5,1.42,re),es(.9,1.47,re),es(0,-.25,re)),Ye.g.scale.setScalar(Ac(.01,re)),Ye.g.rotation.set(Ye.x,0,Ye.s*Ye.z*J(.5,.95)),Ye.fore.rotation.set(Ye.b,0,0)}),m.forEach(Ye=>{let we=Ac(0,-Ye.s*He),Re=Ac(0,Ye.s*He),rt=S*Ye.s,Ne=-.42*we+.16*Re,Te=.26*we;S>.01&&(Ne=es(Ne,.75*rt,S),Te=es(Te,.1,S)),P&&I&&(Ne=0,Te=.1*Ac(0,Ye.s*Xs(w*7)));let ke=Hp(Je?10:16,d),tt=J(.7,1);Ye.x+=(Ne-Ye.x)*ke,Ye.z+=(Te-Ye.z)*ke,Ye.g.position.set(Ye.s*ny,St,Rl),Ye.g.rotation.set(Ye.x*tt,-Ye.s*.3*we*tt,Ye.s*Ye.z*tt),Ye.tray.position.set(-Ye.s*es(ny,.6,X),es(-Uu,.1,X),es(-Rl,-1.05,X)),Ye.tray.rotation.x=Rf/2*X,Ye.tray.scale.z=es(1,.77,X),Ye.boot.position.set(0,-Vp,-.05),Ye.boot.scale.setScalar(Ac(.01,$)),$<1&&(Ye.boot.position.y=es(-St+.5,-Vp,$)),Ye.wheels.forEach(ee=>{let Ut=J(.12,.6);ee.m.position.set(es(ee.from[0]-Ye.s*ny,0,Ut),es(ee.from[1]-St,.52-Vp,Ut)+.5*Xs(Ut*Rf),es(ee.from[2]-Rl,ee.z-.05,Ut)),ee.m.rotation.x=H})});let Mt=J(.2,.62);_.position.set(0,es(Wp[1]-Uu,.7,Mt)+.6*Xs(Mt*Rf),es(Wp[2]-Rl,.52,Mt)),_.rotation.z=q,_.scale.setScalar(es(qp,1.15,Mt));let Rt=J(.18,.78);return c[0]=es(Yo[0],-1.42,Rt),c[1]=es(Yo[1]-Uu,1.84,Rt)+1.3*Xs(Rt*Rf),c[2]=es(Yo[2]-Rl,-.25,Rt),u>.2&&!Je&&Math.floor(E*2)!==te}}}var{sin:or,cos:Cf,exp:QT,max:Fu,min:Ou,abs:zu,hypot:Q2,floor:eA,PI:e_}=Math,Xp={surf:[.62,2.29,-.55,0],duck:[0,1.52,-1.9,0],teddy:[0,1.29,-2.8,0],horns:[0,1.62,-2.9,0],cat:[-.3,2.32,-.55,0],sunnies:[0,1.86,-1.4,0],flowers:[0,0,0,1],dog:[.5,1.07,1.72,1],flag:[-1,2.44,.14,1],balloons:[-1.08,1.5,2.5,1],pinwheel:[.96,2.44,.14,1],rocketL:[-1.36,1.18,1.18,1],rocketR:[1.36,1.18,1.18,1]},Gp=Object.keys(Xp),t_=(n,e)=>{let t=new Map,i=[],s=[],r=[],o=[];for(let c=0;c<n.idx.length;c+=3){let l=[n.idx[c],n.idx[c+1],n.idx[c+2]];if(l.every(h=>e(n.pos[h*3],n.pos[h*3+1],n.pos[h*3+2])))for(let h of l){let y=t.get(h);y===void 0&&(y=i.length/3,t.set(h,y),i.push(...n.pos.slice(h*3,h*3+3)),s.push(...n.nrm.slice(h*4,h*4+4)),r.push(...n.col.slice(h*4,h*4+4))),o.push(y)}}return{pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}};function Xa(n,e,t,i=1e9){let{pos:s,idx:r}=n,[o,c,l]=e,[h,y,g]=t,p=i,x=-1;for(let A=0;A<r.length;A+=3){let S=r[A]*3,d=r[A+1]*3,w=r[A+2]*3,D=s[d]-s[S],R=s[d+1]-s[S+1],C=s[d+2]-s[S+2],k=s[w]-s[S],L=s[w+1]-s[S+1],I=s[w+2]-s[S+2],F=y*I-g*L,Y=g*k-h*I,B=h*L-y*k,q=D*F+R*Y+C*B;if(zu(q)<1e-12)continue;let H=o-s[S],P=c-s[S+1],J=l-s[S+2],V=(H*F+P*Y+J*B)/q;if(V<0||V>1)continue;let X=P*C-J*R,$=J*D-H*C,re=H*R-P*D,ue=(h*X+y*$+g*re)/q;if(ue<0||V+ue>1)continue;let u=(k*X+L*$+I*re)/q;u>1e-4&&u<p&&(p=u,x=A)}if(x<0)return null;let[v,T,f]=[r[x]*3,r[x+1]*3,r[x+2]*3],m=[0,1,2].map(A=>s[T+A]-s[v+A]),_=[0,1,2].map(A=>s[f+A]-s[v+A]),E=[m[1]*_[2]-m[2]*_[1],m[2]*_[0]-m[0]*_[2],m[0]*_[1]-m[1]*_[0]],M=Q2(...E)||1;return{p:[o+h*p,c+y*p,l+g*p],n:E.map(A=>A/M),d:p}}var n_=(n,e)=>{let t=0,i=0;for(let{m:g}of n)t+=g.pos.length/3,i+=g.idx.length;let s=new Float32Array(t*3),r=new Int8Array(t*4),o=new Uint8Array(t*4),c=new Uint16Array(i),l=new de,h=0,y=0;for(let{m:g,at:p,q:x,size:v}of n){let T=g.pos.length/3;for(let f=0;f<T;f++)l.fromArray(g.pos,f*3).multiplyScalar(v).applyQuaternion(x).add(p).toArray(s,(h+f)*3),l.set(g.nrm[f*4],g.nrm[f*4+1],g.nrm[f*4+2]).applyQuaternion(x),r[(h+f)*4]=l.x,r[(h+f)*4+1]=l.y,r[(h+f)*4+2]=l.z,r[(h+f)*4+3]=g.nrm[f*4+3];o.set(g.col,h*4);for(let f=0;f<g.idx.length;f++)c[y+f]=g.idx[f]+h;h+=T,y+=g.idx.length}return e({pos:s,nrm:r,col:o,idx:c})},$2=null,J2=new de(0,0,1),Z2=new de(0,1,0);function tA(n,e,t){$2||=[-.72,-.24,.24].map(r=>{let o=t_(n.toyGarland,(l,h,y)=>zu(l-r)<.235&&y>2.62),c=o.pos.slice();for(let l=0;l<c.length;l+=3)c[l]-=r,c[l+1]-=1.33+.05*or((r+.72)/.48*2),c[l+2]-=2.745;return{...o,pos:c}});let i=[],s=(r,o)=>{let c=Xa(e,r,o);if(!c)return;let l=i.length,h=new de(...c.n);h.dot(new de(...o))>0&&h.negate(),i.push({m:$2[l%3],at:new de(...c.p),q:new oi().setFromUnitVectors(J2,h).multiply(new oi().setFromAxisAngle(J2,l*1.3)),size:t.size||1})};(t.side||[]).forEach((r,o)=>{for(let c of[-1,1])s([c*4,t.y+(t.wave??.05)*or(o*2.2+c),r],[-c,0,0])});for(let[r,o]of t.back||[])s([r,o,6],[0,0,-1]);for(let[r,o]of t.top||[])s([r,6,o],[0,-1,0]);return n_(i,Wt)}function Yp(n,e,{low:t=.9,n:i=42,keep:s=[],size:r=1}){let{pos:o,idx:c}=e,l=[],h=0,y=7,g=()=>(y=y*16807%2147483647)/2147483647,p=[],x=new de,v=new de,T=new de,f=new de,m=new de,_=new de;for(let E=0;E<c.length;E+=3)f.fromArray(o,c[E]*3),m.fromArray(o,c[E+1]*3),_.fromArray(o,c[E+2]*3),h+=v.subVectors(m,f).cross(T.subVectors(_,f)).length(),l.push(h);for(let E=0;E<i*9&&p.length<i;E++){let M=g()*h,A=0,S=l.length-1;for(;A<S;){let C=A+S>>1;l[C]<M?A=C+1:S=C}let d=A*3;f.fromArray(o,c[d]*3),m.fromArray(o,c[d+1]*3),_.fromArray(o,c[d+2]*3);let w=g(),D=g();w+D>1&&(w=1-w,D=1-D),v.subVectors(m,f),T.subVectors(_,f);let R=v.clone().cross(T).normalize();x.copy(f).addScaledVector(v,w).addScaledVector(T,D),!(x.y<t||R.y<-.25||s.some(([C,k,L,I=.62])=>Q2(x.x-C,(x.y-k)*.5,x.z-L)<I)||p.some(C=>C.at.distanceToSquared(x)<.2*r*r))&&(Xa(e,[x.x+R.x*.02,x.y+R.y*.02,x.z+R.z*.02],[R.x,R.y,R.z],2.4)||p.push({m:n.woolTuft,at:x.clone(),q:new oi().setFromUnitVectors(Z2,R).multiply(new oi().setFromAxisAngle(Z2,g()*6)),size:r*(.62+g()*.42)}))}return n_(p,Wt)}var nA=[.62,2.39,-.455],K2=[-.595,.595],ry=new Ts(0,0,0,"YXZ"),j2=new oi;function iA(n,[e,t,i]){let s=i.size||1,r=i.turn||0,o=i.side||0,c=i.tip||0,l=[],h=[],y=new de,g=(d,w,D)=>j2.setFromEuler(ry.set(d,w,D,"YXZ")),p=(d,w)=>{let D;if(o){let R=i.y-w*Cf(c)-d*or(c),C=t+d*Cf(c)-w*or(c),k=Xa(n,[o*9,R,C],[-o,0,0]);D=k&&k.p[0]*o>0?[k.p[0],R,C]:null}else{let R=e+or(r)*d+Cf(r)*w,C=t+Cf(r)*d-or(r)*w,k=Xa(n,[R,9,C],[0,-1,0]);D=k?[R,k.p[1],C]:null}return D&&{l:d,a:w,q:D,up:o?D[0]*o:D[1]}};for(let d of K2)for(let w of[-.24,0,.24])for(let D of[-.1,0,.1]){let R=p((d+D)*s,w*s);R&&l.push(R)}for(let d=-1.44;d<1.46;d+=.12)for(let w of[-.18,0,.18]){let D=p(d*s,w*s*(zu(d)>1.1?.5:1)),R=(d+.095)/1.6;D&&h.push({q:D.q,u:(.155-(R<0?.17:.06)*R*R)*s})}let x=d=>Fu(-9,...l.filter(d).map(w=>w.up)),v=x(d=>d.l<0),T=x(d=>d.l>0),f=K2[1]*2*s,m=!i.flat&&v>-9&&T>-9?(v-T)/f:0,_=o&&!i.flat&&l.length?(x(d=>d.a<-.1*s)-x(d=>d.a>.1*s))/(.48*s):0;o?g(c,-Math.atan(m)*o,o*(-e_/2+aA(Math.atan(_),.6))):g(Math.atan(m),r,0);let E=ry.clone(),M=new de(0,1,0).applyQuaternion(j2),A=new de(e,o?i.y:0,t),S=-1e9;for(let{q:d,u:w=0}of[...l,...h])S=Fu(S,y.set(...d).sub(A).dot(M)-w);return A.addScaledVector(M,S-.025+(i.out||0)),{at:[A.x,A.y,A.z],tip:E.x,turn:E.y,roll:E.z,size:s}}var sA=null,rA=(n,[e,t,i])=>{let s=new Map;for(let r=0;r<n.pos.length;r+=3){let o=n.pos[r+1]-t;if(o>.13)continue;let c=n.pos[r]-e,l=n.pos[r+2]-i,h=`${Math.round(c/.09)},${Math.round(l/.09)}`,y=s.get(h);(!y||o<y[1])&&s.set(h,[c,o,l])}return[...s.values()]};function oA(n,e,[t,,i,s={}]){let r=s.size||1,o=.75*r,{pos:c,idx:l}=n,h=[],y=new Ts(0,0,0,"YXZ"),g=new de,p=new Map;for(let f=0;f<l.length;f+=3){let[m,_,E]=[l[f]*3,l[f+1]*3,l[f+2]*3];Ou(c[m],c[_],c[E])<t+o&&Fu(c[m],c[_],c[E])>t-o&&Ou(c[m+2],c[_+2],c[E+2])<i+o&&Fu(c[m+2],c[_+2],c[E+2])>i-o&&h.push(l[f],l[f+1],l[f+2])}let x=(f,m)=>{let _=Math.round(f/.04),E=Math.round(m/.04),M=_*4096+E;if(!p.has(M)){let A=Xa({pos:c,idx:h},[_*.04+.003,9,E*.04+.003],[0,-1,0]);p.set(M,A?A.p[1]:-9)}return p.get(M)},v=s.lean??.5,T=null;for(let f=-v;f<v+.01;f+=v/5||1)for(let m of s.level?[0]:[-.2,-.1,0,.1,.2]){y.set(f,s.turn||0,m);let _=e.map(A=>(g.set(...A).multiplyScalar(r).applyEuler(y),g.y-x(t+g.x,i+g.z))),E=Ou(..._),M=0;for(let A of _)M+=Ou(A-E,.3*r);M=M/_.length+.02*r*(zu(f)+zu(m)),(!T||M<T.air)&&(T={air:M,y:-E,tip:f,roll:m})}return{...s,at:[t,T.y-(s.sink??.03)*r,i],tip:T.tip,turn:s.turn||0,roll:T.roll,size:r}}var aA=(n,e)=>Fu(-e,Ou(e,n));function i_(n,e,t){let i=wt({lump:.4,freq:.7,round:!0,rider:!0}),s={},r=(R,C,k)=>{let L=new xt(R,i);return k&&L.position.set(...k),L.frustumCulled=!1,C.add(L),L},o=(R,C,k)=>r(n.get(R),C,k);for(let R of Gp){let C=new It,k=new It;C.rotation.order="YXZ",C.add(k),k.visible=!1,s[R]={seat:C,g:k,t:9}}let c=(R,C,k)=>r(k||n.get(R),s[C].g,Xp[C].slice(0,3).map(L=>-L)),l=[c("toySurf","surf"),r(n.get("toyBoard"),s.surf.g,nA.map(R=>-R))];c("toyDuck","duck"),c("toyTeddy","teddy"),c("toyHorns","horns"),c("toyPuss","cat"),c("toySunnies","sunnies");let h=c("toyGarland","flowers"),y=h.geometry,g=s.dog.g,p=o("pup",g),x=o("pupHead",g,[0,.78,-.06]),v=o("pupTail",g,[0,.2,.33]),T=s.flag.g,f=s.balloons.g;o("toyFlag",T),o("balloons",f);let m=s.pinwheel.g;o("pinStick",m);let _=o("pinWheel",m,[0,.9,.07]),E=["rocketL","rocketR"].map((R,C)=>(c("",R,Wt(t_(e.toyRockets,k=>C?k>0:k<0))),o("flame",s[R].g,[0,0,.92]))),M=R=>R==="rockets"?[s.rocketL,s.rocketR]:[s[R]],A=new Map,S=R=>{let C=R.c.toys,k={};for(let L of Gp){if(L==="flowers"){k[L]=R.id==="ute"?{to:t[1],at:[0,0,0],geo:y}:C.flowers?{to:R.seatFor(C.flowers.on,1),at:[0,0,0],geo:tA(e,R.surface(C.flowers.on),C.flowers)}:null;continue}let I=R.id==="ute"?Xp[L]:L==="rocketL"&&C.rockets?[C.rockets[0]&&-C.rockets[0],...C.rockets.slice(1)]:L==="rocketR"?C.rockets:C[L];if(!I){k[L]=null;continue}let[F,Y,B,q={}]=I;if(R.id==="ute"){k[L]={to:t[q],at:[F,Y,B],turn:L==="dog"?-.25:0};continue}if(L==="surf"&&typeof B=="object"){k[L]={to:R.seatFor(B.on,Y),...iA(R.surface(B.on),I)};continue}if(F===null){let H=L==="rocketL"?-1:1,P=Xa(R.surface(q.on),[H*6,Y,B],[-H,0,0]);F=P?P.p[0]-H*.02:H}if(Y===null&&L==="cat"){k[L]={to:R.seatFor(q.on,B),...oA(R.surface(q.on),sA||=rA(e.toyPuss,Xp.cat),I)};continue}if(Y===null){let H=Xa(R.surface(q.on),[F,9,B],[0,-1,0]);Y=H?H.p[1]:1}k[L]={to:R.seatFor(q.on,B),at:[F,Y,B],...q}}if(C&&k.surf&&((C.rockets||[])[3]||{}).board){let{at:L,tip:I,turn:F,roll:Y,size:B}=k.surf,q=new de(0,1,0).applyEuler(ry.set(I,F,Y,"YXZ")).multiplyScalar(.13*B+.2*C.rockets[3].size);k.rocketB=[L[0]+q.x,L[1]+q.y,C.rockets[2]+.1]}return A.set(R,k),k},d=null,w=[],D=()=>{let R=d&&A.get(d);R&&R.rocketB&&s.rocketR.seat.position.set(...w.includes("surf")?R.rocketB:R.rocketR.at)};return{all:s,fit(R){if(d===R)return;d=R;let C=A.get(R)||S(R);l.forEach((k,L)=>{k.visible=R.id==="ute"==!L});for(let k of Gp){let{seat:L}=s[k],I=C[k];if(!I){L.removeFromParent();continue}I.to.add(L),L.position.set(...I.at),L.rotation.set(I.tip||0,I.turn||0,I.roll||0),L.scale.setScalar(I.size||1),I.geo&&(h.geometry=I.geo)}D()},show(R){w=R;for(let{id:C}of Hr)for(let k of M(C))k.g.visible=R.includes(C);D()},pop(R){for(let C of M(R))C.g.visible=!0,C.t=0},boost:0,get flames(){return E},get lit(){return s.rocketL.g.visible},step(R,C,k,L,I){let F=Ou(1,k/9),Y=.2+.8*F;for(let B of Gp){let q=s[B];q.t>1.2||(q.t+=R,q.g.scale.setScalar(q.t>1.2?1:Fu(.01,1-QT(-q.t*6)*Cf(q.t*15))))}g.visible&&(x.rotation.set(.1*or(C*2.3),I*.8,.1*or(C*1.3)),v.rotation.z=.7*or(C*13),p.rotation.z=-L*.25,g.position.y=.03*zu(or(C*9))*F),T.visible&&T.rotation.set(.1*Y+.05*or(C*7),.35*or(C*6)*Y,.07*or(C*5)-L*.4),f.visible&&f.rotation.set(.32*Y+.08*or(C*2.7),0,.12*or(C*2.1)-L*.6+.12),m.visible&&(_.rotation.z-=R*(1.2+k*1.1)),s.rocketL.g.visible&&E.forEach((B,q)=>{let H=this.boost,P=1+.55*H;B.scale.set(P,P,.45+.75*F+1.5*H+(.18+.22*H)*or(C*31+q*2)),B.rotation.z=eA(C*12+q)*1.3%(e_*2)})}}}var Rc="own",r_=n=>n.map(e=>(e/255)**2),oy=n=>{let[e,t,i]=r_(n);return .3*e+.55*t+.15*i};function Bu(n,e,t){let i=e.map(y=>typeof y=="string"?vs(fr[y]):y),s=oy(i[0]),r=n.attributes.col.array,o=r.length/4,c=new Uint8Array(o*2),l=new Map(i.map(y=>[y.join(),[255,s_(oy(y)/s)]]));t&&l.set(vs(fr[t]).join(),[118,128]);for(let y=0;y<o;y++){let g=[r[y*4],r[y*4+1],r[y*4+2]],p=g.join(),x=l.get(p);x||l.set(p,x=lA(g,i)?[255,s_(oy(g)/s)]:[0,128]),c[y*2]=x[0],c[y*2+1]=x[1]}let h=new Zi;for(let y in n.attributes)h.setAttribute(y,n.attributes[y]);return h.setAttribute("coat",new wi(c,2,!0)),h.setIndex(n.index),h.boundingSphere=n.boundingSphere,h}var s_=n=>Math.round(Math.max(.35,Math.min(1.35,n))/2*255),lA=(n,e)=>e.some((t,i)=>e.some((s,r)=>{if(r<=i)return!1;let o=s.map((l,h)=>l-t[h]),c=Math.max(0,Math.min(1,o.reduce((l,h,y)=>l+h*(n[y]-t[y]),0)/o.reduce((l,h)=>l+h*h,0)));return t.every((l,h)=>Math.abs(l+o[h]*c-n[h])<5)}));function $p({front:n=2.8,back:e=2.8,low:t=.6,high:i=1.3,rows:s=[0,0,0,0],trim:r}={}){let o={uCoat:{value:new de(1,1,1)},uKind:{value:0},uBare:{value:1},uShape:{value:new Pi(-n,(n+e)*.8,t,i)},uRows:{value:new Pi(...s)},uTrim:{value:r?1:0}},c={id:Rc,mat(l,[h,y,g]=[0,0,0],p=1,[x,v,T,...f]=[0,0,0]){let m=wt({round:!0,...l,coat:!0,rider:!0});return Object.assign(m.uniforms,o,{uAt:{value:new Pi(h,y,g,p)},uClimb:{value:new de(x,v,T)},uWrap:{value:new de(f[0]||0,f[1]||0,f.length)}}),m},set(l){let h=mr.find(y=>y.id===l);c.id=h?l:Rc,o.uBare.value=h?0:1,o.uKind.value=h&&h.kind||0,h&&o.uCoat.value.set(...r_(vs(h.c)))}};return c}var{sin:On,cos:If,max:Rr,min:Lo,abs:Hu,exp:cA,floor:Pf,atan2:uA,PI:ts}=Math,ls=(n,e)=>1-cA(-n*e),Gr=(n,e,t)=>n+(e-n)*t,vr=(n,e,t)=>n<e?e:n>t?t:n,Po=n=>(n=vr(n,0,1),n*n*(3-2*n)),hA=n=>"car"+n[0].toUpperCase()+n.slice(1);function fA(n,e,t){let{pos:i,nrm:s,col:r,idx:o}=n,c=[],l=[],h=[],y=[],g=new Map,p=T=>(i[T*3+2]-e)*t,x=T=>{let f=g.get(T);if(f===void 0){f=c.length/3,g.set(T,f),c.push(i[T*3],i[T*3+1],i[T*3+2]);for(let m=0;m<4;m++)l.push(s[T*4+m]),h.push(r[T*4+m])}return f},v=(T,f)=>{let m=T<f?`${T},${f}`:`${f},${T}`,_=g.get(m);if(_===void 0){let E=p(T)/(p(T)-p(f));_=c.length/3,g.set(m,_);for(let M=0;M<3;M++)c.push(Gr(i[T*3+M],i[f*3+M],E));for(let M=0;M<4;M++)l.push(Math.round(Gr(s[T*4+M],s[f*4+M],E))),h.push(Math.round(Gr(r[T*4+M],r[f*4+M],E)))}return _};for(let T=0;T<o.length;T+=3){let f=[o[T],o[T+1],o[T+2]],m=[];for(let _=0;_<3;_++){let E=f[_],M=f[(_+1)%3];p(E)>=0&&m.push(x(E)),p(E)>=0!=p(M)>=0&&m.push(v(E,M))}for(let _=2;_<m.length;_++)y.push(m[0],m[_-1],m[_])}return Wt({pos:new Float32Array(c),nrm:new Int8Array(l),col:new Uint8Array(h),idx:c.length/3>65535?new Uint32Array(y):new Uint16Array(y)})}function h_({kit:n,M:e,ute:t,scene:i,fetchFile:s}){let r={lump:.45,freq:.36},o={lump:.4,freq:.7},c=wt({lump:.4,freq:.7,round:!0,rider:!0}),l={},h={},y=(f,m,_=c,E)=>{let M=new xt(n.get(f,E),_);return M.frustumCulled=!1,m.add(M),M},g=(f,m)=>{let _=new It;return m&&_.position.set(...m),f.add(_),_},p=new Yi(2,2,12,12);p.rotateX(-ts/2);{let f=p.attributes.uv;for(let m=0;m<f.count;m++)f.setY(m,1-f.getY(m))}let x=new xt(p,xi(null,.66));x.renderOrder=-3,x.material.depthTest=!1,x.frustumCulled=!1,x.visible=!1,x.position.y=.055,i.add(x);function v(f,m){let _=vl(f),E=hA(f),M=g(t);M.visible=!1;let A=(_.cut===void 0?[0]:[0,1]).map(()=>{let J=g(M);return{g:J,shell:g(J)}}),S=A[A.length-1],d=J=>_.cut===void 0||J<_.cut?A[0]:S,w=_.walks||_.float!==void 0?g(A[0].shell):A[0].shell,D=e[E].pos.reduce((J,V,X)=>X%3===2?Rr(J,-V):J,0),R=e[E].pos.reduce((J,V,X)=>X%3===2?Rr(J,V):J,0),C=$p({front:D,back:R,low:_.walks?1.1:.55,high:_.walks?1:1.3,rows:_.rows,trim:_.trim}),k=C.mat(r,void 0,1,_.climb&&_.climb[""]),L=(J,V,X,$,re=_.coat)=>{let ue=n.get(J,$),u=new xt(Bu(ue,re),C.mat(o,X,1,_.climb&&_.climb[J.slice(E.length)]));return u.frustumCulled=!1,V.add(u),u},I=new xt(Bu(n.get(E),_.coat,_.trim),k),F=(_.wheels||[]).map(([J,V,X,$,re,ue,u])=>{let te=d(V),He=g(te.g,[J,X,V]),Je=_.rims?L(re,He,[J,X,V],{hub:_.rims},[_.rims]):y(re,He,c),Ze=X/(re==="wheel"?.52:.5);return Je.scale.set(Ze*$,Ze,Ze),{hub:He,w:Je,x:J,y:X,z:V,r:X,up:0,steers:ue}});I.frustumCulled=!1,w.add(I);let Y=null,B={id:f,c:_,coat:C,root:M,halves:A,wheels:F,body:w,mate:_.mate,driver:_.driver,mateIn:_.walks||_.float!==void 0?w:d(_.mate[2]).shell,driverIn:_.walks||_.float!==void 0?w:d(_.driver[2]).shell,shadow:m,move:()=>!1,fleece:null,head:null,perch:null,front:0,back:0,seatFor:(J,V)=>J==="head"?B.head:_.walks||_.float!==void 0?w:d(V).shell,surface:J=>e[J==="head"?E+"Head":E],part(J){if(!(_.cut===void 0||J===!I.visible)&&(I.visible=!J,J&&!Y&&(Y=[-1,1].map((V,X)=>{let $=A[X].shell,re=new xt(Bu(fA(e[E],_.cut,V),_.coat,_.trim),k),ue=L(E+"Cut",$);return re.frustumCulled=!1,$.add(re),ue.position.z=_.cut+V*.059,[re,ue]})),Y))for(let V of Y)for(let X of V)X.visible=J}};u_[f]&&(B.move=u_[f]({car:B,c:_,own:E,add:y,dab:L,group:g,fine:c,kit:n,body:w,root:M}));let[q,H,P]=_.perch;return B.front=D,B.back=R,B.wide=Lo(1.5,Rr(.75,e[E].pos.reduce((J,V,X)=>X%3?J:Rr(J,Hu(V)),0),...(_.wheels||[]).map(J=>Hu(J[0])+Rr(.28,.48*J[2])))),B.perch=[q,H??(Xa(e[E],[q,9,P],[0,-1,0])||{p:[0,1.4]}).p[1],P],B.fleece=new xt(Yp(e,e[E],{low:.95,keep:[_.mate,[_.driver[0],_.driver[1]+.6,_.driver[2]]]}),c),B.fleece.frustumCulled=!1,B.fleece.visible=!1,w.add(B.fleece),B}function T(f){return l[f]?Promise.resolve(l[f]):h[f]||=s(`rides/${f}.bin`).then(m=>{for(let[E,M]of Object.entries(Zh(m)))e[E]||(e[E]=M);let _=new Nr(new Uint8Array(m,m.byteLength-65536,65536),256,256,pu);return _.magFilter=ss,_.minFilter=no,_.generateMipmaps=!0,_.anisotropy=4,_.needsUpdate=!0,l[f]=v(f,_)}).catch(m=>{throw delete h[f],m})}return{load:T,made:l,shade:x,dress(f){x.material.uniforms.map.value=f.shadow,x.scale.set(f.c.shade,1,f.c.shade)}}}var Jp=({hip:n,front:e,wide:t,back:i,neck:s,tail:r,beat:o,stride:c=.5,brisk:l=1,wild:h=0})=>({own:y,dab:g,group:p,body:x,car:v})=>{let T=[[-t,e],[t,e],[-t,i],[t,i]].map(([R,C])=>{let k=p(v.halves[0].shell,[R,n,C]);return g(y+"Leg",k,[R,n,C]),k}),f=p(x,s),m=p(x,r);g(y+"Head",f,s),g(y+"Tail",m,r),f.rotation.order="YXZ",v.head=f;let _=0,E=0,M=0,A=0,S=-1,d=1,w=2.2,D=0;return(R,C,k)=>{let L=k.brace?0:Lo(1,k.speed/9),I=k.speed>.4&&!k.brace?(1.1+L*1.9)*l:0,F=Pf(_*2),Y=k.up>.4&&!k.brace,B=k.fun>0&&!h?On((1.6-k.fun)/1.6*ts):0;_+=I*R;let q=0,H=0,P=0;if(h){let ue=k.brace||Y||k.dive>.05||k.shock;k.fun>D+.5&&!ue&&(S=0,d=1.45),D=k.fun,S>=0?(S+=R/(.95*d),(S>1||ue)&&(S=-1,w=2.4+2.2*Math.random())):I&&L>.4&&!ue&&(w-=R)<0&&(S=0,d=.85+.25*Math.random()),S>=0&&(q=On(ts*vr(S/.4,0,1)),H=On(ts*vr((S-.3)/.62,0,1)),P=On(ts*S)*d)}let J=(.24*q-.42*H)*d,V=If(J),X=On(J);T.forEach((ue,u)=>{let te=(_+o[u])*2*ts,He=k.brace?(u<2?.13:-.13)+.035*On(C*2.3+u%2*ts):Y?u<2?Gr(.8,1.4,k.dive):-.8:H>.02&&u>1?Gr(On(te)*.4,-1.45,H):q>.02&&u<2?1.15*q:B&&u<2&&A?1.1*B+.25*On(C*14+u*3):I?On(te)*(.14+c*L):0;if(ue.rotation.x+=(He-ue.rotation.x)*ls(Y?9:30,R),ue.position.y=n+(Y||!I?0:Rr(0,If(te))*.16*L),h){let Je=u<2?e:i,Ze=n*V-Je*X+.32*P-n;ue.position.z=n*X+Je*V,ue.position.y+=Rr(u<2?-.16:0,Ze)}});let $=I?Hu(On(_*2*ts+.6)):0;A=l>1?1:0,x.position.y=$*.12*L+.02*On(C*2.1)+.3*B*A+.32*P,x.rotation.set((I?.03*L*On(_*4*ts):0)+.2*B*A+J,0,k.brace?.035*On(C*2.3):.022*L*On(_*2*ts));let re=.5*On(C*.7)*Rr(0,On(C*.23));return E+=((k.look!==null?vr(k.look,-.8,.8):-k.steer*1.1+re)*(1-k.dive)-E)*ls(4,R),M+=((k.shock?.35:.05*On(C*1.5)+.07*On(_*4*ts+1)*L+.42*B*(1-A))-.5*k.dive+.3*q-.45*H-M)*ls(9,R),f.rotation.set(M,E,.04*On(C*1.9)),m.rotation.set(-.35*L-.1*On(C*2.3)-1.3*H,0,.42*On(C*3.1)*(.5+.5*On(C*.9))),!!I&&!Y&&Pf(_*2)!==F}},ay=({own:n,add:e,car:t,group:i},[s,r,o])=>{let c=[-.44,.44].map((y,g)=>{let p=i(t.halves[o<t.c.cut?0:1].shell,[s+y,r,o]),x=wt({lump:.4,freq:.7,round:!0});return e(n+"Lamp",p,x,g?void 0:{lampBlue:[236,52,40]}),{g:p,lit:x}}),l=0,h=0;return(y,g,p)=>(h+=((p.siren||p.party?1:0)-h)*ls(6,y),l+=y*(1.1+.7*h),c.forEach(({g:x,lit:v},T)=>{let f=On((l+T*.5)*2*ts),m=Rr(0,f)*(.45+.55*h);x.scale.set(1+.26*m,.86+.5*m,1+.26*m),v.uniforms.uGlow.value=h*Po(f*2.4+.2)*.85}),!1)},dA=[-.42,2.02,1.72],o_=[-.42,1.28,1.02],a_=[[.13,2.05,.62],[.36,1.5,2.35],[.72,1.25,4.3]],ly=[.46,1.46,-.72],l_=[0,1.78,-1.62],pA=[0,-1.42,0],c_=[[.62,.02,.02],[-.1,.36,.3],[-.34,1.72,1.7]],mA=n=>{let e=vr(n,-1,1),t=e<0?0:1,i=e<0?e+1:e;return c_[t].map((s,r)=>Gr(s,c_[t+1][r],i))},u_={cow:Jp({hip:1.16,front:-.66,wide:.38,back:.98,neck:[0,1.66,-.86],tail:[0,1.8,1.36],beat:[0,.5,.55,.05]}),unicorn:Jp({hip:1.28,front:-.62,wide:.29,back:.84,neck:[0,1.72,-.72],tail:[0,1.82,1.22],beat:[0,.5,.55,.05],stride:.62,brisk:1.12}),camel:Jp({hip:1.36,front:-.66,wide:.3,back:.88,neck:[0,1.74,-.92],tail:[0,1.8,1.18],beat:[0,.5,.08,.58],stride:.46,brisk:.86}),bull:Jp({hip:1.16,front:-.68,wide:.4,back:.98,neck:[0,1.62,-.92],tail:[0,1.8,1.36],beat:[0,.5,.55,.05],stride:.56,brisk:1,wild:1}),dodgem({own:n,add:e,car:t,group:i}){let s=i(t.halves[1].shell,[0,3.66,1]),r=e(n+"Spark",s);return(o,c,l)=>{let h=Pf(c*11),y=On(h*12.9898)*43758.5453,g=y-Pf(y),p=l.fun>0||l.speed>1&&g<.42+.5*Lo(1,l.slide||0);return s.visible=p,p&&(s.rotation.set(g*7,g*40,0),s.scale.setScalar(.55+.75*g+(l.fun>0?.5:0)),r.position.y=.03),!1}},fire(n){let e=ay(n,[0,2.5,-1.94]),t=n.group(n.car.halves[1].shell,[.52,2.44,2.62]);n.add(n.own+"Ladder",t);let i=0;return(s,r,o)=>(e(s,r,o),i+=((o.fun>0?1:o.party?.55+.35*On(r*2.4):0)-i)*ls(4.5,s),t.rotation.x=(.95*i+.004*On(r*17)*Lo(1,o.speed/9))*(1-o.dive),!1)},ambo:n=>ay(n,[0,2.59,-.62]),police:n=>ay(n,[0,2.06,-.06]),crane({own:n,add:e,group:t,car:i}){let s=i.halves[1].shell,r=t(s,dA),o=t(r),c=t(s),l=t(c),h=t(l),y=t(l),g=t(s,o_),p=t(s,o_);r.rotation.order="YXZ",l.rotation.order="ZXY",e(n+"Boom",r),e(n+"Tip",o),e(n+"Hook",h),e(n+"Rope",y),e(n+"Tube",g),e(n+"Ram",p),i.arm=r,i.bucket=h;let x=0,v=0,T=.3,f=1,m=2.2,_=0,E=0,M=0,A=0,S=0,d=0,w=new de,D=new de;return(R,C,k)=>{let L=k.fun>0?1-k.fun/1.6:0,I=L?Po(L/.28)*(1-Po((L-.52)/.46)):0,F=k.party&&!L?.45+.45*On(C*5):k.lift||0;x+=(F-x)*ls(4.5,R);let Y=vr(x,-1,1),B=Y<0?0:1,q=Y<0?Y+1:Y,[H,P,J]=a_[B].map((te,He)=>Gr(te,a_[B+1][He],q)),V=k.dive;T+=(Gr(Gr(H,.16,I),.05,V)+.008*On(C*1.4)-T)*ls(7,R),f+=(Gr(m<1.85||I>0?2.05:P,.35,V)-f)*ls(8,R),m+=(Rr(Gr(Gr(J,.8,I),2.1,V),2.05*(1-Po((f-1.55)/.35)))-m)*ls(9,R);let X=vr(-.4*(k.swing||0)-.1*k.steer,vr(-(T-.16)*1.8,-.4,0),.4);v+=(X*(1-V)-v)*ls(4,R),r.rotation.set(T,v,0),o.position.z=-2.4-f,w.set(0,-.02,-2.56-f).applyEuler(r.rotation).add(r.position),c.position.copy(w);let $=Rr(.3,w.y-.16-m),re=vr((k.steer-S)/Rr(R,.004),-6,6),ue=vr((k.speed-d)/Rr(R,.004),-14,14);S=k.steer,d=k.speed,A+=(-(9/(.7+$))*E-1.1*A+.3*re+.5*On(C*1.9))*R,M+=(-(9/(.7+$))*_-1.1*M+.1*ue+.3*On(C*1.3))*R,E=vr(E+A*R,-.45,.45)*(1-.8*V),_=vr(_+M*R,m<2?-.03:-.35,.3)*(1-.8*V),l.rotation.set(_,0,E),y.scale.y=$,h.position.y=-$,D.set(0,-.16,-1.15).applyEuler(r.rotation).add(r.position).sub(g.position);let u=D.length();for(let te of[g,p])te.rotation.set(Math.asin(vr(D.y/u,-1,1)),uA(-D.x,-D.z),0,"YXZ");return p.scale.z=u,!1}},hover({own:n,add:e,group:t,body:i}){let s=[-.6,.6].map(o=>{let c=t(i,[o,1.52,2]);return e(n+"Fan",c),c}),r=0;return(o,c,l)=>(r+=o*(9+l.speed*1.6+(l.fun>0?14:0)),s.forEach((h,y)=>{h.rotation.z=y?r:-r}),!1)},ship({add:n,group:e,body:t}){let i=[-.92,.92].map(s=>{let r=e(t,[s,.7,1.9]);return n("flame",r).scale.setScalar(1.35),r});return(s,r,o)=>{let c=Lo(1,o.speed/9)+(o.fun>0?.8:0);return i.forEach((l,h)=>{l.scale.set(1,1,.45+.75*c+.18*On(r*31+h*2)),l.rotation.z=Pf(r*12+h)*1.3%(ts*2)}),!1}},boat({own:n,add:e,group:t,body:i,car:s,c:r}){let o=t(i,[0,.78,2.58]);o.rotation.order="YXZ",e(n+"Motor",o),s.tow=t(i,r.river.pole);let c=0,l=0,h=0,y=0,g=0;return(p,x,v)=>{g+=((p>.002?vr((v.speed-y)/p,-12,12):0)-g)*ls(4,p),y=v.speed;let T=Lo(1,v.speed/11),f=v.brace?0:1-v.dive;return h+=(.045*T+.01*g-h)*ls(5,p),i.rotation.set(f*(h+(.016+.012*T)*On(x*(1.9+1.6*T))+(v.fun>0?.16*Hu(On((1.6-v.fun)/1.6*ts*3))*Lo(1,v.fun):0)),0,f*.026*On(x*1.35+1)),i.position.y=f*(.03*On(x*2.3)*(1-.4*T)+.04*T+(v.fun>0?.3*Hu(On((1.6-v.fun)/1.6*ts*3))*Lo(1,v.fun):0)),c+=(vr(v.steer*.62,-.62,.62)-c)*ls(9,p),l+=(v.dive-l)*ls(8,p),o.rotation.set(.9*l+.012*On(x*43)*Lo(1,.4+v.speed/9),c,.01*On(x*37)),!1}},plane({own:n,add:e,dab:t,group:i,body:s,car:r}){let o=[[1.95,-.5,-1.7,.53],[4.15,-.24,-.22,.46]],c=[],l=new oi().setFromRotationMatrix(new $n().makeBasis(new de(0,0,1),new de(-1,0,0),new de(0,-1,0))),h=new oi,y=[1,-1].map(_=>{let E=i(s,[_*.92,1.16,0]),M=i(E);M.scale.x=_,t(n+"Wing",M,[.92,1.16,0]);for(let[A,S,d,w]of o){let D=i(M,[A,S,d+.1]);D.scale.setScalar(w/.53),e(n+"Fan",D),c.push(D)}return E}),g=e(n+"Gear",s),p=0,x=0,v=0,T=0,f=1,m=0;return(_,E,M)=>{let A=M.fun>0?1-M.fun/1.6:0;return m+=_*(M.sky?15:5+(M.fun>0?12:0)),c.forEach((S,d)=>{S.rotation.z=m+d}),x+=(M.dive-x)*ls(12,_),v+=((M.party?.34*On(E*7):M.sky?.045+.022*On(E*2.1)+.05*Hu(M.steer):.012*On(E*1.7))-v)*ls(9,_),p=v*(1-x),y.forEach((S,d)=>{S.rotation.set(0,0,p),h.copy(S.quaternion).slerp(l,Po(x)),d&&h.set(h.x,-h.y,-h.z,h.w),S.quaternion.copy(h),S.position.y=1.16+1.4*Po(x)}),T=M.sky&&A?Po(A/.86)*2*ts*(M.spin||1):0,s.rotation.z=T,s.position.set(1.75*On(T),1.75*(1-If(T))+(T?4.6*On(Lo(1,A/.9)*ts):0),0),f+=((M.sky?0:1)-f)*ls(3,_),g.visible=f>.03,g.position.y=.55*(1-f),g.scale.y=Rr(.05,f),!1}},digger({c:n,own:e,add:t,dab:i,group:s,fine:r,root:o,car:c}){let l=s(c.halves[0].shell,ly),h=s(l,l_),y=s(h,pA);i(e+"Boom",l,ly),i(e+"Dipper",h,ly.map((w,D)=>w+l_[D])),t(e+"Bucket",y);let g=0,p=0,x=0,v=0,T=0,f=0;c.arm=l,c.bucket=y;let m=26,_=1.32,E=.345,M=2*ts*E+4*_,A=t(e+"Pad",o).geometry;o.children.pop();let S=[0,1].map(w=>{let D=new xs(A,r,m*2);return D.frustumCulled=!1,D.instanceMatrix.setUsage(Ma),c.halves[w].g.add(D),D}),d=new Qr;return(w,D,R)=>{f+=R.speed*w;let C=Lo(1,R.speed/9),k=R.dive,L=R.fun>0?1-R.fun/1.6:0,I=L?Po(L/.26)*(1-Po((L-.56)/.4)):0,F=L?Po((L-.28)/.3)*(1-Po((L-.86)/.14)):0,Y=ls(9,w),B=R.party&&!L?.5+.5*On(D*6):R.lift||0;g+=(B-g)*ls(5.5,w),p+=((R.swing||0)-p)*ls(5,w);let[q,H,P]=mA(Gr(g,-1,I)*(1-k));x+=(q+.03*On(D*1.3)+.02*C*On(D*9)+.3*k-x)*ls(14,w),v+=(H+.04*On(D*1.3+1)+.5*k-v)*ls(14,w),T+=(P+.04*On(D*1.7)+.95*F-T)*Y,l.rotation.set(-x,-R.steer*.35-.42*p,0),h.rotation.x=v,y.rotation.x=-T;let J=[0,0];for(let V=0;V<m*2;V++){let X=(V%m/m*M-f)%M;X<0&&(X+=M);let $,re,ue;if(X<2*_)$=2*E,re=_-X,ue=0;else if(X<2*_+ts*E){let te=(X-2*_)/E;$=E+E*If(te),re=-_-E*On(te),ue=te}else if(X<4*_+ts*E)$=0,re=-_+X-2*_-ts*E,ue=ts;else{let te=(X-4*_-ts*E)/E;$=E-E*If(te),re=_+E*On(te),ue=ts+te}let u=re<n.cut?0:1;d.position.set(V<m?-.82:.82,$+.075,re),d.rotation.set(ue,0,0),d.updateMatrix(),S[u].setMatrixAt(J[u]++,d.matrix)}return S.forEach((V,X)=>{V.count=J[X],V.instanceMatrix.needsUpdate=!0}),!1}}};var{sin:Ys,cos:f_,max:d_,min:gA,abs:p_,exp:yA,PI:Cc}=Math,Lf=(n=0,e=0,t=0)=>new de(n,e,t),Df=(n,e)=>1-yA(-n*e),Nf=(n,e,t)=>n+(e-n)*t,kf=.55,Uf={mate:[0,2.76,.86],driver:[0,2.66,-.22]},xA=[[-1,-.9],[1,-.9],[-1,2],[1,2]],vA=[0,.5,.55,.05];function m_(n){let e=new It,t=new It,i=new It,s=new It,r=[Lf(),Lf(),Lf(),Lf()],{coat:o}=vl("dino"),c=$p({front:3.4,back:3.2,low:1.2,high:1.6}),l={lump:.5,freq:.2},h={lump:.4,freq:.6},y=(M,A,S,d=[0,0,0])=>{let w=new xt(Bu(n.get(M),o),c.mat(A,d.map(D=>D*kf),kf));return w.frustumCulled=!1,S.add(w),w},g=(M,A,S)=>{let d=new xt(n.get(M),A);return d.frustumCulled=!1,S.add(d),d};e.add(t,s),t.scale.setScalar(kf),t.add(i),y("rideBody",l,i),y("dinoNeck",{...l,neck:r},i,[0,2,-3]);let p=new It;p.rotation.order="YXZ",i.add(p),y("dinoHead",h,p,[0,8.3,-4.9]);let x=g("dinoJaw",wt({...h,round:!0}),p);x.position.y=-.08;let v=xA.map(([M,A])=>{let S=new It;return S.position.set(M,3,A),y("rideLeg",l,S,[M,3,A]),t.add(S),S}),T=g("saddle",wt({lump:.4,freq:.5,round:!0}),s),f=Lf(0,8.3,-4.9),m=0,_=0,E=0;return e.visible=!1,{root:e,deck:s,head:p,coat:c,hide(M){let A=M.rideBody,S=M.saddle,d=A.pos.length/3;return{pos:new Float32Array([...A.pos.map(w=>w*kf),...S.pos]),idx:new Uint32Array([...A.idx,...[...S.idx].map(w=>w+d)])}},colour(M){T.geometry=n.get("saddle",{blanket:M})},step(M,A,{speed:S,steer:d,up:w,brace:D,shock:R,party:C,look:k,dive:L=0,low:I=!1}){let F=D?0:gA(1,S/9),Y=S>.4&&!D?.9+F*1.75:0,B=Math.floor(m*2);m+=Y*M;let q=.12+.46*F,H=w>.4&&!D;v.forEach((re,ue)=>{let u=(m+vA[ue])*2*Cc,te=D?(ue<2?.1:-.1)+.03*Ys(A*2.3+ue%2*Cc):H?ue<2?Nf(.75,1.5,L):-.75:Y?Ys(u)*q:0;re.rotation.x+=(te-re.rotation.x)*Df(H?9:30,M),re.position.y=3+(H||!Y?0:d_(0,f_(u))*.42*F)});let P=Y?p_(Ys(m*2*Cc+.6)):0,J=P*.34*F+.05*Ys(A*2.1);i.position.y=J,i.rotation.set(Y?.035*F*Ys(m*4*Cc):0,0,.03*F*Ys(m*2*Cc)),s.position.y=J*kf,s.rotation.set(i.rotation.x*.8,0,i.rotation.z*.8);let V=.55*Ys(A*.7)*d_(0,Ys(A*.23)),X=k!==null?k:-d*1.5+V;E+=(X-E)*Df(4,M),f.x+=(-Ys(E)*2.6-f.x)*Df(5,M),f.y+=((R?9:(I?6.6:8.3)+.35*Ys(m*4*Cc)*F+.15*Ys(A*1.4))-f.y)*Df(8,M),f.z=Nf(I?-5.3:-4.9,-4.2,p_(Ys(E))),L&&(f.x*=1-L,f.y=Nf(f.y,3.7,L),f.z=Nf(f.z,-7.2,L),E*=1-L),p.position.copy(f);let $=R?.35:-.12+.1*Ys(m*4*Cc+1)*F;return p.rotation.set($,E*.9,.06*Ys(A*1.9)),_+=((R||C?.55+.2*Ys(A*14):.1+.05*Ys(A*2.4))-_)*Df(14,M),x.rotation.x=-_,r[0].set(0,3.55,.1),r[3].copy(f),r[2].set(f.x+Ys(E)*1.9,f.y+.7*(1-L),f.z+f_(E)*2.2),r[1].set(f.x*.12,Nf(I?5.9:6.6,3.7,L),-2.7),Y&&!H&&Math.floor(m*2)!==B}}}var{sin:Bt,cos:zi,max:En,min:ns,abs:Qn,exp:Ff,sign:_r,hypot:Cl,atan2:Ds,asin:y_,random:Ic,floor:Of,PI:vi}=Math,$s=(n=0,e=0,t=0)=>new de(n,e,t),Cn=(n,e,t)=>n<e?e:n>t?t:n,Gi=(n,e)=>1-Ff(-n*e),cs=(n,e,t)=>n+(e-n)*t,Mi=n=>(n=Cn(n,0,1),n*n*(3-2*n)),Il={hip:[.27,.6,.04],arm:[.36,1.02,-.2],tail:[0,.72,.3],neck:[0,1.22,-.06],jaw:[0,.2,-.14]},Zp=1.12,cy=$s(0,.5,-.05),uy=$s(0,-.52,-.95),_A=$s(0,-.47,-.57),g_=[y_(-.52/uy.length()),uy.length()],bA=new oi().setFromAxisAngle($s(1,0,0),-vi/2);function wA(n){let e=wt({lump:.4,freq:.6,round:!0,rider:!0}),t=new It,i=new It,s=(R,C)=>{let k=new It;return k.position.set(...R),C.add(k),k},r=(R,C,k)=>{let L=new xt(n.get(R),e);return L.frustumCulled=!1,k&&(L.scale.x=-1),C.add(L),L};t.scale.setScalar(Zp),t.add(i),r("babyBody",i);let o=s(Il.tail,i),c=s(Il.neck,i),l=s(Il.jaw,c);r("babyTail",o),r("babyHead",c),r("babyJaw",l);let h=r("babyLids",c);o.rotation.order=c.rotation.order="YXZ";let y=r("eggTop",c);y.scale.setScalar(.66),y.position.set(.04,.34,.1),y.rotation.set(-.12,.4,-.1);let g={babyPuffer:"babyBeanie",babyCoat:"babyHood"},p=(R,[C,k,L],I)=>[-1,1].map(F=>{let Y=s([F*C,k,L],I);return r(R,Y,F<0),Y}),x=p("babyLeg",Il.hip,t),v=p("babyArm",Il.arm,i),T=p("babyWing",[.17,1.16,.2],i),f=Object.keys(g).map(R=>[r(R,i),r(g[R],c),...[0,1].map(C=>r(R+"Arm",v[C],!C))]),m=0,_=0,E=0,M=0,A=2,S=0,d=0,w=0,D=$s();return{root:t,head:c,cap:y,mouth:D,skin:e,wear(R){f.forEach((C,k)=>C.forEach((L,I)=>{L.visible=k===R&&(I!==1||!y.visible)}))},land(R=1){M=R},step(R,C,{speed:k,up:L,rise:I=0,trick:F=0,kind:Y=0,swim:B=0,want:q=0,look:H=[0,0],glad:P=!1,steer:J=0,eating:V=!1,fly:X=0,hold:$=0,sit:re=0}){let ue=Of(m);m+=(2.7+.12*En(0,I))*R*(X>.02?1:0),T.forEach((Ye,we)=>{let Re=we?1:-1,rt=Bt(m*2*vi);if(Ye.visible=X>.02,!Ye.visible)return;let Ne=1.32*Mi(X)*(1+.25*Bt(ns(1,X)*vi));Ye.scale.setScalar(En(.01,Ne)),Ye.rotation.set(.1+.22*zi(m*2*vi),0,Re*(.3+.78*rt)*X+Re*1.2*(1-X))});let u=ns(1,k/7),te=L>.12&&!B&&$<.5&&re<.5,He=B?2:k>.4?1.7+u*2:0,Je=Of(_*2);_+=He*R;let Ze=_*2*vi,_t=1-u;M*=Ff(-6*R);let St=M*zi(M*9)*.22+(te?-Cn(I*.02,-.1,.12):0)-.02*Bt(C*2.6)*_t,Mt=te||B?0:Qn(Bt(Ze))*.13*u+(P?Qn(Bt(C*8))*.2:0);t.scale.set(Zp*(1+St*.55),Zp*(1-St),Zp*(1+St*.55)),i.position.y=Mt;let Rt=te?-.1:-.2*u-.09*En($,re);return i.rotation.set(cs(Rt,.5,B),0,.07*Bt(Ze)*u-J*.16+(P?.1*Bt(C*8):0)),x.forEach((Ye,we)=>{let Re=Ze+we*vi,rt=B?Bt(Re)*.7+.5:te?cs(we?.7:-.5,-.55+.28*Bt(C*7+we*vi),X):He?Bt(Re)*.95*u:0;Ye.rotation.x+=(rt*(1-En($,re))-Ye.rotation.x)*Gi(te?12:40,R),Ye.position.y=Il.hip[1]+(te||B||!He?Mt*.8:En(0,zi(Re))*.2*u),Ye.position.z=Il.hip[2]+(te?0:.03)}),v.forEach((Ye,we)=>{let Re=we?1:-1,rt=V?0:P?2.5+.35*Bt(C*13+we):te?cs(1.9,1.5+.15*Bt(C*5+we),X):0,Ne=rt||($>.5?.74:re>.5?.36+.22*Re*J:B?1+.7*Bt(Ze+we*vi):.35+.45*Bt(Ze+we*vi)*u+.08*Bt(C*2.2+we));Ye.rotation.x+=(Ne-Ye.rotation.x)*Gi(V?34:16,R),Ye.rotation.z+=((rt?Re*.55:$>.5?0:re>.5?Re*-.52:Re*.22)-Ye.rotation.z)*Gi(12,R)}),w+=(P?9:2.6+5*u)*R,o.rotation.set(-.1+(te?cs(-.35,.34,X):0)+.1*Bt(Ze*2)*u,(.22+.16*u+(P?.3:0))*Bt(w)+J*.35,0),S+=(Cn(H[0],-1.1,1.1)-S)*Gi(7,R),d+=(Cn(H[1],-.5,.6)-d)*Gi(7,R),c.position.y=Il.neck[1]+Mt*.12,c.rotation.set(-i.rotation.x*.85+d+.06*Bt(Ze*2+.8)*u+(P?.16:0),S-J*.2,.09*Bt(C*1.7)*_t-i.rotation.z*.7),E+=(En(q,P?.55:.07+.05*Bt(C*2.4))-E)*Gi(22,R),l.rotation.x=-E,(A-=R)<0&&(A=1.6+Ic()*3.2),h.visible=A<.12,i.updateWorldMatrix(!0,!0),D.set(0,.22,-.62).applyMatrix4(c.matrixWorld),X>.5&&Of(m)!==ue?"flap":!te&&!B&&!!He&&Of(_*2)!==Je}}}function x_(n,{G:e,ute:t,scene:i,shade:s,camera:r,coins:o,coinX:c,coinS:l,ours:h,ahead:y,roadX:g,roadSlope:p,gap:x,fork:v,act:T,sound:f,level:m,rivers:_,FOLLOW:E,END:M}){let A=wA(n),{root:S}=A,d=(z,Q=i)=>{let le=new xt(n.get(z),A.skin);return le.frustumCulled=!1,le.visible=!1,Q.add(le),le},w=new It,D=new It;i.add(w),w.add(D),D.add(S),w.visible=!1;let R=d("eggWhole"),C=[d("eggTop"),d("eggBottom")].map(z=>({m:z,t:9,v:$s(),r:$s()})),k=$s(),L=$s(),I=.66,F=[.3,.12],Y=new It,B=new It,q=null;D.add(Y,B),Y.visible=B.visible=!1;let H=(z,Q)=>{if(z.children.length)return!0;if(!Q.every(le=>n.has(le)))return!1;for(let le of Q){let ce=new xt(n.get(le),A.skin);ce.frustumCulled=!1,z.add(ce)}return!0},P=z=>En(.001,z*(1+.35*Bt(ns(1,z)*vi))),J=new It,V=[$s(),$s(),$s(),$s()],X=(()=>{let le=[],ce=[],K=[],oe=[],Ce=[[255,238,196],[238,78,58]];for(let N=0;N<=68;N++)for(let ge=0;ge<=7;ge++){let De=ge/7*2*vi,Ue=.052*(1+.16*Bt(De*2+N*1.1));if(le.push(Ue*zi(De),N/68*8,Ue*Bt(De)),ce.push(127*zi(De),0,127*Bt(De),127),K.push(...Ce[Of((De/vi+N*.36)%2)],255),N&&ge){let Xe=N*8+ge,Qe=Xe-7-1;oe.push(Qe-1,Xe-1,Qe,Qe,Xe-1,Xe)}}let Pe=new xt(Wt({pos:new Float32Array(le),nrm:new Int8Array(ce),col:new Uint8Array(K),idx:new Uint16Array(oe)}),wt({lump:.4,freq:1.4,neck:V}));return Pe.material.side=to,Pe.frustumCulled=!1,Pe.visible=!1,i.add(Pe),Pe})();D.add(J),J.visible=!1;let $=12,re=1.5,ue=12,u={on:!1,player:!1,idle:99,x:0,y:0,press:0,wing:!1,fly:0,up:!1,spring:!1,po:0,hops:!1,dip:0,big:!1,kart:0,slide:0,slew:0,spun:0,way:1,bang:0,ram:0,next:0,run:6,o:-3,vs:0,vo:0,h:0,vh:0,yaw:0,kind:0,air:0,long:.85,twist:0,eat:0,chew:0,hatch:-1,capT:0,swim:0,wet:!1,happy:0,side:-1,target:null,leapt:null,squeak:0,ride:0,bump:0,held:0,whip:null,mouth:A.mouth,root:w,tot:A,egg:R,get size(){return e.sky?e.sky.tot:1},fresh(z,Q){Object.assign(u,{on:z,idle:u.player?0:99,vs:0,vo:0,h:Q?13:0,vh:Q?-1:0,yaw:0,twist:0,eat:0,chew:0,swim:0,wet:!1,happy:Q?1.6:0,side:-1,run:e.run+5.5,o:e.mode==="title"?0:-3.2,target:null,leapt:null,ride:0,bump:0,held:0,whip:null,fly:0,up:!1,po:0,hops:!1,dip:0,big:!1,slide:0,slew:0,spun:0,bang:1,ram:0,next:e.time+9,kart:Q&&e.car==="dodgem"&&e.mode!=="title"?1:0,hatch:z&&!Q&&e.mode!=="title"&&!e.sky?0:-1,press:0,air:Q?.01:0,long:1.2,kind:0}),A.cap.visible=u.hatch>=0,u.capT=0;for(let le of C)le.t=9;R.visible=!1,w.visible=z&&u.hatch<0,s.visible=!1,w.scale.setScalar(u.size),D.position.set(0,0,0),D.rotation.set(0,0,0),J.visible=X.visible=!1,D.rotation.order="XYZ",e.river&&(Object.assign(u,{run:e.run-e.river.pole[2]-e.river.line-.4,o:0,v:e.speed,h:Q?13:0,whirl:0,arc:null,kart:0,hatch:-1,sway:0,fell:0,pick:0}),A.cap.visible=!1,Y.visible=B.visible=!1,w.visible=z),e.sky&&(Object.assign(u,{run:e.run+24,o:-7,h:30,vh:0,loop:0,fly:0,air:1,happy:1.2}),S.position.set(0,0,0),Y.visible=B.visible=!1)},join(){if(!(u.on||e.stage!=="go")){if(u.fresh(!0,!1),e.sky){u.side=e.o>0?-1:1,u.o=e.o+u.side*7,f.whee();return}u.side=e.o>0?-1:1,u.run=e.run+7*e.f,u.o=Cn(e.o+u.side*3.4,-6,6),u.hatch=-.55,f.whee()}},takes(z,Q,le,ce){if(!u.on||u.leapt||e.stage!=="go"&&e.stage!=="shop")return!1;let K=u.hatch>-.9,oe=K?R.position:w.position,Ce=Qn(Q-oe.x),Pe=Qn(le+oe.z),N=oe.y;return e.sky?Ce<5&&Pe<5&&Qn(N+4.4-ce)<(z.kind==="loon"?7.5:5.5)&&(z.kind!=="loon"||z.low):K?u.hatch>-.15&&z.kind!=="loon"&&Ce<1.4&&Pe<1.4&&ce<2.7:z.kind==="loon"?z.low&&Ce<1.9&&Pe<1.9&&u.h>.35||Ce<1&&Pe<1.3&&N+2.8>ce-1.9&&N<ce+.8:z.kind==="high"||u.ride>.3?Ce<1.4&&Pe<1.4&&N+2.8>ce-.85&&N<ce+1.1:Ce<1.5&&Pe<1.5&&N<ce+(u.up||u.hops?2.6:1.1)},bite(z,Q,le,ce){A.head.worldToLocal(L.copy(Q)).sub(cy);let K=En(.01,L.length());z.big=le,z.way=[Ds(L.x,-L.z),y_(Cn(L.y/K,-1,1)),K],z.turned=(z.turned||new oi).setFromEuler(ce)},gulp(z,Q,le,ce){let K=Mi(Q/.72),oe=Cn((Q-.72)/.28,0,1),Ce=cs(cs(z.big,.45,K),.16,oe),Pe=.54*Ce,[N,ge,De]=z.way,Ue=N*(1-K),Xe=cs(ge,g_[0],K);Q<.92&&(u.eat=.05);let Qe=En(cs(De,g_[1],K),.64+Pe+.21*En(0,zi(Ue)*zi(Xe+.22))**3+.4*En(0,Bt(Xe))**4),ht=Qe*Bt(Xe),We=En(Qe*zi(Xe),(.54+Pe)*Mi((ht+2.25)/.35)*Mi((-.35-ht)/.3));return A.head.localToWorld(le.set(We*Bt(Ue),ht,-We*zi(Ue)).lerp(_A,oe).add(cy)),A.head.getWorldQuaternion(ce).multiply(bA),ce.slerp(z.turned,1-K),Ce},over:(z,Q,le,ce,K)=>u.on&&w.visible?En(Q,cs(Q,w.position.y+2.95*u.size+.62*ce,Mi((2.5-Cl(z-w.position.x,le-w.position.z)/u.size)/1.2)*Mi(K*5))):Q,lips:z=>A.head.localToWorld(z.copy(uy).add(cy)),out:$s(0,0,-1),ate(){u.eat=0,u.chew=.42,u.happy=En(u.happy,0),f.nibble()},hop(z=1){if(u.on){if(e.sky){u.squeak<=0&&(f.squeak(u.kind),u.squeak=.16),u.loop>0||(u.loop=1.1,u.kind=(u.kind+1)%4,f.whee()),A.cap.visible&&Oe();return}if(u.hatch>=0){u.hatch=En(u.hatch,.9);return}if(u.squeak<=0&&(f.squeak(u.kind),u.squeak=.16),u.hops){u.big=!0,u.eat=En(u.eat,.2);return}u.h<.05||u.swim>.5?(u.vh=7.4*z,u.h=En(u.h,.01),u.air=.001,u.long=2*u.vh/17,u.kind=(u.kind+1)%4,u.swim>.5&&T.drops(k.copy(w.position).setY(.2),9,2.6),u.capT>1.5&&A.cap.visible&&Oe()):u.twist<=0&&(u.twist=.5),u.eat=En(u.eat,.2)}},step(z,Q){if(!u.on)return;let le=e.mode!=="title",ce=e.back?-1:1,K=(u.run-e.run)*e.f,oe=u.o-e.o;for(u.squeak-=z,u.idle+=z,(Qn(u.x)>.25||Qn(u.y)>.25||u.press||u.wing||u.spring)&&(u.idle=0);u.press>0;)u.press--,u.hop();for(let qe of C)U(qe,z);if(e.sky){Ut(z,Q);return}if(e.river){ke(z,Q);return}if(u.hatch>-.9&&(a(z,Q,K),u.hatch>=0||R.visible))return;let Ce=u.player&&u.idle<ue,Pe=e.stage==="chest"||e.stage==="open"||e.stage==="end",N=m().cutting,ge=e.stage==="shop",De=0,Ue=0,Xe=e.stage!=="go"||N;Ce&&le&&!Pe&&!N?(De=u.x*ce,Ue=-u.y*ce*e.f):le&&!Xe&&([De,Ue]=Ye(K));{let qe=u.up;u.up=Ce&&le&&!Pe&&!N&&!ge&&u.wing&&u.ride<=0&&!u.leapt&&e.stage==="go"&&(u.h>.02||u.vh>0),u.up&&!qe&&(f.whee(),T.count("fly"),u.capT>.8&&A.cap.visible&&Oe())}{let qe=u.hops;u.hops=Ce&&le&&!Pe&&!N&&!ge&&u.spring&&!u.up&&u.ride<=0&&!u.leapt&&e.stage==="go"&&u.swim<.5&&!(u.wet&&u.h<.05)&&H(Y,["pogo","pogoSpring"]),u.hops&&!qe&&(u.dip=0,u.big=!1,u.h<.05&&_t(7.4),f.twang(1.3),T.count("pogo"),u.capT>.8&&A.cap.visible&&Oe())}let Qe=u.leapt?u.kart>.5:le&&e.car==="dodgem"&&u.ride<=0&&!u.hops&&u.po<.4&&H(B,["carDodgemTot"]);Qe&&u.kart<.02&&!B.visible&&f.pop(),u.kart+=Cn((Qe?1:0)-u.kart,-z/.22,z/.32),u.spun=En(0,u.spun-z),u.bang-=z;let ht=u.kart>.5;if(!le){we(z,Q,0,e.speed);return}if(u.leapt||e.stage==="leap"||e.stage==="gone"){fe(z,Q);return}if(Pe||N||ge){let qe=Pe?[e.place===2?4.2:Me[0],Me[1]]:ge?[9.5,5.4]:[8.4,-2.6],tn=qe[1]+(Ce&&Pe?u.x*.8:0),Kt=tn-u.o,bn=qe[0]-K,Et=Cl(Kt,bn),$t=ns(7,Et*4);u.vs+=((Et>.05?bn/Et*$t*e.f:0)-u.vs)*Gi(10,z),u.vo+=((Et>.05?Kt/Et*$t:0)-u.vo)*Gi(10,z),u.run+=u.vs*z,u.o+=u.vo*z,Rt(z,-8,8),we(z,Q,u.vo,u.vs);return}let We=e.f*e.speed*(e.turn>0?zi(e.spin)*e.f:1),qt=ns($,(M-3.4-e.run)*e.f>0&&e.f>0?En(re,M-(e.place===2?4.4:3.6)-e.run):$),yt=e.tall,at=yt?13:7.6,Ht=We+Ue*7*e.f,un=De*8.4,Dn=K;u.spun>.35&&(Ht=cs(Ht,We,.8),un*=.2);let xe=Cn(Dn,ht?-.3:re,qt)-Dn;xe&&(Ht=We+e.f*Cn(xe*5,-14,16)+(_r(xe)===_r(Ue)?Ue*3*e.f:0));let Be=En(3.4,r.aspect*.4245*(En(Dn,0)+8.6)-1.5),Ee=E*e.o,Ae=En(-ns(7,m().edge(-1,u.run)+.4),e.peek>.3?-9:Ee-Be),ft=ns(ns(7,m().edge(1,u.run)+.4),e.peek>.3?9:Ee+Be),bt=yt?2.5:2.1,Ot=!ht&&Dn<at&&Dn>-e.reach[1]-.8;if(Ot&&Qn(oe)<bt){let qe=Qn(De)>.3?_r(De):oe?_r(oe):u.side;(qe>0?ft-e.o<bt+.1:e.o-Ae<bt+.1)&&(qe=-qe),qe*oe<0&&Dn<e.reach[0]+.8?(Ht=We+e.f*9,un=-qe*En(0,1.9-Qn(oe))*6):un=qe*En(Qn(un),6.5+(e.vo*qe>0?Qn(e.vo):0))}u.o<Ae?un=En(un,ns(9,(Ae-u.o)*5)):u.o>ft?un=ns(un,En(-9,(ft-u.o)*5)):un=Cn(un,(Ae-u.o)*6,(ft-u.o)*6),Ot&&Qn(oe)<bt&&(u.o<=Ae+.2||u.o>=ft-.2)&&(Ht=We+e.f*9);{let qe=ht?Cn((un-u.vo)*.1*e.f,-.75,.75):0;u.slew+=(70*(qe-u.slide)-7.5*u.slew)*z,u.slide+=u.slew*z}if(u.vs+=(Ht-u.vs)*Gi(ht?4:9,z),u.vo+=(un-u.vo)*Gi(ht?3.4:11,z),u.run+=u.vs*z,u.o+=u.vo*z,ht&&(u.o<Ae-.2||u.o>ft+.2)){let qe=u.o<Ae?1:-1;u.o=qe>0?Ae-.2:ft+.2,u.vo*qe<0&&(u.vo*qe<-3.5&&f.bonk(.4),u.vo*=-.55)}if(Qn(oe)>1&&(u.side=_r(oe)),ht)He(z,Ae,ft);else{let qe=(u.run-e.run)*e.f,tn=u.o-e.o;if(qe>-e.reach[1]&&qe<e.reach[0]&&Qn(tn)<1.65)if(u.o>ft-.3&&tn>0||u.o<Ae+.3&&tn<0)u.run+=e.f*(e.reach[0]-qe)*Gi(12,z);else{let Kt=_r(tn||u.side)*1.65-tn;u.o+=Qn(Kt)<.5?Kt:Kt*Gi(16,z)}}u.ride>0||Rt(z,Ae,ft),we(z,Q,u.vo,u.vs)},showAll(z){X.visible=z,w.visible=R.visible=s.visible=A.cap.visible=z;for(let Q of C)Q.m.visible=z;Y.visible=z&&H(Y,["pogo","pogoSpring"]),z&&Y.scale.setScalar(1)}},te=(z,Q,le)=>{let ce=Qn(zi(z)),K=Qn(Bt(z)),oe=(ce+K-1)*.75;return[ce*le+K*Q-oe,ce*Q+K*le-oe]};function He(z,Q,le){let ce=e.s+u.run-e.run,K=u.o-e.o,oe=(u.run-e.run)*e.f,[Ce,Pe]=te(t.rotation.y+Math.atan(p(e.s)),1.94,1.3),[N,ge]=te(w.rotation.y+Math.atan(p(ce)),1.38,1.04),De=Ce+N-Qn(K),Ue=Pe+ge-Qn(oe);if(De<=0||Ue<=0||e.turn>0)return;let Xe=_r(K)||u.side,Qe=_r(oe)||1,ht=De<Ue,We=ns(ht?De:Ue,14*z),qt=ht?(e.vo-u.vo)*Xe:(e.speed-u.vs*e.f)*Qe;if(ht?(Xe>0?u.o>le-.2:u.o<Q+.2)?T.shove(-Xe*We,0):u.o+=Xe*We:u.run+=Qe*e.f*We,qt>3&&u.bang<=0){let yt=Cn(qt,5,12),at=qt>8.5?2:1,Ht=ht?_r(oe||.1)*Xe:_r(K||.1)*Qe;u.bang=1.8,u.ram=0,u.spun=1.25,u.way=Ht*at,u.happy=.9,ht?(u.vo=Xe*(yt*.75+2),T.knock(-Xe*(yt*.5+1.5),.88)):(u.vs=e.f*(e.speed+Qe*(yt*.7+4)),T.knock(-(_r(K)||1)*1.5,Qe>0?.5:1.1)),T.spinOut(-Ht*at),k.copy(w.position).lerp(t.position,.45).setY(.75),T.burst(k,18,6),T.puffs(k,5),f.bonk(1),f.giggle(.25),f.squeak(3),T.count("bang");return}if(qt>0)if(ht){let yt=(e.vo+u.vo)/2;u.vo=yt+Xe*1.4,T.shove(0,yt-Xe*1-e.vo)}else u.vs=e.f*(e.speed+Qe*1.5)}let Je=2.3,Ze=.72,_t=z=>{u.swim>.5&&T.drops(k.copy(w.position).setY(.2),9,2.6),u.vh=z,u.h=En(u.h,.01),u.air=.001,u.long=2*z/17,u.kind=(u.kind+1)%4},St=(z,Q)=>Cn((z+8.5*Q*Q)/Q,5,10.8),Mt=_t;function Rt(z,Q,le){let ce=e.s+u.run-e.run,K=g(ce)+u.o,oe=-ce,Ce=!1,Pe=()=>u.h<.05&&u.vh<=0,N=(Ue,Xe)=>{K+=Ue,oe+=Xe,u.o+=Ue,u.run-=Xe};u.bump=En(0,u.bump-z);for(let Ue of m().solid()){let Xe=K-Ue.x,Qe=oe-Ue.z,ht=Cl(Xe,Qe),We=Ue.r+.5+(e.river?.85:.45*u.kart);if(ht>14)continue;if(!Ue.tall&&Ue.low<1&&Ue.top>.3){if(ht<Ue.r+.25&&u.vh<0&&u.h>Ue.top-1.1&&u.h<Ue.top+.1){u.h=Ue.top,_t(7.2),u.happy=En(u.happy,.3),Ue.hit&&Ue.hit(Ue.who),f.boing(),u.bump<=0&&(f.giggle(),u.bump=1.2),T.count("tot");continue}if(Pe()){let Dn=-u.vs,xe=u.vo*u.vo+Dn*Dn,Be=xe>1?-(Xe*u.vo+Qe*Dn)/xe:9;if(Be>.1&&Be<Ze&&Cl(Xe+u.vo*Be,Qe+Dn*Be)<Ue.r){_t(St(Ue.top+.12,Be));continue}ht<We&&_t(9.6)}}if(ht>=We||u.h>Ue.top-(Ue.tall?.15:.5)||u.h+1.7<Ue.low)continue;ht<.02&&(Xe=.02,Qe=0,ht=.02);let qt=Xe/ht,yt=Qe/ht,at=u.vo*qt-u.vs*yt,Ht=We-ht<.4?1:Gi(30,z);Ce=!0,N(qt*(We-ht)*Ht,yt*(We-ht)*Ht),at<0&&(u.vo-=at*qt,u.vs+=at*yt);let un=u.o>le-.7?-1:u.o<Q+.7?1:Qn(qt)>.12?_r(qt):u.o>e.o?1:-1;N(un*8*z*(1-Qn(qt)),0),Ue.tall&&at<-3&&u.bump<=0&&(u.bump=.6,Pe()&&_t(4.4),u.vo+=qt*5,f.boing(),f.squeak(1),Ue.hit&&Ue.hit(Ue.who,K),T.count("totBump"))}u.held=Ce?u.held+z:En(0,u.held-z*2),u.held>.75&&u.h<1&&e.stage==="go"&&(u.held=0,_t(15.5),f.whee());let ge=m().whip(K),De=u.whip;if(u.duck=ge&&u.up&&Qn(ge.z-oe)<7?En(0,ge.y+1.1-Je):0,u.whip=ge?ge.z-oe:null,ge&&De!==null&&Pe()){let Ue=(u.whip-De)/En(z,.001),Xe=Ue?-u.whip/Ue:9;Xe>.08&&Xe<.6&&ge.y<3.4&&(_t(Cn((ge.y+.9+8.5*Xe*Xe)/Xe,7,12.5)),f.giggle(),T.count("totOver"))}}let Ye=z=>{if(u.kart>.9&&!u.wet&&!e.wet&&!m().tied&&(e.time>u.next&&(u.next=e.time+11+Ic()*8,u.ram=2.2,f.squeak(3)),u.ram>0))return u.ram-=e.time-(u.last||e.time),u.last=e.time,[Cn((e.o-u.o)*.8,-1,1),Cn((.4-z)*.5,-1,1)];u.last=e.time;let Q=null,le=1e9;for(let oe of o){if(oe.gone||oe.fly>=0||oe.pay>=0||oe.drop<1||!h(oe)||oe.kind==="high"||oe.kind==="loon"&&!oe.low)continue;let Ce=y(oe)-z;if(Ce<-.5||Ce>26)continue;let Pe=Ce+(oe.baby?0:9)+Qn(oe.o-u.o)*.7;Pe<le&&(le=Pe,Q=oe)}Q&&Q.kind==="loon"&&y(Q)-z<2.6&&u.h<.05&&Qn(Q.o-u.o)<1.6?u.hop():u.h<.05&&e.time>(u.again||0)&&(u.again&&u.hop(.85),u.again=e.time+5+Ic()*6);let ce=Q?Q.o:e.o+u.side*3.4;for(let oe of m().solid()){let Ce=e.s+u.run-e.run,Pe=(-Ce-oe.z)*e.f,N=oe.x-g(Ce);oe.tall&&Pe>0&&Pe<8&&oe.low<1.6&&Qn(ce-N)<oe.r+1&&(ce=N+(u.o>N?1:-1)*(oe.r+1.2))}let K=5.2+1.6*Bt(e.time*.6);return[Cn((ce-u.o)*.7,-.85,.85),Cn((K-z)*.4,-.8,.8)*1]};function we(z,Q,le,ce){let K=T.sky();A.wear(K.snow?0:K.wet?1:-1);let oe=e.s+u.run-e.run,Ce=e.mode!=="title",Pe=Ce&&_(e).some(qe=>Qn(u.run-qe.at)<4.6),N=e.stage!=="go"&&Ce;if(!Ce){let qe=e.reach[0]>7;u.run=e.run+(qe?9.8:Ve[0]),u.o=qe?1.5:Ve[1]}Pe!==u.wet&&(u.wet=Pe,f.splash(),T.drops(k.copy(w.position).setY(.2),12,3));let ge=Pe&&u.h<.3&&u.kart<.5?1:0;if(u.swim+=(ge-u.swim)*Gi(10,z),Pe&&(u.drip=(u.drip||0)-z)<0&&(u.drip=.06,T.drops(k.set(w.position.x+(Ic()-.5)*.9,.12,w.position.z+.4),1,1.4,!0)),u.fly+=((u.up?1:0)-u.fly)*Gi(u.up?8:6,z),u.fly<.02&&!u.up&&(u.fly=0),u.up)u.vh+=(Cn((Je+(u.duck||0)+.18*Bt(Q*3.1)-u.h)*4.5,-5,7.5)-u.vh)*Gi(7,z),u.h=En(.03,u.h+u.vh*z),u.air+=z;else if(u.hops)u.vh>0&&u.h>.02&&(u.dip=0),u.dip>0?(u.h=u.vh=0,(u.dip-=z)<=0&&(u.dip=0,f.twang(u.big?1.5:1+.12*(u.kind%3)),Mt(u.big?10.4:8.6),u.big=!1)):(u.vh-=17*z,u.h+=u.vh*z,u.air+=z,u.h<=0&&(u.h=u.vh=0,u.air=0,u.dip=.17,f.pat(),T.puffs(k.copy(w.position),2)));else if((u.h>0||u.vh>0)&&(u.vh-=17*(1-.45*u.fly)*z,u.h+=u.vh*z,u.air+=z,u.h<=0)){let qe=-u.vh;u.h=u.vh=0,u.air=0,A.land(ns(1,qe/7)),Pe?(T.drops(k.copy(w.position).setY(.2),10,2.8),f.splash()):(f.pat(),T.puffs(k.copy(w.position),3))}let De=g(oe)+u.o,Ue=p(oe),Xe=Cl(ce,le),Qe=Ce&&(e.party>0||u.happy>0||u.ride>.9)&&u.h<.05&&!u.hops;u.po+=Cn((u.hops?1:0)-u.po,-z/.2,z/.22),u.happy-=z,u.eat-=z,u.chew-=z,u.twist=En(0,u.twist-z),A.cap.visible&&(u.capT+=z);let ht=Ce?Xe>1.2?Ds(-(Ue*ce+le),ce):N||e.speed<.5?Ds(-(r.position.x-De),-(r.position.z+oe)):u.yaw:.12*Bt(Q*.8);u.yaw+=Ds(Bt(ht-u.yaw),zi(ht-u.yaw))*Gi(Xe>1.2?12:6,z);let We=u.air>0?Cn(u.air/u.long,0,1):0,qt=u.kind===1&&We?-2*vi*Mi((We-.1)/.8):0,yt=(u.kind===2&&We?2*vi*Mi((We-.05)/.85):0)+(u.twist>0?2*vi*Mi(1-u.twist/.5):0);w.position.set(De,u.h-.72*u.swim+.07*u.swim*Bt(Q*5),-oe),w.rotation.set(0,u.yaw+yt-u.slide*u.kart+(u.spun>0?u.way*2*vi*(1-(u.spun/1.25)**2.2):0),0),u.out.set(-Bt(u.yaw),0,-zi(u.yaw));let at=qt-.42*u.fly*(u.up?1:u.fly)+.05*u.fly*Bt(Q*3.1);D.position.y=.95*(1-zi(at)),D.position.z=-.95*Bt(at),D.rotation.x=at,D.rotation.z=-(.28*u.fly+.2*u.po)*Cn(le/8,-1,1)*e.f+.1*u.kart*Cn(u.slide,-.6,.6),w.visible=!0;let Ht=u.dip>0?.3*Bt(vi*(1-u.dip/.17)):0,un=P(u.po),Dn=Mi(u.kart);if(S.position.set(0,F[0]*Dn+I*ns(1,un)-Ht,F[1]*Dn),Y.visible=u.po>.01,Y.visible){Y.scale.setScalar(un);let[qe,tn]=Y.children;qe.position.y=-Ht/un,tn.scale.y=1-Ht/.52}B.visible=u.kart>.01,B.visible&&(B.scale.setScalar(P(u.kart)),B.rotation.set(.012*Bt(Q*23),0,.016*Bt(Q*17)));let xe=e.fly&&e.fly.on?1:0;if(u.ride+=Cn(xe-u.ride,-z/.5,z/.35),u.ride>0){L.set(...e.perch).applyMatrix4(t.matrixWorld);let qe=Mi(u.ride);w.position.lerp(L,qe),w.position.y+=1.6*Bt(qe*vi),u.h=0}let Be=null,Ee=9;if(Ce&&!N)for(let qe of o){if(qe.gone||qe.fly>=0||!h(qe)||qe.kind==="high")continue;let tn=Cl(l(qe)-oe,qe.o-u.o);tn<Ee&&(l(qe)-oe)*e.f>-.5&&(Ee=tn,Be=qe)}let Ae=.5*Bt(Q*.9)*En(0,Bt(Q*.31)),ft=0;if(Be){L.set(c(Be)-De,0,oe-l(Be));let qe=Ds(-L.x,-L.z)-u.yaw;Ae=Ds(Bt(qe),zi(qe)),ft=Be.kind==="loon"?.35:0}Ce||(Ae=-.75+.2*Bt(Q*.7),ft=.05);let bt=A.step(z,Q,{fly:u.fly,hold:u.po,sit:u.kart,speed:Xe*(1-En(u.po,u.kart)),up:u.h,rise:u.vh,swim:u.swim,want:u.eat>0?.72:Be&&Ee<(u.chew>0?2.4:4)?.5:u.chew>0?.3*Qn(Bt(u.chew*15)):0,look:[Ae,ft],glad:Qe,steer:Cn(le/9,-1,1)*e.f,eating:u.eat>0||!!Be&&Ee<2.3});bt&&Ce&&(bt==="flap"?f.flap():f.patter(u.foot=!u.foot));let Ot=En(0,u.h);s.visible=u.swim<.4&&u.ride<.3,s.position.set(De+en*Ot,.056,-oe+$e*Ot),s.rotation.y=u.yaw,s.scale.setScalar(Cn(1-Ot*.1,.6,1)*(1+.42*u.kart))}let Re=$s(),rt=$s(),Ne=$s(),Te=1.5;function ke(z,Q){if(!H(J,["carBoatDonut"]))return;let le=e.mode!=="title",ce=le?e.river.line:3.6,K=ns(ce,5.6),oe=e.stage==="go"||!le,Ce=u.player&&u.idle<ue&&le,Pe=e.stage==="chest"||e.stage==="open"||e.stage==="end",N=e.stage==="leap"||e.stage==="gone",ge=e.f,De=T.sky(),Ue=e.fly&&e.fly.on,Xe=()=>u.h<.05&&u.vh<=0;A.wear(De.snow?0:De.wet?1:-1),J.visible=!0,T.pole(Re);let Qe=e.run-Re.z-e.s,ht=Re.x-g(-Re.z);u.happy-=z,u.eat-=z,u.chew-=z,u.twist=En(0,u.twist-z);let We=!1,qt=0;if(Ce&&oe)qt=u.x*(e.back?-1:1);else if(!le)qt=.42+.5*Bt(Q*.55);else if(oe){let Vt=(u.run-e.run)*ge,pn=null,Pt=1e9;for(let O of o){if(O.gone||O.fly>=0||O.pay>=0||O.drop<1||!h(O)||O.kind==="high"||O.kind==="loon"&&!O.low)continue;let se=y(O)-Vt;if(se<0||se>20||Qn(O.o-e.o)>K+1)continue;let ve=se+(O.baby?0:5);ve<Pt&&(Pt=ve,pn=O)}qt=pn?Cn((pn.o-e.o)/(K*.86),-1,1):.75*Bt(Q*.7),pn&&pn.kind==="loon"&&y(pn)-Vt<3.4&&Xe()&&Qn(pn.o-u.o)<1.9?u.hop():Xe()&&e.time>(u.again||0)&&(u.again&&u.hop(.85),u.again=e.time+5+Ic()*6)}{let Vt=u.up;u.up=Ce&&e.stage==="go"&&u.wing&&!Ue&&(u.h>.02||u.vh>0),u.up&&!Vt&&(f.whee(),T.count("fly")),u.fly+=((u.up?1:0)-u.fly)*Gi(u.up?8:6,z),u.fly<.02&&!u.up&&(u.fly=0)}{let Vt=Ce&&u.spring&&e.stage==="go";Vt&&!u.hops&&(f.whee(),T.count("whirl")),u.hops=Vt,u.whirl+=Vt?7.5*z:(Math.round(u.whirl/(2*vi)+.2)*2*vi-u.whirl)*Gi(5,z)}let yt=.25-m().edge(-1,u.run),at=m().edge(1,u.run)-.25;if(N){if(We=ee(z),We){w.visible=s.visible=X.visible=!1,T.wash(0,0,0,0);return}}else if(Ue){u.arc=null;let Vt=Gi(3.2,z),pn=ce*.6,Pt=En(0,Re.y-pn),O=En(0,(u.py??Re.y)-pn);u.run+=Qe-(u.pr??Qe),u.h+=Pt-O,u.o+=(ht+.5*Bt(Q*2.1)-u.o)*Vt,u.run+=(Qe-ge*ce*.6-u.run)*Vt,u.h=En(0,u.h+(Pt-u.h)*Vt),u.vh=0,u.v=0,u.vo=0,u.happy=.3}else if(e.turn>0){u.arc||(u.arc={d:u.run-e.run,o:u.o,h:u.h},f.squeak(2),T.drops(k.copy(w.position).setY(Fi+.1),12,3),u.happy=1.6);let Vt=Mi(1-e.turn/Te),pn=u.arc;u.run=e.run+cs(pn.d,-pn.d,Vt),u.o=Cn(cs(pn.o,e.o,Vt),yt,at),u.h=pn.h*(1-Vt)+5.6*Bt(vi*Vt),u.vh=0,u.vo=0,u.v=e.speed}else{u.arc&&(u.arc=null,u.h=0,u.v=e.speed,tt(1));let Vt=ns(1,.35+e.speed/9),pn=Cn(Pe?4.2+ht*.3:e.stage==="shop"?-3.4:ht+K*Bt(qt*1.12),yt,at);if(u.vo+=((Pe?5:Ce?9:6.5)*(pn-u.o)-(Pe?3.4:3.3)*u.vo)*z*Vt*(u.h>.3?.5:1),u.vo=Cn(u.vo,-11,11),u.o+=u.vo*z,u.o<yt||u.o>at){let Se=u.o<yt?1:-1,Ie=Se>0?yt-u.o:u.o-at;u.o+=Se*ns(Ie,En(10*z,-u.vo*Se*z)),u.vo*Se<0&&(u.vo*Se<-3.2&&(f.boing(),T.drops(k.copy(w.position).setY(Fi+.1),8,2.6),u.happy=En(u.happy,.4)),u.vo*=-.5)}let Pt=Cn(u.o-ht,-ce*.95,ce*.95);u.o=ht+Pt;let O=(Qe-u.run)*ge,se=Math.sqrt(En(1,ce*ce-Pt*Pt)),ve=Pe?Pt>3.1?-1.9:2:Qn(Pt)>2.8?.4:2;if(u.v*=Ff(-.8*z),O-=u.v*z,Pe&&Pt>3.1&&(O+=(ve-O)*Gi(2.4,z)),O>se&&(O=se+(O-se)*Ff(-14*z),u.v=En(u.v,e.speed)),O<ve&&(O+=(ve-O)*(1-Ff(-(Pe?6:26)*z)),u.v=ns(u.v,e.speed)),u.run=Qe-ge*O,e.y>.7&&!u.sway&&Xe()&&(u.sway=.3),u.sway>0&&(u.sway-=z)<=0&&(u.sway=0,Xe()&&_t(6.6)),u.vs=ge*e.speed,e.stage==="go"&&Rt(z,yt,at),u.up)u.vh+=(Cn((3.3+(u.duck||0)+.25*Bt(Q*2.6)-u.h)*4,-5,7)-u.vh)*Gi(6,z),u.h=En(.03,u.h+u.vh*z),u.air+=z;else if((u.h>0||u.vh>0)&&(u.vh-=17*(1-.6*u.fly)*z,u.h+=u.vh*z,u.air+=z,u.h<=0)){let Se=-u.vh;u.h=0,u.vh=Se>5?Se*.36:0,u.air=u.vh?.001:0,u.kind=0,tt(ns(1,Se/7))}}if(!N&&!Ue&&!(e.turn>0)&&u.h<1){let Vt=u.o-e.o,pn=2.6-Qn(Vt),Pt=4.3-(e.run-u.run)*ge;pn>0&&Pt>0&&Pt<7.4&&(Pt<pn?u.run-=ge*ns(Pt,14*z):u.o+=(_r(Vt)||1)*ns(pn,14*z))}u.pr=Qe,u.py=Re.y;let Ht=e.s+u.run-e.run,un=g(Ht)+u.o,Dn=u.h<.12,xe=Dn?ns(1,e.speed/10):0,Be=Fi-.3+u.h+.03*Bt(Q*2.7+1)+xe*(.05+.07*Qn(Bt(Q*7.3))),Ee=Pe?Ds(-(r.position.x-un),-(r.position.z+Ht)):Ds(-(Re.x-un),-(Re.z+Ht));u.yaw+=Ds(Bt(Ee-u.yaw),zi(Ee-u.yaw))*Gi(Pe?4:14,z);let Ae=u.air>0&&u.h>0&&!u.up?Cn(u.air/u.long,0,1):0,ft=(u.kind%2&&Ae?2*vi*Mi(Ae/.92):0)+(u.twist>0?2*vi*Mi(1-u.twist/.5):0)+u.whirl;w.visible=!0,w.scale.setScalar(1),w.position.set(un,Be,-Ht),w.rotation.set(0,u.yaw+ft,0),u.out.set(-Bt(u.yaw),0,-zi(u.yaw));let bt=zi(ft),Ot=Bt(ft),qe=N?u.leapt.nose:.1*xe+Cn(u.vh*.035,-.25,.3)+(Ue?.25:0)+(Dn?.025*Bt(Q*2.1):0),tn=-.045*Cn(u.vo,-8,8)*ge-.25*u.fly*Bt(Q*2.2)+(Dn?.03*Bt(Q*1.6):0);D.rotation.set(qe*bt+tn*Ot,0,tn*bt-qe*Ot),D.position.set(0,0,0),S.position.set(0,.1,.16);let Kt=null,bn=9;if(le&&oe)for(let Vt of o){if(Vt.gone||Vt.fly>=0||!h(Vt)||Vt.kind==="high")continue;let pn=Cl(l(Vt)-Ht,Vt.o-u.o);pn<bn&&(l(Vt)-Ht)*ge>-.5&&(bn=pn,Kt=Vt)}let Et=.5*Bt(Q*.9)*En(0,Bt(Q*.31)),$t=0;if(Kt){let Vt=Ds(-(c(Kt)-un),l(Kt)-Ht)-w.rotation.y;Et=Ds(Bt(Vt),zi(Vt)),$t=Kt.kind==="loon"?.35:0}let zn=e.party>0||u.happy>0||!le&&Bt(Q*.7)>.55;A.step(z,Q,{fly:Mi(u.fly),sit:1,speed:0,up:u.h,rise:u.vh,want:u.eat>0?.72:Kt&&bn<(u.chew>0?2.4:4)?.5:u.chew>0?.3*Qn(Bt(u.chew*15)):u.h>.6?.55:0,look:[Et,$t],glad:zn,steer:Cn(u.vo/9,-1,1)*ge,eating:u.eat>0||!!Kt&&bn<2.3})==="flap"&&Ce&&f.flap(),J.updateWorldMatrix(!0,!1),rt.set(-1.66*Bt(u.yaw),.44-1.66*-qe,-1.66*zi(u.yaw)).add(w.position);let vn=rt.distanceTo(Re),Nn=Cn((ce-1.2-vn)*.35,.05,1.3);if(X.visible=!(N&&u.leapt&&u.leapt.t>2.15),V[0].copy(Re),V[3].copy(rt),V[1].lerpVectors(Re,rt,.33),V[2].lerpVectors(Re,rt,.67),V[1].y-=Nn,V[2].y-=Nn,N){Ne.set(0,0,1).applyQuaternion(t.quaternion);let Vt=_r(rt.x-Re.x)||1;V[1].copy(Re).addScaledVector(Ne,1.7),V[1].x+=Vt*1.1,V[2].x+=Vt*1.3}let Tn=Fi+.03;if(u.h<2)for(let Vt of[V[1],V[2]])Vt.y=En(Vt.y,Tn);if(s.visible=!Ue&&!(N&&u.leapt&&u.leapt.t>1.7),s.position.set(un+en*En(0,u.h),Fi+.02,-Ht+$e*En(0,u.h)),s.rotation.y=u.yaw,s.scale.setScalar(Cn(1-u.h*.06,.6,1)*1.62),T.wash(un,-Ht,Ds(-(p(Ht)*ge*e.speed+u.vo),ge*e.speed||.001),Dn&&!N?Mi((e.speed-.6)/7):0),Dn&&e.speed>3&&(u.drip=(u.drip||0)-z)<0){u.drip=.5/e.speed;let Vt=Ic()<.5+Cn(u.vo*.1,-.4,.4)?1:-1;T.drops(k.set(un+Vt*1.35,Fi+.1,-Ht+(Ic()-.5)*1.6),1,1.3+Qn(u.vo)*.25,Qn(u.vo)<3)}}let tt=z=>{A.land(z),T.drops(k.copy(w.position).setY(Fi+.12),5+9*z,1.8+1.6*z),z>.3&&f.splash()};function ee(z){u.leapt||(u.leapt={t:0,o:u.o,run:u.run,nose:0});let Q=u.leapt,le=Q.t;Q.t+=z;let ce=Q.t,K=Cn((ce-1.45)/.9,0,1);return le<1.45&&ce>=1.45&&(f.squeak(2),tt(1)),u.happy=1,u.vo=0,u.run=cs(Q.run,M-.75,Mi(K*1.15)*.5+.5*ns(1,K*1.15)),Q.nose=.35*Bt(ns(1,K*2)*vi)-1.45*Mi((K-.42)/.34),u.o=cs(Q.o,0,Mi(K)),u.h=K<=0?0:K<.5?(e.high+7.4)*Bt(K*vi):cs(e.high+7.4,e.high+.4,((K-.5)/.5)**2),u.vh=K>0&&K<.5?6:0,u.whirl=2*vi*Mi(K/.5),K>=1}function Ut(z,Q){let{k:le,wide:ce,tot:K}=e.sky,oe=e.back?-1:1,Ce=u.player&&u.idle<ue,Pe=e.stage==="go",N=e.stage==="chest"||e.stage==="open"||e.stage==="end",ge=(u.run-e.run)*e.f,De=u.o-e.o,Ue=T.sky(),Xe=0,Qe=0;if(A.wear(Ue.snow?0:Ue.wet?1:-1),u.leapt||e.stage==="leap"||e.stage==="gone"){Yt(z,Q);return}if(Ce&&Pe)Xe=u.x*oe,Qe=-u.y*oe*e.f;else if(Pe){let Nn=null,Tn=1e9;for(let Vt of o){if(Vt.gone||Vt.fly>=0||Vt.pay>=0||Vt.drop<1||!h(Vt)||Vt.kind==="high"||Vt.kind==="loon"&&!Vt.low)continue;let pn=y(Vt)-ge;if(pn<0||pn>80)continue;let Pt=pn+(Vt.baby?0:30)+Qn(Vt.o-u.o)*3;Pt<Tn&&(Tn=Pt,Nn=Vt)}Xe=Cn(((Nn?Nn.o:e.o+u.side*5)-u.o)*.7,-1,1),Qe=Cn((18+4*Bt(Q*.5)-ge)*.1,-1,1)}let ht=e.f*e.speed*(e.turn>0?zi(e.spin)*e.f:1),We=Pe?Cn(ge,-9,33):19,qt=N?0:Cn(u.o,-9.2,9.2),yt=ht+Qe*22*e.f,at=Xe*8;We!==ge&&(yt=ht+e.f*Cn((We-ge)*2,-30,34)),(N||qt!==u.o)&&(at=Cn((qt-u.o)*3,-9,9)),u.vs+=(yt-u.vs)*Gi(6,z),u.vo+=(at-u.vo)*Gi(6,z),u.run+=u.vs*z,u.o+=u.vo*z,Qn(De)>1.5&&(u.side=_r(De));let Ht=Mi((4.6-Qn(De))/1.6)*Mi((ge+26)/5)*Mi((25-ge)/5),un=Mi((13-Qn(ge))/4)*Mi((10.5-Qn(De))/1.5),Dn=En(0,-De*ce*e.f*Bt(t.rotation.z+e.lean*3.2)),xe=N?le*3.5:En(le*2.05,Ht*le*5.4,un*(le*1.75+Dn))+(Ce&&u.wing&&Pe?8:0)+.7*Bt(Q*1.9),Be=u.h;u.h+=(xe-u.h)*Gi(3.6,z),u.vh=(u.h-Be)/En(z,.001),u.fly=ns(1,u.fly+z*3),u.loop=En(0,(u.loop||0)-z),u.happy-=z,u.eat-=z,u.chew-=z,A.cap.visible&&(u.capT+=z)>2&&Oe();let Ee=e.s+u.run-e.run,Ae=g(Ee)+u.o*ce,ft=u.vs,bt=N?Ds(-(r.position.x-Ae),-(r.position.z+Ee)):Qn(ft)>2?Ds(-(p(Ee)*ft+u.vo*1.2),ft):u.yaw;u.yaw+=Ds(Bt(bt-u.yaw),zi(bt-u.yaw))*Gi(6,z);let Ot=u.loop>0?Mi(1-u.loop/1.1):0,qe=u.kind%2?-2*vi*Ot:0,tn=u.kind%2?0:2*vi*Ot*(u.kind?1:-1),Kt=-.42*(N?.2:1)+qe+Cn(u.vh*.012,-.2,.2);w.scale.setScalar(K),w.visible=!0,w.position.set(Ae,e.alt+u.h+(Ot?3*Bt(Ot*vi):0),-Ee),w.rotation.set(0,u.yaw,0),u.out.set(-Bt(u.yaw),0,-zi(u.yaw)),D.rotation.set(Kt,0,tn-.45*Cn(u.vo/8,-1,1)*e.f),D.position.set(.95*Bt(D.rotation.z),.95*(1-zi(Kt)*zi(D.rotation.z)),-.95*Bt(Kt));let bn=null,Et=26;if(Pe)for(let Nn of o){if(Nn.gone||Nn.fly>=0||!h(Nn)||Nn.kind==="high")continue;let Tn=Cl(l(Nn)-Ee,(Nn.o-u.o)*ce);Tn<Et&&(l(Nn)-Ee)*e.f>-1&&(Et=Tn,bn=Nn)}let $t=.4*Bt(Q*.9),zn=.1;if(bn){let Nn=Ds(-(c(bn)-Ae),l(bn)-Ee)-u.yaw;$t=Ds(Bt(Nn),zi(Nn))}A.step(z,Q,{fly:Mi(u.fly),speed:0,up:2,rise:Cn(u.vh*.3,-3,5),want:u.eat>0?.72:bn&&Et<14?.5:u.chew>0?.3*Qn(Bt(u.chew*15)):0,look:[$t,zn],steer:Cn(u.vo/9,-1,1)*e.f,eating:u.eat>0||!!bn&&Et<9})==="flap"&&Pe&&Ce&&f.flap();let vn=e.alt+u.h;s.visible=!0,s.position.set(Ae+en/.6*1.41*vn,.056,-Ee+$e/.6*1.41*vn),s.rotation.y=u.yaw,s.scale.setScalar(K*1.2)}function Yt(z,Q){let{wide:le,tot:ce}=e.sky;u.leapt||(u.leapt={t:0,o:u.o,run:u.run,y:e.alt+u.h});let K=u.leapt,oe=K.t;K.t+=z;let Ce=Cn((K.t-.05)/1.35,0,1);if(oe||f.squeak(2),Ce>=1){w.visible=s.visible=!1;return}u.run=cs(K.run,M-.5,Mi(Ce*1.15)),u.o=cs(K.o,0,Mi(Ce*1.15));let Pe=e.s+u.run-e.run;w.scale.setScalar(ce),w.position.set(g(Pe)+u.o*le,Ce<.5?cs(K.y,K.y+7,Bt(Ce*vi)):cs(K.y+7,e.high-2,((Ce-.5)/.5)**2),-Pe),w.rotation.set(0,Ds(K.o*le,En(3,M-K.run)),0),D.rotation.set(-2*vi*Mi((Ce-.15)/.6),0,0),D.position.set(0,.95*(1-zi(D.rotation.x)),-.95*Bt(D.rotation.x)),s.visible=!1,A.step(z,Q,{fly:1-Mi((Ce-.5)*3),speed:0,up:2,rise:2,want:.6})}let en=0,$e=0;u.light=z=>{en=-z[0]*.6,$e=-z[2]*.6};let Ve=[5.3,-.5],Me=[4.6,3.9];function Oe(){A.cap.visible=!1;let z=C[0];A.cap.getWorldPosition(z.m.position),Object.assign(z,{t:0,k:.74}),z.v.set(u.side*2.4,5.5,-e.speed*e.f*.9),z.r.set(5,2,-4),z.m.rotation.set(0,0,0),z.m.visible=!0}function U(z,Q){if(z.t>2.4){z.m.visible=!1;return}z.t+=Q,z.v.y-=15*Q,z.m.position.addScaledVector(z.v,Q),z.m.position.y<.1&&z.v.y<0&&(z.m.position.y=.1,z.v.set(z.v.x*.6,-z.v.y*.4,z.v.z*.55),z.r.multiplyScalar(.5)),z.m.rotation.x+=z.r.x*Q,z.m.rotation.y+=z.r.y*Q,z.m.rotation.z+=z.r.z*Q,z.m.scale.setScalar(z.k*Cn((2.4-z.t)*2.5,.001,1))}function a(z,Q,le){let ce=u.hatch;u.hatch+=z;let K=u.hatch,oe=1.12,Ce=e.speed*e.f;u.run+=(Ce+Cn(5.5-le,-3,3)*e.f)*z;let Pe=e.s+u.run-e.run,N=g(Pe)+u.o,ge=K<0?40*K*K:0,De=K>0&&K<.3?.7*Bt(K/.3*vi):0;ce<0&&K>=0&&(f.thud(),T.puffs(k.set(N,0,-Pe),5)),u.roll=(u.roll||0)-Ce*z/.9;let Ue=K>.35?.22*Bt(K*38):0;R.visible=!0,R.scale.setScalar(oe),R.rotation.set(0,p(Pe)*-1,Ue);let Xe=.8*oe;if(R.rotation.x=K<1?u.roll%(2*vi):0,R.position.set(N,ge+De+Xe-Xe*zi(R.rotation.x),-Pe-Xe*Bt(R.rotation.x)),w.visible=!1,s.visible=K>-.1,s.position.set(N,.056,-Pe),s.scale.setScalar(.72),s.rotation.y=0,K>1.25){R.visible=!1,u.hatch=-1,u.idle=u.player?0:99,u.vs=Ce,u.happy=1.2,u.vh=7.4,u.h=.1,u.air=.001,u.long=.87,u.kind=0,u.yaw=p(Pe)*-1;let Qe=C[1];Qe.m.position.set(N,.2,-Pe),Object.assign(Qe,{t:0,k:oe}),Qe.v.set(-u.side*1.6,3.2,-Ce*.7),Qe.r.set(-3,1,3),Qe.m.rotation.set(0,0,0),Qe.m.visible=!0,A.cap.visible=!0,u.capT=0,f.crack(),f.squeak(0),T.burst(k.set(N,1.2,-Pe),12,5),T.count("hatch")}}function fe(z,Q){u.leapt||(u.leapt={t:0,o:u.o,run:u.run});let le=u.leapt,ce=le.t;le.t+=z;let K=Cn((le.t-.05)/.85,0,1);if(ce||f.squeak(2),K>=1){w.visible=s.visible=!1;return}let oe=cs(le.run,M-.1,Mi(K)),Ce=cs(le.o,0,Mi(K));u.run=oe,u.o=Ce;let Pe=e.s+oe-e.run;u.h=0;let N=K<.55?(e.high+4.6)*Bt(K/.55*vi/2):cs(e.high+4.6,e.high+.4,((K-.55)/.45)**2);w.position.set(g(Pe)+Ce,N,-Pe),w.rotation.set(0,Ds(-(0-le.o),En(.5,M-le.run)),0),D.rotation.x=-2*vi*Mi((K-.15)/.7),D.position.set(0,.95*(1-zi(D.rotation.x)),-.95*Bt(D.rotation.x)),s.visible=!1,A.step(z,Q,{speed:0,up:2,rise:2,want:.6,sit:u.kart})}return u}var zf=[287,252];function v_(n){let[e,t]=zf,i=new _a,s=new Es(17,e/t,10,80),r={uHeave:[0,0,0,0],uHills:[0,0]};return function({things:c,hide:l=[],list:h,set:y,turn:g=.86}){let p=Math.min(4,h.length),x=Math.ceil(h.length/p),v=new qs(e*p,t*x,{samples:4,minFilter:Oi,magFilter:Oi});n.properties.get(v).__useRenderToTexture=!1;let T=c.map(V=>[V,V.parent,V.position.clone(),V.quaternion.clone(),V.visible]),f=l.map(V=>[V,V.visible]),m={};for(let V in r)m[V]=pt[V].value.clone(),pt[V].value.set(...r[V]);let _=pt.uSunDir.value.clone(),E=pt.uMist.value,M=pt.uStorm.value,A=pt.uSnow.value;pt.uSunDir.value.copy(jl),pt.uMist.value=pt.uStorm.value=pt.uSnow.value=0;for(let V of c)i.add(V),V.position.set(0,0,0),V.rotation.set(0,0,0),V.visible=!0;for(let V of l)V.visible=!1;let S=Math.PI+g,d=.26,w=new de(-Math.sin(S)*Math.cos(d),Math.sin(d),Math.cos(S)*Math.cos(d)),D=new de(0,1,0).cross(w).normalize(),R=w.clone().cross(D),C=[9,-9,9,-9],k=new eo,L=new de;i.updateMatrixWorld(!0),i.traverseVisible(V=>{if(!(!V.isMesh||V.material.uniforms.uP)){V.geometry.boundingBox||V.geometry.computeBoundingBox(),k.copy(V.geometry.boundingBox);for(let X=0;X<8;X++){L.set(X&1?k.max.x:k.min.x,X&2?k.max.y:k.min.y,X&4?k.max.z:k.min.z).applyMatrix4(V.matrixWorld);let $=L.dot(D),re=L.dot(R);C[0]=Math.min(C[0],$),C[1]=Math.max(C[1],$),C[2]=Math.min(C[2],re),C[3]=Math.max(C[3],re)}}});let I=Math.max((C[1]-C[0])*t/e,C[3]-C[2])*1.06,F=I/2/Math.tan(8.5*Math.PI/180),Y=D.clone().multiplyScalar((C[0]+C[1])/2).addScaledVector(R,(C[2]+C[3])/2);s.position.copy(Y).addScaledVector(w,F),s.lookAt(Y),s.near=F*.6,s.far=F*1.5,s.updateProjectionMatrix();let B=n.getClearColor(new yi),q=n.getClearAlpha(),H=n.autoClear,P=n.getRenderTarget();n.setClearColor(0,0),n.autoClear=!1,v.scissorTest=!0,h.forEach((V,X)=>{y(V);let $=X%p*e,re=Math.floor(X/p)*t;v.viewport.set($,re,e,t),v.scissor.set($,re,e,t),n.setRenderTarget(v),n.clear(),n.render(i,s)}),n.setRenderTarget(P),n.setClearColor(B,q),n.autoClear=H;for(let[V,X,$,re,ue]of T)X.add(V),V.position.copy($),V.quaternion.copy(re),V.visible=ue;for(let[V,X]of f)V.visible=X;for(let V in m)pt[V].value.copy(m[V]);pt.uSunDir.value.copy(_),pt.uMist.value=E,pt.uStorm.value=M,pt.uSnow.value=A;let J=new Uint8Array(e*p*t*x*4);return n.readRenderTargetPixelsAsync(v,0,0,e*p,t*x,J).then(()=>(v.dispose(),h.map((V,X)=>{let $=document.createElement("canvas");$.width=e,$.height=t;let re=$.getContext("2d"),ue=re.createImageData(e,t),u=X%p*e,te=Math.floor(X/p)*t,He=ue.data;for(let Je=0;Je<t;Je++)for(let Ze=0;Ze<e;Ze++){let _t=((te+t-1-Je)*e*p+u+Ze)*4,St=(Je*e+Ze)*4,Mt=J[_t+3];if(!Mt)continue;let Rt=255/Mt;He[St]=J[_t]*Rt,He[St+1]=J[_t+1]*Rt,He[St+2]=J[_t+2]*Rt,He[St+3]=Mt}return re.putImageData(ue,0,0),$})))}}var SA=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],Pc=(n,e)=>{let t=String(e);n.dataset.n!==t&&(n.dataset.n=t,n.setAttribute("aria-label",t),n.setAttribute("role","img"),n.replaceChildren(...[...t].map(i=>{let s=document.createElement("i"),r=SA[i];return s.className="digit",s.style.backgroundPosition=`${i*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var zs=n=>document.getElementById(n),{sin:Js,cos:Kp,PI:Lc,min:jp,max:__,exp:w_,abs:b_}=Math,hy=(n,e)=>1-w_(-n*e),Qp=["hat","hair","top","legs"],MA={hat:Mr,hair:wu,top:hc,legs:Su};function S_({kit:n,near:e,blob:t,ute:i,ride:s,pose:r,recolour:o,photos:c,portrait:l,shadow:h,toys:y,onDone:g,onCoins:p,worn:x}){let v=new _a,T=new Es(17,16/9,1,200),f=zs("builder"),m=new xt(new Yi(2,2),new fs({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:pt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));m.renderOrder=-10,m.frustumCulled=!1,v.add(m);let _=wt({lump:.4,freq:.7,round:!0}),E=hf(e,_),M=new xt(n.get("stand"),wt({lump:.4,freq:.4,round:!0}));v.add(E.root,M);let A=new Yi(1,1);A.rotateX(-Lc/2);let S=new xt(A,xi(t,.8));S.position.y=.012,S.renderOrder=-4,M.renderOrder=-8,v.add(S);let d=new bh(3.7,40);d.rotateX(-Lc/2);let w=new xt(d,xi(null,.8));w.renderOrder=-4,v.add(w);let D=()=>{let{map:we,half:Re,cell:[rt,Ne,Te,ke]}=h(),tt=d.attributes.position,ee=I.zoom;w.material.uniforms.map.value=we;for(let Ut=0;Ut<tt.count;Ut++)d.attributes.uv.setXY(Ut,rt+Te*(tt.getX(Ut)*ee/Re+1)/2,Ne+ke*(tt.getZ(Ut)*ee/Re+1)/2);d.attributes.uv.needsUpdate=!0},R=new de(0,-1,0),C=new de,k=new oi,L=new de,I={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,paint:"teal",turn:0,box:!1,back:!1,zoom:1,shot:""},F=(we,Re)=>{let rt=document.createElement("div");rt.innerHTML=we;let Ne=rt.firstElementChild;return Re.appendChild(Ne),Ne},Y=Qp.flatMap((we,Re)=>[-1,1].map(rt=>{let Ne=F(`<button class="arr r${Re} ${rt<0?"l":""}" aria-label="${rt<0?"previous":"next"} ${we}"><img src="${f.dataset.arrow}" alt=""></button>`,f);return Ne.onclick=()=>_t(we,rt),Ne}));Qp.forEach((we,Re)=>{let rt=F(`<img class="what r${Re}" src="${f.dataset[we]}" alt="">`,f);rt.onclick=()=>_t(we,1)});let B=Array.from({length:12},(we,Re)=>{let rt=F(`<button class="tile"><i></i><canvas width="${zf[0]}" height="${zf[1]}"></canvas><span></span></button>`,zs("shelf"));return rt.onclick=()=>Mt(Re),rt}),H=["skin","tint","dye"].map(we=>{let Re=zs("pot-"+we);return Re.onclick=()=>Rt(we),Re}).map(we=>{let Re=we.querySelector("canvas"),rt=Re.getContext("2d"),Ne=new Image,Te="#fff",ke=()=>{if(!Ne.naturalWidth)return;let[tt,ee]=[Re.width,Re.height];rt.globalCompositeOperation="source-over",rt.clearRect(0,0,tt,ee),rt.drawImage(Ne,0,0,tt,ee),rt.globalCompositeOperation="multiply",rt.fillStyle=Te,rt.fillRect(0,0,tt,ee),rt.globalCompositeOperation="destination-in",rt.drawImage(Ne,0,0,tt,ee)};return Ne.onload=ke,Ne.src=Re.dataset.pot,tt=>{tt!==Te&&(Te=tt,ke())}}),P=[0,1,2].map(we=>{let Re=zs("who"+we);return Re.onclick=()=>{I.who!==we&&(ue(),te(we),ao())},Re});zs("done").onclick=()=>{ue(),u(),g()},zs("buy").onclick=Ye,zs("tabpaint").onclick=()=>J(!1),zs("tabtoys").onclick=()=>J(!0);let J=we=>{I.box!==we&&(ue(),I.box=we,I.back=!1,ao(),Je())},V=we=>!we.price||Tt.owned.includes(we.id),X=we=>Tu.find(Re=>Re.id===we&&!V(Re)),$=()=>{let{id:we,like:Re}=s().c;return we==="ute"?mr:[{id:Rc},...mr.filter(rt=>rt.id!==Re)]},re=()=>I.who===2?mr.find(we=>we.id===I.paint&&!V(we)):I.look&&["hat","top","legs"].map(we=>X(I.look[we])).find(Boolean);function ue(){if(I.who===2){let{id:we}=s();re()&&(I.paint=Au(we)),A2(we,I.paint),o(I.paint)}else if(I.look){for(let we of["hat","top","legs"])X(I.look[we])&&(I.look[we]=I.before[we]);Tt.looks[I.who]=I.look}}let u=()=>mc();function te(we){I.who=we,I.paint=Au(s().id),I.back=!1,we<2?(I.look={...Tt.looks[we]},I.before={...I.look},E.wear(I.look)):(I.look=null,o(I.paint)),E.root.visible=we<2,i.visible=we===2,I.pop=0,f.classList.toggle("car",we===2),P.forEach((Re,rt)=>Re.classList.toggle("on",rt===we)),Je()}let He=()=>{let{id:we}=s();if(we==="ute"||I.shot===we)return;I.shot=we;let Re=$().map(rt=>rt.id);B.forEach(rt=>rt.children[1].getContext("2d").clearRect(0,0,...zf)),c(Re).then(rt=>{I.shot===we&&rt.forEach((Ne,Te)=>B[Te].children[1].getContext("2d").drawImage(Ne,0,0))},()=>{I.shot=""})};function Je(){let we=I.who===2&&!I.box&&s().id!=="ute",Re=I.who===2?$():Tu,rt=re(),Ne=I.who===2&&I.box;if(zs("tabpaint").classList.toggle("on",!I.box),zs("tabtoys").classList.toggle("on",I.box),l(zs("who2").lastChild,s().id,I.who===2?I.paint:void 0),we&&He(),B.forEach((Te,ke)=>{if(Te.classList.toggle("snap",we),Te.classList.toggle("toy",Ne),Te.classList.toggle("shut",Ne&&!Tt.won.includes(Hr[ke].id)),Ne){let{id:Yt}=Hr[ke],en=Tt.won.includes(Yt),$e=en?ke:12;Te.firstChild.style.backgroundPosition=`${$e%7*100/6}% ${Math.floor($e/7)*100}%, center`,Te.classList.toggle("on",en&&x().includes(Yt)),Te.lastChild.textContent="",delete Te.lastChild.dataset.n,Te.setAttribute("aria-label",en?Yt:"a present still to win");return}let tt=Re[ke],ee=ke+(I.who===2?12:0),Ut=I.who===2?I.paint===tt.id:Qp.every(Yt=>Yt==="hair"||I.look[Yt]===tt.wear[Yt]);Te.firstChild.style.backgroundPosition=we?"":`${ee%6*20}% ${Math.floor(ee/6)*100/3}%`,Te.classList.toggle("on",Ut),V(tt)?(Te.lastChild.textContent="",delete Te.lastChild.dataset.n):Pc(Te.lastChild,tt.price),Te.setAttribute("aria-label",tt.id)}),I.look){let Te=hc[I.look.top],ke=fr[Object.keys(Te.dye)[0]];[Eu[I.look.skin],uc[I.look.tint],fc[I.look.dye]||ke].forEach((tt,ee)=>H[ee](tt))}zs("buy").style.display=rt?"":"none",rt&&(Pc(zs("cost2"),rt.price),zs("buy").classList.toggle("poor",Tt.coins<rt.price)),Pc(zs("jar"),Tt.coins),zs("heap2").style.transform=`translateY(${(100-96*jp(1,Tt.coins/pc)**.9).toFixed(1)}%)`}let Ze=()=>{I.look?E.wear(I.look):o(I.paint),I.pop=0,Je()};function _t(we,Re){{let rt=Object.keys(MA[we]).filter(Te=>!X(Te)),Ne=rt.indexOf(I.look[we]);I.look[we]=rt[(Ne+Re+rt.length)%rt.length]}I.air=we==="hair"?4:0,Oa(),Ze()}let St=["dog","flag","balloons","pinwheel","rockets","flowers"];function Mt(we){if(I.who===2&&I.box){let{id:Re}=Hr[we];if(!Tt.won.includes(Re)){Ps();let Ne=B[we];Ne.classList.remove("no"),Ne.offsetWidth,Ne.classList.add("no");return}let rt=x().indexOf(Re);for(let Ne of new Set([Tt.toys,x()])){let Te=Ne.indexOf(Re);rt<0&&Te<0?Ne.push(Re):rt>=0&&Te>=0&&Ne.splice(Te,1)}y.show(x()),I.back=St.includes(Re),rt<0?(y.pop(Re),Os()):Oa(),mc(),I.pop=0,Je();return}if(I.who===2){let Re=$()[we];if(I.paint===Re.id&&!V(Re))return Ye();I.paint=Re.id}else{let Re=Tu[we];if(!V(Re)&&Qp.every(rt=>rt==="hair"||I.look[rt]===Re.wear[rt]))return Ye();Object.assign(I.look,Re.wear,{dye:we?0:I.look.dye})}I.air=0,yc(),Ze()}function Rt(we){let Re={skin:Eu,tint:uc,dye:fc}[we].length;I.air=we==="tint"?4:0,we==="tint"&&I.look.hair==="bald"?I.look.hair="short":I.look[we]=(I.look[we]+1)%Re,yc(),Ze()}function Ye(){let we=re();if(!we)return;let Re=rt=>{rt.classList.remove("no"),rt.offsetWidth,rt.classList.add("no")};if(Tt.coins<we.price){oa(),Re(zs("buy")),Re(zs("jar").parentNode);return}Tt.coins-=we.price,Tt.owned.push(we.id),p(),_f(jp(8,we.price)),ra(),I.party=2.2,I.pop=0,ue(),mc(),Je()}return{S:I,scene:v,camera:T,redress(){I.look&&E.wear(I.look)},open(we=0){I.on=!0,we===2&&(I.box=!1),I.zoom=s().c.zoom||1,D(),I.t=0,I.air=I.up=0,I.home=i.parent,v.add(i),i.matrixAutoUpdate=!0,i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.set(1,1,1);for(let Re of i.children)Re.position.z=0,Re.rotation.x=0;document.body.classList.add("build"),te(we)},close(){I.on=!1,I.home.add(i),i.visible=!0,document.body.classList.remove("build")},step(we){I.t+=we,I.pop+=we,I.party=__(0,I.party-we);let Re=I.t,rt=I.who===2,Ne=innerHeight,Te=jp(Ne/100,innerWidth/178),ke=rt?I.zoom:1,tt=rt?8.4*ke:3.3,ee=rt?28.7*ke:11.3;pt.uTime.value=Re;let Ut=I.pop<.55?Js(I.pop/.55*Lc):0,Yt=I.pop<.9?.1*Js(I.pop*16)*w_(-I.pop*4):0;if(rt)i.position.y=.22*Ut+(I.party>0?.2*b_(Js(Re*9)):0),i.scale.set(1-Yt*.3,1+Yt*.7,1-Yt*.3),I.turn+=((I.back?1.75:0)-I.turn)*hy(3.5,we),r(we,Re,I.party>0),y.step(we,Re,3,0,.6*Js(Re*.8));else{let Q=jp(1,I.pop/.75),le=(1-(1-Q)*(1-Q))*Lc*2,ce=I.party>0;E.root.rotation.y=Lc+.35+.42*Js(Re*.6)+(I.pop<.75?le:0),E.root.position.y=.24*Ut+(ce?.18*b_(Js(Re*9)):0),E.root.scale.set(1-Yt*.5,1+Yt,1-Yt*.5),E.head.rotation.set(0,.1*Js(Re*.9),.05*Js(Re*1.7)),E.legs.rotation.y=0,E.sway(Re,3+4*Ut),I.air=__(0,I.air-we),I.up+=((I.air>0?1:0)-I.up)*hy(I.air>0?9:12,we),!I.air&&I.up<.02&&(I.up=0),E.air(I.up,Re),E.arms.forEach((K,oe)=>{let Ce=oe?1:-1;ce||I.pop<.5?C.set(Ce*(.6+.2*Js(Re*16)),1,.1):oe&&Re%9<1.6?C.set(.7+.3*Js(Re*9),1,-.15):C.set(Ce*.62,-.8+.05*Js(Re*2.2),-.05),k.setFromUnitVectors(R,C.normalize()),K.quaternion.slerp(k,hy(12,we))})}let en=rt?3.75*ke:.86;M.scale.set(en,rt?1.6:1,en),w.scale.set(ke,1,ke),S.scale.set(1.35,1,1.35),S.position.y=.014,S.visible=!rt,w.visible=rt,w.position.set(-Yn[0]*i.position.y*.6,.03,-Yn[2]*i.position.y*.6);let $e=rt?Lc+.8+I.turn+(.55-.1*I.turn)*Js(Re*.45):.35,Ve=43.5/100*tt,Me=rt?.3:.12,Oe=Kp($e),U=rt?Js($e):-Js($e),a=rt?-Js($e):Js($e),fe=Kp($e),z=rt?1.75*ke:1.3;T.aspect=innerWidth/Ne,T.fov=2*Math.atan(tt/2*(Ne/(100*Te))/ee)*180/Lc,T.near=ee*.7,T.far=ee*1.5,T.updateProjectionMatrix(),m.material.uniforms.a.value=T.aspect,L.set(Oe*Ve,z,U*Ve),T.position.set(L.x+a*ee*Kp(Me),z+Js(Me)*ee,L.z+fe*ee*Kp(Me)),T.lookAt(L)}}}var{min:gP,max:EA,sin:Bf,cos:M_,random:Ya}=Math,TA=n=>n<0?0:n>1?1:n,em=n=>(n=TA(n),n*n*(3-2*n)),ar=(...n)=>new de(...n),E_={uSunC:ar(.56,.52,.54),uSkyC:ar(.46,.48,.58),uGndC:ar(.36,.25,.22),uRimC:ar(.34,.33,.42),uFogC:Ta("#ad948f")},fy={uSunC:ar(.5,.46,.45),uSkyC:ar(.6,.59,.62),uGndC:ar(.46,.39,.36),uRimC:ar(.4,.38,.4),uFogC:Ta("#dccdbb")},AA={uSunC:ar(.88,.88,.92),uSkyC:ar(.56,.62,.76),uGndC:ar(.46,.5,.6),uRimC:ar(.7,.76,.95),uFogC:Ta("#e3e8ef")},T_=tr[0].light,RA=fy.uFogC,A_=40;function Vu(n,e,t,i="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=Wt(n),o=new Ah;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let c=new Float32Array(e*4),l=11;for(let y=0;y<c.length;y++)l=l*16807%2147483647,c[y]=y%4===3?((y-3)/4+.5)/e:l/2147483647;o.setAttribute("seed",new Wl(c,4));let h=new xt(o,new fs({uniforms:{uTime:pt.uTime,uL:pt.uL,uSunC:pt.uSunC,uSkyC:pt.uSkyC,uGndC:pt.uGndC,uFogC:pt.uFogC,uDent:pt.uDent,uBend:pt.uBend,uHeave:pt.uHeave,uHills:pt.uHills,uHigh:pt.uHigh,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain, uHigh; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${cp}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${A_}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${i}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return h.frustumCulled=!1,h.visible=!1,h}function R_({scene:n,M:e,world:t,camera:i}){let s=(X,$,re,ue)=>`float big = fract(seed.x * 53.0); vec2 q = ${X===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${X}.0 - cameraPosition.x, ${X}.0) - ${X/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${$}.0 - uTime * (14.0 + 5.0 * big), ${$}.0);
    float k = smoothstep(${re}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${ue}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y + uHigh, q.y) + p * k;`,r=Vu(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Vu(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),c=Vu(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${A_}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),l=(X,$,re)=>`float big = fract(seed.x * 53.0); vec2 q = ${X===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${X}.0 - cameraPosition.x, ${X}.0) - ${X/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${X===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${$}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${re}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y + uHigh, q.y + 0.6 * cos(a * 0.8)) + p * k;`,h=new wh(.55).attributes.position,y={n:h.count,pos:h.array,nrm:Int8Array.from({length:h.count*4},(X,$)=>$%4===3?127:h.array[($>>2)*3+$%4]*254),col:new Uint8Array(h.count*4).fill(255),idx:Uint16Array.from({length:h.count},(X,$)=>$)},g=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],p=[Vu(e.crumbFar,200,l(40,"2.0, 5.0","1.0"),...g),Vu(y,420,l(120,"28.0, 40.0","1.2"),...g)],x=Vu(e.jungleLeafDot,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y + uHigh, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),v=new It,T=wt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),f=[],m=7,_=()=>(m=m*16807%2147483647)/2147483647;for(let[X,$,re,ue]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let u=-1.75+_()*.1;u<1.75;u+=ue*(.85+.3*_())){let te=X+_()*14,He=$+(_()-.5)*5;f.push({m:e[_()<.5?"cloud1Far":"cloud2Far"],x:Bf(u)*te,y:He,z:-M_(u)*te,s:re*(.85+.4*_()),r:-u+(_()-.5)*.5,tint:.8+_()*.2})}let E=new xt(Wt(Li(f)),T);E.frustumCulled=!1;let M={uDown:{value:0}},A=["bolt1","bolt2"].map(X=>new xt(Wt(e[X]),new fs({uniforms:M,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),S=[r,o,c],d=new It;d.add(...A),d.visible=!1,v.add(E,d),v.visible=!1,n.add(...S,...p,x,v);for(let X of[...p,x])X.renderOrder=8;for(let X of A)X.frustumCulled=!1;A.forEach(X=>{X.renderOrder=-8.4}),E.renderOrder=-8.3,c.renderOrder=-2,r.renderOrder=o.renderOrder=8;let w=12,D=6,R=wt({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),C=new xs(Wt(e.cloud1Far),R,w);C.frustumCulled=!1,C.visible=!1,n.add(C);let k=new $n,L=ar(),I=ar(),F=new oi,Y=ar(0,1,0),B=(X,$)=>{let re=Bf(X*127.1+$*311.7)*43758.5;return re-Math.floor(re)},q=X=>{let $=Math.floor(-i.position.z/D)-1;for(let re=0;re<w;re++){let ue=$+re,u=(ue%80+80)%80,te=ue%2?1:-1,He=ue*D,Je=te*(11+9*B(u,1))+1.8*Bf(X*.16+u),Ze=.22+.13*B(u,2);C.setMatrixAt(re,k.compose(L.set(_n(He)+Je,Ze*3.1+.2*Bf(X*.3+u*2)+Zg(_n(He)+Je,-He,i.position),-He),F.setFromAxisAngle(Y,B(u,3)*6.28),I.set(Ze*1.15,Ze*1.45,Ze*1.5)))}C.instanceMatrix.needsUpdate=!0},H=ar(),P={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},J=(X,$,re,ue=0)=>{for(let He in E_)pt[He].value.lerpVectors(T_[He],E_[He],X),ue&&pt[He].value.lerp(fy[He],ue),P.snow&&pt[He].value.lerp(AA[He],P.snow);pt.uMist.value=ue,pt.uSkyC.value.addScalar($*.3),pt.uSunC.value.addScalar($*.16),pt.uStorm.value=X,pt.uFlash.value=$,pt.uShade.value=(1-.55*X)*(1-.45*ue),pt.uWet.value=re,T.uniforms.uGlow.value=.03+.22*$;let u=1-.3*re;t.ground.uniforms.uTint.value.set(u,u*.99,1-.24*re);let te=1-.5*X;t.clouds.uniforms.uTint.value.set(te,te,te*1.04)},V=X=>{P.kind=X,P.mist=X==="fog"?1:0,P.wet=X==="rain"||X==="storm"?1:0,P.cloud=P.wet?X==="storm"?1:.78:0,P.snow=X==="snow"?1:0,P.wind=X==="wind"?1:0,pt.uSnow.value=P.snow,pt.uSky.value=P.snow&&tr[P.place].snow||tr[P.place].sky,t.snowy(P.snow>0),P.next=3,P.flash=9,P.boom=0,t.rainy(P.wet>0),t.foggy(P.mist>0)};return{S:P,plan(X){if(!X)return V("sun");let $=te=>Tt[te]>0?(Tt[te]--,!1):!0,re=$("dry"),ue=$("mist");P.place===3&&$("snow")?(Tt.snow=T2(),V("snow")):ue?(Tt.mist=x1(),V("fog")):re?(Tt.dry=Ya()<.5?4:5,V(Ya()<.55?"rain":"storm")):P.place===3&&Ya()<.22?V("wind"):V("sun"),sa()},go(X){P.place=X,T_=tr[X].light,fy.uFogC=tr[X].mist||RA,pt.uSky.value=tr[X].sky},force:V,clear(){let X=P.snow;P.snow=0,J(0,0,0),P.snow=X,Cu(0)},step(X){if(P.flash+=X,P.kind==="storm"&&(P.next-=X)<=0){P.next=8+Ya()*7,P.flash=0,P.boom=.9+Ya()*.9,i.getWorldDirection(H);let te=Math.atan2(H.x,-H.z)+(Ya()-.5)*.75,He=36,Je=176,Ze=He*(1.15+Ya()*.3),_t=Ya()<.5;d.position.set(Bf(te)*Je,-.075*Je,-M_(te)*Je),d.rotation.y=-te,d.scale.set(Ya()<.5?-Ze:Ze,He+.075*Je-1,Ze),A.forEach((St,Mt)=>{St.visible=Mt===0===_t})}P.boom>0&&(P.boom-=X)<=0&&w1(.9);let $=P.flash,re=$<.12?em($/.12):Math.exp(-($-.12)*4.2);M.uDown.value=em($/.13)*($<.5?1.1:EA(0,1.1*(1-em(($-.5)/.3)))),J(em(P.cloud),$<2?re:0,P.wet,P.mist),C.visible=P.mist>0,P.mist&&q(pt.uTime.value);let ue=P.wet>0,u=P.kind==="storm"?1:ue?.7:0;for(let te of S)te.visible=ue,te.material.uniforms.uRain.value=u;Cu(u);for(let te of p)te.visible=P.snow>0;x.visible=P.wind>0,v.visible=ue,ue&&v.position.set(i.position.x,pt.uHigh.value?pt.uHigh.value-34:0,i.position.z),d.visible=$<1.6},get wet(){return P.wet},get slip(){return P.wet||P.snow*.6},showAll(X){for(let $ of[...S,...p,x,C,v,d,...A])$.visible=X}}}var C_=[.36,.15,.27],on=n=>document.getElementById(n),I_=n=>window.ASSETS&&window.ASSETS[n]||`${n}?v=${41}`,{min:Ui,max:In,abs:Zt,sin:Xt,cos:ps,exp:Nc,atan2:Pl,floor:co,PI:Di,hypot:Dc,random:Ni}=Math,Zn=(n,e,t)=>n<e?e:n>t?t:n,Gn=(n,e,t)=>n+(e-n)*t,Ss=(n,e)=>1-Nc(-n*e),Cr=(n=0,e=0,t=0)=>new de(n,e,t),dy=n=>{on("problem").textContent||(on("problem").textContent=`problem: ${n} \xB7 v${41}`)};window.addEventListener("error",n=>dy(n.message));window.addEventListener("unhandledrejection",n=>dy(n.reason&&n.reason.message||n.reason));async function CA(){let n=on("view"),e;try{e=new tp({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{on("loading").classList.add("no"),on("stats").textContent=`no 3D \xB7 v${41} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Hl,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new _a,i=new Es(46,16/9,.5,700);pt.uTex.value=Bv(),pt.uDent.value=Hv(),pt.uBend.value=lp;let s=async b=>{if(window.ASSETS){if(!window.ASSETS[b])throw new Error(b);return Uint8Array.from(atob(window.ASSETS[b].split(",")[1]),G=>G.charCodeAt(0)).buffer}for(let G=1;;G++){let Z=new AbortController,ye=0,ae=()=>{clearTimeout(ye),ye=setTimeout(()=>Z.abort(),3e4)};try{ae();let pe=await fetch(I_(b),{signal:Z.signal});if(!pe.ok)throw new Error(pe.status);let it=pe.body.getReader(),ut=[];for(;;){let{done:vt,value:kt}=await it.read();if(vt)break;ae(),ut.push(kt)}return await new Blob(ut).arrayBuffer()}catch(pe){if(G===3)throw new Error(`${b} didn't arrive (${pe.message})`)}finally{clearTimeout(ye)}await new Promise(pe=>{setTimeout(pe,G*1e3)})}},r=async b=>Zh(await s(b)),o=async b=>{let G=URL.createObjectURL(new Blob([await s(b)],{type:"image/png"}));try{return await new Eh().loadAsync(G)}catch{throw new Error(`${b} can't be read`)}finally{URL.revokeObjectURL(G)}},[c,l,h,y,g,p,x,v,T]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),o("shadows.png"),o("shadows2.png"),o("shadows3.png"),o("shadows4.png"),o("shadows5.png")]),f={...c,...l,...h,...y},m={};for(let b of["coin","coinFar","puff","loon"])m[b]=Wt(f[b]);let _=g1(f);for(let b of dc)m[b]=_.get(b);let E=[Qv(t,f,g),l2(t,f,x),h2(t,f,v),y2(t,f,T)],M=E[0];t.onBeforeRender=(b,G,Z)=>{var ye;return(ye=M.focus)==null?void 0:ye.call(M,Z)},t.add(Xv());let A=R_({scene:t,M:f,camera:i,world:{get ground(){return M.ground},get clouds(){return M.clouds},rainy:b=>M.rainy(b),foggy:b=>M.foggy(b),snowy:b=>{M.snowy&&M.snowy(b)}}}),S=wt({lump:.45,freq:.36,round:!0}),d=wt({lump:.4,freq:.7,round:!0,rider:!0}),w=new It;w.name="ute",t.add(w);let D=S2(_,f),R=M2();R.set(Tt.ute);let C=[["panels","front"],["tray","back"]].map((b,G)=>{let Z=new It,ye=new It;return ye.add(new xt(D[b[0]],R.mats[G]),new xt(D[b[1]],S)),Z.add(ye),w.add(Z),{g:Z,shell:ye}}),k=C[1].shell,L=sp.map(([b,G,Z],ye)=>{let ae=new It,pe=new xt(_.get("wheel"),d);return ae.position.set(b,G,Z),ae.add(pe),C[ye<2?0:1].g.add(ae),{hub:ae,w:pe,x:b,y:G,z:Z,up:0}}),I={y:0,pitch:0,roll:0},F=(b,G,Z)=>{let ye=0;for(let ae of[-.24,0,.24,Z])for(let pe of[-.11,.11])ye=In(ye,M.under.at(ae-G,b+pe-_n(ae-G))-(Zt(ae)===.24?.05:0));return ye},Y=[[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]].map(([b,G])=>({x:b,y:0,z:G,up:0})),B=new $n,q=new $n,H=new oi,P=new de(0,1,0),J=b=>{if(w.matrixAutoUpdate=!b||!b.flat,w.matrixAutoUpdate)return;let{x:G,y:Z,z:ye}=w.position,ae=b.flat,pe=1.1,it=ae*(er(G+pe,ye)-er(G-pe,ye))/(2*pe),ut=ae*(er(G,ye+pe)-er(G,ye-pe))/(2*pe);w.updateMatrix(),H.setFromUnitVectors(P,Uo.copy(P).lerp(b.lean,ae).normalize()),B.makeRotationFromQuaternion(H),w.matrix.setPosition(0,0,0).premultiply(B).premultiply(q.set(1,0,0,0,-it,1,-ut,0,0,0,1,0,0,0,0,1)).setPosition(G,Z,ye),w.matrixWorldNeedsUpdate=!0},V=(b,G,Z,ye,ae)=>{let pe=ke.wheels.length?ke.wheels:Y,it=ps(Z),ut=Xt(Z),vt=a.speed*.045*(ps(a.spin)<0?-1:1);for(let Ii of pe){let Zu=ye*F(b+Ii.x*it+Ii.z*ut,G-Ii.x*ut+Ii.z*it,vt);Ii.up+=(Zu-Ii.up)*Ss(Zu>Ii.up?30:12,ae)}let kt=0,Hn=0,bi=0,An=0,Ei=0,fn=0;for(let Ii of pe)kt+=Ii.up/pe.length,Hn+=Ii.z/pe.length,bi+=Ii.x*Ii.up,An+=Ii.x*Ii.x;for(let Ii of pe)Ei+=(Ii.z-Hn)*Ii.up,fn+=(Ii.z-Hn)**2;let ci=An?bi/An:0,Ws=Ei/fn,ho=kt-Hn*Ws;if(I.y=ho,I.roll=.6*ci,I.pitch=-.6*Ws,ke.wheels.length)for(let Ii of pe)Ii.hub.position.y=Ii.y+Zn(Ii.up-ho-.6*(ci*Ii.x+Ws*Ii.z),-.14,.14)},X=null,$=!1,re={get:(b,G)=>($&&X?X:_).get(b,G)},ue=hf(re,d),{root:u,chest:te,head:He,arms:Je}=ue;u.position.set(...Yo),k.add(u);let Ze=[.74,.7,.72],_t=wt({lump:.4,freq:.7,round:!0,tint:Ze,rider:!0}),St=hf(_,_t,{seated:!0}),Mt=i_(_,f,[C[0].shell,k]),Rt=m_(_);w.add(Rt.root);let Ye=h_({kit:_,M:f,ute:w,scene:t,fetchFile:s}),we={id:"ute",c:vl("ute"),halves:C,wheels:L,mate:Yo,driver:[.44,.85,-.5],mateIn:k,driverIn:C[0].shell,coat:R,small:.82,dim:!0,front:2.8,back:2.8,perch:[0,1.42,-1.75],fleece:null},Re={id:"dino",c:vl("dino"),halves:[],wheels:[],mate:Uf.mate,driver:Uf.driver,mateIn:Rt.deck,driverIn:Rt.deck,coat:Rt.coat,small:1,dim:!1,front:3,back:3,perch:[0,3,1.6],fleece:null,head:Rt.head,seatFor:b=>b==="head"?Rt.head:Rt.deck,surface:b=>b==="head"?f.dinoHead:Re.hide||=Rt.hide(f)};Re.fleece=new xt(Yp(f,Rt.hide(f),{low:1.5,n:60,size:1.35,keep:[Uf.mate,Uf.driver,[0,2.7,.3,1]]}),d),Re.fleece.frustumCulled=Re.fleece.visible=!1,Rt.deck.add(Re.fleece);let rt=b=>b==="dino"?Promise.resolve(Re):b==="ute"?Promise.resolve(we):Ye.load(b),Ne=b=>b==="dino"?Re:Ye.made[b]||we,Te,ke=we,tt=Yo,ee=!1,Ut=()=>a.mode==="title"?Tt.toys:a.toys,Yt=()=>{},en=b=>{let G=(mr.find(Z=>Z.id===b)||mr[0]).c;Rt.colour([1,3,5].map(Z=>parseInt((b==="rainbow"?"#f07db0":G).slice(Z,Z+2),16)))},$e=(b=Au(ke.id))=>{ke.coat.set(b),b===Rc&&(b=Tt.ute),R.set(b),en(b===Rt.coat.id?b==="yellow"?"red":"yellow":b)},Ve=Sp.map((b,G)=>"raceHelmet"+G),Me=b=>{let G=b.c;Yt(),ke.fleece&&(ke.fleece.visible=!1),ke=b,a.car=b.id,a.whole=b.c.cut===void 0,a.reach=[b.front+.6,b.back+.4],a.body=[b.front+(G.walks&&b!==Re?1:G.nose||0),b.back,b.wide||1.25],a.perch=b.perch,Mt.fit(b),ee=b!==we;let Z=b.c,ye=b.dim??Z.dim;C.forEach(ae=>{ae.g.visible=!ee}),Rt.root.visible=b===Re;for(let ae in Ye.made)Ye.made[ae].root.visible=Ye.made[ae]===b;b.shadow&&Ye.dress(b),$e(),tt=b.mate,b.mateIn.add(u),b.driverIn.add(St.root),u.position.set(...tt),St.root.position.set(...b.driver),St.root.scale.setScalar(b.small??Z.small),_t.uniforms.uTint.value.set(...ye?Ze:[1,1,1]),St.open=!ye,St.astride(Z.legs?Z.legs:null),St.look&&Oe()};function Oe(){let{helmets:b}=ke.c,[G,Z]=(b||[]).map(ye=>_.get("carRacerHelmet",Object.fromEntries(Object.entries(ye).map(([ae,pe])=>[ae,vs(pe)]))));m.mine=G||y1(re,Tt.looks[0]),ue.wear(Tt.looks[0]),St.wear(St.look),G&&Ve.forEach((ye,ae)=>{m[ye]=m[ye+"Far"]||=_.get("carRacerHelmet",{helmet1:vs(Sp[ae][0]),helmet2:vs(Sp[ae][1])})}),G&&(ue.setHat(G,"all"),St.setHat(Z,"all")),!a.lost&&(!a.hat||a.hat==="mine"||Ve.includes(a.hat)===!G)&&(a.hat=m.mine?"mine":null),Te=void 0}let U=()=>a.place===3?Mo:dr,a={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Us(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0,slew:0,bang:0,bangWay:1,squeal:0,facing:0,siren:0,sky:null,left:1,alt:0,zoom:1,roll:1};Me(we);let fe=b=>{if(b=b&&!!X,b!==$){$=b;for(let G of dc)m[G]=re.get(G);Oe()}},z=()=>{St.look=Tt.looks[1],Oe(),St.arms.forEach((b,G)=>{let Z=G?1:-1;b.quaternion.setFromUnitVectors(Cr(0,-1,0),Cr(-Z*.06,-.16,-1).normalize())}),$e(),Mt.show(Ut())};z();let Q=(()=>{let b=new Yi(ul.ute*2,ul.ute*2,5,5);b.rotateX(-Di/2);let G=b.attributes.uv;for(let ye=0;ye<G.count;ye++)G.setXY(ye,G.getX(ye)/4,.75+G.getY(ye)/4);let Z=new xt(b,xi(g,.66));return Z.position.y=.055,Z.renderOrder=-3,Z.material.depthTest=!1,Z.frustumCulled=!1,t.add(Z),Z})(),[le,ce,K]=["ride","robot","baby"].map(b=>{let G=hl[b],Z=new Yi(G*2,G*2,5,5),ye=Object.keys(hl).indexOf(b),ae=Z.attributes.uv;Z.rotateX(-Di/2);for(let it=0;it<ae.count;it++)ae.setXY(it,(ye%4+ae.getX(it))/4,(1-co(ye/4)+ae.getY(it))/2);let pe=new xt(Z,xi(p,.66));return pe.position.y=.055,pe.renderOrder=-3,pe.material.depthTest=!1,pe.frustumCulled=!1,pe.visible=!1,t.add(pe),pe}),oe=new xt(Wt(f.woolly),d);oe.visible=!1,oe.t=9,C[0].shell.add(oe),we.fleece=oe;let Ce=new xt(_.get("gift"),d);Ce.visible=!1,w.add(Ce);let Pe=Y2(_,f,R,S,d),N={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};w.add(Pe.root),a.bot=N,Object.defineProperty(a,"tall",{get:()=>ke===Re||N.k>.5});let ge=new xt(_.get("key"),d);ge.position.set(...Wp),ge.scale.setScalar(qp),ge.visible=!1,k.add(ge);let De=new xt(ge.geometry,d);De.visible=!1,De.frustumCulled=!1,t.add(De);let Ue=b=>{if(b!==N.up&&(N.up=b,Pe.root.visible=b,C.forEach(G=>{G.g.visible=!b}),(b?Pe.torso:k).add(u),(b?Pe.torso:C[0].shell).add(St.root),tt=b?Pe.seat:Yo,u.position.set(...tt),St.root.position.set(.44,b?.32:.85,b?-.2:-.5),!b)){Mt.show(Ut());for(let G of Ut())Mt.pop(G)}};Yt=()=>{N.k=N.to=N.dash=N.face=0,N.show=-1,De.visible=!1,Ue(!1)};for(let b of[w])b.traverse(G=>{G.frustumCulled=!1});let Xe=14,Qe=64,ht=56,We=40,qt=56,yt=(b,G,Z)=>{let ye=new xs(b,G,Z);return ye.frustumCulled=!1,ye.instanceMatrix.setUsage(Ma),t.add(ye),ye},at=yt(m.coin,wt({lump:.5,freq:.62,glow:.07,rider:!0}),Qe),Ht=yt(m.coinFar,at.material,Qe),un=yt(Wt(f.coinTiny),at.material,Qe),Dn=wt({lump:.4,freq:.4,round:!0,rider:!0}),xe=["loon","loonFar"].flatMap(b=>[null,[150,104,214],[84,156,226]].map(G=>yt(_.get(b,G?{pink:G}:void 0),Dn,6))),Be=yt(m.puff,wt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),ht),Ee=yt(Wt(f.crumb),wt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12,rider:!0}),We),Ae=(()=>{let G=new Uint8Array(4096);for(let ye=0;ye<1024;ye++){let ae=Dc(ye%32-15.5,co(ye/32)-15.5)/15.5;G[ye*4]=255*Zn(1-ae,0,1)**1.3*1,G[ye*4+3]=255}let Z=new Nr(G,32,32);return Z.magFilter=Z.minFilter=ss,Z.needsUpdate=!0,Z})(),ft=new Yi(1,1);ft.rotateX(-Di/2);let bt=yt(ft,xi(Ae,.7),Qe);bt.position.y=.07,bt.renderOrder=-3,bt.material.depthTest=!1;let Ot=yt(Wt(f.crumb),wt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),qt),qe=[],tn=[],Kt=[],bn=[];for(let b=0;b<qt;b++)bn.push({t:9,life:1});for(let b=0;b<ht;b++)tn.push({t:9,life:1});for(let b=0;b<We;b++)Kt.push({t:9,life:1});a.hat=m.mine?"mine":null;let Et={x:0,y:0,seen:!1},$t={l:0,r:0},zn=()=>a.sky?a.sky.wide:1,vn=(b,G)=>a.sky.high[a.place]+(a.place===3?a.sky.climb*G*Qi((b-245)/95)*(1-Qi((b-890)/90)):0),Nn=b=>a.sky?vn(b.run,b.lane===-1?1:0)+a.sky.k*b.y:b.y,Tn=(b,G)=>a.sky?-Jg(b,G,i.position):Jh(b,G,i.position),Vt=b=>Object.assign(b,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,by:0,gone:!!b.extra}),pn=b=>a.s+b.run-a.run,Pt=b=>(b.lane?Kl(b.run,b.lane):_n(pn(b)))+b.o*zn(),O=b=>!b.lane||!dt.lane||b.lane===dt.lane,se=b=>(b.run-a.run)*a.f,ve=b=>!b.low&&(b.kind==="high"||b.kind==="loon");function Se(){qe.length=0;for(let pe=0;pe<Xe;pe++)qe.push(Vt({extra:!0,i:pe,run:0,o:0,y:1.35}));if(a.mode==="title")return;let b=0,G=tt[1]+3.5,Z=(pe,it,ut,vt)=>qe.push(Vt({i:qe.length,run:pe,o:it,y:ut,kind:vt,lane:b})),ye=(pe,it=pe)=>!!a.sky||!Sn.tight(pe,b)&&!Sn.tight(it,b)&&!Tc(a).some(ut=>pe<ut.at+13&&it>ut.at-13)&&!(a.place===3?yl.filter(ut=>!ut.lane||ut.lane===b):Bp).some(ut=>pe<ut.at+8&&it>ut.at-8),ae=(pe,it)=>Sn.coinAt(pe)||3.4*Xt(it*.95)+.9*Xt(it*2.3);for(let[pe,it,ut]of a.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,si-26]]:[[0,34,si-26]]){b=pe;for(let vt=it,kt=0,Hn=0;vt<ut;kt++){if(!ye(vt)){vt+=3,kt--;continue}if(a.mode!=="collect"){if(ke.bucket&&kt%4===2&&!Sn.busy(vt,b)&&ye(vt,vt+6)){let Ei=.6*ae(vt,kt);[-.15,.15,-.15].forEach((fn,ci)=>Z(vt+ci*2.2,Ei,4.35+fn,"high")),vt+=4.4+15;continue}Z(vt,ae(vt,kt),a.sky?3.2:1.35,"road"),vt+=17;continue}let bi="ccaccl"[Hn%6],An=!Sn.busy(vt,b)&&ye(vt,vt+6);Hn++,bi==="a"&&An?([-.2,.15,-.2].forEach((Ei,fn)=>Z(vt+fn*2.7,.25*(fn-1),G+Ei,"high")),vt+=5.4+14):bi==="l"&&An?(Z(vt,.3*Xt(kt),G+1.15,"loon"),vt+=15):(Z(vt,(kt%2?1:-1)*(3.3+2.9*Zt(Xt(kt*1.7))),(a.sky?3.2:1.9)+1.7*Zt(Xt(kt*2.9+1)),"side"),vt+=13)}}W.on&&Ie(0)}function Ie(b){for(let[G,Z,ye]of a.place===3?[[0,30,200],[-1,262,940],[1,262,940],[0,1036,si-30]]:[[0,30,si-30]])for(let ae=Z,pe=0;ae<ye;ae+=15,pe++){if(ae<b||!a.sky&&(Sn.tight(ae,G)||Sn.coinAt(ae)||Tc(a).some(Hn=>Zt(ae-Hn.at)<13)||(a.place===3?yl.filter(Hn=>!Hn.lane||Hn.lane===G):Bp).some(Hn=>Zt(ae-Hn.at)<10)||Zt(ae-U())<8||a.place===3&&Zt(ae-Pa)<14))continue;let it=pe%2?1:-1,ut=4.5+1.3*Zt(Xt(pe*1.9)),vt=a.sky?3.2:1.15,kt=(Hn,bi,An,Ei)=>qe.push(Vt({i:qe.length,run:Hn,o:bi,y:An,kind:Ei,lane:G,baby:!0,low:Ei==="loon"}));pe%3===1?kt(ae,it*ut,vt+1.85,"loon"):pe%3===2?(kt(ae,it*(ut-.4),vt,"road"),kt(ae+(a.sky?5:2.4),it*ut,vt,"road")):kt(ae,it*ut,vt,"road")}}let At=Ni()<.5?1:-1;function zt(b){let G=a.place===3;if(dt.on=G&&a.mode!=="title",dt.shift=a.run-a.s,pt.uHills.value.set(G?dt.on?2:1:0,dt.shift),!dt.on){dt.m=dt.lane=0;return}let Z=Jn(a.run),ye=dt.m*Z+a.o*zn(),ae=a.mode!=="collect";if(a.run<op-14)dt.lane=0;else if(a.run>=op&&a.run<1020&&(!dt.lane||ae&&a.run<op+10&&ye*dt.lane<-.5)){let it=dt.lane;dt.lane=ae&&Zt(ye)>.6?Math.sign(ye):it||a.plan.lane,it||(At=-dt.lane)}let pe=dt.m+Zn(dt.lane-dt.m,-b/.6,b/.6);a.o-=(pe-dt.m)*Z/zn(),W.o-=(pe-dt.m)*Jn(W.run)/zn(),dt.m=pe}function Dt(b){a.place=b,So(b),M=E[b],a.river=ke.c.river||null,Gu.show(b,!!a.river)&&e.compile(t,i),E.forEach(Z=>{Z.root.visible=Z===M}),A.go(b),pt.uDusk.value.set(...tr[b].dusk||C_),Be.material.uniforms.uTint.value.set(...tr[b].dust);for(let Z of[Q,le,ce,K,bt])Z.material.depthTest=b===3;let G=document.documentElement.classList;E.forEach((Z,ye)=>G.toggle("in"+ye,ye===b))}function Nt(b,G=!1){let{hat:Z,lost:ye}=a,ae=G&&a.place<E.length-1;{let it=Ne(Tt.car);it!==ke&&Me(it)}G&&(Tt.place=ae?a.place+1:0,Tt.found=In(Tt.found,Tt.place),sa()),Dt(Tt.place),a.paused=!1,a.mode=b,a.stage="go",document.body.className=b;let pe=b!=="title";Yt(),a.sky=pe&&ke.c.sky||null,a.alt=0,a.zoom=0,pt.uAloft.value=a.sky?1:0,pt.uBend.value=a.sky?8e-4:lp,pt.uUnder.value=pt.uHigh.value=0,Object.assign(gi,{t:0,k:0,cool:0,auto:0,due:0}),N.wind=1,N.dash=N.quake=N.think=0,a.gift&&(a.gift=null,Ce.visible=!1),on("prize").className="",on("counter").classList.remove("full"),ne(),ae||(a.toys=[...Tt.toys]),Mt.show(Ut()),Object.assign(a,{s:pe?0:20,run:pe?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,slew:0,bang:0,squeal:0,siren:6,brace:!1,chestT:0,target:null,hat:m.mine?"mine":null,lost:!1,view:pe?1:0,speed:pe?2:8,tally:{},plan:{hat:Ni()<.6?0:1,cut:Ni()<.4?0:1,bee:co(Ni()*3),grub:co(Ni()*3),lane:At},fly:null}),ae&&Object.assign(a,{hat:Z,lost:ye}),G&&(Object.assign(a,a.sky?{party:1.6}:{y:10.5,vy:-1,party:1.6}),C1()),dt.m=dt.lane=0,zt(0),a.camYaw=Us(a.s),pe&&a.next?A.force(a.next):A.plan(pe),a.sky&&A.S.mist&&A.force("sun"),A.S.snow&&Be.material.uniforms.uTint.value.set(.86,.9,.98),pe&&(a.next=null,me());for(let it of[tn,Kt,bn])for(let ut of it)ut.t=9;Sn&&Sn.fresh(),mt.price(0),ct.t=-1,ct.long=Gt,pe||(W.player=!1,tm=!1),W.fresh(!!a.river||b==="both"||(pe?tm:st.on),G),Pn(ae?a.count:0,!0),Se(),fa.fresh(),Et.x=0,Et.seen=!1,Et.steer=je!=="pad",nn=null,w.visible=!0,w.scale.setScalar(a.sky?a.sky.k:1)}let ln=(b,G,Z)=>{b.style.transform=`translateY(${(100-96*Ui(1,G/Z)**.9).toFixed(1)}%)`},yn=b=>{Tt.coins=Zn(Tt.coins+b,0,pc),sa(),ln(on("heap2"),Tt.coins,pc)},Pn=(b,G)=>{a.count=b,a.gift&&a.gift.t<1.3&&(b=ff),Pc(on("count"),b),ln(on("heap"),b,ff);let Z=on("counter");Z.classList.remove("bump"),Z.offsetWidth,b&&!G&&Z.classList.add("bump")},mt={pole:b=>ke.tow.getWorldPosition(b),wash(b,G,Z,ye){let{ring:ae}=Gu;if(ae){if(!(ye>.03)){ae.visible=!1,ae.forget();return}ae.visible=!0,ae.position.set(b,Fi-.02,G),ae.scale.y=ye*(1+.1*Xt(a.time*8)),ae.lay(b,a.run-a.s-G,Z,.8+.2*ye,.4+.6*ye)}},under(b,G){let Z=a.s+b-a.run;return a.river?Gu.floor(G-_n(a.s+si-a.run),b-si):M.under.at(Z,G-_n(Z))},travel(){he(()=>Nt(a.mode,!0),!0)},mateHead(b,G){He.updateWorldMatrix(!0,!1),b.set(0,G?0:.3,0).applyMatrix4(He.matrixWorld)},leap(b){ct.t=0,ct.got=!0,ct.kind=0,ct.long=Zn(b+Gt/2,Gt,1.9),vc(),mt.count("jump")},hang(b){ct.t>=0&&(ct.long=In(ct.long,ct.t+b+Gt/2))},bump(){a.bump=14,a.speed=0,a.vy=3.4,a.y=In(a.y,.01),a.nose=.1,a.shock=.9,Os()},slow(b,G){a.slowV=b,a.slowT=G},shove(b,G){a.o+=b,a.vo=Zn(a.vo+G,-11,11)},knock(b,G){let Z=In(0,Sn.edge(Math.sign(b))-Zt(a.o)*(a.o*b>0?1:-1));a.vo=Zn(b,-Z*3,Z*3),a.speed*=G},spinOut(b){a.bang=1.25,a.bangWay=b,a.shock=.9,mt.slow(In(6.5,a.speed*.75),.4)},hop(b){a.vy=b,a.y=In(a.y,.01)},party(b){a.party=b},count(b){a.tally[b]=(a.tally[b]||0)+1},stock:()=>ke.c.helmets?Ve:dc,price(b){on("price").style.display=b?"":"none",Pc(on("cost"),b)},spill(){let b=Ui(5,a.count);if(!b){oa();return}let G=0;mt.mateHead(Uo);for(let Z of _e(b))Object.assign(Vt(Z),{gone:!1,run:a.run+14+G*5,o:Zn(a.o*.5+(G%2?1:-1)*(.6+Ni()*2.4),-4,4),y:1.35,drop:0,wait:G*.05,from:Uo.clone()}),G++;Pn(a.count-G),yn(-G),oa(),S1(G)},pay(b,G){let Z=0;mt.mateHead(Uo);for(let ye of _e(b))Object.assign(Vt(ye),{gone:!1,pay:0,wait:Z*.11,from:Uo.clone(),to:G.clone()}),Z++;Pn(In(0,a.count-b)),yn(-b)},treat(b,G,Z=0){let ye=0;for(let ae of _e(G))Object.assign(Vt(ae),{by:Z,gone:!1,run:a.run,fly:0,dur:.45+ye*.16,from:Cr(b.x+(ye-(G-1)/2)*(Z?.8:.5),b.y+.3*(ye%2),b.z)}),Z&&W.bite(ae,ae.from,a.sky?.5:.6,rm.set(0,-a.camYaw,0)),ye++},puffs(b,G){if(a.river){mt.drops(Uo.set(b.x,Fi+.12,b.z),G+2,2.6);return}for(let Z of tn){if(!G)break;if(Z.t<Z.life)continue;G--;let ye=Ni()*6.283;Object.assign(Z,{t:0,life:.7+Ni()*.4,x:b.x+ps(ye)*.4,y:.25,z:b.z+Xt(ye)*.4,vx:ps(ye)*3,vy:.8+Ni(),vz:Xt(ye)*3,size:.45+Ni()*.4,r:Ni()*6})}},drops(b,G,Z,ye){for(let ae of bn){if(!G)break;if(ae.t<ae.life)continue;G--;let pe=Ni()*6.283,it=.4+Ni()*.6;Object.assign(ae,{t:0,life:ye?.45:.8,x:b.x,y:b.y,z:b.z,vx:ps(pe)*Z*it,vz:Xt(pe)*Z*it,vy:(ye?1.6:3)+Ni()*Z,size:(ye?.1:.16)+Ni()*.14})}},wool(b){oe.t=b?0:9,ke.fleece&&(ke.fleece.visible=b)},woolly:()=>!!ke.fleece&&ke.fleece.visible,sky:()=>A.S,mills:b=>{M.windy&&M.windy(b)},reveal(){return N.show=0,Tt.robot||(Tt.robot=1,sa()),ee?4.4:q_},fold(){N.show=-1,N.face=0,Ju=0,a.party=0,De.visible=!1,N.up&&Gf(.45)},five(b){N.five=b,N.fiveT=1.1,Mf()},burst:(...b)=>ze(...b),hand:b=>b.copy(Ja),ended(){let b=on("won");b.innerHTML="",a.toys.forEach(G=>{let Z=Hr.findIndex(ae=>ae.id===G),ye=document.createElement("i");ye.style.backgroundPosition=`${Z%7*100/6}% ${co(Z/7)*100}%`,b.appendChild(ye)}),on("end").classList.toggle("loot",a.toys.length>0)}},Bn=.5,W=x_(_,{G:a,ute:w,scene:t,shade:K,camera:i,coins:qe,coinX:Pt,coinS:pn,ours:O,ahead:se,roadX:_n,roadSlope:Us,gap:Jn,fork:dt,act:mt,sound:Ba,level:()=>Sn,rivers:Tc,FOLLOW:Bn,END:si});W.light(Yn);let _e=b=>{let G=qe.filter(Z=>Z.extra&&Z.fly<0&&Z.pay<0&&Z.drop>=1);return[...G.filter(Z=>Z.gone),...G.filter(Z=>!Z.gone&&se(Z)<-14)].slice(0,b)};function Le(b,G,Z=0){if(b.gone||b.fly>=0||b.drop<1)return;let ye=pn(b),ae=Nn(b);if(ve(b)&&mt.count("high"),b.kind==="loon"){b.gone=!0,Ln.set(Pt(b),ae,-ye),ze(Ln,16,5,Z?W.out:null),Pu(),mt.treat(Ln.setY(ae-(Z?.4:1.2)*(a.sky?2.3:1)),2,Z),mt.count("pop"),Z&&(W.happy=.8);return}if(b.fly=0,b.dur=Z?.24:0,b.from=Cr(Pt(b),ae,-ye),b.by=Z,Z){mt.count("baby");return}a.grab=.45,a.target=b,G||Oa()}function et(){let b=Hr.map(pe=>pe.id),G=b.filter(pe=>!a.toys.includes(pe)),Z=G.filter(pe=>!Tt.won.includes(pe)),ye=Z.length&&Ni()<.6?Z:G.length?G:b,ae=ye[co(Ni()*ye.length)];Tt.won.includes(ae)||Tt.won.push(ae),a.toys.includes(ae)||a.toys.push(ae),a.gift={id:ae,t:0},Pn(In(0,a.count-ff),!0),sa(),A1(),on("counter").classList.add("full")}function Fe(b,G){let Z=a.gift;if(!Z)return;let ye=Z.t;Z.t+=b;let ae=Z.t,pe=tt[1]+2.65,it=ut=>ye<ut&&ae>=ut;if(it(1.3)&&(on("counter").classList.remove("full"),Pn(a.count,!0),mt.party(3.2)),Ce.visible=ae>1&&ae<2.5,Ce.visible){let ut=Ui(1,(ae-1)/.45),vt=In(0,ae-1.45),kt=.22*Nc(-vt*6)*ps(vt*24)*(ae>1.45?1:0),Hn=ae>2.25?1+(ae-2.25)*1.6:1;Ce.position.set(0,Gn(pe+7,pe,ut*ut),a.sky?tt[2]:.6),Ce.scale.set(Hn*(1+kt*.6),Hn*(1-kt),Hn*(1+kt*.6)),Ce.rotation.set(0,.5,ae>1.6?.13*Xt((ae-1.6)*34)*Ui(1,(ae-1.6)*2):0)}if(it(1.45)&&Ps(),it(2.5)){Ce.getWorldPosition(Uo),mt.burst(Uo.clone(),40,8),bf(),ra(),Mt.show(Ut()),Mt.pop(Z.id);let ut=Hr.findIndex(vt=>vt.id===Z.id);on("prize").firstElementChild.style.backgroundPosition=`${ut%7*100/6}% ${co(ut/7)*100}%`,on("prize").className="on"}it(2.7)&&(Os(),Z.id==="rockets"&&(gi.due=9)),ae>5.4&&(on("prize").className="",a.gift=null)}function lt(b,G){Pn(a.count+1),yn(1),Ru(a.count-1),b.gone=!0;let Z=b.by?W.out:null;ze(G,7,3,Z),a.count>=ff&&!a.gift?et():a.count%10===0&&(a.party=2.2,ra(),ze(G,26,6,Z))}function ze(b,G,Z,ye){let ae=a.sky?2.4:1;Z*=ae;for(let pe of Kt){if(!G)break;if(pe.t<pe.life)continue;G--;let it=Ni()*6.283,ut=Ni();if(pe.t=0,pe.life=.6+Ni()*.5,pe.x=b.x,pe.y=b.y,pe.z=b.z,pe.vx=ps(it)*Z*ut,pe.vz=Xt(it)*Z*ut,ye){let vt=pe.vx*ye.x+pe.vz*ye.z;vt<.5&&(pe.vx+=ye.x*(.5-2*vt),pe.vz+=ye.z*(.5-2*vt))}pe.vz-=a.speed*a.f*(ye?1:.8),pe.vy=2*ae+Ni()*Z,pe.size=(.12+Ni()*.14)*(ye?.7:1)*ae}}let an=()=>{let b=null,G=1,Z=Cr(),ye=i.aspect;for(let ae of qe){if(ae.gone||ae.fly>=0||ae.drop<1||!O(ae))continue;let pe=se(ae),it=pn(ae),ut=Pt(ae);if(pe>(a.sky?125:A.S.mist?40:62)||pe<(a.sky?4:-9)||(Z.set(ut,Nn(ae)+Tn(ut,-it),-it).project(i),Z.z>1||Zt(Z.x)>1.1))continue;let vt=Dc(i.position.x-ut,i.position.z+it),kt=.6*(a.sky?2.3:1)/(vt*.4245),Hn=Dc((Z.x-Et.x)*ye,Z.y-Et.y)/In(.17,kt*1.7);Hn<G&&(G=Hn,b=ae)}return b},nn=null,je="remote",sn={t:0,sum:0},nt=(b,G)=>{if(im())return;let Z=b.clientX/innerWidth*2-1,ye=1-b.clientY/innerHeight*2;if(G!==!0&&st.on&&Et.steer===!1&&(a.mode==="drive"||a.mode==="both")&&!Ci.S.on){let ae=performance.now(),pe=Math.hypot(Z-Et.x,ye-Et.y);if(ae-sn.t>500?sn.sum=0:sn.sum+=pe,sn.t=ae,Et.x=Z,Et.y=ye,xn()||a.stage!=="go"){je="remote",Et.seen=!0;return}if(sn.sum<1.8||st.t-st.drove<2.5)return}je="remote",Et.x=Z,Et.y=ye,Et.seen=Et.steer=!0,$t.l=$t.r=0},rn=window.PointerEvent?"pointer":"mouse";addEventListener(rn+"move",nt,{passive:!0}),addEventListener(rn+"down",b=>{nt(b,!0),oo(),!(Ci.S.on||a.paused||im())&&(b.target.closest&&b.target.closest("button")||Sn.press(!0)||wn("pointer"))});let ct={t:-1,kind:3,land:9,got:!1},Gt=.9,mn=1.55;function wn(b){if(!(a.mode==="title"||a.stage!=="go"||a.paused||Ci.S.on||a.tapBy!==b&&a.time-a.tapped<.3)){if(a.tapped=a.time,a.tapBy=b,Tt.robot&&!ee&&(a.mode!=="collect"||b==="driver")){if(My()||b==="driver")return}else if((a.mode!=="collect"||b==="driver")&&($u(),a.fun>0||(a.fun=1.6,a.roll=Zt(a.vo)>.6?Math.sign(a.vo):-a.roll,Op(ke.c.voice)?a.siren=a.siren>0?0:12:Fp(ke.c.voice)),b==="driver"))return;if((a.mode==="both"||a.river)&&!W.player&&W.press++,Sn.feed(Ja)){a.grab=.35,a.target=null;return}if(b==="pointer"&&a.mode==="collect"){let G=an();if(G&&!ve(G)){Le(G);return}}ct.t<0&&!(a.sky&&a.mode!=="collect")&&(ct.t=0,ct.got=!1,ct.long=Gt,ct.kind=(ct.kind+1)%4,vc(),mt.count("jump"))}}let ri=()=>a.sky?2.4:1.5,pi=()=>si-(a.sky?175:58),Ri=()=>qe.some(b=>!b.gone&&O(b)&&b.fly<0&&se(b)<-5&&se(b)>-170),is=()=>a.mode!=="title"&&a.stage==="go"&&!a.paused&&!(a.turn>0)&&a.y<.2&&a.run<pi()&&!Sn.cutting&&!Sn.tied&&(a.f<0||a.run>14),Bs=()=>{a.turn>0||(a.asked=1.6,ms())},ms=()=>{if(is()){let b=a.f>0;a.asked=0,Hs(),a.roam=b&&!Ri()?7:0}};function Hs(){is()&&(a.turn=ri(),a.from0=a.spin,a.swing=a.o*a.f>0?1:-1,Et.steer=!1,Et.x=0,a.river?Sl():P1(),mt.count("turn"))}on("bot").onclick=()=>{wn("driver"),on("bot").blur()},on("turn").onclick=()=>{Bs(),on("turn").blur()};let j="",me=()=>{on("about").textContent=a.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",wind:"windy",snow:"snow"}[a.next]}`:j};on("corner").onclick=()=>{if(a.mode!=="title"||Ge)return;let b=[null,"fog","rain","storm",...a.place===3?["wind","snow"]:[]];a.next=b[(b.indexOf(a.next||null)+1)%b.length],oo(),ao(),me()};let ne=()=>{let b=a.mode!=="title"&&st.on;on("tip").className=b?"on":"",a.tip=b?8:0},Ge=!1,he=(b,G)=>{Ge||(Ge=!0,G||(oo(),ao(),b!=="title"&&gt()),on("wipe").className="on",setTimeout(()=>{typeof b=="function"?b():Nt(b),setTimeout(()=>{on("wipe").className="",Ge=!1},90)},230))},gt=()=>{try{if(!document.fullscreenElement){let b=document.documentElement.requestFullscreen();b&&b.catch(()=>{})}}catch{}};on("drive").onclick=()=>he("drive"),on("collect").onclick=()=>he("collect"),on("both").onclick=()=>he("both"),on("build").onclick=on("me").onclick=()=>he(()=>Ci.open(a.mode==="drive"?1:0)),on("home").onclick=()=>he("title"),on("again").onclick=()=>{Sn.choosing?he(a.mode):Sn.poke()},on("next").onclick=()=>{if(!Sn.choosing||Ge){Sn.poke();return}ao(),Sn.dive(),on("next").blur()},E.forEach((b,G)=>{on("to"+G).onclick=()=>{G===a.place?(oo(),Os(),a.party=1.2):he(()=>{Tt.place=G,Tt.found=In(Tt.found,G),sa(),Nt("title")})}}),on("pads").onclick=()=>{oo(),ao(),setTimeout(()=>{location.href=`pads.html?v=${41}`},150)};let ot={on:!1},be=b=>`${b%7*100/6}% ${co(b/7)*100/3}%, center`,Ct=ia.map((b,G)=>{let Z=document.createElement("button"),ye=document.createElement("i");return Z.className="tile",Z.setAttribute("aria-label",b.name),ye.style.backgroundPosition=be(G),Z.appendChild(ye),Z.onclick=()=>ni(b.id,Z),on("garage").insertBefore(Z,on("shut")),Z}),Jt=()=>{Ct.forEach((b,G)=>b.classList.toggle("on",ia[G].id===Tt.car)),mi(on("cars").lastElementChild,Tt.car)},hn=v_(e),Wn=new Map,Un=(b,G,Z)=>{let ye=b.coat.id,ae=[u,St.root,Ce,oe,b.fleece,Pe.root,...Object.values(Mt.all).map(it=>it.seat)].filter(Boolean);if(b.move)b.move(.5,1,{speed:0,steer:0,lean:0,up:0,look:null,dive:0,fun:0});else if(b===Re)for(let it=0;it<60;it++)Rt.step(.05,1,{speed:0,steer:0,up:0,look:null});let pe=hn({things:b===we?C.map(it=>it.g):b===Re?[Rt.root]:[b.root],hide:ae,list:G,turn:Z,set:it=>b.coat.set(it)});return b.coat.set(ye),pe};function mi(b,G=Tt.car,Z=Au(G)){let ye=In(0,ia.findIndex(ut=>ut.id===G)),ae=G+Z,pe=ut=>{let vt=b.firstChild;vt||(vt=document.createElement("canvas"),[vt.width,vt.height]=[ut.width,ut.height],b.appendChild(vt));let kt=vt.getContext("2d");kt.clearRect(0,0,ut.width,ut.height),kt.drawImage(ut,0,0),b.classList.add("snapped")};if(b.style.backgroundPosition=be(ye),b.dataset.of=ae,b.classList.remove("snapped"),Z===Rc||G==="ute"&&Z==="teal")return;let it=Ne(G);if(Wn.has(ae))return pe(Wn.get(ae));it.id===G&&Un(it,[Z],-.86).then(([ut])=>{Wn.set(ae,ut),b.dataset.of===ae&&pe(ut)},()=>{})}let kn=b=>{ot.on=b,document.body.classList.toggle("garage",b),document.activeElement&&document.activeElement.blur(),b&&(_i(),Jt(),ot.all||(ot.all=ia.reduce((G,Z)=>G.then(()=>rt(Z.id)).catch(()=>{}),Promise.resolve())))};async function ni(b,G){if(!(Ge||ot.wait)){ot.wait=!0,oo(),ao(),Fp(vl(b).voice),G.classList.remove("picked"),G.offsetWidth,G.classList.add("picked"),Ct.forEach(Z=>Z.classList.toggle("on",Z===G));try{await Promise.all([rt(b),new Promise(Z=>{setTimeout(Z,750)})]),Tt.car=b,sa(),he(()=>{kn(!1),Nt("title"),ot.fresh=!0,Ci.open(2)},!0)}catch{Ps(),Jt()}ot.wait=!1}}on("cars").onclick=()=>{oo(),G1(),he(()=>kn(!0),!0)},on("shut").onclick=()=>he(()=>kn(!1)),Jt();let ei={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},xn=()=>Ci.S.on||a.paused||a.mode==="title"||a.stage==="end",_i=()=>{Up(null,0),xf(0),Ep(!1,0),Cu(0),Iu(0),Lu(0)},ji=b=>{b===!!a.paused||b&&(Ge||Ci.S.on||a.mode==="title"||a.stage==="end")||(a.paused=b,document.body.classList.toggle("paused",b),b?(_i(),$t.l=$t.r=0):(Et.seen=!1,Et.steer=je!=="pad",document.activeElement&&document.activeElement.blur()),ao())};on("onward").onclick=()=>ji(!1),on("home3").onclick=()=>he("title"),on("halt").onclick=()=>ji(!0),on("me3").onclick=on("me").onclick,addEventListener("keydown",b=>{if(im()){b.preventDefault();return}let G=ei[b.key];if(b.key==="Enter"&&!xn()&&!(document.activeElement&&document.activeElement.closest("button"))&&!b.repeat){b.preventDefault(),Sn.press(!1)||wn("key");return}if(G){if(G[1]>0&&!xn()&&!b.repeat&&!(st.on&&Zt(st.y)>.3)&&Bs(),b.preventDefault(),xn()){je="pad",b.repeat||Ms(...G);return}!G[0]||st.on&&performance.now()-st.at<1500||($t.t=performance.now(),G[0]<0?$t.l=1:$t.r=1,b.repeat||Sn.pick(G[0]))}});function Ms(b,G){let Z=document.activeElement,ye=[...document.querySelectorAll("button")].filter(kt=>kt.offsetWidth&&getComputedStyle(kt).visibility!=="hidden"),ae=kt=>{let Hn=kt.getBoundingClientRect();return[Hn.left+Hn.width/2,Hn.top+Hn.height/2]};if(!ye.includes(Z)){(ot.on?Ct.find(Hn=>Hn.classList.contains("on")):Ci.S.on?on("shelf").querySelector(".on")||on("shelf").firstChild:a.paused?on("onward"):a.stage==="end"?on("next"):b>0?on("collect"):on("drive")).focus({focusVisible:!0});return}let[pe,it]=ae(Z),ut=null,vt=1e9;for(let kt of ye){if(kt===Z)continue;let[Hn,bi]=ae(kt),An=(Hn-pe)*b+(bi-it)*G,Ei=Zt((Hn-pe)*G)+Zt((bi-it)*b);if(An<8||Ei>An*2.2)continue;let fn=An*(Ei<(b?Z.offsetHeight:Z.offsetWidth)*.4?.4:1)+Ei*1.8;fn<vt&&(vt=fn,ut=kt)}ut&&(ut.focus({focusVisible:!0}),Oa())}let st={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,lead:null,gone:0,t:0,last:0,kid:0,used:-99,hold:0,told:!1,boss:null,lost:0,drove:-99,two:!1,at:-1e9,pull:0},Do=()=>{let b=document.activeElement&&document.activeElement.closest("button");return b&&b.offsetWidth&&getComputedStyle(b).visibility!=="hidden"?b:null},No=!1,ko=()=>{let b=je==="pad"&&xn();if(b!==No&&(No=b,document.documentElement.classList.toggle("steer",b)),b&&!Ge&&!Do()){let G=ot.on?Ct.find(Z=>Z.classList.contains("on")):Ci.S.on?on("shelf").querySelector(".on")||on("shelf").firstChild:a.paused?on("onward"):a.stage==="end"?on("next"):on("drive");G&&G.focus({focusVisible:!0})}},Xr=new Map,$a=(b,G)=>G==null?void 0:b.find(Z=>Z.i===G);function P_(b,G){let Z=b.n.mid||(b.n.mid={v:[0,0],at:[0,0],t:[0,0]});["x","y"].forEach((ye,ae)=>{let pe=b[ye];Zt(pe)>.3||Zt(pe-Z.at[ae])>.03?(Z.at[ae]=pe,Z.t[ae]=0):(Z.t[ae]+=G)>1.6&&(Z.v[ae]+=(Z.at[ae]-Z.v[ae])*Ss(3,G));let it=Z.v[ae];Zt(pe)<1&&(b[ye]=Zn((pe-it)/(1-it*Math.sign(pe-it)),-1,1))})}function L_(b,G){let Z=st.t;for(let pe of Xr.keys())$a(b,pe)||Xr.delete(pe);let ye=(pe,it)=>{let ut=Xr.get(it.i);ut.ghost=!0,ut.was=it.i===st.lead?"lead":it.i===W.pad?"pal":"",ut.was==="lead"?(st.lead=pe.i,st.used=Z,W.pad===pe.i&&(W.pad=null)):ut.was&&(W.pad=pe.i),st.lost++};for(let pe of b){let it=0;for(let vt of pe.q.axes)it=it*1.37+vt;for(let vt of pe.q.buttons)it=it*1.37+vt.value+(vt.pressed?1:0);let ut=Xr.get(pe.i);ut||Xr.set(pe.i,ut={born:Z,at:Z,sum:it,ghost:!1,was:"",push:pe.push}),pe.n=ut,pe.held=pe.push||pe.back||Zt(pe.x)>.5||Zt(pe.y)>.5,pe.fresh=pe.push&&!ut.push,ut.push=pe.push,it!==ut.sum&&(ut.sum=it,ut.at=Z,ut.ghost&&pe.held&&(ut.ghost=!1,ut.was==="lead"?(W.pad===null&&(W.pad=st.lead),st.lead=pe.i):ut.was==="pal"&&(W.pad=pe.i)))}let ae=b.filter(pe=>!pe.n.ghost);W.pad===null||$a(ae,W.pad)?st.kid=Z:Z-st.kid>10&&(W.pad=null),G&&!$a(ae,st.lead)&&!$a(ae,W.pad)&&st.lead!==null&&st.gone>1&&(st.lead=W.pad=null,W.player=!1);for(let pe of ae){if(!pe.held||pe.n.ghost)continue;for(let kt of ae)kt!==pe&&!kt.n.ghost&&kt.held&&kt.n.at<pe.n.born&&ye(pe,kt);if(!G||st.lead===null||pe.i===st.lead||pe.i===W.pad)continue;let it=$a(ae,st.lead),ut=$a(ae,W.pad),vt=kt=>kt&&!kt.n.ghost&&kt.n.at<pe.n.born&&kt.n.at>pe.n.born-25;it?W.pad!==null&&!ut?W.pad=pe.i:(vt(it)||vt(ut))&&(Z-pe.n.born<1.2?pe.n.soon=!0:ye(pe,vt(it)?it:ut)):(W.pad!==null||!pe.n.born)&&(st.lead=pe.i,st.used=Z)}for(let pe of ae)pe.n.soon&&(Z-pe.n.born>1.2||pe.i===st.lead||pe.i===W.pad)&&(pe.n.soon=!1);return ae.filter(pe=>!pe.n.ghost)}function qu(b){if(st.t+=b,ko(),(st.wait-=b)>0)return;let G=[],Z=a.mode!=="title"&&!Ci.S.on,ye=st.t-st.last;st.last=st.t;let ae=0,pe=0,it=!1,ut=!1;try{for(let fn of navigator.getGamepads?navigator.getGamepads():[])if(fn&&fn.connected&&fn.axes.length>1&&fn.buttons.length){let ci=Ii=>!!(fn.buttons[Ii]&&fn.buttons[Ii].pressed),Ws=(ci(15)?1:0)-(ci(14)?1:0)||fn.axes[0],ho=(ci(13)?1:0)-(ci(12)?1:0)||fn.axes[1];G.push({q:fn,i:fn.index,x:Ws,y:ho,push:ci(0)||ci(1)||ci(2)||ci(3),back:ci(8)||ci(9)||ci(16)||ci(17)||ci(4)&&ci(5),menu:ci(8)||ci(9)||ci(16)||ci(17)})}G=L_(G,Z);for(let fn of G)P_(fn,ye)}catch{G=[]}!!G.length!==st.on&&(st.on=!!G.length,document.documentElement.classList.toggle("pad",st.on),ne(),a.mode==="title"&&W.fresh(st.on)),G.length>1!==st.two&&(st.two=G.length>1,document.documentElement.classList.toggle("duo",st.two)),st.lead!==null&&!$a(G,st.lead)?(a.paused||(st.gone+=ye),st.gone>1&&Z&&!st.told&&st.t-st.used<25&&(ji(!0),a.paused&&(st.told=!0,st.lost++,je="pad")),st.gone>15&&(st.lead=W.pad=null,W.player=!1)):(st.gone=0,st.told=!1);for(let fn of G){let ci=fn.push||Zt(fn.x)>.5||Zt(fn.y)>.5;ci&&(st.at=performance.now()),(Z?st.lead===null&&(xn()?fn.push:ci)&&fn.i!==W.pad:fn.fresh)&&(st.lead=fn.i),ci&&fn.i===st.lead&&(st.used=st.t)}xn()||(st.boss=null);let vt=null,kt=$a(G,st.lead);for(let fn of G){if(Z&&st.lead!==null&&fn.i!==st.lead&&!(xn()&&(!kt||fn.i===st.boss))){if(fn.n.soon){ut=ut||fn.menu;continue}(!vt||fn.i===W.pad)&&(vt=fn);continue}Zt(fn.x)>Zt(ae)&&(ae=fn.x),Zt(fn.y)>Zt(pe)&&(pe=fn.y),it=it||fn.push,ut=ut||fn.back}st.rx=st.ry=0;for(let fn of G)if(fn!==vt&&fn.q.mapping==="standard"){let[,,ci=0,Ws=0]=fn.q.axes;Zt(ci)>Zt(st.rx)&&(st.rx=ci),Zt(Ws)>Zt(st.ry)&&(st.ry=Ws)}if(vt&&vt.menu&&!xn()?(st.hold+=ye)>.8&&(ji(!0),a.paused&&(st.boss=vt.i,st.back=ut=!0,je="pad")):st.hold=0,D_(vt),!G.length){st.wait=.5,st.x=st.y=0;return}st.y=pe;let Hn=je==="pad";(it||ut||Zt(ae)>.5||Zt(pe)>.5)&&(je="pad"),st.x=Zt(ae)<.18?0:(ae-.18*Math.sign(ae))/.82,st.x&&(st.drove=st.t);let bi=Zt(pe)>Zt(ae)&&Zt(pe)>.6?Math.sign(pe):0,An=bi?0:ae>.6?1:ae<-.6?-1:0,Ei=(An||bi)&&(An!==st.side||bi!==st.tilt);if(Ei?st.again=.45:(An||bi)&&xn()&&(st.again-=b)<=0&&(st.again=.17,Ei=!0),Ei&&(xn()?Hn&&Do()&&Ms(An,bi):An&&a.stage!=="go"&&Sn.pick(An)),st.side=An,st.tilt=bi,pe>.5&&pe>Zt(ae)*.85&&!xn()){let fn=st.pull;st.pull+=b,fn<.13&&st.pull>=.13&&Bs()}else pe<.35&&(st.pull=0);if(it&&!st.down)if(oo(),xn()){let fn=Do();fn&&No&&fn.click()}else Sn.press(!1)||wn("pad");st.down=it,ut&&!st.back&&(ot.on?on("shut").click():Ci.S.on?on("done").click():a.stage==="end"?he("title"):ji(!a.paused)),st.back=ut,ko()}let py=5,my=4,tm=!1,nm=0;function D_(b){if(!b){W.x=W.y=0,W.wing=W.spring=!1,nm=0;return}let[G,Z]=[0,1].map(it=>{let ut=it?b.y:b.x,vt=b.q.axes[it+2]||0,kt=Zt(vt)>Zt(ut)?vt:ut;return Zt(kt)<.18?0:Zn(kt*1.15,-1,1)}),ye=0,ae=0;if(b.q.buttons.forEach((it,ut)=>{ut>11&&ut<16||it&&(it.pressed||it.value>.4)&&(ye|=1<<ut,!(nm&1<<ut)&&(ut!==py&&ut!==my||W.h<.05&&!W.hops||W.swim>.5)&&(ae=1))}),nm=ye,a.paused||Ge){W.x=W.y=0,W.wing=W.spring=!1;return}if(W.wing=!!(ye&1<<py),W.spring=!!(ye&1<<my),W.x=G,W.y=Z,!ae&&!W.wing&&!W.spring&&Zt(G)<.5&&Zt(Z)<.5)return;oo(),W.pad=b.i;let pe=W.on;!pe&&a.stage!=="go"||(W.player=!0,pe?W.press=Ui(2,W.press+ae):(tm=!0,Ie(a.run+45),W.join()))}let im=()=>st.two&&a.mode!=="title"&&!Ci.S.on&&performance.now()-st.at<1500;on("swap").onclick=()=>{let b=[...navigator.getGamepads()].filter(Z=>Z&&Z.connected&&Z.index!==st.lead&&!(Xr.get(Z.index)||{}).ghost),G=b.find(Z=>Z.index===W.pad)||b[0];G&&(W.pad=st.lead,st.lead=G.index,W.on&&(W.player=!0)),ji(!1)},addEventListener("keyup",b=>{b.key==="ArrowLeft"&&($t.l=0),b.key==="ArrowRight"&&($t.r=0)}),addEventListener("contextmenu",b=>b.preventDefault());let Hf=[720,810,900,990,1080],N_=[24,25,30,48,50,60,72,75,90,100,120,144,165],gy=+new URLSearchParams(location.search).get("q")||0,Vf=!1,fa={size:Hf.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],away:0,rest(){this.n=this.t0=this.work=0,this.gaps.length=0,this.skip=2},fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,kc())},to(b){this.size=b,this.slow=this.sum=this.good=0,this.skip=1,kc()},tick(b,G=0){if(!this.t0){this.t0=this.last=b;return}if(b-this.last>400){!document.hidden&&a.mode!=="title"&&a.run>2&&this.away++,this.rest(),this.t0=this.last=b;return}this.gaps.push(b-this.last),this.last=b,this.work+=G,this.n++;let Z=b-this.t0;if(Z<1e3)return;yy(),this.fps=this.n*1e3/Z;let ye=this.work/this.n,ae=this.gaps.sort((ut,vt)=>ut-vt),pe=1e3/ae[co(ae.length*.25)],it=N_.find(ut=>Zt(ut-pe)<ut*.03);this.hz=it||Math.round(pe),this.n=0,this.t0=b,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!gy&&!Vf&&this.judge(this.fps)),on("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${n.height}p \xB7 screen ${this.hz} \xB7 work ${ye.toFixed(1)} \xB7 v${41}${this.sound?` \xB7 sound restarted ${this.sound}`:""}${st.lost?` \xB7 controller lost ${st.lost}`:""}${this.away?` \xB7 interrupted ${this.away}`:""}`},judge(b){this.hold--;let G=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let Z=this.trial;if(Z.sum+=b,++Z.n<2)return;this.trial=null,Z.sum/2>Z.before+2.5?(this.need=Ui(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=Ui(600,this.wait*4),this.to(Z.from))}else b<G*.9?(this.good=0,this.sum+=b,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(In(0,this.size-(this.size===Hf.length-1?2:1))))):(this.slow=this.sum=0,b>G*.95&&++this.good>=this.need&&this.size<Hf.length-1&&this.to(this.size+1))}};function kc(){let b=innerWidth/innerHeight,G=Math.round(innerHeight*(devicePixelRatio||1)),Z=gy||Ui(Vf?1440:Hf[fa.size],G);e.setSize(Math.round(Z*b),Z,!1),i.aspect=b,i.fov=b<1.4?62:46,i.updateProjectionMatrix()}addEventListener("resize",kc),kc();let uo=null;function yy(){let b=a.mode!=="title"&&!document.hidden;try{b&&!uo&&navigator.wakeLock?(uo="asked",navigator.wakeLock.request("screen").then(G=>{uo=G,G.addEventListener("release",()=>{uo=null}),a.mode==="title"&&G.release()},()=>{uo="no"})):!b&&uo&&uo.release&&uo.release()}catch{uo="no"}}document.addEventListener("visibilitychange",()=>{b1(document.hidden),document.hidden?(fa.away++,uo==="no"&&(uo=null)):yy(),fa.rest()});let Ci=S_({kit:_,near:{get:(b,G,Z)=>(X||_).get(b,G,Z)},blob:Ae,ute:w,toys:Mt,worn:Ut,recolour:$e,portrait:mi,ride:()=>ke,photos:b=>Un(ke,b),onCoins:()=>yn(0),shadow:()=>{let b=Object.keys(hl).indexOf("ride");return ke===we?{map:g,half:ul.ute,cell:[0,1,.25,-.25]}:ke===Re?{map:p,half:hl.ride,cell:[b%4/4,1-co(b/4)/2,.25,-.5]}:{map:ke.shadow,half:ke.c.shade,cell:[0,0,1,1]}},pose:(b,G,Z)=>{let ye={speed:0,steer:0,lean:0,up:0,brace:!1,shock:!1,party:Z,look:null,dive:0,low:!1,fun:0};if(ke!==we){if(ke===Re){Rt.root.rotation.z=Rt.root.position.y=0,Rt.step(b,G,ye);return}ke.root.rotation.z=0;for(let ae of ke.halves)ae.shell.rotation.set(0,0,0),ae.shell.position.y=(ke.c.float||0)*(1+.35*Xt(G*2.3));ke.move(b,G,ye)}},onDone:()=>he(()=>{let b=Ci.S.hatWas,G=Tt.looks[0];Ci.close(),Vf=!1,Ir&&(Ir.dispose(),Ir=null),fa.fresh(),kc(),z();let Z=G.hat+G.dye;((a.mode==="title"||!a.lost)&&(a.hat==="mine"||!a.hat)||Z!==b)&&(a.hat=m.mine?"mine":null,a.lost=!1,Sn.skipShop()),Pn(a.count,!0),ke!==Ne(Tt.car)&&Me(Ne(Tt.car)),a.paused&&(Oc(1e-4),_i()),Et.seen=!1,$t.l=$t.r=0,cm=performance.now(),Jt(),ot.fresh&&(ot.fresh=!1,a.party=1.6,a.fun=1.6)})}),Ir=null,sm=new xt(new Yi(2,2),new fs({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));sm.frustumCulled=!1,Ci.paint=()=>{let b=n.width,G=n.height;Ir?(Ir.width!==b||Ir.height!==G)&&Ir.setSize(b,G):(Ir=new qs(b,G,{samples:4,minFilter:Oi,magFilter:Oi}),e.properties.get(Ir).__useRenderToTexture=!1),e.setRenderTarget(Ir),e.render(Ci.scene,Ci.camera),e.setRenderTarget(null),sm.material.uniforms.map.value=Ir.texture,e.render(sm,Ci.camera)};let xy=Ci.open;Ci.open=b=>{Ci.S.hatWas=Tt.looks[0].hat+Tt.looks[0].dye,_i(),A.clear(),pt.uHeave.value.set(0,0,0,0),pt.uHills.value.set(0,0),pt.uAloft.value=pt.uUnder.value=pt.uHigh.value=0,pt.uBend.value=lp,pt.uDusk.value.set(...C_),pt.uSunDir.value.copy(jl),Yt(),ke!==Ne(Tt.car)&&Me(Ne(Tt.car)),le.visible=ce.visible=Ye.shade.visible=!1,xy(b),Vf=!0,fa.fresh(),kc()};let Gu=b2(t,E,{X:b=>_n(a.s+b-a.run),Z:b=>-(a.s+b-a.run)}),Sn=q2({scene:t,M:f,geo:m,bigShadow:p,greenShadow:x,wildShadow:v,farmShadow:T,blob:Ae,G:a,ptr:Et,camera:i,act:mt}),vy=new $n,k_=new oi,Wf=new oi,rm=new Ts,Uo=Cr(),_y=Cr(),Ja=Cr(),Vs=Cr(),U_=Cr(0,-1,0),lr=Cr(),by=Cr(),wy=Cr(),Ln=Cr(),Za=(b,G,Z,ye,ae,pe,it,ut,vt=0,kt=0,Hn=0)=>{b.setMatrixAt(G,vy.compose(Uo.set(Z,ye,ae),k_.setFromEuler(rm.set(vt,kt,Hn)),_y.set(pe,it,ut)))},Qi=b=>(b=Zn(b,0,1),b*b*(3-2*b)),O_=b=>{let G=Zn((b-.6)/.2,0,1),Z=Xt(G*Di);return{along:Qi(b/.46),y:b<.3?5.7*Xt(b/.3*Di/2):b<.6?Gn(5.7,2.3,((b-.3)/.3)**2):b<.8?2.3+.1*Xt(G*38)*Z:Gn(2.3,-5.2,((b-.8)/.2)**2),pitch:b<.14?.5*Qi(b/.14):Gn(.5,-Di/2,Qi((b-.14)/.38)),roll:.13*Xt(G*32)*Z}},F_=(b,G)=>{let Z=a.sky.k,ye=Zn((b-.6)/.18,0,1),ae=Xt(ye*Di),pe=37,it=20.5;return{along:Qi(b/.5),y:b<.34?Gn(G,pe,Xt(b/.34*Di/2)):b<.6?Gn(pe,it,((b-.34)/.26)**2):b<.78?it+.35*Xt(ye*30)*ae:Gn(it,-9.4*Z,((b-.78)/.22)**2),pitch:b<.16?.32*Qi(b/.16):Gn(.32,-Di/2,Qi((b-.16)/.4)),roll:.06*Xt(ye*26)*ae}},Xu=b=>{let G=(Z,ye,ae)=>b>Z-ye&&b<Z+ae;return b>si-62||G(U(),24,4)||a.place===3&&(G(Is,28,14)||gl.some(Z=>Z.lane===dt.lane&&G(Z.at,38,10)))||a.lost&&Ec(a).some(Z=>G(Z.at,34,6))},Yu=()=>!!Tt.robot&&!ee&&!N.up&&N.wind>=1&&a.mode!=="title"&&a.stage==="go"&&!(a.turn>0)&&!Sn.cutting&&!Sn.tied&&!a.fly&&a.y<.3&&a.run>6&&[0,15,30,45].every(b=>!Xu(a.run+b*a.f));function qf(b=1.25){Ue(!0),Object.assign(N,{to:1,k:0,rate:b,wind:0,left:a.mode==="collect"?8:14,clicks:0}),a.stage==="go"&&(a.vy=2.8,a.y=In(a.y,.01)),Dp(!0),mt.count("robot"),oe.visible&&(mt.wool(!1),mt.puffs(w.position,12)),w.getWorldPosition(Ln),mt.burst(Ln.setY(Ln.y+1.4).clone(),22,6)}let Gf=(b=.95)=>{N.to&&(N.to=0,N.rate=b,Dp(!1))},z_=()=>a.place===2?r1.some(b=>{let G=Zt(b-a.s)%dn;return Ui(G,dn-G)<17}):a.place===3&&dt.lane===1&&Zt(rs.at-a.run)<24,om=b=>{a.y>.02||(a.vy=z_()?Ui(b,4.6):b,a.y=.01,Os(),mt.count("bound"))};function B_(){Pe.land(1),N.quake=1,z1(),mt.puffs(Ln.set(_n(a.s)+a.o,0,-a.s-.5),12);for(let b of qe)!b.gone&&b.fly<0&&b.pay<0&&b.drop>=1&&O(b)&&!ve(b)&&se(b)>-7&&se(b)<13&&Le(b,!0)}let gi={t:0,k:0,cool:0,auto:0,due:0},Sy=()=>Mt.lit&&!N.up&&a.mode!=="title"&&a.stage==="go"&&!a.paused&&!(a.turn>0)&&!a.wet&&!(a.slowT>0)&&!(a.bump>0)&&!Sn.cutting&&!Sn.tied&&!(a.fly&&a.fly.on)&&a.run<si-(a.sky?200:80)&&!(a.lost&&Ec(a).some(b=>b.at-a.run>-4&&b.at-a.run<45));function $u(b){return gi.t>0||gi.cool>0||!Sy()?!1:(gi.t=b?5:3,gi.cool=gi.t+2.5,gi.auto=gi.t+11,gi.due=0,xf(gi.t),b&&(mt.party(2),za()),a.vy=In(a.vy,2.2),a.y=In(a.y,.01),mt.count("boost"),!0)}function H_(b){gi.cool=In(0,gi.cool-b),gi.auto=In(0,gi.auto-b),gi.t>0&&(gi.t-=b)>0&&!Sy()&&(gi.t=0,xf(0)),gi.due>0&&(gi.due-=b)<3?$u(!0):!gi.t&&!gi.due&&!gi.auto&&!a.gift&&Mt.lit&&[0,15,30,45].every(G=>!Xu(a.run+G*a.f)&&!Sn.busy(a.run+G*a.f,dt.lane))&&$u(!1),gi.k+=((gi.t>0?1:0)-gi.k)*Ss(gi.t>0?5:2.2,b),gi.k<.002&&(gi.k=0),Mt.boost=gi.k}function My(){return N.up?(N.to&&N.k>.85&&!(a.turn>0)&&om(9.4),!0):Yu()?(qf(),Tt.robot<2&&(Tt.robot=2,sa()),!0):$u()?!0:(N.wiggle=.5,!1)}function V_(b){if(N.show>=0)G_(b);else if(N.up){let G=Tc(a).find(Z=>(Z.at-a.run)*a.f>-12&&(Z.at-a.run)*a.f<44);if(N.to&&N.k>=1&&(N.left-=b,N.left<=0&&a.y<=0&&!G&&!(a.turn>0)&&Gf()),N.to&&(Xu(a.run)||a.stage!=="go")&&Gf(.8),N.to&&N.k>.9&&a.y<=0&&!(a.turn>0)){let Z=G?(G.at-a.run)*a.f:99;if(Z<12.5&&Z>-9.5){let ye=(Z+12.5)/15.5;Z<9&&(Sl(),mt.puffs(Ln.set(_n(a.s)+a.o,0,-a.s),6)),om(In(5,8.5*ye)),N.dash=ye,a.speed=In(a.speed,15.5),mt.count("river")}else a.place===1&&Ra.some(ye=>(ye.at-a.run)*a.f<6.5&&(ye.at-a.run)*a.f>2)&&om(9.4)}}else if(Tt.robot&&a.mode!=="title"&&!ee&&a.stage==="go"){if(N.wind<1&&a.speed>1){let G=co(N.wind*12);N.wind=Ui(1,N.wind+b/(a.mode==="collect"?20:9)),co(N.wind*12)>G&&(N.turnTo=(N.turnTo||0)-Di/3),N.wind>=1&&(Ru(7),ge.getWorldPosition(Ln),mt.burst(Ln.clone(),8,3))}if(a.mode==="collect"&&(N.think=(N.think||0)-b)<=0){N.think=.4;let G=Tc(a)[1],Z=G?G.at-a.run:0;a.f>0&&Yu()&&(Z>44&&Z<58||!(Z>-10&&Z<260)&&[0,12,24,36,48,60,72].every(ye=>!Xu(a.run+ye)&&!Sn.busy(a.run+ye,dt.lane)))&&qf()}}N.up&&(N.k=Zn(N.k+(N.to?b:-b)/N.rate,0,1),!N.to&&N.k<=0&&Ue(!1)),N.fiveT=In(0,N.fiveT-b),N.wiggle=In(0,N.wiggle-b),ge.visible=!!Tt.robot&&!De.visible&&!N.up,N.spin+=((N.turnTo||0)-N.spin)*Ss(14,b),N.up&&N.to&&N.show<0&&(N.turnTo=(N.turnTo||0)+b*2.4),ge.rotation.z=N.spin+.4*N.wiggle*Xt(a.time*40)}function W_(b,G,Z,ye){if(!N.up)return;let ae=Sn.friend,pe=0;ae&&(pe=Zn(Pl(-(ae.x-w.position.x),-(ae.z-w.position.z)),-1,1)),Pe.step(b,G,{k:N.k,speed:ye>=0?0:a.speed,steer:a.steer,lean:a.lean,up:Z,party:a.party>0&&(a.stage!=="go"||a.speed<1),five:N.fiveT>0?N.five:0,face:N.face,look:pe,spin:N.spin,roll:a.wheel,still:a.speed<.6})&&(N.foot=!N.foot,B1(N.foot))}let Ll=2.5,am=4.3,lm=6.3,q_=9.2;function G_(b){let G=N.show;N.show+=b;let Z=N.show,ye=vt=>G<vt&&Z>=vt,ae=si-a.run,pe=_n(a.s+ae),it=-(a.s+ae),ut=er(pe,it);if(ee){De.visible=Z>.4&&Z<3.4;let vt=Qi((Z-.4)/.9),kt=Qi((Z-1.7)/1);mt.mateHead(Ln);let Hn=a.sky?3:1;De.position.set(Gn(pe,Ln.x,kt),Gn(ut+Gn(1.6,5.8,vt)*Hn,Ln.y+2.4*Hn,kt),Gn(it,Ln.z,kt)),De.rotation.set(0,Z*5,0),De.scale.setScalar(1.5*vt*Hn),ye(.45)&&bf(),ye(3.4)&&(mt.burst(De.position.clone(),40,8),ra(),mt.party(3),N.show=-1);return}if(De.visible=Z>.4&&Z<Ll,De.visible){let vt=Qi((Z-.4)/.8),kt=Qi((Z-1.3)/(Ll-1.3)),Hn=kt*kt;ge.getWorldPosition(Ln),De.position.set(Gn(pe,Ln.x,kt)+2.6*Xt(kt*Di),Gn(ut+Gn(1.6,5.4,vt),Ln.y,Hn)+1.8*Xt(kt*Di),Gn(it,Ln.z+1.4*Xt(kt*Di),kt)),De.rotation.set(0,(1-kt)*Z*6,0),De.scale.setScalar(Gn(2.1*vt+.01,qp,Hn))}ye(.45)&&bf(),ye(Ll)&&(Ps(),ao(),N.turnTo=N.spin=0,a.vy=1.6,a.y=In(a.y,.01),ge.getWorldPosition(Ln),mt.burst(Ln.clone(),14,4));for(let vt=0;vt<6;vt++)ye(Ll+.25+vt*.27)&&(O1(vt),N.turnTo-=Di*.72,N.quake=.3+vt*.08);if(Z>Ll&&Z<am&&!N.up?Ju=.05*((Z-Ll)/(am-Ll)):Ju=0,ye(am)&&(qf(1.9),N.turnTo=0),ye(lm-.4)){let vt=i.position.x-w.position.x,kt=i.position.z-w.position.z;N.face=Pl(-vt,-kt)+a.yaw}ye(lm)&&(F1(),N.quake=.5),ye(lm+.55)&&(mt.party(1e3),ra(),w.getWorldPosition(Ln),mt.burst(Ln.setY(Ln.y+5).clone(),40,8))}let Ju=0,Ns={up:0,wait:0,dug:-99,fun:0,at:new de};function X_(b,G,Z){let ye=0,ae=0;if(Z)if(Et.seen&&Et.steer!==!1)ye=Zn((Zt(Et.y)<.1?0:Et.y-.1*Math.sign(Et.y))/.42,-1,1);else{let it=Zn((-st.y-.25)/.6,0,1),ut=Zt(st.ry||0)>.15?-st.ry:0;ye=Zt(ut)>it?Zn(ut*1.1,-1,1):it,ae=Zt(st.rx||0)>.15?st.rx:0,!ye&&!ae&&a.run>4&&a.run<30&&(ye=.9*Xt((a.run-4)/26*2*Di))}else a.mode==="collect"&&(ye=.35*Xt(G*.7));let pe=Sn.headroom();return ye=Ui(ye,pe||(ke.c.id==="crane"?-.5:0)),Ns.wait-=b,Z&&Zt(ye-Ns.up)>.45&&Ns.wait<0&&(E1(ye>Ns.up),Ns.up=ye,Ns.wait=.45),{lift:ye,swing:ae}}function Y_(b){ke.bucket.updateWorldMatrix(!0,!1),Ns.at.set(0,-.36,0).applyMatrix4(ke.bucket.matrixWorld),b&&(a.scoop=Ns.at);let G=Ns.fun>1.08&&a.fun<=1.08;Ns.fun=a.fun,!(!G||a.stage!=="go"||a.wet)&&(ke.c.id==="crane"?q1():M1(),mt.puffs(Ln.set(Ns.at.x,0,Ns.at.z),6),mt.count("scoop"),Ns.dug>a.run&&(Ns.dug=-99),a.run-Ns.dug>45&&(a.tally.dig||0)<6&&(Ns.dug=a.run,mt.count("dig"),mt.treat(Ln.set(Ns.at.x,.3,Ns.at.z),1+(a.tally.dig%3===0)),Fa()))}let Ey=(b,G,Z,ye)=>{let ae=a.scoop;return!!ae&&Dc(G-ae.x,(Z-ae.y)*.9,ye-ae.z)<(ve(b)?1.8:1.3)},$_=b=>In(...[[U(),3],...a.place===3?[[Is,10]]:[]].map(([G,Z])=>1-Qi((Zt(b-G)-Z)/5))),Uc=(b,G,Z,ye,ae,pe,it,ut)=>{let{wake:vt}=Gu,kt=!pe&&!(it&&it.on)&&a.y<.5,Hn=kt?Qi((a.speed-.6)/7)*(a.whirl>0?.35:1):0;Uc.k=(Uc.k||0)+(Hn-(Uc.k||0))*Ss(kt?5:14,b),vt.visible=Uc.k>.03,vt.position.set(Z,Fi-.02,ye);let bi=Uc.k;if(vt.scale.y=bi*(1+.1*Xt(G*9)),vt.tail.lay(Z,a.run-a.s-ye,a.spin-a.yaw-a.drift,.7+.3*bi,(.25+.75*bi)*(1+.03*Xt(G*7))),!kt||a.speed<2||(a.sprayT=(a.sprayT||0)-b)>0)return;a.sprayT=.22/a.speed,a.side=!a.side;let An=a.side?1:-1,Ei=ps(ae),fn=Xt(ae),ci=Ni()<.4,Ws=An*(ci?.35:1.15),ho=ci?3.1:-.9+Ni()*1.4;mt.drops(Ln.set(Z+Ws*Ei+ho*fn,Fi+.12,ye-Ws*fn+ho*Ei),1,1.5+.5*Zt(a.vo)*.3+(ci?.5:0),!ut)};function Oc(b){a.time+=b,pt.uTime.value=a.time,qu(b),V_(b);let G=a.mode!=="title",Z=a.mode==="drive"||a.mode==="both",ye=Sn.leap(),{sky:ae}=a,pe=ae?ae.k:1,it=zn(),ut=ri();a.zoom=Ui(1,a.zoom+b/3),a.left+=((ae&&a.stage!=="go"?0:1)-a.left)*Ss(4,b),ae&&(a.alt=vn(a.run,In(0,-dt.m))+.3*Xt(a.time*.9));let vt=G&&ke.c.fast||1,kt=(a.mode==="drive"?13:a.mode==="both"?10:a.mode==="collect"?8.5:8)*vt;a.slowT=In(0,a.slowT-b),a.shock=In(0,a.shock-b),H_(b),kt*=1+(a.mode==="collect"?.3:.5)*gi.k*(vt>1?.5:1),a.siren=In(0,a.siren-b),a.wet&&!N.up&&(kt=Ui(kt,8.5)),a.slowT>0&&(kt=Ui(kt,a.slowV));let Hn=kt;G&&(kt=Sn.speed(kt)),N.dash>0&&(N.dash-=b,kt=In(kt,15.5));let bi=a.turn>0;bi&&(kt=Ui(kt,4.2)),a.speed+=(kt-a.speed)*Ss(a.slowT>0||kt<Hn?7:gi.t>0?3:1.7,b),kt===0&&a.speed<.05&&(a.speed=0),a.bump>0&&(a.speed=0,a.bump=a.bump<.6?0:a.bump*Nc(-4.6*b),a.bump||(a.nose=0)),ye>=0&&(a.speed=0);let An=ye>=0?ae?F_(ye,a.alt):O_(ye):null;An?a.from||(a.from={o:a.o,run:a.run}):a.from=null,An&&(a.vo=0,a.o=Gn(a.from.o,0,An.along));let Ei=1.2*Xt(a.time*.5),fn=null;Z&&(($t.l||$t.r)&&st.on&&performance.now()-($t.t||0)>1300&&($t.l=$t.r=0),($t.l||$t.r)&&a.stage==="go"&&(Et.x=Zn(Et.x+($t.r-$t.l)*b*1.4,-.75,.75),Et.seen=Et.steer=!0),st.x?(fn=a.f*Math.sign(st.x)*Math.pow(Zt(st.x),1.4),Ei=a.o+fn*3,Et.steer=!1):Et.seen&&Et.steer!==!1?Ei=a.f*Et.x*i.aspect*.4245*(ae?ae.back/it:10.5)/(1-Bn):(Ei=st.on?a.o:0,st.on&&(fn=0)),Ei=Zn(Ei,-Sn.edge(-1),Sn.edge(1)));let ci=Ei;G&&(Ei=Sn.drift(Ei));let Ws=Z&&a.stage==="go"&&Ei===ci,ho=G&&Ws&&ke.c.loose||0,Ii=Math.sign(a.vo),Zu=G&&Ws&&!ae?In(A.slip,ho):0,Py=Ii&&a.o*Ii>Sn.edge(Ii)-.6?1:(1-.62*Zu-.08*ho)*(a.bang>.4?.35:1),Ku;if(Ws&&fn!==null){let ie=Zn(fn*(vt>1?9:6.5),(-Sn.edge(-1)-a.o)*3,(Sn.edge(1)-a.o)*3);Ku=(ie-a.vo)*(Zt(ie)<Zt(a.vo)?8:5)*Py,a.skid=ie-a.vo}else{let ie=Ws?4.4:Z&&a.stage==="go"?6.5:2.4,jt=(Ei-a.o)*ie/2;Ku=((Ws?Zn(jt,-7.5,7.5):jt)-a.vo)*2*ie*Py,a.skid=Zn(jt,-7.5,7.5)-a.vo}let Xf=a.f;bi&&(a.turn=In(0,a.turn-b),a.spin=a.from0+a.swing*Di*Qi(1-a.turn/ut),Xf=ps(a.spin),a.f=Xf<0?-1:1,Ku=0,a.skid=0,a.vo=-Xt(a.spin)*a.speed/it,Ei=a.o,!a.turn&&Zt(a.spin)>4&&(a.look-=a.spin,a.spin=0)),a.asked>0&&(a.asked-=b,ms()),a.look+=(a.spin-a.look)*Ss(bi?3.2:4.5,b),a.back=G&&ps(a.look)<0,a.f<0&&!bi&&(a.run<14||!qe.some(ie=>!ie.gone&&O(ie)&&se(ie)>-3&&se(ie)<170)&&!((a.roam-=b)>0))?(a.done1=(a.done1||0)+b)>.35&&(a.done1=0,Hs()):a.done1=0,ho?(a.slew+=(62*(Zn(a.skid*a.f*.125,-.75,.75)-a.drift)-6.5*a.slew)*b,a.drift+=a.slew*b,a.squeal-=b,Zt(a.drift)>.34&&a.speed>5&&a.y<.05&&a.squeal<0&&(a.squeal=.09,Ln.set(_n(a.s)+a.o+1.6*Xt(a.drift),.1,-a.s+1.7*a.f),mt.puffs(Ln,1),a.time>(a.squeak||0)&&!a.river&&(a.squeak=a.time+1.7,L1()))):(a.slew=0,a.drift+=(Zn(a.skid*a.f*.055,-.26,.26)*Zu-a.drift)*Ss(6,b)),a.bang=In(0,a.bang-b),a.vo=Zn(a.vo+Ku*b,-11,11),a.stage==="go"||ye>=0?a.o+=a.vo*b:a.vo=0;{let ie=(a.speed*Xf-a.bump*a.f)*b;a.s+=ie,a.run+=ie}let Ly=a.s>dn?1:a.s<0?-1:0;if(Ly){let ie=Ly*dn;a.s-=ie,G||(a.run-=ie);for(let jt of qe)jt.from&&(jt.from.z+=ie),jt.to&&(jt.to.z+=ie);for(let jt of[tn,Kt,bn])for(let Kn of jt)Kn.z+=ie;Sn.shift(ie)}zt(b),(a.y>0||a.vy>0)&&(a.vy-=17*b,a.y+=a.vy*b,a.y<=0&&(a.y=0,N.up&&a.vy<-5?(a.vy=0,B_()):a.vy<-2.4&&!ae?(a.vy*=-.38,a.y=.01,a.river?(Sl(),mt.drops(Ln.set(_n(a.s)+a.o,Fi+.1,-a.s+1),14,3.4)):Ps(),!a.river&&Zt(a.o)<fi&&!a.wet&&mt.puffs(Ln.set(_n(a.s)+a.o,0,-a.s+1),5)):a.vy=0));let Dy=Us(a.s),fo=_n(a.s)+a.o*it,Yr=-a.s,Z_=Pl(Dy*In(a.speed,1)+(bi?0:a.f*a.vo*(ae?.8:1)),In(a.speed,1));a.yaw+=(Z_-a.yaw)*Ss(ae?5:16,b),a.steer+=((bi?-.55*a.swing:Zn(a.f*(Ei-a.o)*.16+(Us(a.s+6*a.f)-Dy)*1.2,-.55,.55))-a.steer)*Ss(18,b),a.lean+=((bi?.08*a.swing*Xt(Di*a.turn/ut):ae?Zn(-a.vo*a.f*.02,-.12,.12):Zn(-Ku*a.f*.0016,-.09,.09))-a.lean)*Ss(ae?4:9,b);let $r=!!a.river,Ny=!ae&&!$r&&Zt(a.o)<fi-.6,um=ae||$r?.002:Ny?.012:.03,ai=a.time;Sn.lead(b,ai);let os=An?null:a.fly,ju=An?An.y+a.high*An.along:ae?a.alt+pe*a.y:a.y+(os?os.y+(os.z?er(fo,Yr)-er(fo,Yr+os.z):0):0),Qu=An?Yr-An.along*(si-(ae?6.8:1.5)-a.from.run):Yr+(os?os.z:0),eh=An?Gn(fo,_n(a.s+si-a.run),An.along):fo;w.visible=ye<1,a.whirl=In(0,a.whirl-b);let Ka=(a.spin-a.yaw-a.drift+4*Di*(a.whirl>0?Qi(1-a.whirl/1.5):0)+(a.bang>0?a.bangWay*2*Di*(1-(a.bang/1.25)**2.2):0))*(An?1-An.along:1);a.facing=Ka,$r?(I.y=(Fi-a.river.sit)*(An?1-An.along:os&&os.on?0:1),I.roll=I.pitch=0):V(eh,Qu,Ka,ae?0:An?1-An.along:os&&os.on?0:1,b),w.position.set(eh,ju+I.y,Qu),An?w.rotation.set(An.pitch,Ka,An.roll,"YXZ"):(a.tilt+=((a.y>.02?a.nose:0)-a.tilt)*Ss(11,b),w.rotation.set(Zn(a.vy*.02,-.12,.12)+(ae&&!bi?.9*a.f*Pl(vn(a.run+9,In(0,-dt.m))-vn(a.run-9,In(0,-dt.m)),18):0)+a.tilt+(a.tall||ke.c.walks?0:I.pitch),Ka,a.tall||ke.c.walks?0:I.roll,"YXZ")),J(os);{let ie=ae?1/Yn[1]:.6,jt=(ke.c.shade||1)*pe,Kn=ju*ie-($r?a.river.sit/Yn[1]:0);Q.position.set(eh-Yn[0]*Kn,$r?Fi+.02:.055,Qu-Yn[2]*Kn),Ye.shade.scale.set(jt,1,jt)}Q.rotation.y=le.rotation.y=Ye.shade.rotation.y=Ka-(ps(a.spin)<0?Di:0),le.position.copy(Q.position),Ye.shade.position.copy(Q.position),Ye.shade.visible=ye<.36&&!!ke.shadow&&!(os&&os.on),ce.position.copy(Q.position),ce.rotation.y=le.rotation.y+N.face,ce.visible=ye<.36&&N.k>.4,ce.scale.setScalar(Zn(N.k*1.4-.4,.1,1)),Q.visible=ye<.36&&!ee&&N.k<=.4&&!(os&&os.on),le.visible=ye<.36&&ke===Re&&!(os&&os.on),oe.t<1.5&&ke.fleece&&(oe.t+=b,ke.fleece.scale.setScalar(In(.4,1-Nc(-oe.t*5)*ps(oe.t*16)*.5)));let hm=Ui(1,a.speed/6),K_=um*(Xt(ai*21)+Xt(ai*33.7))*hm+.006*Xt(ai*40)+.012,{c:Dl}=ke,j_=Dl.walks||Dl.float!==void 0;for(let ie of ke.halves)j_?(ie.shell.rotation.set(0,0,Dl.bank?0:-a.lean*1.2),ie.shell.position.y=(Dl.float||0)*(1+.35*Xt(ai*2.3))*(An?1-An.along:1)):(ie.shell.rotation.set(um*.35*Xt(ai*17)*hm,0,-a.lean*(Dl.bank?0:1)+um*.4*Xt(ai*13.3)*hm),ie.shell.position.y=K_+.9*Zt(ie.shell.rotation.z)+1.7*Zt(ie.shell.rotation.x));if(Dl.bank&&(ke.root.rotation.z=a.lean*Dl.bank*(An?1-An.along:1)),Ju)for(let ie of C)ie.shell.rotation.z+=Ju*Xt(ai*47);if(ke.halves.length>1){let[ie,jt]=ke.halves;ie.g.position.z=-a.gap,jt.g.position.z=a.gap*.85,ie.g.rotation.x=Zn(a.gap,-.2,1.3)*.14,jt.g.rotation.x=-Zn(a.gap,-.2,1.3)*.12,ke.part&&ke.part(a.gap>.01)}if(w.scale.z=a.gap<0?1+a.gap:pe,a.wheel-=a.speed*b/.52,ke.wheels.forEach((ie,jt)=>{ie.w.rotation.x=a.wheel*.52/(ie.r||.52),ie.hub.rotation.y=(ee?ie.steers:jt<2)?-a.steer:0}),a.fun=In(0,(a.fun||0)-b),ee){let ie=Sn.friend,jt=null;if(ie){let Bi=Pl(-(ie.x-eh),-(ie.z-Qu));jt=Zn(Pl(Xt(Bi-Ka),ps(Bi-Ka)),-1.25,1.25)}let Kn={speed:a.speed,steer:a.steer,lean:a.lean,up:ae?0:ju-(os?os.y:0),sky:!!ae,spin:a.roll,brace:!!(os&&os.on),shock:a.shock>0,party:a.party>0,look:jt,dive:An?An.along:0,low:!G,fun:a.fun,slide:Zt(a.drift)+(a.bang>0?1:0),siren:G&&a.siren>0,...ke.bucket?X_(b,ai,Z&&a.stage==="go"&&!An):null};ke===Re&&(Rt.root.rotation.z=-a.lean*1.2,Rt.root.position.y=An?-.9*An.along:0),(ke===Re?Rt.step(b,ai,Kn):ke.move(b,ai,Kn))&&G&&(ke===Re?T1:W1)(a.foot=!a.foot),a.scoop=null,ke.bucket&&G&&!An&&Y_(Z&&a.stage==="go")}N.up||Mt.step(b,ai,a.speed,a.steer,Zn(-a.face,-1.2,1.2)),W_(b,ai,An?0:ju,ye),Fe(b,ai),a.tip>0&&(a.tip-=b)<=0&&(on("tip").className="");let Fc=a.grab>0&&a.target?a.target:null,ky=1e9;if(!Fc&&G)for(let ie of qe){let jt=se(ie);!ie.gone&&!ie.low&&O(ie)&&ie.fly<0&&ie.pay<0&&ie.drop>=1&&jt>(ae?8:-2)&&jt<(ae?62:26)&&jt<ky&&(ky=jt,Fc=ie)}a.grab=In(0,a.grab-b),a.party=In(0,a.party-b),w.updateMatrixWorld();let zc=.35*Xt(ai*.6),Yf=0,th=0,Q_=0;if(Fc){let ie=pn(Fc);Vs.set(Pt(Fc),Nn(Fc),-ie),u.worldToLocal(Vs),zc=Zn(Pl(Vs.x,-Vs.z+1.5)*1.15,-1.7,1.7),th=Zn(1-(Dc(Vs.x,Vs.z)-3)/14,.25,1),Yf=Zn((Vs.y-1)*.12,0,.5)}a.mode==="title"&&(zc=Xt(ai*.7)*.5),Sn.lookAtStall?(zc=1.25,Yf=.15,th=0):(a.stage==="chest"||a.stage==="open"||a.stage==="end")&&(zc=0,th=0),a.party>0&&(zc=a.party>.5?Di-.35:0),fe(a.stage==="shop"),a.hat!==Te&&(Te=a.hat,ue.setHat(a.hat?m[a.hat]:null,ke.c.helmets?"all":a.hat==="mine"?(Mr[Tt.looks[0].hat]||{}).over:w2(a.hat).over,a.hat==="mine"?(Mr[Tt.looks[0].hat]||{}).m:a.hat)),ue.sway(ai,a.speed*.5),St.head.rotation.y=Zn(-a.steer*.7,-.4,.4),a.face+=(zc-a.face)*Ss(a.party?7:8,b),te.rotation.y=-a.face,He.rotation.set(-Yf*.6,0,.05*Xt(ai*3)),ue.legs.rotation.y=-a.face*.75;let Uy=0,Nl=0;ct.t>=0&&(ct.t+=b,Nl=Ui(1,ct.t/ct.long),Uy=(mn+.9*(ct.long-Gt))*(1-Math.pow(Zt(2*Nl-1),2+2.4*(ct.long-Gt))),Nl>=1&&(ct.t=-1,ct.land=0,Ps())),ct.land+=b,(a.party>0||a.stage!=="go")&&(ct.land=9);let fm=ct.t>=0&&ct.kind===1?-2*Di*Qi((Nl-.12)/.72):0,eb=ct.t>=0&&ct.kind===2?2*Di*Qi((Nl-.08)/.8):0,Oy=ct.t>=0&&ct.kind===3?Xt(Nl*Di):0,dm=ct.t>=0?-.1*Xt(Ui(1,Nl*3)*Di)-.2*Oy:ct.land<.6?.2*Nc(-ct.land*7)*ps(ct.land*22):0;u.rotation.set(fm,eb,.35*Oy*Xt(ai*20)),u.scale.set(1+dm*.5,1-dm,1+dm*.5),u.position.x=tt[0],u.position.z=tt[2]-1*Xt(fm),u.position.y=tt[1]+Uy+1*(1-ps(fm))+(a.party>0&&ct.t<0?Zt(Xt(ai*9))*.28:0)+(ee||N.up?0:In(0,k.position.y));let $f=a.grab>0;Je.forEach((ie,jt)=>{let Kn=jt?1:-1,Bi=jt===1;Q_=Bi,a.shock>0?Vs.set(Kn*(.35+.1*Xt(ai*30)),1,-.1):ct.t>=0?Vs.set(Kn*(ct.kind===0?1.1:ct.kind===3?.25:.45),ct.kind===3?.2:1,ct.kind===3?-.9:-.1):a.brace?Vs.set(Kn*.16,1,.02):a.five===Kn?Vs.set(Kn*.95,.85+.12*Xt(ai*9),-.35):a.hold&&Bi?Vs.set(.42+.22*Xt(ai*9),1,-.25):a.party>0?Vs.set(Kn*(.55+.25*Xt(ai*16)),1,.1):a.mode==="title"&&Bi?Vs.set(.75+.35*Xt(ai*7),1,-.2):Bi&&(th>0||$f)?Vs.set(.25,Gn(-.1,.75,$f?1:th)+Yf,$f?-1.1:-.75):Vs.set(Kn*.85,-.75+.08*Xt(ai*5),.15),Wf.setFromUnitVectors(U_,Vs.normalize()),ie.quaternion.slerp(Wf,Ss($f?26:9,b))}),Je[1].updateWorldMatrix(!0,!1),Ja.set(0,-.55,0).applyMatrix4(Je[1].matrixWorld),W.step(b,ai);let Fy=(ie,jt,Kn,Bi,Zr,Xi)=>{ie.drop=1,Le(ie,!0,1),!(ie.fly<0)&&(Ln.set(jt,Kn,Bi),W.hatch>=-.9?(ie.fly=-1,ie.dur=0,lt(ie,Ln)):W.bite(ie,Ln,ie.big*Jf/W.size,rm.set(0,Zr,Xi)))};nn=a.mode==="collect"&&Et.seen&&a.stage==="go"?an():null;let Bc=a.camYaw-a.look,tb=bi||Zt(a.spin-a.look)>.3,pm=[0,0,0,0,0,0],mm=ae?230:95,Jf=ae?2.3:1,Jr=0,gm=0,zy=0,By=0;if(qe.forEach(ie=>{if(ie.gone)return;let jt=se(ie);if(ie.fly<0&&ie.pay<0&&ie.drop>=1&&(jt>mm||jt<(tb?-mm:ae?-34:-12)))return;let Kn=pn(ie),Bi=.22*Xt(ie.i*2.3),Zr=1+.045*Xt(ie.i*3.7),Xi=Pt(ie),us=Nn(ie)+(ve(ie)?3.4*Qi(N.k):0)+.12*Jf*Xt(ai*2.6+ie.i),ks=-Kn,Hi=1,da=.55*Xt(ai*2.1+ie.i*.8);if(ie.pay>=0){ie.wait-=b,ie.wait<0&&(ie.pay+=b/.55);let gs=Ui(1,ie.pay);Xi=Gn(ie.from.x,ie.to.x,gs),us=Gn(ie.from.y,ie.to.y,gs)+Xt(gs*Di)*1.6,ks=Gn(ie.from.z,ie.to.z,gs),Hi=ie.pay>0?.75:0,da=gs*10,ie.pay>=1&&(ie.pay=-1,ie.gone=!0,Hi=0)}else if(ie.drop<1){ie.wait-=b,ie.wait<0&&(ie.drop=Ui(1,ie.drop+b/.75));let gs=ie.drop;Xi=Gn(ie.from.x,Xi,gs),ks=Gn(ie.from.z,ks,gs),us=Gn(ie.from.y,ie.y,gs)+Xt(gs*Di)*3,Hi=ie.wait<0?Ui(1,gs*8):0,da=gs*12,gs>.12&&gs<1&&W.takes(ie,Xi,-ks,us)&&Fy(ie,Xi,us,ks,da-Bc,Bi)}else if(ie.fly<0){let gs=ct.t>=0&&a.stage==="go",po=Zt(Xi-fo);if(ae&&Zt(jt)<14&&(us=In(us,ju+pe*1.75+2.2+In(0,-(Xi-fo)*a.f*Xt(ke.root.rotation.z)))),W.takes(ie,Xi,Kn,us)?Fy(ie,Xi,us,ks,da-Bc,Bi):ie.low||((ae?ve(ie)?gs&&jt>0&&jt<19&&po<11:Z&&a.stage==="go"&&jt>4&&jt<15&&po<8:ve(ie)?gs&&Zt(jt)<3.2&&po<4.2||Ey(ie,Xi,us,ks):Z&&a.stage==="go"&&Zt(jt-.6)<2.3&&po<2.7+1.3*N.k||Ey(ie,Xi,us,ks))?Le(ie,!0):gs&&a.mode==="collect"&&!ve(ie)&&O(ie)&&!ct.got&&jt>(ae?6:-3)&&jt<(ae?36:10)&&(ct.got=!0,Le(ie))),ie.gone)return;ie.fly<0&&(ie.big+=((ie===nn?1.4:a.mode==="collect"?1.12:1)-ie.big)*Ss(14,b)),Hi=a.mode==="title"?0:Jf*ie.big*Zn((mm-Zt(jt))/(ae?60:15),0,1)*a.left}if(ie.gone)return;if(ie.fly>=0&&ie.by){if(ie.fly+=b/ie.dur,Hi=W.gulp(ie,Ui(1,ie.fly),Ln,Wf)*W.size,Xi=Ln.x,us=Ln.y,ks=Ln.z,ie.fly>=1){ie.fly=-1,ie.dur=0,W.ate(),lt(ie,W.lips(Ln));return}}else if(ie.fly>=0){let gs=ie.from.distanceTo(Ja);ie.dur=ie.dur&&ie.fly>0?ie.dur:Zn(gs*.018,.2,.5),ie.fly+=b/ie.dur;let po=Ui(1,ie.fly),ed=po*po*(3-2*po);Xi=Gn(ie.from.x,Ja.x,ed),us=Gn(ie.from.y,Ja.y+.35*pe,ed)+Xt(po*Di)*.8*pe,ks=Gn(ie.from.z,Ja.z,ed),Hi=Gn(ie.big*Jf,.55*pe,ed),da=po*9,us=W.over(Xi,us,ks,Hi,po),a.grab=In(a.grab,.1),a.target=ie,ie.fly>=1&&(ie.fly=-1,ie.dur=0,lt(ie,Ja),Hi=0)}if(jt<0&&Hi>0&&(Hi*=Zn((Dc(i.position.x-Xi,i.position.y-us,i.position.z-ks)-1.6)/3,0,1)),Hi<.01||ie.gone||Jr>=Qe)return;let cb=Jr++,Sm=ie.i%3+(Zt(jt)>24?3:0);ie.kind==="loon"?pm[Sm]<6&&Za(xe[Sm],pm[Sm]++,Xi,us,ks,Hi,Hi,Hi,.05*Xt(ai*1.7+ie.i),da*.6-Bc,.1*Xt(ai*1.3+ie.i*2)):ie.fly>=0&&ie.by?at.setMatrixAt(gm++,vy.compose(Uo.set(Xi,us,ks),Wf,_y.set(Hi,Hi*Zr,Hi))):ie.fly<0&&Zt(jt)>(ae?95:56)?Za(un,By++,Xi,us,ks,Hi,Hi*Zr,Hi,0,-Bc+da,Bi):ie.fly<0&&Zt(jt)>(ae?11:24)?Za(Ht,zy++,Xi,us,ks,Hi,Hi*Zr,Hi,0,-Bc+da,Bi):Za(at,gm++,Xi,us,ks,Hi,Hi*Zr,Hi,0,-Bc+da,Bi);let qy=In(0,us)/Yn[1];Za(bt,cb,Xi-Yn[0]*qy,$r?Fi-.05:0,ks-Yn[2]*qy,1.5*Hi,1,1.15*Hi)}),xe.forEach((ie,jt)=>{ie.count=pm[jt],ie.instanceMatrix.needsUpdate=!0}),bt.count=Jr,at.count=gm,Ht.count=zy,un.count=By,un.instanceMatrix.needsUpdate=Ht.instanceMatrix.needsUpdate=at.instanceMatrix.needsUpdate=bt.instanceMatrix.needsUpdate=!0,a.puffT-=b,a.puffT<=0&&!ae&&!$r&&A.wet>.35&&!a.wet&&a.speed>3&&a.y<.1&&ye<0){a.puffT=.11-.07*Ui(1,Zt(a.drift)*4),a.side=!a.side;let ie=a.side?1:-1;mt.drops(Ln.set(fo+ie*1,.12,Yr+1.7*a.f),1,.9,!0)}if(a.puffT<=0&&Ny&&!a.wet&&a.speed>1&&a.y<.1&&ye<0){a.puffT=(bi?.14:.34)/a.speed,a.side=!a.side;let ie=tn.find(jt=>jt.t>=jt.life);if(ie){let jt=a.side?1:-1,Kn=ps(a.yaw-a.spin),Bi=Xt(a.yaw-a.spin),Zr=jt*.98,Xi=1.75+Ni()*.3;Object.assign(ie,{t:0,life:.75+Ni()*.5,x:fo+Zr*Kn-Xi*Bi,y:.16,z:Yr+Xi*Kn+Zr*Bi,vx:jt*(.9+Ni()*1.9)+a.vo*.4,vy:.5+Ni()*1,vz:-a.speed*Xf*.8,size:.3+Ni()*.32,r:Ni()*6})}}Jr=0,tn.forEach(ie=>{if(ie.t+=b,ie.t>=ie.life)return;let jt=Jr++,Kn=ie.t/ie.life,Bi=ie.size*Ui(1,Kn*5)*(.45+Kn*1.5)*Ui(1,(1-Kn)*2.2);ie.vz*=Nc(-1.5*b),ie.vx*=Nc(-1.2*b),ie.x+=ie.vx*b,ie.y+=ie.vy*b,ie.z+=ie.vz*b,Za(Be,jt,ie.x,ie.y,ie.z,Bi,Bi*.86,Bi,ie.r+Kn*1.5,ie.r,Kn)}),Be.count=Jr,Be.instanceMatrix.needsUpdate=!0,Jr=0,Kt.forEach(ie=>{if(ie.t+=b,ie.t>=ie.life)return;let jt=Jr++;ie.vy-=9*pe*b,ie.x+=ie.vx*b,ie.y+=ie.vy*b,ie.z+=ie.vz*b;let Kn=ie.size*Ui(1,(1-ie.t/ie.life)*3);Za(Ee,jt,ie.x,ie.y,ie.z,Kn*1.25,Kn*(.75+jt%3*.15),Kn,ie.t*7,ie.t*5,jt)}),Ee.count=Jr,Ee.instanceMatrix.needsUpdate=!0,Jr=0,bn.forEach(ie=>{if(ie.t+=b,ie.t>=ie.life||ie.y<(a.river?.16:0)){ie.t=9;return}let jt=Jr++;ie.vy-=12*b,ie.x+=ie.vx*b,ie.y+=ie.vy*b,ie.z+=ie.vz*b;let Kn=ie.size*Ui(1,(1-ie.t/ie.life)*3);Za(Ot,jt,ie.x,ie.y,ie.z,Kn,Kn*1.25,Kn,ie.t*4,0,0)}),Ot.count=Jr,Ot.instanceMatrix.needsUpdate=!0,$r&&Uc(b,ai,eh,Qu,Ka,An,os,G);let ym=Sn.step(b,ai);if(ym&&!a.wet&&G&&Sl(),a.wet=ym&&!(N.up&&a.y>.6),ym&&a.speed>1&&(a.sprayT=(a.sprayT||0)-b)<0){a.sprayT=.045,a.side=!a.side;let ie=a.side?1:-1;mt.drops(Ln.set(fo+ie*1.05,.15,Yr+(Ni()-.4)*3),1,1.8)}let nb=(a.place!==2?1:G?.55:0)*Pl(a.f*(_n(a.s+16*a.f)-_n(a.s)),16);a.camYaw+=(nb-a.camYaw)*Ss(3,b),a.view+=((G?1:0)-a.view)*Ss(2.6,b),Zt(a.view-(G?1:0))<.002&&(a.view=G?1:0);let cr=a.view,kl=In(ke.c.tall||0,1.25*Qi(N.k)),nh=ke.c.sky?1-cr:0,ib=Gn(Di+.86-.36*nh+(a.place===2?0:.1*Xt(ai*.25)),0,cr),sb=Gn(10.4+2.6*kl+11.5*nh,9.3+2.4*kl+1.1*In(0,ke.back-2.95),cr)+Xt(cr*Di)*2.5,rb=Gn(2.3+.5*kl+3.2*nh,4.7+2.1*kl,cr),ob=Gn(1,Bn,cr),Hy=(a.run-rs.at)*a.f,ab=G&&a.place===3&&dt.lane===1?Qi((Hy+14)/10)*Qi((32-Hy)/9):0,xm=_n(a.s)+ob*a.o*it,ih=a.camYaw-a.look,Vy=ih+ib;a.tug=(a.tug||0)+((["chest","open","end","leap","gone"].includes(a.stage)&&G?.22:1)-(a.tug||0))*Ss(1.6,b);let vm=sb+($r?a.river.back*Gn(.22,a.tug,cr)*(1-Xt(a.look)**2):0)+1.5*In(gi.k,.7*Qi((a.speed-15)/9))*cr;i.position.set(xm-Xt(Vy)*vm,rb+.8*Xt(a.look)**2-($r?((2.2+a.river.up)*$_(a.run-vm*ps(ih)*cr)-a.river.up*a.tug)*cr:Sn.low()*Gn(.7,2,ke.c.tall||0))-ab*2.1*kl,Yr+ps(Vy)*vm);let Wy=Gn(0,$r?4.4:7,cr);if(lr.set(xm+Xt(ih)*Wy,Gn(.1+1.1*kl+1.5*nh,1.15+.3*kl,cr),Yr-ps(ih)*Wy),ae){let ie=Qi(a.zoom),jt=ih,Kn=Gn(1.5,ae.back+7*In(gi.k,0),ie),Bi=Gn(16,24,ie),Zr=Gn(_n(a.s)+a.o*it,xm,ie);i.position.set(Zr-Xt(jt)*Kn,a.alt+Gn(13.5,ae.up,ie)+7*Xt(ie*Di)+2*Xt(a.look)**2,Yr+ps(jt)*Kn),lr.set(Zr+Xt(jt)*Bi,a.alt+Gn(7,-2.5,ie),Yr-ps(jt)*Bi)}i.lookAt(lr);let _m=G&&Sn.camera(by,wy);if(a.peek+=((_m?1:0)-a.peek)*Ss(Sn.cutting?6:_m?2.6:3.2,b),!_m&&a.peek<.003&&(a.peek=0),a.peek>0){let ie=a.peek*a.peek*(3-2*a.peek);i.position.lerp(by,ie),lr.lerp(wy,ie)}if(a.place===2&&!ae&&(a.quake=In(0,a.quake-b*1.6),i.position.y+=$h(i.position.z)+.1*a.quake*Xt(ai*38),lr.y+=$h(lr.z)+.55*cr*(1-a.peek)),a.place===3&&!ae){let ie=er(fo,Yr),jt=er(i.position.x,i.position.z);i.position.y+=Gn(In(Gn(ie,jt,.45),jt-1.4),ie,a.peek),lr.y+=Gn(Gn(ie,er(lr.x,lr.z),.5),ie,a.peek)+1.1*Sn.gaze(b)*(1-a.peek)}if(N.up&&a.y>0&&!An&&(i.position.y+=.5*a.y*(1-a.peek),lr.y+=.62*a.y*(1-a.peek)),N.quake>0&&(N.quake=In(0,N.quake-b*2.6),i.position.y+=.16*N.quake*Xt(ai*40)),cr<1){let ie=lr.x-i.position.x,jt=lr.z-i.position.z,Kn=Dc(ie,jt),Bi=(1.15+1.7*nh)*(1-cr);lr.x+=jt/Kn*Bi,lr.z-=ie/Kn*Bi}i.lookAt(lr),i.updateMatrixWorld(),ae&&(pt.uUnder.value=(a.place===2?1.2:.85)*Wv(i.position.y),pt.uHigh.value=In(0,i.position.y-10));let Zf=on("hint"),Kf=G&&Sn.hint(Ln);Kf&&(Ln.y+=Jh(Ln.x,Ln.z,i.position),Ln.project(i),Zf.style.transform=`translate(${((Ln.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Ln.y)/2*innerHeight).toFixed(1)}px)`),Kf!==Zf.on&&(Zf.on=Kf,Zf.style.display=Kf?"block":"none");let lb=a.mode==="collect",jf=Z&&Tt.robot===1&&Yu()||G&&lb&&a.stage==="go"&&a.f>0&&!bi&&ct.t<0&&(Sn.hungry||(a.tally.high||0)<5&&qe.some(ie=>!ie.gone&&ve(ie)&&ie.fly<0&&se(ie)>(ae?6:-1)&&se(ie)<(ae?34:9)&&O(ie)&&Zt(Pt(ie)-fo)<4.2*it)),Qf=on("tap");jf&&(mt.mateHead(Ln),Ln.y+=Tn(Ln.x,Ln.z),Ln.project(i),Qf.style.transform=`translate(${((Ln.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Ln.y)/2*innerHeight).toFixed(1)}px)`),jf!==Qf.on&&(Qf.on=jf,Qf.className=jf?"on":"");let bm=Z&&Yu();bm!==N.shown&&(N.shown=bm,document.body.classList.toggle("botready",bm));let wm=G&&a.stage==="go"&&a.run<pi()&&!Sn.cutting&&!Sn.tied&&(a.f<0||bi||a.run>14&&Ri());wm!==a.able&&(a.able=wm,document.body.classList.toggle("turnable",wm)),M.update(a.s,i.position,ai,!G,a.back),$r&&Gu.step(si,G,si-a.run<300),A.step(b),Ep(G&&ye<0&&!!ke.c.engine&&!N.up,Zn(Zt(a.vo)/8+(vt>1?.7*Ui(1,a.speed/26):0),0,1),ke.c.engine),Up(ke.c.voice,G&&Op(ke.c.voice)&&a.stage==="go"&&a.siren>0?.85:0)}let J_=function(){this.array=null};for(let b of E)b.root.traverse(G=>{if(G.geometry&&G.geometry.boundingSphere)for(let Z of[...Object.values(G.geometry.attributes),G.geometry.index])Z&&Z.onUpload(J_)});n.addEventListener("webglcontextlost",()=>location.reload()),Tt.car!=="ute"&&Tt.car!=="dino"&&await Ye.load(Tt.car).catch(()=>{Tt.car="ute"});for(let b of E)b.showAll(!0);Me(Re),Rt.colour([24,154,148]),Ce.visible=!0,Mt.show(Hr.map(b=>b.id)),Oc(.016),C.forEach(b=>{b.g.visible=!0}),le.visible=Ye.shade.visible=ce.visible=Pe.root.visible=De.visible=ge.visible=Ce.visible=oe.visible=!0,W.showAll(!0),Sn.showAll(!0),A.showAll(!0);for(let b of[at,Ht,bt,...xe,Be,Ee,Ot])b.count=1;e.compile(t,i),e.render(t,i),xy(0),Ci.step(.016),w.visible=!0,e.compile(Ci.scene,Ci.camera),Ci.paint(),Ci.close(),Ir.dispose(),Ir=null,A.showAll(!1),Ye.shade.visible=ce.visible=Pe.root.visible=De.visible=ge.visible=!1,W.showAll(!1),Me(Ne(Tt.car)),Ce.visible=oe.visible=!1,z(),yn(0),Pn(0,!0),Oc(.016);for(let b of E)b.showAll(!1);Sn.showAll(!1),Dt(Tt.place),a.camYaw=Us(a.s),Sn.fresh(),W.fresh(!!a.river),A.force("sun"),Oc(.016),Jt(),document.body.className="title",on("loading").remove();let cm=performance.now(),Ty=0;window.ASSETS||fetch(I_("people.bin")).then(b=>b.ok?b.arrayBuffer():Promise.reject(b.status)).then(b=>{X=g1(Zh(b)),Ci.redress()}).catch(()=>{});function Ay(b){requestAnimationFrame(Ay);let G=Zn((b-cm)/1e3,.001,.05);cm=b;let Z=performance.now();fa.sound=_1(G),fa.tick(b,Ty),ot.on?qu(G):Ci.S.on?(qu(G),Ci.step(G),Ci.paint()):(a.paused?qu(G):Oc(G),e.render(t,i)),Ty=performance.now()-Z}requestAnimationFrame(Ay);let Ry=e.getContext(),Cy=Ry.getExtension("WEBGL_debug_renderer_info"),Iy=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);j=`${Iy?"Chromium "+Iy[1]:"browser ?"} \xB7 ${Cy?Ry.getParameter(Cy.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,me(),window.__game={jets:gi,fire:$u,yard:ot,pad:qu,bot:Pe,B:N,canStand:Yu,noRoom:Xu,standUp:qf,foldUp:Gf,robotPress:My,tailKey:ge,flyKey:De,fork:dt,gap:Jn,mid:li,laneX:Kl,hillAt:er,split:zt,wool:oe,coinX:Pt,layCoins:Se,heave:$h,ute:w,roadX:_n,settle:Dt,lands:E,mount:Me,ride:Rt,garage:Ye,bring:rt,quick:Ne,get car(){return ke},pal:W,treats:Ie,toys:Mt,spring:ct,tap:wn,turnRound:Hs,grabCoin:Le,coinS:pn,ahead:se,full:et,gift:Ce,about:me,get riding(){return ee},G:a,coins:qe,renderer:e,stats:fa,ptr:Et,camera:i,step:Oc,scene:t,level:Sn,go:Nt,act:mt,choose:he,stick:st,builder:Ci,saved:Tt,dress:z,buddy:ue,driver:St,weather:A},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(b=>b.json()).then(({version:b})=>{b!==41&&new URLSearchParams(location.search).get("v")!==String(b)&&location.replace(`?v=${b}`)}).catch(()=>{})}CA().catch(n=>{dy(n&&n.message||n),on("loading")&&window.stuck()});})();
