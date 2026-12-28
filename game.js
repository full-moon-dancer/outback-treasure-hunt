/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var N_=Object.defineProperty;var U_=(n,e)=>{for(var t in e)N_(n,t,{get:e[t],enumerable:!0})};var Q1=0,zp=1,ex=2;var Tu=1,tx=2,uc=3,sa=0,us=1,eo=2,Xa=0,hc=1,Bp=2,Hp=3,Vp=4,id=5;var Ya=100,nx=101,ix=102,sx=103,rx=104,Au=200,sd=201,rd=202,ox=203,Wp=204,Gp=205,ax=206,lx=207,cx=208,ux=209,hx=210,fx=211,dx=212,px=213,mx=214,Mf=0,Ef=1,Tf=2,nc=3,Af=4,Rf=5,Cf=6,If=7,qp=0,gx=1,xx=2,to=0,Xp=1,Yp=2,$p=3,Jp=4,Zp=5,Kp=6,jp=7;var Qp=300,To=301,ra=302,Ru=303,Cu=304,Qo=1e3,Jr=1001,Pf=1002,vi=1003,od=1004;var em=1005;var Pi=1006,yx=1007;var br=1008;var ar=1009,tm=1010,nm=1011,fc=1012,ad=1013,Or=1014,lr=1015,kr=1016,ld=1017,cd=1018,$a=1020,im=35902,sm=35899,rm=1021,om=1022,Ds=1023,Kr=1026,no=1027,dc=1028,ud=1029,oa=1030,hd=1031;var fd=1033,Iu=33776,Pu=33777,Lu=33778,Du=33779,dd=35840,pd=35841,md=35842,gd=35843,xd=36196,yd=37492,vd=37496,_d=37488,bd=37489,Nu=37490,Sd=37491,wd=37808,Md=37809,Ed=37810,Td=37811,Ad=37812,Rd=37813,Cd=37814,Id=37815,Pd=37816,Ld=37817,Dd=37818,Nd=37819,Ud=37820,Fd=37821,Od=36492,kd=36494,zd=36495,Bd=36283,Hd=36284,Uu=36285,Vd=36286;var lu=2300,Lf=2301,bf=2302,Dp=2303,Np=2400,Up=2401,Fp=2402;var vx=3200;var am=0,_x=1,Ao="",sr="srgb",Ha="srgb-linear",cu="linear",ui="srgb";var Sf=7680;var bx=519,Sx=512,wx=513,Mx=514,lm=515,Ex=516,Tx=517,cm=518,um=519,Ax=35044,Ja=35048;var hm="300 es",vr=2e3,uu=2001;function F_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var O_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(O_.Float16Array=Float16Array);function k_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ic(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rx(){let n=ic("canvas");return n.style.display="block",n}var T1={},sc=null;function fm(...n){let e="THREE."+n.shift();sc?sc("log",e,...n):console.log(e,...n)}function Cx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function yn(...n){n=Cx(n);let e="THREE."+n.shift();if(sc)sc("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function xn(...n){n=Cx(n);let e="THREE."+n.shift();if(sc)sc("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Zr(...n){let e=n.join(" ");e in T1||(T1[e]=!0,yn(...n))}function Ix(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Px={[Mf]:Mf,[Tf]:Cf,[Af]:Af,[nc]:Rf,[Ef]:Ef,[Cf]:Tf,[If]:If,[Rf]:nc},jr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},vs=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var up=Math.PI/180,Df=180/Math.PI;function Fu(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vs[n&255]+vs[n>>8&255]+vs[n>>16&255]+vs[n>>24&255]+"-"+vs[e&255]+vs[e>>8&255]+"-"+vs[e>>16&15|64]+vs[e>>24&255]+"-"+vs[t&63|128]+vs[t>>8&255]+"-"+vs[t>>16&255]+vs[t>>24&255]+vs[i&255]+vs[i>>8&255]+vs[i>>16&255]+vs[i>>24&255]).toLowerCase()}function Vn(n,e,t){return Math.max(e,Math.min(t,n))}function z_(n,e){return(n%e+e)%e}function hp(n,e,t){return(1-t)*n+t*e}function Wd(n){return Math.pow(2,Math.floor(Math.log2(n)))}function dm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function B_(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=dm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function H_(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=dm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ym=class ym{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Vn(this.x,e.x,t.x),this.y=Vn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Vn(this.x,e,t),this.y=Vn(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ym.prototype.isVector2=!0;var Cn=ym,ii=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let a=i[s+0],c=i[s+1],g=i[s+2],m=i[s+3],f=r[o+0],x=r[o+1],_=r[o+2],T=r[o+3];if(m!==T||a!==f||c!==x||g!==_){let d=a*f+c*x+g*_+m*T;d<0&&(f=-f,x=-x,_=-_,T=-T,d=-d);let u=1-l;if(d<.9995){let y=Math.acos(d),v=Math.sin(y);u=Math.sin(u*y)/v,l=Math.sin(l*y)/v,a=a*u+f*l,c=c*u+x*l,g=g*u+_*l,m=m*u+T*l}else{a=a*u+f*l,c=c*u+x*l,g=g*u+_*l,m=m*u+T*l;let y=1/Math.sqrt(a*a+c*c+g*g+m*m);a*=y,c*=y,g*=y,m*=y}}e[t]=a,e[t+1]=c,e[t+2]=g,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,o){let l=i[s],a=i[s+1],c=i[s+2],g=i[s+3],m=r[o],f=r[o+1],x=r[o+2],_=r[o+3];return e[t]=l*_+g*m+a*x-c*f,e[t+1]=a*_+g*f+c*m-l*x,e[t+2]=c*_+g*x+l*f-a*m,e[t+3]=g*_-l*m-a*f-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(i/2),g=l(s/2),m=l(r/2),f=a(i/2),x=a(s/2),_=a(r/2);switch(o){case"XYZ":this._x=f*g*m+c*x*_,this._y=c*x*m-f*g*_,this._z=c*g*_+f*x*m,this._w=c*g*m-f*x*_;break;case"YXZ":this._x=f*g*m+c*x*_,this._y=c*x*m-f*g*_,this._z=c*g*_-f*x*m,this._w=c*g*m+f*x*_;break;case"ZXY":this._x=f*g*m-c*x*_,this._y=c*x*m+f*g*_,this._z=c*g*_+f*x*m,this._w=c*g*m-f*x*_;break;case"ZYX":this._x=f*g*m-c*x*_,this._y=c*x*m+f*g*_,this._z=c*g*_-f*x*m,this._w=c*g*m+f*x*_;break;case"YZX":this._x=f*g*m+c*x*_,this._y=c*x*m+f*g*_,this._z=c*g*_-f*x*m,this._w=c*g*m-f*x*_;break;case"XZY":this._x=f*g*m-c*x*_,this._y=c*x*m-f*g*_,this._z=c*g*_+f*x*m,this._w=c*g*m+f*x*_;break;default:yn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],g=t[6],m=t[10],f=i+l+m;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(g-a)*x,this._y=(r-c)*x,this._z=(o-s)*x}else if(i>l&&i>m){let x=2*Math.sqrt(1+i-l-m);this._w=(g-a)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+c)/x}else if(l>m){let x=2*Math.sqrt(1+l-i-m);this._w=(r-c)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(a+g)/x}else{let x=2*Math.sqrt(1+m-i-l);this._w=(o-s)/x,this._x=(r+c)/x,this._y=(a+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,g=t._w;return this._x=i*g+o*l+s*c-r*a,this._y=s*g+o*a+r*l-i*c,this._z=r*g+o*c+i*a-s*l,this._w=o*g-i*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),g=Math.sin(c);a=Math.sin(a*c)/g,t=Math.sin(t*c)/g,this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vm=class vm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(A1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(A1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*i),g=2*(l*t-r*s),m=2*(r*i-o*t);return this.x=t+a*c+o*m-l*g,this.y=i+a*g+l*c-r*m,this.z=s+a*m+r*g-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Vn(this.x,e.x,t.x),this.y=Vn(this.y,e.y,t.y),this.z=Vn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Vn(this.x,e,t),this.y=Vn(this.y,e,t),this.z=Vn(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-i*a,this.z=i*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fp.copy(this).projectOnVector(e),this.sub(fp)}reflect(e){return this.sub(fp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vm.prototype.isVector3=!0;var fe=vm,fp=new fe,A1=new ii,_m=class _m{constructor(e,t,i,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,c)}set(e,t,i,s,r,o,l,a,c){let g=this.elements;return g[0]=e,g[1]=s,g[2]=l,g[3]=t,g[4]=r,g[5]=a,g[6]=i,g[7]=o,g[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],a=i[6],c=i[1],g=i[4],m=i[7],f=i[2],x=i[5],_=i[8],T=s[0],d=s[3],u=s[6],y=s[1],v=s[4],w=s[7],A=s[2],S=s[5],p=s[8];return r[0]=o*T+l*y+a*A,r[3]=o*d+l*v+a*S,r[6]=o*u+l*w+a*p,r[1]=c*T+g*y+m*A,r[4]=c*d+g*v+m*S,r[7]=c*u+g*w+m*p,r[2]=f*T+x*y+_*A,r[5]=f*d+x*v+_*S,r[8]=f*u+x*w+_*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],g=e[8];return t*o*g-t*l*c-i*r*g+i*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],g=e[8],m=g*o-l*c,f=l*a-g*r,x=c*r-o*a,_=t*m+i*f+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=m*T,e[1]=(s*c-g*i)*T,e[2]=(l*i-s*o)*T,e[3]=f*T,e[4]=(g*t-s*a)*T,e[5]=(s*r-l*t)*T,e[6]=x*T,e[7]=(i*a-c*t)*T,e[8]=(o*t-i*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(i*a,i*c,-i*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return Zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dp.makeScale(e,t)),this}rotate(e){return Zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dp.makeRotation(-e)),this}translate(e,t){return Zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_m.prototype.isMatrix3=!0;var _n=_m,dp=new _n,R1=new _n().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C1=new _n().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V_(){let n={enabled:!0,workingColorSpace:Ha,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ui&&(s.r=Mo(s.r),s.g=Mo(s.g),s.b=Mo(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ui&&(s.r=tc(s.r),s.g=tc(s.g),s.b=tc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ao?cu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ha]:{primaries:e,whitePoint:i,transfer:cu,toXYZ:R1,fromXYZ:C1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sr},outputColorSpaceConfig:{drawingBufferColorSpace:sr}},[sr]:{primaries:e,whitePoint:i,transfer:ui,toXYZ:R1,fromXYZ:C1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sr}}}),n}var Hn=V_();function Mo(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bl,Nf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bl===void 0&&(Bl=ic("canvas")),Bl.width=e.width,Bl.height=e.height;let s=Bl.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Bl}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ic("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mo(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mo(t[i]/255)*255):t[i]=Mo(t[i]);return{data:t,width:e.width,height:e.height}}else return yn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},W_=0,rc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=Fu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(pp(s[o].image)):r.push(pp(s[o]))}else r=pp(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function pp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(yn("Texture: Unable to serialize Texture."),{})}var G_=0,mp=new fe,Ps=class n extends jr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Jr,s=Jr,r=Pi,o=br,l=Ds,a=ar,c=n.DEFAULT_ANISOTROPY,g=Ao){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=Fu(),this.name="",this.source=new rc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Cn(0,0),this.repeat=new Cn(1,1),this.center=new Cn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _n,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mp).x}get height(){return this.source.getSize(mp).y}get depth(){return this.source.getSize(mp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){yn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){yn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qo:e.x=e.x-Math.floor(e.x);break;case Jr:e.x=e.x<0?0:1;break;case Pf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qo:e.y=e.y-Math.floor(e.y);break;case Jr:e.y=e.y<0?0:1;break;case Pf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ps.DEFAULT_IMAGE=null;Ps.DEFAULT_MAPPING=Qp;Ps.DEFAULT_ANISOTROPY=1;var bm=class bm{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Vn(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,c=a[0],g=a[4],m=a[8],f=a[1],x=a[5],_=a[9],T=a[2],d=a[6],u=a[10];if(Math.abs(g-f)<.01&&Math.abs(m-T)<.01&&Math.abs(_-d)<.01){if(Math.abs(g+f)<.1&&Math.abs(m+T)<.1&&Math.abs(_+d)<.1&&Math.abs(c+x+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,w=(x+1)/2,A=(u+1)/2,S=(g+f)/4,p=(m+T)/4,b=(_+d)/4;return v>w&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=p/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=S/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=p/r,s=b/r),this.set(i,s,r,t),this}let y=Math.sqrt((d-_)*(d-_)+(m-T)*(m-T)+(f-g)*(f-g));return Math.abs(y)<.001&&(y=1),this.x=(d-_)/y,this.y=(m-T)/y,this.z=(f-g)/y,this.w=Math.acos((c+x+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Vn(this.x,e.x,t.x),this.y=Vn(this.y,e.y,t.y),this.z=Vn(this.z,e.z,t.z),this.w=Vn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Vn(this.x,e,t),this.y=Vn(this.y,e,t),this.z=Vn(this.z,e,t),this.w=Vn(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bm.prototype.isVector4=!0;var gi=bm,Uf=class extends jr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gi(0,0,e,t),this.scissorTest=!1,this.viewport=new gi(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ps({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ls=class extends Uf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},hu=class extends Ps{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vi,this.minFilter=vi,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ff=class extends Ps{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vi,this.minFilter=vi,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nd=class nd{constructor(e,t,i,s,r,o,l,a,c,g,m,f,x,_,T,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,c,g,m,f,x,_,T,d)}set(e,t,i,s,r,o,l,a,c,g,m,f,x,_,T,d){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=l,u[13]=a,u[2]=c,u[6]=g,u[10]=m,u[14]=f,u[3]=x,u[7]=_,u[11]=T,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nd().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Hl.setFromMatrixColumn(e,0).length(),r=1/Hl.setFromMatrixColumn(e,1).length(),o=1/Hl.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(s),c=Math.sin(s),g=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let f=o*g,x=o*m,_=l*g,T=l*m;t[0]=a*g,t[4]=-a*m,t[8]=c,t[1]=x+_*c,t[5]=f-T*c,t[9]=-l*a,t[2]=T-f*c,t[6]=_+x*c,t[10]=o*a}else if(e.order==="YXZ"){let f=a*g,x=a*m,_=c*g,T=c*m;t[0]=f+T*l,t[4]=_*l-x,t[8]=o*c,t[1]=o*m,t[5]=o*g,t[9]=-l,t[2]=x*l-_,t[6]=T+f*l,t[10]=o*a}else if(e.order==="ZXY"){let f=a*g,x=a*m,_=c*g,T=c*m;t[0]=f-T*l,t[4]=-o*m,t[8]=_+x*l,t[1]=x+_*l,t[5]=o*g,t[9]=T-f*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let f=o*g,x=o*m,_=l*g,T=l*m;t[0]=a*g,t[4]=_*c-x,t[8]=f*c+T,t[1]=a*m,t[5]=T*c+f,t[9]=x*c-_,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let f=o*a,x=o*c,_=l*a,T=l*c;t[0]=a*g,t[4]=T-f*m,t[8]=_*m+x,t[1]=m,t[5]=o*g,t[9]=-l*g,t[2]=-c*g,t[6]=x*m+_,t[10]=f-T*m}else if(e.order==="XZY"){let f=o*a,x=o*c,_=l*a,T=l*c;t[0]=a*g,t[4]=-m,t[8]=c*g,t[1]=f*m+T,t[5]=o*g,t[9]=x*m-_,t[2]=_*m-x,t[6]=l*g,t[10]=T*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q_,e,X_)}lookAt(e,t,i){let s=this.elements;return nr.subVectors(e,t),nr.lengthSq()===0&&(nr.z=1),nr.normalize(),Jo.crossVectors(i,nr),Jo.lengthSq()===0&&(Math.abs(i.z)===1?nr.x+=1e-4:nr.z+=1e-4,nr.normalize(),Jo.crossVectors(i,nr)),Jo.normalize(),$h.crossVectors(nr,Jo),s[0]=Jo.x,s[4]=$h.x,s[8]=nr.x,s[1]=Jo.y,s[5]=$h.y,s[9]=nr.y,s[2]=Jo.z,s[6]=$h.z,s[10]=nr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],a=i[8],c=i[12],g=i[1],m=i[5],f=i[9],x=i[13],_=i[2],T=i[6],d=i[10],u=i[14],y=i[3],v=i[7],w=i[11],A=i[15],S=s[0],p=s[4],b=s[8],C=s[12],R=s[1],P=s[5],z=s[9],L=s[13],H=s[2],F=s[6],k=s[10],M=s[14],V=s[3],O=s[7],U=s[11],J=s[15];return r[0]=o*S+l*R+a*H+c*V,r[4]=o*p+l*P+a*F+c*O,r[8]=o*b+l*z+a*k+c*U,r[12]=o*C+l*L+a*M+c*J,r[1]=g*S+m*R+f*H+x*V,r[5]=g*p+m*P+f*F+x*O,r[9]=g*b+m*z+f*k+x*U,r[13]=g*C+m*L+f*M+x*J,r[2]=_*S+T*R+d*H+u*V,r[6]=_*p+T*P+d*F+u*O,r[10]=_*b+T*z+d*k+u*U,r[14]=_*C+T*L+d*M+u*J,r[3]=y*S+v*R+w*H+A*V,r[7]=y*p+v*P+w*F+A*O,r[11]=y*b+v*z+w*k+A*U,r[15]=y*C+v*L+w*M+A*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],g=e[2],m=e[6],f=e[10],x=e[14],_=e[3],T=e[7],d=e[11],u=e[15],y=a*x-c*f,v=l*x-c*m,w=l*f-a*m,A=o*x-c*g,S=o*f-a*g,p=o*m-l*g;return t*(T*y-d*v+u*w)-i*(_*y-d*A+u*S)+s*(_*v-T*A+u*p)-r*(_*w-T*S+d*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],g=e[10];return t*(o*g-l*c)-i*(r*g-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],g=e[8],m=e[9],f=e[10],x=e[11],_=e[12],T=e[13],d=e[14],u=e[15],y=t*l-i*o,v=t*a-s*o,w=t*c-r*o,A=i*a-s*l,S=i*c-r*l,p=s*c-r*a,b=g*T-m*_,C=g*d-f*_,R=g*u-x*_,P=m*d-f*T,z=m*u-x*T,L=f*u-x*d,H=y*L-v*z+w*P+A*R-S*C+p*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/H;return e[0]=(l*L-a*z+c*P)*F,e[1]=(s*z-i*L-r*P)*F,e[2]=(T*p-d*S+u*A)*F,e[3]=(f*S-m*p-x*A)*F,e[4]=(a*R-o*L-c*C)*F,e[5]=(t*L-s*R+r*C)*F,e[6]=(d*w-_*p-u*v)*F,e[7]=(g*p-f*w+x*v)*F,e[8]=(o*z-l*R+c*b)*F,e[9]=(i*R-t*z-r*b)*F,e[10]=(_*S-T*w+u*y)*F,e[11]=(m*w-g*S-x*y)*F,e[12]=(l*C-o*P-a*b)*F,e[13]=(t*P-i*C+s*b)*F,e[14]=(T*v-_*A-d*y)*F,e[15]=(g*A-m*v+f*y)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,a=e.z,c=r*o,g=r*l;return this.set(c*o+i,c*l-s*a,c*a+s*l,0,c*l+s*a,g*l+i,g*a-s*o,0,c*a-s*l,g*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,g=o+o,m=l+l,f=r*c,x=r*g,_=r*m,T=o*g,d=o*m,u=l*m,y=a*c,v=a*g,w=a*m,A=i.x,S=i.y,p=i.z;return s[0]=(1-(T+u))*A,s[1]=(x+w)*A,s[2]=(_-v)*A,s[3]=0,s[4]=(x-w)*S,s[5]=(1-(f+u))*S,s[6]=(d+y)*S,s[7]=0,s[8]=(_+v)*p,s[9]=(d-y)*p,s[10]=(1-(f+T))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Hl.set(s[0],s[1],s[2]).length(),l=Hl.set(s[4],s[5],s[6]).length(),a=Hl.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Lr.copy(this);let c=1/o,g=1/l,m=1/a;return Lr.elements[0]*=c,Lr.elements[1]*=c,Lr.elements[2]*=c,Lr.elements[4]*=g,Lr.elements[5]*=g,Lr.elements[6]*=g,Lr.elements[8]*=m,Lr.elements[9]*=m,Lr.elements[10]*=m,t.setFromRotationMatrix(Lr),i.x=o,i.y=l,i.z=a,this}makePerspective(e,t,i,s,r,o,l=vr,a=!1){let c=this.elements,g=2*r/(t-e),m=2*r/(i-s),f=(t+e)/(t-e),x=(i+s)/(i-s),_,T;if(a)_=r/(o-r),T=o*r/(o-r);else if(l===vr)_=-(o+r)/(o-r),T=-2*o*r/(o-r);else if(l===uu)_=-o/(o-r),T=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=g,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=vr,a=!1){let c=this.elements,g=2/(t-e),m=2/(i-s),f=-(t+e)/(t-e),x=-(i+s)/(i-s),_,T;if(a)_=1/(o-r),T=o/(o-r);else if(l===vr)_=-2/(o-r),T=-(o+r)/(o-r);else if(l===uu)_=-1/(o-r),T=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=g,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};nd.prototype.isMatrix4=!0;var En=nd,Hl=new fe,Lr=new En,q_=new fe(0,0,0),X_=new fe(1,1,1),Jo=new fe,$h=new fe,nr=new fe,I1=new En,P1=new ii,Zi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],g=s[9],m=s[2],f=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Vn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Vn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-g,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-Vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-g,x),this._y=0);break;default:yn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return I1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(I1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return P1.setFromEuler(this),this.setFromQuaternion(P1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var fu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Y_=0,L1=new fe,Vl=new ii,vo=new En,Jh=new fe,nu=new fe,$_=new fe,J_=new ii,D1=new fe(1,0,0),N1=new fe(0,1,0),U1=new fe(0,0,1),F1={type:"added"},Z_={type:"removed"},Wl={type:"childadded",child:null},gp={type:"childremoved",child:null},xp=!0,yp=!0,_r=class n extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=Fu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new fe,t=new Zi,i=new ii,s=new fe(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new En},normalMatrix:{value:new _n}}),this.matrix=new En,this.matrixWorld=new En,this.matrixAutoUpdate=xp,this.matrixWorldAutoUpdate=yp,this.matrixWorldNeedsUpdate=!1,this.layers=new fu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vl.setFromAxisAngle(e,t),this.quaternion.multiply(Vl),this}rotateOnWorldAxis(e,t){return Vl.setFromAxisAngle(e,t),this.quaternion.premultiply(Vl),this}rotateX(e){return this.rotateOnAxis(D1,e)}rotateY(e){return this.rotateOnAxis(N1,e)}rotateZ(e){return this.rotateOnAxis(U1,e)}translateOnAxis(e,t){return L1.copy(e).applyQuaternion(this.quaternion),this.position.add(L1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(D1,e)}translateY(e){return this.translateOnAxis(N1,e)}translateZ(e){return this.translateOnAxis(U1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vo.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Jh.copy(e):Jh.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),nu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vo.lookAt(nu,Jh,this.up):vo.lookAt(Jh,nu,this.up),this.quaternion.setFromRotationMatrix(vo),s&&(vo.extractRotation(s.matrixWorld),Vl.setFromRotationMatrix(vo),this.quaternion.premultiply(Vl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(F1),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null):xn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Z_),gp.child=e,this.dispatchEvent(gp),gp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vo.multiply(e.parent.matrixWorld)),e.applyMatrix4(vo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(F1),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nu,e,$_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nu,J_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,g=a.length;c<g;c++){let m=a[c];r(e.shapes,m)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),g=o(e.images),m=o(e.shapes),f=o(e.skeletons),x=o(e.animations),_=o(e.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),c.length>0&&(i.textures=c),g.length>0&&(i.images=g),m.length>0&&(i.shapes=m),f.length>0&&(i.skeletons=f),x.length>0&&(i.animations=x),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(l){let a=[];for(let c in l){let g=l[c];delete g.metadata,a.push(g)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yp=e}};_r.DEFAULT_UP=new fe(0,1,0);var At=class extends _r{constructor(){super(),this.isGroup=!0,this.type="Group"}},K_={type:"move"},oc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new fe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new fe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new fe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new fe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let T of e.hand.values()){let d=t.getJointPose(T,i),u=this._getHandJoint(c,T);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let g=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=g.position.distanceTo(m.position),x=.02,_=.005;c.inputState.pinching&&f>x+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=x-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(K_)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function vp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Qn=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Hn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Hn.workingColorSpace){return this.r=e,this.g=t,this.b=i,Hn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Hn.workingColorSpace){if(e=z_(e,1),t=Vn(t,0,1),i=Vn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=vp(o,r,e+1/3),this.g=vp(o,r,e),this.b=vp(o,r,e-1/3)}return Hn.colorSpaceToWorking(this,s),this}setStyle(e,t=sr){function i(r){r!==void 0&&parseFloat(r)<1&&yn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:yn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);yn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sr){let i=Lx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):yn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}copyLinearToSRGB(e){return this.r=tc(e.r),this.g=tc(e.g),this.b=tc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sr){return Hn.workingToColorSpace(_s.copy(this),e),Math.round(Vn(_s.r*255,0,255))*65536+Math.round(Vn(_s.g*255,0,255))*256+Math.round(Vn(_s.b*255,0,255))}getHexString(e=sr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Hn.workingColorSpace){Hn.workingToColorSpace(_s.copy(this),t);let i=_s.r,s=_s.g,r=_s.b,o=Math.max(i,s,r),l=Math.min(i,s,r),a,c,g=(l+o)/2;if(l===o)a=0,c=0;else{let m=o-l;switch(c=g<=.5?m/(o+l):m/(2-o-l),o){case i:a=(s-r)/m+(s<r?6:0);break;case s:a=(r-i)/m+2;break;case r:a=(i-s)/m+4;break}a/=6}return e.h=a,e.s=c,e.l=g,e}getRGB(e,t=Hn.workingColorSpace){return Hn.workingToColorSpace(_s.copy(this),t),e.r=_s.r,e.g=_s.g,e.b=_s.b,e}getStyle(e=sr){Hn.workingToColorSpace(_s.copy(this),e);let t=_s.r,i=_s.g,s=_s.b;return e!==sr?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(Fa),Dr.s===0&&(Dr.h=Fa.h),Fa.s===0&&(Fa.h=Dr.h);let i=hp(Dr.h,Fa.h,t),s=hp(Dr.s,Fa.s,t),r=hp(Dr.l,Fa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_s=new Qn;Qn.NAMES=Lx;var Va=class extends _r{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nr=new fe,_o=new fe,_p=new fe,bo=new fe,Gl=new fe,ql=new fe,O1=new fe,bp=new fe,Sp=new fe,wp=new fe,Mp=new gi,Ep=new gi,Tp=new gi,du=class n{constructor(e=new fe,t=new fe,i=new fe){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Nr.subVectors(e,t),s.cross(Nr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Nr.subVectors(s,t),_o.subVectors(i,t),_p.subVectors(e,t);let o=Nr.dot(Nr),l=Nr.dot(_o),a=Nr.dot(_p),c=_o.dot(_o),g=_o.dot(_p),m=o*c-l*l;if(m===0)return r.set(0,0,0),null;let f=1/m,x=(c*a-l*g)*f,_=(o*g-l*a)*f;return r.set(1-x-_,_,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bo)===null?!1:bo.x>=0&&bo.y>=0&&bo.x+bo.y<=1}static getInterpolation(e,t,i,s,r,o,l,a){return this.getBarycoord(e,t,i,s,bo)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,bo.x),a.addScaledVector(o,bo.y),a.addScaledVector(l,bo.z),a)}static getInterpolatedAttribute(e,t,i,s,r,o){return Mp.setScalar(0),Ep.setScalar(0),Tp.setScalar(0),Mp.fromBufferAttribute(e,t),Ep.fromBufferAttribute(e,i),Tp.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mp,r.x),o.addScaledVector(Ep,r.y),o.addScaledVector(Tp,r.z),o}static isFrontFacing(e,t,i,s){return Nr.subVectors(i,t),_o.subVectors(e,t),Nr.cross(_o).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nr.subVectors(this.c,this.b),_o.subVectors(this.a,this.b),Nr.cross(_o).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,l;Gl.subVectors(s,i),ql.subVectors(r,i),bp.subVectors(e,i);let a=Gl.dot(bp),c=ql.dot(bp);if(a<=0&&c<=0)return t.copy(i);Sp.subVectors(e,s);let g=Gl.dot(Sp),m=ql.dot(Sp);if(g>=0&&m<=g)return t.copy(s);let f=a*m-g*c;if(f<=0&&a>=0&&g<=0&&a-g>0)return o=a/(a-g),t.copy(i).addScaledVector(Gl,o);wp.subVectors(e,r);let x=Gl.dot(wp),_=ql.dot(wp);if(_>=0&&x<=_)return t.copy(r);let T=x*c-a*_;if(T<=0&&c>=0&&_<=0)return l=c/(c-_),t.copy(i).addScaledVector(ql,l);let d=g*_-x*m;if(d<=0&&m-g>=0&&x-_>=0)return O1.subVectors(r,s),l=(m-g)/(m-g+(x-_)),t.copy(s).addScaledVector(O1,l);let u=1/(d+T+f);return o=T*u,l=f*u,t.copy(i).addScaledVector(Gl,o).addScaledVector(ql,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qr=class{constructor(e=new fe(1/0,1/0,1/0),t=new fe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ur.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ur.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ur.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Ur):Ur.fromBufferAttribute(r,o),Ur.applyMatrix4(e.matrixWorld),this.expandByPoint(Ur);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zh.copy(i.boundingBox)),Zh.applyMatrix4(e.matrixWorld),this.union(Zh)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ur),Ur.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(iu),Kh.subVectors(this.max,iu),Xl.subVectors(e.a,iu),Yl.subVectors(e.b,iu),$l.subVectors(e.c,iu),!Ap(j_,Xl,Yl,$l,Kh)))return!1;Zo.subVectors(Yl,Xl),Ko.subVectors($l,Yl),Oa.subVectors(Xl,$l);let t=[0,-Zo.z,Zo.y,0,-Ko.z,Ko.y,0,-Oa.z,Oa.y,Zo.z,0,-Zo.x,Ko.z,0,-Ko.x,Oa.z,0,-Oa.x,-Zo.y,Zo.x,0,-Ko.y,Ko.x,0,-Oa.y,Oa.x,0];return Ap(t,Xl,Yl,$l,Kh)?(jh.crossVectors(Zo,Ko),t=[jh.x,jh.y,jh.z],Ap(t,Xl,Yl,$l,Kh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ur).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ur).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(So[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),So[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),So[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),So[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),So[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),So[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),So[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),So[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(So),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},So=[new fe,new fe,new fe,new fe,new fe,new fe,new fe,new fe],Ur=new fe,Zh=new Qr,Xl=new fe,Yl=new fe,$l=new fe,Zo=new fe,Ko=new fe,Oa=new fe,iu=new fe,Kh=new fe,jh=new fe,ka=new fe,j_=[1,0,0,0,1,0,0,0,1];function Ap(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ka.fromArray(n,r);let l=s.x*Math.abs(ka.x)+s.y*Math.abs(ka.y)+s.z*Math.abs(ka.z),a=e.dot(ka),c=t.dot(ka),g=i.dot(ka);if(Math.max(-Math.max(a,c,g),Math.min(a,c,g))>l)return!1}return!0}var Vi=new fe,Qh=new Cn,Q_=0,ni=class extends jr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ax,this.updateRanges=[],this.gpuType=lr,this.version=0,this._normalizationScale=e!==void 0?dm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qh.fromBufferAttribute(this,t),Qh.applyMatrix3(e),this.setXY(t,Qh.x,Qh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vi.fromBufferAttribute(this,t),Vi.applyMatrix3(e),this.setXYZ(t,Vi.x,Vi.y,Vi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vi.fromBufferAttribute(this,t),Vi.applyMatrix4(e),this.setXYZ(t,Vi.x,Vi.y,Vi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vi.fromBufferAttribute(this,t),Vi.applyNormalMatrix(e),this.setXYZ(t,Vi.x,Vi.y,Vi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vi.fromBufferAttribute(this,t),Vi.transformDirection(e),this.setXYZ(t,Vi.x,Vi.y,Vi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):B_(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):H_(e,this.array)}};var pu=class extends ni{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var mu=class extends ni{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var zi=class extends ni{constructor(e,t,i){super(new Float32Array(e),t,i)}},eb=new Qr,su=new fe,Rp=new fe,ea=class{constructor(e=new fe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):eb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;su.subVectors(e,this.center);let t=su.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(su,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(su.copy(e.center).add(Rp)),this.expandByPoint(su.copy(e.center).sub(Rp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tb=0,yr=new En,Cp=new _r,Jl=new fe,ir=new Qr,ru=new Qr,Yr=new fe,ef=new fe,tf=new fe,Li=class n extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=Fu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(F_(e)?mu:pu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _n().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yr.makeRotationFromQuaternion(e),this.applyMatrix4(yr),this}rotateX(e){return yr.makeRotationX(e),this.applyMatrix4(yr),this}rotateY(e){return yr.makeRotationY(e),this.applyMatrix4(yr),this}rotateZ(e){return yr.makeRotationZ(e),this.applyMatrix4(yr),this}translate(e,t,i){return yr.makeTranslation(e,t,i),this.applyMatrix4(yr),this}scale(e,t,i){return yr.makeScale(e,t,i),this.applyMatrix4(yr),this}lookAt(e){return Cp.lookAt(e),Cp.updateMatrix(),this.applyMatrix4(Cp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jl).negate(),this.translate(Jl.x,Jl.y,Jl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zi(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&yn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new fe(-1/0,-1/0,-1/0),new fe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ir.setFromBufferAttribute(r),this.morphTargetsRelative?(ef.addVectors(this.boundingBox.min,ir.min),tf.addVectors(this.boundingBox.max,ir.max),this.boundingBox.expandByPoint(ef),this.boundingBox.expandByPoint(tf)):(this.boundingBox.expandByPoint(ir.min),this.boundingBox.expandByPoint(ir.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new fe,1/0);return}if(e){let i=this.boundingSphere.center;if(ir.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];ru.setFromBufferAttribute(l),this.morphTargetsRelative?(ef.addVectors(ir.min,ru.min),tf.addVectors(ir.max,ru.max),ir.expandByPoint(ef),ir.expandByPoint(tf)):(ir.expandByPoint(ru.min),ir.expandByPoint(ru.max))}ir.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Yr.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yr));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,g=l.count;c<g;c++)Yr.fromBufferAttribute(l,c),a&&(Jl.fromBufferAttribute(e,c),Yr.add(Jl)),s=Math.max(s,i.distanceToSquared(Yr))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ni(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)l[C]=new fe,a[C]=new fe;let g=new fe,m=new fe,f=new fe,x=new Cn,_=new Cn,T=new Cn,d=new fe,u=new fe;function y(C,R,P){c[C]=c[R]=c[P]=1,g.fromBufferAttribute(i,C),m.fromBufferAttribute(i,R),f.fromBufferAttribute(i,P),x.fromBufferAttribute(r,C),_.fromBufferAttribute(r,R),T.fromBufferAttribute(r,P),m.sub(g),f.sub(g),_.sub(x),T.sub(x);let z=1/(_.x*T.y-T.x*_.y);isFinite(z)&&(d.copy(m).multiplyScalar(T.y).addScaledVector(f,-_.y).multiplyScalar(z),u.copy(f).multiplyScalar(_.x).addScaledVector(m,-T.x).multiplyScalar(z),l[C].add(d),l[R].add(d),l[P].add(d),a[C].add(u),a[R].add(u),a[P].add(u))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,R=v.length;C<R;++C){let P=v[C],z=P.start,L=P.count;for(let H=z,F=Math.min(e.count,z+L);H<F;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new fe,A=new fe,S=new fe,p=new fe;function b(C){S.fromBufferAttribute(s,C),p.copy(S);let R=l[C];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),A.crossVectors(p,R);let z=A.dot(a[C])<0?-1:1;o.setXYZW(C,w.x,w.y,w.z,z)}for(let C=0,R=i.count;C<R;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ni(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,x=i.count;f<x;f++)i.setXYZ(f,0,0,0);let s=new fe,r=new fe,o=new fe,l=new fe,a=new fe,c=new fe,g=new fe,m=new fe;if(e)for(let f=0,x=e.count;f<x;f+=3){let _=e.getX(f+0),T=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,T),o.fromBufferAttribute(t,d),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),l.fromBufferAttribute(i,_),a.fromBufferAttribute(i,T),c.fromBufferAttribute(i,d),l.add(g),a.add(g),c.add(g),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(T,a.x,a.y,a.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,x=t.count;f<x;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),i.setXYZ(f+0,g.x,g.y,g.z),i.setXYZ(f+1,g.x,g.y,g.z),i.setXYZ(f+2,g.x,g.y,g.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yr.fromBufferAttribute(e,t),Yr.normalize(),e.setXYZ(t,Yr.x,Yr.y,Yr.z)}toNonIndexed(){function e(l,a){let c=l.array,g=l.itemSize,m=l.normalized,f=new c.constructor(a.length*g),x=0,_=0;for(let T=0,d=a.length;T<d;T++){l.isInterleavedBufferAttribute?x=a[T]*l.data.stride+l.offset:x=a[T]*g;for(let u=0;u<g;u++)f[_++]=c[x++]}return new ni(f,g,m)}if(this.index===null)return yn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let g=0,m=c.length;g<m;g++){let f=c[g],x=e(f,i);a.push(x)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let c=i[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],g=[];for(let m=0,f=c.length;m<f;m++){let x=c[m];g.push(x.toJSON(e.data))}g.length>0&&(s[a]=g,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let g=s[c];this.setAttribute(c,g.clone(t))}let r=e.morphAttributes;for(let c in r){let g=[],m=r[c];for(let f=0,x=m.length;f<x;f++)g.push(m[f].clone(t));this.morphAttributes[c]=g}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,g=o.length;c<g;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ip=new fe,nb=new fe,ib=new _n,Fr=class{constructor(e=new fe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ip.subVectors(i,t).cross(nb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ip),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ib.getNormalMatrix(e),s=this.coplanarPoint(Ip).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sb=0,Wa=class extends jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=Fu(),this.name="",this.type="Material",this.blending=hc,this.side=sa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wp,this.blendDst=Gp,this.blendEquation=Ya,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qn(0,0,0),this.blendAlpha=0,this.depthFunc=nc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sf,this.stencilZFail=Sf,this.stencilZPass=Sf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){yn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){yn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Cn().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Cn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var wo=new fe,Pp=new fe,nf=new fe,sf=new fe,Of=class{constructor(e=new fe,t=new fe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wo.copy(this.origin).addScaledVector(this.direction,t),wo.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Pp.copy(e).add(t).multiplyScalar(.5),nf.copy(t).sub(e).normalize(),sf.copy(this.origin).sub(Pp);let r=e.distanceTo(t)*.5,o=-this.direction.dot(nf),l=sf.dot(this.direction),a=-sf.dot(nf),c=sf.lengthSq(),g=Math.abs(1-o*o),m,f,x,_;if(g>0)if(m=o*a-l,f=o*l-a,_=r*g,m>=0)if(f>=-_)if(f<=_){let T=1/g;m*=T,f*=T,x=m*(m+o*f+2*l)+f*(o*m+f+2*a)+c}else f=r,m=Math.max(0,-(o*f+l)),x=-m*m+f*(f+2*a)+c;else f=-r,m=Math.max(0,-(o*f+l)),x=-m*m+f*(f+2*a)+c;else f<=-_?(m=Math.max(0,-(-o*r+l)),f=m>0?-r:Math.min(Math.max(-r,-a),r),x=-m*m+f*(f+2*a)+c):f<=_?(m=0,f=Math.min(Math.max(-r,-a),r),x=f*(f+2*a)+c):(m=Math.max(0,-(o*r+l)),f=m>0?r:Math.min(Math.max(-r,-a),r),x=-m*m+f*(f+2*a)+c);else f=o>0?-r:r,m=Math.max(0,-(o*f+l)),x=-m*m+f*(f+2*a)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Pp).addScaledVector(nf,f),x}intersectSphere(e,t){if(e.radius<0)return null;wo.subVectors(e.center,this.origin);let i=wo.dot(this.direction),s=wo.dot(wo)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,a,c=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),g>=0?(r=(e.min.y-f.y)*g,o=(e.max.y-f.y)*g):(r=(e.max.y-f.y)*g,o=(e.min.y-f.y)*g),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(e.min.z-f.z)*m,a=(e.max.z-f.z)*m):(l=(e.max.z-f.z)*m,a=(e.min.z-f.z)*m),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wo)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,g=l.z,m=e.x-o.x,f=e.y-o.y,x=e.z-o.z,_=t.x-o.x,T=t.y-o.y,d=t.z-o.z,u=i.x-o.x,y=i.y-o.y,v=i.z-o.z,w=Math.abs(a),A=Math.abs(c),S=Math.abs(g),p,b,C,R,P,z,L,H,F,k,M,V;if(w>=A&&w>=S?(C=a,z=m,F=_,V=u,a>=0?(p=c,b=g,R=f,P=x,L=T,H=d,k=y,M=v):(p=g,b=c,R=x,P=f,L=d,H=T,k=v,M=y)):A>=S?(C=c,z=f,F=T,V=y,c>=0?(p=g,b=a,R=x,P=m,L=d,H=_,k=v,M=u):(p=a,b=g,R=m,P=x,L=_,H=d,k=u,M=v)):(C=g,z=x,F=d,V=v,g>=0?(p=a,b=c,R=m,P=f,L=_,H=T,k=u,M=y):(p=c,b=a,R=f,P=m,L=T,H=_,k=y,M=u)),C===0)return null;let O=p/C,U=b/C,J=1/C,he=R-O*z,K=P-U*z,X=L-O*F,de=H-U*F,ge=k-O*V,Pe=M-U*V,ne=ge*de-Pe*X,We=he*Pe-K*ge,pe=X*K-de*he;if(s){if(ne<0||We<0||pe<0)return null}else if((ne<0||We<0||pe<0)&&(ne>0||We>0||pe>0))return null;let ye=ne+We+pe;if(ye===0)return null;let Q=J*(ne*z+We*F+pe*V);return(ye>0?Q<0:Q>0)?null:this.at(Q/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kf=class extends Wa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=qp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},k1=new En,za=new Of,rf=new ea,z1=new fe,of=new fe,af=new fe,lf=new fe,B1=new fe,H1=new fe,V1=new fe,cf=new Cn,uf=new Cn,hf=new Cn,Lp=new gi,ff=new gi,W1=new fe,df=new fe,bt=class extends _r{constructor(e=new Li,t=new kf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){ff.setScalar(0);for(let c=0,g=o.length;c<g;c++){let m=a[c];m!==0&&(Lp.fromBufferAttribute(o[c],t),l?ff.addScaledVector(Lp,m):ff.addScaledVector(Lp.sub(i),m))}i.add(ff)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rf.copy(i.boundingSphere),rf.applyMatrix4(r),za.copy(e.ray).recast(e.near),!(rf.containsPoint(za.origin)===!1&&(za.intersectSphere(rf,z1)===null||za.origin.distanceToSquared(z1)>(e.far-e.near)**2))&&(k1.copy(r).invert(),za.copy(e.ray).applyMatrix4(k1),!(i.boundingBox!==null&&za.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,za)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,g=r.attributes.uv1,m=r.attributes.normal,f=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,T=f.length;_<T;_++){let d=f[_],u=o[d.materialIndex],y=Math.max(d.start,x.start),v=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let w=y,A=v;w<A;w+=3){let S=l.getX(w),p=l.getX(w+1),b=l.getX(w+2);s=pf(this,u,e,i,c,g,m,S,p,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),T=Math.min(l.count,x.start+x.count);for(let d=_,u=T;d<u;d+=3){let y=l.getX(d),v=l.getX(d+1),w=l.getX(d+2);s=pf(this,o,e,i,c,g,m,y,v,w),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let _=0,T=f.length;_<T;_++){let d=f[_],u=o[d.materialIndex],y=Math.max(d.start,x.start),v=Math.min(a.count,Math.min(d.start+d.count,x.start+x.count));for(let w=y,A=v;w<A;w+=3){let S=w,p=w+1,b=w+2;s=pf(this,u,e,i,c,g,m,S,p,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),T=Math.min(a.count,x.start+x.count);for(let d=_,u=T;d<u;d+=3){let y=d,v=d+1,w=d+2;s=pf(this,o,e,i,c,g,m,y,v,w),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function rb(n,e,t,i,s,r,o,l){let a;if(e.side===us?a=i.intersectTriangle(o,r,s,!0,l):a=i.intersectTriangle(s,r,o,e.side===sa,l),a===null)return null;df.copy(l),df.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(df);return c<t.near||c>t.far?null:{distance:c,point:df.clone(),object:n}}function pf(n,e,t,i,s,r,o,l,a,c){n.getVertexAttribute("position",l,of),n.getVertexAttribute("position",a,af),n.getVertexAttribute("position",c,lf);let g=rb(n,e,t,i,of,af,lf,W1);if(g){let m=new fe;du.getBarycoord(W1,of,af,lf,m),s&&(n.getVertexAttribute("uv",l,cf),n.getVertexAttribute("uv",a,uf),n.getVertexAttribute("uv",c,hf),g.uv=new Cn().addScaledVector(cf,m.x).addScaledVector(uf,m.y).addScaledVector(hf,m.z)),r&&(n.getVertexAttribute("uv1",l,cf),n.getVertexAttribute("uv1",a,uf),n.getVertexAttribute("uv1",c,hf),g.uv1=new Cn().addScaledVector(cf,m.x).addScaledVector(uf,m.y).addScaledVector(hf,m.z)),o&&(n.getVertexAttribute("normal",l,B1),n.getVertexAttribute("normal",a,H1),n.getVertexAttribute("normal",c,V1),g.normal=new fe().addScaledVector(B1,m.x).addScaledVector(H1,m.y).addScaledVector(V1,m.z),g.normal.dot(i.direction)>0&&g.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new fe,materialIndex:0};du.getNormal(of,af,lf,f.normal),g.face=f,g.barycoord=m}return g}var rr=class extends Ps{constructor(e=null,t=1,i=1,s,r,o,l,a,c=vi,g=vi,m,f){super(null,o,l,a,c,g,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ga=class extends ni{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zl=new En,G1=new En,mf=[],q1=new Qr,ob=new En,ou=new bt,au=new ea,Wi=class extends bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ga(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ob)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zl),q1.copy(e.boundingBox).applyMatrix4(Zl),this.boundingBox.union(q1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ea),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zl),au.copy(e.boundingSphere).applyMatrix4(Zl),this.boundingSphere.union(au)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ou.geometry=this.geometry,ou.material=this.material,ou.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),au.copy(this.boundingSphere),au.applyMatrix4(i),e.ray.intersectsSphere(au)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zl),G1.multiplyMatrices(i,Zl),ou.matrixWorld=G1,ou.raycast(e,mf);for(let o=0,l=mf.length;o<l;o++){let a=mf[o];a.instanceId=r,a.object=this,t.push(a)}mf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(s*this.count),s,this.count,dc,lr));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ba=new ea,ab=new Cn(.5,.5),gf=new fe,qa=class{constructor(e=new Fr,t=new Fr,i=new Fr,s=new Fr,r=new Fr,o=new Fr){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vr,i=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],g=r[4],m=r[5],f=r[6],x=r[7],_=r[8],T=r[9],d=r[10],u=r[11],y=r[12],v=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-o,x-g,u-_,A-y).normalize(),s[1].setComponents(c+o,x+g,u+_,A+y).normalize(),s[2].setComponents(c+l,x+m,u+T,A+v).normalize(),s[3].setComponents(c-l,x-m,u-T,A-v).normalize(),i)s[4].setComponents(a,f,d,w).normalize(),s[5].setComponents(c-a,x-f,u-d,A-w).normalize();else if(s[4].setComponents(c-a,x-f,u-d,A-w).normalize(),t===vr)s[5].setComponents(c+a,x+f,u+d,A+w).normalize();else if(t===uu)s[5].setComponents(a,f,d,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ba.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ba.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ba)}intersectsSprite(e){Ba.center.set(0,0,0);let t=ab.distanceTo(e.center);return Ba.radius=.7071067811865476+t,Ba.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ba)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(gf.x=s.normal.x>0?e.max.x:e.min.x,gf.y=s.normal.y>0?e.max.y:e.min.y,gf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},X1=new En,zf=class n{constructor(){this.coordinateSystem=vr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];X1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new qa),i[s].setFromProjectionMatrix(X1,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qa),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var gu=class extends Ps{constructor(e=[],t=To,i,s,r,o,l,a,c,g){super(e,t,i,s,r,o,l,a,c,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Eo=class extends Ps{constructor(e,t,i=Or,s,r,o,l=vi,a=vi,c,g=Kr,m=1){if(g!==Kr&&g!==no)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:m};super(f,s,r,o,l,a,g,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xu=class extends Eo{constructor(e,t=Or,i=To,s,r,o=vi,l=vi,a,c=Kr){let g={width:e,height:e,depth:1},m=[g,g,g,g,g,g];super(e,e,t,i,s,r,o,l,a,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yu=class extends Ps{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ac=class n extends Li{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],g=[],m=[],f=0,x=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new zi(c,3)),this.setAttribute("normal",new zi(g,3)),this.setAttribute("uv",new zi(m,2));function _(T,d,u,y,v,w,A,S,p,b,C){let R=w/p,P=A/b,z=w/2,L=A/2,H=S/2,F=p+1,k=b+1,M=0,V=0,O=new fe;for(let U=0;U<k;U++){let J=U*P-L;for(let he=0;he<F;he++){let K=he*R-z;O[T]=K*y,O[d]=J*v,O[u]=H,c.push(O.x,O.y,O.z),O[T]=0,O[d]=0,O[u]=S>0?1:-1,g.push(O.x,O.y,O.z),m.push(he/p),m.push(1-U/b),M+=1}}for(let U=0;U<b;U++)for(let J=0;J<p;J++){let he=f+J+F*U,K=f+J+F*(U+1),X=f+(J+1)+F*(U+1),de=f+(J+1)+F*U;a.push(he,K,de),a.push(K,X,de),V+=6}l.addGroup(x,V,C),x+=V,f+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var vu=class n extends Li{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],c=new fe,g=new Cn;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let m=0,f=3;m<=t;m++,f+=3){let x=i+m/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),o.push(c.x,c.y,c.z),l.push(0,0,1),g.x=(o[f]/e+1)/2,g.y=(o[f+1]/e+1)/2,a.push(g.x,g.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new zi(o,3)),this.setAttribute("normal",new zi(l,3)),this.setAttribute("uv",new zi(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Bf=class n extends Li{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];l(s),c(i),g(),this.setAttribute("position",new zi(r,3)),this.setAttribute("normal",new zi(r.slice(),3)),this.setAttribute("uv",new zi(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let v=new fe,w=new fe,A=new fe;for(let S=0;S<t.length;S+=3)x(t[S+0],v),x(t[S+1],w),x(t[S+2],A),a(v,w,A,y)}function a(y,v,w,A){let S=A+1,p=[];for(let b=0;b<=S;b++){p[b]=[];let C=y.clone().lerp(w,b/S),R=v.clone().lerp(w,b/S),P=S-b;for(let z=0;z<=P;z++)z===0&&b===S?p[b][z]=C:p[b][z]=C.clone().lerp(R,z/P)}for(let b=0;b<S;b++)for(let C=0;C<2*(S-b)-1;C++){let R=Math.floor(C/2);C%2===0?(f(p[b][R+1]),f(p[b+1][R]),f(p[b][R])):(f(p[b][R+1]),f(p[b+1][R+1]),f(p[b+1][R]))}}function c(y){let v=new fe;for(let w=0;w<r.length;w+=3)v.x=r[w+0],v.y=r[w+1],v.z=r[w+2],v.normalize().multiplyScalar(y),r[w+0]=v.x,r[w+1]=v.y,r[w+2]=v.z}function g(){let y=new fe;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let w=d(y)/2/Math.PI+.5,A=u(y)/Math.PI+.5;o.push(w,1-A)}_(),m()}function m(){for(let y=0;y<o.length;y+=6){let v=o[y+0],w=o[y+2],A=o[y+4],S=Math.max(v,w,A),p=Math.min(v,w,A);S>.9&&p<.1&&(v<.2&&(o[y+0]+=1),w<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function x(y,v){let w=y*3;v.x=e[w+0],v.y=e[w+1],v.z=e[w+2]}function _(){let y=new fe,v=new fe,w=new fe,A=new fe,S=new Cn,p=new Cn,b=new Cn;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),v.set(r[C+3],r[C+4],r[C+5]),w.set(r[C+6],r[C+7],r[C+8]),S.set(o[R+0],o[R+1]),p.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),A.copy(y).add(v).add(w).divideScalar(3);let P=d(A);T(S,R+0,y,P),T(p,R+2,v,P),T(b,R+4,w,P)}}function T(y,v,w,A){A<0&&y.x===1&&(o[v]=y.x-1),w.x===0&&w.z===0&&(o[v]=A/2/Math.PI+.5)}function d(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var _u=class n extends Bf{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},_i=class n extends Li{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(i),a=Math.floor(s),c=l+1,g=a+1,m=e/l,f=t/a,x=[],_=[],T=[],d=[];for(let u=0;u<g;u++){let y=u*f-o;for(let v=0;v<c;v++){let w=v*m-r;_.push(w,-y,0),T.push(0,0,1),d.push(v/l),d.push(1-u/a)}}for(let u=0;u<a;u++)for(let y=0;y<l;y++){let v=y+c*u,w=y+c*(u+1),A=y+1+c*(u+1),S=y+1+c*u;x.push(v,w,S),x.push(w,A,S)}this.setIndex(x),this.setAttribute("position",new zi(_,3)),this.setAttribute("normal",new zi(T,3)),this.setAttribute("uv",new zi(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var bu=class n extends Li{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(o+l,Math.PI),c=0,g=[],m=new fe,f=new fe,x=[],_=[],T=[],d=[];for(let u=0;u<=i;u++){let y=[],v=u/i,w=o+v*l,A=e*Math.cos(w),S=Math.sqrt(e*e-A*A),p=0;u===0&&o===0?p=.5/t:u===i&&a===Math.PI&&(p=-.5/t);for(let b=0;b<=t;b++){let C=b/t,R=s+C*r;m.x=-S*Math.cos(R),m.y=A,m.z=S*Math.sin(R),_.push(m.x,m.y,m.z),f.copy(m).normalize(),T.push(f.x,f.y,f.z),d.push(C+p,1-v),y.push(c++)}g.push(y)}for(let u=0;u<i;u++)for(let y=0;y<t;y++){let v=g[u][y+1],w=g[u][y],A=g[u+1][y],S=g[u+1][y+1];(u!==0||o>0)&&x.push(v,w,S),(u!==i-1||a<Math.PI)&&x.push(w,A,S)}this.setIndex(x),this.setAttribute("position",new zi(_,3)),this.setAttribute("normal",new zi(T,3)),this.setAttribute("uv",new zi(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Za(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Y1(s))s.isRenderTargetTexture?(yn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Y1(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function bs(n){let e={};for(let t=0;t<n.length;t++){let i=Za(n[t]);for(let s in i)e[s]=i[s]}return e}function Y1(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function lb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Hn.workingColorSpace}var Dx={clone:Za,merge:bs},cb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ub=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bi=class extends Wa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cb,this.fragmentShader=ub,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Za(e.uniforms),this.uniformsGroups=lb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Qn().setHex(s.value);break;case"v2":this.uniforms[i].value=new Cn().fromArray(s.value);break;case"v3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"v4":this.uniforms[i].value=new gi().fromArray(s.value);break;case"m3":this.uniforms[i].value=new _n().fromArray(s.value);break;case"m4":this.uniforms[i].value=new En().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Hf=class extends Bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Vf=class extends Wa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wf=class extends Wa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ta=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gf=class extends ta{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Np,endingEnd:Np}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Up:r=e,l=2*t-i;break;case Fp:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Up:o=e,a=2*i-t;break;case Fp:o=1,a=i+s[1]-s[0];break;default:o=e-1,a=t}let c=(i-t)*.5,g=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-i),this._offsetPrev=r*g,this._offsetNext=o*g}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,g=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,x=this._weightNext,_=(i-t)/(s-t),T=_*_,d=T*_,u=-f*d+2*f*T-f*_,y=(1+f)*d+(-1.5-2*f)*T+(-.5+f)*_+1,v=(-1-x)*d+(1.5+x)*T+.5*_,w=x*d-x*T;for(let A=0;A!==l;++A)r[A]=u*o[g+A]+y*o[c+A]+v*o[a+A]+w*o[m+A];return r}},qf=class extends ta{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,g=(i-t)/(s-t),m=1-g;for(let f=0;f!==l;++f)r[f]=o[c+f]*m+o[a+f]*g;return r}},Xf=class extends ta{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yf=class extends ta{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,g=this.inTangents,m=this.outTangents;if(!g||!m){let _=(i-t)/(s-t),T=1-_;for(let d=0;d!==l;++d)r[d]=o[c+d]*T+o[a+d]*_;return r}let f=l*2,x=e-1;for(let _=0;_!==l;++_){let T=o[c+_],d=o[a+_],u=x*f+_*2,y=m[u],v=m[u+1],w=e*f+_*2,A=g[w],S=g[w+1],p=fb(i,t,y,A,s);r[_]=Nx(p,T,v,S,d)}return r}};function Nx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function hb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function fb(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let l=Nx(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let a=hb(r,e,t,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var or=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kl(t,this.TimeBufferType),this.values=Kl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Kl(e.times,Array),values:Kl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),xf(e.settings)&&(i.settings={inTangents:Kl(e.settings.inTangents,Array),outTangents:Kl(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lu:t=this.InterpolantFactoryMethodDiscrete;break;case Lf:t=this.InterpolantFactoryMethodLinear;break;case bf:t=this.InterpolantFactoryMethodSmooth;break;case Dp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return yn("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lu;case this.InterpolantFactoryMethodLinear:return Lf;case this.InterpolantFactoryMethodSmooth:return bf;case this.InterpolantFactoryMethodBezier:return Dp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;xf(this.settings)&&($1(this.settings.inTangents,e),$1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;xf(this.settings)&&(J1(this.settings.inTangents,e),J1(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xn("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(xn("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){xn("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){xn("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&k_(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){xn("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bf,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],g=e[l+1];if(c!==g&&(l!==1||c!==e[0]))if(s)a=!0;else{let m=l*i,f=m-i,x=m+i;for(let _=0;_!==i;++_){let T=t[m+_];if(T!==t[f+_]||T!==t[x+_]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let m=l*i,f=o*i;for(let x=0;x!==i;++x)t[f+x]=t[m+x]}++o}}if(r>0){e[o]=e[r];for(let l=r*i,a=o*i,c=0;c!==i;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,xf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function J1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}or.prototype.ValueTypeName="";or.prototype.TimeBufferType=Float32Array;or.prototype.ValueBufferType=Float32Array;or.prototype.DefaultInterpolation=Lf;var na=class extends or{constructor(e,t,i){super(e,t,i)}};na.prototype.ValueTypeName="bool";na.prototype.ValueBufferType=Array;na.prototype.DefaultInterpolation=lu;na.prototype.InterpolantFactoryMethodLinear=void 0;na.prototype.InterpolantFactoryMethodSmooth=void 0;var $f=class extends or{constructor(e,t,i,s){super(e,t,i,s)}};$f.prototype.ValueTypeName="color";var Jf=class extends or{constructor(e,t,i,s){super(e,t,i,s)}};Jf.prototype.ValueTypeName="number";var Zf=class extends ta{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-t)/(s-t),c=e*l;for(let g=c+l;c!==g;c+=4)ii.slerpFlat(r,0,o,c-l,o,c,a);return r}},Su=class extends or{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Zf(this.times,this.values,this.getValueSize(),e)}};Su.prototype.ValueTypeName="quaternion";Su.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends or{constructor(e,t,i){super(e,t,i)}};ia.prototype.ValueTypeName="string";ia.prototype.ValueBufferType=Array;ia.prototype.DefaultInterpolation=lu;ia.prototype.InterpolantFactoryMethodLinear=void 0;ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Kf=class extends or{constructor(e,t,i,s){super(e,t,i,s)}};Kf.prototype.ValueTypeName="vector";var wf={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Z1(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Z1(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Z1(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var jf=class{constructor(e,t,i){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(g){l++,r===!1&&s.onStart!==void 0&&s.onStart(g,o,l),r=!0},this.itemEnd=function(g){o++,s.onProgress!==void 0&&s.onProgress(g,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),a?a(g):g},this.setURLModifier=function(g){return a=g,this},this.addHandler=function(g,m){return c.push(g,m),this},this.removeHandler=function(g){let m=c.indexOf(g);return m!==-1&&c.splice(m,2),this},this.getHandler=function(g){for(let m=0,f=c.length;m<f;m+=2){let x=c[m],_=c[m+1];if(x.global&&(x.lastIndex=0),x.test(g))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ux=new jf,lc=class{constructor(e){this.manager=e!==void 0?e:Ux,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var jl=new WeakMap,Qf=class extends lc{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wf.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let m=jl.get(o);m===void 0&&(m=[],jl.set(o,m)),m.push({onLoad:t,onError:s})}return o}let l=ic("img");function a(){g(),t&&t(this);let m=jl.get(this)||[];for(let f=0;f<m.length;f++){let x=m[f];x.onLoad&&x.onLoad(this)}jl.delete(this),r.manager.itemEnd(e)}function c(m){g(),s&&s(m),wf.remove(`image:${e}`);let f=jl.get(this)||[];for(let x=0;x<f.length;x++){let _=f[x];_.onError&&_.onError(m)}jl.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function g(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),wf.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var wu=class extends lc{constructor(e){super(e)}load(e,t,i,s){let r=new Ps,o=new Qf(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var yf=new fe,vf=new ii,$r=new fe,Mu=class extends _r{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new En,this.projectionMatrix=new En,this.projectionMatrixInverse=new En,this.coordinateSystem=vr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yf,vf,$r),$r.x===1&&$r.y===1&&$r.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,vf,$r.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(yf,vf,$r),$r.x===1&&$r.y===1&&$r.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,vf,$r.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},jo=new fe,K1=new Cn,j1=new Cn,cs=class extends Mu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Df*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(up*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Df*2*Math.atan(Math.tan(up*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jo.x,jo.y).multiplyScalar(-e/jo.z),jo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jo.x,jo.y).multiplyScalar(-e/jo.z)}getViewSize(e,t){return this.getViewBounds(e,K1,j1),t.subVectors(j1,K1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(up*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*i/c,s*=o.width/a,i*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ed=class extends Mu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=g*this.view.offsetY,a=l-g*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Eu=class extends Li{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ql=-90,ec=1,cc=class extends _r{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cs(Ql,ec,e,t);s.layers=this.layers,this.add(s);let r=new cs(Ql,ec,e,t);r.layers=this.layers,this.add(r);let o=new cs(Ql,ec,e,t);o.layers=this.layers,this.add(o);let l=new cs(Ql,ec,e,t);l.layers=this.layers,this.add(l);let a=new cs(Ql,ec,e,t);a.layers=this.layers,this.add(a);let c=new cs(Ql,ec,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===vr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===uu)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,g]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let T=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=T,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(m,f,x),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},td=class extends cs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mm="\\[\\]\\.:\\/",db=new RegExp("["+mm+"]","g"),gm="[^"+mm+"]",pb="[^"+mm.replace("\\.","")+"]",mb=/((?:WC+[\/:])*)/.source.replace("WC",gm),gb=/(WCOD+)?/.source.replace("WCOD",pb),xb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gm),yb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gm),vb=new RegExp("^"+mb+gb+xb+yb+"$"),_b=["material","materials","bones","map"],_f=["__proto__","constructor","prototype"],Op=class{constructor(e,t,i){let s=i||Mi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mi=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(db,"")}static parseTrackName(e){let t=vb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_b.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=i(l.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){yn("PropertyBinding: No target node found for track: "+this.path+".");return}if(_f.includes(i)||_f.includes(t.objectIndex)||_f.includes(s)||_f.includes(r)){xn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){xn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===c){c=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){xn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){xn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;xn("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){xn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){xn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mi.Composite=Op;Mi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mi.prototype.GetterByBindingType=[Mi.prototype._getValue_direct,Mi.prototype._getValue_array,Mi.prototype._getValue_arrayElement,Mi.prototype._getValue_toArray];Mi.prototype.SetterByBindingTypeAndVersioning=[[Mi.prototype._setValue_direct,Mi.prototype._setValue_direct_setNeedsUpdate,Mi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mi.prototype._setValue_array,Mi.prototype._setValue_array_setNeedsUpdate,Mi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mi.prototype._setValue_arrayElement,Mi.prototype._setValue_arrayElement_setNeedsUpdate,Mi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mi.prototype._setValue_fromArray,Mi.prototype._setValue_fromArray_setNeedsUpdate,Mi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V3=new Float32Array(1);var Sm=class Sm{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Sm.prototype.isMatrix2=!0;var kp=Sm;function xm(n,e,t,i){let s=bb(i);switch(t){case rm:return n*e;case dc:return n*e/s.components*s.byteLength;case ud:return n*e/s.components*s.byteLength;case oa:return n*e*2/s.components*s.byteLength;case hd:return n*e*2/s.components*s.byteLength;case om:return n*e*3/s.components*s.byteLength;case Ds:return n*e*4/s.components*s.byteLength;case fd:return n*e*4/s.components*s.byteLength;case Iu:case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lu:case Du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pd:case gd:return Math.max(n,16)*Math.max(e,8)/4;case dd:case md:return Math.max(n,8)*Math.max(e,8)/2;case xd:case yd:case _d:case bd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vd:case Nu:case Sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ed:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Td:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Id:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Dd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ud:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Od:case kd:case zd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Bd:case Hd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Uu:case Vd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bb(n){switch(n){case ar:case tm:return{byteLength:1,components:1};case fc:case nm:case kr:return{byteLength:2,components:1};case ld:case cd:return{byteLength:2,components:4};case Or:case ad:case lr:return{byteLength:4,components:1};case im:case sm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?yn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function iy(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function wb(n){let e=new WeakMap;function t(a,c){let g=a.array,m=a.usage,f=g.byteLength,x=n.createBuffer();n.bindBuffer(c,x),n.bufferData(c,g,m),a.onUploadCallback();let _;if(g instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)_=n.HALF_FLOAT;else if(g instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(g instanceof Int16Array)_=n.SHORT;else if(g instanceof Uint32Array)_=n.UNSIGNED_INT;else if(g instanceof Int32Array)_=n.INT;else if(g instanceof Int8Array)_=n.BYTE;else if(g instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:_,bytesPerElement:g.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,g){let m=c.array,f=c.updateRanges;if(n.bindBuffer(g,a),f.length===0)n.bufferSubData(g,0,m);else{f.sort(s);let x=0;for(let _=1;_<f.length;_++){let T=f[x],d=f[_];d.start<=T.start+T.count+1?T.count=Math.max(T.count,d.start+d.count-T.start):(++x,f[x]=d)}f.length=x+1;for(let _=0,T=f.length;_<T;_++){let d=f[_];n.bufferSubData(g,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=e.get(a);(!m||m.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let g=e.get(a);if(g===void 0)e.set(a,t(a,c));else if(g.version<a.version){if(g.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(g.buffer,a,c),g.version=a.version}}return{get:r,remove:o,update:l}}var Mb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eb=`#ifdef USE_ALPHAHASH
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
#endif`,Tb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ab=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ib=`#ifdef USE_AOMAP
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
#endif`,Pb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lb=`#ifdef USE_BATCHING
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
#endif`,Db=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ub=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ob=`#ifdef USE_IRIDESCENCE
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
#endif`,kb=`#ifdef USE_BUMPMAP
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
#endif`,zb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yb=`#define PI 3.141592653589793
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
} // validated`,$b=`vec3 transformedNormal = objectNormal;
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
#endif`,Jb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qb="gl_FragColor = linearToOutputTexel( gl_FragColor );",e2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t2=`#ifdef USE_ENVMAP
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
#endif`,n2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,i2=`#ifdef USE_ENVMAP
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
#endif`,s2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r2=`#ifdef USE_ENVMAP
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
#endif`,o2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u2=`#ifdef USE_GRADIENTMAP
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
}`,h2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,m2=`#ifdef USE_ANISOTROPY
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
#endif`,g2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_2=`PhysicalMaterial material;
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
#endif`,b2=`uniform sampler2D dfgLUT;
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
}`,S2=`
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
#endif`,w2=`#if defined( RE_IndirectDiffuse )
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
#endif`,M2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D2=`#if defined( USE_POINTS_UV )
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
#endif`,N2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O2=`#if defined( USE_MORPHCOLORS )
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
#endif`,k2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z2=`#ifdef USE_MORPHTARGETS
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
#endif`,B2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X2=`#ifdef USE_NORMALMAP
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
#endif`,Y2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lS=`float getShadowMask() {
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
}`,cS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uS=`#ifdef USE_SKINNING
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
#endif`,hS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fS=`#ifdef USE_SKINNING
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
#endif`,dS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xS=`#ifdef USE_TRANSMISSION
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
#endif`,yS=`#ifdef USE_TRANSMISSION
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
#endif`,vS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MS=`uniform sampler2D t2D;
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
}`,ES=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TS=`uniform float backgroundBlurriness;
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
}`,AS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CS=`#include <common>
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
}`,IS=`#if DEPTH_PACKING == 3200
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
}`,PS=`#define DISTANCE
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
}`,LS=`#define DISTANCE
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
}`,DS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,US=`uniform float scale;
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
}`,FS=`uniform vec3 diffuse;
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
}`,OS=`#include <common>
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
}`,kS=`uniform vec3 diffuse;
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
}`,zS=`#define LAMBERT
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
}`,BS=`#define LAMBERT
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
}`,HS=`#define MATCAP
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
}`,VS=`#define MATCAP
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
}`,WS=`#define NORMAL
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
}`,GS=`#define NORMAL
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
}`,qS=`#define PHONG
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
}`,XS=`#define PHONG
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
}`,YS=`#define STANDARD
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
}`,$S=`#define STANDARD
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
}`,JS=`#define TOON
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
}`,ZS=`#define TOON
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
}`,KS=`uniform float size;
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
}`,jS=`uniform vec3 diffuse;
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
}`,QS=`#include <common>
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
}`,ew=`uniform vec3 color;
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
}`,tw=`uniform float rotation;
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
}`,nw=`uniform vec3 diffuse;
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
}`,Pn={alphahash_fragment:Mb,alphahash_pars_fragment:Eb,alphamap_fragment:Tb,alphamap_pars_fragment:Ab,alphatest_fragment:Rb,alphatest_pars_fragment:Cb,aomap_fragment:Ib,aomap_pars_fragment:Pb,batching_pars_vertex:Lb,batching_vertex:Db,begin_vertex:Nb,beginnormal_vertex:Ub,bsdfs:Fb,iridescence_fragment:Ob,bumpmap_pars_fragment:kb,clipping_planes_fragment:zb,clipping_planes_pars_fragment:Bb,clipping_planes_pars_vertex:Hb,clipping_planes_vertex:Vb,color_fragment:Wb,color_pars_fragment:Gb,color_pars_vertex:qb,color_vertex:Xb,common:Yb,defaultnormal_vertex:$b,displacementmap_pars_vertex:Jb,displacementmap_vertex:Zb,emissivemap_fragment:Kb,emissivemap_pars_fragment:jb,colorspace_fragment:Qb,colorspace_pars_fragment:e2,envmap_fragment:t2,envmap_common_pars_fragment:n2,envmap_pars_fragment:i2,envmap_pars_vertex:s2,envmap_physical_pars_fragment:m2,envmap_vertex:r2,fog_vertex:o2,fog_pars_vertex:a2,fog_fragment:l2,fog_pars_fragment:c2,gradientmap_pars_fragment:u2,lightmap_pars_fragment:h2,lights_lambert_fragment:f2,lights_lambert_pars_fragment:d2,lights_pars_begin:p2,lights_toon_fragment:g2,lights_toon_pars_fragment:x2,lights_phong_fragment:y2,lights_phong_pars_fragment:v2,lights_physical_fragment:_2,lights_physical_pars_fragment:b2,lights_fragment_begin:S2,lights_fragment_maps:w2,lights_fragment_end:M2,lightprobes_pars_fragment:E2,logdepthbuf_fragment:T2,logdepthbuf_pars_fragment:A2,logdepthbuf_pars_vertex:R2,logdepthbuf_vertex:C2,map_fragment:I2,map_pars_fragment:P2,map_particle_fragment:L2,map_particle_pars_fragment:D2,metalnessmap_fragment:N2,metalnessmap_pars_fragment:U2,morphinstance_vertex:F2,morphcolor_vertex:O2,morphnormal_vertex:k2,morphtarget_pars_vertex:z2,morphtarget_vertex:B2,normal_fragment_begin:H2,normal_fragment_maps:V2,normal_pars_fragment:W2,normal_pars_vertex:G2,normal_vertex:q2,normalmap_pars_fragment:X2,clearcoat_normal_fragment_begin:Y2,clearcoat_normal_fragment_maps:$2,clearcoat_pars_fragment:J2,iridescence_pars_fragment:Z2,opaque_fragment:K2,packing:j2,premultiplied_alpha_fragment:Q2,project_vertex:eS,dithering_fragment:tS,dithering_pars_fragment:nS,roughnessmap_fragment:iS,roughnessmap_pars_fragment:sS,shadowmap_pars_fragment:rS,shadowmap_pars_vertex:oS,shadowmap_vertex:aS,shadowmask_pars_fragment:lS,skinbase_vertex:cS,skinning_pars_vertex:uS,skinning_vertex:hS,skinnormal_vertex:fS,specularmap_fragment:dS,specularmap_pars_fragment:pS,tonemapping_fragment:mS,tonemapping_pars_fragment:gS,transmission_fragment:xS,transmission_pars_fragment:yS,uv_pars_fragment:vS,uv_pars_vertex:_S,uv_vertex:bS,worldpos_vertex:SS,background_vert:wS,background_frag:MS,backgroundCube_vert:ES,backgroundCube_frag:TS,cube_vert:AS,cube_frag:RS,depth_vert:CS,depth_frag:IS,distance_vert:PS,distance_frag:LS,equirect_vert:DS,equirect_frag:NS,linedashed_vert:US,linedashed_frag:FS,meshbasic_vert:OS,meshbasic_frag:kS,meshlambert_vert:zS,meshlambert_frag:BS,meshmatcap_vert:HS,meshmatcap_frag:VS,meshnormal_vert:WS,meshnormal_frag:GS,meshphong_vert:qS,meshphong_frag:XS,meshphysical_vert:YS,meshphysical_frag:$S,meshtoon_vert:JS,meshtoon_frag:ZS,points_vert:KS,points_frag:jS,shadow_vert:QS,shadow_frag:ew,sprite_vert:tw,sprite_frag:nw},zu=class extends Ls{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new gu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ac(5,5,5),r=new Bi({name:"CubemapFromEquirect",uniforms:Za(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:us,blending:Xa});r.uniforms.tEquirect.value=t;let o=new bt(s,r),l=t.minFilter;return t.minFilter===br&&(t.minFilter=Pi),new cc(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Xd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cc(1,10,null),this._boxMesh=new bt(new ac(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===To||e.mapping===ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ox(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ox(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yd(n,e,t){return new zu(n,{minFilter:br,generateMipmaps:e,type:kr,colorSpace:Ha,depthBuffer:t})}function mc(n,e,t){return new Bi({name:n,uniforms:e,vertexShader:Pn.cube_vert,fragmentShader:t,side:us,blending:Xa,depthTest:!1,depthWrite:!1})}function Fx(n){return mc(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ox(n){return mc(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var iw=256,kx=256,sw=512,Em=class{constructor(e){this._cubeMapGenerator=new Xd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Wd(6/r),16),iw),l=Math.min(2*o,kx),a=2/l,c=2/o,g=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Yd(o,!1,!1),i.texture.minFilter=Pi);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rw());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(g*g),f.level.value=Math.log2(m.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*g/a):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===To||e.mapping===ra?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Wd(s),kx),sw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function rw(){return mc("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new Qn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _n}},envmap:{envMap:{value:null},envMapRotation:{value:new _n},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _n}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _n}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _n},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _n},normalScale:{value:new Cn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _n},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _n}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _n}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _n}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0},uvTransform:{value:new _n}},sprite:{diffuse:{value:new Qn(16777215)},opacity:{value:1},center:{value:new Cn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}}},so={basic:{uniforms:bs([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Pn.meshbasic_vert,fragmentShader:Pn.meshbasic_frag},lambert:{uniforms:bs([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Qn(0)},envMapIntensity:{value:1}}]),vertexShader:Pn.meshlambert_vert,fragmentShader:Pn.meshlambert_frag},phong:{uniforms:bs([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Qn(0)},specular:{value:new Qn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pn.meshphong_vert,fragmentShader:Pn.meshphong_frag},standard:{uniforms:bs([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Qn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pn.meshphysical_vert,fragmentShader:Pn.meshphysical_frag},toon:{uniforms:bs([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Qn(0)}}]),vertexShader:Pn.meshtoon_vert,fragmentShader:Pn.meshtoon_frag},matcap:{uniforms:bs([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Pn.meshmatcap_vert,fragmentShader:Pn.meshmatcap_frag},points:{uniforms:bs([Wt.points,Wt.fog]),vertexShader:Pn.points_vert,fragmentShader:Pn.points_frag},dashed:{uniforms:bs([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pn.linedashed_vert,fragmentShader:Pn.linedashed_frag},depth:{uniforms:bs([Wt.common,Wt.displacementmap]),vertexShader:Pn.depth_vert,fragmentShader:Pn.depth_frag},normal:{uniforms:bs([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Pn.meshnormal_vert,fragmentShader:Pn.meshnormal_frag},sprite:{uniforms:bs([Wt.sprite,Wt.fog]),vertexShader:Pn.sprite_vert,fragmentShader:Pn.sprite_frag},background:{uniforms:{uvTransform:{value:new _n},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pn.background_vert,fragmentShader:Pn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _n}},vertexShader:Pn.backgroundCube_vert,fragmentShader:Pn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pn.cube_vert,fragmentShader:Pn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pn.equirect_vert,fragmentShader:Pn.equirect_frag},distance:{uniforms:bs([Wt.common,Wt.displacementmap,{referencePosition:{value:new fe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pn.distance_vert,fragmentShader:Pn.distance_frag},shadow:{uniforms:bs([Wt.lights,Wt.fog,{color:{value:new Qn(0)},opacity:{value:1}}]),vertexShader:Pn.shadow_vert,fragmentShader:Pn.shadow_frag}};so.physical={uniforms:bs([so.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _n},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _n},clearcoatNormalScale:{value:new Cn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _n},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _n},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _n},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _n},sheen:{value:0},sheenColor:{value:new Qn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _n},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _n},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _n},transmissionSamplerSize:{value:new Cn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _n},attenuationDistance:{value:0},attenuationColor:{value:new Qn(0)},specularColor:{value:new Qn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _n},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _n},anisotropyVector:{value:new Cn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _n}}]),vertexShader:Pn.meshphysical_vert,fragmentShader:Pn.meshphysical_frag};var Gd={r:0,b:0,g:0},ow=new En,sy=new _n;sy.set(-1,0,0,0,1,0,0,0,1);function aw(n,e,t,i,s,r){let o=new Qn(0),l=s===!0?0:1,a,c,g=null,m=0,f=null,x=new WeakMap,_=null;function T(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let p=S.mapping;(p===To||p===ra||p===Ru||p===Cu)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(A):S=e.get(S)}return S}function d(A){let S=A.background,p=x.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},x.set(A,p));let b=A.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==b){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;_===null&&(_=new Em(n)),p.renderTarget=_.fromTexture(S,b,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function u(A){let S=!1,p=T(A);p===null?v(o,l):p&&p.isColor&&(v(p,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(A,S){let p=T(S);p&&p.isCubeTexture?(c===void 0&&(c=new bt(new ac(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:Za(so.backgroundCube.uniforms),vertexShader:so.backgroundCube.vertexShader,fragmentShader:so.backgroundCube.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ow.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sy),c.material.toneMapped=Hn.getTransfer(p.colorSpace)!==ui,(g!==p||m!==p.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,g=p,m=p.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new bt(new _i(2,2),new Bi({name:"BackgroundMaterial",uniforms:Za(so.background.uniforms),vertexShader:so.background.vertexShader,fragmentShader:so.background.fragmentShader,side:sa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=p,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=Hn.getTransfer(p.colorSpace)!==ui,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(g!==p||m!==p.version||f!==n.toneMapping)&&(a.material.needsUpdate=!0,g=p,m=p.version,f=n.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null))}function v(A,S){A.getRGB(Gd,pm(n)),t.buffers.color.setClear(Gd.r,Gd.g,Gd.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),x=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),l=S,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,v(o,l)},render:u,addToRenderList:y,dispose:w}}function lw(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function l(P,z,L,H,F){let k=!1,M=m(P,H,L,z);r!==M&&(r=M,c(r.object)),k=x(P,H,L,F),k&&_(P,H,L,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,w(P,z,L,H),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function a(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function g(P){return n.deleteVertexArray(P)}function m(P,z,L,H){let F=H.wireframe===!0,k=i[z.id];k===void 0&&(k={},i[z.id]=k);let M=P.isInstancedMesh===!0?P.id:0,V=k[M];V===void 0&&(V={},k[M]=V);let O=V[L.id];O===void 0&&(O={},V[L.id]=O);let U=O[F];return U===void 0&&(U=f(a()),O[F]=U),U}function f(P){let z=[],L=[],H=[];for(let F=0;F<t;F++)z[F]=0,L[F]=0,H[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:L,attributeDivisors:H,object:P,attributes:{},index:null}}function x(P,z,L,H){let F=r.attributes,k=z.attributes,M=0,V=L.getAttributes();for(let O in V)if(V[O].location>=0){let J=F[O],he=k[O];if(he===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(he=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(he=P.instanceColor)),J===void 0||J.attribute!==he||he&&J.data!==he.data)return!0;M++}return r.attributesNum!==M||r.index!==H}function _(P,z,L,H){let F={},k=z.attributes,M=0,V=L.getAttributes();for(let O in V)if(V[O].location>=0){let J=k[O];J===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let he={};he.attribute=J,J&&J.data&&(he.data=J.data),F[O]=he,M++}r.attributes=F,r.attributesNum=M,r.index=H}function T(){let P=r.newAttributes;for(let z=0,L=P.length;z<L;z++)P[z]=0}function d(P){u(P,0)}function u(P,z){let L=r.newAttributes,H=r.enabledAttributes,F=r.attributeDivisors;L[P]=1,H[P]===0&&(n.enableVertexAttribArray(P),H[P]=1),F[P]!==z&&(n.vertexAttribDivisor(P,z),F[P]=z)}function y(){let P=r.newAttributes,z=r.enabledAttributes;for(let L=0,H=z.length;L<H;L++)z[L]!==P[L]&&(n.disableVertexAttribArray(L),z[L]=0)}function v(P,z,L,H,F,k,M){M===!0?n.vertexAttribIPointer(P,z,L,F,k):n.vertexAttribPointer(P,z,L,H,F,k)}function w(P,z,L,H){T();let F=H.attributes,k=L.getAttributes(),M=z.defaultAttributeValues;for(let V in k){let O=k[V];if(O.location>=0){let U=F[V];if(U===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(U=P.instanceColor)),U!==void 0){let J=U.normalized,he=U.itemSize,K=e.get(U);if(K===void 0)continue;let X=K.buffer,de=K.type,ge=K.bytesPerElement,Pe=de===n.INT||de===n.UNSIGNED_INT||U.gpuType===ad;if(U.isInterleavedBufferAttribute){let ne=U.data,We=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,pe=U.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let ye=0;ye<O.locationSize;ye++)u(O.location+ye,ne.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ye=0;ye<O.locationSize;ye++)d(O.location+ye);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ye=0;ye<O.locationSize;ye++)v(O.location+ye,he/O.locationSize,de,J,We*ge,(pe+he/O.locationSize*ye)*ge,Pe)}else{if(U.isInstancedBufferAttribute){for(let ne=0;ne<O.locationSize;ne++)u(O.location+ne,U.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ne=0;ne<O.locationSize;ne++)d(O.location+ne);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ne=0;ne<O.locationSize;ne++)v(O.location+ne,he/O.locationSize,de,J,he*ge,he/O.locationSize*ne*ge,Pe)}}else if(M!==void 0){let J=M[V];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(O.location,J);break;case 3:n.vertexAttrib3fv(O.location,J);break;case 4:n.vertexAttrib4fv(O.location,J);break;default:n.vertexAttrib1fv(O.location,J)}}}}y()}function A(){C();for(let P in i){let z=i[P];for(let L in z){let H=z[L];for(let F in H){let k=H[F];for(let M in k)g(k[M].object),delete k[M];delete H[F]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let z=i[P.id];for(let L in z){let H=z[L];for(let F in H){let k=H[F];for(let M in k)g(k[M].object),delete k[M];delete H[F]}}delete i[P.id]}function p(P){for(let z in i){let L=i[z];for(let H in L){let F=L[H];if(F[P.id]===void 0)continue;let k=F[P.id];for(let M in k)g(k[M].object),delete k[M];delete F[P.id]}}}function b(P){for(let z in i){let L=i[z],H=P.isInstancedMesh===!0?P.id:0,F=L[H];if(F!==void 0){for(let k in F){let M=F[k];for(let V in M)g(M[V].object),delete M[V];delete F[k]}delete L[H],Object.keys(L).length===0&&delete i[z]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:T,enableAttribute:d,disableUnusedAttributes:y}}function cw(n,e,t){let i;function s(a){i=a}function r(a,c){n.drawArrays(i,a,c),t.update(c,i,1)}function o(a,c,g){g!==0&&(n.drawArraysInstanced(i,a,c,g),t.update(c,i,g))}function l(a,c,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,c,0,g);let f=0;for(let x=0;x<g;x++)f+=c[x];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function uw(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Ds&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let b=p===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ar&&p!==lr&&!b&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",g=a(c);g!==c&&(yn("WebGLRenderer:",c,"not supported, using",g,"instead."),c=g);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&yn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&yn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:w,maxSamples:A,samples:S}}function hw(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Fr,l=new _n,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let x=m.length!==0||f||i!==0||s;return s=f,i=m.length,x},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=g(m,f,0)},this.setState=function(m,f,x){let _=m.clippingPlanes,T=m.clipIntersection,d=m.clipShadows,u=n.get(m);if(!s||_===null||_.length===0||r&&!d)r?g(null):c();else{let y=r?0:i,v=y*4,w=u.clippingState||null;a.value=w,w=g(_,f,v,x);for(let A=0;A!==v;++A)w[A]=t[A];u.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function g(m,f,x,_){let T=m!==null?m.length:0,d=null;if(T!==0){if(d=a.value,_!==!0||d===null){let u=x+T*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(d===null||d.length<u)&&(d=new Float32Array(u));for(let v=0,w=x;v!==T;++v,w+=4)o.copy(m[v]).applyMatrix4(y,l),o.normal.toArray(d,w),d[w+3]=o.constant}a.value=d,a.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,d}}var zx=256,fw=3,dw=20,ry=256,oy=16,pw=3,mw=new fe,gw=new Qn,$d=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:l=mw}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);let m=a.autoClear,f=a.autoClearColor,x=a.autoClearDepth,_=a.autoClearStencil,T=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,T===null&&(e.background=a.getClearColor(gw));let d=new cc(i,s,g);return d.position.copy(l),d.update(a,e),a.autoClear=m,a.autoClearColor=f,a.autoClearDepth=x,a.autoClearStencil=_,e.background=T,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zx,Wd(e))}_fromTexture(e,t){e.mapping===To||e.mapping===ra?this._setSize(e.image.length===0?zx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Yd(e,!1,!1),i=Math.log2(e)-fw;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xw(),this._integrationMaterial=yw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/oy);for(let o=0;o<=i;o++){let l=n.lodToRoughness(o,i);if(o>i-pw)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(ry*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vw());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function xw(){return mc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ry}u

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
	`)}function yw(){return mc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:oy}},`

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
	`)}function vw(){return mc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dw}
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
	`)}function _w(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,x=!1){return f==null?null:x?o(f):r(f)}function r(f){if(f&&f.isTexture){let x=f.mapping;if(x===Ru||x===Cu)if(e.has(f)){let _=e.get(f).texture;return l(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let T=new zu(_.height);return T.fromEquirectangularTexture(n,f),e.set(f,T),f.addEventListener("dispose",c),l(T.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let x=f.mapping,_=x===Ru||x===Cu,T=x===To||x===ra;if(_||T){let d=t.get(f),u=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return i===null&&(i=new $d(n)),d=_?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let y=f.image;return _&&y&&y.height>0||T&&y&&a(y)?(i===null&&(i=new $d(n)),d=_?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",g),d.texture):null}}}return f}function l(f,x){return x===Ru?f.mapping=To:x===Cu&&(f.mapping=ra),f}function a(f){let x=0,_=6;for(let T=0;T<_;T++)f[T]!==void 0&&x++;return x===_}function c(f){let x=f.target;x.removeEventListener("dispose",c);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function g(f){let x=f.target;x.removeEventListener("dispose",g);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function bw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Zr("WebGLRenderer: "+i+" extension not supported."),s}}}function Sw(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function l(_){a(_.target)}function a(_){_.index!==null&&e.remove(_.index);for(let d in _.attributes)e.remove(_.attributes[d]);_.removeEventListener("dispose",l),delete s[_.id],o.unregister(_);let T=r.get(_);T&&(e.remove(T),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,T){return s[T.id]!==void 0||(T.addEventListener("dispose",l),s[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function g(_){let T=_.attributes;for(let d in T)e.update(T[d],n.ARRAY_BUFFER)}function m(_){let T=_.index,d=_.attributes.position,u=0;if(d===void 0)return;let y=T!==null?T.count:d.count-1,v=d.count>=65535?mu:pu,w=new v(Math.ceil(y/3)*6,1),A=w.array;if(T!==null){let p=T.array;u=T.version;for(let b=0,C=0;b<y;b+=3){let R=p[b+0],P=p[b+1],z=p[b+2];A[C++]=R,A[C++]=P,A[C++]=P,A[C++]=z,A[C++]=z,A[C++]=R}}else{u=d.version;for(let p=0,b=0;p<y;p+=3){let C=p+0,R=p+1,P=p+2;A[b++]=C,A[b++]=R,A[b++]=R,A[b++]=P,A[b++]=P,A[b++]=C}}w.version=u;let S=r.get(_);S&&e.remove(S),r.set(_,w)}function f(_){let T=r.get(_);if(T){let d=_.index;d!==null&&T.version<d.version&&m(_)}else m(_);return r.get(_)}function x(){for(let _ in s){let T=s[_].deref();T!==void 0&&a(T)}}return{get:c,update:g,getWireframeAttribute:f,dispose:x}}function ww(n,e,t){let i;function s(m){i=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function a(m,f){n.drawElements(i,f,r,m*o),t.update(f,i,1)}function c(m,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,m*o,x),t.update(f,i,x))}function g(m,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,m,0,x);let T=0;for(let d=0;d<x;d++)T+=f[d];t.update(T,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=g}function Mw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:xn("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ew(n,e,t){let i=new WeakMap,s=new gi;function r(o,l,a){let c=o.morphTargetInfluences,g=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=g!==void 0?g.length:0,f=i.get(l);if(f===void 0||f.count!==m){let C=function(){p.dispose(),i.delete(l),l.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let x=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],v=0;x===!0&&(v=1),_===!0&&(v=2),T===!0&&(v=3);let w=l.attributes.position.count*v,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*A*4*m),p=new hu(S,w,A,m);p.type=lr,p.needsUpdate=!0;let b=v*4;for(let R=0;R<m;R++){let P=d[R],z=u[R],L=y[R],H=w*A*4*R;for(let F=0;F<P.count;F++){let k=F*b;x===!0&&(s.fromBufferAttribute(P,F),S[H+k+0]=s.x,S[H+k+1]=s.y,S[H+k+2]=s.z,S[H+k+3]=0),_===!0&&(s.fromBufferAttribute(z,F),S[H+k+4]=s.x,S[H+k+5]=s.y,S[H+k+6]=s.z,S[H+k+7]=0),T===!0&&(s.fromBufferAttribute(L,F),S[H+k+8]=s.x,S[H+k+9]=s.y,S[H+k+10]=s.z,S[H+k+11]=L.itemSize===4?s.w:1)}}f={count:m,texture:p,size:new Cn(w,A)},i.set(l,f),l.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let T=0;T<c.length;T++)x+=c[T];let _=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(n,"morphTargetBaseInfluence",_),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Tw(n,e,t,i,s){let r=new WeakMap;function o(c){let g=s.render.frame,m=c.geometry,f=e.get(c,m);if(r.get(f)!==g&&(e.update(f),r.set(f,g)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==g&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,g))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==g&&(x.update(),r.set(x,g))}return f}function l(){r=new WeakMap}function a(c){let g=c.target;g.removeEventListener("dispose",a),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:l}}var Aw={[Xp]:"LINEAR_TONE_MAPPING",[Yp]:"REINHARD_TONE_MAPPING",[$p]:"CINEON_TONE_MAPPING",[Jp]:"ACES_FILMIC_TONE_MAPPING",[Kp]:"AGX_TONE_MAPPING",[jp]:"NEUTRAL_TONE_MAPPING",[Zp]:"CUSTOM_TONE_MAPPING"};function Rw(n,e,t,i,s,r){let o=new Ls(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,g=new Li;g.setAttribute("position",new zi([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new zi([0,2,0,0,2,0],2));let m=new Hf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new bt(g,m),x=new ed(-1,1,1,-1,0,1),_=null,T=null,d=!1,u,y=null,v=[],w=!1,A=performance.now();this.setSize=function(S,p){o.setSize(S,p),l!==null&&l.setSize(S,p),a!==null&&a.setSize(S,p);for(let b=0;b<v.length;b++){let C=v[b];C.setSize&&C.setSize(S,p)}},this.setEffects=function(S){v=S,w=v.length>0&&v[0].isRenderPass===!0;let p=o.width,b=o.height;v.length>0&&l===null&&(l=new Ls(p,b,{type:kr,depthBuffer:!1,stencilBuffer:!1}),a=new Ls(p,b,{type:kr,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&v.some(R=>R.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Eo(p,b),r===!0&&(c.format=no,c.type=$a)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let R=0;R<v.length;R++){let P=v[R];P.setSize&&P.setSize(p,b),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,p){if(d||S.toneMapping===to&&v.length===0)return!1;if(y=p,p!==null){let b=p.width,C=p.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return w===!1&&S.setRenderTarget(o),u=S.toneMapping,S.toneMapping=to,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=u,d=!0;let p=performance.now(),b=(p-A)/1e3;A=p;let C=o,R=l;for(let P=0;P<v.length;P++){let z=v[P];z.enabled!==!1&&(z.render(S,R,C,b),z.needsSwap!==!1&&(C=R,R=R===l?a:l))}if(_!==S.outputColorSpace||T!==S.toneMapping){_=S.outputColorSpace,T=S.toneMapping,m.defines={},Hn.getTransfer(_)===ui&&(m.defines.SRGB_TRANSFER="");let P=Aw[T];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(y),S.render(f,x),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),g.dispose(),m.dispose()}}var ay=new Ps,ly=new Eo(1,1),cy=new xu(1),uy=new hu,hy=new Ff,fy=new gu,Bx=[],Hx=[],Vx=new Float32Array(16),Wx=new Float32Array(9),Gx=new Float32Array(4);function gc(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Bx[s];if(r===void 0&&(r=new Float32Array(s),Bx[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function Ki(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ji(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zd(n,e){let t=Hx[e];t===void 0&&(t=new Int32Array(e),Hx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Iw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ki(t,e))return;n.uniform2fv(this.addr,e),ji(t,e)}}function Pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ki(t,e))return;n.uniform3fv(this.addr,e),ji(t,e)}}function Lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ki(t,e))return;n.uniform4fv(this.addr,e),ji(t,e)}}function Dw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ki(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ji(t,e)}else{if(Ki(t,i))return;Gx.set(i),n.uniformMatrix2fv(this.addr,!1,Gx),ji(t,i)}}function Nw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ki(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ji(t,e)}else{if(Ki(t,i))return;Wx.set(i),n.uniformMatrix3fv(this.addr,!1,Wx),ji(t,i)}}function Uw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ki(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ji(t,e)}else{if(Ki(t,i))return;Vx.set(i),n.uniformMatrix4fv(this.addr,!1,Vx),ji(t,i)}}function Fw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ow(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ki(t,e))return;n.uniform2iv(this.addr,e),ji(t,e)}}function kw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ki(t,e))return;n.uniform3iv(this.addr,e),ji(t,e)}}function zw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ki(t,e))return;n.uniform4iv(this.addr,e),ji(t,e)}}function Bw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ki(t,e))return;n.uniform2uiv(this.addr,e),ji(t,e)}}function Vw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ki(t,e))return;n.uniform3uiv(this.addr,e),ji(t,e)}}function Ww(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ki(t,e))return;n.uniform4uiv(this.addr,e),ji(t,e)}}function Kd(n){return n.version===0&&(n.compareFunction=um,n.needsUpdate=!0),n}function Gw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Kd(ly):r=ay,t.setTexture2D(e||r,s)}function qw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||hy,s)}function Xw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Kd(cy):r=fy,t.setTextureCube(e||r,s)}function Yw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||uy,s)}function $w(n){switch(n){case 5126:return Cw;case 35664:return Iw;case 35665:return Pw;case 35666:return Lw;case 35674:return Dw;case 35675:return Nw;case 35676:return Uw;case 5124:case 35670:return Fw;case 35667:case 35671:return Ow;case 35668:case 35672:return kw;case 35669:case 35673:return zw;case 5125:return Bw;case 36294:return Hw;case 36295:return Vw;case 36296:return Ww;case 35678:case 36198:case 36298:case 36306:case 35682:return Gw;case 35679:case 36299:case 36307:return qw;case 35680:case 36300:case 36308:case 36293:return Xw;case 36289:case 36303:case 36311:case 36292:return Yw}}function Jw(n,e){n.uniform1fv(this.addr,e)}function Zw(n,e){let t=gc(e,this.size,2);n.uniform2fv(this.addr,t)}function Kw(n,e){let t=gc(e,this.size,3);n.uniform3fv(this.addr,t)}function jw(n,e){let t=gc(e,this.size,4);n.uniform4fv(this.addr,t)}function Qw(n,e){let t=gc(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function eM(n,e){let t=gc(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function tM(n,e){let t=gc(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function nM(n,e){n.uniform1iv(this.addr,e)}function iM(n,e){n.uniform2iv(this.addr,e)}function sM(n,e){n.uniform3iv(this.addr,e)}function rM(n,e){n.uniform4iv(this.addr,e)}function oM(n,e){n.uniform1uiv(this.addr,e)}function aM(n,e){n.uniform2uiv(this.addr,e)}function lM(n,e){n.uniform3uiv(this.addr,e)}function cM(n,e){n.uniform4uiv(this.addr,e)}function uM(n,e,t){let i=this.cache,s=e.length,r=Zd(t,s);Ki(i,r)||(n.uniform1iv(this.addr,r),ji(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Kd(ly):o=ay;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function hM(n,e,t){let i=this.cache,s=e.length,r=Zd(t,s);Ki(i,r)||(n.uniform1iv(this.addr,r),ji(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hy,r[o])}function fM(n,e,t){let i=this.cache,s=e.length,r=Zd(t,s);Ki(i,r)||(n.uniform1iv(this.addr,r),ji(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Kd(cy):o=fy;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function dM(n,e,t){let i=this.cache,s=e.length,r=Zd(t,s);Ki(i,r)||(n.uniform1iv(this.addr,r),ji(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||uy,r[o])}function pM(n){switch(n){case 5126:return Jw;case 35664:return Zw;case 35665:return Kw;case 35666:return jw;case 35674:return Qw;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return sM;case 35669:case 35673:return rM;case 5125:return oM;case 36294:return aM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return dM}}var Tm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$w(t.type)}},Am=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pM(t.type)}},Rm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},wm=/(\w+)(\])?(\[|\.)?/g;function qx(n,e){n.seq.push(e),n.map[e.id]=e}function mM(n,e,t){let i=n.name,s=i.length;for(wm.lastIndex=0;;){let r=wm.exec(i),o=wm.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){qx(t,c===void 0?new Tm(l,n,e):new Am(l,n,e));break}else{let m=t.map[l];m===void 0&&(m=new Rm(l),qx(t,m)),t=m}}}var pc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);mM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=i[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Xx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var gM=37297,xM=0;function yM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var Yx=new _n;function vM(n){Hn._getMatrix(Yx,Hn.workingColorSpace,n);let e=`mat3( ${Yx.elements.map(t=>t.toFixed(4))} )`;switch(Hn.getTransfer(n)){case cu:return[e,"LinearTransferOETF"];case ui:return[e,"sRGBTransferOETF"];default:return yn("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $x(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+yM(n.getShaderSource(e),l)}else return r}function _M(n,e){let t=vM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bM={[Xp]:"Linear",[Yp]:"Reinhard",[$p]:"Cineon",[Jp]:"ACESFilmic",[Kp]:"AgX",[jp]:"Neutral",[Zp]:"Custom"};function SM(n,e){let t=bM[e];return t===void 0?(yn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qd=new fe;function wM(){Hn.getLuminanceCoefficients(qd);let n=qd.x.toFixed(4),e=qd.y.toFixed(4),t=qd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ku).join(`
`)}function EM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function TM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function ku(n){return n!==""}function Jx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var AM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cm(n){return n.replace(AM,RM)}function RM(n,e){let t=Pn[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cm(t)}var CM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kx(n){return n.replace(CM,IM)}function IM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var PM={[Tu]:"SHADOWMAP_TYPE_PCF",[uc]:"SHADOWMAP_TYPE_VSM"};function LM(n){return PM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var DM={[ra]:"ENVMAP_MODE_REFRACTION"};function NM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":DM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var UM={[qp]:"ENVMAP_BLENDING_MULTIPLY",[gx]:"ENVMAP_BLENDING_MIX",[xx]:"ENVMAP_BLENDING_ADD"};function FM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":UM[n.combine]||"ENVMAP_BLENDING_NONE"}function OM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=LM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=NM(t),m=FM(t),f=MM(t),x=EM(r),_=s.createProgram(),T,d,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ku).join(`
`),T.length>0&&(T+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ku).join(`
`),d.length>0&&(d+=`
`)):(T=[jx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ku).join(`
`),d=[jx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==to?"#define TONE_MAPPING":"",t.toneMapping!==to?Pn.tonemapping_pars_fragment:"",t.toneMapping!==to?SM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pn.colorspace_pars_fragment,_M("linearToOutputTexel",t.outputColorSpace),wM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ku).join(`
`)),o=Cm(o),o=Jx(o,t),o=Zx(o,t),l=Cm(l),l=Jx(l,t),l=Zx(l,t),o=Kx(o),l=Kx(l),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,d=["#define varying in",t.glslVersion===hm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=u+T+o,v=u+d+l,w=Xx(s,s.VERTEX_SHADER,y),A=Xx(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(A)||"",H=P.trim(),F=z.trim(),k=L.trim(),M=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(M=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,A);else{let O=$x(s,w,"vertex"),U=$x(s,A,"fragment");xn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+O+`
`+U)}else H!==""?yn("WebGLProgram: Program Info Log:",H):(F===""||k==="")&&(V=!1);V&&(R.diagnostics={runnable:M,programLog:H,vertexShader:{log:F,prefix:T},fragmentShader:{log:k,prefix:d}})}s.deleteShader(w),s.deleteShader(A),p=new pc(s,_),b=TM(s,_)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,gM)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}var kM=0,Im=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pm(e),t.set(e,i)),i}},Pm=class{constructor(e){this.id=kM++,this.code=e,this.usedTimes=0}};function zM(n){return n===oa||n===Nu||n===Uu}function BM(n,e,t,i,s,r){let o=new fu,l=new Im,a=new Set,c=[],g=new Map,m=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(p){return a.add(p),p===0?"uv":`uv${p}`}function _(p,b,C,R,P,z){let L=R.fog,H=P.geometry,F=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,M=e.get(p.envMap||F,k),V=f[p.type],O=i.precision;p.precision!==null&&(O=i.getMaxPrecision(p.precision),O!==p.precision&&yn("WebGLProgram.getParameters:",p.precision,"not supported, using",O,"instead."));let U=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,J=U!==void 0?U.length:0,he=0;H.morphAttributes.position!==void 0&&(he=1),H.morphAttributes.normal!==void 0&&(he=2),H.morphAttributes.color!==void 0&&(he=3);let K,X,de,ge;if(V){let xt=so[V];K=xt.vertexShader,X=xt.fragmentShader}else{K=p.vertexShader,X=p.fragmentShader;let xt=l.getVertexShaderStage(p),fn=l.getFragmentShaderStage(p);l.update(p,xt,fn),de=xt.id,ge=fn.id}let Pe=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),We=P.isInstancedMesh===!0,pe=P.isBatchedMesh===!0,ye=!!p.map,Q=!!p.matcap,Me=!!M,Ve=Me&&M.isPMREMTexture===!0,ct=!!p.aoMap,_e=!!p.lightMap,Qe=!!p.bumpMap&&p.wireframe===!1,et=!!p.normalMap,Dt=!!p.displacementMap,Be=!!p.emissiveMap,De=!!p.metalnessMap,Ge=!!p.roughnessMap,qe=p.anisotropy>0,Y=p.clearcoat>0,mt=p.diffuseRoughness>0,zt=p.dispersion>0,wt=p.retroreflectivity>0,be=p.iridescence>0,h=p.sheen>0,xe=p.transmission>0,Ce=qe&&!!p.anisotropyMap,D=Y&&!!p.clearcoatMap,I=Y&&!!p.clearcoatNormalMap,ee=Y&&!!p.clearcoatRoughnessMap,Te=mt&&!!p.diffuseRoughnessMap,ue=be&&!!p.iridescenceMap,Ae=be&&!!p.iridescenceThicknessMap,Fe=h&&!!p.sheenColorMap,G=h&&!!p.sheenRoughnessMap,Ne=!!p.specularMap,Je=!!p.specularColorMap,dt=!!p.specularIntensityMap,Z=xe&&!!p.transmissionMap,ze=xe&&!!p.thicknessMap,tt=!!p.gradientMap,at=!!p.alphaMap,St=p.alphaTest>0,pt=!!p.alphaHash,Kt=!!p.extensions,je=to;p.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(je=n.toneMapping);let cn=Ve?M.isCompressedCubeTexture?M.image[0].mipmaps:M.mipmaps:null,Ut={shaderID:V,shaderType:p.type,shaderName:p.name,vertexShader:K,fragmentShader:X,defines:p.defines,customVertexShaderID:de,customFragmentShaderID:ge,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:O,batching:pe,batchingColor:pe&&P._colorsTexture!==null,instancing:We,instancingColor:We&&P.instanceColor!==null,instancingMorph:We&&P.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Hn.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ye,matcap:Q,envMap:Me,envMapMode:Me&&M.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?cn.length-1:null,envMapSize:Ve?cn[0].width:null,aoMap:ct,lightMap:_e,bumpMap:Qe,normalMap:et,displacementMap:Dt,emissiveMap:Be,normalMapObjectSpace:et&&p.normalMapType===_x,normalMapTangentSpace:et&&p.normalMapType===am,packedNormalMap:et&&p.normalMapType===am&&zM(p.normalMap.format),metalnessMap:De,roughnessMap:Ge,anisotropy:qe,anisotropyMap:Ce,clearcoat:Y,clearcoatMap:D,clearcoatNormalMap:I,clearcoatRoughnessMap:ee,diffuseRoughness:mt,diffuseRoughnessMap:Te,dispersion:zt,retroreflection:wt,iridescence:be,iridescenceMap:ue,iridescenceThicknessMap:Ae,sheen:h,sheenColorMap:Fe,sheenRoughnessMap:G,specularMap:Ne,specularColorMap:Je,specularIntensityMap:dt,transmission:xe,transmissionMap:Z,thicknessMap:ze,gradientMap:tt,opaque:p.transparent===!1&&p.blending===hc&&p.alphaToCoverage===!1,alphaMap:at,alphaTest:St,alphaHash:pt,combine:p.combine,mapUv:ye&&x(p.map.channel),aoMapUv:ct&&x(p.aoMap.channel),lightMapUv:_e&&x(p.lightMap.channel),bumpMapUv:Qe&&x(p.bumpMap.channel),normalMapUv:et&&x(p.normalMap.channel),displacementMapUv:Dt&&x(p.displacementMap.channel),emissiveMapUv:Be&&x(p.emissiveMap.channel),metalnessMapUv:De&&x(p.metalnessMap.channel),roughnessMapUv:Ge&&x(p.roughnessMap.channel),anisotropyMapUv:Ce&&x(p.anisotropyMap.channel),clearcoatMapUv:D&&x(p.clearcoatMap.channel),clearcoatNormalMapUv:I&&x(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&x(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&x(p.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&x(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&x(p.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(p.sheenColorMap.channel),sheenRoughnessMapUv:G&&x(p.sheenRoughnessMap.channel),specularMapUv:Ne&&x(p.specularMap.channel),specularColorMapUv:Je&&x(p.specularColorMap.channel),specularIntensityMapUv:dt&&x(p.specularIntensityMap.channel),transmissionMapUv:Z&&x(p.transmissionMap.channel),thicknessMapUv:ze&&x(p.thicknessMap.channel),alphaMapUv:at&&x(p.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(et||qe),vertexNormals:!!H.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&(ye||at),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||H.attributes.normal===void 0&&et===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ne,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:he,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:ye&&p.map.isVideoTexture===!0&&Hn.getTransfer(p.map.colorSpace)===ui,decodeVideoTextureEmissive:Be&&p.emissiveMap.isVideoTexture===!0&&Hn.getTransfer(p.emissiveMap.colorSpace)===ui,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===eo,flipSided:p.side===us,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Kt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&p.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ut.vertexUv1s=a.has(1),Ut.vertexUv2s=a.has(2),Ut.vertexUv3s=a.has(3),a.clear(),Ut}function T(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)b.push(C),b.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(d(b,p),u(b,p)),b.push(p.customProgramCacheKey),b.join()}function d(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function u(p,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function y(p){let b=f[p.type],C;if(b){let R=so[b];C=Dx.clone(R.uniforms)}else C=p.uniforms;return C}function v(p,b){let C=g.get(b);return C!==void 0?++C.usedTimes:(C=new OM(n,b,p,s),c.push(C),g.set(b,C)),C}function w(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),g.delete(p.cacheKey),p.destroy()}}function A(p){l.remove(p)}function S(){l.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:y,acquireProgram:v,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:S}}function HM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,a){n.get(o)[l]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function VM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Qx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ey(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let x=0;return f.isInstancedMesh&&(x+=2),f.isSkinnedMesh&&(x+=1),x}function l(f,x,_,T,d,u){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:x,material:_,materialVariant:o(f),groupOrder:T,renderOrder:f.renderOrder,z:d,group:u},n[e]=y):(y.id=f.id,y.object=f,y.geometry=x,y.material=_,y.materialVariant=o(f),y.groupOrder=T,y.renderOrder=f.renderOrder,y.z=d,y.group=u),e++,y}function a(f,x,_,T,d,u,y){y.reversedDepth===!0&&(d=-d);let v=l(f,x,_,T,d,u);_.transmission>0?i.push(v):_.transparent===!0?s.push(v):t.push(v)}function c(f,x,_,T,d,u){let y=l(f,x,_,T,d,u);_.transmission>0?i.unshift(y):_.transparent===!0?s.unshift(y):t.unshift(y)}function g(f,x){t.length>1&&t.sort(f||VM),i.length>1&&i.sort(x||Qx),s.length>1&&s.sort(x||Qx)}function m(){for(let f=e,x=n.length;f<x;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:m,sort:g}}function WM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ey,n.set(i,[o])):s>=r.length?(o=new ey,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function GM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new fe,color:new Qn};break;case"SpotLight":t={position:new fe,direction:new fe,color:new Qn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new fe,color:new Qn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new fe,skyColor:new Qn,groundColor:new Qn};break;case"RectAreaLight":t={color:new Qn,position:new fe,halfWidth:new fe,halfHeight:new fe};break}return n[e.id]=t,t}}}function qM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Cn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Cn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Cn,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var XM=0;function YM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $M(n){let e=new GM,t=qM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new fe,r=new En,o=new En;function l(c){let g=0,m=0,f=0,x=0,_=0,T=0,d=0,u=0,y=0,v=0,w=0,A=0,S=0,p=0,b=0,C=0;c.sort(YM);for(let P=0,z=c.length;P<z;P++){let L=c[P],H=L.color,F=L.intensity,k=L.distance,M=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===oa?M=L.shadow.map.texture:M=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)g+=H.r*F,m+=H.g*F,f+=H.b*F;else if(L.isSunLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,U=t.get(L);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[_]=U,i.sunShadowMap[_]=M;let J=O.getViewportCount();for(let he=0;he<J;he++)i.sunShadowMatrix[T+he]=O.getMatrix(he),i.sunShadowCascade[T+he]=O._cascadeData[he];T+=J,_++}i.sun[x]=V,x++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,U=t.get(L);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=M,i.directionalShadowMatrix[d]=L.shadow.matrix,A++}i.directional[d]=V,d++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(H).multiplyScalar(F),V.distance=k,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[y]=V;let O=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,O.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[y]=O.matrix,L.castShadow){let U=t.get(L);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,i.spotShadow[y]=U,i.spotShadowMap[y]=M,p++}y++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(H).multiplyScalar(F),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=V,v++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let O=L.shadow,U=t.get(L);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,U.shadowCameraNear=O.camera.near,U.shadowCameraFar=O.camera.far,i.pointShadow[u]=U,i.pointShadowMap[u]=M,i.pointShadowMatrix[u]=L.shadow.matrix,S++}i.point[u]=V,u++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(F),V.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[w]=V,w++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Wt.LTC_FLOAT_1,i.rectAreaLTC2=Wt.LTC_FLOAT_2):(i.rectAreaLTC1=Wt.LTC_HALF_1,i.rectAreaLTC2=Wt.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=m,i.ambient[2]=f;let R=i.hash;(R.sunLength!==x||R.directionalLength!==d||R.pointLength!==u||R.spotLength!==y||R.rectAreaLength!==v||R.hemiLength!==w||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==p||R.numSpotMaps!==b)&&(i.sun.length=x,i.directional.length=d,i.spot.length=y,i.rectArea.length=v,i.point.length=u,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,R.sunLength=x,R.directionalLength=d,R.pointLength=u,R.spotLength=y,R.rectAreaLength=v,R.hemiLength=w,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=p,R.numSpotMaps=b,i.version=XM++)}function a(c,g){let m=0,f=0,x=0,_=0,T=0,d=0,u=g.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let w=c[y];if(w.isSunLight){let A=i.sun[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(u),m++}else if(w.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),f++}else if(w.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(u),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),_++}else if(w.isRectAreaLight){let A=i.rectArea[T];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(u),o.identity(),r.copy(w.matrixWorld),r.premultiply(u),o.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),T++}else if(w.isPointLight){let A=i.point[x];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(u),x++}else if(w.isHemisphereLight){let A=i.hemi[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(u),d++}}}return{setup:l,setupView:a,state:i}}function ty(n){let e=new $M(n),t=[],i=[],s=[];function r(m){g.camera=m,t.length=0,i.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):t.push(m)}function l(m){i.push(m)}function a(){e.setup(t),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){e.setupView(t,m)}let g={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:g,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function JM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new ty(n),e.set(s,[l])):r>=o.length?(l=new ty(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KM=`uniform sampler2D shadow_pass;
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
}`,jM=[new fe(1,0,0),new fe(-1,0,0),new fe(0,1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1)],QM=[new fe(0,-1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1),new fe(0,-1,0),new fe(0,-1,0)],ny=new En,Ou=new fe,Mm=new fe;function eE(n,e,t){let i=new qa,s=new Cn,r=new Cn,o=new gi,l=new Vf,a=new Wf,c={},g=t.maxTextureSize,m={[sa]:us,[us]:sa,[eo]:eo},f=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Cn},radius:{value:4}},vertexShader:ZM,fragmentShader:KM}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let _=new Li;_.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new bt(_,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let u=this.type;this.render=function(S,p,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===tx&&(yn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tu);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Xa),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let L=u!==this.type;L&&p.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(F=>F.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,F=S.length;H<F;H++){let k=S[H],M=k.shadow;if(M===void 0){yn("WebGLShadowMap:",k,"has no shadow.");continue}if(M.autoUpdate===!1&&M.needsUpdate===!1)continue;s.copy(M.mapSize);let V=M.getFrameExtents();s.multiply(V),r.copy(M.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/V.x),s.x=r.x*V.x,M.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/V.y),s.y=r.y*V.y,M.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(M.camera._reversedDepth=O,M.map===null||L===!0){if(M.map!==null&&(M.map.depthTexture!==null&&(M.map.depthTexture.dispose(),M.map.depthTexture=null),M.map.dispose()),this.type===uc){if(k.isPointLight){yn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}M.map=new Ls(s.x,s.y,{format:oa,type:kr,minFilter:Pi,magFilter:Pi,generateMipmaps:!1}),M.map.texture.name=k.name+".shadowMap",M.map.depthTexture=new Eo(s.x,s.y,lr),M.map.depthTexture.name=k.name+".shadowMapDepth",M.map.depthTexture.format=Kr,M.map.depthTexture.compareFunction=null,M.map.depthTexture.minFilter=vi,M.map.depthTexture.magFilter=vi}else k.isPointLight?(M.map=new zu(s.x),M.map.depthTexture=new xu(s.x,Or)):(M.map=new Ls(s.x,s.y),M.map.depthTexture=new Eo(s.x,s.y,Or)),M.map.depthTexture.name=k.name+".shadowMap",M.map.depthTexture.format=Kr,this.type===Tu?(M.map.depthTexture.compareFunction=O?cm:lm,M.map.depthTexture.minFilter=Pi,M.map.depthTexture.magFilter=Pi):(M.map.depthTexture.compareFunction=null,M.map.depthTexture.minFilter=vi,M.map.depthTexture.magFilter=vi);M.camera.updateProjectionMatrix()}M.map.isWebGLCubeRenderTarget!==!0&&(M.map.width!==s.x||M.map.height!==s.y)&&M.map.setSize(s.x,s.y);let U=M.map.isWebGLCubeRenderTarget?6:M.getViewportCount();k.isPointLight!==!0&&M.updateMatrices(k,b);let J=(M.camera.layers.mask&4294967294)!==0?M.camera.layers:b.layers;for(let he=0;he<U;he++){let K=M.getCamera(he);if(k.isPointLight){let X=M.camera,de=M.matrix,ge=k.distance||X.far;ge!==X.far&&(X.far=ge,X.updateProjectionMatrix()),Ou.setFromMatrixPosition(k.matrixWorld),X.position.copy(Ou),Mm.copy(X.position),Mm.add(jM[he]),X.up.copy(QM[he]),X.lookAt(Mm),X.updateMatrixWorld(),de.makeTranslation(-Ou.x,-Ou.y,-Ou.z),ny.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),M._frustum.setFromProjectionMatrix(ny,X.coordinateSystem,X.reversedDepth)}if(M.map.isWebGLCubeRenderTarget)n.setRenderTarget(M.map,he),n.clear();else{he===0&&(n.setRenderTarget(M.map),n.clear());let X=M.getViewport(he);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),z.viewport(o)}i=M.getFrustum(he),w(p,b,K,k,J,this.type)}M.isPointLightShadow!==!0&&this.type===uc&&y(M,b),M.needsUpdate=!1}u=this.type,d.needsUpdate=!1,n.setRenderTarget(C,R,P)};function y(S,p){let b=e.update(T);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,x.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ls(s.x,s.y,{format:oa,type:kr}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(p,null,b,f,T,null),x.uniforms.shadow_pass.value=S.mapPass.texture,x.uniforms.resolution.value.set(S.map.width,S.map.height),x.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(p,null,b,x,T,null)}function v(S,p,b,C){let R=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=b.isPointLight===!0?a:l,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let z=R.uuid,L=p.uuid,H=c[z];H===void 0&&(H={},c[z]=H);let F=H[L];F===void 0&&(F=R.clone(),H[L]=F,p.addEventListener("dispose",A)),R=F}if(R.visible=p.visible,R.wireframe=p.wireframe,C===uc?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:m[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=n.properties.get(R);z.light=b}return R}function w(S,p,b,C,R,P){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===uc)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let H=e.update(S),F=S.material;if(Array.isArray(F)){let k=H.groups;for(let M=0,V=k.length;M<V;M++){let O=k[M],U=F[O.materialIndex];if(U&&U.visible){let J=v(S,U,C,P);S.onBeforeShadow(n,S,p,b,H,J,O),n.renderBufferDirect(b,null,H,J,S,O),S.onAfterShadow(n,S,p,b,H,J,O)}}}else if(F.visible){let k=v(S,F,C,P);S.onBeforeShadow(n,S,p,b,H,k,null),n.renderBufferDirect(b,null,H,k,S,null),S.onAfterShadow(n,S,p,b,H,k,null)}}let L=S.children;for(let H=0,F=L.length;H<F;H++)w(L[H],p,b,C,R,P)}function A(S){S.target.removeEventListener("dispose",A);for(let b in c){let C=c[b],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function tE(n,e){function t(){let Z=!1,ze=new gi,tt=null,at=new gi(0,0,0,0);return{setMask:function(St){tt!==St&&!Z&&(n.colorMask(St,St,St,St),tt=St)},setLocked:function(St){Z=St},setClear:function(St,pt,Kt,je,cn){cn===!0&&(St*=je,pt*=je,Kt*=je),ze.set(St,pt,Kt,je),at.equals(ze)===!1&&(n.clearColor(St,pt,Kt,je),at.copy(ze))},reset:function(){Z=!1,tt=null,at.set(-1,0,0,0)}}}function i(){let Z=!1,ze=!1,tt=null,at=null,St=null;return{setReversed:function(pt){if(ze!==pt){let Kt=e.get("EXT_clip_control");pt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),ze=pt;let je=St;St=null,this.setClear(je)}},getReversed:function(){return ze},setTest:function(pt){pt?ne(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(pt){tt!==pt&&!Z&&(n.depthMask(pt),tt=pt)},setFunc:function(pt){if(ze&&(pt=Px[pt]),at!==pt){switch(pt){case Mf:n.depthFunc(n.NEVER);break;case Ef:n.depthFunc(n.ALWAYS);break;case Tf:n.depthFunc(n.LESS);break;case nc:n.depthFunc(n.LEQUAL);break;case Af:n.depthFunc(n.EQUAL);break;case Rf:n.depthFunc(n.GEQUAL);break;case Cf:n.depthFunc(n.GREATER);break;case If:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=pt}},setLocked:function(pt){Z=pt},setClear:function(pt){St!==pt&&(St=pt,ze&&(pt=1-pt),n.clearDepth(pt))},reset:function(){Z=!1,tt=null,at=null,St=null,ze=!1}}}function s(){let Z=!1,ze=null,tt=null,at=null,St=null,pt=null,Kt=null,je=null,cn=null;return{setTest:function(Ut){Z||(Ut?ne(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Ut){ze!==Ut&&!Z&&(n.stencilMask(Ut),ze=Ut)},setFunc:function(Ut,xt,fn){(tt!==Ut||at!==xt||St!==fn)&&(n.stencilFunc(Ut,xt,fn),tt=Ut,at=xt,St=fn)},setOp:function(Ut,xt,fn){(pt!==Ut||Kt!==xt||je!==fn)&&(n.stencilOp(Ut,xt,fn),pt=Ut,Kt=xt,je=fn)},setLocked:function(Ut){Z=Ut},setClear:function(Ut){cn!==Ut&&(n.clearStencil(Ut),cn=Ut)},reset:function(){Z=!1,ze=null,tt=null,at=null,St=null,pt=null,Kt=null,je=null,cn=null}}}let r=new t,o=new i,l=new s,a={},c=new WeakMap,g={},m={},f={},x=new WeakMap,_=[],T=null,d=!1,u=null,y=null,v=null,w=null,A=null,S=null,p=null,b=new Qn(0,0,0),C=0,R=!1,P=null,z=null,L=null,H=null,F=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,V=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),M=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),M=V>=2);let U=null,J={},he=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),X=new gi().fromArray(he),de=new gi().fromArray(K);function ge(Z,ze,tt,at){let St=new Uint8Array(4),pt=n.createTexture();n.bindTexture(Z,pt),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<tt;Kt++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(ze,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(ze+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return pt}let Pe={};Pe[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ne(n.DEPTH_TEST),o.setFunc(nc),et(!1),Dt(zp),ne(n.CULL_FACE),_e(Xa);function ne(Z){g[Z]!==!0&&(n.enable(Z),g[Z]=!0)}function We(Z){g[Z]!==!1&&(n.disable(Z),g[Z]=!1)}function pe(Z,ze){return Z===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ze&&f[n.READ_FRAMEBUFFER]===ze?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ze),f[n.DRAW_FRAMEBUFFER]=ze,f[n.READ_FRAMEBUFFER]=ze,!0):f[Z]===ze?!1:(n.bindFramebuffer(Z,ze),f[Z]=ze,!0)}function ye(Z){return Z===n.FRAMEBUFFER&&(Z=n.DRAW_FRAMEBUFFER),f[Z]||null}function Q(Z,ze){let tt=_,at=!1;if(Z){tt=x.get(ze),tt===void 0&&(tt=[],x.set(ze,tt));let St=Z.textures;if(tt.length!==St.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Kt=St.length;pt<Kt;pt++)tt[pt]=n.COLOR_ATTACHMENT0+pt;tt.length=St.length,at=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,at=!0);at&&n.drawBuffers(tt)}function Me(Z){return T!==Z?(n.useProgram(Z),T=Z,!0):!1}let Ve={[Ya]:n.FUNC_ADD,[nx]:n.FUNC_SUBTRACT,[ix]:n.FUNC_REVERSE_SUBTRACT};Ve[sx]=n.MIN,Ve[rx]=n.MAX;let ct={[Au]:n.ZERO,[sd]:n.ONE,[rd]:n.SRC_COLOR,[Wp]:n.SRC_ALPHA,[hx]:n.SRC_ALPHA_SATURATE,[cx]:n.DST_COLOR,[ax]:n.DST_ALPHA,[ox]:n.ONE_MINUS_SRC_COLOR,[Gp]:n.ONE_MINUS_SRC_ALPHA,[ux]:n.ONE_MINUS_DST_COLOR,[lx]:n.ONE_MINUS_DST_ALPHA,[fx]:n.CONSTANT_COLOR,[dx]:n.ONE_MINUS_CONSTANT_COLOR,[px]:n.CONSTANT_ALPHA,[mx]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(Z,ze,tt,at,St,pt,Kt,je,cn,Ut){if(Z===Xa){d===!0&&(We(n.BLEND),d=!1);return}if(d===!1&&(ne(n.BLEND),d=!0),Z!==id){if(Z!==u||Ut!==R){if((y!==Ya||A!==Ya)&&(n.blendEquation(n.FUNC_ADD),y=Ya,A=Ya),Ut)switch(Z){case hc:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bp:n.blendFunc(n.ONE,n.ONE);break;case Hp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xn("WebGLState: Invalid blending: ",Z);break}else switch(Z){case hc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bp:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hp:xn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vp:xn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xn("WebGLState: Invalid blending: ",Z);break}v=null,w=null,S=null,p=null,b.set(0,0,0),C=0,u=Z,R=Ut}return}St=St||ze,pt=pt||tt,Kt=Kt||at,(ze!==y||St!==A)&&(n.blendEquationSeparate(Ve[ze],Ve[St]),y=ze,A=St),(tt!==v||at!==w||pt!==S||Kt!==p)&&(n.blendFuncSeparate(ct[tt],ct[at],ct[pt],ct[Kt]),v=tt,w=at,S=pt,p=Kt),(je.equals(b)===!1||cn!==C)&&(n.blendColor(je.r,je.g,je.b,cn),b.copy(je),C=cn),u=Z,R=!1}function Qe(Z,ze){Z.side===eo?We(n.CULL_FACE):ne(n.CULL_FACE);let tt=Z.side===us;ze&&(tt=!tt),et(tt),Z.blending===hc&&Z.transparent===!1?_e(Xa):_e(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let at=Z.stencilWrite;l.setTest(at),at&&(l.setMask(Z.stencilWriteMask),l.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),l.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),De(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(Z){P!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),P=Z)}function Dt(Z){Z!==Q1?(ne(n.CULL_FACE),Z!==z&&(Z===zp?n.cullFace(n.BACK):Z===ex?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),z=Z}function Be(Z){Z!==L&&(M&&n.lineWidth(Z),L=Z)}function De(Z,ze,tt){Z?(ne(n.POLYGON_OFFSET_FILL),(H!==ze||F!==tt)&&(H=ze,F=tt,o.getReversed()&&(ze=-ze,tt=-tt),n.polygonOffset(ze,tt))):We(n.POLYGON_OFFSET_FILL)}function Ge(Z){Z?ne(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function qe(Z){Z===void 0&&(Z=n.TEXTURE0+k-1),U!==Z&&(n.activeTexture(Z),U=Z)}function Y(Z,ze,tt){tt===void 0&&(U===null?tt=n.TEXTURE0+k-1:tt=U);let at=J[tt];at===void 0&&(at={type:void 0,texture:void 0},J[tt]=at),(at.type!==Z||at.texture!==ze)&&(U!==tt&&(n.activeTexture(tt),U=tt),n.bindTexture(Z,ze||Pe[Z]),at.type=Z,at.texture=ze)}function mt(){let Z=J[U];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function zt(){try{n.compressedTexImage2D(...arguments)}catch(Z){xn("WebGLState:",Z)}}function wt(){try{n.compressedTexImage3D(...arguments)}catch(Z){xn("WebGLState:",Z)}}function be(){try{n.texSubImage2D(...arguments)}catch(Z){xn("WebGLState:",Z)}}function h(){try{n.texSubImage3D(...arguments)}catch(Z){xn("WebGLState:",Z)}}function xe(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){xn("WebGLState:",Z)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){xn("WebGLState:",Z)}}function D(){try{n.texStorage2D(...arguments)}catch(Z){xn("WebGLState:",Z)}}function I(){try{n.texStorage3D(...arguments)}catch(Z){xn("WebGLState:",Z)}}function ee(){try{n.texImage2D(...arguments)}catch(Z){xn("WebGLState:",Z)}}function Te(){try{n.texImage3D(...arguments)}catch(Z){xn("WebGLState:",Z)}}function ue(Z){return m[Z]!==void 0?m[Z]:n.getParameter(Z)}function Ae(Z,ze){m[Z]!==ze&&(n.pixelStorei(Z,ze),m[Z]=ze)}function Fe(Z){X.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),X.copy(Z))}function G(Z){de.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),de.copy(Z))}function Ne(Z,ze){let tt=c.get(ze);tt===void 0&&(tt=new WeakMap,c.set(ze,tt));let at=tt.get(Z);at===void 0&&(at=n.getUniformBlockIndex(ze,Z.name),n.uniformBlockBinding(ze,at,at),tt.set(Z,at))}function Je(Z,ze,tt){let St=c.get(ze).get(Z);a[St]!==tt&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,tt),a[St]=tt)}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),g={},m={},U=null,J={},f={},a={},x=new WeakMap,_=[],T=null,d=!1,u=null,y=null,v=null,w=null,A=null,S=null,p=null,b=new Qn(0,0,0),C=0,R=!1,P=null,z=null,L=null,H=null,F=null,X.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:ne,disable:We,bindFramebuffer:pe,getBoundFramebuffer:ye,drawBuffers:Q,useProgram:Me,setBlending:_e,setMaterial:Qe,setFlipSided:et,setCullFace:Dt,setLineWidth:Be,setPolygonOffset:De,setScissorTest:Ge,activeTexture:qe,bindTexture:Y,unbindTexture:mt,compressedTexImage2D:zt,compressedTexImage3D:wt,texImage2D:ee,texImage3D:Te,pixelStorei:Ae,getParameter:ue,updateUBOMapping:Ne,uniformBlockBinding:Je,texStorage2D:D,texStorage3D:I,texSubImage2D:be,texSubImage3D:h,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ce,scissor:Fe,viewport:G,reset:dt}}function nE(n,e,t,i,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Cn,g=new WeakMap,m=new Set,f,x=new WeakMap,_=new Set,T=new FinalizationRegistry(D=>_.delete(D)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(D,I){return d?new OffscreenCanvas(D,I):ic("canvas")}function y(D,I,ee){let Te=1,ue=Ce(D);if((ue.width>ee||ue.height>ee)&&(Te=ee/Math.max(ue.width,ue.height)),Te<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ae=Math.floor(Te*ue.width),Fe=Math.floor(Te*ue.height);f===void 0&&(f=u(Ae,Fe));let G=I?u(Ae,Fe):f;return G.width=Ae,G.height=Fe,G.getContext("2d").drawImage(D,0,0,Ae,Fe),yn("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Ae+"x"+Fe+")."),G}else return"data"in D&&yn("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),D;return D}function v(D){return D.type===lr&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function w(D){n.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(D,I,ee,Te,ue,Ae=!1){if(D!==null){if(n[D]!==void 0)return n[D];yn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Fe;Te&&(Fe=e.get("EXT_texture_norm16"),Fe||yn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=I;if(I===n.RED&&(ee===n.FLOAT&&(G=n.R32F),ee===n.HALF_FLOAT&&(G=n.R16F),ee===n.UNSIGNED_BYTE&&(G=n.R8),ee===n.UNSIGNED_SHORT&&Fe&&(G=Fe.R16_EXT),ee===n.SHORT&&Fe&&(G=Fe.R16_SNORM_EXT)),I===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(G=n.R8UI),ee===n.UNSIGNED_SHORT&&(G=n.R16UI),ee===n.UNSIGNED_INT&&(G=n.R32UI),ee===n.BYTE&&(G=n.R8I),ee===n.SHORT&&(G=n.R16I),ee===n.INT&&(G=n.R32I)),I===n.RG&&(ee===n.FLOAT&&(G=n.RG32F),ee===n.HALF_FLOAT&&(G=n.RG16F),ee===n.UNSIGNED_BYTE&&(G=n.RG8),ee===n.UNSIGNED_SHORT&&Fe&&(G=Fe.RG16_EXT),ee===n.SHORT&&Fe&&(G=Fe.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(G=n.RG8UI),ee===n.UNSIGNED_SHORT&&(G=n.RG16UI),ee===n.UNSIGNED_INT&&(G=n.RG32UI),ee===n.BYTE&&(G=n.RG8I),ee===n.SHORT&&(G=n.RG16I),ee===n.INT&&(G=n.RG32I)),I===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(G=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(G=n.RGB16UI),ee===n.UNSIGNED_INT&&(G=n.RGB32UI),ee===n.BYTE&&(G=n.RGB8I),ee===n.SHORT&&(G=n.RGB16I),ee===n.INT&&(G=n.RGB32I)),I===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),ee===n.UNSIGNED_INT&&(G=n.RGBA32UI),ee===n.BYTE&&(G=n.RGBA8I),ee===n.SHORT&&(G=n.RGBA16I),ee===n.INT&&(G=n.RGBA32I)),I===n.RGB&&(ee===n.UNSIGNED_SHORT&&Fe&&(G=Fe.RGB16_EXT),ee===n.SHORT&&Fe&&(G=Fe.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),I===n.RGBA){let Ne=Ae?cu:Hn.getTransfer(ue);ee===n.FLOAT&&(G=n.RGBA32F),ee===n.HALF_FLOAT&&(G=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(G=Ne===ui?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Fe&&(G=Fe.RGBA16_EXT),ee===n.SHORT&&Fe&&(G=Fe.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function p(D,I){let ee;return D?I===null||I===Or||I===$a?ee=n.DEPTH24_STENCIL8:I===lr?ee=n.DEPTH32F_STENCIL8:I===fc&&(ee=n.DEPTH24_STENCIL8,yn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Or||I===$a?ee=n.DEPTH_COMPONENT24:I===lr?ee=n.DEPTH_COMPONENT32F:I===fc&&(ee=n.DEPTH_COMPONENT16),ee}function b(D,I){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==vi&&D.minFilter!==Pi?Math.log2(Math.max(I.width,I.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?I.mipmaps.length:1}function C(D){let I=new WeakRef(D);i.get(D).__ref=I,_.add(I),T.register(D,I,I)}function R(D){let I=i.get(D).__ref;I!==void 0&&(_.delete(I),T.unregister(I))}function P(D){L(D.target)}function z(D){H(D.target)}function L(D){D.removeEventListener("dispose",P),R(D),k(D),D.isVideoTexture&&g.delete(D),D.isHTMLTexture&&m.delete(D)}function H(D){D.removeEventListener("dispose",z),R(D),V(D)}function F(){for(let D of _){let I=D.deref();I!==void 0&&(I.isRenderTarget===!0?H(I):L(I))}_.clear(),m.clear()}function k(D){let I=i.get(D);if(I.__webglInit===void 0)return;let ee=D.source,Te=x.get(ee);if(Te){let ue=Te[I.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(D),Object.keys(Te).length===0&&x.delete(ee)}i.remove(D)}function M(D){let I=i.get(D);n.deleteTexture(I.__webglTexture);let ee=D.source,Te=x.get(ee);delete Te[I.__cacheKey],o.memory.textures--}function V(D){let I=i.get(D);I.__depthDisposeCallback&&I.__depthDisposeCallback();let ee=D.depthTexture;if(ee&&ee.renderTarget===D&&L(ee),D.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(I.__webglFramebuffer[ue]))for(let Ae=0;Ae<I.__webglFramebuffer[ue].length;Ae++)n.deleteFramebuffer(I.__webglFramebuffer[ue][Ae]);else n.deleteFramebuffer(I.__webglFramebuffer[ue]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[ue])}else{if(Array.isArray(I.__webglFramebuffer))for(let ue=0;ue<I.__webglFramebuffer.length;ue++)n.deleteFramebuffer(I.__webglFramebuffer[ue]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ue=0;ue<I.__webglColorRenderbuffer.length;ue++)I.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[ue]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Te=D.textures;for(let ue=0,Ae=Te.length;ue<Ae;ue++){let Fe=i.get(Te[ue]);Fe.__webglTexture&&(n.deleteTexture(Fe.__webglTexture),o.memory.textures--),i.remove(Te[ue])}i.remove(D)}let O=0;function U(){O=0}function J(){return O}function he(D){O=D}function K(){let D=O;return D>=s.maxTextures&&yn("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,D}function X(D){let I=[];return I.push(D.wrapS),I.push(D.wrapT),I.push(D.wrapR||0),I.push(D.magFilter),I.push(D.minFilter),I.push(D.anisotropy),I.push(D.internalFormat),I.push(D.format),I.push(D.type),I.push(D.generateMipmaps),I.push(D.mipmapsAutoUpdate),I.push(D.premultiplyAlpha),I.push(D.flipY),I.push(D.unpackAlignment),I.push(D.colorSpace),I.join()}function de(D,I){let ee=i.get(D);if(D.isVideoTexture&&h(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ee.__version!==D.version){let Te=D.image;if(Te===null)yn("WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)yn("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(ee,D,I);return}}else D.isExternalTexture&&(ee.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+I)}function ge(D,I){let ee=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){_e(ee,D,I);return}else D.isExternalTexture&&(ee.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+I)}function Pe(D,I){let ee=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){_e(ee,D,I);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+I)}function ne(D,I){let ee=i.get(D);if(D.version>0&&ee.__version!==D.version){Qe(ee,D,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+I)}let We={[Qo]:n.REPEAT,[Jr]:n.CLAMP_TO_EDGE,[Pf]:n.MIRRORED_REPEAT},pe={[vi]:n.NEAREST,[od]:n.NEAREST_MIPMAP_NEAREST,[em]:n.NEAREST_MIPMAP_LINEAR,[Pi]:n.LINEAR,[yx]:n.LINEAR_MIPMAP_NEAREST,[br]:n.LINEAR_MIPMAP_LINEAR},ye={[Sx]:n.NEVER,[um]:n.ALWAYS,[wx]:n.LESS,[lm]:n.LEQUAL,[Mx]:n.EQUAL,[cm]:n.GEQUAL,[Ex]:n.GREATER,[Tx]:n.NOTEQUAL};function Q(D,I){let ee=I.magFilter,Te=I.minFilter;if(I.type===lr&&I.format!==Kr&&I.format!==no&&e.has("OES_texture_float_linear")===!1&&((ee!==vi||Te!==vi&&Te!==od)&&Zr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=vi,Te=Te!==vi&&Te!==Pi&&I.mipmaps.length>0?od:vi),n.texParameteri(D,n.TEXTURE_WRAP_S,We[I.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,We[I.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,We[I.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,pe[ee]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,pe[Te]),I.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ye[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===vi||I.minFilter!==em&&I.minFilter!==br||I.type===lr&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Me(D,I){let ee=!1;D.__webglInit===void 0&&(D.__webglInit=!0,I.addEventListener("dispose",P),C(I));let Te=I.source,ue=x.get(Te);ue===void 0&&(ue={},x.set(Te,ue));let Ae=X(I);if(Ae!==D.__cacheKey){ue[Ae]===void 0&&(ue[Ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ue[Ae].usedTimes++;let Fe=ue[D.__cacheKey];Fe!==void 0&&(ue[D.__cacheKey].usedTimes--,Fe.usedTimes===0&&M(I)),D.__cacheKey=Ae,D.__webglTexture=ue[Ae].texture}return ee}function Ve(D,I,ee){return Math.floor(Math.floor(D/ee)/I)}function ct(D,I,ee,Te){let Ae=D.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,ee,Te,I.data);else{Ae.sort((dt,Z)=>dt.start-Z.start);let Fe=0;for(let dt=1;dt<Ae.length;dt++){let Z=Ae[Fe],ze=Ae[dt],tt=Z.start+Z.count,at=Ve(ze.start,I.width,4),St=Ve(Z.start,I.width,4);ze.start<=tt+1&&at===St&&Ve(ze.start+ze.count-1,I.width,4)===at?Z.count=Math.max(Z.count,ze.start+ze.count-Z.start):(++Fe,Ae[Fe]=ze)}Ae.length=Fe+1;let G=t.getParameter(n.UNPACK_ROW_LENGTH),Ne=t.getParameter(n.UNPACK_SKIP_PIXELS),Je=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let dt=0,Z=Ae.length;dt<Z;dt++){let ze=Ae[dt],tt=Math.floor(ze.start/4),at=Math.ceil(ze.count/4),St=tt%I.width,pt=Math.floor(tt/I.width),Kt=at,je=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,St),t.pixelStorei(n.UNPACK_SKIP_ROWS,pt),t.texSubImage2D(n.TEXTURE_2D,0,St,pt,Kt,je,ee,Te,I.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,G),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,Je)}}function _e(D,I,ee){let Te=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Te=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Te=n.TEXTURE_3D);let ue=Me(D,I),Ae=I.source;t.bindTexture(Te,D.__webglTexture,n.TEXTURE0+ee);let Fe=i.get(Ae);if(Ae.version!==Fe.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let je=Hn.getPrimaries(Hn.workingColorSpace),cn=I.colorSpace===Ao?null:Hn.getPrimaries(I.colorSpace),Ut=I.colorSpace===Ao||je===cn?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let Ne=y(I.image,!1,s.maxTextureSize);Ne=xe(I,Ne);let Je=r.convert(I.format,I.colorSpace),dt=r.convert(I.type),Z=S(I.internalFormat,Je,dt,I.normalized,I.colorSpace,I.isVideoTexture);Q(Te,I);let ze,tt=I.mipmaps,at=I.isVideoTexture!==!0,St=Fe.__version===void 0||ue===!0,pt=Ae.dataReady,Kt=b(I,Ne);if(I.isDepthTexture)Z=p(I.format===no,I.type),St&&(at?t.texStorage2D(n.TEXTURE_2D,1,Z,Ne.width,Ne.height):t.texImage2D(n.TEXTURE_2D,0,Z,Ne.width,Ne.height,0,Je,dt,null));else if(I.isDataTexture)if(tt.length>0){at&&St&&t.texStorage2D(n.TEXTURE_2D,Kt,Z,tt[0].width,tt[0].height);for(let je=0,cn=tt.length;je<cn;je++)ze=tt[je],at?pt&&t.texSubImage2D(n.TEXTURE_2D,je,0,0,ze.width,ze.height,Je,dt,ze.data):t.texImage2D(n.TEXTURE_2D,je,Z,ze.width,ze.height,0,Je,dt,ze.data);I.generateMipmaps=!1}else at?(St&&t.texStorage2D(n.TEXTURE_2D,Kt,Z,Ne.width,Ne.height),pt&&ct(I,Ne,Je,dt)):t.texImage2D(n.TEXTURE_2D,0,Z,Ne.width,Ne.height,0,Je,dt,Ne.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){at&&St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,Z,tt[0].width,tt[0].height,Ne.depth);for(let je=0,cn=tt.length;je<cn;je++)if(ze=tt[je],I.format!==Ds)if(Je!==null)if(at){if(pt)if(I.layerUpdates.size>0){let Ut=xm(ze.width,ze.height,I.format,I.type);for(let xt of I.layerUpdates){let fn=ze.data.subarray(xt*Ut/ze.data.BYTES_PER_ELEMENT,(xt+1)*Ut/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,je,0,0,xt,ze.width,ze.height,1,Je,fn)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,je,0,0,0,ze.width,ze.height,Ne.depth,Je,ze.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,je,Z,ze.width,ze.height,Ne.depth,0,ze.data,0,0);else yn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?pt&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,je,0,0,0,ze.width,ze.height,Ne.depth,Je,dt,ze.data):t.texImage3D(n.TEXTURE_2D_ARRAY,je,Z,ze.width,ze.height,Ne.depth,0,Je,dt,ze.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{at&&St&&t.texStorage2D(n.TEXTURE_2D,Kt,Z,tt[0].width,tt[0].height);for(let je=0,cn=tt.length;je<cn;je++)ze=tt[je],I.format!==Ds?Je!==null?at?pt&&t.compressedTexSubImage2D(n.TEXTURE_2D,je,0,0,ze.width,ze.height,Je,ze.data):t.compressedTexImage2D(n.TEXTURE_2D,je,Z,ze.width,ze.height,0,ze.data):yn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?pt&&t.texSubImage2D(n.TEXTURE_2D,je,0,0,ze.width,ze.height,Je,dt,ze.data):t.texImage2D(n.TEXTURE_2D,je,Z,ze.width,ze.height,0,Je,dt,ze.data)}else if(I.isDataArrayTexture)if(at){if(St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,Z,Ne.width,Ne.height,Ne.depth),pt)if(I.layerUpdates.size>0){let je=xm(Ne.width,Ne.height,I.format,I.type);for(let cn of I.layerUpdates){let Ut=Ne.data.subarray(cn*je/Ne.data.BYTES_PER_ELEMENT,(cn+1)*je/Ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,cn,Ne.width,Ne.height,1,Je,dt,Ut)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ne.width,Ne.height,Ne.depth,Je,dt,Ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Z,Ne.width,Ne.height,Ne.depth,0,Je,dt,Ne.data);else if(I.isData3DTexture)at?(St&&t.texStorage3D(n.TEXTURE_3D,Kt,Z,Ne.width,Ne.height,Ne.depth),pt&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ne.width,Ne.height,Ne.depth,Je,dt,Ne.data)):t.texImage3D(n.TEXTURE_3D,0,Z,Ne.width,Ne.height,Ne.depth,0,Je,dt,Ne.data);else if(I.isFramebufferTexture){if(St)if(at)t.texStorage2D(n.TEXTURE_2D,Kt,Z,Ne.width,Ne.height);else{let je=Ne.width,cn=Ne.height;for(let Ut=0;Ut<Kt;Ut++)t.texImage2D(n.TEXTURE_2D,Ut,Z,je,cn,0,Je,dt,null),je>>=1,cn>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let je=n.canvas;if(je.getAttribute("content")!=="drawable"&&je.setAttribute("content","drawable"),Ne.hasAttribute("drawable")||Ne.setAttribute("drawable",""),Ne.parentNode!==je){je.appendChild(Ne),m.add(I),je.onpaint=fn=>{let bn=fn.changedElements;for(let jt of m)bn.includes(jt.image)&&(jt.needsUpdate=!0)},je.requestPaint();return}let cn;try{cn=je.getElementImageDefaultSize(Ne)}catch(fn){if(fn.name!=="InvalidStateError")throw fn;je.requestPaint();return}let Ut=Math.ceil(cn.width),xt=Math.ceil(cn.height);if(Ut===0||xt===0)return;(St||D.__width!==Ut||D.__height!==xt)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ut,xt,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=Ut,D.__height=xt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Ne,{width:Ut,height:xt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(tt.length>0){if(at&&St){let je=Ce(tt[0]);t.texStorage2D(n.TEXTURE_2D,Kt,Z,je.width,je.height)}for(let je=0,cn=tt.length;je<cn;je++)ze=tt[je],at?pt&&t.texSubImage2D(n.TEXTURE_2D,je,0,0,Je,dt,ze):t.texImage2D(n.TEXTURE_2D,je,Z,Je,dt,ze);I.generateMipmaps=!1}else if(at){if(St){let je=Ce(Ne);t.texStorage2D(n.TEXTURE_2D,Kt,Z,je.width,je.height)}pt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Je,dt,Ne)}else t.texImage2D(n.TEXTURE_2D,0,Z,Je,dt,Ne);v(I)&&I.mipmapsAutoUpdate===!0&&w(Te),Fe.__version=Ae.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function Qe(D,I,ee){if(I.image.length!==6)return;let Te=Me(D,I),ue=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+ee);let Ae=i.get(ue);if(ue.version!==Ae.__version||Te===!0){t.activeTexture(n.TEXTURE0+ee);let Fe=Hn.getPrimaries(Hn.workingColorSpace),G=I.colorSpace===Ao?null:Hn.getPrimaries(I.colorSpace),Ne=I.colorSpace===Ao||Fe===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Je=I.isCompressedTexture||I.image[0].isCompressedTexture,dt=I.image[0]&&I.image[0].isDataTexture,Z=[];for(let xt=0;xt<6;xt++)!Je&&!dt?Z[xt]=y(I.image[xt],!0,s.maxCubemapSize):Z[xt]=dt?I.image[xt].image:I.image[xt],Z[xt]=xe(I,Z[xt]);let ze=Z[0],tt=r.convert(I.format,I.colorSpace),at=r.convert(I.type),St=S(I.internalFormat,tt,at,I.normalized,I.colorSpace),pt=I.isVideoTexture!==!0,Kt=Ae.__version===void 0||Te===!0,je=ue.dataReady,cn=b(I,ze);Q(n.TEXTURE_CUBE_MAP,I);let Ut;if(I.isDepthTexture){if(St=p(I.format===no,I.type),Kt)if(pt)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,ze.width,ze.height);else for(let xt=0;xt<6;xt++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,St,ze.width,ze.height,0,tt,at,null)}else if(Je){pt&&Kt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,cn,St,ze.width,ze.height);for(let xt=0;xt<6;xt++){Ut=Z[xt].mipmaps;for(let fn=0;fn<Ut.length;fn++){let bn=Ut[fn];I.format!==Ds?tt!==null?pt?je&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn,0,0,bn.width,bn.height,tt,bn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn,St,bn.width,bn.height,0,bn.data):yn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?je&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn,0,0,bn.width,bn.height,tt,at,bn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn,St,bn.width,bn.height,0,tt,at,bn.data)}}}else{if(Ut=I.mipmaps,pt&&Kt){Ut.length>0&&cn++;let xt=Ce(Z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,cn,St,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(dt){pt?je&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Z[xt].width,Z[xt].height,tt,at,Z[xt].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,St,Z[xt].width,Z[xt].height,0,tt,at,Z[xt].data);for(let fn=0;fn<Ut.length;fn++){let jt=Ut[fn].image[xt].image;pt?je&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn+1,0,0,jt.width,jt.height,tt,at,jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn+1,St,jt.width,jt.height,0,tt,at,jt.data)}}else{pt?je&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,tt,at,Z[xt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,St,tt,at,Z[xt]);for(let fn=0;fn<Ut.length;fn++){let bn=Ut[fn];pt?je&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn+1,0,0,tt,at,bn.image[xt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn+1,St,tt,at,bn.image[xt])}}}v(I)&&I.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),Ae.__version=ue.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function et(D,I,ee,Te,ue,Ae){let Fe=r.convert(ee.format,ee.colorSpace),G=r.convert(ee.type),Ne=S(ee.internalFormat,Fe,G,ee.normalized,ee.colorSpace),Je=i.get(I),dt=i.get(ee);if(dt.__renderTarget=I,!Je.__hasExternalTextures){let Z=Math.max(1,I.width>>Ae),ze=Math.max(1,I.height>>Ae);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Ae,Ne,Z,ze,I.depth,0,Fe,G,null):t.texImage2D(ue,Ae,Ne,Z,ze,0,Fe,G,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),be(I)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,ue,dt.__webglTexture,0,wt(I)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Te,ue,dt.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(D,I,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,D),I.depthBuffer){let Te=I.depthTexture,ue=Te&&Te.isDepthTexture?Te.type:null,Ae=p(I.stencilBuffer,ue),Fe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(I)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(I),Ae,I.width,I.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(I),Ae,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,D)}else{let Te=I.textures;for(let ue=0;ue<Te.length;ue++){let Ae=Te[ue],Fe=r.convert(Ae.format,Ae.colorSpace),G=r.convert(Ae.type),Ne=S(Ae.internalFormat,Fe,G,Ae.normalized,Ae.colorSpace);be(I)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(I),Ne,I.width,I.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(I),Ne,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(D,I,ee){let Te=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=i.get(I.depthTexture);ue.__renderTarget=I;let Ae=Te?I.depthTexture.image[0]:I.depthTexture.image;(!ue.__webglTexture||Ae.width!==I.width||Ae.height!==I.height)&&(Ae.width=I.width,Ae.height=I.height,I.depthTexture.needsUpdate=!0),Te?ne(I.depthTexture,0):de(I.depthTexture,0);let Fe=ue.__webglTexture,G=wt(I),Ne=Te?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,Je=I.depthTexture.format===no?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===Kr)be(I)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Je,Ne,Fe,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,Je,Ne,Fe,0);else if(I.depthTexture.format===no)be(I)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Je,Ne,Fe,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,Je,Ne,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(D){let I=i.get(D),ee=D.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==D.depthTexture){let Te=D.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Te){let ue=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Te.removeEventListener("dispose",ue)};Te.addEventListener("dispose",ue),I.__depthDisposeCallback=ue}I.__boundDepthTexture=Te}if(D.depthTexture&&!I.__autoAllocateDepthBuffer)if(ee)for(let Te=0;Te<6;Te++)Be(I.__webglFramebuffer[Te],D,Te);else D.texture.mipmaps.length>0?Be(I.__webglFramebuffer[0],D,0):Be(I.__webglFramebuffer,D,0);else if(ee){I.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Te]),I.__webglDepthbuffer[Te]===void 0)I.__webglDepthbuffer[Te]=n.createRenderbuffer(),Dt(I.__webglDepthbuffer[Te],D,!1);else{let ue=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=I.__webglDepthbuffer[Te];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ae)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),Dt(I.__webglDepthbuffer,D,!1);else{let ue=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(D,I,ee){let Te=i.get(D);I!==void 0&&et(Te.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&De(D)}function qe(D){let I=D.texture,ee=i.get(D),Te=i.get(I);D.addEventListener("dispose",z),C(D);let ue=D.textures,Ae=D.isWebGLCubeRenderTarget===!0,Fe=ue.length>1;if(Fe||(Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture()),Te.__version=I.version,o.memory.textures++),Ae){ee.__webglFramebuffer=[];for(let G=0;G<6;G++)if(I.mipmaps.length>0){ee.__webglFramebuffer[G]=[];for(let Ne=0;Ne<I.mipmaps.length;Ne++)ee.__webglFramebuffer[G][Ne]=n.createFramebuffer()}else ee.__webglFramebuffer[G]=n.createFramebuffer()}else{if(I.mipmaps.length>0){ee.__webglFramebuffer=[];for(let G=0;G<I.mipmaps.length;G++)ee.__webglFramebuffer[G]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let G=0,Ne=ue.length;G<Ne;G++){let Je=i.get(ue[G]);Je.__webglTexture===void 0&&(Je.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&be(D)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let G=0;G<ue.length;G++){let Ne=ue[G];ee.__webglColorRenderbuffer[G]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[G]);let Je=r.convert(Ne.format,Ne.colorSpace),dt=r.convert(Ne.type),Z=S(Ne.internalFormat,Je,dt,Ne.normalized,Ne.colorSpace,D.isXRRenderTarget===!0),ze=wt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Z,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,ee.__webglColorRenderbuffer[G])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),Dt(ee.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,Te.__webglTexture),Q(n.TEXTURE_CUBE_MAP,I);for(let G=0;G<6;G++)if(I.mipmaps.length>0)for(let Ne=0;Ne<I.mipmaps.length;Ne++)et(ee.__webglFramebuffer[G][Ne],D,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ne);else et(ee.__webglFramebuffer[G],D,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);v(I)?w(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let G=0,Ne=ue.length;G<Ne;G++){let Je=ue[G],dt=i.get(Je),Z=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Z=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,dt.__webglTexture),Q(Z,Je),et(ee.__webglFramebuffer,D,Je,n.COLOR_ATTACHMENT0+G,Z,0),v(Je)&&w(Z)}t.unbindTexture()}else{let G=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(G=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,Te.__webglTexture),Q(G,I),I.mipmaps.length>0)for(let Ne=0;Ne<I.mipmaps.length;Ne++)et(ee.__webglFramebuffer[Ne],D,I,n.COLOR_ATTACHMENT0,G,Ne);else et(ee.__webglFramebuffer,D,I,n.COLOR_ATTACHMENT0,G,0);v(I)?w(G):I.mipmaps.length>0&&n.texParameteri(G,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&De(D)}function Y(D){let I=D.textures;for(let ee=0,Te=I.length;ee<Te;ee++){let ue=I[ee];if(v(ue)&&ue.mipmapsAutoUpdate===!0){let Ae=A(D),Fe=i.get(ue).__webglTexture;t.bindTexture(Ae,Fe),w(Ae),t.unbindTexture()}}}let mt=[];function zt(D){if(D.samples>0){if(be(D)===!1){let I=D.textures,ee=D.width,Te=D.height,ue=n.COLOR_BUFFER_BIT,Ae=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(D),G=I.length>1;if(G)for(let Je=0;Je<I.length;Je++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Je,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Je,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Je=0;Je<I.length;Je++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),G){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Je]);let dt=i.get(I[Je]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,dt,0)}n.blitFramebuffer(0,0,ee,Te,0,0,ee,Te,ue,n.NEAREST),a===!0&&(mt.length=0,mt.push(n.COLOR_ATTACHMENT0+Je),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&mt.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),G)for(let Je=0;Je<I.length;Je++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Je,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Je]);let dt=i.get(I[Je]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Je,n.TEXTURE_2D,dt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&a){let I=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function wt(D){return Math.min(s.maxSamples,D.samples)}function be(D){let I=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function h(D){let I=o.render.frame;g.get(D)!==I&&(g.set(D,I),D.update())}function xe(D,I){let ee=D.colorSpace,Te=D.format,ue=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ee!==Ha&&ee!==Ao&&(Hn.getTransfer(ee)===ui?(Te!==Ds||ue!==ar)&&yn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xn("WebGLTextures: Unsupported texture color space:",ee)),I}function Ce(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=U,this.getTextureUnits=J,this.setTextureUnits=he,this.setTexture2D=de,this.setTexture2DArray=ge,this.setTexture3D=Pe,this.setTextureCube=ne,this.rebindTextures=Ge,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=et,this.useMultisampledRTT=be,this.dispose=F}function iE(n,e){function t(i,s=Ao){let r,o=Hn.getTransfer(s);if(i===ar)return n.UNSIGNED_BYTE;if(i===ld)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===im)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tm)return n.BYTE;if(i===nm)return n.SHORT;if(i===fc)return n.UNSIGNED_SHORT;if(i===ad)return n.INT;if(i===Or)return n.UNSIGNED_INT;if(i===lr)return n.FLOAT;if(i===kr)return n.HALF_FLOAT;if(i===rm)return n.ALPHA;if(i===om)return n.RGB;if(i===Ds)return n.RGBA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===no)return n.DEPTH_STENCIL;if(i===dc)return n.RED;if(i===ud)return n.RED_INTEGER;if(i===oa)return n.RG;if(i===hd)return n.RG_INTEGER;if(i===fd)return n.RGBA_INTEGER;if(i===Iu||i===Pu||i===Lu||i===Du)if(o===ui)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Iu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Du)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Iu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Du)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dd||i===pd||i===md||i===gd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===md)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xd||i===yd||i===vd||i===_d||i===bd||i===Nu||i===Sd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xd||i===yd)return o===ui?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===_d)return r.COMPRESSED_R11_EAC;if(i===bd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Nu)return r.COMPRESSED_RG11_EAC;if(i===Sd)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wd||i===Md||i===Ed||i===Td||i===Ad||i===Rd||i===Cd||i===Id||i===Pd||i===Ld||i===Dd||i===Nd||i===Ud||i===Fd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Md)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ed)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Td)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ad)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Id)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ld)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ud)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Od||i===kd||i===zd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Od)return o===ui?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bd||i===Hd||i===Uu||i===Vd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$a?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var sE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rE=`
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

}`,Lm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new yu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Bi({vertexShader:sE,fragmentShader:rE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new _i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dm=class extends jr{constructor(e,t){super();let i=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,g=null,m=null,f=null,x=null,_=null,T=typeof XRWebGLBinding<"u",d=new Lm,u={},y=t.getContextAttributes(),v=null,w=null,A=[],S=[],p=new Cn,b=null,C=null,R=new cs;R.viewport=new gi;let P=new cs;P.viewport=new gi;let z=[R,P],L=new td,H=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let de=A[X];return de===void 0&&(de=new oc,A[X]=de),de.getTargetRaySpace()},this.getControllerGrip=function(X){let de=A[X];return de===void 0&&(de=new oc,A[X]=de),de.getGripSpace()},this.getHand=function(X){let de=A[X];return de===void 0&&(de=new oc,A[X]=de),de.getHandSpace()};function k(X){let de=S.indexOf(X.inputSource);if(de===-1)return;let ge=A[de];ge!==void 0&&(ge.update(X.inputSource,X.frame,c||o),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function M(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",M),s.removeEventListener("inputsourceschange",V);for(let X=0;X<A.length;X++){let de=S[X];de!==null&&(S[X]=null,A[X].disconnect(de))}H=null,F=null,d.reset();for(let X in u)delete u[X];if(e.setRenderTarget(v),x=null,f=null,m=null,s=null,w=null,K.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),C!==null){let X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&yn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,i.isPresenting===!0&&yn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",M),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Pe=null,ne=null;y.depth&&(ne=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=y.stencil?no:Kr,Pe=y.stencil?$a:Or);let We={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(We),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Ls(f.textureWidth,f.textureHeight,{format:Ds,type:ar,depthTexture:new Eo(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ge={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),w=new Ls(x.framebufferWidth,x.framebufferHeight,{format:Ds,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function V(X){for(let de=0;de<X.removed.length;de++){let ge=X.removed[de],Pe=S.indexOf(ge);Pe>=0&&(S[Pe]=null,A[Pe].disconnect(ge))}for(let de=0;de<X.added.length;de++){let ge=X.added[de],Pe=S.indexOf(ge);if(Pe===-1){for(let We=0;We<A.length;We++)if(We>=S.length){S.push(ge),Pe=We;break}else if(S[We]===null){S[We]=ge,Pe=We;break}if(Pe===-1)break}let ne=A[Pe];ne&&ne.connect(ge)}}function O(X,de){de===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(de.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let de=X.near,ge=X.far;d.texture!==null&&(d.depthNear>0&&(de=d.depthNear),d.depthFar>0&&(ge=d.depthFar)),L.near=P.near=R.near=de,L.far=P.far=R.far=ge,(H!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),H=L.near,F=L.far),L.layers.mask=X.layers.mask|6,R.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Pe=X.parent,ne=L.cameras;O(L,Pe);for(let We=0;We<ne.length;We++)O(ne[We],Pe);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),U(X,L,Pe)};function U(X,de,ge){ge===null?X.matrix.copy(de.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(de.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(de.projectionMatrix),X.projectionMatrixInverse.copy(de.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Df*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&x===null))return a},this.setFoveation=function(X){a=X,f!==null&&(f.fixedFoveation=X),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=X)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(X){return u[X]};let J=null;function he(X,de){if(g=de.getViewerPose(c||o),_=de,g!==null){let ge=g.views;x!==null&&(e.setRenderTargetFramebuffer(w,x.framebuffer),e.setRenderTarget(w));let Pe=!1;ge.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let ye=0;ye<ge.length;ye++){let Q=ge[ye],Me=null;if(x!==null)Me=x.getViewport(Q);else{let ct=m.getViewSubImage(f,Q);Me=ct.viewport,ye===0&&(e.setRenderTargetTextures(w,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(w))}let Ve=z[ye];Ve===void 0&&(Ve=new cs,Ve.layers.enable(ye),Ve.viewport=new gi,z[ye]=Ve),Ve.matrix.fromArray(Q.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Q.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Me.x,Me.y,Me.width,Me.height),ye===0&&(L.matrix.copy(Ve.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(Ve)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){m=i.getBinding();let ye=m.getDepthInformation(ge[0]);ye&&ye.isValid&&ye.texture&&d.init(ye,s.renderState)}if(ne&&ne.includes("camera-access")&&T){e.state.unbindTexture(),m=i.getBinding();for(let ye=0;ye<ge.length;ye++){let Q=ge[ye].camera;if(Q){let Me=u[Q];Me||(Me=new yu,u[Q]=Me);let Ve=m.getCameraImage(Q);Me.sourceTexture=Ve}}}}for(let ge=0;ge<A.length;ge++){let Pe=S[ge],ne=A[ge];Pe!==null&&ne!==void 0&&ne.update(Pe,de,c||o)}J&&J(X,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),_=null}let K=new iy;K.setAnimationLoop(he),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}},oE=new En,dy=new _n;dy.set(-1,0,0,0,1,0,0,0,1);function aE(n,e){function t(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function i(d,u){u.color.getRGB(d.fogColor.value,pm(n)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,y,v,w){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(d,u):u.isMeshLambertMaterial?(r(d,u),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(d,u),m(d,u)):u.isMeshPhongMaterial?(r(d,u),g(d,u),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(d,u),f(d,u),u.isMeshPhysicalMaterial&&x(d,u,w)):u.isMeshMatcapMaterial?(r(d,u),_(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),T(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(o(d,u),u.isLineDashedMaterial&&l(d,u)):u.isPointsMaterial?a(d,u,y,v):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,t(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===us&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,t(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===us&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,t(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,t(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let y=e.get(u),v=y.envMap,w=y.envMapRotation;v&&(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4(oE.makeRotationFromEuler(w)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(dy),d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,d.aoMapTransform))}function o(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform))}function l(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function a(d,u,y,v){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*y,d.scale.value=v*.5,u.map&&(d.map.value=u.map,t(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function g(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function m(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function f(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function x(d,u,y){d.ior.value=u.ior,u.diffuseRoughness>0&&(d.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===us&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.retroreflectivity>0&&(d.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,u){u.matcap&&(d.matcap.value=u.matcap)}function T(d,u){let y=e.get(u).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lE(n,e,t,i){let s={},r={};function o(y,v){let w=v.program;i.uniformBlockBinding(y,w,s[y.id])}function l(y,v){let w=s[y.id];w===void 0&&(_(y),w=a(y),s[y.id]=w,y.addEventListener("dispose",d));let A=v.program;i.updateUBOMapping(y,A);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function a(y){let v=n.createBuffer(),w=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],w=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,p=w.length;S<p;S++){let b=w[S];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)g(b[C],S,C,A);else g(b,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(y,v,w,A){if(f(y,v,w,A)===!0){let S=y.__offset,p=y.value;if(Array.isArray(p)){let b=0;for(let C=0;C<p.length;C++){let R=p[C],P=T(R,!0);m(R,y.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function m(y,v,w){typeof y=="number"||typeof y=="boolean"?v[w]=y:y.isMatrix3?(v[w]=y.elements[0],v[w+1]=y.elements[1],v[w+2]=y.elements[2],v[w+3]=0,v[w+4]=y.elements[3],v[w+5]=y.elements[4],v[w+6]=y.elements[5],v[w+7]=0,v[w+8]=y.elements[6],v[w+9]=y.elements[7],v[w+10]=y.elements[8],v[w+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-w),w):y.toArray(v,w)}function f(y,v,w,A){let S=y.value,p=v+"_"+w;if(Array.isArray(S)){A[p]===void 0&&(A[p]=[]);let b=A[p],C=!1;for(let R=0;R<S.length;R++)x(S[R],b,R)===!0&&(C=!0);return C}return x(S,A,p)}function x(y,v,w){if(v[w]===void 0)return typeof y=="number"||typeof y=="boolean"?v[w]=y:ArrayBuffer.isView(y)?v[w]=y.slice():v[w]=y.clone(),!0;{let A=v[w];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return v[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function _(y){let v=y.uniforms,w=0,A=16;for(let p=0,b=v.length;p<b;p++){let C=Array.isArray(v[p])?v[p]:[v[p]];for(let R=0,P=C.length;R<P;R++){let z=C[R],L=Array.isArray(z.value)?z.value:[z.value],H=Array.isArray(v[p])||Array.isArray(z.value),F=w;for(let M=0,V=L.length;M<V;M++){let O=L[M],U=T(O,H),J=w%A,he=J%U.boundary,K=J+he;w+=he,K!==0&&A-K<U.storage&&(w+=A-K),M===0&&(F=w),w+=U.storage}let k=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new k((w-F)/Float32Array.BYTES_PER_ELEMENT),z.__offset=F}}let S=w%A;return S>0&&(w+=A-S),y.__size=w,y.__cache={},this}function T(y,v){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?yn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):yn("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function d(y){let v=y.target;v.removeEventListener("dispose",d),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:u}}var cE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),io=null;function uE(){return io===null&&(io=new rr(cE,16,16,oa,kr),io.name="DFG_LUT",io.minFilter=Pi,io.magFilter=Pi,io.wrapS=Jr,io.wrapT=Jr,io.generateMipmaps=!1,io.needsUpdate=!0),io}var Jd=class{constructor(e={}){let{canvas:t=Rx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:x=ar}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;let T=x,d=new Set([fd,hd,ud]),u=new Set([ar,Or,fc,$a,ld,cd]),y=new Uint32Array(4),v=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,p=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=to,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,z=null,L=null,H=null,F=null;this._outputColorSpace=sr;let k=0,M=0,V=null,O=-1,U=null,J=new gi,he=new gi,K=null,X=new Qn(0),de=0,ge=t.width,Pe=t.height,ne=1,We=null,pe=null,ye=new gi(0,0,ge,Pe),Q=new gi(0,0,ge,Pe),Me=!1,Ve=new qa,ct=new zf,_e=!1,Qe=!1,et=new En,Dt=new fe,Be=new gi,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function qe(){return V===null?ne:1}let Y=i;function mt(N,se){return t.getContext(N,se)}let zt,wt,be,h,xe,Ce,D,I,ee,Te,ue,Ae,Fe,G,Ne,Je,dt,Z,ze,tt,at,St,pt;try{let N={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",cn,!1),t.addEventListener("webglcontextrestored",Ut,!1),t.addEventListener("webglcontextcreationerror",xt,!1),Y===null){let se="webgl2";if(Y=mt(se,N),Y===null)throw mt(se)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(N){throw t.removeEventListener("webglcontextlost",cn,!1),t.removeEventListener("webglcontextrestored",Ut,!1),t.removeEventListener("webglcontextcreationerror",xt,!1),xn("WebGLRenderer: "+N.message),N}function Kt(){zt=new bw(Y),zt.init(),at=new iE(Y,zt),wt=new uw(Y,zt,e,at),be=new tE(Y,zt),wt.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),L=Y.createFramebuffer(),H=Y.createFramebuffer(),F=Y.createFramebuffer(),h=new Mw(Y),xe=new HM,Ce=new nE(Y,zt,be,xe,wt,at,h),D=new _w(R),I=new wb(Y),St=new lw(Y,I),ee=new Sw(Y,I,h,St),Te=new Tw(Y,ee,I,St,h),Z=new Ew(Y,wt,Ce),Ne=new hw(xe),ue=new BM(R,D,zt,wt,St,Ne),Ae=new aE(R,xe),Fe=new WM,G=new JM(zt),dt=new aw(R,D,be,Te,_,a),Je=new eE(R,Te,wt),pt=new lE(Y,h,wt,be),ze=new cw(Y,zt,h),tt=new ww(Y,zt,h),h.programs=ue.programs,R.capabilities=wt,R.extensions=zt,R.properties=xe,R.renderLists=Fe,R.shadowMap=Je,R.state=be,R.info=h}T!==ar&&(C=new Rw(T,t.width,t.height,l,s,r));let je=new Dm(R,Y);this.xr=je,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let N=zt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=zt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(N){N===void 0||N===ne||(ne=N,this.setSize(ge,Pe,!1))},this.getSize=function(N){return N.set(ge,Pe)},this.setSize=function(N,se,Re=!0){if(je.isPresenting){yn("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=N,Pe=se,t.width=Math.floor(N*ne),t.height=Math.floor(se*ne),Re===!0&&(t.style.width=N+"px",t.style.height=se+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,N,se)},this.getDrawingBufferSize=function(N){return N.set(ge*ne,Pe*ne).floor()},this.setDrawingBufferSize=function(N,se,Re){ge=N,Pe=se,ne=Re,t.width=Math.floor(N*Re),t.height=Math.floor(se*Re),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,N,se)},this.setEffects=function(N){if(T===ar){xn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let se=0;se<N.length;se++)if(N[se].isOutputPass===!0){yn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(J)},this.getViewport=function(N){return N.copy(ye)},this.setViewport=function(N,se,Re,ae){N.isVector4?ye.set(N.x,N.y,N.z,N.w):ye.set(N,se,Re,ae),be.viewport(J.copy(ye).multiplyScalar(qe()).round())},this.getScissor=function(N){return N.copy(Q)},this.setScissor=function(N,se,Re,ae){N.isVector4?Q.set(N.x,N.y,N.z,N.w):Q.set(N,se,Re,ae),be.scissor(he.copy(Q).multiplyScalar(qe()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(N){be.setScissorTest(Me=N)},this.setOpaqueSort=function(N){We=N},this.setTransparentSort=function(N){pe=N},this.getClearColor=function(N){return N.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(N=!0,se=!0,Re=!0){let ae=0;if(N){let Ee=!1;if(V!==null){let Oe=V.texture.format;Ee=d.has(Oe)}if(Ee){let Oe=V.texture.type,Nt=u.has(Oe),vt=dt.getClearColor(),It=dt.getClearAlpha(),B=vt.r,ce=vt.g,re=vt.b;Nt?(y[0]=B,y[1]=ce,y[2]=re,y[3]=It,Y.clearBufferuiv(Y.COLOR,0,y)):(v[0]=B,v[1]=ce,v[2]=re,v[3]=It,Y.clearBufferiv(Y.COLOR,0,v))}else ae|=Y.COLOR_BUFFER_BIT}se&&(ae|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Re&&(ae|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&Y.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),z=N},this.dispose=function(){t.removeEventListener("webglcontextlost",cn,!1),t.removeEventListener("webglcontextrestored",Ut,!1),t.removeEventListener("webglcontextcreationerror",xt,!1),C!==null&&C.dispose(),dt.dispose(),Fe.dispose(),G.dispose(),Ce.dispose(),xe.dispose(),D.dispose(),Te.dispose(),ee.dispose(),St.dispose(),pt.dispose(),ue.dispose(),je.dispose(),je.removeEventListener("sessionstart",$e),je.removeEventListener("sessionend",Tt),Rt.stop()};function cn(N){N.preventDefault(),fm("WebGLRenderer: Context Lost."),P=!0}function Ut(){fm("WebGLRenderer: Context Restored."),P=!1;let N=h.autoReset,se=Je.enabled,Re=Je.autoUpdate,ae=Je.needsUpdate,Ee=Je.type;Kt(),h.autoReset=N,Je.enabled=se,Je.autoUpdate=Re,Je.needsUpdate=ae,Je.type=Ee}function xt(N){xn("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function fn(N){let se=N.target;se.removeEventListener("dispose",fn),bn(se)}function bn(N){jt(N),xe.remove(N)}function jt(N){let se=xe.get(N).programs;se!==void 0&&(se.forEach(function(Re){ue.releaseProgram(Re)}),(N.isShaderMaterial||N.isNodeMaterial)&&ue.releaseShaderCache(N))}this.renderBufferDirect=function(N,se,Re,ae,Ee,Oe){se===null&&(se=De);let Nt=Ee.isMesh&&Ee.matrixWorld.determinantAffine()<0,vt=oi(N,se,Re,ae,Ee);be.setMaterial(ae,Nt);let It=Re.index,B=1;if(ae.wireframe===!0){if(It=ee.getWireframeAttribute(Re),It===void 0)return;B=2}let ce=Re.drawRange,re=Re.attributes.position,we=ce.start*B,st=(ce.start+ce.count)*B;Oe!==null&&(we=Math.max(we,Oe.start*B),st=Math.min(st,(Oe.start+Oe.count)*B)),It!==null?(we=Math.max(we,0),st=Math.min(st,It.count)):re!=null&&(we=Math.max(we,0),st=Math.min(st,re.count));let Ye=st-we;if(Ye<0||Ye===1/0)return;St.setup(Ee,ae,vt,Re,It);let rt,Lt=ze;if(It!==null&&(rt=I.get(It),Lt=tt,Lt.setIndex(rt)),Ee.isMesh)ae.wireframe===!0?(be.setLineWidth(ae.wireframeLinewidth*qe()),Lt.setMode(Y.LINES)):Lt.setMode(Y.TRIANGLES);else if(Ee.isLine){let Ue=ae.linewidth;Ue===void 0&&(Ue=1),be.setLineWidth(Ue*qe()),Ee.isLineSegments?Lt.setMode(Y.LINES):Ee.isLineLoop?Lt.setMode(Y.LINE_LOOP):Lt.setMode(Y.LINE_STRIP)}else Ee.isPoints?Lt.setMode(Y.POINTS):Ee.isSprite&&Lt.setMode(Y.TRIANGLES);if(Ee.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Ee._multiDrawStarts,Ee._multiDrawCounts,Ee._multiDrawCount);else{let Ue=Ee._multiDrawStarts,te=Ee._multiDrawCounts,Ht=Ee._multiDrawCount,ut=It?I.get(It).bytesPerElement:1,Ot=xe.get(ae).currentProgram.getUniforms();for(let Qt=0;Qt<Ht;Qt++)Ot.setValue(Y,"_gl_DrawID",Qt),Lt.render(Ue[Qt]/ut,te[Qt])}else if(Ee.isInstancedMesh)Lt.renderInstances(we,Ye,Ee.count);else if(Re.isInstancedBufferGeometry){let Ue=Re._maxInstanceCount!==void 0?Re._maxInstanceCount:1/0,te=Math.min(Re.instanceCount,Ue);Lt.renderInstances(we,Ye,te)}else Lt.render(we,Ye)};function me(N,se,Re,ae){z!==null&&N.isNodeMaterial&&z.setObject(ae,N),_e===!0&&Ne.setState(N,Re,!1),N.transparent===!0&&N.side===eo&&N.forceSinglePass===!1?(N.side=us,N.needsUpdate=!0,an(N,se,ae),N.side=sa,N.needsUpdate=!0,an(N,se,ae),N.side=eo):an(N,se,ae)}this.compile=function(N,se,Re=null){Re===null&&(Re=N),z!==null&&z.renderStart(N,se,Re),S=G.get(Re),S.init(se),b.push(S),Re.traverseVisible(function(Ee){Ee.isLight&&Ee.layers.test(se.layers)&&(S.pushLight(Ee),Ee.castShadow&&S.pushShadow(Ee))}),N!==Re&&N.traverseVisible(function(Ee){Ee.isLight&&Ee.layers.test(se.layers)&&(S.pushLight(Ee),Ee.castShadow&&S.pushShadow(Ee))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),Qe=this.localClippingEnabled,_e=Ne.init(this.clippingPlanes,Qe),_e===!0&&Ne.setGlobalState(this.clippingPlanes,se),z!==null&&Je.render(S.state.shadowsArray,Re,se);let ae=new Set;return N.traverse(function(Ee){if(!(Ee.isMesh||Ee.isPoints||Ee.isLine||Ee.isSprite))return;let Oe=Ee.material;if(Oe)if(Array.isArray(Oe))for(let Nt=0;Nt<Oe.length;Nt++){let vt=Oe[Nt];me(vt,Re,se,Ee),ae.add(vt)}else me(Oe,Re,se,Ee),ae.add(Oe)}),S=b.pop(),z!==null&&z.renderEnd(),ae},this.compileAsync=function(N,se,Re=null){let ae=this.compile(N,se,Re);return new Promise(Ee=>{function Oe(){if(ae.forEach(function(Nt){let It=xe.get(Nt).currentProgram;(It===void 0||It.isReady())&&ae.delete(Nt)}),ae.size===0){Ee(N);return}setTimeout(Oe,10)}zt.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Xe=null;function Ie(N){Xe&&Xe(N)}function $e(){Rt.stop()}function Tt(){Rt.start()}let Rt=new iy;Rt.setAnimationLoop(Ie),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(N){Xe=N,je.setAnimationLoop(N),N===null?Rt.stop():Rt.start()},je.addEventListener("sessionstart",$e),je.addEventListener("sessionend",Tt),this.render=function(N,se){if(se!==void 0&&se.isCamera!==!0){xn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;z!==null&&z.renderStart(N,se);let Re=je.enabled===!0&&je.isPresenting===!0,ae=C!==null&&(V===null||Re)&&C.begin(R,V);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),je.enabled===!0&&je.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(je.cameraAutoUpdate===!0&&je.updateCamera(se),se=je.getCamera()),N.isScene===!0&&N.onBeforeRender(R,N,se,V),S=G.get(N,b.length),S.init(se),S.state.textureUnits=Ce.getTextureUnits(),b.push(S),et.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),se.isArrayCamera?ct.setFromArrayCamera(se):Ve.setFromProjectionMatrix(et,vr,se.reversedDepth),Qe=this.localClippingEnabled,_e=Ne.init(this.clippingPlanes,Qe),A=Fe.get(N,p.length),A.init(),p.push(A),this.info.render.frame++,je.enabled===!0&&je.isPresenting===!0){let Nt=R.xr.getDepthSensingMesh();Nt!==null&&it(Nt,se,-1/0,R.sortObjects)}it(N,se,0,R.sortObjects),A.finish(),z!==null&&z.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(We,pe),Ge=je.enabled===!1||je.isPresenting===!1||je.hasDepthSensing()===!1,Ge&&dt.addToRenderList(A,N),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Ne.beginShadows();let Ee=S.state.shadowsArray;if(Je.render(Ee,N,se),_e===!0&&Ne.endShadows(),(ae&&C.hasRenderPass())===!1){let Nt=A.opaque,vt=A.transmissive;if(S.setupLights(),se.isArrayCamera){let It=se.cameras;if(vt.length>0)for(let B=0,ce=It.length;B<ce;B++){let re=It[B];un(Nt,vt,N,re)}Ge&&dt.render(N);for(let B=0,ce=It.length;B<ce;B++){let re=It[B];yt(A,N,re,re.viewport)}}else vt.length>0&&un(Nt,vt,N,se),Ge&&dt.render(N),yt(A,N,se)}V!==null&&M===0&&(Ce.updateMultisampleRenderTarget(V),Ce.updateRenderTargetMipmap(V)),ae&&C.end(R),N.isScene===!0&&N.onAfterRender(R,N,se),St.resetDefaultState(),O=-1,U=null,b.pop(),b.length>0?(S=b[b.length-1],Ce.setTextureUnits(S.state.textureUnits),_e===!0&&Ne.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,z!==null&&z.renderEnd()};function it(N,se,Re,ae){if(N.visible===!1)return;if(N.layers.test(se.layers)){if(N.isGroup)Re=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(se);else if(N.isLight)S.pushLight(N),N.castShadow&&S.pushShadow(N);else if(N.isSprite){let Nt=se.isArrayCamera?ct:Ve;if(!N.frustumCulled||N.intersectsFrustum(Nt)){ae&&Be.setFromMatrixPosition(N.matrixWorld).applyMatrix4(et);let vt=Te.update(N),It=N.material;It.visible&&A.push(N,vt,It,Re,Be.z,null,se)}}else if(N.isMesh||N.isLine||N.isPoints){let Nt=se.isArrayCamera?ct:Ve;if(!N.frustumCulled||N.intersectsFrustum(Nt)){let vt=Te.update(N),It=N.material;if(ae&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Be.copy(N.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Be.copy(vt.boundingSphere.center)),Be.applyMatrix4(N.matrixWorld).applyMatrix4(et)),Array.isArray(It)){let B=vt.groups;for(let ce=0,re=B.length;ce<re;ce++){let we=B[ce],st=It[we.materialIndex];st&&st.visible&&A.push(N,vt,st,Re,Be.z,we,se)}}else It.visible&&A.push(N,vt,It,Re,Be.z,null,se)}}}let Oe=N.children;for(let Nt=0,vt=Oe.length;Nt<vt;Nt++)it(Oe[Nt],se,Re,ae)}function yt(N,se,Re,ae){let{opaque:Ee,transmissive:Oe,transparent:Nt}=N;S.setupLightsView(Re),_e===!0&&Ne.setGlobalState(R.clippingPlanes,Re),ae&&be.viewport(J.copy(ae)),Ee.length>0&&qt(Ee,se,Re),Oe.length>0&&qt(Oe,se,Re),Nt.length>0&&qt(Nt,se,Re),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function un(N,se,Re,ae){if((Re.isScene===!0?Re.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ae.id]===void 0){let we=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ae.id]=new Ls(1,1,{generateMipmaps:!0,type:we?kr:ar,minFilter:br,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Hn.workingColorSpace})}let Oe=S.state.transmissionRenderTarget[ae.id],Nt=ae.viewport||J;Oe.setSize(Nt.z*R.transmissionResolutionScale,Nt.w*R.transmissionResolutionScale);let vt=R.getRenderTarget(),It=R.getActiveCubeFace(),B=R.getActiveMipmapLevel();R.setRenderTarget(Oe),R.getClearColor(X),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),Ge&&dt.render(Re);let ce=R.toneMapping;R.toneMapping=to;let re=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),S.setupLightsView(ae),_e===!0&&Ne.setGlobalState(R.clippingPlanes,ae),qt(N,Re,ae),Ce.updateMultisampleRenderTarget(Oe),Ce.updateRenderTargetMipmap(Oe),zt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let st=0,Ye=se.length;st<Ye;st++){let rt=se[st],{object:Lt,geometry:Ue,material:te,group:Ht}=rt;if(te.side===eo&&Lt.layers.test(ae.layers)){let ut=te.side;te.side=us,te.needsUpdate=!0,mn(Lt,Re,ae,Ue,te,Ht),te.side=ut,te.needsUpdate=!0,we=!0}}we===!0&&(Ce.updateMultisampleRenderTarget(Oe),Ce.updateRenderTargetMipmap(Oe))}R.setRenderTarget(vt,It,B),R.setClearColor(X,de),re!==void 0&&(ae.viewport=re),R.toneMapping=ce}function qt(N,se,Re){let ae=se.isScene===!0?se.overrideMaterial:null;for(let Ee=0,Oe=N.length;Ee<Oe;Ee++){let Nt=N[Ee],{object:vt,geometry:It,group:B}=Nt,ce=Nt.material;ce.allowOverride===!0&&ae!==null&&(ce=ae),vt.layers.test(Re.layers)&&mn(vt,se,Re,It,ce,B)}}function mn(N,se,Re,ae,Ee,Oe){z!==null&&Ee.isNodeMaterial&&z.setObject(N,Ee),N.onBeforeRender(R,se,Re,ae,Ee,Oe),N.modelViewMatrix.multiplyMatrices(Re.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Ee.onBeforeRender(R,se,Re,ae,N,Oe),Ee.transparent===!0&&Ee.side===eo&&Ee.forceSinglePass===!1?(Ee.side=us,Ee.needsUpdate=!0,R.renderBufferDirect(Re,se,ae,Ee,N,Oe),Ee.side=sa,Ee.needsUpdate=!0,R.renderBufferDirect(Re,se,ae,Ee,N,Oe),Ee.side=eo):R.renderBufferDirect(Re,se,ae,Ee,N,Oe),N.onAfterRender(R,se,Re,ae,Ee,Oe)}function Ct(N){let se=0;for(let Re of N)Re.texture!==null&&se++;return se}function an(N,se,Re){se.isScene!==!0&&(se=De);let ae=xe.get(N),Ee=S.state.lights,Oe=S.state.shadowsArray,Nt=Ee.state.version,vt=ue.getParameters(N,Ee.state,Oe,se,Re,S.state.lightProbeGridArray),It=ue.getProgramCacheKey(vt),B=ae.programs;ae.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?se.environment:null,ae.fog=se.fog;let ce=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ae.envMap=D.get(N.envMap||ae.environment,ce),ae.envMapRotation=ae.environment!==null&&N.envMap===null?se.environmentRotation:N.envMapRotation,B===void 0&&(N.addEventListener("dispose",fn),B=new Map,ae.programs=B,ae.programVariants=new Map);let re=B.get(It);if(re!==void 0){if(ae.currentProgram===re&&ae.lightsStateVersion===Nt)return hi(N,vt),re}else vt.uniforms=ue.getUniforms(N),z!==null&&N.isNodeMaterial&&z.build(N,Re,vt),N.onBeforeCompile(vt,R),re=ue.acquireProgram(vt,It),B.set(It,re),ae.uniforms=vt.uniforms;let we=ae.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(we.clippingPlanes=Ne.uniform),hi(N,vt),ae.needsLights=mi(N),ae.lightsStateVersion=Nt,ae.needsLights&&(we.ambientLightColor.value=Ee.state.ambient,we.sunLights.value=Ee.state.sun,we.sunLightShadows.value=Ee.state.sunShadow,we.directionalLights.value=Ee.state.directional,we.directionalLightShadows.value=Ee.state.directionalShadow,we.spotLights.value=Ee.state.spot,we.spotLightShadows.value=Ee.state.spotShadow,we.rectAreaLights.value=Ee.state.rectArea,we.ltc_1.value=Ee.state.rectAreaLTC1,we.ltc_2.value=Ee.state.rectAreaLTC2,we.pointLights.value=Ee.state.point,we.pointLightShadows.value=Ee.state.pointShadow,we.hemisphereLights.value=Ee.state.hemi,we.sunShadowMatrix.value=Ee.state.sunShadowMatrix,we.sunShadowCascade.value=Ee.state.sunShadowCascade,we.directionalShadowMatrix.value=Ee.state.directionalShadowMatrix,we.spotLightMatrix.value=Ee.state.spotLightMatrix,we.spotLightMap.value=Ee.state.spotLightMap,we.pointShadowMatrix.value=Ee.state.pointShadowMatrix),ae.numLightProbeGrids=Ct(S.state.lightProbeGridArray),ae.currentProgram=re,ae.uniformsList=null,re}function sn(N,se,Re,ae,Ee){let Oe=xe.get(N),Nt=Oe.currentProgram.id+","+ae+","+Ee,vt=Oe.programVariants.get(Nt);return vt===void 0?(vt=an(N,se,Re),Oe.programVariants.set(Nt,vt)):(Oe.currentProgram=vt,Oe.uniformsList=null,Oe.outputColorSpace=ae,Oe.toneMapping=Ee),vt}function Ft(N){if(N.uniformsList===null){let se=N.currentProgram.getUniforms();N.uniformsList=pc.seqWithValue(se.seq,N.uniforms)}return N.uniformsList}function hi(N,se){let Re=xe.get(N);Re.outputColorSpace=se.outputColorSpace,Re.batching=se.batching,Re.batchingColor=se.batchingColor,Re.instancing=se.instancing,Re.instancingColor=se.instancingColor,Re.instancingMorph=se.instancingMorph,Re.skinning=se.skinning,Re.morphTargets=se.morphTargets,Re.morphNormals=se.morphNormals,Re.morphColors=se.morphColors,Re.morphTargetsCount=se.morphTargetsCount,Re.numClippingPlanes=se.numClippingPlanes,Re.numIntersection=se.numClipIntersection,Re.vertexAlphas=se.vertexAlphas,Re.vertexTangents=se.vertexTangents,Re.toneMapping=se.toneMapping}function oi(N,se,Re,ae,Ee){se.isScene!==!0&&(se=De),Ce.resetTextureUnits();let Oe=se.fog,Nt=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?se.environment:null,vt=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Hn.workingColorSpace,It=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,B=D.get(ae.envMap||Nt,It),ce=ae.vertexColors===!0&&!!Re.attributes.color&&Re.attributes.color.itemSize===4,re=!!Re.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),we=!!Re.morphAttributes.position,st=!!Re.morphAttributes.normal,Ye=!!Re.morphAttributes.color,rt=to;ae.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(rt=R.toneMapping);let Lt=Re.morphAttributes.position||Re.morphAttributes.normal||Re.morphAttributes.color,Ue=Lt!==void 0?Lt.length:0,te=xe.get(ae),Ht=S.state.lights;if(_e===!0&&(Qe===!0||N!==U)){let q=N===U&&ae.id===O;Ne.setState(ae,N,q)}let ut=!1,Ot=!1;ae.version===te.__version?te.needsLights&&te.lightsStateVersion!==Ht.state.version||Ee.isBatchedMesh&&te.batching===!1||!Ee.isBatchedMesh&&te.batching===!0||Ee.isBatchedMesh&&te.batchingColor===!0&&Ee._colorsTexture===null||Ee.isBatchedMesh&&te.batchingColor===!1&&Ee._colorsTexture!==null||Ee.isInstancedMesh&&te.instancing===!1||!Ee.isInstancedMesh&&te.instancing===!0||Ee.isSkinnedMesh&&te.skinning===!1||!Ee.isSkinnedMesh&&te.skinning===!0||Ee.isInstancedMesh&&te.instancingColor===!0&&Ee.instanceColor===null||Ee.isInstancedMesh&&te.instancingColor===!1&&Ee.instanceColor!==null||Ee.isInstancedMesh&&te.instancingMorph===!0&&Ee.morphTexture===null||Ee.isInstancedMesh&&te.instancingMorph===!1&&Ee.morphTexture!==null||te.envMap!==B||ae.fog===!0&&te.fog!==Oe||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Ne.numPlanes||te.numIntersection!==Ne.numIntersection)||te.vertexAlphas!==ce||te.vertexTangents!==re||te.morphTargets!==we||te.morphNormals!==st||te.morphColors!==Ye||te.morphTargetsCount!==Ue||te.numLightProbeGrids!==Ct(S.state.lightProbeGridArray)?ut=!0:(te.outputColorSpace!==vt||te.toneMapping!==rt)&&(Ot=!0):(ut=!0,te.__version=ae.version);let Qt=te.currentProgram;(ut===!0||Ot===!0)&&(Qt=Ot===!0?sn(ae,se,Ee,vt,rt):an(ae,se,Ee),z&&ae.isNodeMaterial&&z.onUpdateProgram(ae,Qt,te));let fi=!1,ai=!1,On=!1,$t=Qt.getUniforms(),gn=te.uniforms;if(be.useProgram(Qt.program)&&(fi=!0,ai=!0,On=!0),ae.id!==O&&(O=ae.id,ai=!0),fi||U!==N){be.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),$t.setValue(Y,"projectionMatrix",N.projectionMatrix),$t.setValue(Y,"viewMatrix",N.matrixWorldInverse);let oe=$t.map.cameraPosition;oe!==void 0&&oe.setValue(Y,Dt.setFromMatrixPosition(N.matrixWorld)),wt.logarithmicDepthBuffer&&$t.setValue(Y,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&$t.setValue(Y,"isOrthographic",N.isOrthographicCamera===!0),U!==N&&(U=N,ai=!0,On=!0)}if(te.needsLights&&(Ht.state.sunShadowMap.length>0&&$t.setValue(Y,"sunShadowMap",Ht.state.sunShadowMap,Ce),Ht.state.directionalShadowMap.length>0&&$t.setValue(Y,"directionalShadowMap",Ht.state.directionalShadowMap,Ce),Ht.state.spotShadowMap.length>0&&$t.setValue(Y,"spotShadowMap",Ht.state.spotShadowMap,Ce),Ht.state.pointShadowMap.length>0&&$t.setValue(Y,"pointShadowMap",Ht.state.pointShadowMap,Ce)),Ee.isSkinnedMesh){$t.setOptional(Y,Ee,"bindMatrix"),$t.setOptional(Y,Ee,"bindMatrixInverse");let q=Ee.skeleton;q&&(q.boneTexture===null&&q.computeBoneTexture(),$t.setValue(Y,"boneTexture",q.boneTexture,Ce))}Ee.isBatchedMesh&&($t.setOptional(Y,Ee,"batchingTexture"),$t.setValue(Y,"batchingTexture",Ee._matricesTexture,Ce),$t.setOptional(Y,Ee,"batchingIdTexture"),$t.setValue(Y,"batchingIdTexture",Ee._indirectTexture,Ce),$t.setOptional(Y,Ee,"batchingColorTexture"),Ee._colorsTexture!==null&&$t.setValue(Y,"batchingColorTexture",Ee._colorsTexture,Ce));let qn=Re.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&Z.update(Ee,Re,Qt),(ai||te.receiveShadow!==Ee.receiveShadow)&&(te.receiveShadow=Ee.receiveShadow,$t.setValue(Y,"receiveShadow",Ee.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&se.environment!==null&&(gn.envMapIntensity.value=se.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=uE()),ai){if($t.setValue(Y,"toneMappingExposure",R.toneMappingExposure),te.needsLights&&Gn(gn,On),Oe&&ae.fog===!0&&Ae.refreshFogUniforms(gn,Oe),Ae.refreshMaterialUniforms(gn,ae,ne,Pe,S.state.transmissionRenderTarget[N.id]),te.needsLights&&te.numLightProbeGrids>0){let q=w,oe=0;for(let j of S.state.lightProbeGridArray)j.texture!==null&&(q.textures[oe]=j.texture,q.min[oe]=j.boundingBox.min,q.max[oe]=j.boundingBox.max,q.resolution[oe]=j.resolution,q.intensity[oe]=j.intensity,oe++);for(let j in q)q[j].length=oe;gn.probesSH.value=q.textures,gn.probesMin.value=q.min,gn.probesMax.value=q.max,gn.probesResolution.value=q.resolution,gn.probesIntensity.value=q.intensity}pc.upload(Y,Ft(te),gn,Ce)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(pc.upload(Y,Ft(te),gn,Ce),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&$t.setValue(Y,"center",Ee.center),$t.setValue(Y,"modelViewMatrix",Ee.modelViewMatrix),$t.setValue(Y,"normalMatrix",Ee.normalMatrix),$t.setValue(Y,"modelMatrix",Ee.matrixWorld),ae.uniformsGroups!==void 0){let q=ae.uniformsGroups;for(let oe=0,j=q.length;oe<j;oe++){let le=q[oe];pt.update(le,Qt),pt.bind(le,Qt)}}return Qt}function Gn(N,se){N.ambientLightColor.needsUpdate=se,N.sunLights.needsUpdate=se,N.sunLightShadows.needsUpdate=se,N.directionalLights.needsUpdate=se,N.directionalLightShadows.needsUpdate=se,N.pointLights.needsUpdate=se,N.pointLightShadows.needsUpdate=se,N.spotLights.needsUpdate=se,N.spotLightShadows.needsUpdate=se,N.rectAreaLights.needsUpdate=se,N.hemisphereLights.needsUpdate=se}function mi(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(N,se,Re){let ae=xe.get(N);ae.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),xe.get(N.texture).__webglTexture=se,xe.get(N.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:Re,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,se){let Re=xe.get(N);Re.__webglFramebuffer=se,Re.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(N,se=0,Re=0){V=N,k=se,M=Re;let ae=null,Ee=!1,Oe=!1;if(N){let vt=xe.get(N);if(vt.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(Y.FRAMEBUFFER,vt.__webglFramebuffer),J.copy(N.viewport),he.copy(N.scissor),K=N.scissorTest,be.viewport(J),be.scissor(he),be.setScissorTest(K),O=-1;return}else if(vt.__webglFramebuffer===void 0)Ce.setupRenderTarget(N);else if(vt.__hasExternalTextures)Ce.rebindTextures(N,xe.get(N.texture).__webglTexture,xe.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ce=N.depthTexture;if(vt.__boundDepthTexture!==ce){if(ce!==null&&xe.has(ce)&&(N.width!==ce.image.width||N.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(N)}}let It=N.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Oe=!0);let B=xe.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(B[se])?ae=B[se][Re]:ae=B[se],Ee=!0):N.samples>0&&Ce.useMultisampledRTT(N)===!1?ae=xe.get(N).__webglMultisampledFramebuffer:Array.isArray(B)?ae=B[Re]:ae=B,J.copy(N.viewport),he.copy(N.scissor),K=N.scissorTest}else J.copy(ye).multiplyScalar(ne).round(),he.copy(Q).multiplyScalar(ne).round(),K=Me;if(Re!==0&&(ae=L),be.bindFramebuffer(Y.FRAMEBUFFER,ae)&&be.drawBuffers(N,ae),be.viewport(J),be.scissor(he),be.setScissorTest(K),Ee){let vt=xe.get(N.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+se,vt.__webglTexture,Re)}else if(Oe){let vt=se;for(let It=0;It<N.textures.length;It++){let B=xe.get(N.textures[It]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+It,B.__webglTexture,Re,vt)}}else if(N!==null&&Re!==0){let vt=xe.get(N.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,vt.__webglTexture,Re)}O=-1};function In(N){let se=xe.get(N);return(se.__readFormat!==N.format||se.__readType!==N.type)&&(se.__readFormat=N.format,se.__readType=N.type,se.__formatReadable=wt.textureFormatReadable(N.format),se.__typeReadable=wt.textureTypeReadable(N.type)),se}this.readRenderTargetPixels=function(N,se,Re,ae,Ee,Oe,Nt,vt=0){if(!(N&&N.isWebGLRenderTarget)){xn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=xe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt]),Array.isArray(It)&&(It=It[0]),It){let B=be.getBoundFramebuffer(Y.READ_FRAMEBUFFER);be.bindFramebuffer(Y.READ_FRAMEBUFFER,It);try{let ce=N.textures[vt],re=ce.format,we=ce.type;N.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+vt);let st=In(ce);if(st.__formatReadable===!1){xn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){xn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=N.width-ae&&Re>=0&&Re<=N.height-Ee&&Y.readPixels(se,Re,ae,Ee,at.convert(re),at.convert(we),Oe)}finally{be.bindFramebuffer(Y.READ_FRAMEBUFFER,B)}}},this.readRenderTargetPixelsAsync=async function(N,se,Re,ae,Ee,Oe,Nt,vt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=xe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt]),Array.isArray(It)&&(It=It[0]),It)if(se>=0&&se<=N.width-ae&&Re>=0&&Re<=N.height-Ee){let B=be.getBoundFramebuffer(Y.READ_FRAMEBUFFER);be.bindFramebuffer(Y.READ_FRAMEBUFFER,It);let ce=N.textures[vt],re=ce.format,we=ce.type;N.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+vt);let st=In(ce);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ye),Y.bufferData(Y.PIXEL_PACK_BUFFER,Oe.byteLength,Y.STREAM_READ),Y.readPixels(se,Re,ae,Ee,at.convert(re),at.convert(we),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(Y.READ_FRAMEBUFFER,B);let rt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Ix(Y,rt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ye),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Oe),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Ye),Y.deleteSync(rt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,se=null,Re=0){let ae=Math.pow(2,-Re),Ee=Math.floor(N.image.width*ae),Oe=Math.floor(N.image.height*ae),Nt=se!==null?se.x:0,vt=se!==null?se.y:0;Ce.setTexture2D(N,0),be.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,Re,0,0,Nt,vt,Ee,Oe),be.unbindTexture()},this.copyTextureToTexture=function(N,se,Re=null,ae=null,Ee=0,Oe=0){let Nt,vt,It,B,ce,re,we,st,Ye,rt=N.isCompressedTexture?N.mipmaps[Oe]:N.image;if(Re!==null)Nt=Re.max.x-Re.min.x,vt=Re.max.y-Re.min.y,It=Re.isBox3?Re.max.z-Re.min.z:1,B=Re.min.x,ce=Re.min.y,re=Re.isBox3?Re.min.z:0;else{let $t=Math.pow(2,-Ee);Nt=Math.floor(N.width*$t),vt=Math.floor(N.height*$t),N.isDataArrayTexture?It=rt.depth:N.isData3DTexture?It=Math.floor(rt.depth*$t):It=1,B=0,ce=0,re=0}ae!==null?(we=ae.x,st=ae.y,Ye=ae.z):(we=0,st=0,Ye=0);let Lt=at.convert(se.format),Ue=at.convert(se.type),te;se.isData3DTexture?(Ce.setTexture3D(se,0),te=Y.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Ce.setTexture2DArray(se,0),te=Y.TEXTURE_2D_ARRAY):(Ce.setTexture2D(se,0),te=Y.TEXTURE_2D),be.activeTexture(Y.TEXTURE0),be.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,se.flipY),be.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),be.pixelStorei(Y.UNPACK_ALIGNMENT,se.unpackAlignment);let Ht=be.getParameter(Y.UNPACK_ROW_LENGTH),ut=be.getParameter(Y.UNPACK_IMAGE_HEIGHT),Ot=be.getParameter(Y.UNPACK_SKIP_PIXELS),Qt=be.getParameter(Y.UNPACK_SKIP_ROWS),fi=be.getParameter(Y.UNPACK_SKIP_IMAGES);be.pixelStorei(Y.UNPACK_ROW_LENGTH,rt.width),be.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,rt.height),be.pixelStorei(Y.UNPACK_SKIP_PIXELS,B),be.pixelStorei(Y.UNPACK_SKIP_ROWS,ce),be.pixelStorei(Y.UNPACK_SKIP_IMAGES,re);let ai=N.isDataArrayTexture||N.isData3DTexture,On=se.isDataArrayTexture||se.isData3DTexture;if(N.isDepthTexture){let $t=xe.get(N),gn=xe.get(se),qn=xe.get($t.__renderTarget),q=xe.get(gn.__renderTarget);be.bindFramebuffer(Y.READ_FRAMEBUFFER,qn.__webglFramebuffer),be.bindFramebuffer(Y.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let oe=0;oe<It;oe++)ai&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,xe.get(N).__webglTexture,Ee,re+oe),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,xe.get(se).__webglTexture,Oe,Ye+oe)),Y.blitFramebuffer(B,ce,B+Nt,ce+vt,we,st,we+Nt,st+vt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);be.bindFramebuffer(Y.READ_FRAMEBUFFER,null),be.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(Ee!==0||N.isRenderTargetTexture||xe.has(N)){let $t=xe.get(N),gn=xe.get(se);be.bindFramebuffer(Y.READ_FRAMEBUFFER,H),be.bindFramebuffer(Y.DRAW_FRAMEBUFFER,F);for(let qn=0;qn<It;qn++)ai?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,$t.__webglTexture,Ee,re+qn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,$t.__webglTexture,Ee),On?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,gn.__webglTexture,Oe,Ye+qn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,gn.__webglTexture,Oe),Ee!==0?Y.blitFramebuffer(B,ce,B+Nt,ce+vt,we,st,we+Nt,st+vt,Y.COLOR_BUFFER_BIT,Y.NEAREST):On?Y.copyTexSubImage3D(te,Oe,we,st,Ye+qn,B,ce,Nt,vt):Y.copyTexSubImage2D(te,Oe,we,st,B,ce,Nt,vt);be.bindFramebuffer(Y.READ_FRAMEBUFFER,null),be.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else On?N.isDataTexture||N.isData3DTexture?Y.texSubImage3D(te,Oe,we,st,Ye,Nt,vt,It,Lt,Ue,rt.data):se.isCompressedArrayTexture?Y.compressedTexSubImage3D(te,Oe,we,st,Ye,rt.width,rt.height,It,Lt,rt.data):Y.texSubImage3D(te,Oe,we,st,Ye,Nt,vt,It,Lt,Ue,rt):N.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Oe,we,st,Nt,vt,Lt,Ue,rt.data):N.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Oe,we,st,rt.width,rt.height,Lt,rt.data):Y.texSubImage2D(Y.TEXTURE_2D,Oe,we,st,Nt,vt,Lt,Ue,rt);be.pixelStorei(Y.UNPACK_ROW_LENGTH,Ht),be.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ut),be.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ot),be.pixelStorei(Y.UNPACK_SKIP_ROWS,Qt),be.pixelStorei(Y.UNPACK_SKIP_IMAGES,fi),Oe===0&&se.generateMipmaps===!0&&se.mipmapsAutoUpdate===!0&&Y.generateMipmap(te),be.unbindTexture()},this.initRenderTarget=function(N){xe.get(N).__webglFramebuffer===void 0&&Ce.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Ce.setTextureCube(N,0):N.isData3DTexture?Ce.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Ce.setTexture2DArray(N,0):Ce.setTexture2D(N,0),be.unbindTexture()},this.resetState=function(){k=0,M=0,V=null,be.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Hn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Hn._getUnpackColorSpace()}};var Nn=[.6101936608636911,.7086119932610606,.3543059966305303],jd=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],ro=[-.42,1.06,1.3],Ro={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},xc={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5,baby:2.6,signDino:17},Bu={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5,signBee:17},Ka={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5,signCroc:17},ja={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},Hu={ute:[-.766,-.828,.453,.719],gum1:[-.938,-.68,.195,.195],gum2:[-.992,-.688,.203,.203],gum3:[-.961,-.664,.273,.273],spinifex:[-.992,-.984,.992,.977],rock1:[-.945,-.953,.992,.945],rock2:[-.984,-.93,1,.953],mound:[-.695,-.57,.656,.563],dune:[-.93,-.492,.945,.531],daisy:[-1,-.797,.195,.172],bloom:[-1,-.797,.328,.203],tulip:[-.977,-.906,.289,.367],wattle:[-.977,-.867,.211,.18],brush:[-1,-.836,.203,.18],toadstool:[-.914,-.703,.422,.359],tuft:[-.891,-.594,.43,.438],clover:[-.93,-.711,.93,.82],ladybird:[-.977,-.977,.977,.984],can:[-.852,-.57,.398,.398],snapPot:[-.938,-.75,.352,.344],signBee:[-1,-.906,.578,.148],fig:[-.938,-.68,.313,.336],fanpalm:[-.922,-.664,.227,.211],treefern:[-.93,-.672,.305,.297],bigleaf:[-1,-.852,.594,.633],fern:[-1,-.992,1,1],hibiscus:[-.992,-.82,.828,.766],scute:[-.867,-.961,.883,.953],walker:[-.992,-.742,.297,.289],crocFace:[-.75,-.75,.5,.813],thicket:[-1,-.727,.875,.578],banana:[-1,-1,.344,.406],signCroc:[-1,-.703,.625,.172],sheep:[-.875,-.914,.766,.859],graze:[-.859,-.977,.859,.859],doze:[-.938,-.992,.938,.977],turbine:[-.969,-.711,.188,.188],shed:[-.906,-.961,.531,.547],fence:[-1,-.352,.938,.344],bale:[-1,-.797,.781,.789],pine:[-.961,-.672,.195,.195],homestead:[-.813,-.586,.852,.477],signpost:[-1,-.602,.273,.25],bigBody:[-1,-.672,.375,.211],swing:[-.969,-.711,.188,.188],posy:[-.992,-.992,1,1],spike:[-1,-.969,.969,.961],snowman:[-1,-.797,.617,.594],welcome:[-1,-.719,.742,.188],cow:[-1,-1,.516,.68],cowGraze:[-.789,-.953,.594,.813]},py=[2.073639537722758,-2.073639537722758],my={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},Sr={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#fbd02a",wattleLeaf:"#7ea25a",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c",wagonBody:"#dfc08c",wagonRoof:"#f6f1e6",swag:"#5f7f4a",jerry:"#d8402c",taxiBody:"#f8c51f",taxiSign:"#ff9d2e",limoBody:"#f7f3ee",limoRoof:"#ece5da",busTop:"#f7f4ec",busBlue:"#2f7fd0",busGold:"#f9c32b",signRed:"#dd3127",farmRed:"#d92f22",dumpYellow:"#f2a713",dumpDark:"#c47f0c",ore:"#b8482a",oreLight:"#cf6238",digOrange:"#f0781c",digDark:"#4a4453",postRed:"#dc2c22",crate:"#3b8fd8",crateDark:"#2c74b8",whip:"#ff8a1e",hoverRed:"#e23222",hoverYellow:"#fccb22",skirting:"#3a3548",hull:"#6fa8dc",hullPale:"#dfe9f2",shipRed:"#e8402e",starGold:"#ffd23c",hideWhite:"#f8f3e8",hideBlack:"#36303a",cowPink:"#f0a79a",horsey:"#fbf7f2",horseyShade:"#eadff0",maneBlue:"#7cc4ee",manePurple:"#b48be6",manePink:"#f79cc8",maneGold:"#ffd76a",hornGold:"#f8bf2c",camelTan:"#d49a5a",camelLight:"#e8bd84",camelTuft:"#a56a36",rugBlue:"#3a7fc4",rugRed:"#cf3b2c",rugCream:"#f4e2bf",lash:"#4a3226"};var{sin:Qd,cos:gy,abs:hE,PI:Gu}=Math,Co=(n,e,t)=>{let i=t<=n?0:t>=e?1:(t-n)/(e-n);return i*i*(3-2*i)},fE=480,aa=2*Gu/fE,qs=[[8,1,.9],[2.6,3,2.2]],xy=34,Vu=[180,330],Wu=[870,1020],e0=204;var yy=5.6,Jn=n=>n<=Vu[0]||n>=Wu[1]?0:xy*(Co(Vu[0],Vu[1],n)-Co(Wu[0],Wu[1],n)),si=n=>qs[0][0]*Qd(qs[0][1]*aa*n+qs[0][2])+qs[1][0]*Qd(qs[1][1]*aa*n+qs[1][2]),Qa=(n,e)=>si(n)+e*Jn(n),ft={on:!1,shift:0,m:0,lane:0};function wr(n,e){let t=ft.on&&n>330&&n<870,i=ft.on?Jn(n):0,s=hE(e)-i,r=0;if(t&&(r=Co(0,.9,.5+.5*gy((n-375)/90*2*Gu))*yy*(1-Co(-22,-3,e))*(1-Co(34,106,s))+(.5-.5*gy((n-330)/60*2*Gu))*.9*Co(3,22,e)*(1-Co(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=Co(15,58,s)*(1-Co(62,104,s))*(5.2+3.1*Qd(n*aa*3+o)+1.5*Qd(n*aa*7+o*2.3))}return r}var ws=(n,e)=>{let t=ft.shift-e;return wr(t,n-si(t))},Ss=n=>{let e=n.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},vy=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${Ss(qs[0][0])} * sin(${Ss(qs[0][1]*aa)} * s + ${Ss(qs[0][2])}) + ${Ss(qs[1][0])} * sin(${Ss(qs[1][1]*aa)} * s + ${Ss(qs[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${Ss(xy)} * (smoothstep(${Ss(Vu[0])}, ${Ss(Vu[1])}, run) - smoothstep(${Ss(Wu[0])}, ${Ss(Wu[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${Ss(2*Gu/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${Ss(2*Gu/60)});
  return inside * (big * ${Ss(yy)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${Ss(aa*3)} + side) + 1.5 * sin(run * ${Ss(aa*7)} + side * 2.3));
}
`;var Io=n=>{let e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255);return new fe(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var Xu=new fe(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),dE="#f2b067",vn=(...n)=>new fe(...n),Ms=[{sky:[vn(.957,.694,.396),vn(.892,.7,.462),vn(.725,.69,.625),vn(.44,.655,.735),vn(.285,.615,.755),vn(1,.885,.63)],light:{uSunC:vn(1.12,.9,.66),uSkyC:vn(.4,.42,.56),uGndC:vn(.46,.24,.16),uRimC:vn(1,.55,.22),uFogC:Io(dE)},dust:[.8,.29,.12]},{sky:[vn(.985,.8,.765),vn(.955,.795,.8),vn(.825,.79,.86),vn(.555,.745,.9),vn(.36,.665,.88),vn(1,.945,.84)],light:{uSunC:vn(1.1,.97,.8),uSkyC:vn(.44,.47,.6),uGndC:vn(.3,.34,.17),uRimC:vn(.95,.66,.46),uFogC:Io("#f3cbbd")},dust:[.5,.25,.12]},{sky:[vn(.975,.62,.66),vn(.83,.525,.73),vn(.56,.415,.76),vn(.34,.335,.69),vn(.185,.215,.53),vn(.9,.7,.86)],light:{uSunC:vn(1,.93,.98),uSkyC:vn(.46,.46,.76),uGndC:vn(.27,.27,.34),uRimC:vn(.85,.66,1),uFogC:Io("#c08fc4")},mist:Io("#d3bfdb"),dust:[.42,.21,.17]},{sky:[vn(.975,.93,.815),vn(.9,.915,.87),vn(.745,.865,.92),vn(.455,.725,.925),vn(.255,.59,.88),vn(1,.965,.84)],light:{uSunC:vn(1.13,1.02,.82),uSkyC:vn(.43,.5,.62),uGndC:vn(.31,.36,.18),uRimC:vn(.95,.8,.54),uFogC:Io("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[vn(.93,.925,.945),vn(.89,.905,.94),vn(.825,.865,.93),vn(.69,.775,.89),vn(.56,.675,.84),vn(.985,.96,.945)]}],Vt={uL:{value:new fe(...Nn)},uSunDir:{value:Xu.clone()},uSunC:{value:Ms[0].light.uSunC.clone()},uSkyC:{value:Ms[0].light.uSkyC.clone()},uGndC:{value:Ms[0].light.uGndC.clone()},uRimC:{value:Ms[0].light.uRimC.clone()},uFogC:{value:Ms[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new gi},uHills:{value:new Cn},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:vn(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:Ms[0].sky}};function by(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],i=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,i[a]=s/2147483647;let r=(a,c,g)=>i[a*57+c*911+g*1733+a*c%13*71&4095],o=new Float32Array(256*256*4);for(let[a,c]of t)for(let g=0;g<256;g++){let m=g/256*a,f=Math.floor(m),x=(f+1)%a,_=m-f;_=_*_*(3-2*_);for(let T=0;T<256;T++){let d=T/256*a,u=Math.floor(d),y=(u+1)%a,v=d-u;v=v*v*(3-2*v);for(let w=0;w<4;w++){let A=r(u,f,w+a),S=r(y,f,w+a),p=r(u,x,w+a),b=r(y,x,w+a),C=A+(S-A)*v;o[(g*256+T)*4+w]+=c*(C+(p+(b-p)*v-C)*_)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let l=new rr(e,256,256,Ds);return l.wrapS=l.wrapT=Qo,l.magFilter=Pi,l.minFilter=br,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var Nm=n=>n<0?0:n>1?1:n*n*(3-2*n);function Sy(){let t=new Float32Array(262144),i=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,l=(T,d,u)=>{let y=Float32Array.from({length:d*d},o);for(let v=0;v<512;v++){let w=v/512*d,A=w|0,S=(A+1)%d,p=w-A;p=p*p*(3-2*p);for(let b=0;b<512;b++){let C=b/512*d,R=C|0,P=(R+1)%d,z=C-R;z=z*z*(3-2*z);let L=y[A*d+R],H=y[A*d+P],F=y[S*d+R],k=y[S*d+P],M=L+(H-L)*z;T[v*512+b]+=u*(M+(F+(k-F)*z-M)*p-.5)}}};l(i,5,.75),l(i,13,.45),l(t,7,9),l(t,19,2.2);let a=Array.from({length:6},()=>o()*9);for(let T=0;T<120;T++){let d=o()*6.283,u=Math.cos(d),y=Math.sin(d),v=T%9===2,w=v?48+o()*30:24+o()*30,A=v?19+o()*9:w*(.6+o()*.3),S=Math.floor(o()*512),p=Math.floor(o()*512),b=2.3+o()*2.4,C=(o()-.5)*2.6,R=o()*9,P=T%11===3,z=Math.ceil(w*1.35),L=t[p*512+S];for(let H=-z;H<=z;H++)for(let F=-z;F<=z;F++){let k=(F*u+H*y)/w,M=(H*u-F*y)/A,V=1+.1*Math.sin(Math.atan2(M,k)*2+R)+.06*Math.sin(Math.atan2(M,k)*3+R*2),O=Math.sqrt(k*k+M*M)/V;if(O>1.34)continue;let U=(p+H&511)*512+(S+F&511),J=Nm((1.12-O)/.62)*.82,he=Math.exp(-(O-1.06)*(O-1.06)*26);t[U]+=(L-b*(1-O*O*.8)+C*k-t[U])*J+.42*he,P&&O<.7&&(t[U]+=.17*Nm((.7-O)/.4)*Math.sin(H*1.15+5*Math.exp(-F*F/160)+Math.sin(F*.2+a[T%6])*1.4)*Nm(.5+.7*Math.sin(F*.31+R)+.6*Math.sin(H*.23+R*2)))}}for(let T=0;T<16;T++){let d=o()*512,u=o()*512,y=o()*6.283,v=(o()-.5)*.12,w=7+o()*16;for(let A=0;A<w;A++){y+=v,d+=Math.cos(y),u+=Math.sin(y);let S=Math.sin((A+.5)/w*Math.PI);for(let p=-4;p<=4;p++)for(let b=-4;b<=4;b++){let C=Math.round(d)+b-d,R=Math.round(u)+p-u,P=C*C+R*R;t[(Math.round(u)+p&511)*512+(Math.round(d)+b&511)]-=.16*S*Math.exp(-P/2.6)}}}l(t,59,.4),l(t,101,.16);let c=T=>T/(1+Math.abs(T)*1.7),g=T=>Math.max(0,Math.min(255,Math.round(T*255)));for(let T=0;T<512;T++)for(let d=0;d<512;d++){let u=T*512+d,y=t[T*512+(d+1&511)]-t[T*512+(d-1&511)],v=t[(T+1&511)*512+d]-t[(T-1&511)*512+d];s[u*4]=g(.5+c(y*.44)),s[u*4+1]=g(.5+c(v*.44)),s[u*4+2]=g(.55+t[u]*.045),s[u*4+3]=g(.5+i[u])}let m=new rr(s,512,512,Ds);m.wrapS=m.wrapT=Qo,m.magFilter=Pi,m.minFilter=br,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0;let f=512/4,x=new Uint8Array(f*f*4);for(let T=0;T<f;T++)for(let d=0;d<f;d++)for(let u=0;u<4;u++){let y=0;for(let v=-2;v<6;v++)for(let w=-2;w<6;w++)y+=s[((T*4+v&511)*512+(d*4+w&511))*4+u];x[(T*f+d)*4+u]=Math.round(y/64)}let _=new rr(x,f,f,Ds);return _.wrapS=_.wrapT=Qo,_.magFilter=_.minFilter=Pi,_.needsUpdate=!0,Vt.uSoft.value=_,m}var wy=25,Um=36e-5,pE=(n,e,t)=>Um*Math.max(0,Math.hypot(n-t.x,e-t.z)-wy)**2,la=44,My=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${la}.0, d)); }`,Ey=12*Math.PI/480,Yu=n=>{let e=Vt.uHeave.value;return e.x*(.5-.5*Math.cos(n*Ey+e.y))},Fm=(n,e,t)=>Yu(e)+(Vt.uHills.value.x?ws(n,e):0)-Vt.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(n-t.x)-14))**2,yc=(n,e,t)=>Fm(n,e,t)-pE(n,e,t),n0=`uniform float uBend; uniform vec4 uHeave; ${vy}
#ifdef HIGH
attribute float high;
#endif
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${wy}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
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
    if (uHills.x > 0.5) w.y += hill(w.xz);
  #endif
  w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${Ey.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,mE=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${My}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${n0}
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
}`,gE=`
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
uniform vec3 uMelt; // how far from the camera the change begins and ends, and 1 for the copy that's going, 0 for the one that's coming
#endif
void main() {
  #ifdef MELT
  float melt = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))); // one shape melts into another: this one shows in some dots, the other in the rest
  if ((melt < (abs(vV.z) - uMelt.x) / (uMelt.y - uMelt.x)) == (uMelt.z > 0.5)) discard;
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
      if (uKind > 3.5) { float g = max(dot(N, normalize(uL + V)), 0.0); g *= g; g *= g; c = c * 0.92 + vec3(1.0, 0.72, 0.25) * (0.22 * g * lit.y + 0.16 * smoothstep(0.35, 0.95, N.y) + 0.30 * f * f * lit.x); }
    #endif
  #endif
  #ifdef GROUND
    c += (uSkyC + uFogC * 0.5) * (uWet * lit.x * (0.01 + 0.13 * f * f * f * f) * smoothstep(0.35, 0.85, t1.z)); // wet ground catches the sky, mostly on its high spots
  #endif
  c = mix(c, uFogC, lit.z);
  gl_FragColor = vec4(sqrt(max(c, 0.0)), 1.0);
}`;function gt({tint:n=[1,1,1],lump:e=.5,freq:t=.62,glow:i=0,ground:s=!1,water:r=!1,neck:o=null,paint:l=!1,round:a=l,backdrop:c=!1,up:g=!1,haze:m=.3,tracks:f=!1,foam:x=!1,melt:_=!1,baked:T=!1,stiff:d=!1,snowy:u=!1,high:y=!1}={}){let v=new Bi({vertexShader:mE,fragmentShader:gE,defines:{},uniforms:{...Vt,uTint:{value:new fe(...n)},uLump:{value:e},uFreq:{value:t},uGlow:{value:i},uHaze:{value:m}}});return(s||r)&&(v.defines.GROUND=1),r&&(v.defines.WATER=1),o&&(v.defines.NECK=1,v.uniforms.uP={value:o}),l&&(v.defines.PAINT=1,v.uniforms.uKind={value:0}),a&&(v.defines.ROUND=1),c&&(v.defines.BACKDROP=1),g&&(v.defines.UP=1),f&&(v.defines.TRACKS=1),x&&(v.defines.FOAM=1),T&&(v.defines.BAKED=1),d&&(v.defines.STIFF=1),u&&(v.defines.SNOWY=1),y&&(v.defines.HIGH=1),_&&(v.defines.MELT=1,v.uniforms.uMelt={value:new fe(..._)}),v}function Zn(n,e=.62,t=!1){return new Bi({defines:t?{BAKED:1,STIFF:1}:{},blending:id,blendSrc:Au,blendDst:rd,blendSrcAlpha:Au,blendDstAlpha:sd,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:n},k:{value:e},uShade:Vt.uShade,uDusk:Vt.uDusk,uBend:Vt.uBend,uHeave:Vt.uHeave,uHills:Vt.uHills,uMist:Vt.uMist},vertexShader:`varying vec3 vT; ${n0} ${My}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Ty(){let n=new bt(new bu(1,48,20,0,Math.PI*2,0,Math.PI*.6),new Bi({side:us,depthWrite:!1,uniforms:{uSoft:Vt.uSoft,uSunDir:Vt.uSunDir,uFogC:Vt.uFogC,uStorm:Vt.uStorm,uFlash:Vt.uFlash,uMist:Vt.uMist,uSky:Vt.uSky,uMoon:Vt.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-10,n}function $u(n){let e=new Uint32Array(n,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,s={};for(let r in t){if(r==="_spots")continue;let o=t[r],l=new Int16Array(n,i+o.p,o.n*4),a=new Float32Array(o.n*3),c=o.s/32767;for(let g=0;g<o.n;g++)a[g*3]=l[g*4]*c,a[g*3+1]=l[g*4+1]*c,a[g*3+2]=l[g*4+2]*c;s[r]={n:o.n,pos:a,nrm:new Int8Array(n,i+o.r,o.n*4),col:new Uint8Array(n,i+o.c,o.n*4),idx:new Uint16Array(n,i+o.i,o.t)}}return s}function Gt(n){let e=new Li;return e.setAttribute("position",new ni(n.pos,3)),e.setAttribute("nrm",new ni(n.nrm,4,!0)),e.setAttribute("col",new ni(n.col,4,!0)),n.high&&e.setAttribute("high",new ni(n.high,1,!0)),e.setIndex(new ni(n.idx,1)),e.computeBoundingSphere(),e}function Ei(n){let e=0,t=0;for(let o of n)e+=o.m.n,t+=o.m.idx.length;let i={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)};n.some(o=>o.foot!==void 0)&&(i.high=new Uint16Array(e));let s=0,r=0;for(let{m:o,x:l=0,y:a=0,z:c=0,s:g=1,r:m=0,tint:f=1,foot:x=0}of n){let _=Math.cos(m)*g,T=Math.sin(m)*g,d=Math.cos(m),u=Math.sin(m);for(let y=0;y<o.n;y++){let v=s+y,w=o.pos[y*3],A=o.pos[y*3+2],S=o.nrm[y*4],p=o.nrm[y*4+2];i.pos[v*3]=w*_+A*T+l,i.pos[v*3+1]=o.pos[y*3+1]*g+a,i.pos[v*3+2]=A*_-w*T+c,i.high&&(i.high[v]=Math.max(0,Math.min(1,(i.pos[v*3+1]-x)/16))*65535),i.nrm[v*4]=S*d+p*u,i.nrm[v*4+1]=o.nrm[y*4+1],i.nrm[v*4+2]=p*d-S*u,i.nrm[v*4+3]=o.nrm[y*4+3];for(let b=0;b<3;b++)i.col[v*4+b]=Math.min(255,o.col[y*4+b]*f);i.col[v*4+3]=o.col[y*4+3]}for(let y=0;y<o.idx.length;y++)i.idx[r+y]=o.idx[y]+s;s+=o.n,r+=o.idx.length}return i}function i0(n){let e=n.slice().sort((a,c)=>(c.key??c.z??0)-(a.key??a.z??0)),t=Ei(e),i=e.length,s={z0:new Float32Array(i),z1:new Float32Array(i),x0:new Float32Array(i),x1:new Float32Array(i),at:new Uint32Array(i+1)},r=0,o=0;e.forEach(({m:a},c)=>{let g=1e9,m=-1e9,f=1e9,x=-1e9;for(let _=r;_<r+a.n;_++){let T=t.pos[_*3],d=t.pos[_*3+2];d<g&&(g=d),d>m&&(m=d),T<f&&(f=T),T>x&&(x=T)}s.x0[c]=f,s.x1[c]=x,s.z0[c]=g,s.z1[c]=m,r+=a.n,s.at[c+1]=o+=a.idx.length});let l=Gt(t);return l.marks=s,l}function s0(n,e=3){let t=n.idx.length/3,i=new Int16Array(t),s=new Float32Array(t),r=1e9,o=-1e9;for(let f=0;f<t;f++){let[x,_,T]=[0,1,2].map(d=>n.pos[n.idx[f*3+d]*3+2]);s[f]=Math.min(x,_,T),i[f]=Math.floor(-Math.max(x,_,T)/e),r=Math.min(r,i[f]),o=Math.max(o,i[f])}let l=o-r+1,a={z0:new Float32Array(l).fill(1e9),z1:new Float32Array(l),at:new Uint32Array(l+1)},c=new n.idx.constructor(n.idx.length);for(let f=0;f<t;f++)a.at[i[f]-r+1]+=3;for(let f=0;f<l;f++)a.at[f+1]+=a.at[f];let g=a.at.slice();for(let f=0;f<t;f++){let x=i[f]-r;c.set(n.idx.subarray(f*3,f*3+3),g[x]),g[x]+=3,a.z0[x]=Math.min(a.z0[x],s[f])}for(let f=0;f<l;f++)a.z1[f]=-(f+r)*e;let m=Gt({...n,idx:c});return m.marks=a,m}var zr=[0,0],qu=({z0:n,z1:e},t,i,s=0,r=n.length)=>{for(;s<r&&(n[s]>i||e[s]<t);)s++;for(;r>s&&(n[r-1]>i||e[r-1]<t);)r--;return zr[0]=s,zr[1]=r,r>s},_y=({x0:n,x1:e,z0:t,z1:i},s,r,o)=>{for(let[l,a,c]of o)if(l*(l>0?e[s]:n[s])+a*((a>0?i[s]:t[s])+r)+c<-2.5)return!1;return!0},xE=(n,e,{sides:t})=>{let[i,s]=zr;for(;i<s&&!_y(n,i,e,t);)i++;for(;s>i&&!_y(n,s-1,e,t);)s--;return zr[0]=i,zr[1]=s,s>i},oo=new fe,t0=new fe;function Ay(n,e,t){let i=n.position.z,s=i,r=i;n.updateMatrixWorld(),n.getWorldDirection(t0);for(let a of[-1,1])for(let c of[-1,1]){oo.set(a,c,.5).unproject(n).sub(n.position);let g=i+oo.z*e/oo.dot(t0);s=Math.min(s,g),r=Math.max(r,g)}t.lo=s-3,t.hi=r+3,t.z=i;let{x:o,y:l}=n.position;for(let a of[0,1]){let c=0,g=0,m=-1e9;for(let x of[-1,1]){oo.set(a?1:-1,x,.5).unproject(n).sub(n.position);let _=Math.hypot(oo.x,oo.z),T=(a?oo.z:-oo.z)/_,d=(a?-oo.x:oo.x)/_,u=T*t0.x+d*t0.z;u>m&&(m=u,c=T,g=d)}let f=t.sides[a];f[0]=c,f[1]=g,f[2]=-(c*o+g*i)}return t}function Ry(n,e,{lo:t,hi:i}){if(qu(n.geometry.marks,t-e,i-e)){let{at:s}=n.geometry.marks;n.geometry.setDrawRange(s[zr[0]],s[zr[1]]-s[zr[0]]),n.visible=!0}else n.visible=!1}function r0(n,e,t,i,s,r,o,l){let a=n.geometry,c=a.marks,g=t.z-e,m=Math.max(t.lo-e,s&&!i?g+s:g-r),f=Math.min(t.hi-e,s&&i?g-s:g+r);if(!qu(c,m,f)||!xE(c,e,t)){n.visible=!1;return}let[x,_]=zr,T=_,d=_,u=_,y=_;o&&qu(c,i?g-o[1]:-1e9,i?1e9:g+o[1],x,_)&&([T,d]=zr),l&&(i?qu(c,-1e9,g-l[0],x,_):qu(c,g+l[0],1e9,x,_))&&([u,y]=zr);let v=n.pool||=Array.from({length:5},()=>({start:0,count:0,materialIndex:0})),w=a.groups,A=0,S=x;for(w.length=0;S<_&&A<5;){let p=S>=T&&S<d,b=!p&&S>=u&&S<y,C=p?1:b?n.material.length>2?2:1:0,R=_;for(let z of[T,d,u,y])z>S&&z<R&&(R=z);let P=v[A];A&&v[A-1].materialIndex===C?v[A-1].count+=c.at[R]-c.at[S]:(P.start=c.at[S],P.count=c.at[R]-c.at[S],P.materialIndex=C,w.push(P),A++),S=R}n.visible=!0}var dn=480,kt=60,Wn=4.7,Xs=450,Iy=8,el=205,ha=275,cr=160,Ns=62,Cy=(n,e)=>(n=(n%dn+dn)%dn,Math.abs(n-Xs)<17||Math.abs(n-Ns)<5&&Math.abs(e)<17||Math.abs(n-el)<17&&Math.abs(e)<24||Math.abs(n-ha)<14&&e>2&&e<15||Math.abs(n-cr)<14&&Math.abs(e)<9),Po=Math.PI*2/dn,Py=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],qs],[ca,ua]=Py[0],Br=n=>{[ca,ua]=Py[n]},pn=n=>ca[0]*Math.sin(ca[1]*Po*n+ca[2])+ua[0]*Math.sin(ua[1]*Po*n+ua[2])+(ft.m?ft.m*Jn(n+ft.shift):0),Es=n=>ca[0]*ca[1]*Po*Math.cos(ca[1]*Po*n+ca[2])+ua[0]*ua[1]*Po*Math.cos(ua[1]*Po*n+ua[2])+(ft.m?ft.m*(Jn(n+ft.shift+.5)-Jn(n+ft.shift-.5)):0),Qi=n=>()=>(n=n*16807%2147483647,n/2147483647),vc=(n,e)=>.22*Math.sin(Po*17*n+e)+.14*Math.sin(Po*41*n+e*2.3)+.075*Math.sin(Po*97*n+e*5.1),Fn=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Bm=Fn("#ff9d5c"),Ly=Fn("#c45f40"),yE=Fn("#ad4f36"),vE=Fn("#db7a50"),_E=[Bm,Ly,yE,vE],Hm=([n,e,t,i])=>[[-Wn-.16,0,.15,n,1],[-Wn-.03,.02,1.1,n,1],[-Wn,.05,1.5,i,1],[-Wn+.14,.13,.55,i,1],[-Wn+.36,.15,-.1,e,1],[-Wn+.68,.07,-.32,e,1],[-Wn+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[Wn-1.15,0,.04,e,2],[Wn-.68,.07,.32,e,2],[Wn-.36,.15,.1,e,2],[Wn-.14,.13,-.55,i,2],[Wn,.05,-1.5,i,2],[Wn+.03,.02,-1.1,n,2],[Wn+.16,0,-.15,n,2]];function Ju(n,e,t=_E,i=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(x=>[-x,0,0,r]),...Hm(t),...s.slice().reverse().map(x=>[x,0,0,r])],l=(e+1)*o.length,a=new Float32Array(l*3),c=new Int8Array(l*4),g=new Uint8Array(l*4),m=[],f=0;for(let x=0;x<=e;x++)for(let _=0;_<o.length;_++,f++){let T=n*kt+x/e*kt,[d,u,y,v,w,A=0]=o[_],S=i?Math.min(1,Math.max(0,(Math.abs((T%dn+dn)%dn-Xs)-9.6)/3)):1,p=u*S,b=y*S;a.set([pn(T)+d+(w?vc(T,w):0),p,-x/e*kt],f*3);let C=Math.hypot(b,1);if(c.set([-b/C*127,127/C,0,127-32*A],f*4),g.set([v[0],v[1],v[2],255],f*4),x<e&&_<o.length-1){let R=f,P=f+o.length;m.push(R,R+1,P,P,R+1,P+1)}}return{n:l,pos:a,nrm:c,col:g,idx:new Uint16Array(m)}}function Zu(){let i=dn/.25,s=new Uint8Array(93*i),r=(o,l)=>l<-46||l>46?0:s[(o%i+i)%i*93+l+46];return{press(o,l){let a=o.attributes.position.array,c=o.index.array;for(let g=0;g<c.length;g+=3){let m=c[g]*3,f=c[g+1]*3,x=c[g+2]*3,_=a[m+1],T=a[f+1],d=a[x+1];if(Math.max(_,T,d)<.012)continue;let u=a[m],y=a[f],v=a[x],w=-a[m+2],A=-a[f+2],S=-a[x+2],p=(A-S)*(u-v)+(v-y)*(w-S);if(!(Math.abs(p)<1e-9))for(let b=Math.ceil(Math.min(w,A,S)/.25);b<=Math.max(w,A,S)/.25;b++){let C=b*.25,R=pn(l*kt+C);for(let P=Math.max(-46,Math.ceil((Math.min(u,y,v)-R)/.25));P<=Math.min(46,(Math.max(u,y,v)-R)/.25);P++){let z=R+P*.25,L=((A-S)*(z-v)+(v-y)*(C-S))/p,H=((S-w)*(z-v)+(u-v)*(C-S))/p;if(L<-.001||H<-.001||L+H>1.001)continue;let F=Math.round((L*_+H*T+(1-L-H)*d)*500),k=((b+l*kt/.25)%i+i)%i*93+P+46;F>s[k]&&(s[k]=Math.min(255,F))}}}},at(o,l){let a=o/.25,c=l/.25,g=Math.floor(a),m=Math.floor(c),f=a-g,x=c-m;return((r(g,m)*(1-x)+r(g,m+1)*x)*(1-f)+(r(g+1,m)*(1-x)+r(g+1,m+1)*x)*f)/500}}}var Om=n=>Xs+6*Math.sin(n*.03)*Math.min(1,Math.abs(n)/14),km=n=>Iy+1.4*Math.sin(n*.06+1)*Math.min(1,Math.abs(n)/10);function bE(n){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,Wn+.01,Wn,3,1.5],t=[...e.map(d=>-d),0,...e.slice().reverse()],i=Fn("#c98350"),s=Fn("#9c4a30"),r=Fn("#3f9fd8"),o=Fn("#2f86c6"),l=Om,a=km,c=[],g=[],m=[],f=[],x=(d,u,y,v,w)=>{let A=Math.abs(u)<Wn+.1&&Math.abs(u)>Wn-.1;c.push(pn(d)+u+(A?vc(d,u<0?1:2):0),y,-(d-420));let S=Math.hypot(1,v);g.push(0,127/S,v/S*127,127),m.push(...w,255)},_=d=>{let u=c.length/3;d.forEach((y,v)=>t.forEach((w,A)=>{if(y(w),v&&A){let S=u+v*t.length+A,p=S-t.length,b=c[S*3+2]<c[p*3+2];f.push(...b?[p-1,p,S-1,p,S,S-1]:[p-1,S-1,p,p,S-1,S])}}))},T=d=>Math.abs(d)<=Wn;if(n)_([-1,-.6,0,.6,1].map(d=>u=>x(l(u)+d*(a(u)-.1),u,.075,0,Math.abs(d)===1?r:o)));else for(let d of[-1,1])_([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([u,y,v],w)=>A=>x(l(A)+d*(a(A)+u),A,y<0?y:y*(T(A)?.45:1),v*d*(T(A)?.5:1),T(A)?w>2?s:Ly:w>2?i:Bm)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(f)}}function zm(n,e,t,i,s,r){let o=(t+1)*i,l={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(i-1)*6)},a=Fn(s),c=Fn(r),g=(m,f)=>{let x=Math.min(1,Math.max(0,m/t)),_=n(x),T=n(Math.min(1,x+.01)),d=n(Math.max(0,x-.01)),u=T[0]-d[0],y=T[1]-d[1],v=Math.hypot(u,y)||1,w=-.25+f/(i-1)*(Math.PI+.5),A=e(x,w);return[_[0]-y/v*Math.cos(w)*A,Math.sin(w)*A*.82,_[1]+u/v*Math.cos(w)*A]};for(let m=0,f=0,x=0;m<=t;m++)for(let _=0;_<i;_++,f++){let T=g(m,_),d=g(Math.max(0,m-.3),_),u=g(Math.min(t,m+.3),_),y=g(m,_-.3),v=g(m,_+.3),w=u.map((C,R)=>C-d[R]),A=v.map((C,R)=>C-y[R]),S=[w[1]*A[2]-w[2]*A[1],w[2]*A[0]-w[0]*A[2],w[0]*A[1]-w[1]*A[0]],p=Math.hypot(...S)||1;S=S.map(C=>C/p),S[1]<0&&_>0&&_<i-1&&(S=S.map(C=>-C));let b=Math.min(1,Math.max(0,1.15-T[1]/(e(.5,1.5)*.6)));l.pos.set(T,f*3),l.nrm.set([S[0]*127,S[1]*127,S[2]*127,127-b*45],f*4),l.col.set([...a.map((C,R)=>C+(c[R]-C)*b),255-b*105],f*4),m&&_&&(l.idx.set([f-i-1,f-1,f-i,f-i,f-1,f],x),x+=6)}return l}function SE(){let n=Qi(77),e=[];for(let t=0;t<4;t++)for(let i=-64+n()*5;i<64;i+=6.4+n()*3.6){let s=Om(i)+((t-1.5)/1.9+(n()-.5)*.12)*(km(i)-.6),r=1.5+n()*1.5,o=n()*9,l=(n()-.5)*.22,a=.2+n()*.1,c=Math.abs(i)<36,g=m=>.3*Math.sin((m*2-1)*2.4+o);for(let m of[0,1]){let f=r*(m?.78:1),x=m?-.3-a*.5:0;e.push({m:zm(_=>[-Math.cos(_*Math.PI)*f+x*.7,g(.5-.5*Math.cos(_*Math.PI))+x],(_,T)=>a*(m?1.05:1)*Math.sqrt(Math.sin(_*Math.PI))*(1-.25*Math.cos(_*Math.PI)**2)*(1+.13*Math.sin(_*9+o)+.08*Math.sin(_*17+T*2+o))+.004,c?11:7,c?6:5,m?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:pn(s)+i,y:.075,z:-(s-420),r:l})}}for(let t of[-1,1])e.push({m:zm(i=>{let s=-66+i*132,r=Om(s)+t*(km(s)+.04+.07*Math.sin(s*1.7+t));return[pn(r)+s,-(r-420)]},(i,s)=>{let r=-66+i*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Ei(e)}function wE(){let n=[];for(let e of[-1,1])for(let t of[-1,1]){let i=Iy+.35,s=15,r=zm(o=>{let l=Xs+t*ME(i,s,o);return[pn(l)+e*(Wn-.3)+vc(l,e<0?1:2),-(l-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;n.push({m:r,y:-.13})}return n}var ME=(n,e,t)=>n+(e-n)*t;function ao(n,e,t,i=e,s=!1){let r=Qi(n*7919+13),o=[2,3,5].map(T=>[T,r()*6.283,.13/Math.sqrt(T)*(.6+.8*r())]),l=s?9:18,a=s?[[1,.2,.5]]:[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],c=[],g=[],m=[],f=[];a.forEach(([T,d,u],y)=>{for(let v=0;v<=l;v++){let w=v/l*Math.PI*2,A=T*o.reduce((p,[b,C,R])=>p+R*Math.sin(b*w+C),1),S=Math.hypot(1,u);if(c.push(Math.cos(w)*A,d*t,Math.sin(w)*A*.8),g.push(Math.cos(w)*u/S*127,127/S,Math.sin(w)*u/S*127,127),m.push(...y<2?i:e,y?255:190),y&&v<l){let p=y*(l+1)+v,b=p-l-1;f.push(b,p,b+1,b+1,p,p+1)}}});let x=c.length/3,_=(a.length-1)*(l+1);c.push(0,t*.92,0),g.push(0,127,0,127),m.push(...e,255);for(let T=0;T<l;T++)f.push(_+T,x,_+T+1);return{n:x+1,pos:new Float32Array(c),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(f)}}function Vm(n,e,t=Ro,i=1){if(i>1)return EE(n,e,t,i);let s=n.length,r=new Float32Array(s*12),o=new Float32Array(s*8),l=new Uint16Array(s*6);n.forEach(({name:c,x:g,z:m,s:f},x)=>{let _=t[c]*f,T=e.indexOf(c),d=T%4/4,u=1-(T>>2)/4,[y,v,w,A]=Hu[c];[[y,v],[w,v],[w,A],[y,A]].forEach(([S,p],b)=>{r.set([g+S*_,.02,m+p*_],(x*4+b)*3),o.set([d+(S+1)/8,u-(p+1)/8],(x*4+b)*2)}),l.set([0,2,1,0,3,2].map(S=>S+x*4),x*6)});let a=new Li;return a.setAttribute("position",new ni(r,3)),a.setAttribute("uv",new ni(o,2)),a.setIndex(new ni(l,1)),a.computeBoundingSphere(),a}function EE(n,e,t,i){let s=[],r=[],o=[];for(let{name:a,x:c,z:g,s:m}of n){let f=t[a]*m,x=e.indexOf(a),_=s.length/3,[T,d,u,y]=Hu[a],v=f*(u-T)>7?i:f>4?2:1;for(let w=0;w<=v;w++)for(let A=0;A<=v;A++){let S=T+A/v*(u-T),p=d+w/v*(y-d);if(s.push(c+S*f,.02,g+p*f),r.push(x%4/4+(S+1)/8,1-(x>>2)/4-(p+1)/8),A<v&&w<v){let b=_+w*(v+1)+A,C=b+v+1;o.push(b,C,b+1,b+1,C,C+1)}}}let l=new Li;return l.setAttribute("position",new ni(new Float32Array(s),3)),l.setAttribute("uv",new ni(new Float32Array(r),2)),l.setIndex(s.length/3>65535?new ni(new Uint32Array(o),1):new ni(new Uint16Array(o),1)),l.computeBoundingSphere(),l}function tl(n,e){let i=[],s=[],r=[],o=[],l=[30,50,70,90,110,130,155,190,240,320];l.forEach((c,g)=>{for(let m=0;m<=40;m++){let f=m/40*Math.PI*2;if(i.push(Math.sin(f)*c,-.3,-Math.cos(f)*c),s.push(0,127,0,127),r.push(...n,255),g<l.length-1&&m<40){let x=g*41+m,_=x+40+1;o.push(x,x+1,_,_,x+1,_+1)}}});let a=new bt(Gt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return a.frustumCulled=!1,a.renderOrder=-8,a}function Dy(n,e,t){let i=Zu(),s={ground:gt({ground:!0,lump:.5}),floor:gt({ground:!0,tracks:!0,lump:.5}),dunes:gt({round:!0,lump:.55,freq:.085}),stuff:gt({lump:.5,freq:.24}),back:gt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:gt({foam:!0,round:!0,lump:.6,freq:.3}),shade:Zn(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new At;n.add(r);let o=gt({water:!0,lump:.5}),l=gt({ground:!0,lump:.4}),a=Object.keys(Ro),c=[],g=[],m=null,f=Fn("#3f97cc"),x=Fn("#7cc3e6");for(let S=0;S<dn/kt;S++){let p=Qi(1e3+S*77),b=[],C=[],R=[],P=[],z=[],L=Qi(500+S*131),H=(J,he,K,X,de,ge,Pe=.25)=>{for(let ne=0;ne<12;ne++){let We=p()*kt,pe=S*kt+We,ye=he*(K+(X-K)*Math.pow(p(),1.4)),Q=de+(ge-de)*p(),Me=pn(pe)+ye,Ve=-We,ct=(J.startsWith("gum")?5.5:1.6)*Q;if(!(Cy(pe,ye)||Math.abs(ye)-Math.abs(Es(pe))*2<K-.5||b.some(_e=>Math.hypot(_e.x-Me,_e.z-Ve)<ct+_e.room))){b.push({n:J,x:Me,z:Ve,s:Q,r:(p()-.5)*Pe*2,tint:.94+p()*.1,room:ct*.6}),Ro[J]&&C.push({name:J,x:Me,z:Ve,s:Q});return}}},F=()=>p()<.5?-1:1,k=J=>J[Math.floor(p()*J.length)];for(let J of[-1,1])if(L()<.75){let he=L()*kt,K=S*kt+he,X=J*(34+L()*22),de=.8+L()*.6;if(Math.abs((K%dn+dn)%dn-Xs)<32)continue;let ge=pn(K)+X;b.push({x:ge,z:-he,room:11*de}),P.push({x:ge,z:-he,s:de,r:(L()-.5)*.9}),C.push({name:"dune",x:ge,z:-he,s:de})}for(let J=0;J<13;J++){let he=L()*kt,K=S*kt+he,X=1.6+L()*L()*5,de=L()<.5?-1:1,ge=de*(Wn+3.6+X*1.3+L()*34);if(Math.abs((K%dn+dn)%dn-Xs)<14+X*1.3||Math.abs(ge)-Math.abs(Es(K))*X<Wn+X*1.3)continue;let Pe=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(L()*4)];R.push({m:ao(S*20+J,Pe,.15/X),x:pn(K)+ge,z:-he,s:X,r:L()*6})}for(let J=0;J<5;J++){let he=(J+.2+L()*.6)*kt/5,K=S*kt+he,X=.7+L()*.9,de=(L()-.5)*2*(J%2?9:3.6);Cy(K,de)||(z.push({m:ao(S*9+J+700,f,.06/X,x),x:pn(K)+de,z:-he,s:X,r:L()*6,y:.012}),g.push({s:K,o:de,r:X}))}for(let J=0;J<6;J++)H(k(["gum1","gum2","gum3"]),J%2?1:-1,12,52,.85,1.2);for(let J=0;J<13;J++)H("spinifex",F(),11,34,.8,1.45,3);for(let J=0;J<4;J++)H(k(["rock1","rock2"]),J%2?1:-1,12.8,28,.7,1.7);H("mound",F(),13,26,.9,1.3);for(let J=0;J<26;J++){let he=p()*kt,K=S*kt+he,X=F(),de=X*(Wn+.5+p()*p()*6.5),ge=.12+p()*.24,Pe=p()<.5?[205,98,62]:[240,188,138];Math.abs(K-Xs)<13||b.push({n:"crumb",c:Pe,x:pn(K)+de,y:ge*.25,z:-he,s:ge,r:p()*6,room:0})}let M=new At,V=["","Far"].map(J=>{let he=new At,K=new bt(Gt(Ei([{m:Ju(S,J?24:60)},...R,...S===Math.floor(Xs/kt)?wE():[]])),s.floor);if(K.renderOrder=-7,J||i.press(K.geometry,S),he.add(K,new bt(Gt(Ei(b.filter(X=>X.n).map(({n:X,c:de,...ge})=>{let Pe=e[X+J];return{...ge,m:de?{...Pe,col:Pe.col.map((ne,We)=>(We&3)===3?ne:de[We&3])}:Pe}}))),s.stuff)),P.length){let X=new bt(Gt(Ei(P.map(de=>({...de,m:e["dune"+J]})))),s.dunes);X.renderOrder=-1,he.add(X)}return M.add(he),he}),O=new bt(Vm(C,a),s.shade);if(O.renderOrder=-4,M.add(O),S===Math.floor(Xs/kt)&&(m=new bt(Gt(SE()),s.foam),m.frustumCulled=!1,M.add(m)),S===Math.floor(Xs/kt))for(let J of[!1,!0]){let he=new bt(Gt(bE(J)),J?o:s.ground);he.renderOrder=J?-5:-6,M.add(he)}let U=new bt(Gt(Ei(z)),l);U.renderOrder=-5,U.visible=!1,M.add(U),r.add(M),c.push({g:M,detail:V,pool:U})}let _=Qi(5),T=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([S,p,b])=>T.push({m:e["hill"+p],x:Math.sin(S)*265,z:-Math.cos(S)*265,y:5,s:b,r:-S}));let d=new At;for(let S of T){let p=new bt(Gt(Ei([S])),s.back);p.renderOrder=-9,d.add(p)}let u=[];for(let S=0;S<11;S++){let p=S/11*6.283+_()*.3-.2,b=(S%3?30:48)+_()*20;u.push({m:e[S%2?"cloud1":"cloud2"],x:Math.sin(p)*270,y:b,z:-Math.cos(p)*270,s:1.5+_()*1,r:-p})}let y=new bt(Gt(Ei(u)),gt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));y.frustumCulled=!1;let v=tl(Bm,s.ground),w=!1,A=!1;return y.renderOrder=-9,r.add(d,y,v),{root:r,ground:s.ground,clouds:y.material,pools:g,under:i,foggy(S){A=S,d.visible=y.visible=!S},rainy(S){for(let p of c)p.pool.visible=w||S},update(S,p,b,C=!1,R=!1){let P=C?380:130,z=C?-240:-kt-40,L=C?-360:-kt-18;for(let F=0;F<c.length;F++){let k=R?S-(F+1)*kt:F*kt-S;k-=Math.floor((k+P)/dn)*dn;let M=c[F],V=k>62||k<z;M.g.position.z=R?k+kt-S:-(S+k),M.g.visible=w||(A?k<la+8&&k>L:k<300&&k>L),M.detail[0].visible=w||!V,M.detail[1].visible=w||V}let H=m.parent.position.z-p.z;m.visible=w||(C||R?H>-62&&H<220:H>-220&&H<62),d.position.set(p.x*.85,0,p.z),v.position.set(p.x,0,p.z),y.position.copy(d.position),y.rotation.y=b*.002},showAll(S){w=S,S&&(d.visible=y.visible=!0);for(let p of c)p.pool.visible=S;for(let p of c)p.g.traverse(b=>{b.frustumCulled=!S})}}}var Ny=[250,244,250,246,244,234,250,245,251,247,249,235,252,243,247,245],Uy=[293,289,243,278,291,311,258,272,267,298,284,258,271,293,261,271],Fy=[999,999,339,307,295,308,282,370,321,372,299,370,312,274,341,999,195,225,255,285,243,293,339,265,290,263,339,291,300,284,340,302,290,238,340,313,328,259,320,371,297,306,258,371];var{sin:Ku,cos:ju,abs:Ys,min:O5,max:k5,floor:o0,PI:Wm,hypot:Oy}=Math;var By=Fn("#8cc04c"),TE=[By,Fn("#a86d47"),Fn("#93593a"),Fn("#c18a5c")],Hy=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],nl=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],Lo=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],_c=(n,e)=>{let t=Ys(((n-e)%dn+dn)%dn);return Math.min(t,dn-t)},ky=(n,e)=>_c(n,Ns)<5&&Ys(e)<13||_c(n,el)<17&&Ys(e)<24||_c(n,ha)<14&&e>2&&e<15||_c(n,cr)<14&&Ys(e)<9||Lo.some(t=>_c(n,t.at)<5&&Ys(e)<19)||nl.some(t=>_c(n,t.at)<7&&Ys(e)<14),ur=(n,e,t)=>{let i=Fn(Sr[e]),s=Fn(t),r=n.col.slice();for(let o=0;o<r.length;o+=4)Ys(r[o]-i[0])+Ys(r[o+1]-i[1])+Ys(r[o+2]-i[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...n,col:r}},AE="#f37fb4",RE="#a67be2",CE="#5ea9ee",IE=24,PE={bloom:["petal",AE,RE,CE,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},zy=(n,e)=>({...n,col:n.col.map((t,i)=>(i&3)===3?t:e[i&3])});function Gm(n,{k:e,under:t,mats:i,models:s,kinds:r,shadows:o,blue:l,items:a,dark:c,pads:g,humps:m=[],wet:f,ground:x,cut:_}){let T=new At,d=["","Far","Dot"].map(w=>{let A=w&&"Far",S=new At,p=new bt(s0(Ei([{m:x(w?24:60)},...typeof g=="function"?g(w):g])),i.floor);if(p.renderOrder=-7,w||t.press(p.geometry,e),S.add(p),m.length){let b=new bt(Gt(Ei(m.map(C=>({...C,m:zy(s["dune"+A],Hy[1])})))),i.dunes);b.renderOrder=-1,S.add(b)}return T.add(S),S}),u=[0,1].map(w=>["","Far","Dot"].map(A=>{let S=new bt(i0(a.filter(p=>p.n&&-p.z>=kt/2==!!w).map(({n:p,c:b,v:C,away:R,...P})=>({...P,m:b?zy(s[p+(A&&"Far")],b):r[p+(A||(R?"Far":""))][C]}))),i.stuff);return T.add(S),S})),y=new bt(Vm(c,Object.keys(o),o,_),i.shade);y.renderOrder=-4,T.add(y);let v=new bt(Gt(Ei(f)),l);return v.renderOrder=-5,v.visible=!1,T.add(v),n.add(T),{g:T,detail:d,halves:u,pool:v}}function Vy(n,e,t){Br(1);let i=Zu(),s=new At;n.add(s);let r={ground:gt({ground:!0,lump:.5}),floor:gt({ground:!0,tracks:!0,lump:.5}),dunes:gt({round:!0,lump:.55,freq:.085}),stuff:gt({lump:.5,freq:.24}),back:gt({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:Zn(t,.6),melt:[0,1,2,3].map(()=>gt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=gt({ground:!0,lump:.4}),l=[],a=[],c=Fn("#3f97cc"),g=Fn("#7cc3e6"),m={};for(let w of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let A of["","Far","Dot"]){let S=PE[w];m[w+A]=S?S.slice(1).map(p=>ur(e[w+A],S[0],p)):[e[w+A]]}for(let w=0;w<dn/kt;w++){let A=Qi(3100+w*91),S=Qi(900+w*137),p=[],b=[],C=[],R=[],P=[],z=()=>A()<.5?-1:1,L=(F,k,M,V,O,U,J,he)=>{for(let K=0;K<14;K++){let X=A()*kt,de=w*kt+X,ge=k*(M+(V-M)*Math.pow(A(),1.35)),Pe=O+(U-O)*A(),ne=pn(de)+ge,We=-X,pe=J*Pe;if(!(ky(de,ge)||Ys(ge)-Ys(Es(de))*2<M-.5||p.some(ye=>Oy(ye.x-ne,ye.z-We)<pe+ye.room))){p.push({n:F,away:Ys(ge)>IE,v:o0(A()*m[F].length),x:ne,z:We,s:Pe,r:he===void 0?A()*6.28:(A()-.5)*he+(A()<.3?Wm:0),tint:.95+A()*.08,room:pe*.6}),b.push({name:F,x:ne,z:We,s:Pe});return}}};if(w===5){let F=w*kt+26,k=-23,M=pn(F)+k;p.push({n:"can",v:0,x:M,z:-26,s:1.5,r:.5,tint:1,room:8}),b.push({name:"can",x:M,z:-26,s:1.5})}for(let F of[-1,1])if(S()<.8){let k=S()*kt,M=w*kt+k,V=F*(36+S()*22),O=.8+S()*.6,U=pn(M)+V;if(p.some(J=>Oy(J.x-U,J.z+k)<18))continue;R.push({x:U,z:-k,s:O,r:(S()-.5)*.9,tint:.97+S()*.06}),p.push({x:U,z:-k,room:10*O})}for(let F=0;F<13;F++){let k=S()*kt,M=w*kt+k,V=1.6+S()*S()*5,O=(S()<.5?-1:1)*(Wn+3.6+V*1.3+S()*34);Ys(O)-Ys(Es(M))*V<Wn+V*1.3||C.push({m:ao(w*20+F+400,Hy[o0(S()*4)],.15/V),x:pn(M)+O,z:-k,s:V,r:S()*6})}for(let F=0;F<5;F++){let k=(F+.2+S()*.6)*kt/5,M=w*kt+k,V=.7+S()*.9,O=(S()-.5)*2*(F%2?9:3.6);ky(M,O)||(P.push({m:ao(w*9+F+900,c,.06/V,g),x:pn(M)+O,z:-k,s:V,r:S()*6,y:.012}),a.push({s:M,o:O,r:V}))}let H=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let F=0;F<14;F++)L(H[(F*3+w)%8],F%2?1:-1,F<9?12:24,F<9?24:56,.88,1.2,F<9?2.9:3.6,1);for(let F=0;F<2;F++)L("toadstool",F%2?1:-1,13.5,30,.6,1.25,3);for(let F=0;F<8;F++)L("tuft",z(),12.2,38,.8,1.4,1.5);for(let F=0;F<5;F++)L("clover",z(),11.5,24,.75,1.25,1.4,1.4);w%2&&L("ladybird",z(),12,15.5,1.1,1.5,1.4);for(let F=0;F<16;F++){let k=A()*kt,M=w*kt+k,V=z()*(Wn+.5+A()*A()*5.5),O=.14+A()*.26;p.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][o0(A()*3)],x:pn(M)+V,y:O*.25,z:-k,s:O,r:A()*6,room:0})}l.push(Gm(s,{k:w,under:i,mats:r,models:e,kinds:m,shadows:Bu,blue:o,items:p,dark:b,pads:C,humps:R,wet:P,ground:F=>Ju(w,F,TE,!1)}))}Br(0);let f=Qi(8),x=new At,_=18,T=2*Wm,d=(w,A,S)=>{let p=[],b=[],C=[],R=[];for(let L=0;L<=4;L++){let H=w+(A-w)*L/4;[[S-2,.2],[S-1.4,0],[S+1.4,0],[S+2,-.6]].forEach(([F,k],M)=>{if(p.push(Ku(H)*268,F,-ju(H)*268),b.push(-Ku(H)*120,-k*127,ju(H)*120,90),C.push(248,239,225,M?235:190),L&&M){let V=L*4+M,O=V-4;R.push(O-1,V-1,O,O,V-1,V)}})}return{n:p.length/3,pos:new Float32Array(p),nrm:new Int8Array(b),col:new Uint8Array(C),idx:new Uint16Array(R)}};for(let w=0;w<_;w++){let A=T/_,S=-A/2,p=A/2,b=[{m:d(S,p,13)},{m:d(S,p,27)}];for(let R=0;R<6;R++){let P=S+(R+.5)/6*(p-S);b.push({m:e.picket,x:Ku(P)*266,z:-ju(P)*266,y:-4+f()*1.2,s:1.95+f()*.1,r:-P+(f()-.5)*.06})}for(let R=0;R<2;R++){let P=S+(R+.5)/2*(p-S),z=238+R%2*11,L=1.85+f()*.45;b.push({m:e.hedge,x:Ku(P)*z,z:-ju(P)*z,y:1+f()*2,s:L,r:-P+(f()<.5?Wm:0)+(f()-.5)*.12,tint:.92+f()*.1})}let C=new bt(Gt(Ei(b)),r.back);C.renderOrder=-9,C.rotation.y=-(w+.5)*A,x.add(C)}let u=[];for(let w=0;w<11;w++){let A=w/11*6.283+f()*.3,S=(w%3?36:54)+f()*20;u.push({m:e[w%2?"cloud1":"cloud2"],x:Ku(A)*275,y:S,z:-ju(A)*275,s:1.5+f()*1,r:-A})}let y=new bt(Gt(Ei(u)),gt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));y.frustumCulled=!1,y.renderOrder=-8.9;let v=tl(By,r.ground);return s.add(x,y,v),Qu({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:y,plain:v,seen:Ny})}function Qu({root:n,under:e,mats:t,chunks:i,pools:s,back:r,clouds:o,plain:l,at:a=null,aside:c=null,sky:g=null,snug:m=!1,height:f=S=>S.y,bands:[x,_,T,d]=[30,32,78,81],lod:[u,y,v]=[330,-240,-370],seen:w=[],low:A=6}){let S=!1,p=!1,b=!1,C=!1,R={lo:0,hi:0,z:0,sides:[[0,0,0],[0,0,0]]},P=[x,_],z=[T,d],L=t.melt;L[0].uniforms.uMelt.value.set(x,_,1),L[1].uniforms.uMelt.value.set(x,_,0),L[2].uniforms.uMelt.value.set(T,d,1),L[3].uniforms.uMelt.value.set(T,d,0);for(let H of i)H.halves.forEach(F=>{F[0].material=[t.stuff,L[0]],F[1].material=[t.stuff,L[1],L[2]],F[2].material=[t.dots||t.stuff,L[3]]}),H.strips=H.detail.map(F=>F.children.filter(k=>k.geometry.marks));return{chunks:i,root:n,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(H){p=H,r.visible=o.visible=!H,g&&H&&(g.visible=!1)},rainy(H){for(let F of i)F.pool.visible=S||H;g&&(g.visible=S||!H)},update(H,F,k,M=!1,V=!1){b=M||V||f(F)>A;let O=M?380:130,U=M?y:-kt-40,J=M?v:-kt-18;for(let he=0;he<i.length;he++){let K=i[he],X=V?H-(he+1)*kt:he*kt-H;X-=o0((X+O)/dn)*dn,a&&(X=a(K,H,V,X));let de=X>140||X<U-60?2:X>50||X<U?1:0;K.g.position.z=V?X+kt-H:-(H+X),K.g.visible=S||(p?X<la+8&&X>J:X<u&&X>J),K.detail.forEach((ge,Pe)=>{ge.visible=S||Pe===de})}r.position.set(F.x*.85,0,F.z),l.visible=S||!m||F.y>12,l.position.x=F.x,l.position.z=F.z,o.position.copy(r.position),o.rotation.y=k*.002,g&&g.position.copy(r.position)},focus(H,F){if(S||!n.visible)return;if(Ay(H,u+40,R),F){R.lo=-1e6,R.hi=1e6;for(let M of R.sides)M.fill(0)}let k=p?la+20:1e9;for(let M=0;M<i.length;M++){let V=i[M];if(!V.g.visible)continue;let O=V.g.position.z;V.strips.forEach((U,J)=>{if(V.detail[J].visible)for(let he of U)Ry(he,O,R)}),V.halves.forEach((U,J)=>{let he=O-kt*((J&1)+.5)/2<R.z,K=!!c&&c(V,J);K?U[0].visible=!1:r0(U[0],O,R,he,0,_,null,P),r0(U[1],O,R,he,K?0:x,d,K?null:P,z),he&&!b&&!C&&!F&&R.z-(O-(J&1)*kt/2)>(w[M*2+(J&1)]??1e9)?U[2].visible=!1:r0(U[2],O,R,he,T,k,z,null)})}},beyond(H){C=H},showAll(H){if(S=H,H)for(let F of i){for(let k of F.halves)for(let M of k){let V=M.geometry;V.groups.length=0,(F===i[0]?M.material:[0]).forEach((O,U)=>V.addGroup(0,1e9,U)),M.visible=!0}for(let k of F.strips)for(let M of k)M.geometry.setDrawRange(0,1/0)}H&&(r.visible=o.visible=!0),g&&H&&(g.visible=!0);for(let F of i)F.pool.visible=H;for(let F of[...i.map(k=>k.g),r])F.traverse(k=>{k.frustumCulled=!H})}}}var{sin:Us,cos:il,abs:Do,max:LE,floor:a0,PI:Wy,hypot:Gy}=Math,DE=Fn("#4d8a5c"),NE=[DE,Fn("#b0705f"),Fn("#965a50"),Fn("#c98b74")],UE=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(Fn),FE=[75,62,52,44,37,31,25,20,15,10.5],sl=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],th=[{at:205},{at:685}],rl=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],Xm=13.8,Ym=[84,104,146,228,318,408,432],eh=(n,e)=>{let t=Do(((n-e)%dn+dn)%dn);return Math.min(t,dn-t)},OE=cr+Xm+3,qm=(n,e)=>eh(n,Ns)<6&&Do(e)<14||eh(n,ha)<14&&e>2&&e<15||eh(n,OE)<25&&Do(e)<14||sl.some(t=>eh(n,t.at)<6&&Do(e)<20)||rl.some(t=>eh(n,t.at)<7&&e*t.side>0&&Do(e)<26),kE={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function zE(n,e,t,i){let s=Qi(n*6151+7),r=[2,3].map(_=>[_,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],l=[],a=[],c=[],g=[],m=e.map(_=>_*.86);o.forEach(([_,T,d],u)=>{for(let y=0;y<=t;y++){let v=y/t*Wy*2,w=_*(1+.05*il(6*v)+r.reduce((S,[p,b,C])=>S+C*Us(p*v+b),0)),A=Gy(1,d);if(l.push(il(v)*w,T*i,Us(v)*w*.87),a.push(il(v)*d/A*127,127/A,Us(v)*d/A*127,127),c.push(...u||t<10?e:m,u||t<10?255:170),u&&y<t){let S=u*(t+1)+y,p=S-t-1;g.push(p,S,p+1,p+1,S,S+1)}}});let f=l.length/3,x=(o.length-1)*(t+1);l.push(0,i*1.25,0),a.push(0,127,0,127),c.push(...e,255);for(let _=0;_<t;_++)g.push(x+_,f,x+_+1);return{n:f+1,pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(c),idx:new Uint16Array(g)}}function qy(n,e,t){Br(2);let i=Zu(),s=new At;n.add(s);let r={ground:gt({ground:!0,lump:.5}),floor:gt({ground:!0,tracks:!0,lump:.5}),dunes:gt({round:!0,lump:.55,freq:.085}),stuff:gt({lump:.5,freq:.24}),shade:Zn(t,.6),melt:[0,1,2,3].map(()=>gt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=gt({ground:!0,lump:.4}),l=[],a=[],c=Fn("#3f7fcc"),g=Fn("#86a8ea"),m={};for(let v of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let w of["","Far","Dot"]){let A=kE[v];m[v+w]=A?A.slice(1).map(S=>ur(e[v+w],A[0],S)):[e[v+w]]}for(let v of["","Far","Dot"])m["garland"+v]=m["garland"+v].map(w=>{let A=w.nrm.slice();for(let S=3;S<A.length;S+=4)A[S]=-LE(1,A[S]);return{...w,nrm:A}});for(let v=0;v<dn/kt;v++){let w=Qi(5200+v*97),A=Qi(1700+v*149),S=[],p=[],b=[],C=()=>w()<.5?-1:1,R=(F,k,M,V,O,U,J,he)=>{for(let K=0;K<14;K++){let X=w()*kt,de=v*kt+X,ge=k*(M+(V-M)*Math.pow(w(),1.3)),Pe=O+(U-O)*w(),ne=pn(de)+ge,We=-X,pe=J*Pe;if(!(qm(de,ge)||Do(ge)-Do(Es(de))*2<M-.5||S.some(ye=>Gy(ye.x-ne,ye.z-We)<pe+ye.room))){S.push({n:F,away:Do(ge)>24,v:a0(w()*m[F].length),x:ne,z:We,s:Pe,r:he===void 0?w()*6.28:(w()-.5)*he,tint:.95+w()*.08,room:pe*.6}),Do(ge)<22&&p.push({name:F,x:ne,z:We,s:Pe});return}}};for(let F of[-1,1])for(let k=0;k<12;k++){let M=(k+.5+(F>0?.25:-.1))*5,V=v*kt+M,O=F*(11.6+.25*Us(k*2.1+v)),U=.98+.26*Us(k*1.9+v*2+F);qm(V,O)||(S.push({n:"scute",v:0,x:pn(V)+O,z:-M,s:U,r:-Math.atan(Es(V))+.1*Us(k*3.3),tint:.96+.06*Us(k*2.7),room:.7}),p.push({name:"scute",x:pn(V)+O,z:-M,s:U}))}let P=F=>{let k=[],M=F==="Dot"?2:F?3:5,V=F==="Dot"?5:F?6:10;for(let O=0;O<18;O++)for(let U of[-1,1])for(let J=0;J<M;J++){let he=Qi(v*5e3+O*40+J*2+(U>0?1:0)+3),K=(O+.25+J%2*.5)*kt/18,X=v*kt+K,de=1.72+.2*he(),ge=U*(7.5+J*3.15+.2*he());k.push({m:zE(O*31+J*7+v,UE[a0(he()*5)],V,.17/de),x:pn(X)+ge,z:-K,s:de,r:(he()-.5)*.3})}return k};for(let F=0;F<5;F++){let k=(F+.2+A()*.6)*kt/5,M=v*kt+k,V=.7+A()*.9,O=(A()-.5)*2*3.6;qm(M,O)||(b.push({m:ao(v*9+F+1100,c,.06/V,g),x:pn(M)+O,z:-k,s:V,r:A()*6,y:.012}),a.push({s:M,o:O,r:V}))}let z=(F,k,M,V,O,U=0,J=!0)=>{let he=pn(k)+M,K=-(k-v*kt);S.push({n:F,away:!1,v:0,x:he,z:K,s:V,r:O-Math.atan(Es(k)),tint:.95+w()*.08,room:U}),J&&p.push({name:F,x:he,z:K,s:V})},L=Ym.filter(F=>a0(F/kt)===v);for(let F of L){z("garland",F,0,1,0,0,!1);for(let k of[-1,1])z("fig",F,k*(15.4+.4*Us(F)),1.12+.08*Us(F*k),k+F,2.6)}for(let F of[-1,1])for(let k=0;k<7;k++){let M=v*kt+(k+.5)*kt/7;z("thicket",M,F*(21.8+.9*Us(k*2.4+v+F)),1.04+.16*Us(k*1.7+v*3+F),-F*Wy/2+.12*Us(k*3.1),0)}let H=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let F=0;F<12-L.length*2;F++)R(H[(F*2+v)%7],F%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let F=0;F<4;F++)R(["fig","fanpalm","fig"][F%3],F%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let F=0;F<6;F++)R("bigleaf",F%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let F=0;F<4;F++)R("hibiscus",F%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let F=0;F<8;F++)R("fern",C(),13,18.5,.8,1.35,1.1);for(let F=0;F<14;F++){let k=w()*kt,M=v*kt+k,V=C()*(Wn+.4+w()*w()*4.5),O=.14+w()*.22;S.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][a0(w()*3)],x:pn(M)+V,y:O*.25,z:-k,s:O,r:w()*6,room:0})}l.push(Gm(s,{k:v,under:i,mats:r,models:e,kinds:m,shadows:Ka,blue:o,items:S,dark:p,pads:P,wet:b,cut:4,ground:F=>Ju(v,F,NE,!1,FE)}))}Br(0);let f=Qi(15),x=new At,_=[],T=[];for(let v=0;v<9;v++){let w=v/9*6.283+f()*.3,A=(v%3?34:56)+f()*18;_.push({m:e[v%2?"cloud1":"cloud2"],x:Us(w)*285,y:A,z:-il(w)*285,s:1.2+f()*.8,r:-w,tint:1})}for(let v of _)v.m={...v.m,col:v.m.col.map((w,A)=>w*[.93,.7,.9,1][A&3])};for(let v=0;v<64;v++){let w=v*2.39996,A=.055+.62*Math.pow(f(),1.5),S=330;T.push({m:e.star,x:Us(w)*il(A)*S,y:Us(A)*S,z:-il(w)*il(A)*S,s:1.5+f()*1.7,r:-w})}let d=new bt(Gt(Ei(_)),gt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));d.frustumCulled=!1,d.renderOrder=-8.9;let u=new bt(Gt(Ei(T)),gt({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));u.frustumCulled=!1,u.renderOrder=-9.6;let y=tl(Fn("#3f7d63"),r.ground);return y.position.y=-2.4,s.add(x,d,u,y),Qu({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:d,plain:y,sky:u,snug:!0,bands:[21,23,54,57],seen:Uy,low:8.4,lod:[262,-70,-262]})}var{sin:lo,cos:bc,abs:es,min:u0,max:rh,floor:Mr,ceil:Jm,PI:BE,hypot:Zm}=Math,No=2*BE,ih=(n,e,t)=>n+(e-n)*t,Hr=44,rs=122,al=232,Di={at:570,lane:1},ll=[{at:412,lane:1},{at:846,lane:1}],fa=[{at:465,lane:-1},{at:825,lane:-1}],Qm=[{at:555,lane:-1},{at:655,lane:1}],Sc=[{at:76},{at:735,lane:-1},{at:748,lane:1}],Yy=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],Uo=300,wc=698,da={from:886,to:1030,off:7.6},$y=[375,645],f0=Fn("#83b84a"),HE=[f0,Fn("#b3835a"),Fn("#9a6c48"),Fn("#c99c6e")],Km=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(Fn),Xy=[112,96,80,66,54,44,35,27,20,14,8.5],sh=Wn+.16,l0=7,ol=Hm(HE),jm=n=>{if(n<=ol[0][0]||n>=ol[ol.length-1][0])return[0,0,f0,0];let e=1;for(;ol[e][0]<n;)e++;let t=ol[e-1],i=ol[e],s=(n-t[0])/(i[0]-t[0]);return[ih(t[1],i[1],s),ih(t[2],i[2],s),t[3].map((r,o)=>ih(r,i[3][o],s)),ih(t[5]||0,i[5]||0,s)]},VE=(n,e)=>{let t=.5+.3*lo(n*No/480*9+e*.055)+.26*lo(n*No/480*23-e*.09+1)+.14*lo(e*.21+n*No/480*5),i=rh(0,u0(3.999,t*4)),s=Mr(i);return Km[s].map((r,o)=>ih(r,Km[s+1][o],i-s))};function WE(n,e){let i=[],s=[],r=[],[o,l,a]=[1,2,4].map(m=>Array.from({length:40/m},()=>[]));for(let m of e?[-1,1]:[0]){let f=[...m<=0?Xy.map(d=>({out:-d})):[],...m>0?Array.from({length:l0},(d,u)=>({f:1-u/l0})):[],...ol.map(d=>({p:d})),...m<0?Array.from({length:l0},(d,u)=>({f:(u+1)/l0})):[],...m>=0?Xy.slice().reverse().map(d=>({out:d})):[]],x=f.length,_=i.length/3;for(let d=0;d<=40;d++){let u=n+d/40*kt,y=e?Jn(u):0,v=si(u),w=si(u+.5);for(let A of f){let S,p=0,b=0,C=null,R=0;if(A.out)S=m*y+A.out;else if(A.p){let[M,,,,V]=A.p,O=M+(V?vc(u,V):0);S=m*y+O,[,p,b,C,,R=0]=A.p,m&&S*m<0&&(S=0,[p,b,C,R]=jm(-m*y))}else{let M=u0(sh+A.f*rh(0,y-sh),y);S=m*(y-M),y<=sh&&([p,b,C,R]=jm(-m*y))}let P=wr(u,S),z=v+S,L=(wr(u,S+.5)-P)*2,H=(wr(u+.5,z-w)-P)*2,F=b+L,k=Zm(F,1,H);(!C||C===f0)&&(C=VE(u,S)),i.push(z,P+p,-(u-n)),s.push(-F/k*127,127/k,H/k*127,127-32*R),r.push(C[0],C[1],C[2],255)}}let T=(d,u)=>{for(let y=40-u;y>=0;y-=u)for(let v=0;v<x-1;v++){let w=_+y*x+v,A=w+u*x;d[40/u-1-y/u].push(w,w+1,A,A,w+1,A+1)}};T(o,1),T(l,2),T(a,4)}let c=Gt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o.flat())}),g=m=>{let f=new Li;for(let x of["position","nrm","col"])f.setAttribute(x,c.attributes[x]);return f.setIndex(new ni(new Uint16Array(m.flat()),1)),f.boundingSphere=c.boundingSphere,f};return[c,g(l),g(a)].map((m,f)=>{let x=[o,l,a][f],_=x.length,T=kt/_,d=new Uint32Array(_+1);return x.forEach((u,y)=>{d[y+1]=d[y]+u.length}),m.marks={z0:Float32Array.from({length:_},(u,y)=>-(_-y)*T),z1:Float32Array.from({length:_},(u,y)=>-(_-y-1)*T),at:d},m})}var $m=({m:n,x:e,z:t,s:i=1,r:s=0,tint:r},o)=>{let l=bc(s)*i,a=lo(s)*i,c=new Float32Array(n.n*3),g=n.nrm.slice(),m=bc(s),f=lo(s);for(let x=0;x<n.n;x++){let _=n.pos[x*3],T=n.pos[x*3+2],d=_*l+T*a+e,u=T*l-_*a+t,y=o-u;c[x*3]=d,c[x*3+1]=n.pos[x*3+1]*i+wr(y,d-si(y)),c[x*3+2]=u;let v=n.nrm[x*4],w=n.nrm[x*4+2];g[x*4]=v*m+w*f,g[x*4+2]=w*m-v*f}return{m:{...n,pos:c,nrm:g},tint:r}},Jy=Object.keys(ja),GE=Jm(Jy.length/4);function qE(n,e){let t=[],i=[],s=[];for(let{name:o,x:l,z:a,s:c}of n){let g=ja[o]*c,m=Jy.indexOf(o),[f,x,_,T]=Hu[o],d=rh(1,Jm(g*(_-f)/3.6)),u=rh(1,Jm(g*(T-x)/3.6)),y=t.length/3;for(let v=0;v<=u;v++)for(let w=0;w<=d;w++){let A=f+w/d*(_-f),S=x+v/u*(T-x),p=l+A*g,b=a+S*g,C=e-b;if(t.push(p,.04+wr(C,p-si(C)),b),i.push((m%4+(A+1)/2)/4,1-(Mr(m/4)+(S+1)/2)/GE),w<d&&v<u){let R=y+v*(d+1)+w,P=R+d+1;s.push(R,P,R+1,R+1,P,P+1)}}}let r=new Li;return r.setAttribute("position",new ni(new Float32Array(t),3)),r.setAttribute("uv",new ni(new Float32Array(i),2)),r.setIndex(new ni(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var c0=(n,e,t)=>t-(n.lane||0)*Jn(e),h0=(n,e)=>es(n-Hr)<5&&es(e)<10.5||Sc.some(t=>{let i=c0(t,n,e);return es(n-t.at)<14&&i>2&&i<15.5})||es(n-rs)<13&&es(e)<13||es(n-al)<7&&es(e)<9||ll.some(t=>es(n-t.at)<21&&es(c0(t,n,e))<15)||es(n-Di.at)<15&&es(c0(Di,n,e))<18||fa.some(t=>{let i=c0(t,n,e);return es(n-t.at)<20&&i>-14&&i<7.5})||es(n-(dn*2+cr))<15&&es(e)<11,nh={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function Zy(n,e,t){Br(3);let i=new At;n.add(i);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},l={ground:gt({ground:!0,lump:.5,...r}),floor:gt({ground:!0,tracks:!0,lump:.5,...r}),stuff:gt({...o,high:!0}),stiff:gt({...o,stiff:!0}),back:gt({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:Zn(t,.6,!0),melt:[0,1,2,3].map(O=>gt({...o,high:O<3,stiff:O>2,melt:[0,1,1]}))};l.dots=l.stiff,l.floor.uniforms.uTint=l.ground.uniforms.uTint;let a=gt({ground:!0,lump:.4,...r}),c=[],g=[],m=Fn("#3f97cc"),f=Fn("#7cc3e6"),x={},_=[],T=(O,U)=>e[O+U]||e[O+"Far"]||e[O];for(let O of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let U of["","Far","Dot",...nh[O]?["Low"]:[]]){let J=nh[O],he=T(O,U);x[O+U]=J?J.slice(1).map(K=>ur(he,J[0],K)):[he]}let d=["turbine","homestead","rock1","bale","fence"],u=[...Array.from({length:dn/kt},(O,U)=>({k:U,base:U*kt,split:!1})),...Array.from({length:14},(O,U)=>({k:U%8,base:180+U*kt,split:!0}))];for(let{k:O,base:U,split:J}of u){ft.on=J;let he=U+(J?7e3:0),K=Qi(5100+he*13),X=Qi(2300+he*7),de=[],ge=[],Pe=[],ne=[],We=[],pe=[],ye=J?[-1,1]:[0],Q=(h,xe)=>{let Ce=J?Jn(h):0;return u0(es(xe+Ce),es(xe-Ce))},Me=(h,xe)=>h0(h,xe)||!J&&h0(h+dn*2,xe),Ve=(h,xe,Ce,D,I,ee=0,Te=0,ue={})=>{let Ae=si(xe)+Ce,Fe=-(xe-U);return de.push({n:h,v:Te,x:Ae,z:Fe,s:D,r:I,tint:.95+K()*.08,room:ee,away:Q(xe,Ce)>21,...ue}),ja[h]&&ge.push({name:h,x:Ae,z:Fe,s:D}),de[de.length-1]},ct=(h,xe,Ce)=>{for(let D=0;D<12;D++){let I=U+K()*kt,ee=ye[Mr(K()*ye.length)],Te=J?Jn(I):0,ue=h+(xe-h)*Math.pow(K(),1.25),Ae=ee?K()<.42?-ee:ee:K()<.5?-1:1,Fe=ee*Te+Ae*ue;if(Q(I,Fe)<h-.1||Me(I,Fe))continue;let G=si(I)+Fe,Ne=-(I-U);if(!de.some(Je=>Zm(Je.x-G,Je.z-Ne)<Ce+Je.room))return{run:I,u:Fe,e:Q(I,Fe)}}return null};for(let h of ye)for(let xe of[-1,1])for(let Ce=0;Ce<10;Ce++){let D=U+(Ce+.5)*6,I=Te=>si(Te)+h*(J?Jn(Te):0)+xe*12.3,ee=I(D)-si(D);Q(D,ee)<12||Me(D,ee)||de.push({n:"fence",v:0,x:I(D),z:-(D-U),s:1,r:Math.atan2(1,(I(D+3)-I(D-3))/6),tint:.94+K()*.1,room:1.4,away:!1,drape:!0})}let _e=J?[...U>=300&&U<840?[[-1,27+6*K(),1.15]]:[],[O%2?1:-1,56+6*K(),1.5]]:[[O%2?1:-1,55+7*K(),1.5],...O%3===1?[[O%2?-1:1,60,1.35]]:[]];for(let[h,xe,Ce]of _e){let D=U+12+K()*36,I=h*((J?Jn(D):0)+xe);if(Me(D,I))continue;let ee=-h*.25+(K()-.5)*.5,Te=Ve("turbine",D,I,Ce,ee,5*Ce);Te.away=xe>40,_.push({c:c.length,x:Te.x,y:wr(D,I)+15*Ce,z:Te.z,s:Ce,yaw:ee,turn:K()*No,pace:.8+K()*.4})}if(U===600&&J){Ve("homestead",622,2,1.5,.4,13);for(let[h,xe]of[[606,-6],[602,4],[640,9],[643,-2]])Ve("pine",h,xe,1+.2*K(),K()*6,2.4)}!J&&O===5&&Ve("homestead",U+30,-33,1.4,.5,13);for(let h=0;h<5;h++){let xe=ct(16,52,3.4);xe&&Ve("gum"+(1+Mr(K()*3)),xe.run,xe.u,.95+K()*.45,(K()-.5)*1.2,2.4)}if(X()<.7){let h=ct(24,46,5);if(h)for(let xe=-2;xe<=2;xe++){let Ce=h.run+xe*4.4,D=h.u+xe*1.1;Ce>U&&Ce<U+kt&&Q(Ce,D)>17&&!Me(Ce,D)&&Ve("pine",Ce,D,.85+K()*.3,K()*6,1.8)}}for(let h=0;h<4;h++){let xe=ct(15.5,40,3.2);if(!xe)continue;let Ce=3+Mr(K()*4);for(let D=0;D<Ce;D++){let I=D*2.4+h,ee=1.5+.9*D**.7,Te=xe.run+ee*bc(I),ue=xe.u+ee*lo(I);Te<U+.5||Te>U+kt-.5||Q(Te,ue)<14||Me(Te,ue)||Ve(["graze","sheep","graze","doze"][Mr(K()*4)],Te,ue,.95+K()*.25,K()*No,.6)}}if(J?O%2===0||O===5:O%3!==2){let h=ct(18,34,5);if(h)for(let xe=0,Ce=2+Mr(X()*3);xe<Ce;xe++){let D=xe*2.1+X(),I=xe?3.4+X():0,ee=h.run+I*bc(D),Te=h.u+I*lo(D);ee<U+2||ee>U+kt-2||Q(ee,Te)<15.5||Me(ee,Te)||Ve(xe%2?"cowGraze":"cow",ee,Te,1+X()*.15,X()*No,1.8,0,{away:!0})}}if(X()<.6){let h=ct(15.5,30,3);if(h)for(let xe=0;xe<3;xe++)Ve("bale",h.run+xe*2.3,h.u+.5*lo(xe*2),1,.3+xe*.2,1.1)}let Qe=(h,xe,Ce,D,I,ee,Te,ue)=>{for(let Ae=0;Ae<I;Ae++){let Fe=Ce+(K()+K()-1)*Te,G=D+(K()+K()-1)*ee,Ne=Q(Fe,G);Fe<U+.3||Fe>U+kt-.3||Ne<9.7||es(Ne-12.3)<.75||Me(Fe,G)||Ve(h,Fe,G,.62+K()*.5,K()*No,ue,xe,{away:Ne>21?2:Ne>14?1:0})}};for(let h of ye)for(let xe of[-1,1])for(let Ce=0;Ce<(J?3:4);Ce++){let D=U+(Ce+.2+.6*K())*kt/(J?3:4),I=K()<.62?"posy":"spike";Qe(I,Mr(K()*x[I].length),D,h*(J?Jn(D):0)+xe*10.6,5,1,5.5,0)}for(let h=0;h<(J?9:7);h++){let xe=ct(16,46,1.4),Ce=K()<.7?"posy":"spike";xe&&Qe(Ce,Mr(K()*x[Ce].length),xe.run,xe.u,8,3.6,3.6,0)}for(let h=0;h<2;h++){let xe=ct(14.5,34,2);xe&&Ve("rock1",xe.run,xe.u,1+K(),K()*6,1)}for(let h of ye)for(let xe=0;xe<12;xe++){let Ce=U+K()*kt,D=h*(J?Jn(Ce):0)+(K()<.5?-1:1)*(Wn+.5+K()*K()*4),I=.13+K()*.2;Q(Ce,D)<Wn+.4||de.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][Mr(K()*3)],x:si(Ce)+D,y:I*.25,z:-(Ce-U),s:I,r:K()*6,room:0})}if(J?O%3===1:O%4===1){let h=ct(10.2,11,1.2)||ct(14,17,1.2);if(h){let xe=si(h.run)+h.u,Ce=J?Math.sign(h.u)||1:0,D=h.u-Ce*(J?Jn(h.run):0);pe.push({m:e.snowman,x:xe,y:wr(h.run,h.u),z:-(h.run-U),s:1.05,r:-Math.sign(D)*.5}),de.push({x:xe,z:-(h.run-U),room:2})}}for(let h=0;h<16;h++){let xe=U+X()*kt,Ce=1.8+X()*X()*5,D=ye[Mr(X()*ye.length)],I=D*(J?Jn(xe):0)+(X()<.5?-1:1)*(11+Ce+X()*38);if(Q(xe,I)<10+Ce||xe-U<Ce||U+kt-xe<Ce)continue;let ee=Km[Mr(X()*5)],Te={x:si(xe)+I,z:-(xe-U),s:Ce,r:X()*6};[ne,We].forEach((ue,Ae)=>ue.push($m({...Te,m:ao(he+h+40,ee,.14/Ce,ee,!!Ae)},U)))}for(let h of ye)for(let xe=0;xe<4;xe++){let Ce=U+(xe+.2+X()*.6)*kt/4,D=.7+X()*.8,I=(X()-.5)*6.8,ee=h*(J?Jn(Ce):0)+I;Me(Ce,ee)||J&&Jn(Ce)<9||Pe.push($m({m:ao(he+xe+900+h*9,m,.06/D,f),x:si(Ce)+ee,z:-(Ce-U),s:D,r:X()*6},U))}let et=new At,Dt=WE(U,J).map(h=>{let xe=new bt(h,l.floor);return xe.renderOrder=-7,xe}),Be=ne.length?[ne,We].map(h=>s0(Ei(h))):null,De=({x:h,z:xe,y:Ce=0})=>Ce+wr(U-xe,h-si(U-xe))-.03,Ge=({n:h,c:xe,v:Ce,away:D,room:I,drape:ee,...Te},ue)=>{let Ae=xe?{...T(h,ue&&"Far"),col:T(h,ue&&"Far").col.map((Fe,G)=>(G&3)===3?Fe:xe[G&3])}:x[h+(ue||(D?nh[h]&&D<2?"Low":"Far":""))][Ce];return ee?{...$m({...Te,m:Ae},U),key:Te.z,foot:1e6}:{...Te,m:Ae,y:De(Te),foot:d.includes(h)?1e6:De(Te)-(Te.y||0)+.03}},qe=["","Far","Dot"].map((h,xe)=>{let Ce=new At;if(Ce.add(Dt[xe]),Ce.children[0].renderOrder=-7,Be){let D=new bt(Be[xe?1:0],l.floor);D.renderOrder=-6.8,Ce.add(D)}return et.add(Ce),Ce}),Y=h=>h.x<si(U-h.z),mt=(J?[0,1,2,3]:[0,1]).map(h=>{let xe=de.filter(Ce=>Ce.n&&-Ce.z>=kt/2==!!(h&1)&&(!J||Y(Ce)===h<2));return["","Far","Dot"].map(Ce=>{let D=new bt(i0(xe.filter((I,ee)=>Ce!=="Dot"||I.n!=="crumb"&&!(nh[I.n]&&ee%2)).map(I=>Ge(Ce==="Dot"&&nh[I.n]?{...I,s:I.s*1.3}:I,Ce))),l.stuff);return et.add(D),D})}),zt=new bt(qE(ge,U),l.shade);zt.renderOrder=-4,et.add(zt);let wt=new bt(Gt(Ei(Pe)),a);wt.renderOrder=-5,wt.visible=!1,et.add(wt);let be=pe.length?new bt(Gt(Ei(pe)),l.stiff):null;be&&(be.visible=!1,et.add(be)),i.add(et),c.push({g:et,detail:qe,halves:mt,pool:wt,snow:be,run:J?U:void 0,base:U})}Br(0),ft.on=!1;let y=[["rotor",6],["rotorFar",14],["rotorDot",26]].map(([O,U])=>{let J=new Wi(Gt(e[O]),gt({lump:.5,freq:.24,baked:!0,stiff:!0}),U);return J.frustumCulled=!1,i.add(J),J}),v=new En,w=new En,A=new En,S=new fe,p=Qi(27),b=new At;for(let O=0;O<11;O++){let U=O/11*No+p()*.2-.2,J=1.55+p()*.5,he=new bt(Gt(e[O%2?"down1":"down2"]),l.back);he.position.set(lo(U)*268,-6,-bc(U)*268),he.rotation.y=-U,he.scale.setScalar(J),he.renderOrder=-9,b.add(he)}let C=[];for(let O=0;O<12;O++){let U=O/12*No+p()*.3,J=(O%3?40:62)+p()*22;C.push({m:e[O%2?"cloud1":"cloud2"],x:lo(U)*285,y:J,z:-bc(U)*285,s:1.4+p()*1.1,r:-U})}let R=new bt(Gt(Ei(C)),gt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));R.frustumCulled=!1,R.renderOrder=-8.9;let P=tl(f0,l.ground);i.add(b,R,P);let H=Qu({root:i,under:{at(O,U){let J=0,he=0,K=O;if(ft.on){K=O+ft.shift,he=Jn(K);let de=ft.m*he+U;J=de<0?-1:1,U=de-J*he,he<sh&&U*J<-he&&(U=-J*he)}let X=es(U);return X>sh+.5?0:jm(X>3.4?U-vc(K,U<0?1:2):U)[0]}},mats:l,chunks:c,pools:g,back:b,clouds:R,plain:P,at:(O,U,J,he)=>{if(!ft.on)return O.run===void 0?he:999;let K=U+ft.shift,X=de=>J?K-de-kt:de-K;if(O.run!==void 0)return X(O.run);for(let de of[-1,0,2,3]){let ge=O.base+de*dn;if(ge>=180&&ge<1020)continue;let Pe=X(ge);if(Pe>-150&&Pe<345)return Pe}return 999},snug:!0,aside:(O,U)=>O.run!==void 0&&U<2!=ft.m<0&&Jn(O.run+(U&1?45:15))>9,bands:[21,23,54,57],height:O=>O.y-ws(O.x,O.z),seen:Fy,lod:[318,-70,-330]}),F=0,k=.7,M=!1,V=!1;return{...H,windy(O){k=.7+2.1*O},snowy(O){M=O;for(let U of c)U.snow&&(U.snow.visible=V||O)},update(O,U,J,he,K){H.update(O,U,J,he,K);let X=[0,0,0],de=u0(.1,rh(0,J-F));F=J;for(let ge of c)if(ge.g.visible){let Pe=es(ge.g.position.z-kt/2+O);for(let ne of ge.detail)ne.children[0].renderOrder=-7-Pe*4e-4,ne.children[1]&&ne.children[1].renderOrder<-6&&(ne.children[1].renderOrder=-6.8-Pe*4e-4)}for(let ge of _){ge.turn-=de*k*ge.pace;let Pe=c[ge.c];if(!Pe.g.visible)continue;let ne=ge.z+Pe.g.position.z,We=Zm(ge.x-U.x,ne-U.z),pe=We>130?2:We>50?1:0,ye=y[pe];X[pe]>=[6,14,26][pe]||(v.makeTranslation(ge.x,ge.y,ne).multiply(w.makeRotationY(ge.yaw)).multiply(A.makeRotationZ(ge.turn)).scale(S.setScalar(ge.s)),v.multiply(A.makeTranslation(0,0,2.6)),ye.setMatrixAt(X[pe]++,v))}y.forEach((ge,Pe)=>{ge.count=V?1:X[Pe],ge.instanceMatrix.needsUpdate=!0})},showAll(O){V=O,H.showAll(O);for(let U of y)U.count=1,U.visible=!0;for(let U of c)U.snow&&(U.snow.visible=O||M)}}}var{PI:Mc}=Math,oh=(n,e,t,i,s=1,r="wheelRoad",o)=>[[-n,e,i,s,r,1,o],[n,e,i,s,r,1,o],[-n,t,i,s,r,0,o],[n,t,i,s,r,0,o]],pa=[{id:"ute",name:"The ute",cut:0,engine:"ute",voice:"toot"},{id:"wagon",name:"A four-wheel drive",mate:[-.34,2.36,.95],driver:[.44,.72,-.42],small:.8,dim:!0,wheels:oh(.92,-1.62,1.42,.52,1,"wheel"),cut:.02,shade:5.4,tall:.55,engine:"ute",voice:"toot",perch:[0,null,-2.1],toys:{surf:[.46,2.73,.45],duck:[0,null,-1.95],teddy:[0,1.12,-2.94],horns:[0,1.52,-2.86],cat:[-.14,null,-.46,{turn:Mc/2,size:.85,level:!0,sink:.05}],sunnies:[0,1.74,-1.3,{tip:.12}],dog:[-.4,null,1.72],flag:[-.84,2.48,-.9],pinwheel:[.84,2.48,-.58],balloons:[-.84,2.48,2.08],rockets:[1.3,1.15,0],flowers:{y:1.3,side:[-.72,-.05,.62,1.3,1.98],back:[[.44,1.3],[.74,1.3],[-.74,1.3]],size:.85}}},{id:"taxi",name:"A taxi",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:oh(.88,-1.62,1.52,.46),cut:.28,shade:5,tall:0,engine:"car",voice:"beep",perch:[0,null,-1.9],toys:{surf:[.6,2.16,.55,{tip:.2}],duck:[-.46,null,-1.78],teddy:[0,.98,-2.7],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.98,{tip:.15}],dog:[.3,null,2.28],flag:[-.78,1.93,-.18],pinwheel:[.88,1.06,2.56],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1,side:[-.74,-.08,.58],top:[[-.55,2.44],[-.1,2.62],[.62,2.62]],size:.8}}},{id:"limo",name:"A limousine",mate:[-.36,1.3,1.45],driver:[.42,.42,-.92],small:.8,dim:!0,wheels:oh(.88,-2.52,2.42,.46),cut:.3,shade:6.2,tall:.25,engine:"car",voice:"posh",perch:[0,null,-2.6],toys:{surf:[.44,.85,{}],duck:[0,null,-2.72],teddy:[0,.98,-3.58],horns:[0,1.12,-3.34],cat:[-.36,null,-.42],sunnies:[0,1.55,-1.88,{tip:.15}],dog:[.42,null,3.04],flag:[-.78,1.93,-1.08],pinwheel:[.78,1.93,-1.08],balloons:[-.88,1.06,3.22],rockets:[1.28,.74,-.05],flowers:{y:.98,side:[-1.5,-.75,0,.75,1.5],top:[[-.55,3.3],[-.1,3.32],[.35,3.3]],size:.8}}},{id:"bus",name:"A school bus",mate:[-.3,2.5,.55],driver:[.5,.98,-1.95],small:.8,dim:!0,wheels:oh(.9,-1.85,1.85,.5),cut:.1,shade:6,tall:.75,engine:"bus",voice:"bus",perch:[0,null,-1.9],toys:{surf:[.46,.4,{}],duck:[.36,null,-2.18],teddy:[0,.78,-3.18],horns:[0,2.5,-2.9],cat:[-.46,null,-1.36],sunnies:[0,1.8,-3.12,{size:1.05}],dog:[.4,null,2.42],flag:[-.92,2.54,-.95],pinwheel:[.92,2.54,-.6],balloons:[-.92,2.54,1.9],rockets:[1.36,.92,0],flowers:{y:1.06,side:[-.9,-.3,.3,.9,2.76],back:[[.02,1.14],[.44,1.14]],size:.9}}},{id:"bike",name:"A motorbike",mate:[0,1.12,.98],driver:[0,1,-.02],small:.92,legs:"ride",wheels:[[0,-1.42,.52,1,"wheelBike",1],[0,1.18,.52,1,"wheelBike",0]],cut:.52,shade:4.2,tall:0,engine:"bike",voice:"meep",bank:4.5,perch:[0,null,-1.5],toys:{surf:[0,.52,{side:1,y:1.2,size:.8,flat:!0,out:.12}],duck:[0,1.32,-.8,{size:.5}],teddy:[0,1.36,1.47,{turn:Mc,size:.7}],horns:[0,1.44,-1.16,{size:.5}],cat:[-.366,null,1,{size:.45,level:!0,sink:.08}],sunnies:[0,1.28,-1.32,{size:.42}],dog:[0,1.16,-1.62,{size:.6}],flag:[.42,1.55,1.42],pinwheel:[-.56,1.4,-.68,{size:.7}],balloons:[-.42,1.55,1.42],rockets:[.36,.66,1.18,{size:.65}],flowers:{y:1.34,wave:0,side:[.75,1.23],back:[[-.27,1.34],[.27,1.34]],size:.75}}},{id:"tractor",name:"A tractor",mate:[-.36,.98,2.26],driver:[0,1.18,.52],small:.9,legs:"sit",wheels:[[-.72,-1.72,.52,.9,"wheel",1,"cream"],[.72,-1.72,.52,.9,"wheel",1,"cream"],[-.98,.62,.98,1.35,"wheel",0,"cream"],[.98,.62,.98,1.35,"wheel",0,"cream"]],cut:-.3,shade:5.2,tall:.2,engine:"tractor",voice:"putt",perch:[0,null,-1.5],toys:{surf:[.6,2.2,1.4,{tip:Mc/2-.36,size:.85}],duck:[0,null,-1.5,{size:.75}],teddy:[0,1.06,-2.44,{size:.8}],horns:[0,1.74,-2.12,{size:.8}],cat:[-.08,null,-.86,{size:.85}],sunnies:[0,1.44,-2.42,{size:.72}],dog:[.42,null,2.42],flag:[-.54,2.74,1.12],pinwheel:[-.96,1.22,1.96],balloons:[-.9,1.22,2.82],rockets:[.7,1.34,-.95,{size:.9}],flowers:{y:1.2,wave:0,side:[1.9,2.3,2.7],back:[[-.6,.92],[0,.92],[.6,.92]],size:.8}}},{id:"dumper",name:"A dump truck",mate:[-.38,2.1,1.1],driver:[.62,1.52,-1.35],small:.82,dim:!0,wheels:oh(.94,-1.45,1.35,.8,1.35,"wheel","dumpYellow"),cut:-.55,shade:5.6,tall:.6,rims:[242,167,19],engine:"truck",voice:"airhorn",perch:[-.44,null,-1.6],toys:{surf:[.62,.8,{}],duck:[.6,3.02,-1.1,{size:.8}],teddy:[0,1.1,-2.56],horns:[0,1.52,-2.36],cat:[-.46,null,-1.55],sunnies:[.6,2.42,-2.04,{size:.55}],dog:[-.36,null,2.02],flag:[1.16,2.68,-.7],pinwheel:[-1.16,2.68,-.7],balloons:[-1.16,2.66,2.4],rockets:[1.44,1.88,.7],flowers:{y:2.4,side:[-.22,.42,1.08,1.72],size:.95}}},{id:"digger",name:"An excavator",mate:[-.4,1.86,.88],driver:[-.5,1.02,-.42],small:.8,dim:!0,wheels:[],cut:.3,shade:5.6,tall:.45,engine:"truck",voice:"backing",perch:[-.5,null,-.6],toys:{surf:[0,1.46,{turn:Mc/2}],duck:[.44,null,-.12,{size:.65}],teddy:[-.5,1.24,-1.28,{size:.75}],horns:[-.5,2.5,-1,{size:.6}],cat:[-.52,null,-.46,{turn:-Mc/2,size:.72,level:!0}],sunnies:[-.5,1.92,-1.2,{size:.46}],dog:[.36,null,.66,{size:.85}],flag:[.92,2.04,.42],pinwheel:[.92,2.04,1.04],balloons:[-.9,2.4,-.8],rockets:[1.28,1.04,.9],flowers:{y:1.38,side:[.55,1,1.45],back:[[-.66,1.52],[-.16,1.62],[.8,1.56]],size:.95}}},{id:"hover",name:"A hovercraft",mate:[-.4,.82,.55],driver:[.42,.88,-.34],small:.9,legs:"sit",wheels:[],shade:5,tall:0,engine:"fan",voice:"whoosh",float:.1,slip:.35,bank:-.6,perch:[-.3,null,-1.5],toys:{surf:[-1.1,-.4,{}],duck:[-.32,null,-1.5,{size:.7}],teddy:[.86,.98,-2.3],horns:[0,1.06,-1.8],cat:[.48,null,.8],sunnies:[0,1.04,-2.46,{size:.8}],dog:[-.42,null,-.4],flag:[.98,.98,1.5],pinwheel:[.98,.98,-1.5],balloons:[-.98,.98,1.5],rockets:[1.44,.72,.5],flowers:{y:.86,wave:0,side:[-1.8,-.85,.2,1.3],back:[[-.5,.86],[0,.86],[.5,.86]],size:.9}}},{id:"ship",name:"A space ship",mate:[0,1.48,1.1],driver:[0,.92,-.55],small:.9,wheels:[],shade:5.2,tall:.3,engine:"ship",voice:"zap",float:.42,bank:2.2,perch:[0,null,-1.5],toys:{surf:[0,2.06,{turn:Mc/2}],duck:[-.92,null,.95,{size:.7}],teddy:[0,.95,-2.4,{size:.75}],horns:[0,1.3,-1.72,{size:.6}],cat:[.09,null,-1.56,{size:.72,level:!0,lean:.3}],sunnies:[0,1.1,-2.14,{size:.42}],dog:[0,null,.3,{size:.7}],flag:[.56,1.84,1.7],pinwheel:[-.92,1.16,.2],balloons:[-.56,1.84,1.7],rockets:[1.52,.55,.9,{size:.8}],flowers:{y:.7,wave:0,side:[.55,1,1.45],back:[[0,1.24],[-.34,.95],[.34,.95],[0,.66]],size:.85}}},{id:"cow",name:"A cow",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"moo",walks:!0,perch:[0,null,1.1],toys:{surf:[0,.34,{side:1,y:1.64,size:.8}],duck:[0,null,-1.44,{on:"head",size:.36}],teddy:[0,1.18,-1.12,{size:.8}],horns:[0,null,-.66,{on:"head",size:.6}],cat:[.05,null,-1.06,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.76,-1.2,{on:"head",size:.44}],dog:[0,null,1.26,{size:.7}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.5,{size:.8}],balloons:[-.42,null,1.42],rockets:[.83,1.24,.34,{size:.8,board:!0}],flowers:{y:1.52,side:[-.62,.02,.46,.9],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"unicorn",name:"A unicorn",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"neigh",walks:!0,perch:[0,null,1],toys:{surf:[0,.3,{side:1,y:1.66,size:.8}],duck:[0,null,-1.02,{on:"head",size:.34}],teddy:[0,1.22,-1.06,{size:.75}],horns:[0,1.3,-.52,{on:"head",size:.5}],cat:[.045,null,-.32,{on:"head",size:.37,level:!0,sink:.12}],sunnies:[0,1.04,-.78,{on:"head",size:.44}],dog:[.04,null,1.16,{size:.62}],flag:[.38,null,.92,{size:.9}],pinwheel:[.32,null,1.38,{size:.8}],balloons:[-.4,null,1.3],rockets:[.74,1.32,.26,{size:.76,board:!0}],flowers:{y:1.56,side:[-.52,.08,.5,.9],back:[[-.25,1.5],[.25,1.5]],size:.8}}},{id:"camel",name:"A camel",mate:[0,2.12,1.02],driver:[0,1.8,-.72],small:.9,legs:"ride",wheels:[],shade:5,tall:.45,voice:"grumble",walks:!0,perch:[0,null,.2],toys:{surf:[0,.26,{side:1,y:1.78,size:.8}],duck:[0,null,-1.56,{on:"head",size:.34}],teddy:[0,1.32,-1.14,{size:.7}],horns:[0,2.36,-1.04,{size:.55}],cat:[.06,null,-1.1,{on:"head",size:.46,level:!0,sink:.34,lean:.12}],sunnies:[0,1.17,-1.4,{on:"head",size:.38}],dog:[0,null,.16,{size:.8}],flag:[.42,2,1.36,{size:.9}],pinwheel:[.44,1.7,1.62,{size:.8}],balloons:[-.5,2,1.62],rockets:[.8,1.36,.28,{size:.8,board:!0}],flowers:{y:1.68,side:[.62,1,1.36],size:.85}}},{id:"dino",name:"A dinosaur",voice:"rumble",tall:1,walks:!0,toys:{surf:[0,.5,{side:1,y:2.88}],duck:[0,null,-1.5,{on:"head",size:.7}],teddy:[0,2.35,-1.15],horns:[0,.8,-.2,{on:"head",size:.95}],cat:[0,null,-.5,{on:"head",size:.55}],sunnies:[0,.42,-.95,{on:"head",size:.95}],dog:[0,null,1.98],flag:[.62,null,1.5],pinwheel:[-.62,null,1.5],balloons:[-.3,null,2.5],rockets:[null,1.6,.7],flowers:{y:2.02,side:[-.4,.2,.8,1.4],back:[],size:1}}}],Ec=n=>pa.find(e=>e.id===n)||pa[0];var Cc=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],cl=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],hl=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],$s={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},fl=Object.values($s).filter(n=>n.m).map(n=>n.m),Ky=n=>Object.values($s).find(e=>e.m===n)||{},Tc={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},ul={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},Ac={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},Ic=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(n=>({...n,wear:n.wear||{hat:n.id,top:n.id,legs:n.id}})),tg=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Er=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),eg=n=>n[0]<<16|n[1]<<8|n[2],XE=(n,e)=>Er(n).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function ng(n){for(let f in n)if(f.startsWith("hat")){let x=n[f];if(!x.lit){x.lit=!0;for(let _=3;_<x.col.length;_+=4)x.col[_]=Math.max(x.col[_],118),x.nrm[_]=Math.sign(x.nrm[_]||1)*Math.max(Math.abs(x.nrm[_]),34)}}let e={},t=new Map,i=f=>e[f]||(e[f]=Gt(n[f])),s={},r=56,o=.76,l=f=>Math.floor((f/o+1)*r/2),a=f=>{if(s[f])return s[f];let{pos:x,idx:_}=n[f],T=s[f]=new Float32Array(r*r).fill(9);for(let d=0;d<_.length;d+=3){let[u,y,v]=[_[d]*3,_[d+1]*3,_[d+2]*3],w=(S,p)=>Math.hypot(x[S]-x[p],x[S+2]-x[p+2]),A=Math.min(24,Math.ceil(Math.max(w(u,y),w(y,v),w(v,u))/(o/r)));for(let S=0;S<=A;S++)for(let p=0;p<=A-S;p++){let b=S/A,C=p/A,R=1-b-C,P=l(x[u]*R+x[y]*b+x[v]*C),z=l(x[u+2]*R+x[y+2]*b+x[v+2]*C);P>=0&&z>=0&&P<r&&z<r&&(T[z*r+P]=Math.min(T[z*r+P],x[u+1]*R+x[y+1]*b+x[v+1]*C))}}return T},c={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},g=(f,x)=>{let _=`${f}<${x}`;if(e[_])return e[_];let T=n[f.slice(0,-3)],d=T.pos.slice(),[u,y,v]=c[x],w=f==="hairBunHat"?1:f==="hairMohawkHat"?.56:y;for(let A=0;A<d.length;A+=3){let S=d[A+1],p=Math.hypot(d[A],d[A+2]);if(!(S<=u))if(p<w){let b=Math.min(1,v/p);d[A]*=b,d[A+2]*=b,d[A+1]=Math.min(S,u+.05)}else d[A+1]=u+.09*Math.tanh((S-u)/.09)}return e[_]=Gt({...T,pos:d})},m=(f,x)=>{if(c[x])return g(f,x);let _=`${f}<${x}`;if(e[_])return e[_];let T=a(x),d=n[f].pos.slice();for(let u=0;u<d.length;u+=3){let y=l(d[u]*1.015),v=l(d[u+2]*1.015);if(y<0||v<0||y>=r||v>=r)continue;let w=9;for(let A=-1;A<2;A++)for(let S=-1;S<2;S++)y+A>=0&&v+S>=0&&y+A<r&&v+S<r&&(w=Math.min(w,T[(v+S)*r+y+A]));d[u+1]=Math.min(d[u+1],w-.012)}return e[_]=Gt({...n[f],pos:d})};return{get(f,x,_){let T=x?Object.keys(x):[];if(!T.length)return i(f);let d=f+JSON.stringify(x)+(_||""),u=t.get(d);if(u)return u;let y=_?m(f,_):i(f),v=new Map(T.map(A=>[eg(Er(Sr[A])),x[A]])),w=new Uint8Array(n[c[_]?f.slice(0,-3):f].col);for(let A=0;A<w.length;A+=4){let S=v.get(w[A]<<16|w[A+1]<<8|w[A+2]);S&&(w[A]=S[0],w[A+1]=S[1],w[A+2]=S[2])}return u=new Li,u.setAttribute("position",y.attributes.position),u.setAttribute("nrm",y.attributes.nrm),u.setAttribute("col",new ni(w,4,!0)),u.setIndex(y.index),u.boundingSphere=y.boundingSphere,t.set(d,u),u}}}var ah=(n,e)=>{let t={};for(let i in n.paint||{})t[i]=Er(Sr[n.paint[i]]);if(e)for(let i in n.dye||{})t[i]=XE(e,n.dye[i]);return t},d0=(n,e)=>{let t=$s[e.hat];return t&&t.m?n.get(t.m,ah(t,hl[e.dye])):null},YE=(n,e,t)=>{let i=ah(n,e),s=(...o)=>{for(let l of o)if(i[l])return i[l]},r=s("navy","dino","skirt","robe")||Er(Sr[n.m==="legsPaws"?"dino":n.m==="legsSkirt"?"skirt":n.m==="legsRobe"?"robe":"navy"]);return{navy:r,cuff:n.bare?t:r,boot:s("boot")||(n.m==="legsPaws"?r:Er(Sr[n.m==="legsSkirt"?"shoe":"boot"]))}};function lh(n,e,{seated:t=!1}={}){let i=new At,s=new At,r=new At,o=new At,l=u=>{let y=new bt(n.get("face"),e);return y.frustumCulled=!1,u.add(y),y},a=l(i);i.add(s);let c=l(s);s.add(r,o),r.position.y=.98;let g=l(r),m=l(r),f=l(r),x=l(o),_=[-1,1].map(u=>{let y=l(s);return y.position.set(u*.27,.9,0),y});a.visible=!t,m.scale.set(1.015,1,1.015);let T=null,d={astride(u){T=u,a.visible=!t||!!u},root:i,chest:s,head:r,legs:a,arms:_,back:o,hat:f,look:null,kind:null,wear(u,y){d.look=u;let v=ul[u.top]||ul.tee,w=Ac[u.legs]||Ac.pants,A=hl[u.dye],S=ah(v,A),p=Er(Cc[u.skin]);c.geometry=n.get(v.m,S),a.geometry=T?n.get(T==="sit"?"legsSit":"legsRide",YE(w,A,p)):n.get(w.m,w.bare?{...ah(w,A),skin:p}:ah(w,A));let[b,C]=v.arm,R=P=>S[P]||Er(Sr[P]);_.forEach(P=>{P.geometry=n.get("arm",{shirt:R(b),skin:C?R(C):p})}),g.geometry=n.get("face",{skin:p,cheek:p.map((P,z)=>Math.round(P*[.98,.76,.83][z]))}),d.kind=v.back||null,x.visible=!!v.back&&!t,x.visible&&(x.geometry=n.get("back"+v.back[0].toUpperCase()+v.back.slice(1),v.back==="cape"?{}:S),o.position.set(...my[v.back])),d.setHat(y?null:d0(n,u),($s[u.hat]||{}).over,($s[u.hat]||{}).m)},air(u,y){if(!f.visible)return;let v=u>.02;if(f.position.y=.66*u+(v?.025*Math.sin(y*3)*u:0),f.rotation.set(.1*u,0,.1*u*Math.sin(y*2.1)),v===d.up)return;d.up=v;let w=Tc[d.look.hair],A=v?null:($s[d.look.hat]||{}).over;m.visible=!!w&&A!=="all",m.visible&&(m.geometry=n.get(A==="top"?w+"Hat":w,{hair:Er(cl[d.look.tint])},A==="top"&&$s[d.look.hat].m))},setHat(u,y,v){d.up=!1,f.visible=!!u,u&&(f.geometry=u);let w=Tc[d.look.hair],A=u?y:null;if(m.visible=!!w&&A!=="all",m.visible&&(m.geometry=n.get(A==="top"?w+"Hat":w,{hair:Er(cl[d.look.tint])},A==="top"&&v)),t&&u&&d.open)f.scale.y=1,f.position.y=0;else if(t&&u){let S=u.boundingBox||(u.computeBoundingBox(),u.boundingBox),p=S.max.y>.76?.31/(S.max.y-.45):1;f.scale.y=p,f.position.y=.45*(1-p)}},sway(u,y){x.visible&&(d.kind==="cape"?o.rotation.set(-.02-y*.022-.05*Math.sin(u*9),0,.03*Math.sin(u*5)):d.kind!=="pack"?o.rotation.set(.05*Math.sin(u*7),.28*Math.sin(u*5),0):o.rotation.set(0,0,0))}};return d}var hr=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(n=>({id:n})),dl=100,ch=20,Vr=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function Rc(n,e,t,i,s=n.get(t)){let r=eg(Er(Sr[i])),o=e[t].col,l=[],a=[],c=s.index.array;for(let g=0;g<c.length;g+=3){let m=c[g]*4;(eg([o[m],o[m+1],o[m+2]])===r?l:a).push(c[g],c[g+1],c[g+2])}return[l,a].map(g=>{let m=new Li;for(let f of["position","nrm","col"])m.setAttribute(f,s.attributes[f]);return m.setIndex(g),m})}function jy(n,e){let[t,i]=Rc(n,e,"uteFront","teal"),[s,r]=Rc(n,e,"uteBack","tray");return{panels:t,front:i,tray:s,back:r}}function Qy(){let n=["teal","tray"].map(t=>{let i=gt({lump:.45,freq:.36,paint:!0});return i.userData.own=Er(Sr[t]).map(s=>s/255),i}),e=t=>{let i=Vr.find(r=>r.id===t)||Vr[0],s=Er(i.c).map(r=>r/255);n.forEach((r,o)=>{let l=o===1&&!i.kind,a=l?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((c,g)=>(c/r.userData.own[g])**2)),r.uniforms.uKind.value=l?0:i.kind||0})};return e("teal"),{mats:n,set:e}}var ev="outback-treasure-hunt",tv=()=>4+Math.floor(Math.random()*3),ig=()=>11+Math.floor(Math.random()*2),_t={coins:0,owned:[],looks:tg.map(n=>({...n})),ute:"teal",dry:4,mist:ig(),snow:3,car:"ute",won:[],toys:[],bare:1,found:0,place:0,robot:0},Fo=(n,e)=>Number.isInteger(n)&&n>=0&&n<e?n:0,$E=(n,e)=>{n=n&&typeof n=="object"?n:{};let t=(i,s)=>Object.prototype.hasOwnProperty.call(s,n[i])?n[i]:e[i];return{hat:t("hat",$s),hair:t("hair",Tc),top:t("top",ul),legs:t("legs",Ac),skin:Fo(n.skin,Cc.length),tint:Fo(n.tint,cl.length),dye:n.dye===void 0?e.dye:Fo(n.dye,hl.length)}};try{let n=JSON.parse(localStorage.getItem(ev));if(n&&typeof n=="object"){_t.coins=Number.isInteger(n.coins)&&n.coins>=0?Math.min(n.coins,dl):0;let e=[...Ic,...Vr].filter(i=>i.price).map(i=>i.id);_t.owned=Array.isArray(n.owned)?e.filter(i=>n.owned.includes(i)):[],_t.found=Fo(n.found,4),_t.place=Fo(n.place,_t.found+1),_t.robot=Fo(n.robot,3),n.dry!==void 0&&(_t.dry=Fo(n.dry,6)),Number.isInteger(n.mist)&&(_t.mist=Fo(n.mist,13)),Number.isInteger(n.snow)&&(_t.snow=Fo(n.snow,7)),pa.some(i=>i.id===n.car)&&(_t.car=n.car);let t=i=>Array.isArray(i)?hr.map(s=>s.id).filter(s=>i.includes(s)):[];_t.won=t(n.won),_t.toys=n.bare===1?t(n.toys).filter(i=>_t.won.includes(i)):[],_t.looks=tg.map((i,s)=>$E(Array.isArray(n.looks)?n.looks[s]:null,i)),Vr.some(i=>i.id===n.ute&&(!i.price||_t.owned.includes(i.id)))&&(_t.ute=n.ute)}}catch{}var p0=0,pl=()=>{clearTimeout(p0),p0=0;try{localStorage.setItem(ev,JSON.stringify(_t))}catch{}},co=()=>{p0||(p0=setTimeout(pl,1500))};addEventListener("pagehide",pl);document.addEventListener("visibilitychange",()=>{document.hidden&&pl()});var Ho={};U_(Ho,{ah:()=>gg,baa:()=>Js,beep:()=>bg,boing:()=>hs,buzz:()=>Nc,chomp:()=>x0,choo:()=>xg,chug:()=>pg,clap:()=>_h,click:()=>Ar,clop:()=>Eg,cow:()=>Oc,crack:()=>e3,creak:()=>gl,dig:()=>lg,ding:()=>Pc,drop:()=>dg,drum:()=>hg,giggle:()=>fr,gulp:()=>ya,gust:()=>E0,hooray:()=>uo,hop:()=>xl,horn:()=>bh,jets:()=>ph,moo:()=>mh,motor:()=>m0,munch:()=>y0,nibble:()=>QE,oops:()=>ho,pat:()=>t3,patter:()=>n3,pay:()=>gh,pop:()=>Uc,present:()=>xh,rain:()=>Lc,ratchet:()=>_g,saw:()=>v0,scatter:()=>ag,servo:()=>cg,shears:()=>Mg,shutter:()=>Tg,skate:()=>wg,skid:()=>mg,sleep:()=>rg,snore:()=>b0,sparkle:()=>zo,splash:()=>Dc,squeak:()=>jE,squelch:()=>ml,step:()=>ug,stomp:()=>Sg,stretch:()=>yg,swipe:()=>ko,swoosh:()=>S0,tend:()=>sg,thud:()=>ts,thunder:()=>og,toot:()=>_0,toss:()=>yh,unfold:()=>M0,voice:()=>T0,wake:()=>Tr,whee:()=>Bo,whistle:()=>vg,wind:()=>Fc,wink:()=>w0,yum:()=>vh,zoom:()=>fg});var Pt,Os,xa;function Tr(){if(Pt){Pt.state==="suspended"&&Pt.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Pt=new n({latencyHint:.05})}catch{Pt=new n}Os=Pt.createGain(),Os.gain.value=.5,Os.connect(Pt.destination);let e=Pt.createOscillator(),t=Pt.createOscillator(),i=Pt.createBiquadFilter(),s=Pt.createGain(),r=Pt.createOscillator(),o=Pt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,i.type="lowpass",i.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(i),t.connect(i),i.connect(s),s.connect(Os),e.start(),t.start(),r.start(),xa={o1:e,o2:t,g:s,putt:r,pg:o,f:i}}var nv={ute:[50,16,260,12,.075,.025],car:[62,20,230,19,.06,.012],bus:[38,9,210,9,.09,.03],truck:[33,8,240,8,.095,.034],tractor:[44,7,330,6.2,.08,.052],bike:[74,40,420,21,.055,.026],fan:[118,26,520,33,.04,.016],ship:[146,60,620,5,.03,.012]};function m0(n,e,t="ute"){if(!Pt)return;let i=Pt.currentTime,[s,r,o,l,a,c]=nv[t]||nv.ute;xa.g.gain.setTargetAtTime(n?a:0,i,.2),xa.pg.gain.setTargetAtTime(n?c:0,i,.2),xa.f.frequency.setTargetAtTime(o,i,.2),xa.o1.frequency.setTargetAtTime(s+e*r,i,.12),xa.o2.frequency.setTargetAtTime((s+e*r)*2,i,.12),xa.putt.frequency.setTargetAtTime(l*(1+e*.42),i,.12)}var Fs={t:0,was:-1,stuck:0,again:0};function sg(n){if(!Pt||document.hidden||(Fs.t+=n)<.5)return Fs.again;let e=Pt.state==="running"&&Pt.currentTime>Fs.was;if(Fs.was=Pt.currentTime,Fs.stuck=e?0:Fs.stuck+Fs.t,Fs.t=0,Fs.stuck>.9&&Pt.state!=="running"&&Pt.resume().catch(()=>{}),Fs.stuck>2.4){let t=Pt;Pt=Os=xa=hh=ma=Oo=ga=void 0,fh=0,Fs.stuck=Fs.again<5?-2:-40,Fs.was=-1,Fs.again++,t.close().catch(()=>{}),Tr()}return Fs.again}var fh=0,JE=26,sv=n=>fh<JE||n>.25,g0=n=>{fh++,n.onended=()=>{fh=Math.max(0,fh-1)}};function lt(n,e,t,i,s="sine",r=1){if(!Pt||!sv(i))return;let o=Pt.currentTime+e,l=Pt.createOscillator(),a=Pt.createGain();l.type=s,l.frequency.setValueAtTime(n,o),r!==1&&l.frequency.exponentialRampToValueAtTime(n*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(i,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(a),a.connect(Os),l.start(o),l.stop(o+t+.02),g0(l)}var ZE=[523,587,659,784,880,1047,1175,1319,1568,1760],Pc=n=>{let e=ZE[n%10];lt(e,0,.12,.3,"triangle"),lt(e*1.5,.07,.35,.28,"triangle"),lt(e*3,.07,.25,.06)},ko=()=>lt(260,0,.12,.16,"sine",2.2),ts=()=>lt(150,0,.12,.2,"sine",.6),Ar=()=>{lt(420,0,.09,.3,"triangle",1.5),lt(840,.06,.16,.2,"triangle")},uo=()=>[523,659,784,1047,784,1047,1319].forEach((n,e)=>{lt(n,.18+e*.1,e===6?.6:.16,.24,"triangle"),lt(n/2,.18+e*.1,.16,.12,"square")}),rg=n=>{Pt&&(n?Pt.suspend():Pt.resume()).catch(()=>{})},hh,ma,dh=()=>{if(!hh){hh=Pt.createBuffer(1,Pt.sampleRate,Pt.sampleRate);let e=hh.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let n=Pt.createBufferSource();return n.buffer=hh,n.loop=!0,n};function Lc(n){if(!Pt||!ma&&n<.01)return;if(!ma){let i=dh(),s=Pt.createBiquadFilter(),r=Pt.createBiquadFilter(),o=Pt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,i.connect(r),r.connect(s),s.connect(o),o.connect(Os),i.start(),ma={g:o,v:0}}if(Math.abs(n-ma.v)<.02&&(n>0||ma.v===0))return;ma.v=n;let e=ma.g.gain,t=Pt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(n*.055,t,.4),n>0&&e.setTargetAtTime(n*.016,t+4,2.5)}function og(n=1){if(!Pt)return;let e=Pt.currentTime,t=dh(),i=Pt.createBiquadFilter(),s=Pt.createGain();t.playbackRate.value=.5,i.type="lowpass",i.frequency.setValueAtTime(260,e),i.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*n),e+r)),t.connect(i),i.connect(s),s.connect(Os),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Rn(n,e,t,i,s,r=1){if(!Pt||!sv(t))return;let o=Pt.currentTime+n,l=dh(),a=Pt.createBiquadFilter(),c=Pt.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(t,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(a),a.connect(c),c.connect(Os),l.start(o,Math.random()*.5),l.stop(o+e+.02),g0(l)}var uh=null;function ph(n){if(!Pt)return;let e=Pt.currentTime;if(uh&&(uh.gain.cancelScheduledValues(e),uh.gain.setTargetAtTime(1e-4,e,.12),uh=null),!n)return;let t=dh(),i=Pt.createBiquadFilter(),s=Pt.createGain();i.type="lowpass",i.Q.value=.8,i.frequency.setValueAtTime(300,e),i.frequency.exponentialRampToValueAtTime(1500,e+.5),i.frequency.exponentialRampToValueAtTime(420,e+n),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.3,e+.18),s.gain.setTargetAtTime(.17,e+.5,.4),s.gain.setTargetAtTime(1e-4,e+n-.3,.25),t.connect(i),i.connect(s),s.connect(Os),t.start(e,Math.random()*.5),t.stop(e+n+1.4),g0(t),uh=s,lt(130,0,.7,.14,"sawtooth",2.6),lt(392,.05,.5,.1,"triangle",2)}var Dc=()=>{Rn(0,.7,.5,1800,500,.7),Rn(.08,.5,.25,3500,1200,.8)},mh=()=>{lt(150,0,.55,.3,"sawtooth",.7),lt(226,.02,.5,.14,"triangle",.7)},x0=()=>{Rn(0,.12,.7,900,300,2),lt(120,0,.14,.4,"triangle",.5),Rn(.14,.08,.4,700,300,2)},y0=()=>{for(let n=0;n<4;n++)Rn(.45+n*.32,.12,.35,650,350,2)},v0=()=>{for(let n=0;n<6;n++)Rn(n*.07,.07,.35,n%2?2600:1700,n%2?1800:2600,5)},ml=()=>{Rn(0,.25,.4,400,1500,3),lt(180,.02,.2,.35,"sine",2.6),lt(520,.2,.12,.25,"triangle",1.5)},ho=()=>{lt(440,0,.16,.22,"triangle",.8),lt(330,.15,.3,.22,"triangle",.7)},ag=n=>{for(let e=0;e<n;e++)lt(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},gh=n=>{for(let e=0;e<n;e++)lt(1100-e*60,e*.11,.12,.2,"triangle");lt(1320,n*.11+.05,.4,.25,"triangle"),lt(1980,n*.11+.05,.35,.12)},lg=()=>{Rn(0,.28,.42,260,900,1.2),lt(92,0,.18,.28,"sine",.6),Rn(.34,.34,.2,1300,500,1)},cg=n=>{lt(n?150:210,0,.42,.05,"sawtooth",n?1.5:.66),Rn(0,.4,.05,500,700,4)},gl=()=>{lt(190,0,.6,.12,"sawtooth",1.7),Rn(0,.5,.12,500,900,6)},zo=()=>[1047,1319,1568,2093,2637,3136].forEach((n,e)=>lt(n,.35+e*.07,.5,.13)),Bo=()=>{lt(300,0,1.1,.25,"triangle",4),lt(303,0,1.1,.15,"sine",4)},ug=n=>{lt(n?74:86,0,.13,.42,"sine",.55),Rn(0,.06,.1,420,200,1)},hg=()=>{for(let n=0;n<11;n++)lt(170+n*9,n*.085,.07,.1+n*.018,"triangle",.7)},xh=()=>{Rn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((n,e)=>lt(n,.04+e*.055,.5,.15,"triangle"))},Oo;function Nc(n){if(!(!Pt||!Oo&&n<.02)){if(!Oo){let e=Pt.createOscillator(),t=Pt.createOscillator(),i=Pt.createGain(),s=Pt.createBiquadFilter(),r=Pt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,i.gain.value=9,t.connect(i),i.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(Os),e.start(),t.start(),Oo={o:e,g:r,v:0}}Math.abs(n-Oo.v)<.015&&(n>0||Oo.v===0)||(Oo.v=n,Oo.g.gain.setTargetAtTime(n*.075,Pt.currentTime,.08),Oo.o.frequency.setTargetAtTime(118+n*52,Pt.currentTime,.1))}}var fg=()=>{lt(190,0,.5,.16,"sawtooth",1.9),lt(196,.02,.5,.12,"triangle",1.9)},fr=()=>[620,740,660,800,700,900].forEach((n,e)=>lt(n,.18+e*.075,.09,.14,"triangle",1.25)),ya=()=>{lt(120,0,.4,.26,"sawtooth",1.8),lt(300,.3,.22,.2,"triangle",.6),lt(180,.46,.25,.22,"triangle",1.7)},dg=()=>lt(900,0,.75,.2,"triangle",.3),pg=n=>{lt(n%2?74:66,0,.09,.2,"square",.7),Rn(0,.05,.1,500,260,1.5)},_0=()=>{lt(440,0,.12,.2,"square"),lt(554,0,.12,.14,"square"),lt(440,.18,.28,.2,"square"),lt(554,.18,.28,.14,"square")},xl=()=>lt(330,0,.22,.24,"triangle",2.1),Uc=()=>{Rn(0,.07,.6,1600,500,1),lt(700,0,.09,.3,"triangle",.4)},yh=()=>{lt(380,0,.35,.2,"sine",1.9),Rn(0,.2,.12,900,2200,1)},vh=()=>{y0(),lt(294,.5,.28,.22,"triangle",1.25),lt(392,.85,.5,.24,"triangle",.85)},mg=()=>{Rn(0,.9,.35,1500,420,1.6),lt(250,0,.6,.12,"sawtooth",.6)},hs=()=>{lt(210,0,.32,.3,"triangle",2.4),lt(330,.16,.22,.2,"sine",1.7)};function KE(n){if(!Pt)return;let e=Pt.currentTime+.15,t=Pt.createOscillator(),i=Pt.createGain();t.type="sawtooth",i.gain.setValueAtTime(1e-4,Pt.currentTime);for(let s=0;s<12;s++){let r=e+s*.17,o=50+s*1.2;t.frequency.setValueAtTime(o,r),t.frequency.exponentialRampToValueAtTime(o*.85,r+.15),i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(.15*n,r+.008),i.gain.exponentialRampToValueAtTime(1e-4,r+.15)}t.connect(i),i.connect(Os),t.start(e),t.stop(e+2.1),g0(t)}var b0=(n,e)=>{n?(Rn(0,2.5,.2*e,130,240,2.5),KE(e)):(Rn(0,1.7,.14*e,640,230,1.2),lt(420,.1,1.2,.025*e,"sine",.6))},gg=n=>{Rn(0,.5+.1*n,.1+.07*n,380+90*n,800+260*n,2.2),lt(130+26*n,0,.45+.1*n,.07+.035*n,"sawtooth",1.45)},xg=()=>{Rn(0,.1,.45,2600,3800,1.5),Rn(.1,1.5,.75,1500,210,.7),lt(210,.1,.55,.3,"sawtooth",.4),lt(105,.12,.7,.3,"triangle",.45)},S0=n=>Rn(0,.45,.34*n,300,1500,1.1),_h=()=>{Rn(0,.07,.7,1500,900,.9),lt(520,.05,.12,.2,"triangle",1.6)},yg=()=>{lt(150,0,.7,.13,"sawtooth",1.9),lt(230,.55,.3,.16,"triangle",1.5)},w0=()=>{lt(880,0,.12,.2,"triangle",1.3),lt(1320,.11,.4,.22,"triangle")};function Js(n=1,e=1,t=0){if(!Pt)return;let i=Pt.currentTime+t,s=.5+.35/n*.5,r=Pt.createOscillator(),o=Pt.createBiquadFilter(),l=Pt.createGain(),a=Pt.createOscillator(),c=Pt.createGain(),g=Pt.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*n,i),r.frequency.linearRampToValueAtTime(385*n,i+.09),r.frequency.linearRampToValueAtTime(290*n,i+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(n),a.frequency.value=8.5*Math.sqrt(n),c.gain.value=.42,g.gain.value=.58,a.connect(c),c.connect(g.gain),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(.42*e,i+.05),l.gain.setValueAtTime(.42*e,i+s*.6),l.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o),o.connect(g),g.connect(l),l.connect(Os),r.start(i),a.start(i),r.stop(i+s+.03),a.stop(i+s+.03)}var vg=()=>{lt(1500,0,.16,.2,"sine",1.5),lt(2250,.17,.12,.16,"sine",.72),lt(1500,.32,.34,.22,"sine",1.75)},_g=(n=0)=>{Rn(0,.05,.5,2600,1300,3),lt(300+n*34,0,.09,.26,"triangle",.8),lt(620+n*60,.05,.08,.12,"square",.9)},M0=n=>{(n?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,i)=>{lt(t,i*.13,.15,.16,"square",n?1.25:.8),lt(t/2,i*.13,.16,.24,"triangle",n?1.3:.75),Rn(i*.13,.08,.35,n?500+i*260:1800-i*220,n?1400+i*300:700,2)})},bg=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([n,e],t)=>lt(n,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),Sg=()=>{lt(92,0,.32,.6,"sine",.45),Rn(0,.16,.4,420,120,1)},wg=n=>Rn(0,.34,.13,n?900:1050,n?1700:1500,1.2),bh=()=>{for(let n of[0,.24])lt(392,n,.17,.14,"square"),lt(494,n,.17,.12,"square")},Mg=()=>{for(let n=0;n<9;n++)Rn(n*.1,.05,.2,3200,5200,4),Rn(n*.1+.05,.04,.16,5200,3e3,4)},E0=(n,e)=>{Rn(0,e,.34*n,260,900,1.4),Rn(e*.3,e,.26*n,700,240,1.2)},ga;function Fc(n){if(!(!Pt||!ga&&n<.01)){if(!ga){let e=dh(),t=Pt.createBiquadFilter(),i=Pt.createGain(),s=Pt.createOscillator(),r=Pt.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),i.gain.value=0,e.connect(t),t.connect(i),i.connect(Os),e.start(),s.start(),ga={g:i,v:0}}Math.abs(n-ga.v)<.03&&(n>0||ga.v===0)||(ga.v=n,ga.g.gain.setTargetAtTime(n*.1,Pt.currentTime,.4))}}function Oc(n=1,e=1){if(!Pt)return;let t=Pt.currentTime,i=1.25,s=Pt.createOscillator(),r=Pt.createBiquadFilter(),o=Pt.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*n,t),s.frequency.linearRampToValueAtTime(172*n,t+.35),s.frequency.linearRampToValueAtTime(140*n,t+i),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+i*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(r),r.connect(o),o.connect(Os),s.start(t),s.stop(t+i+.05)}var jE=(n=0)=>{let e=[620,760,560,880][n%4];lt(e,0,.11,.17,"triangle",1.7),lt(e*1.55,.09,.16,.15,"triangle",n%4===2?1.35:.72),lt(e*.5,0,.13,.08,"sawtooth",1.5)},QE=()=>{lt(300,0,.09,.2,"sine",1.9),lt(190,.08,.1,.2,"sine",.6)},e3=()=>{Rn(0,.05,.6,2600,1500,3),Rn(.07,.05,.5,3e3,1700,3),Rn(.13,.16,.6,2200,700,1.4)},t3=()=>{lt(210,0,.09,.2,"sine",.6)},n3=n=>{lt(n?250:285,0,.045,.05,"sine",.6)},Eg=n=>{lt(n?330:392,0,.05,.16,"triangle",.6),Rn(0,.035,.12,900,500,2)},iv={toot(){for(let n of[0,.22])lt(349,n,.16,.15,"square"),lt(440,n,.16,.11,"square")},beep(){for(let n of[0,.13,.26])lt(587,n,.08,.13,"square"),lt(740,n,.08,.1,"square")},posh(){[784,988,1175,1568].forEach((n,e)=>{lt(n,e*.15,.9,.16,"triangle"),lt(n*2.76,e*.15,.5,.03),lt(n/2,e*.15,.5,.08)})},bus(){Rn(0,.55,.34,5200,2400,.8);for(let n of[233,294])lt(n,.34,.42,.14,"square")},meep(){for(let n of[0,.15])lt(880,n,.09,.12,"square"),lt(1109,n,.09,.06,"square")},putt(){for(let n=0;n<7;n++)lt(88,n*.1,.08,.34,"sawtooth",.6),Rn(n*.1,.05,.22,700,200,1);lt(262,.72,.3,.14,"square"),lt(330,.72,.3,.1,"square")},airhorn(){for(let n of[139,175,208])lt(n,0,.32,.15,"sawtooth"),lt(n,.36,.7,.15,"sawtooth")},backing(){for(let n of[0,.42,.84])lt(1245,n,.22,.09,"square");Rn(0,1.1,.1,240,520,2)},whoosh(){Rn(0,1.1,.42,300,2100,.9),lt(120,0,.9,.12,"sawtooth",2.1)},zap(){lt(220,0,.55,.13,"sawtooth",5.2),lt(1760,.16,.5,.1,"triangle",.28),[1319,1568,2093,2637].forEach((n,e)=>lt(n,.5+e*.07,.16,.09,"triangle"))},moo(){Oc(.95,1.1)},neigh(){for(let n=0;n<9;n++)lt(980-n*62+n%2*90,n*.075,.1,.11,"sawtooth",.86);Rn(.62,.35,.2,900,420,1.2),[1568,1976,2349,3136].forEach((n,e)=>lt(n,.25+e*.09,.3,.06,"triangle"))},grumble(){for(let n=0;n<13;n++)lt(96+26*Math.sin(n*.55),n*.075,.085,.24,"sawtooth",n%2?.8:1.15);lt(210,.2,.7,.1,"triangle",.55)},rumble(){mh()}},T0=n=>(iv[n]||iv.toot)(),Tg=()=>{for(let n=0;n<9;n++)Rn(n*.055,.05,.2,1500+n*130,700,2.2),lt(150+n*14,n*.055,.04,.09,"square");lt(420,.52,.12,.14,"triangle",1.5)};var{min:rv,max:Zs,abs:dr,sin:jn,cos:Ag,exp:Cg,floor:ov,atan2:i3,PI:os}=Math,Rr=(n,e,t)=>n<e?e:n>t?t:n,kc=(n,e,t)=>n+(e-n)*t,Rg=(n,e)=>1-Cg(-n*e),fo=n=>(n=Rr(n,0,1),n*n*(3-2*n)),yl=(n=0,e=0,t=0)=>new fe(n,e,t);function av({scene:n,M:e,blob:t,G:i,act:s,X:r,Z:o,seen:l,camera:a,next:c,onward:g,met:m}){let f=new At;n.add(f);let x=gt({lump:.55,freq:.45,round:!0}),_=gt({lump:.4,freq:.6,round:!0}),T=(Be,De,Ge)=>{let qe=new bt(Be,De);return qe.frustumCulled=!1,Ge.add(qe),qe},d=new _i(1,1);d.rotateX(-os/2);let u=Be=>{let De=T(d,Zn(t,Be),f);return De.renderOrder=-3,De.position.y=.07,De},y=1.3,v=4.5,w=new At;w.rotation.order="YXZ",w.scale.setScalar(y),f.add(w),T(Gt(e.beeBody),x,w).name="bee";let A=Gt(e.beeWing),S=[0,1].map(Be=>{let De=T(A,_,w);return De.position.set(Be?-.42:.42,.74,0),De}),p=u(.95),b=yl(),C=yl(),R=yl(),P=yl(),z=yl(),L=null;function H(Be){let De=r(i.run)+i.o,Ge=o(i.run)+.3,qe=b.x-De,Y=b.z-Ge,mt=Math.hypot(qe,Y)||1,zt=3.9,wt=i.y+8.4;mt>zt||b.y>wt||b.y<i.y-1||(b.x=De+qe/mt*zt,b.z=Ge+Y/mt*zt,L.how||(m.add(Be),Object.assign(L,{how:"bonk",t:0,lock:qe<0?-1:1,high:Rr(b.y,3.5,6.5)}),hs(),fr(.2),s.count("beebonk")))}function F(Be,De){let Ge=i.mode==="title",qe=Ge?nl[0]:c(nl,30);if(w.visible=p.visible=!!qe&&(Ge||dr(qe.at-i.run)<l()),!w.visible)return L=null,0;(!L||L.b!==qe)&&(L={b:qe,lock:null,how:null,t:0,said:!1},b.set(r(qe.at)+qe.side*7,5,o(qe.at+1))),R.copy(b);let Y=qe.side,mt=qe.at-i.run,zt=(mt-v)/Zs(i.speed,4),wt=3.5,be=os,h=0,xe=0;if(Ge)P.set(.64+.03*jn(De*.7),.36+.05*jn(De*1.9),.5).unproject(a).sub(a.position).normalize().multiplyScalar(17).add(a.position),P.distanceTo(b)>8&&b.copy(P),wt=7,be=i3(b.x-a.position.x,b.z-a.position.z)+.35*jn(De*.8),h=.14*jn(De*2.6);else if(L.how){let Ae=L.t+=Be;if(L.how==="bonk"&&Ae<1.7){let Fe=fo(Ae/.5);P.set(r(i.run+5*Fe)+i.o+L.lock*(4.2+2.6*Fe),L.high+1.6*jn(rv(1,Ae/.7)*os)-1*Fe,o(i.run+3+6*Fe)),wt=12,be=os+Ae*11*(1-.5*Fe),h=.9*jn(Ae*15)*(1-Ae/1.7),xe=.4*jn(Ae*12)}else if(L.how==="fed"&&Ae<2.6){let Fe=Ae-L.wait,G=Zs(i.run+9,qe.at-14);P.set(r(G)+Y*3.2+(Fe>0?1.7*jn(Fe*5.2):0),4.4+(Fe>0?1.4*(1-Ag(Fe*5.2)):0),o(G)),wt=Fe>0?9:6,h=Fe>0?.4*jn(Fe*11):0}else if(L.how==="hit"&&Ae<1.9){let Fe=fo(Ae/.7),G=i.run+v+.2+8.3*Fe;P.set(r(G)+kc(L.lock,i.o*.4+3.4*jn(Ae*4.4),Fe),2+2.8*fo(Ae/.45)+.6*Fe*jn(Ae*8),o(G+1.5*Fe*Ag(Ae*4.4))),wt=60,h=.55*jn(Ae*4.4+1.5)}else if(L.how==="miss"&&Ae<.8){let Fe=L.lock-i.o;P.set(r(qe.at)+L.lock+(Fe<0?-1:1)*Zs(0,2.75-dr(Fe)),1.15,o(qe.at)),wt=14,be=os+Ae*9,h=.4*jn(Ae*20)}else P.set(r(Zs(qe.at,i.run+16))+Y*26,15,o(Zs(qe.at,i.run+16))),wt=1.7,be=Y>0?-os/2:os/2}else if(i.tall||!g()||m.has(qe)){L.lock=null,L.said=!1;let Ae=fo((26-mt)/14);P.set(r(qe.at)+Y*kc(6.6,4.6,Ae)+.6*jn(De*3),5+.5*Ae+.4*jn(De*2.3),o(qe.at+1)),h=.3*Ae*jn(De*7)}else if(zt>2.5)P.set(r(qe.at)+Y*(6.4+.9*jn(De*.9)),5+.45*jn(De*2),o(qe.at+1));else if(zt>.95){L.said||(L.said=!0,fg());let Ae=fo((2.5-zt)/.9);P.set(r(qe.at)+kc(Y*6.4,i.o*.7+Y*1.6,Ae),5.2+1.7*Ae+.25*jn(De*9),o(qe.at+1)),wt=5,h=.28*Ae*jn(De*13),xe=-.25*Ae}else{L.lock===null&&(L.lock=Rr(i.o+i.vo*.12,-6.5,6.5),z.copy(b),z.z-=o(qe.at));let Ae=Rr((.95-zt)/.95,0,1),Fe=Ae*Ae*(2.2-1.2*Ae);if(P.set(kc(z.x,r(qe.at)+L.lock,fo(Ae*1.15)),kc(z.y,2,Fe),o(qe.at)+kc(z.z,0,Ae)),wt=60,xe=-.75*jn(rv(1,Ae*1.2)*os),mt<v+.1){let G=dr(i.o-L.lock)<2.3?"hit":"miss";m.add(qe),L.how=G,L.t=0,G==="hit"?(s.spill(),s.hop(3),i.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(P.set(r(qe.at)+L.lock,.3,o(qe.at)),7),ts(),s.count("beemiss")),P.copy(b)}}b.lerp(P,Rg(wt,Be)),i.tall&&!Ge&&H(qe);let Ce=Rr((b.x-R.x)/Zs(Be,.001)*.05,-.6,.6);w.position.copy(b);let D=(be-w.rotation.y)%(2*os);D>os&&(D-=2*os),D<-os&&(D+=2*os);let I=Rg(8,Be);w.rotation.y+=D*I,w.rotation.z+=(h+Ce-w.rotation.z)*I,w.rotation.x+=(xe-w.rotation.x)*I;let ee=.3+.62*jn(De*47);S[0].rotation.z=ee,S[1].rotation.z=os-ee;let Te=b.y/Nn[1],ue=Rr(4.4-b.y*.3,1.6,3.8);return p.position.x=b.x-Nn[0]*Te*.5,p.position.z=b.z-Nn[2]*Te*.5,p.scale.set(ue,1,ue),Ge?0:Rr(1.15-dr(mt)/34,0,1)*(L.lock!==null&&!L.how?1.4:1)}let k=8,M=1.16,V=1.12,O=new At;f.add(O);let U=["#f58cc2","#a67be2","#5ea9ee"].map(Be=>Gt(ur(e.grubSeg,"grub",Be))),J=Object.assign(T(Gt(ur(e.grubHead,"grub","#f58cc2")),_,O),{name:"grubHead"}),he=(Be,De,Ge)=>{let qe=new Wi(Be,De,Ge);return qe.frustumCulled=!1,O.add(qe),qe};J.rotation.order="YXZ";let K=U.map(Be=>Object.assign(he(Be,_,3),{name:"grubSeg"})),X=he(d,Zn(t,.8),k+1),de=Array.from({length:k+1},(Be,De)=>({row:De?K[De%3]:null,at:ov((De-1)/3),sq:0,v:0,x:0,y:0})),ge=new En,Pe=new ii,ne=yl(),We=yl(0,1,0);X.renderOrder=-3,K.forEach((Be,De)=>{Be.count=de.filter(Ge=>Ge.row===Be).length});let pe=null,ye=.7,Q=Be=>{Be.v+=11,pe&&!pe.t&&(pe.t=.001)};function Me(Be,De){let Ge=i.mode==="title",qe=Ge?null:c(Lo,24);if(O.visible=!!qe&&dr(qe.at-i.run)<l(),!O.visible){pe=null;return}if(!pe||pe.g!==qe){pe={g:qe,o:-8.5,over:null,t:0,shy:0,f:i.f};for(let ue of de)ue.sq=ue.v=0}let Y=qe.dir,mt=(i.run-qe.at)*i.f,zt=-mt/Zs(i.speed,4);pe.f!==i.f&&!(i.turn>0)&&(pe.f=i.f,dr(mt)>5&&(pe.over=null,pe.t=0));let wt=Lo.indexOf(qe),be=0;i.f<0?be=mt>8||pe.o>ye+.4?1.6:0:mt<-9?be=Rr((ye-pe.o)/Zs(zt-.7,.15),0,2.4):mt>8&&(be=1.6),pe.o+=be*Be,pe.over===null&&mt>-4.6&&(pe.over=!i.tall&&Y*i.o<pe.o+2&&Y*i.o>pe.o-11,pe.over||s.count("dodge")),pe.over&&pe.t===0?mt<-2.2?(i.y=Zs(i.y,.75*fo((mt+4.6)/2.4)),i.vy=0,i.nose=.42):(pe.t=.001,i.y=Zs(i.y,.75),i.vy=6.6,i.nose=0,s.party(1.1),hs(),fr(),s.count("bounce")):pe.t>0&&(pe.t+=Be);let h=pe.over===!1&&mt>-8&&mt<5?Zs(0,pe.o+2.1-Y*i.o):0;pe.shy+=(h-pe.shy)*Rg(14,Be);let xe=De*5.2,Ce=Rr(be,0,1),D=pe.t>0?Cg(-pe.t*1.6):0,I=o(qe.at),ee=r(qe.at);de.forEach((ue,Ae)=>{let Fe=pe.o-pe.shy*Cg(-Ae*.5)-(Ae?1.36+(Ae-1)*M:0)-.1*jn(xe-Ae*.8)*Ce,G=ee+Y*Fe,Ne=i.tall&&dr(mt)<3.6&&dr(Y*Fe-i.o)<2.8?.36*fo((3.6-dr(mt))/1.2):pe.over&&mt>-3.4&&mt<2.8&&dr(Y*Fe-i.o)<1.7?.42*fo((mt+3.4)/1.6):0;ue.v+=((Ne-ue.sq)*260-ue.v*11)*Be,ue.sq+=ue.v*Be;let Je=Rr(ue.sq,-.25,.5),dt=I+.45*jn(Ae*.75+.6)*(Ae?1:0),Z=.16*Zs(0,jn(xe-Ae*.8))*Ce+D*.3*dr(jn(pe.t*13-Ae*.7));ue.x=G,ue.y=Z,ue.z=dt,ne.set(V*(1+Je*.55),V*(1-Je),V*(1+Je*.55)),ue.row?ue.row.setMatrixAt(ue.at,ge.compose(C.set(G,Z,dt),Pe.setFromAxisAngle(We,-Y*os/2),ne)):(J.position.set(G,Z,dt),J.scale.copy(ne)),X.setMatrixAt(Ae,ge.compose(C.set(G-.35,.07,dt-.2),Pe.identity(),ne.set(Ae?2.5:2.9,1,Ae?2.4:2.8)))});for(let ue of[...K,X])ue.instanceMatrix.needsUpdate=!0;let Te=fo((mt+24)/12)*(mt<6?1:0);J.rotation.y=-Y*os/2*(1-Te)+-Y*os*.92*Te,J.rotation.x=.1*jn(De*2.3)*Ce,J.rotation.z=D*.25*jn(pe.t*12),!(!i.tall||mt<-3||mt>3||pe.t)&&(pe.t=.001,fr())}let Ve=58,ct=["#f58cc2","#5ea9ee","#ffb04a"].map(Be=>Gt(ur(e.flutter,"flutter",Be))),_e=Gt(e.flutterBody),Qe=[0,1,2].map(Be=>{let De=new At,Ge=[0,1].map(()=>T(ct[Be%3],_,De));return T(_e,_,De),De.rotation.order="YXZ",f.add(De),Ge[0].position.x=.05,Ge[1].position.x=-.05,{g:De,w:Ge,shade:u(.6)}}),et=(Be,De)=>{let Ge=jn(Be*91.7+De*47.3)*9301.7;return Ge-ov(Ge)};function Dt(Be,De){let Ge=i.mode==="title"||i.back?130:8,qe=Math.ceil((i.s-Ge)/Ve),Y=Vt.uWet.value>0;Qe.forEach((mt,zt)=>{let wt=qe+((zt-qe)%3+3)%3,be=(wt%11+11)%11,h=wt*Ve;if(mt.g.visible=mt.shade.visible=!Y&&dr(h-i.s)<l(),!mt.g.visible)return;let xe=De*.7+be*2,Ce=wt%2?1:-1,D=pn(h)+Ce*(8.6+1.2*et(be,1))+1.7*jn(xe),I=3.4+1.6*et(be,2)+.7*jn(xe*2.1)+.12*jn(De*15+zt),ee=-h+1.7*Ag(xe*.8),Te=.95*dr(jn(De*8.5+zt*1.3))+.12;mt.g.position.set(D,I,ee),mt.g.rotation.set(.5,xe*.6+be,.2*jn(xe)),mt.g.scale.setScalar(1.15),mt.w[0].rotation.z=Te,mt.w[1].rotation.z=os-Te,mt.shade.position.set(D-Nn[0]*I*.6,.07,ee-Nn[2]*I*.6),mt.shade.scale.set(1.5,1,1.5)})}return{root:f,step(Be,De){let Ge=F(Be,De);Me(Be,De),Dt(Be,De),Nc(Ge)},fresh(){L=pe=null,Nc(0)},solids(Be){w.visible&&L&&i.mode!=="title"&&Be(b.x,b.z,1.6,b.y-1.1,b.y+1.1,()=>{b.y=Zs(1.2,b.y-.7)},null),O.visible&&de.forEach((De,Ge)=>Be(De.x,De.z,Ge?.9:1.02,De.y,De.y+(Ge?1.66:2.32)*(1-Rr(De.sq,-.2,.4)),Q,De))},hungry(Be){let De=L&&!L.how&&!m.has(L.b)&&w.visible?L.b:null,Ge=De?(De.at-i.run-v)/Zs(i.speed,4):9;return Ge<Be&&Ge>.12?De:null},feed(Be){L.how="fed",L.t=0,L.wait=Be},mouth(Be){return Be.set(b.x,b.y-.5,b.z)},shift(Be){b.z+=Be},drift(Be){return Lo.forEach((De,Ge)=>{let qe=De.at-i.run;qe<34&&qe>-5&&(Be=i.plan.grub===Ge?Rr(Be,-1,0)*De.dir:De.dir*5.6)}),nl.forEach(De=>{let Ge=De.at-i.run;Ge<24&&Ge>-3&&(Be=0)}),Be},showAll(Be){for(let De of f.children)De.visible=Be},test:{get fly(){return L},get walk(){return pe},bee:w,parts:de,p:b}}}var{min:vl,max:ks,abs:Ts,sin:ei,cos:po,exp:Pg,floor:Ig,atan2:lv,PI:va,random:Gi,hypot:cv}=Math,_l=dn*2+cr,go=(n,e,t)=>n<e?e:n>t?t:n,mo=(n,e,t)=>n+(e-n)*t,Wr=(n,e)=>1-Pg(-n*e),Gr=n=>(n=go(n,0,1),n*n*(3-2*n)),_a=(n=0,e=0,t=0)=>new fe(n,e,t),Lg=2.1;function uv({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:g,next:m,onward:f,met:x}){let _=new At;n.add(_);let T=gt({lump:.42,freq:.55,round:!0}),d=gt({lump:.5,freq:.13,round:!0}),u=(me,Xe,Ie)=>{let $e=new bt(typeof me=="string"?Gt(e[me]):me,Xe);return typeof me=="string"&&($e.name=me),$e.frustumCulled=!1,Ie.add($e),$e},y=new _i(1,1);y.rotateX(-va/2);let v=(me,Xe,Ie,$e=_)=>{let Tt=new Wi(me,Xe,Ie);return Tt.frustumCulled=!1,$e.add(Tt),Tt},w=me=>{let Xe=Ka[me],Ie=12,$e=new _i(Xe*2,Xe*2,Ie,Ie),Tt=Object.keys(Ka).indexOf(me),Rt=$e.attributes.uv;$e.rotateX(-va/2);for(let yt=0;yt<Rt.count;yt++)Rt.setXY(yt,(Tt%4+Rt.getX(yt))/4,(3-Ig(Tt/4)+Rt.getY(yt))/4);let it=u($e,Zn(i,.6),_);return it.position.y=.06,it.renderOrder=-4,it},A=new En,S=new ii,p=new Zi,b=_a(),C=_a(),R=_a(),P=()=>r.mode==="collect",z=(me,Xe)=>{let Ie=ei(me*91.7+Xe*47.3)*9301.7;return Ie-Ig(Ie)},L=(me,Xe,Ie,$e,Tt,Rt,it=0,yt=0,un=0)=>me.setMatrixAt(Xe,A.compose(C.set(Ie,$e,Tt),S.setFromEuler(p.set(it,yt,un)),b.set(Rt,Rt,Rt))),H=44,F=["#46a04a","#7dc84c"].map(me=>v(Gt(ur(e.jungleLeafFar,"jungle",me)),T,H/2)),k=Array.from({length:H},()=>({t:9,life:1}));function M(me,Xe,Ie,$e,Tt,Rt,it=0){for(let yt of k){if(!me)break;if(yt.t<yt.life)continue;me--;let un=Gi()*6.283;Object.assign(yt,{t:0,life:1.1+Gi()*.8,x:Xe+(Gi()-.5)*Tt,y:Ie+(Gi()-.5)*Tt*.6,z:$e+(Gi()-.5)*2,vx:po(un)*Rt,vy:Rt*(.3+Gi()*.7),vz:ei(un)*Rt+it,r:Gi()*6,w:(Gi()-.5)*12,k:.32+Gi()*.3,fall:it?1.5:7})}}function V(me){let Xe=[0,0];k.forEach((Ie,$e)=>{if(Ie.t+=me,Ie.t>=Ie.life)return;Ie.vy-=Ie.fall*me,Ie.vx*=Pg(-.8*me),Ie.x+=Ie.vx*me,Ie.y=ks(.1,Ie.y+Ie.vy*me),Ie.z+=Ie.vz*me,Ie.r+=Ie.w*me;let Tt=$e%2;L(F[Tt],Xe[Tt]++,Ie.x,Ie.y,Ie.z,Ie.k*vl(1,Ie.t*8,(Ie.life-Ie.t)*4),Ie.r,Ie.r*.7,Ie.r*.4)}),F.forEach((Ie,$e)=>{Ie.count=Xe[$e],Ie.visible=Xe[$e]>0,Ie.instanceMatrix.needsUpdate=!0})}let O={p:0,swell:0,wind:0},U=null;function J(me){let Xe=O.p%1;O.p+=me/6.8;let Ie=O.p%1,$e=Ie<.42?Gr(Ie/.42):1-Gr((Ie-.5)/.42),Tt=_l-r.run,Rt=r.mode==="title"?.35:Gr((170-Tt)/95),it=r.mode==="title"?.35:.35+.65*Gr((190-Tt)/150);!(U&&U.big>0)&&xe.wake<.2&&(Ie<Xe&&b0(!0,it),Xe<.5&&Ie>=.5&&b0(!1,it));let yt=U?U.big:0;O.swell+=(yt-O.swell)*Wr(yt>O.swell?3:9,me),O.wind+=((U?U.wind:0)-O.wind)*Wr(U&&U.wind>0?14:3,me),Vt.uHeave.value.set((.75+1.75*$e)*(1-.8*Rt)+1.5*O.swell,0,.0028,O.wind*(1+.13*ei(Vt.uTime.value*11)))}let he=1.12,K=-1.7,X=(me,Xe)=>{let Ie=new At,$e=new At;_.add(Ie),Ie.scale.setScalar(me),Ie.add($e);let Tt=(sn,Ft)=>u(Gt(Xe?Xe(e[sn]):e[sn]),T,Ft),Rt=[Tt("walker",$e)],it=[Tt("walkerFar",$e)],yt=new At;yt.position.set(0,2.9,.93),$e.add(yt);let un=u("walkerEyes",T,yt),qt=u("walkerLids",T,yt),mn=u("walkerLidsFar",T,yt),Ct=[-.5,.5].map(sn=>{let Ft=u("walkerLeg",T,Ie);return Ft.position.x=sn,Ft}),an=[-1,1].map(sn=>{let Ft=new At;return $e.add(Ft),Rt.push(Tt("walkerArm",Ft)),it.push(Tt("walkerArmFar",Ft)),Ft.position.set(sn*.82,2.95,.15),Ft.rotation.y=sn<0?va:0,Ft});return{g:Ie,body:$e,eyes:un,lids:qt,lids2:mn,legs:Ct,arms:an,whole:Rt,rough:it,size:me,shade:w("walker"),up:0,vu:0,eye:0,raise:[0,0]}},de=me=>{let Xe=me.col.slice();for(let Ie=0;Ie<Xe.length;Ie+=4){let[$e,Tt,Rt]=[Xe[Ie],Xe[Ie+1],Xe[Ie+2]];if(Tt>$e*1.15&&Tt>110){let it=go(($e-40)/75,0,1);Xe[Ie]=mo(214,255,it),Xe[Ie+1]=mo(96,146,it),Xe[Ie+2]=mo(190,214,it)}}return{...me,col:Xe}},ge=X(he,null),Pe=X(.52,de),ne=null,We=new At,pe=gt({lump:.5,freq:.62,glow:.1});_.add(We),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([me,Xe,Ie],$e)=>{let Tt=u(s.coin,pe,We);Tt.position.set(me,Xe,Ie),Tt.rotation.z=[0,.35,-.35][$e]});let ye=0;function Q(me,Xe,Ie,$e,Tt,Rt,it,yt,un,qt,mn){me.vu+=(((yt?1:0)-me.up)*150-me.vu*11)*un,me.up+=me.vu*un,me.eye+=((yt?1:0)-me.eye)*Wr(11,un);let Ct=go(me.vu*.035,-.12,.12),an=ei(qt*.9+me.size*9)>.988;me.g.position.set(Xe,$e,Ie),me.g.rotation.y=Tt,me.body.position.y=me.up+.1*Ts(ei(it))*Rt,me.body.rotation.z=.09*ei(it)*Rt+.02*ei(qt*1.1),me.body.scale.set(1-Ct*.5,1+Ct,1-Ct*.5),me.eyes.visible=me.eye>.15&&!an,me.eyes.scale.set(1,ks(.12,me.eye),1),me.lids2.visible=!me.eyes.visible&&me.far,me.lids.visible=!me.eyes.visible&&!me.far;for(let sn of me.whole)sn.visible=!me.far;for(let sn of me.rough)sn.visible=me.far;me.legs.forEach((sn,Ft)=>{let hi=it+Ft*va;sn.position.y=me.up+ks(0,po(hi))*.22*Rt,sn.rotation.x=ei(hi)*.55*Rt,sn.visible=me.up>.05}),me.arms.forEach((sn,Ft)=>{let hi=mn&&mn[0]===(Ft?1:-1)?mn[1]:0;me.raise[Ft]+=(hi-me.raise[Ft])*Wr(12,un),sn.rotation.z=-1.25+.25*ei(it+Ft*va)*Rt+me.raise[Ft]}),me.shade.position.set(Xe,.06,Ie),me.shade.scale.setScalar(me.size*(1-vl(.5,$e*.08)))}function Me(me,Xe){let Ie=r.mode==="title"?null:m(sl,26),$e=!!Ie&&Ts(Ie.at-r.run)<c();for(let Re of[ge,Pe])Re.g.visible=Re.shade.visible=$e;if(!$e){ne=null,ye=0,We.visible=!1;return}if(!ne||ne.g!==Ie){ne={g:Ie,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let Re of[ge,Pe])Re.up=Re.vu=Re.eye=0}let Tt=Ie.dir,Rt=(r.run-Ie.at)*r.f,it=-Rt/ks(r.speed,4),yt=Rt>-54||ne.said;yt&&!ne.said&&(ne.said=!0,yg()),ne.f!==r.f&&!(r.turn>0)&&(ne.f=r.f,Ts(Rt)>7&&(ne.how=null,ne.five=!1));let un=0;ne.how==="bump"?un=go((ne.aside-ne.o)*9,-15,15):ge.up>.8&&(un=r.f<0||Rt>6?ne.o<12.5?2.4:0:Rt<-6.5?go((K-ne.o)/ks(it-.6,.15),0,3.6):0),ne.o+=un*me,ne.stride+=(2+vl(9,Ts(un))*2.2)*me*(Ts(un)>.05?1:0);let qt=Tt*r.o,mn=qt>ne.o+2.3||qt<ne.o-5.6,Ct=f()&&!r.tall&&(!x.has(Ie)||ne.five);ne.calm=ks(0,(ne.calm||0)-me),!ne.how&&Rt>-5&&(ne.how="pass",mn&&Ct&&!ne.five&&o.count("dodge")),!P()&&ne.how==="pass"&&mn&&Ct&&!ne.five&&Rt<-1&&(ne.five=!0,x.add(Ie)),yt&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([Re,ae,Ee])=>{let Oe=qt-(ne.o+Re),Nt=-3.6-ae*r.f-(r.tall?.6:0),vt=Oe<0?-1:1;if(!(Ts(Oe)>=Ee||ne.y>2||Rt<Nt||Rt>2.4)){if(Rt>-1.6){r.o+=Tt*vt*(Ee-Ts(Oe))*Wr(16,me),r.vo*Tt*vt<0&&(r.vo=0);return}ne.calm>0||(ne.calm=.7,ne.how="bump",ne.five=!1,ne.aside=r.f<0?ks(ne.o,qt+8):vl(ne.o-2,qt-4.6),ne.vy=7.5,ge.vu-=7,Pe.vu-=7,o.bump(),M(16,l(Ie.at)+Tt*ne.o,4.6,a(Ie.at)+1.5*r.f,4,4),x.has(Ie)||o.spill(),x.add(Ie),fr(),o.count("bump"))}}),(ne.vy||ne.y>0)&&(ne.vy-=25*me,ne.y+=ne.vy*me,ne.y<=0&&(ne.y=ne.vy=0,ge.vu-=5,Pe.vu-=5,ts())),ne.five&&!ne.done&&Rt>-.8&&(ne.done=!0,o.hand(R),M(9,R.x,R.y,R.z,.8,3.4),_h(),o.treat(We.position,3),o.party(1.1),o.count("five"),ge.vu+=6,Pe.vu+=7),ge.far=Pe.far=Ts(Rt)>58;let an=go(Ts(un),0,1),sn=Gr((Rt+26)/16)*(Rt<5?1:0),Ft=Tt*mo(.95,.12,sn)*(an||sn?1:.3),hi=yt&&ge.up>.6&&Rt<1.6&&!r.tall&&f()&&ne.how!=="bump",oi=hi?[Tt,ne.five&&Rt>-3.4?.36:1.15+.12*ei(Xe*8)]:Rt>0&&Rt<14?[Tt,1.7+.35*ei(Xe*9)]:null,Gn=l(Ie.at)+Tt*ne.o,mi=a(Ie.at);Q(ge,Gn,mi,ne.y,Ft,an,ne.stride,yt,me,Xe,oi);let In=hi&&!ne.done&&(ne.five||!x.has(Ie));if(ye+=((In?1:0)-ye)*Wr(In?9:30,me),We.visible=ye>.03,We.visible){let Re=ge.arms[Tt>0?1:0];Re.updateWorldMatrix(!0,!1),Re.localToWorld(We.position.set(2,1.25,0)),We.position.y+=.35,We.position.z+=.65,We.rotation.set(0,.5*ei(Xe*2.2),.05*ei(Xe*3)),We.scale.setScalar(1.5*ye)}let N=ne.o-3.5,se=ne.o>-10.9?an:0;Q(Pe,l(Ie.at)+Tt*N,mi+1.1,ne.y*.8+.22*Ts(ei(ne.stride*1.9))*se,Ft,se,ne.stride*1.9,yt&&Rt>-48,me,Xe+1,Rt>-20&&Rt<14?[Tt,1.6+.4*ei(Xe*11)]:null)}let Ve=me=>{me.vu-=7,M(5,me.g.position.x,4.6*me.size,me.g.position.z+1,3*me.size,3)},ct=Array.from({length:9},()=>({x:0,y:0,z:0})),_e=[_a(),_a(),_a(),_a()],Qe=new At;_.add(Qe),u("crocTail",gt({lump:.5,freq:.3,round:!0,neck:_e}),Qe);let et=9,Dt=v(y,Zn(t,.62),et);Dt.renderOrder=-3;let Be=17.5,De=null,Ge=_a();function qe(me,Xe){let Ie=r.mode==="title"?null:m(rl,26),$e=!!Ie&&Ts(Ie.at-r.run)<c();if(Qe.visible=Dt.visible=$e,!$e){De=null;return}(!De||De.q!==Ie)&&(De={q:Ie,how:null,phi:1.1,h:1.2,jump:!1,n:0});let Tt=Ie.side,Rt=(r.run-Ie.at)*r.f,it=-Rt/ks(r.speed,4),yt=f()&&!De.how&&!x.has(Ie),un=.55,qt=17.8;De.jump&&yt&&o.hang(it);let mn=(De.how?-1:1)*(1.1+.1*ei(Xe*1.3)),Ct=1.1+.45*ei(Xe*1.9),an=4,sn=3.2,Ft=Tt*r.o>-1.7;if(yt&&it<3.6&&it>un){let mi=(3.6-it)*2.75;mn=1-.42*(.5-.5*po(mi)),Ct=5+.5*ei(mi),sn=6.4,an=7;let In=Ig(mi/va);In>De.n&&(De.n=In,In%2&&S0(.5))}else if((yt||De.how)&&it<=un&&it>-un){De.sung||(De.sung=!0,S0(1));let mi=(un-it)/(2*un);mn=mo(1,-1,Gr(mi)),Ct=mo(4.4,r.tall?.9:P()&&(Ft||De.jump)?2.75:1.35,Gr(mi*2.6)),sn=4.6,an=40}yt&&r.tall&&it<.36&&(De.leap||(De.leap=!0,o.hop(6.6))),yt&&it<.03&&(x.add(Ie),r.tall?De.how="over":De.jump?(De.how="over",o.mateHead(R),o.treat(R.setY(R.y-1),3),o.party(1.2),o.count("over")):Ft?(De.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,hs(),Bo(),o.count("swish")):(De.how="miss",o.count("missed")));let hi=Wr(an,me);De.phi+=(mn-De.phi)*hi,De.h+=(Ct-De.h)*hi,De.arch=(De.arch??sn)+(sn-(De.arch??sn))*Wr(an,me);let oi=De.phi,Gn=.1*ei(Xe*2.1);Qe.position.set(l(Ie.at)+Tt*Be,0,a(Ie.at)),Qe.rotation.y=Tt*va/2,_e[0].set(0,-.2,0),_e[1].set(Tt*ei(oi*.35)*qt*.3,De.arch,-po(oi*.35)*qt*.3),_e[2].set(Tt*ei(oi*.75+Gn)*qt*.72,De.arch*.75+De.h*.4,-po(oi*.75+Gn)*qt*.72),_e[3].set(Tt*ei(oi)*qt,De.h,-po(oi)*qt);for(let mi=0;mi<et;mi++){let In=(mi+.5)/et,N=1-In,se=ct[mi];Ge.set(0,0,0).addScaledVector(_e[0],N*N*N).addScaledVector(_e[1],3*N*N*In).addScaledVector(_e[2],3*N*In*In).addScaledVector(_e[3],In*In*In);let Re=Qe.position.x+Tt*Ge.z,ae=Qe.position.z-Tt*Ge.x,Ee=Ge.y/Nn[1],Oe=mo(4.2,2,In)*(1+Ge.y*.05);se.x=Re,se.y=Ge.y,se.z=ae,Dt.setMatrixAt(mi,A.compose(C.set(Re-Nn[0]*Ee*.6,.075,ae-Nn[2]*Ee*.6),S.identity(),b.set(Oe,1,Oe)))}Dt.instanceMatrix.needsUpdate=!0}let Y=new At;_.add(Y);let mt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([me,Xe,Ie])=>{let $e=u("curl",gt({lump:.4,freq:.6,round:!0,glow:.16}),Y);return $e.position.set(me,Xe,0),$e.scale.setScalar(Ie),$e}),zt=u(y,Zn(t,.7),_);zt.renderOrder=-3,zt.position.y=.07;let wt=u(s.hatBush,T,_),be={t:9};function h(me,Xe){let Ie=r.mode==="title"?null:m(th,24);if(wt.visible=be.t<2,wt.visible){let qt=be.t+=me,mn=vl(1,qt/1.7);wt.position.set(be.x+be.s*4.5*mn,be.y+5.5*qt-2.2*qt*qt,be.z+(4+9*qt)*qt),wt.rotation.set(qt*5,qt*7,qt*3),wt.scale.setScalar(vl(1,(2-qt)*4))}if(!Ie||Ts(Ie.at-r.run)>110){U=null,Y.visible=zt.visible=!1;return}(!U||U.q!==Ie)&&(U={q:Ie,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let $e=U,Tt=(Ie.at-r.run)/ks(r.speed,4);if(f()&&!$e.how&&!x.has(Ie)){for(let[qt,mn,Ct]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])Tt<mn&&$e.n<qt&&($e.n=qt,$e.big=Ct,$e.wind=-.35*qt,gg(qt));Tt<1.55&&$e.n===3&&($e.n=4,$e.big=0,$e.wind=1.5,$e.t=0,r.quake=1,xg(),dt.wake=3,$e.lock=go(r.o+r.vo*.15,-6,6)),$e.n<4&&$e.n>1&&Gi()<me*9*$e.n&&M(1,l(r.run+8)+(Gi()-.5)*22,2+Gi()*4,a(r.run+4+Gi()*16),1,.6,-13),$e.n===4&&Tt<.02&&($e.how=r.tall?"pass":Ts(r.o-$e.lock)>2.7?"miss":$e.held?"held":"blown",x.add(Ie),$e.how==="held"?(o.mateHead(R),o.treat(R.setY(R.y+.8),3),o.party(1.2),fr(),o.count("held")):$e.how==="blown"?(o.mateHead(R),r.shock=1.4,o.slow(5,.9),M(8,R.x,R.y,R.z,2,3),ho(),r.hat?(wt.geometry=s[r.hat],Object.assign(be,{t:0,x:R.x,y:R.y,z:R.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!$e.how&&$e.n<4&&($e.n=0,$e.big=$e.wind=0);if($e.n===4&&($e.t+=me,$e.wind=1.5*Pg(-ks(0,$e.t-.9)*2.4),$e.t<1.5)){for(let qt=0;qt<2;qt++)if(Gi()<.55){let mn=34+Gi()*14;M(1,l(r.run+mn)+(Gi()-.5)*26,1+Gi()*5,a(r.run+mn),1,1.2,30+Gi()*10)}}let it=$e.n===4?$e.how?$e.t0=($e.t0??0)-me*34:Tt*(ks(r.speed,4)+24):99;if(Y.visible=zt.visible=$e.n===4&&it>-22&&it<60&&$e.lock!==null,!Y.visible)return;let yt=r.run+it,un=vl(1,$e.t*5);Y.position.set(l(yt)+$e.lock,1.75+.15*ei(Xe*17),a(yt)),Y.scale.setScalar(1.25*un),mt.forEach((qt,mn)=>{qt.rotation.z=-Xe*(9+mn*2)+mn}),zt.position.x=Y.position.x,zt.position.z=Y.position.z,zt.scale.set(5*un,1,3.4*un),Gi()<me*26&&M(1,Y.position.x,1.6,Y.position.z,3,2,20)}let xe={wake:0,look:[0,0],lids:[.42,.42]},Ce=new At;_.add(Ce);let D=u("crocFace",d,Ce),I=u("crocFaceFar",d,Ce),ee=w("crocFace"),Te=.46,ue=gt({lump:.18,freq:.3,round:!0,glow:.06}),Ae=["crocEye","crocLid","crocEyeFar","crocLidFar"].map(me=>Gt(e[me])),Fe=[-5.1,5.1].map(me=>{let Xe=new At;Xe.position.set(me,6.7,-4.6),Ce.add(Xe);let Ie=u("crocEye",ue,Xe),$e=u("crocLid",d,Xe);return Ie.rotation.order="YXZ",{g:Xe,ball:Ie,lid:$e,open:0,v:0}}),G=v(Gt(e.zed),gt({lump:.4,freq:.6,round:!0,glow:.22}),3);function Ne(me,Xe){let Ie=_l-r.run,$e=r.mode!=="title"&&Ie<c();if(Ce.visible=ee.visible=G.visible=$e,!$e){xe.wake=0;return}let Tt=l(_l),Rt=a(_l)-Xm,it=r.chestT||0,yt=r.stage;D.visible=Ie<90,I.visible=!D.visible;for(let Ct of Fe)Ct.ball.geometry=Ae[D.visible?0:2],Ct.lid.geometry=Ae[D.visible?1:3];Ce.position.set(Tt,0,Rt),ee.position.set(Tt,.06,Rt),Ce.scale.set(1,1+.018*ei(O.p*2*va-.6),1);let un=0,qt=0;if(yt==="go")un=Ie<46&&Ie>27?.34:0;else if(yt==="chest")un=it>2&&it%4>2.9?.3:0;else if(yt==="open")un=it<.8?0:1,it>2.05&&it<2.4&&(un=0),it>.8&&it<.8+me*1.5&&gl(),it>2.05&&it<2.05+me*1.5&&w0();else if(yt==="end"){let Ct=(it+.6)%5;un=Ct>4.4&&Ct<4.7?0:.85,Ct>4.4&&Ct-me<=4.4&&w0()}else yt==="leap"&&(un=it<2.7?1:0,qt=it<2.6?1:0);let mn=yt==="open"?it>.7:yt==="end"||yt==="leap"&&it<2.7;xe.wake+=((mn?1:0)-xe.wake)*Wr(5,me),yt==="open"&&it>.6&&!xe.told&&(xe.told=!0,dt.wake=6),yt==="go"&&(xe.told=!1),R.set(l(r.run)+r.o,1.6,a(r.run)),Fe.forEach((Ct,an)=>{let sn=an?un:qt;Ct.v+=((sn-Ct.open)*190-Ct.v*22)*me,Ct.open+=Ct.v*me,Ct.lid.rotation.x=mo(Te,-.72,go(Ct.open,0,1.1));let Ft=R.x-(Tt+Ct.g.position.x),hi=R.y-6.7,oi=R.z-(Rt-4.6),Gn=go(lv(Ft,oi),-.45,.45),mi=go(-lv(hi,cv(Ft,oi)),-.2,.26),In=Wr(6,me);Ct.ball.rotation.y+=(Gn-Ct.ball.rotation.y)*In,Ct.ball.rotation.x+=(mi-Ct.ball.rotation.x)*In});for(let Ct=0;Ct<3;Ct++){let an=(Xe/5.4+Ct/3)%1,sn=Gr(an*5)*Gr((1-an)*4)*(1-xe.wake)*(.8+1.7*an);L(G,Ct,Tt+8.6+3.2*an+.7*ei(an*9+Ct),9.4+9*an,Rt-3+2*an,sn,0,.25*ei(Xe+Ct),.22*ei(Xe*1.4+Ct*2))}G.instanceMatrix.needsUpdate=!0}let Je=gt({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),dt={wake:0,next:9,flick:0},Z=new At;_.add(Z);let ze=["moonCat","moonShut","moonOpen","moonTail"].map(me=>{let Xe=u(me,Je,Z);return Xe.renderOrder=-9.5,Xe}),[,tt,at,St]=ze;St.position.set(2.7,-4,-.6);let pt=[.05,.088,4.9],Kt=[-1.925,.034,3.3];Z.rotation.order="YXZ";function je(me,Xe){Z.visible=Vt.uStorm.value<.3&&!Vt.uMist.value,Vt.uMoon.value=Z.visible?1:0;let[Ie,$e,Tt]=r.mode==="title"?Kt:pt;R.set(ei(Ie)*po($e),ei($e),-po(Ie)*po($e)),Vt.uSunDir.value.copy(R),Z.position.copy(g.position).addScaledVector(R,300),Z.rotation.set($e,-Ie,0),Z.scale.setScalar(Tt),dt.wake=ks(0,dt.wake-me),(dt.next-=me)<0&&(dt.next=13+Gi()*10,dt.wake=ks(dt.wake,1.8));let Rt=dt.wake>0;dt.flick+=((Rt?1:0)-dt.flick)*Wr(4,me),at.visible=Rt,tt.visible=!Rt,St.rotation.z=.16*dt.flick*ei(Xe*2.6)}let cn=24,Ut=3.4,xt=v(Gt(e.crumbFar),gt({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),cn);function fn(me){if(xt.visible=Vt.uWet.value===0,!xt.visible)return;let Xe=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/Ut);for(let Ie=0;Ie<cn;Ie++){let $e=Xe+((Ie-Xe)%cn+cn)%cn,Tt=($e%141+141)%141,Rt=$e*Ut,it=me*(.5+.3*z(Tt,3))+Tt,yt=pn(Rt)+(Tt%2?1:-1)*(6.4+5*z(Tt,1))+1.3*ei(it),un=Gr((Ts(Rt-r.s)<72?72-Ts(Rt-r.s):0)/14)*Gr((cv(yt-g.position.x,-Rt-g.position.z)-4)/4);L(xt,Ie,yt,1.2+2.6*z(Tt,2)+.6*ei(it*1.7),-Rt+1.2*po(it*.9),(.2+.09*ei(me*2.2+Tt*2))*un)}xt.instanceMatrix.needsUpdate=!0}function bn(){if(!f()||r.stage!=="go"||!P()||r.tall)return null;let me=ks(r.speed,4);if(De&&!De.how&&!De.jump&&!x.has(De.q)&&Qe.visible){let Xe=(De.q.at-r.run)/me;if(Xe<1.7&&Xe>.08&&De.q.side*r.o>-2.4)return{kind:"jump",tb:Xe}}if(U&&!U.how&&!U.held&&!x.has(U.q)&&U.n>2)return{kind:"hold"};if(ne&&!ne.how&&!ne.five&&!x.has(ne.g)){let Xe=r.run-ne.g.at,Ie=-Xe/me;if(Ie<2.2&&Ie>.1&&ne.g.dir*r.o>ne.o+2.3)return{kind:"five"}}return null}function jt(){let me=bn();return me?(o.count("fed"),me.kind==="jump"?(De.jump=!0,o.leap(ks(0,me.tb-.45)),"jump"):me.kind==="hold"?(U.held=!0,ya(),"hold"):(ne.five=!0,x.add(ne.g),yh(),"five")):!1}return{root:_,step(me,Xe){J(me),Me(me,Xe),qe(me,Xe),h(me,Xe),Ne(me,Xe),je(me,Xe),fn(Xe),V(me)},fresh(){ne=De=U=null,be.t=9,wt.visible=!1;for(let me of k)me.t=9;for(let me of Fe)me.open=me.v=0;xe.wake=0,dt.wake=0,O.swell=O.wind=0,_.visible=r.place===2,r.place!==2&&(Vt.uHeave.value.set(0,0,0,0),Vt.uSunDir.value.copy(Xu),Vt.uMoon.value=0)},solids(me){if(ne)for(let Xe of[ge,Pe])Xe.up>.3&&me(Xe.g.position.x,Xe.g.position.z,Xe===ge?1.28:.72,Xe.g.position.y,Xe.g.position.y+5.6*Xe.size,Ve,Xe,!0);if(Ce.visible&&_l-r.run<40)for(let Xe of[-5,-2.5,0,2.5,5])me(l(_l-1.3)+Xe,a(_l-1.3),2.2,0,3.2,null,null,!0)},whip(me){if(!De||De.how&&Ts(De.phi)>.98)return null;for(let Xe=1;Xe<et;Xe++){let Ie=ct[Xe-1],$e=ct[Xe];if((Ie.x-me)*($e.x-me)>0)continue;let Tt=(me-Ie.x)/($e.x-Ie.x||1);return{z:mo(Ie.z,$e.z,Tt),y:mo(Ie.y,$e.y,Tt)}}return null},shift(me){for(let Xe of k)Xe.z+=me;be.z+=me},meal:bn,press:jt,get five(){let me=bn();return me&&me.kind==="five"||ne&&ne.five&&r.run-ne.g.at<.8?-ne.g.dir:0},get holding(){return!!U&&U.held&&!U.how},drift(me){return sl.forEach(Xe=>{let Ie=Xe.at-r.run;Ie<36&&Ie>-5&&(me=Xe.dir*1.5)}),rl.forEach(Xe=>{let Ie=Xe.at-r.run;Ie<32&&Ie>-4&&(me=Xe.side*1.2)}),th.forEach(Xe=>{let Ie=Xe.at-r.run;Ie<30&&Ie>-4&&(me=0)}),me},coinAt(me){let Xe=sl.find($e=>me>$e.at-28&&me<$e.at+10);if(Xe)return Xe.dir*3.6;let Ie=rl.find($e=>me>$e.at-28&&me<$e.at+9);return Ie?-Ie.side*3.6:0},showAll(me){for(let Xe of _.children)Xe.visible=me;me&&(_.visible=at.visible=tt.visible=!0)},test:{get walk(){return ne},get lash(){return De},get blow(){return U},face:xe,moon:dt,mum:ge,kid:Pe,tail:Qe,head:Ce,eyes:Fe,cat:Z,lungs:O,leaves:k,puff:Y,hat:wt}}}var{min:fs,max:pr,abs:hn,sin:ln,cos:qi,exp:Ma,floor:Dg,atan2:ba,PI:Ti,random:xi,hypot:Ng}=Math,Sa=2*Ti,s3=dn*2+cr,mr=(n,e,t)=>n<e?e:n>t?t:n,Ug=(n,e,t)=>n+(e-n)*t,wa=(n,e)=>1-Ma(-n*e),Vo=n=>(n=mr(n,0,1),n*n*(3-2*n)),zc=(n=0,e=0,t=0)=>new fe(n,e,t),hv=1.12;function fv({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:g,onward:m,met:f}){let x=new At;n.add(x),x.visible=!1;let _=gt({lump:.42,freq:.55,round:!0}),T=gt({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),d=gt({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),u=gt({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),y=gt({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),v=(q,oe,j=x)=>{let le=new bt(typeof q=="string"?Gt(e[q]):q,oe);return typeof q=="string"&&(le.name=q),le.frustumCulled=!1,j.add(le),le},w=[],A=q=>(q.geometry.boundingSphere.radius+=18,w.push(q),q),S=(q=x)=>{let oe=new At;return q.add(oe),oe},p=new _i(1,1);p.rotateX(-Ti/2);let b=(q,oe,j)=>{let le=new Wi(typeof q=="string"?Gt(e[q]):q,oe,j);return le.frustumCulled=!1,le.instanceMatrix.setUsage(Ja),x.add(le),le},C=Object.keys(ja),R=Math.max(4,Math.ceil(C.length/4)),P=(q,oe=1)=>{let j=ja[q]*oe,le=12,Ke=new _i(j*2,j*2,le,le),nt=C.indexOf(q),Et=Ke.attributes.uv;Ke.rotateX(-Ti/2);for(let rn=0;rn<Et.count;rn++)Et.setXY(rn,(nt%4+Et.getX(rn))/4,(R-1-Dg(nt/4)+Et.getY(rn))/R);let He=v(Ke,Zn(i,.6));return He.position.y=.06,He.renderOrder=-4,He},z=new En,L=new ii,H=new Zi(0,0,0,"YXZ"),F=zc(),k=zc(),M=zc(),V=()=>r.mode==="collect",O=(q,oe)=>{let j=ln(q*91.7+oe*47.3)*9301.7;return j-Dg(j)},U=(q,oe,j,le,Ke,nt,Et=nt,He=nt,rn=0,Sn=0,Mn=0)=>q.setMatrixAt(oe,z.compose(k.set(j,le,Ke),L.setFromEuler(H.set(rn,Sn,Mn)),F.set(nt,Et,He))),J=q=>q.lane&&ft.on?Qa(q.at,q.lane):l(q.at),he=q=>!q.lane||q.lane===ft.lane,K=()=>r.mode!=="title",X=()=>r.tall&&r.car!=="dino",de=(q,oe)=>{let j=q.filter(he);return r.back?j.findLast(le=>le.at<r.run+oe):j.find(le=>r.run<le.at+oe)},ge=q=>q.reduce((oe,j)=>!oe||hn(j.at-r.run)<hn(oe.at-r.run)?j:oe,null),Pe=()=>pr(r.speed,4),ne=q=>K()&&hn(q-r.run)<c(),We=60,pe=b("woolTuft",_,We),ye=Array.from({length:We},()=>({t:9,life:1}));function Q(q,oe,j,le,Ke,nt,Et=0){for(let He of ye){if(!q)break;if(He.t<He.life)continue;q--;let rn=xi()*Sa;Object.assign(He,{t:0,life:1.3+xi()*1,x:oe+(xi()-.5)*Ke,y:j+(xi()-.5)*Ke*.5,z:le+(xi()-.5)*Ke,vx:qi(rn)*nt,vy:nt*(.3+xi()*.7),vz:ln(rn)*nt+Et,r:xi()*6,w:(xi()-.5)*7,k:.5+xi()*.55})}}function Me(q){let oe=0;for(let j of ye)j.t+=q,!(j.t>=j.life)&&(j.vy-=5*q,j.vx*=Ma(-.9*q),j.x+=j.vx*q,j.y=pr(.15,j.y+j.vy*q),j.z+=j.vz*q,j.r+=j.w*q,U(pe,oe++,j.x,j.y,j.z,j.k*fs(1,j.t*8,(j.life-j.t)*4,pr(0,Ng(j.x-g.position.x,j.z-g.position.z)-1.5)/4),void 0,void 0,j.r,j.r*.7,j.r*.4));pe.count=oe,pe.visible=oe>0,pe.instanceMatrix.needsUpdate=!0}let Ve=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([q,oe])=>Object.assign(b(q,_,oe),{name:"sheep"})),ct=b(p,Zn(t,.62),60),_e=[0,0,0,0],Qe=0;ct.renderOrder=-3;let et=(q,oe,j,le,{pitch:Ke=0,k:nt=1,squash:Et=0,fine:He=!1,top:rn=0}={})=>{let Sn=Ng(q-g.position.x,j-g.position.z),Mn=He?0:Sn<36?1:Sn<105?2:3,Mt=Ve[Mn];if(_e[Mn]<Mt.instanceMatrix.count&&U(Mt,_e[Mn]++,q,oe,j,nt*(1+Et*.5),nt*(1-Et),nt*(1+Et*.5),Ke,le),rn||Qe>=60||Sn>170)return;let Xt=pr(0,oe)/Nn[1]*.7,wn=(2.5+oe*.12)*nt;U(ct,Qe++,q-Nn[0]*Xt,.05,j-Nn[2]*Xt,wn,1,wn)},Dt=19,Be={said:0,next:0,moo:8};function De(q,oe){Be.next-=q,Be.moo-=q,Be.moo<0&&K()&&(Be.moo=14+xi()*14,Oc(.9+xi()*.25,.35+xi()*.3));let j=K()?r.run:r.s,le=K()&&!r.back?24:150,Ke=Math.ceil((j-(r.back?280:le))/Dt),nt=Dg((j+(r.back?24:K()?285:60))/Dt);for(let Et=Ke;Et<=nt&&Et<Ke+24;Et++){let He=Et*Dt+6*O(Et,1),rn=ft.on?Jn(He):0,Sn=rn?Et%2?1:-1:0,Mn=Sn&&rn<26?Sn:O(Et,2)<.5?-1:1,Mt=Sn*rn+Mn*(10.3+.7*O(Et,3));if(O(Et,5)<.22||h0(He,Mt)||K()&&He>s3-20)continue;let Xt=si(He)+Mt,wn=K()?a(He):-He,Tn=He-j,ke=hn(Tn)<24&&(!Sn||Sn===ft.lane||!ft.lane),Xn=ke?Vo((24-hn(Tn))/8):0,Dn=oe*8.5+Et*2,Ii=hn(ln(Dn))*Xn*.95,$i=ba(-(l(r.run)+r.o-Xt),-(-r.s-wn)),Hs=O(Et,4)*Sa;et(Xt,Ii,wn,Hs+ba(ln($i-Hs),qi($i-Hs))*Xn,{k:1.08,pitch:.16*qi(Dn)*Xn,squash:.1*Xn*(hn(ln(Dn))<.25?1:-.4)}),ke&&Be.said!==Et&&Be.next<0&&Tn<16&&K()&&(Be.said=Et,Be.next=6+xi()*6,Js(.9+.35*O(Et,6),.5))}}let Ge=A(v("welcome",T)),qe=P("welcome"),Y=A(v("signpost",T)),mt=P("signpost",1.25);Y.scale.setScalar(1.25);function zt(q){if(Ge.visible=qe.visible=ne(Hr),Ge.visible){let oe=si(Hr),j=a(Hr),le=Vo((26-hn(Hr-r.run))/10);Ge.position.set(oe,0,j),qe.position.set(oe,.06,j),[[-4.6,.5],[5.2,-.4]].forEach(([Ke,nt],Et)=>{let He=q*8+Et*1.7;et(oe+Ke,11.46+hn(ln(He))*.6*le,j,Ti+nt,{k:.95,pitch:.12*qi(He)*le,top:1})})}Y.visible=mt.visible=ne(al),Y.visible&&(Y.position.set(si(al),0,a(al)),mt.position.set(si(al),.06,a(al)))}let wt=["shed","shedFar","shedDot"].map(q=>{let oe=A(v(q,T));return oe.scale.setScalar(hv),oe}),be=P("shed",hv),h={cut:!1,done:!1};function xe(q){let oe=rs-r.run,j=ne(rs),le=hn(oe)<62?0:hn(oe)<150?1:2;wt.forEach((Ke,nt)=>{Ke.visible=j&&nt===le,Ke.position.set(si(rs),0,a(rs))}),be.visible=j,be.position.set(si(rs),.06,a(rs)),!(!j||!m())&&(!h.cut&&oe<11&&oe>0&&(h.cut=!0,Mg()),h.cut&&!h.done&&oe>-8&&xi()<q*26&&Q(1,l(r.run)+r.o+(xi()-.5)*3,1.2+xi()*2.4,a(r.run+2),1,2.4),!h.done&&oe<.5&&oe>-20&&(h.done=!0,X()||(o.wool(!0),o.party(1.5),o.count("woolly")),Q(24,l(r.run)+r.o,2,a(r.run),2.6,4.4,-r.speed*.6),Js(.75,1)))}let Ce=8,D=1.15,I=null,ee=0;function Te(q,oe){let j=K()?de(ll,26)||ge(ll):null;if(!j||!ft.on||hn(j.at-r.run)>c()){I=null;return}(!I||I.q!==j)&&(I={q:j,how:null,wait:0,said:!1,crew:Array.from({length:Ce},(He,rn)=>({i:rn,run:j.at-11+rn*3.1,o:-10.6-2.4*O(rn,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let le=he(j)&&ft.lane&&m()&&!f.has(j),Ke=j.at-r.run;le&&Ke<74&&!I.said&&(I.said=!0,Js(.8,.9),Js(1.1,.7,.25)),le&&!I.how&&(!V()&&Ke<30?Ae():r.speed<1.2&&Ke<22&&(I.wait+=q,I.wait>3.2&&(I.how="shoo",f.add(j),bh(),o.count("shoo")))),I.how==="leap"&&Ke<-16&&f.add(j),le&&(o.mateHead(M),I.top=fs(I.top??9,M.y));let nt=r.tall?7.6:mr(((I.top??3)+1.3)/.88,5,7.6),Et=fs(-6.3,r.o-5.2);for(let He of I.crew){let rn=J(j)-si(j.at),Sn=()=>si(He.run)+j.lane*Jn(He.run)+He.o,Mn=a(He.run),Mt=He.o,Xt=5.2,wn=0,Tn=0,ke=Ti/2*.2*(He.i%3-1),Xn=0;if(He.t>=0){He.t+=q/D;let Dn=fs(1,He.t);Dn<.62&&(He.mid+=mr(r.o-He.mid,-8*q,8*q),He.to=2*He.mid-He.from),He.o=Ug(He.from,He.to,Dn),He.y=nt*4*Dn*(1-Dn),wn=.75*(.5-Dn),ke=-Ti/2,Tn=-.1,!He.paid&&Dn>.5&&(He.paid=!0,He.i%2&&o.treat(M.set(Sn(),He.y,Mn),1)),Dn>=1&&(He.t=-1,He.y=0,He.done=!0,He.land=0,ts())}else{if(I.how==="leap"&&!He.done){Mt=Et,Xt=13;let Ii=le&&He.run-r.run<Pe()*D*.5+3.6&&He.run>r.run-3;Ii&&r.o-He.o<4.4?He.done=He.stay=!0:Ii&&(He.t=0,He.from=He.o,He.mid=r.o,He.to=2*r.o-He.o,xl(),Js(.9+He.i*.07,.6),o.count("leaps"))}else I.how==="shoo"?(Mt=9.2+2*O(He.i,2),Xt=6):He.stay?(Mt=fs(He.o,Et-.4),Xt=13):He.done?(Mt=pr(He.o,8.4+2*O(He.i,2)),Xt=3):le&&Ke<66&&(Mt=(He.i%3-1)*2.7+.8*O(He.i,3));let Dn=mr((Mt-He.o)*6,-Xt,Xt);He.o+=Dn*q,Xn=fs(1,hn(Dn)/2),Xn>.2?ke=Dn>0?-Ti/2:Ti/2:He.done?ke=-Ti/2+1.2*O(He.i,4):ke=Ti+.5*ln(He.i*2),He.y=hn(ln(oe*11+He.i))*.42*Xn,wn=.1*ln(oe*11+He.i)*Xn,He.land=(He.land??9)+q,He.land<.5&&(Tn=.22*Ma(-He.land*8)*qi(He.land*24))}{let Dn=He.run-r.run,Ii=He.o-r.o;if(j.lane===ft.lane&&Dn>-r.reach[1]-.6&&Dn<r.reach[0]+.8&&He.y<(I.top??3)+.5&&hn(Ii)<1.95){let $i=(Ii<0?-1.95:1.95)-Ii;He.o+=$i,He.t>=0&&(He.from+=$i,He.to+=$i,He.mid+=$i)}}He.yaw+=ba(ln(ke-He.yaw),qi(ke-He.yaw))*wa(12,q),et(Sn(),He.y,Mn,He.yaw,{pitch:wn,squash:Tn,fine:He.t>=0||hn(He.run-r.run)<9&&I.how==="leap",k:1.12})}}let ue=q=>{q.t>=0||(q.land=0),Js(1.2,.5)},Ae=()=>{I.how="leap",vg(),o.party(.9),o.count("whistle")},Fe=[0,1].map(()=>{let q=S(),oe=S(q),j=v("rooLegs",_,oe),le=v("rooTail",_,oe);v("rooBody",_,oe),j.position.set(0,1.1,.18),le.position.set(0,.95,.62),q.rotation.order="YXZ";let Ke=v(p,Zn(t,.66));return Ke.renderOrder=-3,{g:q,body:oe,legs:j,tail:le,sh:Ke,q:null}}),G=.56,Ne=[],Je=(q,oe)=>{q.how==="over"||q.how==="away"||(q.how="over",q.hop=.02,q.dir=q.g.position.x<oe?-1:1)},dt=()=>{Ne=Yy.filter(()=>xi()<.38).map(q=>({...q,side:xi()<.5?-1:1,early:1.75+xi()*.75,stops:xi()<.4}))};function Z(q,oe){let j=K()?Ne.filter(le=>ft.on&&hn(le.at-r.run)<c()&&(le.at>r.run-40||r.back)).sort((le,Ke)=>hn(le.at-r.run)-hn(Ke.at-r.run)).slice(0,2):[];for(let le of Fe)if(!j.includes(le.q)){let Ke=j.find(nt=>!Fe.some(Et=>Et.q===nt));le.q=null,Ke&&Object.assign(le,{q:Ke,o:Ke.side*11.4,y:0,k:0,how:null,wait:0,yaw:-Ke.side*.6,hop:0,land:9,calm:0})}for(let le of Fe){if(le.g.visible=le.sh.visible=!!le.q,!le.q)continue;let Ke=le.q,nt=Ke.at-r.run,Et=nt/Pe(),He=he(Ke)&&m()&&!f.has(Ke)&&(Ke.lane?!!ft.lane:!0),rn=0,Sn=.95,Mn=-Ke.side*.6+.3*ln(oe*.7);He&&!le.how&&Et<Ke.early&&nt>3&&(le.how="go",hs()),He&&le.how==="go"&&Ke.stops&&!le.stopped&&hn(le.o)<1.4&&le.hop===0&&nt>2&&(le.stopped=!0,le.how="stare"),le.how==="stare"&&(le.wait+=q,(le.wait>1.5||nt<-4)&&(le.how="go")),le.how&&(le.calm-=q,nt<-10&&f.add(Ke)),le.how==="go"?rn=6.4:le.how==="away"?(rn=8.6,Sn=1.7):le.how==="over"&&(rn=9.5,Sn=4.2);let Mt=le.dir||-Ke.side,Xt=le.o*Mt>13.5;if(rn&&!Xt){let Hs=le.how==="over"?.95:le.how==="away"?.72:G;le.hop+=q/Hs,le.o+=Mt*rn*q,le.y=Sn*4*le.hop*(1-le.hop),Mn=Mt>0?-Ti/2:Ti/2,le.hop>=1&&(le.hop=0,le.y=0,le.land=0,hn(nt)<40&&xl(),le.how!=="go"&&(le.how="away"))}else le.hop>0?(le.hop=fs(1,le.hop+q/G),le.y=Sn*4*le.hop*(1-le.hop),le.hop>=1&&(le.hop=0,le.land=0)):(le.y=0,le.how==="stare"?Mn=Ti:Xt&&(Mn=Mt>0?-2.4:2.4));let wn=le.o-r.o;He&&le.how&&le.how!=="away"&&le.how!=="over"&&!r.tall&&le.y<2&&nt>.5&&nt<4.4&&hn(wn)<1.95?(f.add(Ke),le.how="over",le.hop=.02,le.dir=wn<0?-1:1,o.bump(),o.spill(),fr(.4),o.count("roo")):He&&le.how&&nt<.4&&(f.add(Ke),o.count("rooPast")),le.land+=q,le.yaw+=ba(ln(Mn-le.yaw),qi(Mn-le.yaw))*wa(10,q);let Tn=le.hop,ke=Tn>0?ln(Tn*Ti):0,Xn=.16*Ma(-le.land*7)*qi(le.land*22),Dn=J(Ke)+le.o,Ii=a(Ke.at);le.g.position.set(Dn,le.y,Ii),le.g.rotation.y=le.yaw,le.g.scale.set(1+Xn*.5,1-Xn,1+Xn*.5),le.body.rotation.x=-.42*ke+.03*ln(oe*1.7),le.legs.rotation.x=Tn>0?(Tn<.6?-1*ln(Tn/.6*Ti*.5):Ug(-1,.45,(Tn-.6)/.4))+.42*ke:0,le.tail.rotation.x=Tn>0?-.45*ke+.42*ke:0;let $i=le.y/Nn[1]*.7;le.sh.position.set(Dn-Nn[0]*$i,.06,Ii-Nn[2]*$i),le.sh.scale.set(2.9+le.y*.2,1,2.9+le.y*.2)}}let ze=()=>ft.lane||1,tt=[],at=["bale","baleFar"].map(q=>{let oe=Gt(e[q]);return oe.computeBoundingBox(),tt.push(oe.boundingBox.max.y),b(oe,T,3)}),St=[0,1,2].map(q=>({k:q*.37,n:q,land:9})),pt=!1;function Kt(q,oe){let j=ne(Uo)&&ft.on,le=Uo-r.run,Ke=hn(le)>60?1:0;at.forEach((nt,Et)=>{nt.visible=j&&Et===Ke}),j&&(St.forEach((nt,Et)=>{let He=Uo+(Et-1)*3.9,rn=ze()*(Jn(He)+8.5),Sn=si(He)+rn,Mn=a(He),Mt=2.6+.7*O(nt.n,2);nt.k+=q/(.92+.1*Mt),nt.land+=q,nt.k>=1&&(nt.k-=1,nt.n++,nt.land=0,hn(le)<26&&!Et&&hs());let Xt=Ma(-nt.land*7),wn=tt[0]*(1-.26*Xt*qi(nt.land*16))-.06+Mt*4*nt.k*(1-nt.k),Tn=nt.n%2?Sa*Vo((nt.k-.12)/.76):0,ke=ze()*.9+.7*ln(nt.n*2.1+Et),Xn=.95;U(at[Ke],Et,Sn,0,Mn,1.05*(1+.1*Xt),1-.26*Xt*qi(nt.land*16),1.05*(1+.1*Xt),0,.5+Et*.4);let Dn=Tn+.1*ln(nt.k*Sa),Ii=Xn*ln(Dn);et(Sn-Ii*ln(ke),wn+Xn-Xn*qi(Dn),Mn-Ii*qi(ke),ke,{pitch:Dn,squash:nt.land<.4?.22*Xt*qi(nt.land*22):0,k:1}),U(ct,Qe++,Sn,.05,Mn,3.1,1,3.1)}),at[Ke].instanceMatrix.needsUpdate=!0,!pt&&m()&&le<3&&(pt=!0,o.treat(M.set(J({at:Uo,lane:ft.lane})+ze()*8,4.5,a(Uo)),2),o.party(1.1),Js(1.15,.8),fr(.3),o.count("bales")))}let je=S(),cn=["cow","cowFar","cowDot"].map(q=>v(q,_,je)),Ut=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([q,oe,j],le)=>["balloons","bunchFar"].map(Ke=>{let nt=v(Ke,_,je);return nt.position.set(q,2.2,oe-.5),nt.scale.setScalar(1.75),nt.rotation.y=j,nt.i=le,nt.far=Ke==="bunchFar",nt})),xt=0;je.rotation.order="YXZ";function fn(q){let oe=wc-r.run;if(!(je.visible=ne(wc)&&ft.on&&!!ft.lane))return;let le=si(wc)+ft.lane*Jn(wc)-7.4-mr(oe,-40,110)*.1+.9*ln(q*.37),Ke=5.6+.6*ln(q*.8),nt=a(wc),Et=hn(oe)<26?0:hn(oe)<80?1:2;cn.forEach((He,rn)=>{He.visible=rn===Et}),je.position.set(le,Ke,nt),je.rotation.set(.1*ln(q*.9),-1.15+.25*ln(q*.31),.13*ln(q*.7));for(let He of Ut)He.visible=He.far===hn(oe)>34,He.rotation.z=.06*ln(q*1.3+He.i*2)-.08*ln(q*.7);U(ct,Qe++,le-Nn[0]*4,.05,nt-Nn[2]*4,4.6,1,4.6),m()&&oe<48&&xt<1&&(xt=1,Oc(.85,.8)),m()&&oe<5&&xt<2&&(xt=2,Oc(1.2,.9),o.treat(M.set(le,Ke+.6,nt),3),o.party(1.1),o.count("daisy"))}let bn=S(),jt=["","Far"],me=jt.map(q=>v("tractor"+q,_,bn)),Xe=S(bn),Ie=jt.map(q=>v("cart"+q,_,Xe)),$e=S(bn),Tt=jt.map(q=>v("farmer"+q,_,$e)),Rt=1.28;bn.rotation.order="YXZ",Xe.position.set(0,0,Rt);for(let q of Ie)q.position.z=-Rt;$e.position.set(0,.98,.62);let it=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([q,oe,j,le])=>{let Ke=v("wheel",_,bn);return Ke.position.set(q,oe,j),Ke.scale.setScalar(le),Ke.k=le,Ke}).concat([-.9,.9].map(q=>{let oe=v("wheel",_,Xe);return oe.position.set(q,.46,2.45-Rt),oe.scale.setScalar(.88),oe.k=.88,oe})),yt={run:da.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function un(q,oe){let j=yt,le=j.run-r.run;if(!(bn.visible=ne(j.run)&&ft.on&&!!ft.lane))return;let nt=m()&&r.stage==="go"&&le<34&&le>-6&&j.run<da.to-.3,Et=nt?mr(r.speed+(9.5-le)*.9,le>14?3.5:0,19):0;Et=fs(Et,(da.to-j.run)*1.3),j.v+=(Et-j.v)*wa(Et>j.v?2.2:4,q),j.run+=pr(0,j.v)*q,j.rear+=q;let He=Tn=>si(Tn)+ft.lane*(Jn(Tn)+da.off+.35*ln(Tn*.16)),rn=He(j.run),Sn=ba(-(He(j.run+1.5)-He(j.run-1.5)),3),Mn=fs(1,j.v/9),Mt=j.rear<1.3?.42*ln(fs(1,j.rear/1.3)*Ti):0,Xt=hn(le)<34?0:1,wn=hn(ln(oe*13))*.05*Mn+(j.v<1&&hn(le)<30?.12*hn(ln(oe*6)):0);bn.position.set(rn,.8*(1-qi(Mt))+.03*Mn*ln(oe*29)-.02,a(j.run)),bn.rotation.set(Mt,Sn,.03*Mn*ln(oe*11)),Xe.rotation.x=-Mt+.02*Mn*ln(oe*9),Xe.rotation.y=.5*(ba(-(He(j.run-1.4)-He(j.run-4.4)),3)-Sn),$e.position.y=.98+wn,$e.rotation.y=j.v<1&&hn(le)<30?.3*ln(oe*1.4):0;for(let Tn of[me,Ie,Tt])Tn.forEach((ke,Xn)=>{ke.visible=Xn===Xt});j.roll-=j.v*q;for(let Tn of it)Tn.visible=!Xt,Tn.rotation.x=j.roll/(.52*Tn.k);for(let[Tn,ke]of[[0,4],[2.5,3.2]])U(ct,Qe++,rn-Nn[0]*.6+ln(Sn)*Tn,.05,a(j.run)-Nn[2]*.6+qi(Sn)*Tn,ke,1,ke*1.1);j.v>1&&hn(le)<45&&(j.beat+=q*(5+j.v*.35),j.beat>=1&&(j.beat-=1,j.n=(j.n||0)+1,pg(j.n),j.n%4===0&&o.puffs(M.set(rn,0,a(j.run)+1),1))),nt&&(!j.met&&le<20&&(j.met=!0,_0(),Js(1.1,.7,.5),o.count("tractor")),j.met&&!V()&&j.rear>9&&j.run>(da.from+da.to)/2&&!j.tooted&&qt(),(j.next-=q)<0&&le<15&&j.left>0&&j.v>3&&(j.left--,j.next=.95,o.treat(M.set(rn+ln(Sn)*2.4,1.7,a(j.run)+2.4),1),Uc(),o.count("spill2")))}let qt=()=>{yt.tooted=!0,yt.rear=0,_0(),Js(1.3,.8,.4),o.party(1.2),o.treat(M.set(l(yt.run),2.6,a(yt.run)),2),o.count("wheelie")},mn=()=>Fe.find(q=>q.q&&he(q.q)&&m()&&!f.has(q.q)&&(q.how==="go"||q.how==="stare")&&q.q.at-r.run>3&&(q.q.at-r.run)/Pe()<1.9&&hn(q.o)<6),Ct=S(),an=["bigBody","bigBodyFar"].map(q=>v(q,d,Ct)),sn=S(Ct),Ft=[v("bigHead",d,sn),v("bigEyes",_,sn),v("bigLids",d,sn),v("bigHeadFar",d,sn)],hi=v("bigTail",d,Ct),oi=P("bigBody");sn.position.set(-10.8,14.6,1.6),hi.position.set(9,14,0),sn.rotation.order="YXZ";let Gn={shake:9,said:!1,tickle:!1};function mi(q,oe){let j=Di.at-r.run,le=ft.on&&ne(Di.at);if(Ct.visible=oi.visible=le,!le)return;let Ke=J(Di),nt=a(Di.at),Et=he(Di)&&ft.lane&&m()&&!f.has(Di),He=Vo((26-hn(j))/14)*(ft.lane===1?1:0);Gn.shake+=q;let rn=Ma(-Gn.shake*1.4)*ln(Gn.shake*17);Ct.position.set(Ke,0,nt),Ct.rotation.z=.022*rn,Ct.scale.set(1,1+.008*ln(oe*1.2)+.02*rn,1),oi.position.set(Ke,.06,nt),an.forEach((Xn,Dn)=>{Xn.visible=hn(j)>95==!!Dn}),Ft[0].visible=hn(j)<=95,Ft[3].visible=!Ft[0].visible,Et&&j<62&&!Gn.said&&(Gn.said=!0,Js(.42,1)),o.mateHead(M);let Sn=M.x-(Ke-10.8),Mn=M.y-14.6,Mt=M.z-(nt+1.6),Xt=mr(ba(Sn,hn(Mt)+6),-.85,1),wn=mr(-ba(Mn,Ng(Sn,Mt)),-.2,.62),Tn=wa(3.5,q);sn.rotation.y+=((j>-4?Xt:.2)-sn.rotation.y)*Tn,sn.rotation.x+=((j>-4?wn*Ug(.5,1,He):0)-sn.rotation.x)*Tn,sn.rotation.z=.05*ln(oe*1.1)+.05*rn;let ke=ln(oe*.8)>.985||Gn.shake<.9;if(Ft[1].visible=!ke,Ft[2].visible=ke,hi.rotation.z=(.1+.32*Ma(-Gn.shake*.6))*ln(oe*(Gn.shake<4?11:3)),Et&&j<.4){f.add(Di);let Xn=Gn.tickle||!V();Gn.shake=Xn?0:2,Xn?(o.treat(M.set(l(r.run)+r.o,6.6,a(r.run)-1),4),o.party(1.6),fr(),Js(.5,1,.35),Q(14,l(r.run)+r.o,6.6,a(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(Js(.42,.8),o.count("under"))}}let In=14.6,N=15,se=8.75,Re=.42,ae=6.4,Ee=v("swing",u),Oe=v("bigRotor",u),Nt=v("dish",u),vt=P("swing"),It=v(p,Zn(t,.7));Oe.rotation.order="YXZ",It.renderOrder=-3;let B=[55,115,180,245,305],ce=b(s.coin,y,B.length),re={q:null,a:0,t:-1,got:0},we=zc();function st(q,oe){let j=K()?de(fa,60)||ge(fa):null,le=!!j&&ft.on&&hn(j.at-r.run)<c();for(let Xn of[Ee,Oe,Nt,vt,It,ce])Xn.visible=le;if(!le){re.q=null,r.fly=null;return}re.q!==j&&(re={q:j,a:ft.lane?0:1,t:-1,got:0});let Ke=J(j),nt=a(j.at),Et=wr(j.at,j.lane*Jn(j.at)),He=j.at-r.run,rn=Ye(j),Sn=null;if(re.t>=0){let Xn=re.a;re.t+=q;let Dn=fs(1,re.t/ae);for(re.a=Sa*(Dn-.85*ln(Sa*Dn)/Sa),Xn<.35&&re.a>=.35&&Bo(),Xn<Ti&&re.a>=Ti&&(zo(),o.party(1.6));re.got<B.length&&re.a>B[re.got]*Ti/180;){let Ii=B[re.got++]*Ti/180;o.treat(M.set(Ke,Et+N-(In-4.6)*qi(Ii),nt-(In-4.6)*ln(Ii)),1)}Dn>=1&&(re.t=-1,re.a=0,re.done=!0,f.add(j),ts(),o.count("ride"))}else rn?(re.a+=(.035*ln(oe*1.4)*Vo((hn(He)-9)/6)-re.a)*wa(2.5,q),He<.14&&He>-2&&hn(re.a)<.05&&(re.t=0,gl(),o.party(1.2))):ft.lane!==j.lane?re.a=(re.a+q*.45)%Sa:(He<-5.5||He>9||!re.done)&&(re.a+=(Ti-re.a)*wa(1.8,q));let Mn=re.a,Mt=Ke,Xt=Et+N-In*qi(Mn),wn=nt-In*ln(Mn);Ee.position.set(Ke-se,Et,nt),Ee.rotation.y=Ti/2,Oe.position.set(Ke-se+6,Et+N,nt),Oe.rotation.set(0,Ti/2,Ti+Mn),Nt.position.set(Mt,Xt,wn);let Tn=Math.min(1.16,(pr(...r.reach)-.1)/2.5);Nt.scale.set(Tn,1,Tn),Nt.rotation.set(.04*ln(oe*2.3),Mn,.05*ln(oe*1.7)*(re.t>=0?1:.3)),vt.position.set(Ke-se,.06,nt);let ke=Xt-Et-.4;It.position.set(Mt-Nn[0]*ke*.35,.07,wn-Nn[2]*ke*.35),It.scale.set(7.2+ke*.05,1,7.2+ke*.05),ce.visible=!f.has(j)&&ft.lane===j.lane&&!X(),B.forEach((Xn,Dn)=>{let Ii=Xn*Ti/180,$i=Dn<re.got;U(ce,Dn,Ke,Et+N-(In-4.6)*qi(Ii),nt-(In-4.6)*ln(Ii),$i?0:1.1,void 0,void 0,0,oe*2+Dn)}),ce.instanceMatrix.needsUpdate=!0,he(j)&&ft.lane&&(re.t>=0||re.done||rn)&&hn(He)<6&&(Sn={y:re.t>=0?In*(1-qi(Mn))+Re:Re*Vo((4.9-hn(He))/1.3),z:re.t>=0?-In*ln(Mn):0,on:re.t>=0,flat:re.t>=0?1:Vo((4.9-hn(He))/1.3),lean:we.set(0,1,0).applyQuaternion(Nt.quaternion)}),r.fly=Sn}let Ye=q=>he(q)&&!!ft.lane&&m()&&!X()&&!f.has(q)&&r.stage==="go",rt=S(),Lt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([q,oe,j])=>{let le=v("curl",gt({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),rt);return le.position.set(q,oe,0),le.scale.setScalar(j),le}),Ue=v(p,Zn(t,.7));Ue.renderOrder=-3,Ue.position.y=.07;let te=v(s.hatBush,_),Ht={t:9},ut=null,Ot=0;function Qt(q,oe){if(te.visible=Ht.t<2,te.visible){let Et=Ht.t+=q,He=fs(1,Et/1.7);te.position.set(Ht.x+Ht.s*4.5*He,Ht.y+5.5*Et-2.2*Et*Et,Ht.z+(4+9*Et)*Et),te.rotation.set(Et*5,Et*7,Et*3),te.scale.setScalar(fs(1,(2-Et)*4))}let j=o.sky().wind||0,le=K()&&ft.on&&ft.lane?de(Qm,24):null,Ke=le&&hn(le.at-r.run)<100?ut&&ut.q===le?ut:ut={q:le,big:0,n:0,how:null,held:!1,lock:null,t:0}:ut=null,nt=j*(.42+.2*ln(oe*1.3)+.12*ln(oe*3.1))-.05*ln(oe*.9);if(rt.visible=Ue.visible=!1,Ke){let Et=(le.at-r.run)/Pe();if(m()&&!Ke.how&&!f.has(le)){if(Et<3.6&&Ke.n<1&&(Ke.n=1,Ke.big=.55,E0(.5,2.6)),Et<1.6&&Ke.n===1&&(Ke.n=2,Ke.big=1.7,Ke.t=0,Ke.lock=mr(r.o+r.vo*.15,-6,6),E0(1,2)),Ke.n===2&&Et<.02){f.add(le),o.mateHead(M);let rn=hn(r.o-Ke.lock)<2.9;o.woolly()&&(o.wool(!1),Q(46,l(r.run)+r.o,2,a(r.run),3.2,4.6,9),Uc(),o.count("fleeced")),Ke.how=X()?"pass":Ke.held?"held":rn?"blown":"miss",Ke.how==="held"?(o.treat(M.setY(M.y+.8),3),o.party(1.2),fr(),o.count("held")):Ke.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),ho(),r.hat&&(te.geometry=s[r.hat],Object.assign(Ht,{t:0,x:M.x,y:M.y,z:M.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else Ke.how||(Ke.n=0,Ke.big=0);if(Ke.n===2){Ke.t+=q,Ke.big=1.7*Ma(-pr(0,Ke.t-1.7)*2.2),Ke.t<2.2&&xi()<q*14&&Q(1,l(r.run+20+xi()*20)+(xi()-.5)*22,1+xi()*4,a(r.run+24+xi()*14),1,1.2,26+xi()*10);let rn=Ke.how?Ke.d0=(Ke.d0??0)-q*34:Et*(Pe()+22);rt.visible=Ue.visible=rn>-22&&rn<60;let Sn=r.run+rn,Mn=fs(1,Ke.t*5);rt.position.set(l(Sn)+Ke.lock,1.75+.15*ln(oe*17),a(Sn)),rt.scale.setScalar(1.3*Mn),Lt.forEach((Mt,Xt)=>{Mt.rotation.z=-oe*(9+Xt*2)+Xt}),Ue.position.x=rt.position.x,Ue.position.z=rt.position.z,Ue.scale.set(5*Mn,1,3.4*Mn),xi()<q*20&&Q(1,rt.position.x,1.6,rt.position.z,3,2,18)}nt=pr(nt,Ke.big*(1+.12*ln(oe*11)))}Ot+=(nt-Ot)*wa(nt>Ot?5:2.2,q),Vt.uHeave.value.set(0,0,0,Ot),o.mills(mr(pr(j*.7,Ot*.8),0,1.4)),Fc(K()?mr(j*.6+(Ke?Ke.big*.35:0),0,1):0)}let fi=null;function ai(){let q=$y.find(oe=>r.run>oe+2&&r.run<oe+7);q&&q!==fi&&ft.lane===-1&&m()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(fi=q,o.hop(4.4),hs(),o.party(.7),o.count("hop"))}function On(){if(!m()||r.stage!=="go"||!V())return null;if(I&&!I.how&&he(I.q)&&ft.lane&&!f.has(I.q)){let q=I.q.at-r.run;if(q<44&&q>8)return{kind:"whistle"}}if(yt.met&&!yt.tooted&&yt.v>3&&hn(yt.run-r.run)<16)return{kind:"toot"};if(mn())return{kind:"horn"};if(!Gn.tickle&&he(Di)&&ft.lane&&!f.has(Di)){let q=(Di.at-r.run)/Pe();if(q<1.9&&q>.1)return{kind:"tickle",tb:q}}return ut&&!ut.how&&!ut.held&&ut.n>0&&!X()&&!f.has(ut.q)?{kind:"hold"}:null}function $t(){let q=On();if(!q)return!1;if(o.count("fed"),q.kind==="whistle")Ae();else if(q.kind==="toot")bh(),qt();else if(q.kind==="horn"){let oe=mn();f.add(oe.q),oe.how="over",oe.hop=pr(oe.hop,.02),oe.dir=oe.o-r.o<0?-1:1,bh(),o.party(1),o.treat(M.set(J(oe.q)+oe.o,2.4,a(oe.q.at)),2),o.count("toot")}else q.kind==="tickle"?(Gn.tickle=!0,o.leap(pr(.1,q.tb))):(ut.held=!0,ya());return q.kind}let gn=()=>re.t>=0,qn={on:!1,p:zc(),l:zc()};return{root:x,meal:On,press:$t,lead:st,step(q,oe){_e.fill(0),Qe=0,zt(oe),xe(q),Te(q,oe),Z(q,oe),Kt(q,oe),fn(oe),un(q,oe),mi(q,oe),Qt(q,oe),ai(),De(q,oe),Me(q),Ve.forEach((j,le)=>{j.count=_e[le],j.visible=_e[le]>0,j.instanceMatrix.needsUpdate=!0}),ct.count=Qe,ct.visible=Qe>0,ct.instanceMatrix.needsUpdate=!0},fresh(){x.visible=r.place===3,I=ut=fi=null,dt();for(let q of Fe)q.q=null;pt=!1,xt=0,yt={run:da.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},Gn={shake:9,said:!1,tickle:!1},re={q:null,a:0,t:-1,got:0},h={cut:!1,done:!1},Ht.t=9,te.visible=!1,Ot=0,r.fly=null,o.wool(!1);for(let q of ye)q.t=9;r.place===3?Vt.uHeave.value.set(0,0,0,0):Fc(0)},solids(q){if(I)for(let oe of I.crew)q(si(oe.run)+I.q.lane*Jn(oe.run)+oe.o,a(oe.run),.8,oe.y,oe.y+1.62,ue,oe);for(let oe of Fe)oe.q&&q(oe.g.position.x,oe.g.position.z,.72,oe.y,oe.y+3.3,Je,oe,!0);if(bn.visible){let{x:oe,z:j}=bn.position,le=bn.rotation.y;q(oe,j,1.35,0,3.4,null,null,!0),q(oe+ln(le)*2.6,j+qi(le)*2.6,1.15,0,2.6,null,null,!0)}},shift(q){for(let oe of ye)oe.z+=q;Ht.z+=q},five:0,get holding(){return!!ut&&ut.held&&!ut.how},get tied(){return gn()||!!re.q&&Ye(re.q)&&hn(re.q.at-r.run)<9},speed(q){if(gn())return 0;let oe=j=>{let le=j-r.run;le>-2&&(q=fs(q,pr(le*1.5,le<.12?0:.8)))};if(re.q&&Ye(re.q)&&oe(hn(re.a)<.12||re.q.at-r.run<6?re.q.at:re.q.at-9),I&&he(I.q)&&ft.lane&&m()){let j=I.q.at-r.run;!I.how&&!f.has(I.q)&&j<60?oe(I.q.at-17):I.how==="leap"&&j<20&&j>-14?q=fs(q,7.2):I.how==="shoo"&&j>4&&I.crew.some(le=>le.o<5)&&(q=fs(q,1.5))}return q},edge(q,oe,j){if(j(Hr,4,r.tall?4:4.8),j(rs,8,3.3),oe===ft.lane&&(j(Uo,7,5.4),j(yt.run,4,5)),ft.lane===1&&j(Di.at,8,3.8),ft.lane===-1)for(let le of fa)oe<0&&j(le.at,5,4.4);return q},inner(q,oe){let j=Jn(oe);return ft.lane&&q===-ft.lane&&j>.8?mr(j-7,1.4,8.8):8.8},drift(q){return re.q&&Ye(re.q)&&re.q.at-r.run<24?0:r.run>rs-20&&r.run<rs+10?mr(q,-2.6,2.6):q},wander(q){return q*.8},gaze(q){let oe=I&&I.how==="leap"&&I.q.at+12>r.run||K()&&ft.lane===1&&!r.back&&r.run>Di.at-75&&r.run<Di.at-6;return ee+=((oe?1:0)-ee)*wa(2,q),ee},headroom(){let q=(oe,j,le)=>oe-r.run<j&&oe-r.run>-le;return q(rs,24,10)||q(Hr,14,3)||ft.lane&&(q(Di.at,20,12)&&Di.lane===ft.lane||ll.some(oe=>oe.lane===ft.lane&&q(oe.at,44,14)))?0:1},low(){return Vo((r.run-rs+12)/8)*Vo((rs+24-r.run)/8)},busy(q,oe){return hn(q-rs)<16||[Di,...ll,...Qm].some(j=>j.lane===oe&&q>j.at-46&&q<j.at+18)||Ne.some(j=>(j.lane||0)===oe&&q>j.at-24&&q<j.at+8)},tight(q,oe){return hn(q-rs)<11||hn(q-Hr)<3||[Di,...fa].some(j=>j.lane===oe&&hn(q-j.at)<11)||ll.some(j=>j.lane===oe&&q>j.at-18&&q<j.at+17)},camera(q,oe){if(!gn()&&!(qn.on&&re.done&&re.q.at-r.run>-3))return qn.on=!1,!1;qn.on=!0;let j=r.fly||{y:0,z:0},le=J(re.q),Ke=a(re.q.at);return q.set(le+18.5,5.4+.62*j.y,Ke+15.5+.35*j.z),oe.set(le-1.5,2.6+.8*j.y,Ke-1+.7*j.z),!0},showAll(q){for(let oe of x.children)oe.visible=q;for(let oe of w)oe.frustumCulled=!q;if(q){x.visible=!0;for(let oe of[...Ve,ct,pe,ce])oe.count=1}},test:{roos:Fe,get leaps(){return Ne},set leaps(q){Ne=q},get mob(){return I},get huge(){return Gn},get wheel(){return re},get blow(){return ut},get shorn(){return h},get air(){return Ot}}}}var ti=dn*2+cr,Sl=[{at:el,side:-1},{at:el+dn,side:1}],Ea=[{at:Xs,sharks:1},{at:Xs+dn,sharks:2}],R0=[{at:ha},{at:ha+dn}],wl=n=>n.place===3?Sc.filter(e=>!e.lane||e.lane===ft.lane):R0,Ml=n=>n.place?[]:Ea,dv=ti-8.5,A0=1.7,pv=1,r3=8.5,Sh=2.5,mv=5,{min:qr,max:Ri,abs:bi,sin:nn,cos:Wo,exp:yv,atan2:o3,asin:a3,floor:wh,PI:Xi,random:Ks,sign:l3}=Math,Yi=(n,e,t)=>n<e?e:n>t?t:n,Go=(n,e,t)=>n+(e-n)*t,xo=(n,e)=>1-yv(-n*e),zs=n=>(n=Yi(n,0,1),n*n*(3-2*n)),Oi=(n=0,e=0,t=0)=>new fe(n,e,t),gv=[[Sl[0],{...Sl[0],at:el-dn}],[Ea[0],{...Ea[0],at:Xs-dn}]],xv=(n,e,t)=>n<e&&n>-t,bl=()=>Vt.uMist.value?la+12:290;function vv({scene:n,M:e,geo:t,bigShadow:i,greenShadow:s,wildShadow:r,farmShadow:o,blob:l,G:a,ptr:c,camera:g,act:m}){let f=(B,ce,re)=>{let we=new bt(t[B]||(t[B]=Gt(e[B])),ce);return we.name=B,we.frustumCulled=!1,re.add(we),we},x=(B,ce=1,re=xc,we=i,st=2)=>{let Ye=re[B]*ce,rt=new _i(Ye*2,Ye*2,6,6),Lt=Object.keys(re).indexOf(B),Ue=rt.attributes.uv;rt.rotateX(-Xi/2);for(let Ht=0;Ht<Ue.count;Ht++)Ue.setXY(Ht,(Lt%4+Ue.getX(Ht))/4,(st-1-wh(Lt/4)+Ue.getY(Ht))/st);let te=new bt(rt,Zn(we,.66));return te.position.y=.06,te.renderOrder=-4,te.frustumCulled=!1,n.add(te),te},_=(B,ce)=>a.back?B.findLast(re=>re.at<a.run+ce):B.find(re=>a.run<re.at+ce),T=B=>bi(B.at-a.run)<bl(),d=()=>a.f>0&&!(a.turn>0),u=new Set,y=B=>pn(a.s+B-a.run),v=B=>-(a.s+B-a.run),w=B=>B.lane&&ft.on?Qa(B.at,B.lane):y(B.at),A=()=>a.place===3?Ct:mn,S=gt({lump:.5,freq:.2,round:!0}),p=gt({lump:.4,freq:.6,round:!0}),b=(B,ce,re,we,st,Ye,rt)=>{let Lt=new At,Ue=new At,te=[Oi(),Oi(),Oi(),Oi()];n.add(Lt),f(B,S,Lt),f(ce,gt({lump:.5,freq:.2,round:!0,neck:te}),Lt),Ue.rotation.order="YXZ",Ue.scale.setScalar(Ye),Lt.add(Ue),f(re,p,Ue);let Ht=f(we,p,Ue),ut=f("hatBush",p,Ue);return Ht.position.set(...st),ut.visible=!1,{root:Lt,head:Ue,jaw:Ht,snack:ut,bend:te,shades:rt}},C=x("snapPot",1,Bu,s,4),R=[b("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[x("dinoLeft"),x("dinoRight")]),b("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[C,C])],P=new _i(1,1);P.rotateX(-Xi/2);let z=new bt(P,Zn(l,.85));z.renderOrder=-3,z.frustumCulled=!1,n.add(z);let L=Oi(),H=Oi(),F=Oi(),k=Oi(),M=Oi(),V=null,O=gt({lump:.45,freq:.3,round:!0,stiff:!0}),U=[["signDino",xc,i,2],["signBee",Bu,s,4],["signCroc",Ka,r,4]].map(([B,ce,re,we])=>{let st=f(B,O,n);return st.geometry.boundingSphere.radius+=18,[st,x(B,1,ce,re,we)]}),J=()=>U.forEach((B,ce)=>{let re=ce===a.place&&bi(Ns-a.run)<bl();for(let we of B)we.visible=re,re&&(we.position.x=y(Ns),we.position.z=v(Ns))});function he(B,ce){if(a.place>1){for(let Mt of R){Mt.root.visible=!1;for(let Xt of Mt.shades)Xt.visible=!1}z.visible=!1,V=null;return}let re=a.place===1,we=R[a.place],st=we.root,Ye=we.head,{jaw:rt,snack:Lt,bend:Ue}=we,te=R[1-a.place];te.root.visible=!1;for(let Mt of te.shades)Mt.visible=!1;let Ht=a.mode==="title",ut=Ht?gv[0].find(Mt=>xv(Mt.at-a.run,80,bl())):_(Sl,34);st.visible=!!ut&&T(ut);let Ot=!Ht&&!a.tall&&d()&&!(ut&&u.has(ut));if(we.shades.forEach((Mt,Xt)=>{Mt.visible=st.visible&&(re||(ut.side<0?Xt===0:Xt===1))}),z.visible=st.visible,!st.visible){V=null;return}let Qt=ut.side,fi=y(ut.at)+Qt*10.6,ai=v(ut.at+2.6),On=y(ut.at);(!V||V.d!==ut)&&(V={d:ut,t:99,how:null,lock:null},L.set(On+Qt*6.5,7.2,v(ut.at-1)),Lt.visible=!1),st.position.set(fi,re?0:.06*nn(ce*1.7),ai),st.rotation.y=py[Qt>0?0:1],we.shades.forEach(Mt=>{Mt.position.x=fi,Mt.position.z=ai});let $t=(ut.at+1.3-a.run)/Ri(a.speed,4);m.mateHead(M);let gn=3,qn=re?.16+.14*Ri(0,nn(ce*2.2)):.08+.05*nn(ce*2),q=re?.1*nn(ce*1.6):0;if(H.set(On+Qt*(6.2+.7*nn(ce*.9)),7.1+.35*nn(ce*1.3),v(ut.at-1)),F.copy(M),!Ht&&a.bot.up&&$t<.45&&$t>-.5&&!V.high&&(V.high=!0,m.five(Qt),m.treat(L,3),m.party(1.2),m.count("high5")),!Ht&&a.tall){let Mt=zs((26-(ut.at-a.run))/14)*zs((a.run-ut.at+24)/6+1);$t<2.6&&!V.said&&(V.said=!0,(re?ya:mh)()),F.set(y(a.run+3)+a.o,4,v(a.run+3));let Xt=Qt*(y(a.run)+a.o-On),wn=zs((Xt-.4)/4);H.lerp(k.set(On+Qt*Ri(5.6,Xt+5.6),4.9+.25*nn(ce*5)+2.4*wn,v(ut.at-1)),Mt),gn=4.5,qn+=.3*Mt*bi(nn(ce*6)),q=.12*Mt*nn(ce*7)}else if(!Ot&&!V.how)V.lock=null,V.said=!1,!Ht&&bi(ut.at-a.run)<30&&(qn+=.12*Ri(0,nn(ce*5)),q+=.1*nn(ce*3));else if(!V.how){let Mt=Xt=>Qt*Yi(Qt*Xt,0,4.5);if($t<2.7&&$t>.72)V.said||(V.said=!0,(re?ya:mh)()),H.set(On+Mt(a.o)+Qt*.5,5.3+.2*nn(ce*6),v(ut.at-.6)),gn=4.5,qn=.35+.15*nn(ce*7);else if($t<=.72){V.lock===null&&(V.lock=Mt(a.o+a.vo*.12),V.rear=0),V.rear+=B,qn=.85;let Xt=bi(a.o-V.lock),wn=re&&a.hat?Xt<2.9?"hat":"miss":Xt<1.3?"hit":Xt<2.9&&a.hat?"hat":"miss";$t>.42?(H.set(On+V.lock+Qt*.8,6.4,v(ut.at-.2)),gn=9):(gn=13,$t>.14||wn==="miss"?H.set(On+V.lock,wn==="miss"?1.9:4.6,v(ut.at)-.5):(H.copy(M),H.x+=Qt*.5,H.y+=wn==="hat"?1.75:2,H.z-=.7),F.set(H.x,H.y-3,H.z+1.2)),wn==="hat"&&$t<.26&&L.lerp(k.copy(M).add(K[a.place]),zs(1-$t/.26)),$t<.09&&wn==="hat"&&(qn=.1),$t<=0&&X(ut,wn)}}if(V.how){V.t+=B;let Mt=V.t;if(V.how==="hat"&&Mt<2.3){H.set(On+Qt*Go(1.5,3.2,zs(Mt)),Go(4.2,5.4,zs(Mt*1.4)),v(qr(ut.at+5.5,a.run+1.5+Mt*1.6))),gn=6,F.copy(g.position),qn=Mt<.35?.1:.25+.25*nn(Mt*20),q=.12*nn(Mt*10);let Xt=Mt<1.6?1-wh(Ri(0,Mt-.4)/.32)*.16:Ri(0,1-(Mt-1.6)*5);Lt.visible=Xt>.02,Lt.scale.setScalar(Ri(Xt,.01));let wn=-1.15+.2*nn(Mt*20),Tn=.8*Xt;Lt.position.set(0,-.2-Tn*Wo(wn),-1.75-.35*Xt-Tn*nn(wn)),Lt.rotation.set(wn,0,0)}else if(V.how==="fed"&&Mt<3.6){let Xt=Mt-V.wait;H.set(On+Qt*4.2,5.1+(Xt>0?.25*nn(Xt*9):0),v(ut.at+.4)),gn=7,F.copy(Xt<0&&Ft?Ft.p:M),qn=Xt<0?.95:Xt<.18?.06:Xt<2?.22+.24*nn(Xt*20):.16,q=Xt>2?.22*nn(Xt*10):.06*nn(Xt*10),Xt>=0&&!V.ate&&(V.ate=!0,m.treat(L,3),m.party(1.2));let wn=Xt<0?0:1-wh(Ri(0,Xt-.25)/.36)*.24;Lt.visible=wn>.05,Lt.scale.setScalar(Ri(wn,.01)*1.05),Lt.position.set(0,-.14,-1.42),Lt.rotation.set(.1,0,.1*nn(Xt*20))}else V.how==="miss"&&Mt<1.2?(H.set(On+V.lock+Qt*.4*zs(Mt*2),Mt<.45?1.8:3.4,v(ut.at)-.5),gn=8,F.set(H.x,Mt<.45?-1.5:1.5,H.z+2),q=Mt>.45?.5*nn(Mt*24):0,qn=.05+(Mt>.45?.2:0)):V.how==="hit"&&Mt<1.2?(H.set(On+Qt*3,5.6,v(ut.at+2)),gn=7,qn=.2+.2*bi(nn(Mt*14))):Lt.visible=!1}if(L.lerp(H,xo(gn,B)),L.y=Ri(L.y,.7),!Ht&&a.tall&&bi(L.z-v(a.run))<6.5){let Mt=y(a.run)+a.o+Qt*5.2;Qt*(L.x-Mt)<0&&(L.x=Mt)}st.updateMatrixWorld(),k.copy(L),st.worldToLocal(k),Ye.position.copy(k);let oe=k.x,j=k.y,le=k.z;k.copy(F),st.worldToLocal(k),k.x-=oe,k.y-=j,k.z-=le,k.normalize();let Ke=Yi(o3(-k.x,-k.z),-1.5,1.5)*.8,nt=Yi(a3(Yi(k.y,-1,1)),-1.2,.4),Et=xo(10,B);Ye.rotation.y+=(Ke+q-Ye.rotation.y)*Et,Ye.rotation.x+=(nt-Ye.rotation.x)*Et,Ye.rotation.z=q*.6,rt.rotation.x+=(-qn-rt.rotation.x)*xo(22,B),Ue[0].set(0,re?2.7:3.55,re?0:.1),Ue[3].set(oe,j,le);let He=Ye.rotation.y,rn=Ye.rotation.x;Ue[2].set(oe+nn(He)*2.2*Wo(rn),j+Ri(.5,-nn(rn)*2.4+.5),le+Wo(He)*2.2*Wo(rn)),re?Ue[1].set(oe*.05+.35*nn(ce*1.3),7.2,le*.05):Ue[1].set(oe*.12,Ri(6.6,Go(6.6,j+.6,.35)),-2.9);let Sn=L.y/Nn[1]*.6,Mn=Yi(3.8-L.y*.2,1.8,3.6);z.position.set(L.x-Nn[0]*Sn,.07,L.z-Nn[2]*Sn),z.scale.set(Mn,1,Mn)}let K=[Oi(0,1.75,-.7),Oi(0,1.75,-.7)];function X(B,ce){u.add(B),V.how=ce,V.t=0,x0(),ce==="hat"?(R[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,m.slow(2.6,1.9),y0(),m.count("hat")):ce==="hit"?(m.hop(5),a.shock=1.2,m.slow(6,.7),m.spill(),m.count("hit")):(m.puffs(k.set(y(B.at)+V.lock,.3,v(B.at)),9),ts(),m.count("miss"))}let de=-3.4,ge=gt({lump:.6,freq:.5,round:!0}),Pe=gt({lump:.5,freq:.35,round:!0}),ne=[0,1].map(()=>{let B=new At;f("shark",Pe,B),n.add(B);let ce=f("foam",ge,n);return B.rotation.order="YXZ",{g:B,f:ce,o:4,dir:1,y:de,vy:0,v:0,turn:-Xi/2,pitch:0,froth:0,duck:null,duckT:0}}),We=2.25,pe=1.75,ye=.02,Q=-.16,Me=null,Ve=new Set;function ct(B,ce){if(a.place){for(let Ue of ne)Ue.g.visible&&(Ue.g.visible=Ue.f.visible=!1,Ue.y=de,Ue.vy=Ue.froth=Ue.pitch=0,Ue.duck=null);return!1}let re=a.mode==="title",we=re?gv[1].find(Ue=>xv(Ue.at-a.run,100,170)):_(Ea,26),st=Ea.indexOf(we),Ye=we&&bi(we.at-a.run)<100,rt=we&&u.has(we)?we.side||1:0,Lt=!1;if(ne.forEach((Ue,te)=>{if(Ue.g.visible=!!Ye&&te<we.sharks,Ue.f.visible=Ue.g.visible,!Ue.g.visible){Ue.y=de,Ue.vy=Ue.froth=Ue.pitch=0,Ue.duck=null;return}let Ht=we.sharks>1?te?1.7:-5.6:-5.2,ut=we.sharks>1?te?5.6:-1.7:5.2,Ot=(we.at-a.run)*a.f,Qt=Me&&Me.k===Ue,fi=Go(Ht,ut,.5+.5*nn(ce*.8+te*2.2)),ai=3.4;Ot<-3&&(fi=Yi(fi,Ht,ut)),rt?(fi=rt*(we.sharks>1&&rt>0==(te===0)?5.2:7.9),ai=7.5):!re&&Ot<40&&Ot>-1&&(a.mode==="collect"?fi=a.plan.cut===st&&te===0?Yi(a.o,Ht,ut):we.sharks>1?te?ut:Ht:a.dodge>0?Ht+1:ut-1:(fi=Yi(a.o,Ht,ut),ai=we.sharks>1?2:2.4));let On=Yi((fi-Ue.o)*3,-ai,ai);Ue.v+=(On-Ue.v)*xo(5,B),Qt||(Ue.o+=Ue.v*B),bi(Ue.v)>.7&&(Ue.dir=l3(Ue.v)),!re&&!Ue.duck&&!(rt&&bi(Ue.o-a.o)>2.7)&&Ot>-2&&(Ot<9||(Ot-2.6)/Ri(a.speed,4)<1.15)?(Ue.duck=we,Ue.duckT=0):Ue.duck&&(Ue.duck!==we||Ot<-12||rt&&bi(Ue.o-a.o)>3.2)&&(Ue.duck=null);let $t=we.at,gn=0,qn=Ue.y;if(Qt){let nt=Me.t;gn=zs((nt-.12)/.6)*(1-zs((nt-1.6)/.55)),Ue.y=Go(de,Q+.05*nn(nt*21),gn),Ue.vy=0,$t=a.run+ye,Ue.dir=1,Ue.turn=-Xi/2,Ue.v=0,Ue.o=a.o-.2+.45*gn*nn(nt*10.5)}else{let nt=Ue.duckT;Ue.duck&&(Ue.duckT+=B);let Et=Ue.duck?nt<.18?-.6:de:rt?-1+.8*bi(nn(ce*5+te*1.4)):-1.45+.65*nn(ce*3.2+te*2.6);Ue.vy+=((Et-Ue.y)*42-13*Ue.vy)*B,Ue.y+=Ue.vy*B}let q=-2.75,oe=y($t)+Ue.o;(qn-q)*(Ue.y-q)<0&&m.drops(k.set(oe,.2,v($t)),9,2.4),Ue.pitch+=(Yi((Ue.y-qn)/Ri(B,.001)*.1,-.55,.4)+gn*(.07+.045*nn(Me?Me.t*10.5+1.2:0))-Ue.pitch)*xo(9,B);let j=Ue.dir>0?-Xi/2:Xi/2;Ue.turn+=Yi((j-Ue.turn)*6,-4.5,4.5)*B,Ue.g.position.set(oe,Ue.y,v($t)),Ue.g.rotation.set(Ue.pitch,Ue.turn+(Qt?0:.12*nn(ce*7+te)),Qt?0:.08*nn(ce*3.1));let le=Qt?gn>.1?1:0:Ue.duck?Ue.duckT<.3?1.15:Ot>4.5?.55:0:1;Ue.froth+=(le-Ue.froth)*xo(Qt?7:9,B);let Ke=Ue.froth;if(Ue.f.visible=Ke>.02,Ue.f.position.set(oe,.06,v($t)),Ue.f.rotation.y=Ue.turn,Ue.f.scale.set(Ke*(1+.08*nn(ce*9)),Ke*(1+.25*nn(ce*7+te)),Ke*(1+.05*nn(ce*8+1))),Ue.drip=(Ue.drip||0)-B,Ue.drip<0&&Ue.y>-2.2&&(Ue.drip=.07,m.drops(k.set(oe+(Ks()-.5)*1.4,.15,v($t)+(Ks()-.5)*.5),1,1.6,!0)),!re&&!Me&&!Ve.has(st)&&d()&&a.run>=we.at-.25&&te===we.sharks-1){Ve.add(st);let nt=!rt&&a.run<we.at+3&&ne.slice(0,we.sharks).find(Et=>bi(Et.o-a.o)<1.65);nt&&!a.tall&&!a.whole?(Me={k:nt,t:0},v0(),m.slow(1.3,2.4),a.shock=2.6,m.count("cut")):m.count("swim")}}),we&&bi(we.at-a.run)<10&&(Lt=!0),Me){let Ue=Me.t;Me.t+=B;let te=Me.t;for(let Ht of[.65,1.1,1.55])Ue<Ht&&te>=Ht&&v0();Ue<.7&&te>=.7&&m.spill(),Ue<We&&te>=We&&ml(),a.gap=te<We?pe*zs((te-.02)/.3)+.03*nn(te*40):pe*(1-zs((te-We)/.16))-.14*nn(Yi((te-We-.16)/.3,0,1)*Xi),Ue<We+.16&&te>=We+.16&&(m.hop(3.6),m.drops(k.set(y(a.run)+a.o,.3,v(a.run)),14,4)),te>We+.6&&(Me=null,a.gap=0)}return Lt}let _e=new At;n.add(_e);let Qe=gt({lump:.45,freq:.4,round:!0}),et=["stall","stallFar"].map(B=>{let ce=f(B,Qe,_e);return ce.scale.setScalar(pv),ce});for(let B of fl)t[B+"Far"]=Gt(e[B+"Far"]);let Dt=x("stall",pv),Be=1.382,De=-.16,Ge=new WeakMap,qe=["hatBush","hatCow"],Y=(B,ce)=>{if(Ge.has(B))return Ge.get(B);let re=B.attributes.position,we=Wo(De),st=nn(De),Ye=9,rt=-9,Lt=0;for(let te of new Set(B.index.array)){let Ht=re.getX(te),ut=re.getY(te),Ot=re.getZ(te);if(rt=Ri(rt,ut),Lt=Ri(Lt,bi(Ht),bi(Ot)),!(ce&&Math.hypot(Ht,Ot)<.62))for(let Qt of[Xi-.2,Xi,Xi+.2])Ye=qr(Ye,ut*we-(Ot*Wo(Qt)-Ht*nn(Qt))*st)}let Ue={low:Ye,wide:Lt,mid:(Ye+rt)/2,up:Yi(.98-(rt-Ye),.05,.3)};return Ge.set(B,Ue),Ue},mt=new WeakMap,zt=B=>{let ce=t[B];if(B!=="hatPirate")return ce;if(mt.has(ce))return mt.get(ce);let re=ce.attributes.position,we=ce.attributes.col,st=ce.index.array,Ye=Ue=>re.getY(Ue)<.53&&we.getX(Ue)<.32&&we.getY(Ue)<.32,rt=[];for(let Ue=0;Ue<st.length;Ue+=3)Ye(st[Ue])&&Ye(st[Ue+1])&&Ye(st[Ue+2])||rt.push(st[Ue],st[Ue+1],st[Ue+2]);let Lt=ce.clone();return Lt.setIndex(rt),mt.set(ce,Lt),Lt},wt=fl.slice(0,3).map((B,ce)=>{let re=f(B,p,_e);re.renderOrder=2;let we=new bt(P,Zn(l,.62));return we.renderOrder=1,we.frustumCulled=!1,_e.add(we),{n:B,m:re,dark:we,up:0,x:(ce-1)*1.42}}),be=null,h=null,xe=()=>{let B=wt.map(re=>re.n),ce=fl.filter(re=>!B.includes(re)&&re!==a.hat);wt.forEach(re=>{re.n=ce.splice(wh(Ks()*ce.length),1)[0]})},Ce=f("hatBush",p,n);Ce.visible=!1;function D(B,ce){let re=_(wl(a),30);if(re!==h&&(h=re,re&&xe()),_e.visible=Dt.visible=a.mode!=="title"&&!!re&&T(re),!_e.visible)return;_e.position.set(w(re)+r3,0,v(re.at)),Dt.position.x=_e.position.x,Dt.position.z=_e.position.z;let we=bi(re.at-a.run)>60;et.forEach((Ye,rt)=>{Ye.visible=we===!!rt}),a.stage==="go"&&a.lost&&!be&&d()&&re.at+1-a.run<.4&&re.at+1-a.run>-3&&(be={q:re,t:0,pick:1,done:-1},a.stage="shop",document.body.classList.add("shop"),m.price(qr(mv,_t.coins)));let st=be&&be.done<0;if(be&&(be.t+=B),st&&c.seen){let Ye=I();Ye>=0&&(be.pick=Ye)}if(wt.forEach((Ye,rt)=>{let Lt=st&&be.pick===rt;Ye.up+=((Lt?1:0)-Ye.up)*xo(12,B);let Ue=Y(Ye.m.geometry=zt(Ye.n),qe.includes(Ye.n));Ye.low=Be-Ue.low,Ye.mid=Ue.mid;let te=Ue.wide*2.5*(1-.35*Ye.up);Ye.dark.position.set(Ye.x+.05,Be+.01,.1),Ye.dark.scale.set(te,1,te*.9),Ye.dark.visible=Ye.m.visible=!(be&&be.done>=0&&be.pick===rt),we&&(Ye.m.geometry=t[Ye.n+"Far"]),Ye.m.position.set(Ye.x,Ye.low+Ye.up*Ue.up*(1+.45*bi(nn(ce*5))),.12+Ye.up*.4),Ye.m.rotation.set(De,Xi+Go(.2*nn(ce+rt),.55*nn(ce*3),Ye.up),0)}),be&&be.done>=0){let Ye=be.done;be.done+=B;let rt=Yi((be.done-.35)/.7,0,1);m.mateHead(M,!0);let Lt=wt[be.pick];rt<1?(Ce.visible=!0,k.set(_e.position.x+Lt.x,1.3,_e.position.z+.12).lerp(M,zs(rt)),k.y+=nn(rt*Xi)*2.6,Ce.position.copy(k),Ce.rotation.set(0,Xi+zs(rt)*Xi*5,0)):(Ce.visible=!1,a.hat||(a.hat=Lt.n,a.lost=!1,m.party(1.4),Pc(6))),be.done>1.9&&(be=null,a.stage="go",document.body.classList.remove("shop"))}}let I=()=>{let B=-1,ce=.34;return wt.forEach((re,we)=>{re.m.getWorldPosition(k),k.y+=(re.mid||.6)+yc(k.x,k.z,g.position),k.project(g);let st=Math.hypot((k.x-c.x)*g.aspect,k.y-c.y);st<ce&&(ce=st,B=we)}),B},ee=new At,Te=new At;n.add(ee),ee.scale.setScalar(A0),ee.add(Te),Te.position.set(0,1.4,-1);let ue=f("chestBase",gt({lump:.45,freq:.5,round:!0}),ee);ue.geometry.computeBoundingBox();let Ae=ue.geometry.boundingBox.max.x*A0,Fe=ue.geometry.boundingBox.max.z*A0;f("chestLid",ue.material,Te);let G=f("chestBaseFar",ue.material,ee),Ne=f("chestLidFar",ue.material,Te),Je=Te.children[0],dt=x("chest",A0),Z=["#46a04a","#7dbb3c","#2f8a6b"],ze=[["flowerPink","flowerPurple","flowerBlue"].map(B=>Gt(e[B])),Z.map(B=>Gt(ur(e.jungleLeaf,"jungle",B))),[0,1,2].map(()=>Gt(e.lamb)),[0,1,2].map(()=>Gt(e.cog))],tt=9,at=9,St=ze[0].map(B=>{let ce=new Wi(B,gt({lump:.4,freq:.8,glow:.05}),at);return ce.frustumCulled=!1,n.add(ce),ce}),pt=new Wi(P,Zn(l,.78),at*3);pt.renderOrder=-3,pt.frustumCulled=!1,n.add(pt);let Kt=[-1.35,-1.35,0,-1.48],je=[e.flowerPink,e.jungleLeaf,null,e.cog].map((B,ce)=>B&&Array.from({length:9},(re,we)=>{let st=Wo(Kt[ce]*we/8),Ye=nn(Kt[ce]*we/8),rt=0;for(let Lt=0;Lt<B.n;Lt++)rt=Ri(rt,Math.hypot(B.pos[Lt*3],B.pos[Lt*3+1])*st+B.pos[Lt*3+2]*Ye);return rt})),cn=B=>{let ce=Yi(B,0,1)*8,re=qr(7,wh(ce));return Go(je[a.place][re],je[a.place][re+1],ce-re)},Ut=[],xt=B=>{let ce=.7*B.k;return Ri(...[[0,0],[ce,0],[-ce,0],[0,ce],[0,-ce]].map(([re,we])=>m.under(ti-B.z-we,y(ti)+B.x+re)))},fn=(B,ce)=>{if(a.place!==2)return 0;let re=Ri(bi(B)/5.4,ce/2.9);return Lg*(1-zs((re-.82)/.26))},bn=9,jt={t:0,lid:0,vl:0,hopT:9},me=new En,Xe=new ii,Ie=new Zi,$e=Oi();function Tt(B,ce){for(let re=0;re<B;re++)Ut.push({yaw:Xi+(Ks()-.5)*2.4,x:(Ks()-.5)*2.6,y:2.4+a.high,z:(Ks()-.5)*1.2,vx:(Ks()-.5)*8,vy:ce+Ks()*4.5,vz:(Ks()-.35)*6,r:Ks()*6,w:(Ks()-.5)*9,k:(.55+Ks()*.45)*(a.place===2?1.5:1),t:0});for(;Ut.length>at*3;)Ut.shift()}function Rt(B,ce){let re=a.mode!=="title"&&ti-a.run<bl();ee.visible=dt.visible=re;for(let te of[...St,pt])te.visible=re&&Ut.length>0;if(!re)return;G.visible=Ne.visible=ti-a.run>70,ue.visible=Je.visible=!G.visible,a.stage==="gone"&&m.travel();let we=y(ti),st=v(ti);jt.t+=B,jt.hopT+=B,bn+=B,a.chestT=jt.t;let Ye=a.place===2;a.stage==="go"&&a.run>=dv-.4&&(a.stage="chest",jt.t=0,document.body.classList.add("chest"),zo());let rt=0,Lt=0,Ue=0;if(a.stage==="chest"){let te=jt.t%1.5;Lt=te<.5?.45*nn(te/.5*Xi):0,Ue=te<.5?.05*nn(te*38):0,rt=te<.5?.12*nn(te/.5*Xi):0}if(a.stage==="open"&&(rt=1.95,jt.t>(Ye?3.3:jt.show||1.5)&&(a.stage="end",jt.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),m.ended())),a.stage==="end"&&(rt=1.95),a.stage==="leap"&&(rt=jt.t>Sh+.05?0:1.95,jt.t>Sh*.6&&!jt.stuck&&(jt.stuck=!0,ml(),m.party(.9)),jt.t>Sh+.05&&!jt.shut&&(jt.shut=!0,jt.hopT=0,ts(),zo(),Tt(Ye?3:12,5)),jt.t>Sh+1.4)){a.stage="gone";return}jt.hopT<.45&&(Lt=.7*nn(jt.hopT/.45*Xi),Ue=.07*nn(jt.hopT*40)),jt.vl+=((rt-jt.lid)*160-jt.vl*13)*B,jt.lid=Ri(0,jt.lid+jt.vl*B),Te.rotation.x=-jt.lid,ee.position.set(we,Lt+a.high,st),ee.rotation.z=Ue,dt.position.set(we,.06+a.high,st),dt.scale.setScalar(Ye?.62:1),Ut.forEach(te=>{te.t+=B,te.bed=Ye?0:xt(te);let Ht=te.low=Ye?fn(te.x,te.z):te.bed+cn(1)*te.k;te.y<Ht&&!te.vy&&(te.y=Ht),Ye&&te.y<=Ht+.01&&te.vy<=0&&Ks()<B*.55&&(te.vy=3.4,te.turn=(Ks()-.5)*2),te.turn&&(te.yaw+=te.turn*B*2,te.y<=Ht&&(te.turn=0)),(te.y>Ht||te.vy>0)&&(te.vy-=12*B,te.x+=te.vx*B,te.y+=te.vy*B,te.z+=te.vz*B,te.r+=te.w*B,te.y<Ht&&(te.y=Ht,te.vy=te.vy<-3?-te.vy*.35:0,te.vx*=.5,te.vz*=.5,te.vy||(te.vx=te.vz=0)))}),Ut.forEach((te,Ht)=>{if(te.vy>0)return;let ut=.8*te.k,Ot=xo(7,B);for(let ai=0;ai<Ht;ai++){let On=Ut[ai];if(On.vy>0)continue;let $t=te.x-On.x,gn=te.z-On.z,qn=ut+.8*On.k,q=Math.hypot($t,gn)||.01;if(q>=qn)continue;let oe=(qn-q)/q*.5*Ot;$t=($t||.01)*oe,gn*=oe,te.x+=$t,te.z+=gn,On.x-=$t,On.z-=gn}let Qt=Ae+ut-bi(te.x),fi=Fe+ut-bi(te.z);if(Qt>0&&fi>0&&(Qt<fi?te.x+=(te.x<0?-Qt:Qt)*Ot*1.6:te.z+=(te.z<0?-fi:fi)*Ot*1.6),Ye&&a.stage!=="leap"){let ai=te.x-a.o,On=te.z-(ti-a.run),$t=1.3+ut-bi(ai),gn=3+ut-bi(On);$t>0&&gn>0&&(te.x+=(ai<0?-$t:$t)*Ot*1.6)}}),St.forEach((te,Ht)=>{for(let ut=0;ut<at;ut++){let Ot=Ut[ut*3+Ht];if(!Ot)me.makeScale(0,0,0);else{let ai=Ye?Ot.landed=Ot.landed||Ot.y<fn(Ot.x,Ot.z)+.02:Ot.vy<=0&&Ot.y<Ot.low+.9*Ot.k?1:0;Ot.flat=(Ot.flat||0)+(ai-(Ot.flat||0))*xo(8,B),me.compose(k.set(we+Ot.x,Ye?Ot.y:Ri(Ot.y,Ot.bed+cn(Ot.flat)*Ot.k),st+Ot.z),Ye?Xe.setFromEuler(Ie.set(nn(Ot.r)*.9*(1-Ot.flat),Ot.yaw,Wo(Ot.r)*.9*(1-Ot.flat))):Xe.setFromEuler(Ie.set(Kt[a.place]*Ot.flat,0,Ot.r)),$e.setScalar(Ot.k*qr(1,Ot.t*6)))}te.setMatrixAt(ut,me);let Qt=Ot&&!Ye?Yi(1-(k.y-Ot.bed-.3)/3,0,1):0,fi=Qt*(Ot?Ot.k*(2.4+1.9*Qt):0);me.makeScale(fi,1,fi),Qt&&me.setPosition(we+Ot.x-.14*Ot.k,Ot.bed+.03,st+Ot.z+.06),pt.setMatrixAt(ut*3+Ht,me)}te.instanceMatrix.needsUpdate=!0}),pt.instanceMatrix.needsUpdate=!0}let it=[[Oi(4.4,8.4,24),Oi(0,3.5,-4)],[Oi(7.4,7,8.5),Oi(3.9,5.7,-18)],[Oi(7.6,8.4,30),Oi(-.6,4.3,-2)]],yt={on:!1,p:Oi(),l:Oi()},un=0,qt=av({scene:n,M:e,blob:l,G:a,act:m,X:y,Z:v,seen:bl,camera:g,next:_,onward:d,met:u}),mn=uv({scene:n,M:e,blob:l,sheet:r,geo:t,G:a,act:m,X:y,Z:v,seen:bl,camera:g,next:_,onward:d,met:u}),Ct=fv({scene:n,M:e,blob:l,sheet:o,geo:t,G:a,act:m,X:y,Z:v,seen:bl,camera:g,onward:d,met:u}),an={snag:f("snag",p,n),fish:f("fish",p,n),flower:f("flowerPink",p,n)},sn=3.2;for(let B in an)an[B].visible=!1;let Ft=null,hi=0,oi=null,Gn=Oi(),mi=Oi(),In=()=>{if(a.place>1||!d()||a.stage!=="go"||a.mode!=="collect"||a.tall||Me||Ft)return null;let B=Ri(a.speed,4),ce=V&&!V.how&&!u.has(V.d)&&R[a.place].root.visible?V.d:null,re=ce?(ce.at+1.3-a.run)/B:9;if(re<sn&&re>.1)return{food:"snag",long:qr(.55,Ri(.12,re*.7)),who:ce};if(a.place){let Ye=qt.hungry(sn);return Ye?{food:"flower",long:.5,who:Ye}:null}let we=Ea.find(Ye=>a.run<Ye.at),st=we?(we.at-a.run)/B:9;return we&&!u.has(we)&&st<sn+.4&&st>.35?{food:"fish",long:.75,who:we}:null};function N(){if(a.place>1)return A().press();let B=In();return B?(m.hand(Gn),Ft={...B,t:0,from:Gn.clone(),p:Gn.clone(),done:!1},u.add(B.who),yh(),m.count("fed"),B.food==="snag"?(V.how="fed",V.t=0,V.ate=!1,V.wait=B.long,R[a.place].snack.geometry=t.snag):B.food==="flower"?qt.feed(B.long):B.who.side=a.o>0?-1:1,!0):!1}function se(B,ce){let re=In();hi+=((re?1:0)-hi)*xo(14,B),a.hold=!!re,a.five=a.place>1?A().five:0,a.brace=a.place>1&&A().holding,re&&(oi=re.food);for(let rt in an)an[rt].visible=!1;if(m.hand(Gn),oi&&hi>.03&&!Ft){let rt=an[oi];rt.visible=!0,rt.scale.setScalar(.72*hi),rt.position.set(Gn.x,Gn.y+(oi==="flower"?.5:oi==="fish"?.42:.22)*hi+.06*nn(ce*9),Gn.z),rt.rotation.set(oi==="fish"?1.2:0,oi==="fish"?0:.3,(oi==="fish"?.35:.16)*nn(ce*(oi==="fish"?24:9)))}if(!Ft)return;let we=an[Ft.food],st=R[a.place].head;Ft.t+=B;let Ye=qr(1,Ft.t/Ft.long);Ft.food==="snag"?(H.set(0,-.14,-1.42),st.updateWorldMatrix(!0,!1),st.localToWorld(H)):Ft.food==="flower"?qt.mouth(H):H.set(y(Ft.who.at)+Ft.who.side*7,.1,v(Ft.who.at)),Ft.done||(mi.copy(Ft.p),Ft.p.lerpVectors(Ft.from,H,Ye),Ft.p.y+=nn(Ye*Xi)*(Ft.food==="fish"?3:1.5),we.visible=!0,we.scale.setScalar(Go(.72,1.05,Ye)),we.position.copy(Ft.p),we.rotation.set(Ft.t*9,Ft.food==="fish"?Xi/2*-Ft.who.side:0,0)),Ye>=1&&!Ft.done&&(Ft.done=!0,Ft.food==="snag"?(x0(),vh()):Ft.food==="fish"?(Dc(),vh(),m.drops(H,16,4),m.treat(k.copy(H).setY(1),3),m.party(1.2)):(vh(),m.treat(H,3),m.party(1.2))),Ft.done&&Ft.food==="flower"&&qt.root.visible&&Ft.t<5?(we.visible=!0,we.scale.setScalar(1),we.position.copy(H),we.position.y-=.35,we.rotation.set(.5,0,.3*nn(ce*6))):Ft.done&&(Ft=null)}function Re(B){if(a.stage==="shop"&&be&&be.done<0&&be.t>.5){if(B){let re=I();if(re<0)return!0;be.pick=re}let ce=qr(mv,_t.coins);return be.done=0,Ce.geometry=t[wt[be.pick].n],m.pay(ce,k.set(_e.position.x,2.4,_e.position.z)),gh(ce),m.price(0),!0}return a.stage==="chest"&&jt.t>.4?(a.stage="open",jt.t=0,jt.vl=6,gl(),zo(),a.place===3?jt.show=m.reveal():uo(),Tt(a.place===2?tt:at*3,6),m.burst(k.set(y(ti),2.6+a.high,v(ti)),26,6),a.place!==3&&m.party(2),!0):(a.stage==="open"&&(bn=0),a.stage!=="go")}let ae=Array.from({length:40},()=>({})),Ee=[],Oe=0,Nt=(B,ce,re,we,st,Ye=null,rt=null,Lt=!1)=>{Oe<ae.length&&Ee.push(Object.assign(ae[Oe++],{x:B,z:ce,r:re,low:we,top:st,hit:Ye,who:rt,tall:Lt}))},vt=B=>{B.vy-=7,m.drops(k.copy(B.g.position).setY(.2),8,2.6)};function It(){if(Ee.length=Oe=0,a.place===1?qt.solids(Nt):a.place>1&&A().solids(Nt),a.place<2&&R[a.place].root.visible){let B=R[a.place].head.getWorldDirection(H);for(let ce of a.place?[.5,1.6]:[.2,1.2])Nt(L.x-B.x*ce,L.z-B.z*ce,a.place?1.15:.75,L.y-B.y*ce-(a.place?1.1+.5*ce:.6+.4*ce),L.y+1,null,null,!0)}for(let B of ne)B.g.visible&&B.y>-2.6&&Nt(B.g.position.x-nn(B.turn)*-.5,B.g.position.z+Wo(B.turn)*.5,.95,-1,B.y+2.5,vt,B);if(ee.visible&&a.place!==2)for(let B of[-1.45,0,1.45])Nt(y(ti)+B,v(ti),1.95,0,2.6,null,null,!0);return Ee}return{solid:It,whip:B=>a.place===2?mn.whip(B):null,press:Re,skipShop(){be&&be.done<0&&(be=null,a.stage="go",document.body.classList.remove("shop"),m.price(0))},pick(B){be&&be.done<0&&(c.seen=!1,be.pick=Yi(be.pick+B,0,2),ko())},fresh(){St.forEach((B,ce)=>{B.geometry=ze[a.place][ce]}),a.high=a.place===2?Lg:0,qt.root.visible=a.place===1,qt.fresh(),mn.fresh(),Ct.fresh(),u.clear(),Ft=null,hi=0,oi=null,a.hold=!1;for(let B in an)an[B].visible=!1;V=null,Me=null,Ve.clear(),be=h=null,Ce.visible=R[0].snack.visible=R[1].snack.visible=!1,Ut.length=0,jt={t:0,lid:0,vl:0,hopT:9};for(let B of ne)B.o=4,B.y=de,B.v=B.vy=B.froth=B.pitch=0,B.duck=null;a.gap=0},speed(B){if(a.stage!=="go")return 0;if(a.f<0)return B;let ce=re=>{let we=re-a.run;we>-3&&(B=qr(B,Ri(we*1.5,.8)))};if(a.place===3&&(B=Ct.speed(B)),a.lost)for(let re of wl(a))a.run<re.at+1.5&&ce(re.at+1.2);return a.run>ti-60&&ce(dv+.2),B},edge(B,ce){let re=ce??a.run,we=a.tall&&ce===void 0?1:0,st=8.8,Ye=(rt,Lt,Ue)=>{let te=bi(rt-re)-Lt;te<28&&(st=qr(st,Go(Ue,8.8,zs(Yi(te/28,0,1)))))};for(let rt of wl(a))B>0&&Ye(rt.at,5+we,5-1.7*we);if(a.place<3&&Ye(Ns,4+we,4.7-.7*we),a.place===3)return Ct.edge(st,B,Ye),qr(st,Ct.inner(B,re));if(a.place<2)for(let rt of Sl)rt.side===B&&Ye(rt.at,9+3*we,7.2-2.7*we);for(let rt of Ml(a))Ye(rt.at,9,7.2);return st},drift(B){if(a.f<0)return B;if(a.run>ti-45)return 0;if(a.lost){for(let ce of wl(a))if(bi(ce.at-6-a.run)<16)return 3.3}return a.place===3?Ct.drift(a.mode==="collect"?Ct.wander(B):B):a.mode!=="collect"?B:a.place>1?mn.drift(B):(Sl.forEach(ce=>{ce.at-a.run<36&&a.run<ce.at+3&&(B=-ce.side*2)}),a.place?qt.drift(B):(Ea.forEach((ce,re)=>{let we=ce.at-a.run;we<40&&we>-4&&(we>38&&(a.dodge=ne[0].o>0?-1:1),B=a.plan.cut===re?ne[0].o:ce.sharks>1?0:3.3*a.dodge)}),B))},get lookAtStall(){return!!be},get friend(){return a.f>0&&a.place<2&&R[a.place].root.visible&&L.z<v(a.run-6)?L:null},get cutting(){return!!Me},get tied(){return a.place===3&&Ct.tied},coinAt(B){if(a.place===3)return 0;if(a.place>1)return mn.coinAt(B);let ce=Sl.find(we=>B>we.at-30&&B<we.at+10);if(ce)return-ce.side*3.3;if(!a.place)return 0;let re=Lo.find(we=>B>we.at-26&&B<we.at+9);return re?re.dir*4.4:0},get hungry(){return!!(a.place>1?A().meal():In())},feed:N,shift(B){L.z+=B,qt.shift(B),mn.shift(B),Ct.shift(B),Ft&&(Ft.from.z+=B,Ft.p.z+=B)},busy(B,ce){return a.place===3?Ct.busy(B,ce):(a.place>1?[...sl,...rl,...th]:[...Sl,...a.place?nl:Ea]).some(re=>B>re.at-42&&B<re.at+14)},lead(B,ce){a.place===3&&Ct.lead(B,ce)},step(B,ce){un=B,se(B,ce),J(),he(B,ce),a.place===1&&qt.step(B,ce),a.place===2&&mn.step(B,ce),a.place===3&&Ct.step(B,ce);let re=ct(B,ce);return D(B,ce),Rt(B,ce),re},leap(){return a.stage==="leap"?Yi(jt.t/Sh,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&jt.t>.4&&bn>.7},poke(){bn=0},dive(){this.choosing&&(a.stage="leap",jt.t=0,m.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),Bo())},camera(B,ce){if(be)return B.set(w(be.q)+5.9,3.1,v(be.q.at)+7.6),ce.set(w(be.q)+6.5,1.95,v(be.q.at)),!0;if(Me&&Me.t<We+.15)return B.set(y(a.run)+a.o+8.2,4.2,v(a.run)+6.2),ce.set(y(a.run)+a.o-.3,1.2,v(a.run)+.2),!0;if(a.place===3&&Ct.camera(B,ce))return!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place===2){let re=y(ti),we=v(ti),st=a.stage==="end"?it[2]:a.stage==="open"&&jt.t>.75&&jt.t<2.85?it[1]:it[0],Ye=yt.on?1-yv(-3.4*un):1;return yt.on=!0,yt.p.lerp(st[0],Ye),yt.l.lerp(st[1],Ye),B.set(re,0,we).add(yt.p),ce.set(re,0,we).add(yt.l),!0}if(yt.on=!1,a.stage!=="go"&&a.stage!=="shop"){let re=y(ti),we=v(ti);return a.stage==="end"?(B.set(re+11.6,6,we+20.6),ce.set(re-1.3,1.5,we+3.4)):(B.set(re+9.6,5,we+16.2),ce.set(re-1.2,2.3,we+3)),!0}return!1},hint(B){return a.stage==="chest"&&jt.t>1?(B.set(y(ti)+.4,1.2+a.high,v(ti)+1.6),!0):be&&be.done<0&&be.t>2.5&&!c.seen?(wt[be.pick].m.getWorldPosition(B),B.y+=.4,!0):!1},showAll(B){for(let[ce]of U)ce.frustumCulled=!B;qt.showAll(B),mn.showAll(B),Ct.showAll(B),B&&(qt.root.visible=!0);for(let ce of[z,...R.flatMap(re=>[re.root,re.snack,...re.shades]),...ne.flatMap(re=>[re.g,re.f]),_e,Dt,Ce,...Object.values(an),ee,dt,...St,pt,...U.flat()])ce.visible=B;B&&Ut.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:B=>a.place===3?Ct.gaze(B):0,tight:(B,ce)=>a.place===3&&Ct.tight(B,ce)||a.place<3&&bi(B-Ns)<3,headroom:()=>a.mode==="title"?1:a.place===3?Ct.headroom():Ns-a.run<15&&Ns-a.run>-3?0:1,low:()=>a.place===3&&a.mode!=="title"?Ct.low():0,test:{sharks:ne,critters:qt,wild:mn,flock:Ct,met:u,FOOD:an,hp:L,SIP:K,BEASTS:R,get toss(){return Ft},get bite(){return V},get shop(){return be},get chest(){return jt},petals:Ut,hats:wt}}}var{sin:ds,cos:c3,max:El,min:_v,abs:Fg,exp:bv,PI:Mh}=Math,Bg=(n,e,t)=>n<e?e:n>t?t:n,Ci=(n,e,t)=>n+(e-n)*t,C0=(n,e)=>1-bv(-n*e),u3=n=>(n=Bg(n,0,1),n*n*(3-2*n)),Og=n=>(n=Bg(n,0,1)-1,1+2.4*n*n*n+1.4*n*n),Bc=.53,I0=3.4,kg=.72,Ta=-.3,zg=.88,P0=[0,1.36,2.66],L0=.78;function Sv(n,e,t,i,s){let r=new At,o=new At,l=[...ro];r.visible=!1,r.add(o);let a=(p,b,C)=>{let R=new bt(p,b);return R.frustumCulled=!1,C.add(R),R},c=p=>{let b=new At;return p.add(b),b},g={},m=(p,b,C,R=i)=>{let[P,z]=g[p]||(g[p]=Rc(n,e,p,b));return a(P,t.mats[b==="teal"?0:1],C),a(z,R,C),C},f=m("botCab","teal",c(o)),x=m("botNose","teal",c(o)),_=a(n.get("botHips"),i,o),T=m("botHead","teal",c(o),s);T.rotation.order="YXZ";let d=[-1,1].map(p=>{let b=m("botArm","teal",c(o),s),C=c(b);a(g.botFore?g.botFore[0]:(g.botFore=Rc(n,e,"botFore","tray"))[0],t.mats[1],C);let R=g.botCuff||(g.botCuff=Rc(n,e,"botFore","teal",g.botFore[1]));return a(R[0],t.mats[0],C),a(R[1],s,C),C.position.y=-1.02,{g:b,fore:C,s:p,x:0,z:.2,b:.5}}),u=[-1,1].map((p,b)=>{let C=c(r),R=m(b?"botLegR":"botLegL","tray",c(C)),P=m("botBoot","teal",c(C)),z=[b,b+2].map(L=>({m:a(n.get("wheel"),s,C),from:jd[L],z:L<2?-.6:.6}));return{g:C,tray:R,boot:P,wheels:z,s:p,x:0,z:0}}),y=a(n.get("key"),s,o),v=0,w=0,A=0,S=0;return{root:r,torso:o,head:T,seat:l,key:y,land(p){w=_v(1,p)},step(p,b,{k:C,speed:R,steer:P=0,lean:z=0,up:L=0,party:H=!1,five:F=0,face:k=0,look:M=0,spin:V=0,roll:O=0,still:U=!1}){let J=(_e,Qe)=>u3((C-_e)/(Qe-_e)),he=Og(J(.08,.66)),K=J(.1,.6),X=J(.3,.66),de=Og((C-.48)/.34),ge=Og((C-.7)/.3),Pe=_v(1,R/9)*J(.8,1),ne=Math.floor(v*2);v+=p*(R>.5?.55+.35*Pe:0);let We=ds(v*2*Mh)*Pe,pe=L>.5&&C>.8?1:0;w*=bv(-5*p),S+=(pe-S)*C0(12,p);let ye=w*c3(w*9)*.16;r.scale.set(Ci(1,zg,he)*(1+ye*.4),Ci(1,zg,he)*(1-ye),Ci(1,zg,he)*(1+ye*.4)),A+=(k-A)*C0(5,p),r.rotation.set(0,A,0),r.position.x=.24*We*J(.8,1);let Q=U?.05*Fg(ds(b*5.2))+(H?.22*Fg(ds(b*7)):0):.1*Fg(We),Me=Ci(Bc,I0,he);o.position.set(0,Me+(Q-.16*J(0,.1)*(1-J(.1,.3)))*(C<1?C:1),Ta),o.rotation.set((.1*Pe-.16*S)*J(.7,1),-.16*We,(-z*1.4-.1*We+(U?(H?.1:.03)*ds(b*(H?7:2.1)):0))*J(.6,1),"YXZ"),f.position.set(0,-Bc,-Ta),x.position.set(0,-Bc,-Ta+.95*J(.34,.74)),_.scale.setScalar(El(.01,X)),T.position.set(0,Ci(.9,1.77,ge),-.34),T.scale.setScalar(El(.01,ge)),T.rotation.set(-.1*Pe+.05*ds(b*2.3)+.12*S,Bg(M-P*1.2,-1,1),.07*ds(b*1.7)+.1*We),d.forEach(_e=>{let Qe=_e.s*We,et=.75*Qe,Dt=.3+.12*Pe,Be=.75+.35*Qe;S>.5?(et=-.2,Dt=2.35+.18*ds(b*17+_e.s),Be=.25):F===_e.s?(et=.55,Dt=1.75+.1*ds(b*9),Be=.35):H?(et=.2,Dt=_e.s>0?2.45+.35*ds(b*9):1.5+.35*ds(b*7),Be=_e.s>0?.35+.3*ds(b*9):.9):U&&(et=.08*ds(b*2.1),Dt=.28+.05*ds(b*2.1+_e.s),Be=.45);let De=C0(11,p);_e.x+=(et-_e.x)*De,_e.z+=(Dt-_e.z)*De,_e.b+=(Be-_e.b)*De,_e.g.position.set(_e.s*Ci(.5,1.42,de),Ci(.9,1.47,de),Ci(0,-.25,de)),_e.g.scale.setScalar(El(.01,de)),_e.g.rotation.set(_e.x,0,_e.s*_e.z*J(.5,.95)),_e.fore.rotation.set(_e.b,0,0)}),u.forEach(_e=>{let Qe=El(0,-_e.s*We),et=El(0,_e.s*We),Dt=S*_e.s,Be=-.42*Qe+.16*et,De=.26*Qe;S>.01&&(Be=Ci(Be,.75*Dt,S),De=Ci(De,.1,S)),U&&H&&(Be=0,De=.1*El(0,_e.s*ds(b*7)));let Ge=C0(pe?10:16,p),qe=J(.7,1);_e.x+=(Be-_e.x)*Ge,_e.z+=(De-_e.z)*Ge,_e.g.position.set(_e.s*kg,Me,Ta),_e.g.rotation.set(_e.x*qe,-_e.s*.3*Qe*qe,_e.s*_e.z*qe),_e.tray.position.set(-_e.s*Ci(kg,.6,K),Ci(-Bc,.1,K),Ci(-Ta,-1.05,K)),_e.tray.rotation.x=Mh/2*K,_e.tray.scale.z=Ci(1,.77,K),_e.boot.position.set(0,-I0,-.05),_e.boot.scale.setScalar(El(.01,X)),X<1&&(_e.boot.position.y=Ci(-Me+.5,-I0,X)),_e.wheels.forEach(Y=>{let mt=J(.12,.6);Y.m.position.set(Ci(Y.from[0]-_e.s*kg,0,mt),Ci(Y.from[1]-Me,.52-I0,mt)+.5*ds(mt*Mh),Ci(Y.from[2]-Ta,Y.z-.05,mt)),Y.m.rotation.x=O})});let Ve=J(.2,.62);y.position.set(0,Ci(P0[1]-Bc,.7,Ve)+.6*ds(Ve*Mh),Ci(P0[2]-Ta,.52,Ve)),y.rotation.z=V,y.scale.setScalar(Ci(L0,1.15,Ve));let ct=J(.18,.78);return l[0]=Ci(ro[0],-1.42,ct),l[1]=Ci(ro[1]-Bc,1.84,ct)+1.3*ds(ct*Mh),l[2]=Ci(ro[2]-Ta,-.25,ct),Pe>.2&&!pe&&Math.floor(v*2)!==ne}}}var{sin:As,cos:Eh,exp:h3,max:Vc,min:Hc,abs:Wc,hypot:Rv,floor:f3,PI:Cv}=Math,N0={surf:[.62,2.29,-.55,0],duck:[0,1.52,-1.9,0],teddy:[0,1.29,-2.8,0],horns:[0,1.62,-2.9,0],cat:[-.3,2.32,-.55,0],sunnies:[0,1.86,-1.4,0],flowers:[0,0,0,1],dog:[.5,1.07,1.72,1],flag:[-1,2.44,.14,1],balloons:[-1.08,1.5,2.5,1],pinwheel:[.96,2.44,.14,1],rocketL:[-1.36,1.18,1.18,1],rocketR:[1.36,1.18,1.18,1]},D0=Object.keys(N0),Iv=(n,e)=>{let t=new Map,i=[],s=[],r=[],o=[];for(let l=0;l<n.idx.length;l+=3){let a=[n.idx[l],n.idx[l+1],n.idx[l+2]];if(a.every(c=>e(n.pos[c*3],n.pos[c*3+1],n.pos[c*3+2])))for(let c of a){let g=t.get(c);g===void 0&&(g=i.length/3,t.set(c,g),i.push(...n.pos.slice(c*3,c*3+3)),s.push(...n.nrm.slice(c*4,c*4+4)),r.push(...n.col.slice(c*4,c*4+4))),o.push(g)}}return{pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}};function qo(n,e,t,i=1e9){let{pos:s,idx:r}=n,[o,l,a]=e,[c,g,m]=t,f=i,x=-1;for(let A=0;A<r.length;A+=3){let S=r[A]*3,p=r[A+1]*3,b=r[A+2]*3,C=s[p]-s[S],R=s[p+1]-s[S+1],P=s[p+2]-s[S+2],z=s[b]-s[S],L=s[b+1]-s[S+1],H=s[b+2]-s[S+2],F=g*H-m*L,k=m*z-c*H,M=c*L-g*z,V=C*F+R*k+P*M;if(Wc(V)<1e-12)continue;let O=o-s[S],U=l-s[S+1],J=a-s[S+2],he=(O*F+U*k+J*M)/V;if(he<0||he>1)continue;let K=U*P-J*R,X=J*C-O*P,de=O*R-U*C,ge=(c*K+g*X+m*de)/V;if(ge<0||he+ge>1)continue;let Pe=(z*K+L*X+H*de)/V;Pe>1e-4&&Pe<f&&(f=Pe,x=A)}if(x<0)return null;let[_,T,d]=[r[x]*3,r[x+1]*3,r[x+2]*3],u=[0,1,2].map(A=>s[T+A]-s[_+A]),y=[0,1,2].map(A=>s[d+A]-s[_+A]),v=[u[1]*y[2]-u[2]*y[1],u[2]*y[0]-u[0]*y[2],u[0]*y[1]-u[1]*y[0]],w=Rv(...v)||1;return{p:[o+c*f,l+g*f,a+m*f],n:v.map(A=>A/w),d:f}}var Pv=(n,e)=>{let t=0,i=0;for(let{m}of n)t+=m.pos.length/3,i+=m.idx.length;let s=new Float32Array(t*3),r=new Int8Array(t*4),o=new Uint8Array(t*4),l=new Uint16Array(i),a=new fe,c=0,g=0;for(let{m,at:f,q:x,size:_}of n){let T=m.pos.length/3;for(let d=0;d<T;d++)a.fromArray(m.pos,d*3).multiplyScalar(_).applyQuaternion(x).add(f).toArray(s,(c+d)*3),a.set(m.nrm[d*4],m.nrm[d*4+1],m.nrm[d*4+2]).applyQuaternion(x),r[(c+d)*4]=a.x,r[(c+d)*4+1]=a.y,r[(c+d)*4+2]=a.z,r[(c+d)*4+3]=m.nrm[d*4+3];o.set(m.col,c*4);for(let d=0;d<m.idx.length;d++)l[g+d]=m.idx[d]+c;c+=T,g+=m.idx.length}return e({pos:s,nrm:r,col:o,idx:l})},wv=null,Mv=new fe(0,0,1),Ev=new fe(0,1,0);function d3(n,e,t){wv||=[-.72,-.24,.24].map(r=>{let o=Iv(n.toyGarland,(a,c,g)=>Wc(a-r)<.235&&g>2.62),l=o.pos.slice();for(let a=0;a<l.length;a+=3)l[a]-=r,l[a+1]-=1.33+.05*As((r+.72)/.48*2),l[a+2]-=2.745;return{...o,pos:l}});let i=[],s=(r,o)=>{let l=qo(e,r,o);if(!l)return;let a=i.length,c=new fe(...l.n);c.dot(new fe(...o))>0&&c.negate(),i.push({m:wv[a%3],at:new fe(...l.p),q:new ii().setFromUnitVectors(Mv,c).multiply(new ii().setFromAxisAngle(Mv,a*1.3)),size:t.size||1})};(t.side||[]).forEach((r,o)=>{for(let l of[-1,1])s([l*4,t.y+(t.wave??.05)*As(o*2.2+l),r],[-l,0,0])});for(let[r,o]of t.back||[])s([r,o,6],[0,0,-1]);for(let[r,o]of t.top||[])s([r,6,o],[0,-1,0]);return Pv(i,Gt)}function U0(n,e,{low:t=.9,n:i=42,keep:s=[],size:r=1}){let{pos:o,idx:l}=e,a=[],c=0,g=7,m=()=>(g=g*16807%2147483647)/2147483647,f=[],x=new fe,_=new fe,T=new fe,d=new fe,u=new fe,y=new fe;for(let v=0;v<l.length;v+=3)d.fromArray(o,l[v]*3),u.fromArray(o,l[v+1]*3),y.fromArray(o,l[v+2]*3),c+=_.subVectors(u,d).cross(T.subVectors(y,d)).length(),a.push(c);for(let v=0;v<i*9&&f.length<i;v++){let w=m()*c,A=0,S=a.length-1;for(;A<S;){let P=A+S>>1;a[P]<w?A=P+1:S=P}let p=A*3;d.fromArray(o,l[p]*3),u.fromArray(o,l[p+1]*3),y.fromArray(o,l[p+2]*3);let b=m(),C=m();b+C>1&&(b=1-b,C=1-C),_.subVectors(u,d),T.subVectors(y,d);let R=_.clone().cross(T).normalize();x.copy(d).addScaledVector(_,b).addScaledVector(T,C),!(x.y<t||R.y<-.25||s.some(([P,z,L,H=.62])=>Rv(x.x-P,(x.y-z)*.5,x.z-L)<H)||f.some(P=>P.at.distanceToSquared(x)<.2*r*r))&&(qo(e,[x.x+R.x*.02,x.y+R.y*.02,x.z+R.z*.02],[R.x,R.y,R.z],2.4)||f.push({m:n.woolTuft,at:x.clone(),q:new ii().setFromUnitVectors(Ev,R).multiply(new ii().setFromAxisAngle(Ev,m()*6)),size:r*(.62+m()*.42)}))}return Pv(f,Gt)}var p3=[.62,2.39,-.455],Tv=[-.595,.595],Hg=new Zi(0,0,0,"YXZ"),Av=new ii;function m3(n,[e,t,i]){let s=i.size||1,r=i.turn||0,o=i.side||0,l=i.tip||0,a=[],c=[],g=new fe,m=(p,b,C)=>Av.setFromEuler(Hg.set(p,b,C,"YXZ")),f=(p,b)=>{let C;if(o){let R=i.y-b*Eh(l)-p*As(l),P=t+p*Eh(l)-b*As(l),z=qo(n,[o*9,R,P],[-o,0,0]);C=z&&z.p[0]*o>0?[z.p[0],R,P]:null}else{let R=e+As(r)*p+Eh(r)*b,P=t+Eh(r)*p-As(r)*b,z=qo(n,[R,9,P],[0,-1,0]);C=z?[R,z.p[1],P]:null}return C&&{l:p,a:b,q:C,up:o?C[0]*o:C[1]}};for(let p of Tv)for(let b of[-.24,0,.24])for(let C of[-.1,0,.1]){let R=f((p+C)*s,b*s);R&&a.push(R)}for(let p=-1.44;p<1.46;p+=.12)for(let b of[-.18,0,.18]){let C=f(p*s,b*s*(Wc(p)>1.1?.5:1)),R=(p+.095)/1.6;C&&c.push({q:C.q,u:(.155-(R<0?.17:.06)*R*R)*s})}let x=p=>Vc(-9,...a.filter(p).map(b=>b.up)),_=x(p=>p.l<0),T=x(p=>p.l>0),d=Tv[1]*2*s,u=!i.flat&&_>-9&&T>-9?(_-T)/d:0,y=o&&!i.flat&&a.length?(x(p=>p.a<-.1*s)-x(p=>p.a>.1*s))/(.48*s):0;o?m(l,-Math.atan(u)*o,o*(-Cv/2+v3(Math.atan(y),.6))):m(Math.atan(u),r,0);let v=Hg.clone(),w=new fe(0,1,0).applyQuaternion(Av),A=new fe(e,o?i.y:0,t),S=-1e9;for(let{q:p,u:b=0}of[...a,...c])S=Vc(S,g.set(...p).sub(A).dot(w)-b);return A.addScaledVector(w,S-.025+(i.out||0)),{at:[A.x,A.y,A.z],tip:v.x,turn:v.y,roll:v.z,size:s}}var g3=null,x3=(n,[e,t,i])=>{let s=new Map;for(let r=0;r<n.pos.length;r+=3){let o=n.pos[r+1]-t;if(o>.13)continue;let l=n.pos[r]-e,a=n.pos[r+2]-i,c=`${Math.round(l/.09)},${Math.round(a/.09)}`,g=s.get(c);(!g||o<g[1])&&s.set(c,[l,o,a])}return[...s.values()]};function y3(n,e,[t,,i,s={}]){let r=s.size||1,o=.75*r,{pos:l,idx:a}=n,c=[],g=new Zi(0,0,0,"YXZ"),m=new fe,f=new Map;for(let d=0;d<a.length;d+=3){let[u,y,v]=[a[d]*3,a[d+1]*3,a[d+2]*3];Hc(l[u],l[y],l[v])<t+o&&Vc(l[u],l[y],l[v])>t-o&&Hc(l[u+2],l[y+2],l[v+2])<i+o&&Vc(l[u+2],l[y+2],l[v+2])>i-o&&c.push(a[d],a[d+1],a[d+2])}let x=(d,u)=>{let y=Math.round(d/.04),v=Math.round(u/.04),w=y*4096+v;if(!f.has(w)){let A=qo({pos:l,idx:c},[y*.04+.003,9,v*.04+.003],[0,-1,0]);f.set(w,A?A.p[1]:-9)}return f.get(w)},_=s.lean??.5,T=null;for(let d=-_;d<_+.01;d+=_/5||1)for(let u of s.level?[0]:[-.2,-.1,0,.1,.2]){g.set(d,s.turn||0,u);let y=e.map(A=>(m.set(...A).multiplyScalar(r).applyEuler(g),m.y-x(t+m.x,i+m.z))),v=Hc(...y),w=0;for(let A of y)w+=Hc(A-v,.3*r);w=w/y.length+.02*r*(Wc(d)+Wc(u)),(!T||w<T.air)&&(T={air:w,y:-v,tip:d,roll:u})}return{...s,at:[t,T.y-(s.sink??.03)*r,i],tip:T.tip,turn:s.turn||0,roll:T.roll,size:r}}var v3=(n,e)=>Vc(-e,Hc(e,n));function Lv(n,e,t){let i=gt({lump:.4,freq:.7,round:!0}),s={},r=(R,P,z)=>{let L=new bt(R,i);return z&&L.position.set(...z),L.frustumCulled=!1,P.add(L),L},o=(R,P,z)=>r(n.get(R),P,z);for(let R of D0){let P=new At,z=new At;P.rotation.order="YXZ",P.add(z),z.visible=!1,s[R]={seat:P,g:z,t:9}}let l=(R,P,z)=>r(z||n.get(R),s[P].g,N0[P].slice(0,3).map(L=>-L)),a=[l("toySurf","surf"),r(n.get("toyBoard"),s.surf.g,p3.map(R=>-R))];l("toyDuck","duck"),l("toyTeddy","teddy"),l("toyHorns","horns"),l("toyPuss","cat"),l("toySunnies","sunnies");let c=l("toyGarland","flowers"),g=c.geometry,m=s.dog.g,f=o("pup",m),x=o("pupHead",m,[0,.78,-.06]),_=o("pupTail",m,[0,.2,.33]),T=s.flag.g,d=s.balloons.g;o("toyFlag",T),o("balloons",d);let u=s.pinwheel.g;o("pinStick",u);let y=o("pinWheel",u,[0,.9,.07]),v=["rocketL","rocketR"].map((R,P)=>(l("",R,Gt(Iv(e.toyRockets,z=>P?z>0:z<0))),o("flame",s[R].g,[0,0,.92]))),w=R=>R==="rockets"?[s.rocketL,s.rocketR]:[s[R]],A=new Map,S=R=>{let P=R.c.toys,z={};for(let L of D0){if(L==="flowers"){z[L]=R.id==="ute"?{to:t[1],at:[0,0,0],geo:g}:P.flowers?{to:R.seatFor(P.flowers.on,1),at:[0,0,0],geo:d3(e,R.surface(P.flowers.on),P.flowers)}:null;continue}let H=R.id==="ute"?N0[L]:L==="rocketL"&&P.rockets?[P.rockets[0]&&-P.rockets[0],...P.rockets.slice(1)]:L==="rocketR"?P.rockets:P[L];if(!H){z[L]=null;continue}let[F,k,M,V={}]=H;if(R.id==="ute"){z[L]={to:t[V],at:[F,k,M],turn:L==="dog"?-.25:0};continue}if(L==="surf"&&typeof M=="object"){z[L]={to:R.seatFor(M.on,k),...m3(R.surface(M.on),H)};continue}if(F===null){let O=L==="rocketL"?-1:1,U=qo(R.surface(V.on),[O*6,k,M],[-O,0,0]);F=U?U.p[0]-O*.02:O}if(k===null&&L==="cat"){z[L]={to:R.seatFor(V.on,M),...y3(R.surface(V.on),g3||=x3(e.toyPuss,N0.cat),H)};continue}if(k===null){let O=qo(R.surface(V.on),[F,9,M],[0,-1,0]);k=O?O.p[1]:1}z[L]={to:R.seatFor(V.on,M),at:[F,k,M],...V}}if(P&&z.surf&&((P.rockets||[])[3]||{}).board){let{at:L,tip:H,turn:F,roll:k,size:M}=z.surf,V=new fe(0,1,0).applyEuler(Hg.set(H,F,k,"YXZ")).multiplyScalar(.13*M+.2*P.rockets[3].size);z.rocketB=[L[0]+V.x,L[1]+V.y,P.rockets[2]+.1]}return A.set(R,z),z},p=null,b=[],C=()=>{let R=p&&A.get(p);R&&R.rocketB&&s.rocketR.seat.position.set(...b.includes("surf")?R.rocketB:R.rocketR.at)};return{all:s,fit(R){if(p===R)return;p=R;let P=A.get(R)||S(R);a.forEach((z,L)=>{z.visible=R.id==="ute"==!L});for(let z of D0){let{seat:L}=s[z],H=P[z];if(!H){L.removeFromParent();continue}H.to.add(L),L.position.set(...H.at),L.rotation.set(H.tip||0,H.turn||0,H.roll||0),L.scale.setScalar(H.size||1),H.geo&&(c.geometry=H.geo)}C()},show(R){b=R;for(let{id:P}of hr)for(let z of w(P))z.g.visible=R.includes(P);C()},pop(R){for(let P of w(R))P.g.visible=!0,P.t=0},boost:0,get flames(){return v},get lit(){return s.rocketL.g.visible},step(R,P,z,L,H){let F=Hc(1,z/9),k=.2+.8*F;for(let M of D0){let V=s[M];V.t>1.2||(V.t+=R,V.g.scale.setScalar(V.t>1.2?1:Vc(.01,1-h3(-V.t*6)*Eh(V.t*15))))}m.visible&&(x.rotation.set(.1*As(P*2.3),H*.8,.1*As(P*1.3)),_.rotation.z=.7*As(P*13),f.rotation.z=-L*.25,m.position.y=.03*Wc(As(P*9))*F),T.visible&&T.rotation.set(.1*k+.05*As(P*7),.35*As(P*6)*k,.07*As(P*5)-L*.4),d.visible&&d.rotation.set(.32*k+.08*As(P*2.7),0,.12*As(P*2.1)-L*.6+.12),u.visible&&(y.rotation.z-=R*(1.2+z*1.1)),s.rocketL.g.visible&&v.forEach((M,V)=>{let O=this.boost,U=1+.55*O;M.scale.set(U,U,.45+.75*F+1.5*O+(.18+.22*O)*As(P*31+V*2)),M.rotation.z=f3(P*12+V)*1.3%(Cv*2)})}}}var{sin:Ai,cos:Wg,max:O0,min:Gg,abs:_3,exp:b3,floor:qg,PI:Rs}=Math,Aa=(n,e)=>1-b3(-n*e),Gc=(n,e,t)=>n+(e-n)*t,Xg=(n,e,t)=>n<e?e:n>t?t:n,F0=n=>(n=Xg(n,0,1),n*n*(3-2*n)),S3=n=>"car"+n[0].toUpperCase()+n.slice(1);function w3(n,e,t){let{pos:i,nrm:s,col:r,idx:o}=n,l=[],a=[],c=[],g=[],m=new Map,f=T=>(i[T*3+2]-e)*t,x=T=>{let d=m.get(T);if(d===void 0){d=l.length/3,m.set(T,d),l.push(i[T*3],i[T*3+1],i[T*3+2]);for(let u=0;u<4;u++)a.push(s[T*4+u]),c.push(r[T*4+u])}return d},_=(T,d)=>{let u=T<d?`${T},${d}`:`${d},${T}`,y=m.get(u);if(y===void 0){let v=f(T)/(f(T)-f(d));y=l.length/3,m.set(u,y);for(let w=0;w<3;w++)l.push(Gc(i[T*3+w],i[d*3+w],v));for(let w=0;w<4;w++)a.push(Math.round(Gc(s[T*4+w],s[d*4+w],v))),c.push(Math.round(Gc(r[T*4+w],r[d*4+w],v)))}return y};for(let T=0;T<o.length;T+=3){let d=[o[T],o[T+1],o[T+2]],u=[];for(let y=0;y<3;y++){let v=d[y],w=d[(y+1)%3];f(v)>=0&&u.push(x(v)),f(v)>=0!=f(w)>=0&&u.push(_(v,w))}for(let y=2;y<u.length;y++)g.push(u[0],u[y-1],u[y])}return Gt({pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(c),idx:l.length/3>65535?new Uint32Array(g):new Uint16Array(g)})}function Uv({kit:n,M:e,ute:t,scene:i,fetchFile:s}){let r=gt({lump:.45,freq:.36,round:!0}),o=gt({lump:.4,freq:.7,round:!0}),l={},a={},c=(T,d,u=o,y)=>{let v=new bt(n.get(T,y),u);return v.frustumCulled=!1,d.add(v),v},g=(T,d)=>{let u=new At;return d&&u.position.set(...d),T.add(u),u},m=new _i(2,2,5,5);m.rotateX(-Rs/2);{let T=m.attributes.uv;for(let d=0;d<T.count;d++)T.setY(d,1-T.getY(d))}let f=new bt(m,Zn(null,.66));f.renderOrder=-3,f.material.depthTest=!1,f.frustumCulled=!1,f.visible=!1,f.position.y=.055,i.add(f);function x(T,d){let u=Ec(T),y=S3(T),v=g(t);v.visible=!1;let w=(u.cut===void 0?[0]:[0,1]).map(()=>{let k=g(v);return{g:k,shell:g(k)}}),A=w[w.length-1],S=k=>u.cut===void 0||k<u.cut?w[0]:A,p=u.walks||u.float!==void 0?g(w[0].shell):w[0].shell,b=c(y,p,r),C=(u.wheels||[]).map(([k,M,V,O,U,J,he])=>{let K=S(M),X=g(K.g,[k,V,M]),de=c(U,X,o,he?{hub:u.rims||null}:void 0),ge=V/(U==="wheel"?.52:.5);return de.scale.set(ge*O,ge,ge),{hub:X,w:de,x:k,y:V,z:M,r:V,up:0,steers:J}}),R=null,P={id:T,c:u,root:v,halves:w,wheels:C,body:p,mate:u.mate,driver:u.driver,mateIn:u.walks||u.float!==void 0?p:S(u.mate[2]).shell,driverIn:u.walks||u.float!==void 0?p:S(u.driver[2]).shell,shadow:d,move:()=>!1,fleece:null,head:null,perch:null,front:0,back:0,seatFor:(k,M)=>k==="head"?P.head:u.walks||u.float!==void 0?p:S(M).shell,surface:k=>e[k==="head"?y+"Head":y],part(k){if(!(u.cut===void 0||k===!b.visible)&&(b.visible=!k,k&&!R&&(R=[-1,1].map((M,V)=>{let O=w[V].shell,U=new bt(w3(e[y],u.cut,M),r),J=c(y+"Cut",O,o);return U.frustumCulled=!1,O.add(U),J.position.z=u.cut+M*.059,[U,J]})),R))for(let M of R)for(let V of M)V.visible=k}};Nv[T]&&(P.move=Nv[T]({car:P,c:u,own:y,add:c,group:g,fine:o,skin:r,kit:n,body:p,root:v}));let{pos:z}=e[y],[L,H,F]=u.perch;P.perch=[L,H??(qo(e[y],[L,9,F],[0,-1,0])||{p:[0,1.4]}).p[1],F];for(let k=2;k<z.length;k+=3)P.front=O0(P.front,-z[k]),P.back=O0(P.back,z[k]);return P.fleece=new bt(U0(e,e[y],{low:.95,keep:[u.mate,[u.driver[0],u.driver[1]+.6,u.driver[2]]]}),o),P.fleece.frustumCulled=!1,P.fleece.visible=!1,p.add(P.fleece),P}function _(T){return l[T]?Promise.resolve(l[T]):a[T]||=s(`rides/${T}.bin`).then(d=>{for(let[y,v]of Object.entries($u(d)))e[y]||(e[y]=v);let u=new rr(new Uint8Array(d,d.byteLength-65536,65536),256,256,dc);return u.magFilter=Pi,u.minFilter=br,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,l[T]=x(T,u)}).catch(d=>{throw delete a[T],d})}return{load:_,made:l,shade:f,dress(T){f.material.uniforms.map.value=T.shadow,f.scale.set(T.c.shade,1,T.c.shade)}}}var Vg=({hip:n,front:e,wide:t,back:i,neck:s,tail:r,beat:o,stride:l=.5,brisk:a=1})=>({own:c,add:g,group:m,body:f,car:x})=>{let _=[[-t,e],[t,e],[-t,i],[t,i]].map(([A,S])=>{let p=m(x.halves[0].shell,[A,n,S]);return g(c+"Leg",p),p}),T=m(f,s),d=m(f,r);g(c+"Head",T),g(c+"Tail",d),T.rotation.order="YXZ",x.head=T;let u=0,y=0,v=0,w=0;return(A,S,p)=>{let b=p.brace?0:Gg(1,p.speed/9),C=p.speed>.4&&!p.brace?(1.1+b*1.9)*a:0,R=qg(u*2),P=p.up>.4&&!p.brace,z=p.fun>0?Ai((1.6-p.fun)/1.6*Rs):0;u+=C*A,_.forEach((F,k)=>{let M=(u+o[k])*2*Rs,V=p.brace?(k<2?.13:-.13)+.035*Ai(S*2.3+k%2*Rs):P?k<2?Gc(.8,1.4,p.dive):-.8:z&&k<2&&w?1.1*z+.25*Ai(S*14+k*3):C?Ai(M)*(.14+l*b):0;F.rotation.x+=(V-F.rotation.x)*Aa(P?9:30,A),F.position.y=n+(P||!C?0:O0(0,Wg(M))*.16*b)});let L=C?_3(Ai(u*2*Rs+.6)):0;w=a>1?1:0,f.position.y=L*.12*b+.02*Ai(S*2.1)+.3*z*w,f.rotation.set((C?.03*b*Ai(u*4*Rs):0)+.2*z*w,0,p.brace?.035*Ai(S*2.3):.022*b*Ai(u*2*Rs));let H=.5*Ai(S*.7)*O0(0,Ai(S*.23));return y+=((p.look!==null?Xg(p.look,-.8,.8):-p.steer*1.1+H)*(1-p.dive)-y)*Aa(4,A),v+=((p.shock?.35:.05*Ai(S*1.5)+.07*Ai(u*4*Rs+1)*b+.42*z*(1-w))-.5*p.dive-v)*Aa(9,A),T.rotation.set(v,y,.04*Ai(S*1.9)),d.rotation.set(-.35*b-.1*Ai(S*2.3),0,.42*Ai(S*3.1)*(.5+.5*Ai(S*.9))),!!C&&!P&&qg(u*2)!==R}},M3=[.46,1.46,-.72],E3=[0,1.78,-1.62],T3=[0,-1.42,0],Dv=[[.62,.02,.02],[-.1,.36,.3],[-.34,1.72,1.7]],A3=n=>{let e=Xg(n,-1,1),t=e<0?0:1,i=e<0?e+1:e;return Dv[t].map((s,r)=>Gc(s,Dv[t+1][r],i))},Nv={cow:Vg({hip:1.16,front:-.66,wide:.38,back:.98,neck:[0,1.66,-.86],tail:[0,1.8,1.36],beat:[0,.5,.55,.05]}),unicorn:Vg({hip:1.28,front:-.62,wide:.29,back:.84,neck:[0,1.72,-.72],tail:[0,1.82,1.22],beat:[0,.5,.55,.05],stride:.62,brisk:1.12}),camel:Vg({hip:1.36,front:-.66,wide:.3,back:.88,neck:[0,1.74,-.92],tail:[0,1.8,1.18],beat:[0,.5,.08,.58],stride:.46,brisk:.86}),hover({own:n,add:e,group:t,body:i}){let s=[-.6,.6].map(o=>{let l=t(i,[o,1.52,2]);return e(n+"Fan",l),l}),r=0;return(o,l,a)=>(r+=o*(9+a.speed*1.6+(a.fun>0?14:0)),s.forEach((c,g)=>{c.rotation.z=g?r:-r}),!1)},ship({add:n,group:e,body:t}){let i=[-.92,.92].map(s=>{let r=e(t,[s,.7,1.9]);return n("flame",r).scale.setScalar(1.35),r});return(s,r,o)=>{let l=Gg(1,o.speed/9)+(o.fun>0?.8:0);return i.forEach((a,c)=>{a.scale.set(1,1,.45+.75*l+.18*Ai(r*31+c*2)),a.rotation.z=qg(r*12+c)*1.3%(Rs*2)}),!1}},digger({c:n,own:e,add:t,group:i,fine:s,root:r,car:o}){let l=i(o.halves[0].shell,M3),a=i(l,E3),c=i(a,T3);t(e+"Boom",l),t(e+"Dipper",a),t(e+"Bucket",c);let g=0,m=0,f=0,x=0,_=0,T=0;o.arm=l,o.bucket=c;let d=26,u=1.32,y=.345,v=2*Rs*y+4*u,w=t(e+"Pad",r).geometry;r.children.pop();let A=[0,1].map(p=>{let b=new Wi(w,s,d*2);return b.frustumCulled=!1,b.instanceMatrix.setUsage(Ja),o.halves[p].g.add(b),b}),S=new _r;return(p,b,C)=>{T+=C.speed*p;let R=Gg(1,C.speed/9),P=C.dive,z=C.fun>0?1-C.fun/1.6:0,L=z?F0(z/.26)*(1-F0((z-.56)/.4)):0,H=z?F0((z-.28)/.3)*(1-F0((z-.86)/.14)):0,F=Aa(9,p),k=C.party&&!z?.5+.5*Ai(b*6):C.lift||0;g+=(k-g)*Aa(5.5,p),m+=((C.swing||0)-m)*Aa(5,p);let[M,V,O]=A3(Gc(g,-1,L)*(1-P));f+=(M+.03*Ai(b*1.3)+.02*R*Ai(b*9)+.3*P-f)*Aa(14,p),x+=(V+.04*Ai(b*1.3+1)+.5*P-x)*Aa(14,p),_+=(O+.04*Ai(b*1.7)+.95*H-_)*F,l.rotation.set(-f,-C.steer*.35-.42*m,0),a.rotation.x=x,c.rotation.x=-_;let U=[0,0];for(let J=0;J<d*2;J++){let he=(J%d/d*v-T)%v;he<0&&(he+=v);let K,X,de;if(he<2*u)K=2*y,X=u-he,de=0;else if(he<2*u+Rs*y){let Pe=(he-2*u)/y;K=y+y*Wg(Pe),X=-u-y*Ai(Pe),de=Pe}else if(he<4*u+Rs*y)K=0,X=-u+he-2*u-Rs*y,de=Rs;else{let Pe=(he-4*u-Rs*y)/y;K=y-y*Wg(Pe),X=u+y*Ai(Pe),de=Rs+Pe}let ge=X<n.cut?0:1;S.position.set(J<d?-.82:.82,K+.075,X),S.rotation.set(de,0,0),S.updateMatrix(),A[ge].setMatrixAt(U[ge]++,S.matrix)}return A.forEach((J,he)=>{J.count=U[he],J.instanceMatrix.needsUpdate=!0}),!1}}};var{sin:ps,cos:Fv,max:Ov,min:R3,abs:kv,exp:C3,PI:Tl}=Math,Th=(n=0,e=0,t=0)=>new fe(n,e,t),Ah=(n,e)=>1-C3(-n*e),Rh=(n,e,t)=>n+(e-n)*t,Yg=.55,Ch={mate:[0,2.76,.86],driver:[0,2.66,-.22]},I3=[[-1,-.9],[1,-.9],[-1,2],[1,2]],P3=[0,.5,.55,.05];function zv(n){let e=new At,t=new At,i=new At,s=new At,r=[Th(),Th(),Th(),Th()],o=gt({lump:.5,freq:.2,round:!0}),l=gt({lump:.4,freq:.6,round:!0}),a=(u,y,v)=>{let w=new bt(n.get(u),y);return w.frustumCulled=!1,v.add(w),w};e.add(t,s),t.scale.setScalar(Yg),t.add(i),a("rideBody",o,i),a("dinoNeck",gt({lump:.5,freq:.2,round:!0,neck:r}),i);let c=new At;c.rotation.order="YXZ",i.add(c),a("dinoHead",l,c);let g=a("dinoJaw",l,c);g.position.y=-.08;let m=I3.map(([u,y])=>{let v=new At;return v.position.set(u,3,y),a("rideLeg",o,v),t.add(v),v}),f=a("saddle",gt({lump:.4,freq:.5,round:!0}),s),x=Th(0,8.3,-4.9),_=0,T=0,d=0;return e.visible=!1,{root:e,deck:s,head:c,hide(u){let y=u.rideBody,v=u.saddle,w=y.pos.length/3;return{pos:new Float32Array([...y.pos.map(A=>A*Yg),...v.pos]),idx:new Uint32Array([...y.idx,...[...v.idx].map(A=>A+w)])}},colour(u){f.geometry=n.get("saddle",{blanket:u})},step(u,y,{speed:v,steer:w,up:A,brace:S,shock:p,party:b,look:C,dive:R=0,low:P=!1}){let z=S?0:R3(1,v/9),L=v>.4&&!S?.9+z*1.75:0,H=Math.floor(_*2);_+=L*u;let F=.12+.46*z,k=A>.4&&!S;m.forEach((he,K)=>{let X=(_+P3[K])*2*Tl,de=S?(K<2?.1:-.1)+.03*ps(y*2.3+K%2*Tl):k?K<2?Rh(.75,1.5,R):-.75:L?ps(X)*F:0;he.rotation.x+=(de-he.rotation.x)*Ah(k?9:30,u),he.position.y=3+(k||!L?0:Ov(0,Fv(X))*.42*z)});let M=L?kv(ps(_*2*Tl+.6)):0,V=M*.34*z+.05*ps(y*2.1);i.position.y=V,i.rotation.set(L?.035*z*ps(_*4*Tl):0,0,.03*z*ps(_*2*Tl)),s.position.y=V*Yg,s.rotation.set(i.rotation.x*.8,0,i.rotation.z*.8);let O=.55*ps(y*.7)*Ov(0,ps(y*.23)),U=C!==null?C:-w*1.5+O;d+=(U-d)*Ah(4,u),x.x+=(-ps(d)*2.6-x.x)*Ah(5,u),x.y+=((p?9:(P?6.6:8.3)+.35*ps(_*4*Tl)*z+.15*ps(y*1.4))-x.y)*Ah(8,u),x.z=Rh(P?-5.3:-4.9,-4.2,kv(ps(d))),R&&(x.x*=1-R,x.y=Rh(x.y,3.7,R),x.z=Rh(x.z,-7.2,R),d*=1-R),c.position.copy(x);let J=p?.35:-.12+.1*ps(_*4*Tl+1)*z;return c.rotation.set(J,d*.9,.06*ps(y*1.9)),T+=((p||b?.55+.2*ps(y*14):.1+.05*ps(y*2.4))-T)*Ah(14,u),g.rotation.x=-T,r[0].set(0,3.55,.1),r[3].copy(x),r[2].set(x.x+ps(d)*1.9,x.y+.7*(1-R),x.z+Fv(d)*2.2),r[1].set(x.x*.12,Rh(P?5.9:6.6,3.7,R),-2.7),L&&!k&&Math.floor(_*2)!==H}}}var{sin:ri,cos:Ca,max:Ni,min:Xo,abs:Ui,exp:Hv,sign:Al,hypot:Ih,atan2:qc,random:$g,floor:Bv,PI:Cr}=Math,Ph=(n=0,e=0,t=0)=>new fe(n,e,t),ns=(n,e,t)=>n<e?e:n>t?t:n,Bs=(n,e)=>1-Hv(-n*e),z0=(n,e,t)=>n+(e-n)*t,Rl=n=>(n=ns(n,0,1),n*n*(3-2*n)),Ra={hip:[.27,.6,.04],arm:[.36,1.02,-.2],tail:[0,.72,.3],neck:[0,1.22,-.06],jaw:[0,.2,-.14]},k0=1.12;function L3(n){let e=gt({lump:.4,freq:.6,round:!0}),t=new At,i=new At,s=(b,C)=>{let R=new At;return R.position.set(...b),C.add(R),R},r=(b,C,R)=>{let P=new bt(n.get(b),e);return P.frustumCulled=!1,R&&(P.scale.x=-1),C.add(P),P};t.scale.setScalar(k0),t.add(i),r("babyBody",i);let o=s(Ra.tail,i),l=s(Ra.neck,i),a=s(Ra.jaw,l);r("babyTail",o),r("babyHead",l),r("babyJaw",a);let c=r("babyLids",l);o.rotation.order=l.rotation.order="YXZ";let g=r("eggTop",l);g.scale.setScalar(.66),g.position.set(.04,.34,.1),g.rotation.set(-.12,.4,-.1);let m={babyPuffer:"babyBeanie",babyCoat:"babyHood"},f=(b,[C,R,P],z)=>[-1,1].map(L=>{let H=s([L*C,R,P],z);return r(b,H,L<0),H}),x=f("babyLeg",Ra.hip,t),_=f("babyArm",Ra.arm,i),T=Object.keys(m).map(b=>[r(b,i),r(m[b],l),...[0,1].map(C=>r(b+"Arm",_[C],!C))]),d=0,u=0,y=0,v=2,w=0,A=0,S=0,p=Ph();return{root:t,head:l,cap:g,mouth:p,skin:e,wear(b){T.forEach((C,R)=>C.forEach((P,z)=>{P.visible=R===b&&(z!==1||!g.visible)}))},land(b=1){y=b},step(b,C,{speed:R,up:P,rise:z=0,trick:L=0,kind:H=0,swim:F=0,want:k=0,look:M=[0,0],glad:V=!1,steer:O=0}){let U=Xo(1,R/7),J=P>.12&&!F,he=F?2:R>.4?1.7+U*2:0,K=Bv(d*2);d+=he*b;let X=d*2*Cr,de=1-U;y*=Hv(-6*b);let ge=y*Ca(y*9)*.22+(J?-ns(z*.02,-.1,.12):0)-.02*ri(C*2.6)*de,Pe=J||F?0:Ui(ri(X))*.13*U+(V?Ui(ri(C*8))*.2:0);t.scale.set(k0*(1+ge*.55),k0*(1-ge),k0*(1+ge*.55)),i.position.y=Pe;let ne=J?-.1:-.2*U;return i.rotation.set(z0(ne,.5,F),0,.07*ri(X)*U-O*.16+(V?.1*ri(C*8):0)),x.forEach((We,pe)=>{let ye=X+pe*Cr,Q=F?ri(ye)*.7+.5:J?pe?.7:-.5:he?ri(ye)*.95*U:0;We.rotation.x+=(Q-We.rotation.x)*Bs(J?12:40,b),We.position.y=Ra.hip[1]+(J||F||!he?Pe*.8:Ni(0,Ca(ye))*.2*U),We.position.z=Ra.hip[2]+(J?0:.03)}),_.forEach((We,pe)=>{let ye=pe?1:-1,Q=V?2.5+.35*ri(C*13+pe):J?1.9:0,Me=Q||(F?1+.7*ri(X+pe*Cr):.35+.45*ri(X+pe*Cr)*U+.08*ri(C*2.2+pe));We.rotation.x+=(Me-We.rotation.x)*Bs(16,b),We.rotation.z+=((Q?ye*.55:ye*.22)-We.rotation.z)*Bs(12,b)}),S+=(V?9:2.6+5*U)*b,o.rotation.set(-.1+(J?-.35:0)+.1*ri(X*2)*U,(.22+.16*U+(V?.3:0))*ri(S)+O*.35,0),w+=(ns(M[0],-1.1,1.1)-w)*Bs(7,b),A+=(ns(M[1],-.5,.6)-A)*Bs(7,b),l.position.y=Ra.neck[1]+Pe*.12,l.rotation.set(-i.rotation.x*.85+A+.06*ri(X*2+.8)*U+(V?.16:0),w-O*.2,.09*ri(C*1.7)*de-i.rotation.z*.7),u+=(Ni(k,V?.55:.07+.05*ri(C*2.4))-u)*Bs(22,b),a.rotation.x=-u,(v-=b)<0&&(v=1.6+$g()*3.2),c.visible=v<.12,i.updateWorldMatrix(!0,!0),p.set(0,.22,-.62).applyMatrix4(l.matrixWorld),!J&&!F&&!!he&&Bv(d*2)!==K}}}function Vv(n,{G:e,ute:t,scene:i,shade:s,camera:r,coins:o,coinX:l,coinS:a,ours:c,ahead:g,roadX:m,roadSlope:f,gap:x,fork:_,act:T,sound:d,level:u,rivers:y,FOLLOW:v,END:w}){let A=L3(n),{root:S}=A,p=(Q,Me=i)=>{let Ve=new bt(n.get(Q),A.skin);return Ve.frustumCulled=!1,Ve.visible=!1,Me.add(Ve),Ve},b=new At,C=new At;i.add(b),b.add(C),C.add(S),b.visible=!1;let R=p("eggWhole"),P=[p("eggTop"),p("eggBottom")].map(Q=>({m:Q,t:9,v:Ph(),r:Ph()})),z=Ph(),L=Ph(),H=12,F=1.5,k=12,M={on:!1,player:!1,idle:99,x:0,y:0,press:0,run:6,o:-3,vs:0,vo:0,h:0,vh:0,yaw:0,kind:0,air:0,long:.85,twist:0,eat:0,hatch:-1,capT:0,swim:0,wet:!1,happy:0,side:-1,target:null,leapt:null,squeak:0,ride:0,bump:0,held:0,whip:null,mouth:A.mouth,root:b,tot:A,egg:R,fresh(Q,Me){Object.assign(M,{on:Q,idle:M.player?0:99,vs:0,vo:0,h:Me?13:0,vh:Me?-1:0,yaw:0,twist:0,eat:0,swim:0,wet:!1,happy:Me?1.6:0,side:-1,run:e.run+5.5,o:e.mode==="title"?0:-3.2,target:null,leapt:null,ride:0,bump:0,held:0,whip:null,hatch:Q&&!Me&&e.mode!=="title"?0:-1,press:0,air:Me?.01:0,long:1.2,kind:0}),A.cap.visible=M.hatch>=0,M.capT=0;for(let Ve of P)Ve.t=9;R.visible=!1,b.visible=Q&&M.hatch<0,s.visible=!1},join(){M.on||e.stage!=="go"||(M.fresh(!0,!1),M.side=e.o>0?-1:1,M.run=e.run+7*e.f,M.o=ns(e.o+M.side*3.4,-6,6),M.hatch=-.55,d.whee())},takes(Q,Me,Ve,ct){if(!M.on||M.hatch>=0||M.leapt||e.stage!=="go")return!1;let _e=Me-b.position.x,Qe=Ve-(e.s+M.run-e.run);return Q.kind==="loon"?Ui(_e)<1.9&&Ui(Qe)<1.9&&M.h>.35&&Q.low:Q.kind!=="high"&&Ui(_e)<1.5&&Ui(Qe)<1.5&&M.h<ct+.6},ate(){M.eat=.22,M.happy=Ni(M.happy,0),d.nibble()},hop(Q=1){if(M.on){if(M.hatch>=0){M.hatch=Ni(M.hatch,.9);return}M.squeak<=0&&(d.squeak(M.kind),M.squeak=.16),M.h<.05||M.swim>.5?(M.vh=7.4*Q,M.h=Ni(M.h,.01),M.air=.001,M.long=2*M.vh/17,M.kind=(M.kind+1)%4,M.swim>.5&&T.drops(z.copy(b.position).setY(.2),9,2.6),M.capT>1.5&&A.cap.visible&&ne()):M.twist<=0&&(M.twist=.5),M.eat=Ni(M.eat,.2)}},step(Q,Me){if(!M.on)return;let Ve=e.mode!=="title",ct=e.back?-1:1,_e=(M.run-e.run)*e.f,Qe=M.o-e.o;for(M.squeak-=Q,M.idle+=Q,(Ui(M.x)>.25||Ui(M.y)>.25||M.press)&&(M.idle=0);M.press>0;)M.press--,M.hop();for(let G of P)We(G,Q);if((M.hatch>=0||M.hatch<-.01&&M.hatch>-.9)&&(pe(Q,Me,_e),M.hatch>=0||R.visible))return;let et=M.player&&M.idle<k,Dt=e.stage==="chest"||e.stage==="open"||e.stage==="end",Be=u().cutting,De=e.stage==="shop",Ge=0,qe=0,Y=e.stage!=="go"||Be;if(et&&Ve&&!Dt&&!Be?(Ge=M.x*ct,qe=-M.y*ct*e.f):Ve&&!Y&&([Ge,qe]=he(_e)),!Ve){K(Q,Me,0,e.speed);return}if(M.leapt||e.stage==="leap"||e.stage==="gone"){ye(Q,Me);return}if(Dt||Be||De){let G=Dt?[e.place===2?4.2:Pe[0],Pe[1]]:De?[9.5,5.4]:[8.4,-2.6],Ne=G[1]+(et&&Dt?M.x*.8:0),Je=Ne-M.o,dt=G[0]-_e,Z=Ih(Je,dt),ze=Xo(7,Z*4);M.vs+=((Z>.05?dt/Z*ze*e.f:0)-M.vs)*Bs(10,Q),M.vo+=((Z>.05?Je/Z*ze:0)-M.vo)*Bs(10,Q),M.run+=M.vs*Q,M.o+=M.vo*Q,J(Q,-8,8),K(Q,Me,M.vo,M.vs);return}let mt=e.f*e.speed*(e.turn>0?Ca(e.spin)*e.f:1),zt=Xo(H,(w-3.4-e.run)*e.f>0&&e.f>0?Ni(F,w-(e.place===2?4.4:3.6)-e.run):H),wt=e.tall,be=wt?13:7.6,h=mt+qe*7*e.f,xe=Ge*8.4,Ce=_e,D=ns(Ce,F,zt)-Ce;D&&(h=mt+e.f*ns(D*5,-14,16)+(Al(D)===Al(qe)?qe*3*e.f:0));let I=Ni(3.4,r.aspect*.4245*(Ni(Ce,0)+8.6)-1.5),ee=v*e.o,Te=Ni(-Xo(7,u().edge(-1,M.run)+.4),e.peek>.3?-9:ee-I),ue=Xo(Xo(7,u().edge(1,M.run)+.4),e.peek>.3?9:ee+I),Ae=wt?2.5:2.1,Fe=Ce<be&&Ce>-e.reach[1]-.8;if(Fe&&Ui(Qe)<Ae){let G=Ui(Ge)>.3?Al(Ge):Qe?Al(Qe):M.side;(G>0?ue-e.o<Ae+.1:e.o-Te<Ae+.1)&&(G=-G),G*Qe<0&&Ce<e.reach[0]+.8?(h=mt+e.f*9,xe=-G*Ni(0,1.9-Ui(Qe))*6):xe=G*Ni(Ui(xe),6.5+(e.vo*G>0?Ui(e.vo):0))}M.o<Te?xe=Ni(xe,Xo(9,(Te-M.o)*5)):M.o>ue?xe=Xo(xe,Ni(-9,(ue-M.o)*5)):xe=ns(xe,(Te-M.o)*6,(ue-M.o)*6),Fe&&Ui(Qe)<Ae&&(M.o<=Te+.2||M.o>=ue-.2)&&(h=mt+e.f*9),M.vs+=(h-M.vs)*Bs(9,Q),M.vo+=(xe-M.vo)*Bs(11,Q),M.run+=M.vs*Q,M.o+=M.vo*Q,Ui(Qe)>1&&(M.side=Al(Qe));{let G=(M.run-e.run)*e.f,Ne=M.o-e.o;if(G>-e.reach[1]&&G<e.reach[0]&&Ui(Ne)<1.65)if(M.o>ue-.3&&Ne>0||M.o<Te+.3&&Ne<0)M.run+=e.f*(e.reach[0]-G)*Bs(12,Q);else{let Je=Al(Ne||M.side)*1.65-Ne;M.o+=Ui(Je)<.5?Je:Je*Bs(16,Q)}}M.ride>0||J(Q,Te,ue),K(Q,Me,M.vo,M.vs)},showAll(Q){b.visible=R.visible=s.visible=A.cap.visible=Q;for(let Me of P)Me.m.visible=Q}},V=.72,O=Q=>{M.swim>.5&&T.drops(z.copy(b.position).setY(.2),9,2.6),M.vh=Q,M.h=Ni(M.h,.01),M.air=.001,M.long=2*Q/17,M.kind=(M.kind+1)%4},U=(Q,Me)=>ns((Q+8.5*Me*Me)/Me,5,10.8);function J(Q,Me,Ve){let ct=e.s+M.run-e.run,_e=m(ct)+M.o,Qe=-ct,et=!1,Dt=()=>M.h<.05&&M.vh<=0,Be=(qe,Y)=>{_e+=qe,Qe+=Y,M.o+=qe,M.run-=Y};M.bump=Ni(0,M.bump-Q);for(let qe of u().solid()){let Y=_e-qe.x,mt=Qe-qe.z,zt=Ih(Y,mt),wt=qe.r+.5;if(zt>14)continue;if(!qe.tall&&qe.low<1&&qe.top>.3){if(zt<qe.r+.25&&M.vh<0&&M.h>qe.top-1.1&&M.h<qe.top+.1){M.h=qe.top,O(7.2),M.happy=Ni(M.happy,.3),qe.hit&&qe.hit(qe.who),d.boing(),M.bump<=0&&(d.giggle(),M.bump=1.2),T.count("tot");continue}if(Dt()){let I=-M.vs,ee=M.vo*M.vo+I*I,Te=ee>1?-(Y*M.vo+mt*I)/ee:9;if(Te>.1&&Te<V&&Ih(Y+M.vo*Te,mt+I*Te)<qe.r){O(U(qe.top+.12,Te));continue}zt<wt&&O(9.6)}}if(zt>=wt||M.h>qe.top-(qe.tall?.15:.5)||M.h+1.7<qe.low)continue;zt<.02&&(Y=.02,mt=0,zt=.02);let be=Y/zt,h=mt/zt,xe=M.vo*be-M.vs*h,Ce=wt-zt<.4?1:Bs(30,Q);et=!0,Be(be*(wt-zt)*Ce,h*(wt-zt)*Ce),xe<0&&(M.vo-=xe*be,M.vs+=xe*h);let D=M.o>Ve-.7?-1:M.o<Me+.7?1:Ui(be)>.12?Al(be):M.o>e.o?1:-1;Be(D*8*Q*(1-Ui(be)),0),qe.tall&&xe<-3&&M.bump<=0&&(M.bump=.6,Dt()&&O(4.4),M.vo+=be*5,d.boing(),d.squeak(1),qe.hit&&qe.hit(qe.who,_e),T.count("totBump"))}M.held=et?M.held+Q:Ni(0,M.held-Q*2),M.held>.75&&M.h<1&&e.stage==="go"&&(M.held=0,O(15.5),d.whee());let De=u().whip(_e),Ge=M.whip;if(M.whip=De?De.z-Qe:null,De&&Ge!==null&&Dt()){let qe=(M.whip-Ge)/Ni(Q,.001),Y=qe?-M.whip/qe:9;Y>.08&&Y<.6&&De.y<3.4&&(O(ns((De.y+.9+8.5*Y*Y)/Y,7,12.5)),d.giggle(),T.count("totOver"))}}let he=Q=>{let Me=null,Ve=1e9;for(let Qe of o){if(Qe.gone||Qe.fly>=0||Qe.pay>=0||Qe.drop<1||!c(Qe)||Qe.kind==="high"||Qe.kind==="loon"&&!Qe.low)continue;let et=g(Qe)-Q;if(et<-.5||et>26)continue;let Dt=et+(Qe.baby?0:9)+Ui(Qe.o-M.o)*.7;Dt<Ve&&(Ve=Dt,Me=Qe)}Me&&Me.kind==="loon"&&g(Me)-Q<2.6&&M.h<.05&&Ui(Me.o-M.o)<1.6?M.hop():M.h<.05&&e.time>(M.again||0)&&(M.again&&M.hop(.85),M.again=e.time+5+$g()*6);let ct=Me?Me.o:e.o+M.side*3.4;for(let Qe of u().solid()){let et=e.s+M.run-e.run,Dt=(-et-Qe.z)*e.f,Be=Qe.x-m(et);Qe.tall&&Dt>0&&Dt<8&&Qe.low<1.6&&Ui(ct-Be)<Qe.r+1&&(ct=Be+(M.o>Be?1:-1)*(Qe.r+1.2))}let _e=5.2+1.6*ri(e.time*.6);return[ns((ct-M.o)*.7,-.85,.85),ns((_e-Q)*.4,-.8,.8)*1]};function K(Q,Me,Ve,ct){let _e=T.sky();A.wear(_e.snow?0:_e.wet?1:-1);let Qe=e.s+M.run-e.run,et=e.mode!=="title",Dt=et&&y(e).some(ue=>Ui(M.run-ue.at)<4.6),Be=e.stage!=="go"&&et;et||(M.run=e.run+ge[0],M.o=ge[1]),Dt!==M.wet&&(M.wet=Dt,d.splash(),T.drops(z.copy(b.position).setY(.2),12,3));let De=Dt&&M.h<.3?1:0;if(M.swim+=(De-M.swim)*Bs(10,Q),Dt&&(M.drip=(M.drip||0)-Q)<0&&(M.drip=.06,T.drops(z.set(b.position.x+($g()-.5)*.9,.12,b.position.z+.4),1,1.4,!0)),(M.h>0||M.vh>0)&&(M.vh-=17*Q,M.h+=M.vh*Q,M.air+=Q,M.h<=0)){let ue=-M.vh;M.h=M.vh=0,M.air=0,A.land(Xo(1,ue/7)),Dt?(T.drops(z.copy(b.position).setY(.2),10,2.8),d.splash()):(d.pat(),T.puffs(z.copy(b.position),3))}let Ge=m(Qe)+M.o,qe=f(Qe),Y=Ih(ct,Ve),mt=et&&(e.party>0||M.happy>0||M.ride>.9)&&M.h<.05;M.happy-=Q,M.eat-=Q,M.twist=Ni(0,M.twist-Q),A.cap.visible&&(M.capT+=Q);let zt=et?Y>1.2?qc(-(qe*ct+Ve),ct):Be||e.speed<.5?qc(-(r.position.x-Ge),-(r.position.z+Qe)):M.yaw:.12*ri(Me*.8);M.yaw+=qc(ri(zt-M.yaw),Ca(zt-M.yaw))*Bs(Y>1.2?12:6,Q);let wt=M.air>0?ns(M.air/M.long,0,1):0,be=M.kind===1&&wt?-2*Cr*Rl((wt-.1)/.8):0,h=(M.kind===2&&wt?2*Cr*Rl((wt-.05)/.85):0)+(M.twist>0?2*Cr*Rl(1-M.twist/.5):0);b.position.set(Ge,M.h-.72*M.swim+.07*M.swim*ri(Me*5),-Qe),b.rotation.set(0,M.yaw+h,0),C.position.y=.95*(1-Ca(be)),C.position.z=-.95*ri(be),C.rotation.x=be,b.visible=!0;let xe=e.fly&&e.fly.on?1:0;if(M.ride+=ns(xe-M.ride,-Q/.5,Q/.35),M.ride>0){L.set(...e.perch).applyMatrix4(t.matrixWorld);let ue=Rl(M.ride);b.position.lerp(L,ue),b.position.y+=1.6*ri(ue*Cr),M.h=0}let Ce=null,D=9;if(et&&!Be)for(let ue of o){if(ue.gone||ue.fly>=0||!c(ue)||ue.kind==="high")continue;let Ae=Ih(a(ue)-Qe,ue.o-M.o);Ae<D&&(a(ue)-Qe)*e.f>-.5&&(D=Ae,Ce=ue)}let I=.5*ri(Me*.9)*Ni(0,ri(Me*.31)),ee=0;if(Ce){L.set(l(Ce)-Ge,0,Qe-a(Ce));let ue=qc(-L.x,-L.z)-M.yaw;I=qc(ri(ue),Ca(ue)),ee=Ce.kind==="loon"?.35:0}et||(I=-.75+.2*ri(Me*.7),ee=.05),A.step(Q,Me,{speed:Y,up:M.h,rise:M.vh,swim:M.swim,want:M.eat>0?.62:Ce&&D<4?.5:0,look:[I,ee],glad:mt,steer:ns(Ve/9,-1,1)*e.f})&&et&&d.patter(M.foot=!M.foot);let Te=Ni(0,M.h);s.visible=M.swim<.4&&M.ride<.3,s.position.set(Ge+X*Te,.056,-Qe+de*Te),s.rotation.y=M.yaw,s.scale.setScalar(ns(1-Te*.1,.6,1))}let X=0,de=0;M.light=Q=>{X=-Q[0]*.6,de=-Q[2]*.6};let ge=[5.3,-.5],Pe=[4.6,3.9];function ne(){A.cap.visible=!1;let Q=P[0];A.cap.getWorldPosition(Q.m.position),Object.assign(Q,{t:0,k:.74}),Q.v.set(M.side*2.4,5.5,-e.speed*e.f*.9),Q.r.set(5,2,-4),Q.m.rotation.set(0,0,0),Q.m.visible=!0}function We(Q,Me){if(Q.t>2.4){Q.m.visible=!1;return}Q.t+=Me,Q.v.y-=15*Me,Q.m.position.addScaledVector(Q.v,Me),Q.m.position.y<.1&&Q.v.y<0&&(Q.m.position.y=.1,Q.v.set(Q.v.x*.6,-Q.v.y*.4,Q.v.z*.55),Q.r.multiplyScalar(.5)),Q.m.rotation.x+=Q.r.x*Me,Q.m.rotation.y+=Q.r.y*Me,Q.m.rotation.z+=Q.r.z*Me,Q.m.scale.setScalar(Q.k*ns((2.4-Q.t)*2.5,.001,1))}function pe(Q,Me,Ve){let ct=M.hatch;M.hatch+=Q;let _e=M.hatch,Qe=1.12,et=e.speed*e.f;M.run+=(et+ns(5.5-Ve,-3,3)*e.f)*Q;let Dt=e.s+M.run-e.run,Be=m(Dt)+M.o,De=_e<0?40*_e*_e:0,Ge=_e>0&&_e<.3?.7*ri(_e/.3*Cr):0;ct<0&&_e>=0&&(d.thud(),T.puffs(z.set(Be,0,-Dt),5)),M.roll=(M.roll||0)-et*Q/.9;let qe=_e>.35?.22*ri(_e*38):0;R.visible=!0,R.scale.setScalar(Qe),R.rotation.set(0,f(Dt)*-1,qe);let Y=.8*Qe;if(R.rotation.x=_e<1?M.roll%(2*Cr):0,R.position.set(Be,De+Ge+Y-Y*Ca(R.rotation.x),-Dt-Y*ri(R.rotation.x)),b.visible=!1,s.visible=_e>-.1,s.position.set(Be,.056,-Dt),s.scale.setScalar(.72),s.rotation.y=0,_e>1.25){R.visible=!1,M.hatch=-1,M.idle=M.player?0:99,M.vs=et,M.happy=1.2,M.vh=7.4,M.h=.1,M.air=.001,M.long=.87,M.kind=0,M.yaw=f(Dt)*-1;let mt=P[1];mt.m.position.set(Be,.2,-Dt),Object.assign(mt,{t:0,k:Qe}),mt.v.set(-M.side*1.6,3.2,-et*.7),mt.r.set(-3,1,3),mt.m.rotation.set(0,0,0),mt.m.visible=!0,A.cap.visible=!0,M.capT=0,d.crack(),d.squeak(0),T.burst(z.set(Be,1.2,-Dt),12,5),T.count("hatch")}}function ye(Q,Me){M.leapt||(M.leapt={t:0,o:M.o,run:M.run});let Ve=M.leapt,ct=Ve.t;Ve.t+=Q;let _e=ns((Ve.t-.05)/.85,0,1);if(ct||d.squeak(2),_e>=1){b.visible=s.visible=!1;return}let Qe=z0(Ve.run,w-.1,Rl(_e)),et=z0(Ve.o,0,Rl(_e));M.run=Qe,M.o=et;let Dt=e.s+Qe-e.run;M.h=0;let Be=_e<.55?(e.high+4.6)*ri(_e/.55*Cr/2):z0(e.high+4.6,e.high+.4,((_e-.55)/.45)**2);b.position.set(m(Dt)+et,Be,-Dt),b.rotation.set(0,qc(-(0-Ve.o),Ni(.5,w-Ve.run)),0),C.rotation.x=-2*Cr*Rl((_e-.15)/.7),C.position.set(0,.95*(1-Ca(C.rotation.x)),-.95*ri(C.rotation.x)),s.visible=!1,A.step(Q,Me,{speed:0,up:2,rise:2,want:.6})}return M}var D3=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],Cl=(n,e)=>{let t=String(e);n.dataset.n!==t&&(n.dataset.n=t,n.setAttribute("aria-label",t),n.setAttribute("role","img"),n.replaceChildren(...[...t].map(i=>{let s=document.createElement("i"),r=D3[i];return s.className="digit",s.style.backgroundPosition=`${i*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var ms=n=>document.getElementById(n),{sin:gs,cos:B0,PI:Il,min:H0,max:Wv,exp:qv,abs:Gv}=Math,Jg=(n,e)=>1-qv(-n*e),V0=["hat","hair","top","legs"],N3={hat:$s,hair:Tc,top:ul,legs:Ac};function Xv({kit:n,near:e,blob:t,shadowMap:i,ute:s,paint:r,toys:o,onDone:l,onCoins:a,worn:c}){let g=new Va,m=new cs(17,16/9,1,200),f=ms("builder"),x=new bt(new _i(2,2),new Bi({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:Vt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));x.renderOrder=-10,x.frustumCulled=!1,g.add(x);let _=gt({lump:.4,freq:.7,round:!0}),T=lh(e,_),d=new bt(n.get("stand"),gt({lump:.4,freq:.4,round:!0}));g.add(T.root,d);let u=new _i(1,1);u.rotateX(-Il/2);let y=new bt(u,Zn(t,.8));y.position.y=.012,y.renderOrder=-4,d.renderOrder=-8,g.add(y);let v=new vu(3.7,40);v.rotateX(-Il/2);{let pe=v.attributes.position,ye=Ro.ute;for(let Q=0;Q<pe.count;Q++)v.attributes.uv.setXY(Q,(pe.getX(Q)/ye+1)/8,1-(pe.getZ(Q)/ye+1)/8)}let w=new bt(v,Zn(i,.8));w.renderOrder=-4,g.add(w);let A=new fe(0,-1,0),S=new fe,p=new ii,b=new fe,C={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},R=(pe,ye)=>{let Q=document.createElement("div");Q.innerHTML=pe;let Me=Q.firstElementChild;return ye.appendChild(Me),Me},P=V0.flatMap((pe,ye)=>[-1,1].map(Q=>{let Me=R(`<button class="arr r${ye} ${Q<0?"l":""}" aria-label="${Q<0?"previous":"next"} ${pe}"><img src="${f.dataset.arrow}" alt=""></button>`,f);return Me.onclick=()=>de(pe,Q),Me}));V0.forEach((pe,ye)=>{let Q=R(`<img class="what r${ye}" src="${f.dataset[pe]}" alt="">`,f);Q.onclick=()=>de(pe,1)});let z=Array.from({length:12},(pe,ye)=>{let Q=R('<button class="tile"><i></i><span></span></button>',ms("shelf"));return Q.onclick=()=>Pe(ye),Q}),H=["skin","tint","dye"].map(pe=>{let ye=ms("pot-"+pe);return ye.onclick=()=>ne(pe),ye}).map(pe=>{let ye=pe.querySelector("canvas"),Q=ye.getContext("2d"),Me=new Image,Ve="#fff",ct=()=>{if(!Me.naturalWidth)return;let[_e,Qe]=[ye.width,ye.height];Q.globalCompositeOperation="source-over",Q.clearRect(0,0,_e,Qe),Q.drawImage(Me,0,0,_e,Qe),Q.globalCompositeOperation="multiply",Q.fillStyle=Ve,Q.fillRect(0,0,_e,Qe),Q.globalCompositeOperation="destination-in",Q.drawImage(Me,0,0,_e,Qe)};return Me.onload=ct,Me.src=ye.dataset.pot,_e=>{_e!==Ve&&(Ve=_e,ct())}}),F=[0,1,2].map(pe=>{let ye=ms("who"+pe);return ye.onclick=()=>{C.who!==pe&&(U(),he(pe),Ar())},ye});ms("done").onclick=()=>{U(),J(),l()},ms("buy").onclick=We,ms("tabpaint").onclick=()=>k(!1),ms("tabtoys").onclick=()=>k(!0);let k=pe=>{C.box!==pe&&(U(),C.box=pe,C.back=!1,Ar(),K())},M=pe=>!pe.price||_t.owned.includes(pe.id),V=pe=>Ic.find(ye=>ye.id===pe&&!M(ye)),O=()=>C.who===2?Vr.find(pe=>pe.id===C.ute&&!M(pe)):C.look&&["hat","top","legs"].map(pe=>V(C.look[pe])).find(Boolean);function U(){if(C.who===2)O()&&(C.ute=_t.ute),_t.ute=C.ute,r.set(C.ute);else if(C.look){for(let pe of["hat","top","legs"])V(C.look[pe])&&(C.look[pe]=C.before[pe]);_t.looks[C.who]=C.look}}let J=()=>pl();function he(pe){C.who=pe,C.ute=_t.ute,C.back=!1,pe<2?(C.look={..._t.looks[pe]},C.before={...C.look},T.wear(C.look)):C.look=null,T.root.visible=pe<2,s.visible=pe===2,C.pop=0,f.classList.toggle("car",pe===2),F.forEach((ye,Q)=>ye.classList.toggle("on",Q===pe)),K()}function K(){let pe=C.who===2?Vr:Ic,ye=O(),Q=C.who===2&&C.box;if(ms("tabpaint").classList.toggle("on",!C.box),ms("tabtoys").classList.toggle("on",C.box),z.forEach((Me,Ve)=>{if(Me.classList.toggle("toy",Q),Me.classList.toggle("shut",Q&&!_t.won.includes(hr[Ve].id)),Q){let{id:et}=hr[Ve],Dt=_t.won.includes(et),Be=Dt?Ve:12;Me.firstChild.style.backgroundPosition=`${Be%7*100/6}% ${Math.floor(Be/7)*100}%, center`,Me.classList.toggle("on",Dt&&c().includes(et)),Me.lastChild.textContent="",delete Me.lastChild.dataset.n,Me.setAttribute("aria-label",Dt?et:"a present still to win");return}let ct=pe[Ve],_e=Ve+(C.who===2?12:0),Qe=C.who===2?C.ute===ct.id:V0.every(et=>et==="hair"||C.look[et]===ct.wear[et]);Me.firstChild.style.backgroundPosition=`${_e%6*20}% ${Math.floor(_e/6)*100/3}%`,Me.classList.toggle("on",Qe),M(ct)?(Me.lastChild.textContent="",delete Me.lastChild.dataset.n):Cl(Me.lastChild,ct.price),Me.setAttribute("aria-label",ct.id)}),C.look){let Me=ul[C.look.top],Ve=Sr[Object.keys(Me.dye)[0]];[Cc[C.look.skin],cl[C.look.tint],hl[C.look.dye]||Ve].forEach((ct,_e)=>H[_e](ct))}ms("buy").style.display=ye?"":"none",ye&&(Cl(ms("cost2"),ye.price),ms("buy").classList.toggle("poor",_t.coins<ye.price)),Cl(ms("jar"),_t.coins),ms("heap2").style.transform=`translateY(${(100-96*H0(1,_t.coins/dl)**.9).toFixed(1)}%)`}let X=()=>{C.look?T.wear(C.look):r.set(C.ute),C.pop=0,K()};function de(pe,ye){{let Q=Object.keys(N3[pe]).filter(Ve=>!V(Ve)),Me=Q.indexOf(C.look[pe]);C.look[pe]=Q[(Me+ye+Q.length)%Q.length]}C.air=pe==="hair"?4:0,ko(),X()}let ge=["dog","flag","balloons","pinwheel","rockets","flowers"];function Pe(pe){if(C.who===2&&C.box){let{id:ye}=hr[pe];if(!_t.won.includes(ye)){ts();let Me=z[pe];Me.classList.remove("no"),Me.offsetWidth,Me.classList.add("no");return}let Q=c().indexOf(ye);for(let Me of new Set([_t.toys,c()])){let Ve=Me.indexOf(ye);Q<0&&Ve<0?Me.push(ye):Q>=0&&Ve>=0&&Me.splice(Ve,1)}o.show(c()),C.back=ge.includes(ye),Q<0?(o.pop(ye),hs()):ko(),pl(),C.pop=0,K();return}if(C.who===2){let ye=Vr[pe];if(C.ute===ye.id&&!M(ye))return We();C.ute=ye.id}else{let ye=Ic[pe];if(!M(ye)&&V0.every(Q=>Q==="hair"||C.look[Q]===ye.wear[Q]))return We();Object.assign(C.look,ye.wear,{dye:pe?0:C.look.dye})}C.air=0,ml(),X()}function ne(pe){let ye={skin:Cc,tint:cl,dye:hl}[pe].length;C.air=pe==="tint"?4:0,pe==="tint"&&C.look.hair==="bald"?C.look.hair="short":C.look[pe]=(C.look[pe]+1)%ye,ml(),X()}function We(){let pe=O();if(!pe)return;let ye=Q=>{Q.classList.remove("no"),Q.offsetWidth,Q.classList.add("no")};if(_t.coins<pe.price){ho(),ye(ms("buy")),ye(ms("jar").parentNode);return}_t.coins-=pe.price,_t.owned.push(pe.id),a(),gh(H0(8,pe.price)),uo(),C.party=2.2,C.pop=0,U(),pl(),K()}return{S:C,scene:g,camera:m,redress(){C.look&&T.wear(C.look)},open(pe=0){C.on=!0,C.t=0,C.air=C.up=0,C.home=s.parent,g.add(s),s.matrixAutoUpdate=!0,s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let ye of s.children)ye.position.z=0,ye.rotation.x=0;document.body.classList.add("build"),he(pe)},close(){C.on=!1,C.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(pe){C.t+=pe,C.pop+=pe,C.party=Wv(0,C.party-pe);let ye=C.t,Q=C.who===2,Me=innerHeight,Ve=H0(Me/100,innerWidth/178),ct=Q?8.4:3.3,_e=Q?28.7:11.3;Vt.uTime.value=ye;let Qe=C.pop<.55?gs(C.pop/.55*Il):0,et=C.pop<.9?.1*gs(C.pop*16)*qv(-C.pop*4):0;if(Q)s.position.y=.22*Qe+(C.party>0?.2*Gv(gs(ye*9)):0),s.scale.set(1-et*.3,1+et*.7,1-et*.3),C.turn+=((C.back?1.75:0)-C.turn)*Jg(3.5,pe),o.step(pe,ye,3,0,.6*gs(ye*.8));else{let be=H0(1,C.pop/.75),h=(1-(1-be)*(1-be))*Il*2,xe=C.party>0;T.root.rotation.y=Il+.35+.42*gs(ye*.6)+(C.pop<.75?h:0),T.root.position.y=.24*Qe+(xe?.18*Gv(gs(ye*9)):0),T.root.scale.set(1-et*.5,1+et,1-et*.5),T.head.rotation.set(0,.1*gs(ye*.9),.05*gs(ye*1.7)),T.legs.rotation.y=0,T.sway(ye,3+4*Qe),C.air=Wv(0,C.air-pe),C.up+=((C.air>0?1:0)-C.up)*Jg(C.air>0?9:12,pe),!C.air&&C.up<.02&&(C.up=0),T.air(C.up,ye),T.arms.forEach((Ce,D)=>{let I=D?1:-1;xe||C.pop<.5?S.set(I*(.6+.2*gs(ye*16)),1,.1):D&&ye%9<1.6?S.set(.7+.3*gs(ye*9),1,-.15):S.set(I*.62,-.8+.05*gs(ye*2.2),-.05),p.setFromUnitVectors(A,S.normalize()),Ce.quaternion.slerp(p,Jg(12,pe))})}let Dt=Q?3.75:.86;d.scale.set(Dt,Q?1.6:1,Dt),y.scale.set(1.35,1,1.35),y.position.y=.014,y.visible=!Q,w.visible=Q,w.position.set(-Nn[0]*s.position.y*.6,.03,-Nn[2]*s.position.y*.6);let Be=Q?Il+.8+C.turn+(.55-.1*C.turn)*gs(ye*.45):.35,De=43.5/100*ct,Ge=Q?.3:.12,qe=B0(Be),Y=Q?gs(Be):-gs(Be),mt=Q?-gs(Be):gs(Be),zt=B0(Be),wt=Q?1.75:1.3;m.aspect=innerWidth/Me,m.fov=2*Math.atan(ct/2*(Me/(100*Ve))/_e)*180/Il,m.near=_e*.7,m.far=_e*1.5,m.updateProjectionMatrix(),x.material.uniforms.a.value=m.aspect,b.set(qe*De,wt,Y*De),m.position.set(b.x+mt*_e*B0(Ge),wt+gs(Ge)*_e,b.z+zt*_e*B0(Ge)),m.lookAt(b)}}}var{min:l4,max:U3,sin:Lh,cos:Yv,random:Yo}=Math,F3=n=>n<0?0:n>1?1:n,W0=n=>(n=F3(n),n*n*(3-2*n)),Cs=(...n)=>new fe(...n),$v={uSunC:Cs(.56,.52,.54),uSkyC:Cs(.46,.48,.58),uGndC:Cs(.36,.25,.22),uRimC:Cs(.34,.33,.42),uFogC:Io("#ad948f")},Zg={uSunC:Cs(.5,.46,.45),uSkyC:Cs(.6,.59,.62),uGndC:Cs(.46,.39,.36),uRimC:Cs(.4,.38,.4),uFogC:Io("#dccdbb")},O3={uSunC:Cs(.88,.88,.92),uSkyC:Cs(.56,.62,.76),uGndC:Cs(.46,.5,.6),uRimC:Cs(.7,.76,.95),uFogC:Io("#e3e8ef")},Jv=Ms[0].light,k3=Zg.uFogC,Zv=40;function Xc(n,e,t,i="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=Gt(n),o=new Eu;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let l=new Float32Array(e*4),a=11;for(let g=0;g<l.length;g++)a=a*16807%2147483647,l[g]=g%4===3?((g-3)/4+.5)/e:a/2147483647;o.setAttribute("seed",new Ga(l,4));let c=new bt(o,new Bi({uniforms:{uTime:Vt.uTime,uL:Vt.uL,uSunC:Vt.uSunC,uSkyC:Vt.uSkyC,uGndC:Vt.uGndC,uFogC:Vt.uFogC,uDent:Vt.uDent,uBend:Vt.uBend,uHeave:Vt.uHeave,uHills:Vt.uHills,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${n0}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${Zv}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${i}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return c.frustumCulled=!1,c.visible=!1,c}function Kv({scene:n,M:e,world:t,camera:i}){let s=(K,X,de,ge)=>`float big = fract(seed.x * 53.0); vec2 q = ${K===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${K}.0 - cameraPosition.x, ${K}.0) - ${K/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${X}.0 - uTime * (14.0 + 5.0 * big), ${X}.0);
    float k = smoothstep(${de}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${ge}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=Xc(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Xc(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),l=Xc(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${Zv}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=(K,X,de)=>`float big = fract(seed.x * 53.0); vec2 q = ${K===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${K}.0 - cameraPosition.x, ${K}.0) - ${K/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${K===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${X}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${de}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y, q.y + 0.6 * cos(a * 0.8)) + p * k;`,c=new _u(.55).attributes.position,g={n:c.count,pos:c.array,nrm:Int8Array.from({length:c.count*4},(K,X)=>X%4===3?127:c.array[(X>>2)*3+X%4]*254),col:new Uint8Array(c.count*4).fill(255),idx:Uint16Array.from({length:c.count},(K,X)=>X)},m=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],f=[Xc(e.crumbFar,200,a(40,"2.0, 5.0","1.0"),...m),Xc(g,420,a(120,"28.0, 40.0","1.2"),...m)],x=Xc(e.jungleLeafDot,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),_=new At,T=gt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),d=[],u=7,y=()=>(u=u*16807%2147483647)/2147483647;for(let[K,X,de,ge]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let Pe=-1.75+y()*.1;Pe<1.75;Pe+=ge*(.85+.3*y())){let ne=K+y()*14,We=X+(y()-.5)*5;d.push({m:e[y()<.5?"cloud1Far":"cloud2Far"],x:Lh(Pe)*ne,y:We,z:-Yv(Pe)*ne,s:de*(.85+.4*y()),r:-Pe+(y()-.5)*.5,tint:.8+y()*.2})}let v=new bt(Gt(Ei(d)),T);v.frustumCulled=!1;let w={uDown:{value:0}},A=["bolt1","bolt2"].map(K=>new bt(Gt(e[K]),new Bi({uniforms:w,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),S=[r,o,l],p=new At;p.add(...A),p.visible=!1,_.add(v,p),_.visible=!1,n.add(...S,...f,x,_);for(let K of[...f,x])K.renderOrder=8;for(let K of A)K.frustumCulled=!1;A.forEach(K=>{K.renderOrder=-8.4}),v.renderOrder=-8.3,l.renderOrder=-2,r.renderOrder=o.renderOrder=8;let b=12,C=6,R=gt({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),P=new Wi(Gt(e.cloud1Far),R,b);P.frustumCulled=!1,P.visible=!1,n.add(P);let z=new En,L=Cs(),H=Cs(),F=new ii,k=Cs(0,1,0),M=(K,X)=>{let de=Lh(K*127.1+X*311.7)*43758.5;return de-Math.floor(de)},V=K=>{let X=Math.floor(-i.position.z/C)-1;for(let de=0;de<b;de++){let ge=X+de,Pe=(ge%80+80)%80,ne=ge%2?1:-1,We=ge*C,pe=ne*(11+9*M(Pe,1))+1.8*Lh(K*.16+Pe),ye=.22+.13*M(Pe,2);P.setMatrixAt(de,z.compose(L.set(pn(We)+pe,ye*3.1+.2*Lh(K*.3+Pe*2)+Fm(pn(We)+pe,-We,i.position),-We),F.setFromAxisAngle(k,M(Pe,3)*6.28),H.set(ye*1.15,ye*1.45,ye*1.5)))}P.instanceMatrix.needsUpdate=!0},O=Cs(),U={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},J=(K,X,de,ge=0)=>{for(let We in $v)Vt[We].value.lerpVectors(Jv[We],$v[We],K),ge&&Vt[We].value.lerp(Zg[We],ge),U.snow&&Vt[We].value.lerp(O3[We],U.snow);Vt.uMist.value=ge,Vt.uSkyC.value.addScalar(X*.3),Vt.uSunC.value.addScalar(X*.16),Vt.uStorm.value=K,Vt.uFlash.value=X,Vt.uShade.value=(1-.55*K)*(1-.45*ge),Vt.uWet.value=de,T.uniforms.uGlow.value=.03+.22*X;let Pe=1-.3*de;t.ground.uniforms.uTint.value.set(Pe,Pe*.99,1-.24*de);let ne=1-.5*K;t.clouds.uniforms.uTint.value.set(ne,ne,ne*1.04)},he=K=>{U.kind=K,U.mist=K==="fog"?1:0,U.wet=K==="rain"||K==="storm"?1:0,U.cloud=U.wet?K==="storm"?1:.78:0,U.snow=K==="snow"?1:0,U.wind=K==="wind"?1:0,Vt.uSnow.value=U.snow,Vt.uSky.value=U.snow&&Ms[U.place].snow||Ms[U.place].sky,t.snowy(U.snow>0),U.next=3,U.flash=9,U.boom=0,t.rainy(U.wet>0),t.foggy(U.mist>0)};return{S:U,plan(K){if(!K)return he("sun");let X=ne=>_t[ne]>0?(_t[ne]--,!1):!0,de=X("dry"),ge=X("mist");U.place===3&&X("snow")?(_t.snow=tv(),he("snow")):ge?(_t.mist=ig(),he("fog")):de?(_t.dry=Yo()<.5?4:5,he(Yo()<.55?"rain":"storm")):U.place===3&&Yo()<.22?he("wind"):he("sun"),co()},go(K){U.place=K,Jv=Ms[K].light,Zg.uFogC=Ms[K].mist||k3,Vt.uSky.value=Ms[K].sky},force:he,clear(){let K=U.snow;U.snow=0,J(0,0,0),U.snow=K,Lc(0)},step(K){if(U.flash+=K,U.kind==="storm"&&(U.next-=K)<=0){U.next=8+Yo()*7,U.flash=0,U.boom=.9+Yo()*.9,i.getWorldDirection(O);let ne=Math.atan2(O.x,-O.z)+(Yo()-.5)*.75,We=36,pe=176,ye=We*(1.15+Yo()*.3),Q=Yo()<.5;p.position.set(Lh(ne)*pe,-.075*pe,-Yv(ne)*pe),p.rotation.y=-ne,p.scale.set(Yo()<.5?-ye:ye,We+.075*pe-1,ye),A.forEach((Me,Ve)=>{Me.visible=Ve===0===Q})}U.boom>0&&(U.boom-=K)<=0&&og(.9);let X=U.flash,de=X<.12?W0(X/.12):Math.exp(-(X-.12)*4.2);w.uDown.value=W0(X/.13)*(X<.5?1.1:U3(0,1.1*(1-W0((X-.5)/.3)))),J(W0(U.cloud),X<2?de:0,U.wet,U.mist),P.visible=U.mist>0,U.mist&&V(Vt.uTime.value);let ge=U.wet>0,Pe=U.kind==="storm"?1:ge?.7:0;for(let ne of S)ne.visible=ge,ne.material.uniforms.uRain.value=Pe;Lc(Pe);for(let ne of f)ne.visible=U.snow>0;x.visible=U.wind>0,_.visible=ge,ge&&_.position.set(i.position.x,0,i.position.z),p.visible=X<1.6},get wet(){return U.wet},get slip(){return U.wet||U.snow*.6},showAll(K){for(let X of[...S,...f,x,P,_,p,...A])X.visible=K}}}var jv=[.36,.15,.27],Jt=n=>document.getElementById(n),Qv=n=>window.ASSETS&&window.ASSETS[n]||`${n}?v=${32}`,{min:yi,max:Ln,abs:Yt,sin:Zt,cos:xs,exp:Dl,atan2:Pl,floor:Ir,PI:Si,hypot:Ll,random:di}=Math,Un=(n,e,t)=>n<e?e:n>t?t:n,kn=(n,e,t)=>n+(e-n)*t,ys=(n,e)=>1-Dl(-n*e),js=(n=0,e=0,t=0)=>new fe(n,e,t),Kg=n=>{Jt("problem").textContent||(Jt("problem").textContent=`problem: ${n} \xB7 v${32}`)};window.addEventListener("error",n=>Kg(n.message));window.addEventListener("unhandledrejection",n=>Kg(n.reason&&n.reason.message||n.reason));async function z3(){let n=Jt("view"),e;try{e=new Jd({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{Jt("loading").classList.add("no"),Jt("stats").textContent=`no 3D \xB7 v${32} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Ha,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new Va,i=new cs(46,16/9,.5,700);Vt.uTex.value=by(),Vt.uDent.value=Sy(),Vt.uBend.value=Um;let s=async E=>{if(window.ASSETS){if(!window.ASSETS[E])throw new Error(E);return Uint8Array.from(atob(window.ASSETS[E].split(",")[1]),W=>W.charCodeAt(0)).buffer}for(let W=1;;W++){let $=new AbortController,ve=0,Le=()=>{clearTimeout(ve),ve=setTimeout(()=>$.abort(),3e4)};try{Le();let Se=await fetch(Qv(E),{signal:$.signal});if(!Se.ok)throw new Error(Se.status);let ot=Se.body.getReader(),Ze=[];for(;;){let{done:ht,value:Bt}=await ot.read();if(ht)break;Le(),Ze.push(Bt)}return await new Blob(Ze).arrayBuffer()}catch(Se){if(W===3)throw new Error(`${E} didn't arrive (${Se.message})`)}finally{clearTimeout(ve)}await new Promise(Se=>{setTimeout(Se,W*1e3)})}},r=async E=>$u(await s(E)),o=async E=>{let W=URL.createObjectURL(new Blob([await s(E)],{type:"image/png"}));try{return await new wu().loadAsync(W)}catch{throw new Error(`${E} can't be read`)}finally{URL.revokeObjectURL(W)}},[l,a,c,g,m,f,x,_,T]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),o("shadows.png"),o("shadows2.png"),o("shadows3.png"),o("shadows4.png"),o("shadows5.png")]),d={...l,...a,...c,...g},u={};for(let E of["coin","coinFar","puff","loon"])u[E]=Gt(d[E]);let y=ng(d);for(let E of fl)u[E]=y.get(E);let v=[Dy(t,d,m),Vy(t,d,x),qy(t,d,_),Zy(t,d,T)],w=v[0];t.onBeforeRender=(E,W,$)=>{var ve;return(ve=w.focus)==null?void 0:ve.call(w,$)},t.add(Ty());let A=Kv({scene:t,M:d,camera:i,world:{get ground(){return w.ground},get clouds(){return w.clouds},rainy:E=>w.rainy(E),foggy:E=>w.foggy(E),snowy:E=>{w.snowy&&w.snowy(E)}}}),S=gt({lump:.45,freq:.36,round:!0}),p=gt({lump:.4,freq:.7,round:!0}),b=new At;b.name="ute",t.add(b);let C=jy(y,d),R=Qy();R.set(_t.ute);let P=[["panels","front"],["tray","back"]].map((E,W)=>{let $=new At,ve=new At;return ve.add(new bt(C[E[0]],R.mats[W]),new bt(C[E[1]],S)),$.add(ve),b.add($),{g:$,shell:ve}}),z=P[1].shell,L=jd.map(([E,W,$],ve)=>{let Le=new At,Se=new bt(y.get("wheel"),p);return Le.position.set(E,W,$),Le.add(Se),P[ve<2?0:1].g.add(Le),{hub:Le,w:Se,x:E,y:W,z:$,up:0}}),H={y:0,pitch:0,roll:0},F=(E,W,$)=>{let ve=0;for(let Le of[-.24,0,.24,$])for(let Se of[-.11,.11])ve=Ln(ve,w.under.at(Le-W,E+Se-pn(Le-W))-(Yt(Le)===.24?.05:0));return ve},k=[[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]].map(([E,W])=>({x:E,y:0,z:W,up:0})),M=new En,V=new En,O=new ii,U=new fe(0,1,0),J=E=>{if(b.matrixAutoUpdate=!E||!E.flat,b.matrixAutoUpdate)return;let{x:W,y:$,z:ve}=b.position,Le=E.flat,Se=1.1,ot=Le*(ws(W+Se,ve)-ws(W-Se,ve))/(2*Se),Ze=Le*(ws(W,ve+Se)-ws(W,ve-Se))/(2*Se);b.updateMatrix(),O.setFromUnitVectors(U,$o.copy(U).lerp(E.lean,Le).normalize()),M.makeRotationFromQuaternion(O),b.matrix.setPosition(0,0,0).premultiply(M).premultiply(V.set(1,0,0,0,-ot,1,-Ze,0,0,0,1,0,0,0,0,1)).setPosition(W,$,ve),b.matrixWorldNeedsUpdate=!0},he=(E,W,$,ve,Le)=>{let Se=Ge.wheels.length?Ge.wheels:k,ot=xs($),Ze=Zt($),ht=h.speed*.045*(xs(h.spin)<0?-1:1);for(let ci of Se){let tr=ve*F(E+ci.x*ot+ci.z*Ze,W-ci.x*Ze+ci.z*ot,ht);ci.up+=(tr-ci.up)*ys(tr>ci.up?30:12,Le)}let Bt=0,Yn=0,Fi=0,wi=0,ls=0,tn=0;for(let ci of Se)Bt+=ci.up/Se.length,Yn+=ci.z/Se.length,Fi+=ci.x*ci.up,wi+=ci.x*ci.x;for(let ci of Se)ls+=(ci.z-Yn)*ci.up,tn+=(ci.z-Yn)**2;let zn=wi?Fi/wi:0,er=ls/tn,La=Bt-Yn*er;if(H.y=La,H.roll=.6*zn,H.pitch=-.6*er,Ge.wheels.length)for(let ci of Se)ci.hub.position.y=ci.y+Un(ci.up-La-.6*(zn*ci.x+er*ci.z),-.14,.14)},K=null,X=!1,de={get:(E,W)=>(X&&K?K:y).get(E,W)},ge=lh(de,p),{root:Pe,chest:ne,head:We,arms:pe}=ge;Pe.position.set(...ro),z.add(Pe);let ye=[.74,.7,.72],Q=gt({lump:.4,freq:.7,round:!0,tint:ye}),Me=lh(y,Q,{seated:!0}),Ve=Lv(y,d,[P[0].shell,z]),ct=zv(y);b.add(ct.root);let _e=Uv({kit:y,M:d,ute:b,scene:t,fetchFile:s}),Qe={id:"ute",c:Ec("ute"),halves:P,wheels:L,mate:ro,driver:[.44,.85,-.5],mateIn:z,driverIn:P[0].shell,small:.82,dim:!0,front:2.8,back:2.8,perch:[0,1.42,-1.75],fleece:null},et={id:"dino",c:Ec("dino"),halves:[],wheels:[],mate:Ch.mate,driver:Ch.driver,mateIn:ct.deck,driverIn:ct.deck,small:1,dim:!1,front:3,back:3,perch:[0,3,1.6],fleece:null,head:ct.head,seatFor:E=>E==="head"?ct.head:ct.deck,surface:E=>E==="head"?d.dinoHead:et.hide||=ct.hide(d)};et.fleece=new bt(U0(d,ct.hide(d),{low:1.5,n:60,size:1.35,keep:[Ch.mate,Ch.driver,[0,2.7,.3,1]]}),p),et.fleece.frustumCulled=et.fleece.visible=!1,ct.deck.add(et.fleece);let Dt=E=>E==="dino"?Promise.resolve(et):E==="ute"?Promise.resolve(Qe):_e.load(E),Be=E=>E==="dino"?et:_e.made[E]||Qe,De,Ge=Qe,qe=ro,Y=!1,mt=()=>h.mode==="title"?_t.toys:h.toys,zt=()=>{},wt=E=>{zt(),Ge.fleece&&(Ge.fleece.visible=!1),Ge=E,h.car=E.id,h.whole=E.c.cut===void 0,h.reach=[E.front+.6,E.back+.4],h.perch=E.perch,Ve.fit(E),Y=E!==Qe;let W=E.c,$=E.dim??W.dim;P.forEach(ve=>{ve.g.visible=!Y}),ct.root.visible=E===et;for(let ve in _e.made)_e.made[ve].root.visible=_e.made[ve]===E;E.shadow&&_e.dress(E),qe=E.mate,E.mateIn.add(Pe),E.driverIn.add(Me.root),Pe.position.set(...qe),Me.root.position.set(...E.driver),Me.root.scale.setScalar(E.small??W.small),Q.uniforms.uTint.value.set(...$?ye:[1,1,1]),Me.open=!$,Me.astride(W.legs?W.legs:null),Me.look&&Me.wear(Me.look)},be=()=>h.place===3?Hr:Ns,h={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Es(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0};wt(Qe);let xe=E=>{if(E=E&&!!K,E!==X){X=E;for(let W of fl)u[W]=de.get(W);u.mine=d0(de,_t.looks[0]),ge.wear(_t.looks[0]),De=void 0}},Ce=()=>{u.mine=d0(de,_t.looks[0]),ge.wear(_t.looks[0]),Me.wear(_t.looks[1]),Me.arms.forEach((W,$)=>{let ve=$?1:-1;W.quaternion.setFromUnitVectors(js(0,-1,0),js(-ve*.06,-.16,-1).normalize())}),R.set(_t.ute),Ve.show(mt());let E=Vr.find(W=>W.id===_t.ute);ct.colour([1,3,5].map(W=>parseInt((E.id==="rainbow"?"#f07db0":E.c).slice(W,W+2),16))),De=void 0};Ce();let D=(()=>{let E=new _i(Ro.ute*2,Ro.ute*2,5,5);E.rotateX(-Si/2);let W=E.attributes.uv;for(let ve=0;ve<W.count;ve++)W.setXY(ve,W.getX(ve)/4,.75+W.getY(ve)/4);let $=new bt(E,Zn(m,.66));return $.position.y=.055,$.renderOrder=-3,$.material.depthTest=!1,$.frustumCulled=!1,t.add($),$})(),[I,ee,Te]=["ride","robot","baby"].map(E=>{let W=xc[E],$=new _i(W*2,W*2,5,5),ve=Object.keys(xc).indexOf(E),Le=$.attributes.uv;$.rotateX(-Si/2);for(let ot=0;ot<Le.count;ot++)Le.setXY(ot,(ve%4+Le.getX(ot))/4,(1-Ir(ve/4)+Le.getY(ot))/2);let Se=new bt($,Zn(f,.66));return Se.position.y=.055,Se.renderOrder=-3,Se.material.depthTest=!1,Se.frustumCulled=!1,Se.visible=!1,t.add(Se),Se}),ue=new bt(Gt(d.woolly),p);ue.visible=!1,ue.t=9,P[0].shell.add(ue),Qe.fleece=ue;let Ae=new bt(y.get("gift"),p);Ae.visible=!1,b.add(Ae);let Fe=Sv(y,d,R,S,p),G={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};b.add(Fe.root),h.bot=G,Object.defineProperty(h,"tall",{get:()=>Ge===et||G.k>.5});let Ne=new bt(y.get("key"),p);Ne.position.set(...P0),Ne.scale.setScalar(L0),Ne.visible=!1,z.add(Ne);let Je=new bt(Ne.geometry,p);Je.visible=!1,Je.frustumCulled=!1,t.add(Je);let dt=E=>{if(E!==G.up&&(G.up=E,Fe.root.visible=E,P.forEach(W=>{W.g.visible=!E}),(E?Fe.torso:z).add(Pe),(E?Fe.torso:P[0].shell).add(Me.root),qe=E?Fe.seat:ro,Pe.position.set(...qe),Me.root.position.set(.44,E?.32:.85,E?-.2:-.5),!E)){Ve.show(mt());for(let W of mt())Ve.pop(W)}};zt=()=>{G.k=G.to=G.dash=G.face=0,G.show=-1,Je.visible=!1,dt(!1)};for(let E of[b])E.traverse(W=>{W.frustumCulled=!1});let Z=14,ze=48,tt=56,at=40,St=56,pt=(E,W,$)=>{let ve=new Wi(E,W,$);return ve.frustumCulled=!1,ve.instanceMatrix.setUsage(Ja),t.add(ve),ve},Kt=pt(u.coin,gt({lump:.5,freq:.62,glow:.07}),ze),je=pt(u.coinFar,Kt.material,ze),cn=gt({lump:.4,freq:.4,round:!0}),Ut=["loon","loonFar"].flatMap(E=>[null,[150,104,214],[84,156,226]].map(W=>pt(y.get(E,W?{pink:W}:void 0),cn,6))),xt=pt(u.puff,gt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),tt),fn=pt(Gt(d.crumb),gt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),at),bn=(()=>{let W=new Uint8Array(4096);for(let ve=0;ve<1024;ve++){let Le=Ll(ve%32-15.5,Ir(ve/32)-15.5)/15.5;W[ve*4]=255*Un(1-Le,0,1)**1.3*1,W[ve*4+3]=255}let $=new rr(W,32,32);return $.magFilter=$.minFilter=Pi,$.needsUpdate=!0,$})(),jt=new _i(1,1);jt.rotateX(-Si/2);let me=pt(jt,Zn(bn,.7),ze);me.position.y=.07,me.renderOrder=-3,me.material.depthTest=!1;let Xe=pt(Gt(d.crumb),gt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),St),Ie=[],$e=[],Tt=[],Rt=[];for(let E=0;E<St;E++)Rt.push({t:9,life:1});for(let E=0;E<tt;E++)$e.push({t:9,life:1});for(let E=0;E<at;E++)Tt.push({t:9,life:1});h.hat=u.mine?"mine":null;let it={x:0,y:0,seen:!1},yt={l:0,r:0},un=E=>Object.assign(E,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,by:0,gone:!!E.extra}),qt=E=>h.s+E.run-h.run,mn=E=>(E.lane?Qa(E.run,E.lane):pn(qt(E)))+E.o,Ct=E=>!E.lane||!ft.lane||E.lane===ft.lane,an=E=>(E.run-h.run)*h.f,sn=E=>!E.low&&(E.kind==="high"||E.kind==="loon");function Ft(){Ie.length=0;for(let Se=0;Se<Z;Se++)Ie.push(un({extra:!0,i:Se,run:0,o:0,y:1.35}));if(h.mode==="title")return;let E=0,W=qe[1]+3.5,$=(Se,ot,Ze,ht)=>Ie.push(un({i:Ie.length,run:Se,o:ot,y:Ze,kind:ht,lane:E})),ve=(Se,ot=Se)=>!on.tight(Se,E)&&!on.tight(ot,E)&&!Ml(h).some(Ze=>Se<Ze.at+13&&ot>Ze.at-13)&&!(h.place===3?Sc.filter(Ze=>!Ze.lane||Ze.lane===E):R0).some(Ze=>Se<Ze.at+8&&ot>Ze.at-8),Le=(Se,ot)=>on.coinAt(Se)||3.4*Zt(ot*.95)+.9*Zt(ot*2.3);for(let[Se,ot,Ze]of h.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,ti-26]]:[[0,34,ti-26]]){E=Se;for(let ht=ot,Bt=0,Yn=0;ht<Ze;Bt++){if(!ve(ht)){ht+=3,Bt--;continue}if(h.mode!=="collect"){if(Ge.bucket&&Bt%4===2&&!on.busy(ht,E)&&ve(ht,ht+6)){let ls=.6*Le(ht,Bt);[-.15,.15,-.15].forEach((tn,zn)=>$(ht+zn*2.2,ls,4.35+tn,"high")),ht+=4.4+15;continue}$(ht,Le(ht,Bt),1.35,"road"),ht+=17;continue}let Fi="ccaccl"[Yn%6],wi=!on.busy(ht,E)&&ve(ht,ht+6);Yn++,Fi==="a"&&wi?([-.2,.15,-.2].forEach((ls,tn)=>$(ht+tn*2.7,.25*(tn-1),W+ls,"high")),ht+=5.4+14):Fi==="l"&&wi?($(ht,.3*Zt(Bt),W+1.15,"loon"),ht+=15):($(ht,(Bt%2?1:-1)*(3.3+2.9*Yt(Zt(Bt*1.7))),1.9+1.7*Yt(Zt(Bt*2.9+1)),"side"),ht+=13)}}Oe.on&&hi(0)}function hi(E){for(let[W,$,ve]of h.place===3?[[0,30,200],[-1,262,940],[1,262,940],[0,1036,ti-30]]:[[0,30,ti-30]])for(let Le=$,Se=0;Le<ve;Le+=15,Se++){if(Le<E||on.tight(Le,W)||on.coinAt(Le)||Ml(h).some(Bt=>Yt(Le-Bt.at)<13)||(h.place===3?Sc.filter(Bt=>!Bt.lane||Bt.lane===W):R0).some(Bt=>Yt(Le-Bt.at)<10)||Yt(Le-be())<8||h.place===3&&Yt(Le-Uo)<14)continue;let ot=Se%2?1:-1,Ze=4.5+1.3*Yt(Zt(Se*1.9)),ht=(Bt,Yn,Fi,wi)=>Ie.push(un({i:Ie.length,run:Bt,o:Yn,y:Fi,kind:wi,lane:W,baby:!0,low:wi==="loon"}));Se%3===1?ht(Le,ot*Ze,3,"loon"):Se%3===2?(ht(Le,ot*(Ze-.4),1.15,"road"),ht(Le+2.4,ot*Ze,1.15,"road")):ht(Le,ot*Ze,1.15,"road")}}let oi=di()<.5?1:-1;function Gn(E){let W=h.place===3;if(ft.on=W&&h.mode!=="title",ft.shift=h.run-h.s,Vt.uHills.value.set(W?ft.on?2:1:0,ft.shift),!ft.on){ft.m=ft.lane=0;return}let $=Jn(h.run),ve=ft.m*$+h.o,Le=h.mode!=="collect";if(h.run<e0-14)ft.lane=0;else if(h.run>=e0&&h.run<1020&&(!ft.lane||Le&&h.run<e0+10&&ve*ft.lane<-.5)){let ot=ft.lane;ft.lane=Le&&Yt(ve)>.6?Math.sign(ve):ot||h.plan.lane,ot||(oi=-ft.lane)}let Se=ft.m+Un(ft.lane-ft.m,-E/.6,E/.6);h.o-=(Se-ft.m)*$,Oe.o-=(Se-ft.m)*Jn(Oe.run),ft.m=Se}function mi(E){h.place=E,Br(E),w=v[E],v.forEach($=>{$.root.visible=$===w}),A.go(E),Vt.uDusk.value.set(...Ms[E].dusk||jv),xt.material.uniforms.uTint.value.set(...Ms[E].dust);for(let $ of[D,I,ee,Te,me])$.material.depthTest=E===3;let W=document.documentElement.classList;v.forEach(($,ve)=>W.toggle("in"+ve,ve===E))}function In(E,W=!1){let{hat:$,lost:ve}=h,Le=W&&h.place<v.length-1;W&&(_t.place=Le?h.place+1:0,_t.found=Ln(_t.found,_t.place),co()),mi(_t.place),h.paused=!1,h.mode=E,h.stage="go",document.body.className=E;let Se=E!=="title",ot=Be(_t.car);ot!==Ge&&wt(ot),zt(),Object.assign(Kn,{t:0,k:0,cool:0,auto:0,due:0}),G.wind=1,G.dash=G.quake=G.think=0,h.gift&&(h.gift=null,Ae.visible=!1),Jt("prize").className="",Jt("counter").classList.remove("full"),oe(),Le||(h.toys=[..._t.toys]),Ve.show(mt()),Object.assign(h,{s:Se?0:20,run:Se?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,brace:!1,chestT:0,target:null,hat:u.mine?"mine":null,lost:!1,view:Se?1:0,speed:Se?2:8,tally:{},plan:{hat:di()<.6?0:1,cut:di()<.4?0:1,bee:Ir(di()*3),grub:Ir(di()*3),lane:oi},fly:null}),Le&&Object.assign(h,{hat:$,lost:ve}),W&&(Object.assign(h,{y:10.5,vy:-1,party:1.6}),dg()),ft.m=ft.lane=0,Gn(0),h.camYaw=Es(h.s),Se&&h.next?A.force(h.next):A.plan(Se),A.S.snow&&xt.material.uniforms.uTint.value.set(.86,.9,.98),Se&&(h.next=null,q());for(let Ze of[$e,Tt,Rt])for(let ht of Ze)ht.t=9;on&&on.fresh(),ae.price(0),te.t=-1,te.long=Ht,Se||(Oe.player=!1,G0=!1),Oe.fresh(E==="both"||(Se?G0:ke.on),W),Re(Le?h.count:0,!0),Ft(),yo.fresh(),it.x=0,it.seen=!1,it.steer=Ye!=="pad",st=null,b.visible=!0}let N=(E,W,$)=>{E.style.transform=`translateY(${(100-96*yi(1,W/$)**.9).toFixed(1)}%)`},se=E=>{_t.coins=Un(_t.coins+E,0,dl),co(),N(Jt("heap2"),_t.coins,dl)},Re=(E,W)=>{h.count=E,h.gift&&h.gift.t<1.3&&(E=ch),Cl(Jt("count"),E),N(Jt("heap"),E,ch);let $=Jt("counter");$.classList.remove("bump"),$.offsetWidth,E&&!W&&$.classList.add("bump")},ae={under(E,W){let $=h.s+E-h.run;return w.under.at($,W-pn($))},travel(){le(()=>In(h.mode,!0),!0)},mateHead(E,W){We.updateWorldMatrix(!0,!1),E.set(0,W?0:.3,0).applyMatrix4(We.matrixWorld)},leap(E){te.t=0,te.got=!0,te.kind=0,te.long=Un(E+Ht/2,Ht,1.9),xl(),ae.count("jump")},hang(E){te.t>=0&&(te.long=Ln(te.long,te.t+E+Ht/2))},bump(){h.bump=14,h.speed=0,h.vy=3.4,h.y=Ln(h.y,.01),h.nose=.1,h.shock=.9,hs()},slow(E,W){h.slowV=E,h.slowT=W},hop(E){h.vy=E,h.y=Ln(h.y,.01)},party(E){h.party=E},count(E){h.tally[E]=(h.tally[E]||0)+1},price(E){Jt("price").style.display=E?"":"none",Cl(Jt("cost"),E)},spill(){let E=yi(5,h.count);if(!E){ho();return}let W=0;ae.mateHead($o);for(let $ of Nt(E))Object.assign(un($),{gone:!1,run:h.run+14+W*5,o:Un(h.o*.5+(W%2?1:-1)*(.6+di()*2.4),-4,4),y:1.35,drop:0,wait:W*.05,from:$o.clone()}),W++;Re(h.count-W),se(-W),ho(),ag(W)},pay(E,W){let $=0;ae.mateHead($o);for(let ve of Nt(E))Object.assign(un(ve),{gone:!1,pay:0,wait:$*.11,from:$o.clone(),to:W.clone()}),$++;Re(Ln(0,h.count-E)),se(-E)},treat(E,W,$=0){let ve=0;for(let Le of Nt(W))Object.assign(un(Le),{by:$,gone:!1,run:h.run,fly:0,dur:.45+ve*.16,from:js(E.x+(ve-(W-1)/2)*.5,E.y+.3*(ve%2),E.z)}),ve++},puffs(E,W){for(let $ of $e){if(!W)break;if($.t<$.life)continue;W--;let ve=di()*6.283;Object.assign($,{t:0,life:.7+di()*.4,x:E.x+xs(ve)*.4,y:.25,z:E.z+Zt(ve)*.4,vx:xs(ve)*3,vy:.8+di(),vz:Zt(ve)*3,size:.45+di()*.4,r:di()*6})}},drops(E,W,$,ve){for(let Le of Rt){if(!W)break;if(Le.t<Le.life)continue;W--;let Se=di()*6.283,ot=.4+di()*.6;Object.assign(Le,{t:0,life:ve?.45:.8,x:E.x,y:E.y,z:E.z,vx:xs(Se)*$*ot,vz:Zt(Se)*$*ot,vy:(ve?1.6:3)+di()*$,size:(ve?.1:.16)+di()*.14})}},wool(E){ue.t=E?0:9,Ge.fleece&&(Ge.fleece.visible=E)},woolly:()=>!!Ge.fleece&&Ge.fleece.visible,sky:()=>A.S,mills:E=>{w.windy&&w.windy(E)},reveal(){return G.show=0,_t.robot||(_t.robot=1,co()),Y?4.4:m_},fold(){G.show=-1,G.face=0,jc=0,h.party=0,Je.visible=!1,G.up&&Oh(.45)},five(E){G.five=E,G.fiveT=1.1,_h()},burst:(...E)=>re(...E),hand:E=>E.copy(Uh),ended(){let E=Jt("won");E.innerHTML="",h.toys.forEach(W=>{let $=hr.findIndex(Le=>Le.id===W),ve=document.createElement("i");ve.style.backgroundPosition=`${$%7*100/6}% ${Ir($/7)*100}%`,E.appendChild(ve)}),Jt("end").classList.toggle("loot",h.toys.length>0)}},Ee=.5,Oe=Vv(y,{G:h,ute:b,scene:t,shade:Te,camera:i,coins:Ie,coinX:mn,coinS:qt,ours:Ct,ahead:an,roadX:pn,roadSlope:Es,gap:Jn,fork:ft,act:ae,sound:Ho,level:()=>on,rivers:Ml,FOLLOW:Ee,END:ti});Oe.light(Nn);let Nt=E=>{let W=Ie.filter($=>$.extra&&$.fly<0&&$.pay<0&&$.drop>=1);return[...W.filter($=>$.gone),...W.filter($=>!$.gone&&an($)<-14)].slice(0,E)};function vt(E,W,$=0){if(E.gone||E.fly>=0||E.drop<1)return;let ve=qt(E);if(sn(E)&&ae.count("high"),E.kind==="loon"){E.gone=!0,An.set(mn(E),E.y,-ve),re(An,16,5),Uc(),ae.treat(An.setY(E.y-($?.4:1.2)),2,$),ae.count("pop"),$&&(Oe.happy=.8);return}if(E.fly=0,E.dur=0,E.from=js(mn(E),E.y,-ve),E.by=$,$){ae.count("baby");return}h.grab=.45,h.target=E,W||ko()}function It(){let E=hr.map(Se=>Se.id),W=E.filter(Se=>!h.toys.includes(Se)),$=W.filter(Se=>!_t.won.includes(Se)),ve=$.length&&di()<.6?$:W.length?W:E,Le=ve[Ir(di()*ve.length)];_t.won.includes(Le)||_t.won.push(Le),h.toys.includes(Le)||h.toys.push(Le),h.gift={id:Le,t:0},Re(Ln(0,h.count-ch),!0),co(),hg(),Jt("counter").classList.add("full")}function B(E,W){let $=h.gift;if(!$)return;let ve=$.t;$.t+=E;let Le=$.t,Se=qe[1]+2.65,ot=Ze=>ve<Ze&&Le>=Ze;if(ot(1.3)&&(Jt("counter").classList.remove("full"),Re(h.count,!0),ae.party(3.2)),Ae.visible=Le>1&&Le<2.5,Ae.visible){let Ze=yi(1,(Le-1)/.45),ht=Ln(0,Le-1.45),Bt=.22*Dl(-ht*6)*xs(ht*24)*(Le>1.45?1:0),Yn=Le>2.25?1+(Le-2.25)*1.6:1;Ae.position.set(0,kn(Se+7,Se,Ze*Ze),.6),Ae.scale.set(Yn*(1+Bt*.6),Yn*(1-Bt),Yn*(1+Bt*.6)),Ae.rotation.set(0,.5,Le>1.6?.13*Zt((Le-1.6)*34)*yi(1,(Le-1.6)*2):0)}if(ot(1.45)&&ts(),ot(2.5)){Ae.getWorldPosition($o),ae.burst($o.clone(),40,8),xh(),uo(),Ve.show(mt()),Ve.pop($.id);let Ze=hr.findIndex(ht=>ht.id===$.id);Jt("prize").firstElementChild.style.backgroundPosition=`${Ze%7*100/6}% ${Ir(Ze/7)*100}%`,Jt("prize").className="on"}ot(2.7)&&(hs(),$.id==="rockets"&&(Kn.due=9)),Le>5.4&&(Jt("prize").className="",h.gift=null)}function ce(E,W){Re(h.count+1),se(1),Pc(h.count-1),E.gone=!0,re(W,7,3),h.count>=ch&&!h.gift?It():h.count%10===0&&(h.party=2.2,uo(),re(W,26,6))}function re(E,W,$){for(let ve of Tt){if(!W)break;if(ve.t<ve.life)continue;W--;let Le=di()*6.283,Se=di();ve.t=0,ve.life=.6+di()*.5,ve.x=E.x,ve.y=E.y,ve.z=E.z,ve.vx=xs(Le)*$*Se,ve.vz=Zt(Le)*$*Se-h.speed*h.f*.8,ve.vy=2+di()*$,ve.size=.12+di()*.14}}let we=()=>{let E=null,W=1,$=js(),ve=i.aspect;for(let Le of Ie){if(Le.gone||Le.fly>=0||Le.drop<1||!Ct(Le))continue;let Se=an(Le),ot=qt(Le),Ze=mn(Le);if(Se>(A.S.mist?40:62)||Se<-9||($.set(Ze,Le.y+yc(Ze,-ot,i.position),-ot).project(i),$.z>1||Yt($.x)>1.1))continue;let ht=Ll(i.position.x-Ze,i.position.z+ot),Bt=.6/(ht*.4245),Yn=Ll(($.x-it.x)*ve,$.y-it.y)/Ln(.17,Bt*1.7);Yn<W&&(W=Yn,E=Le)}return E},st=null,Ye="remote",rt={t:0,sum:0},Lt=(E,W)=>{if(X0())return;let $=E.clientX/innerWidth*2-1,ve=1-E.clientY/innerHeight*2;if(W!==!0&&ke.on&&it.steer===!1&&(h.mode==="drive"||h.mode==="both")&&!li.S.on){let Le=performance.now(),Se=Math.hypot($-it.x,ve-it.y);if(Le-rt.t>500?rt.sum=0:rt.sum+=Se,rt.t=Le,it.x=$,it.y=ve,Mt()||h.stage!=="go"){Ye="remote",it.seen=!0;return}if(rt.sum<1.8||ke.t-ke.drove<2.5)return}Ye="remote",it.x=$,it.y=ve,it.seen=it.steer=!0,yt.l=yt.r=0},Ue=window.PointerEvent?"pointer":"mouse";addEventListener(Ue+"move",Lt,{passive:!0}),addEventListener(Ue+"down",E=>{Lt(E,!0),Tr(),!(li.S.on||h.paused||X0())&&(E.target.closest&&E.target.closest("button")||on.press(!0)||Ot("pointer"))});let te={t:-1,kind:3,land:9,got:!1},Ht=.9,ut=1.55;function Ot(E){if(!(h.mode==="title"||h.stage!=="go"||h.paused||li.S.on||h.tapBy!==E&&h.time-h.tapped<.3)){if(h.tapped=h.time,h.tapBy=E,_t.robot&&!Y&&(h.mode!=="collect"||E==="driver")){if(r1()||E==="driver")return}else if((h.mode!=="collect"||E==="driver")&&(Kc(),h.fun>0||(h.fun=1.6,T0(Ge.c.voice)),E==="driver"))return;if(h.mode==="both"&&!Oe.player&&Oe.press++,on.feed(Uh)){h.grab=.35,h.target=null;return}if(E==="pointer"&&h.mode==="collect"){let W=we();if(W&&!sn(W)){vt(W);return}}te.t<0&&(te.t=0,te.got=!1,te.long=Ht,te.kind=(te.kind+1)%4,xl(),ae.count("jump"))}}let Qt=1.5,fi=()=>Ie.some(E=>!E.gone&&Ct(E)&&E.fly<0&&an(E)<-5&&an(E)>-170),ai=()=>h.mode!=="title"&&h.stage==="go"&&!h.paused&&!(h.turn>0)&&h.y<.2&&h.run<ti-58&&!on.cutting&&!on.tied&&(h.f<0||h.run>14),On=()=>{h.turn>0||(h.asked=1.6,$t())},$t=()=>{if(ai()){let E=h.f>0;h.asked=0,gn(),h.roam=E&&!fi()?7:0}};function gn(){ai()&&(h.turn=Qt,h.from0=h.spin,h.swing=h.o*h.f>0?1:-1,it.steer=!1,it.x=0,mg(),ae.count("turn"))}Jt("bot").onclick=()=>{Ot("driver"),Jt("bot").blur()},Jt("turn").onclick=()=>{On(),Jt("turn").blur()};let qn="",q=()=>{Jt("about").textContent=h.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",wind:"windy",snow:"snow"}[h.next]}`:qn};Jt("corner").onclick=()=>{if(h.mode!=="title"||j)return;let E=[null,"fog","rain","storm",...h.place===3?["wind","snow"]:[]];h.next=E[(E.indexOf(h.next||null)+1)%E.length],Tr(),Ar(),q()};let oe=()=>{let E=h.mode!=="title"&&ke.on;Jt("tip").className=E?"on":"",h.tip=E?8:0},j=!1,le=(E,W)=>{j||(j=!0,W||(Tr(),Ar(),E!=="title"&&Ke()),Jt("wipe").className="on",setTimeout(()=>{typeof E=="function"?E():In(E),setTimeout(()=>{Jt("wipe").className="",j=!1},90)},230))},Ke=()=>{try{if(!document.fullscreenElement){let E=document.documentElement.requestFullscreen();E&&E.catch(()=>{})}}catch{}};Jt("drive").onclick=()=>le("drive"),Jt("collect").onclick=()=>le("collect"),Jt("both").onclick=()=>le("both"),Jt("build").onclick=Jt("me").onclick=()=>le(()=>li.open(h.mode==="drive"?1:0)),Jt("home").onclick=()=>le("title"),Jt("again").onclick=()=>{on.choosing?le(h.mode):on.poke()},Jt("next").onclick=()=>{if(!on.choosing||j){on.poke();return}Ar(),on.dive(),Jt("next").blur()},v.forEach((E,W)=>{Jt("to"+W).onclick=()=>{W===h.place?(Tr(),hs(),h.party=1.2):le(()=>{_t.place=W,_t.found=Ln(_t.found,W),co(),In("title")})}}),Jt("pads").onclick=()=>{Tr(),Ar(),setTimeout(()=>{location.href=`pads.html?v=${32}`},150)};let nt={on:!1},Et=pa.map((E,W)=>{let $=document.createElement("button"),ve=document.createElement("i");return $.className="tile",$.setAttribute("aria-label",E.name),ve.style.backgroundPosition=`${W%5*25}% ${Ir(W/5)*50}%, center`,$.appendChild(ve),$.onclick=()=>Sn(E.id,$),Jt("garage").insertBefore($,Jt("shut")),$}),He=()=>{let E=Ln(0,pa.findIndex(W=>W.id===_t.car));Et.forEach((W,$)=>W.classList.toggle("on",E===$)),Jt("cars").lastElementChild.style.backgroundPosition=`${E%5*25}% ${Ir(E/5)*50}%`},rn=E=>{nt.on=E,document.body.classList.toggle("garage",E),document.activeElement&&document.activeElement.blur(),E&&(Xt(),He(),nt.all||(nt.all=pa.reduce((W,$)=>W.then(()=>Dt($.id)).catch(()=>{}),Promise.resolve())))};async function Sn(E,W){if(!(j||nt.wait)){nt.wait=!0,Tr(),Ar(),T0(Ec(E).voice),W.classList.remove("picked"),W.offsetWidth,W.classList.add("picked"),Et.forEach($=>$.classList.toggle("on",$===W));try{await Promise.all([Dt(E),new Promise($=>{setTimeout($,750)})]),_t.car=E,co(),le(()=>{rn(!1),He(),In("title"),h.party=1.6,h.fun=1.6},!0)}catch{ts(),He()}nt.wait=!1}}Jt("cars").onclick=()=>{Tr(),Tg(),le(()=>rn(!0),!0)},Jt("shut").onclick=()=>le(()=>rn(!1)),He();let Mn={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Mt=()=>li.S.on||h.paused||h.mode==="title"||h.stage==="end",Xt=()=>{ph(0),m0(!1,0),Lc(0),Nc(0),Fc(0)},wn=E=>{E===!!h.paused||E&&(j||li.S.on||h.mode==="title"||h.stage==="end")||(h.paused=E,document.body.classList.toggle("paused",E),E?(Xt(),yt.l=yt.r=0):(it.seen=!1,it.steer=Ye!=="pad",document.activeElement&&document.activeElement.blur()),Ar())};Jt("onward").onclick=()=>wn(!1),Jt("home3").onclick=()=>le("title"),Jt("halt").onclick=()=>wn(!0),Jt("me3").onclick=Jt("me").onclick,addEventListener("keydown",E=>{if(X0()){E.preventDefault();return}let W=Mn[E.key];if(E.key==="Enter"&&!Mt()&&!(document.activeElement&&document.activeElement.closest("button"))&&!E.repeat){E.preventDefault(),on.press(!1)||Ot("key");return}if(W){if(W[1]>0&&!Mt()&&!E.repeat&&!(ke.on&&Yt(ke.y)>.3)&&On(),E.preventDefault(),Mt()){Ye="pad",E.repeat||Tn(...W);return}!W[0]||ke.on&&performance.now()-ke.at<1500||(yt.t=performance.now(),W[0]<0?yt.l=1:yt.r=1,E.repeat||on.pick(W[0]))}});function Tn(E,W){let $=document.activeElement,ve=[...document.querySelectorAll("button")].filter(Bt=>Bt.offsetWidth&&getComputedStyle(Bt).visibility!=="hidden"),Le=Bt=>{let Yn=Bt.getBoundingClientRect();return[Yn.left+Yn.width/2,Yn.top+Yn.height/2]};if(!ve.includes($)){(nt.on?Et.find(Yn=>Yn.classList.contains("on")):li.S.on?Jt("shelf").firstChild:h.paused?Jt("onward"):h.stage==="end"?Jt("next"):E>0?Jt("collect"):Jt("drive")).focus({focusVisible:!0});return}let[Se,ot]=Le($),Ze=null,ht=1e9;for(let Bt of ve){if(Bt===$)continue;let[Yn,Fi]=Le(Bt),wi=(Yn-Se)*E+(Fi-ot)*W,ls=Yt((Yn-Se)*W)+Yt((Fi-ot)*E);if(wi<8||ls>wi*2.2)continue;let tn=wi*(ls<(E?$.offsetHeight:$.offsetWidth)*.4?.4:1)+ls*1.8;tn<ht&&(ht=tn,Ze=Bt)}Ze&&(Ze.focus({focusVisible:!0}),ko())}let ke={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,lead:null,gone:0,t:0,last:0,kid:0,used:-99,hold:0,told:!1,boss:null,lost:0,drove:-99,two:!1,at:-1e9,pull:0},Xn=()=>{let E=document.activeElement&&document.activeElement.closest("button");return E&&E.offsetWidth&&getComputedStyle(E).visibility!=="hidden"?E:null},Dn=!1,Ii=()=>{let E=Ye==="pad"&&Mt();if(E!==Dn&&(Dn=E,document.documentElement.classList.toggle("steer",E)),E&&!j&&!Xn()){let W=nt.on?Et.find($=>$.classList.contains("on")):li.S.on?Jt("shelf").firstChild:h.paused?Jt("onward"):h.stage==="end"?Jt("next"):Jt("drive");W&&W.focus({focusVisible:!0})}},$i=new Map,Hs=(E,W)=>W==null?void 0:E.find($=>$.i===W);function e_(E,W){let $=E.n.mid||(E.n.mid={v:[0,0],at:[0,0],t:[0,0]});["x","y"].forEach((ve,Le)=>{let Se=E[ve];Yt(Se)>.3||Yt(Se-$.at[Le])>.03?($.at[Le]=Se,$.t[Le]=0):($.t[Le]+=W)>1.6&&($.v[Le]+=($.at[Le]-$.v[Le])*ys(3,W));let ot=$.v[Le];Yt(Se)<1&&(E[ve]=Un((Se-ot)/(1-ot*Math.sign(Se-ot)),-1,1))})}function t_(E,W){let $=ke.t;for(let Se of $i.keys())Hs(E,Se)||$i.delete(Se);let ve=(Se,ot)=>{let Ze=$i.get(ot.i);Ze.ghost=!0,Ze.was=ot.i===ke.lead?"lead":ot.i===Oe.pad?"pal":"",Ze.was==="lead"?(ke.lead=Se.i,ke.used=$,Oe.pad===Se.i&&(Oe.pad=null)):Ze.was&&(Oe.pad=Se.i),ke.lost++};for(let Se of E){let ot=0;for(let ht of Se.q.axes)ot=ot*1.37+ht;for(let ht of Se.q.buttons)ot=ot*1.37+ht.value+(ht.pressed?1:0);let Ze=$i.get(Se.i);Ze||$i.set(Se.i,Ze={born:$,at:$,sum:ot,ghost:!1,was:"",push:Se.push}),Se.n=Ze,Se.held=Se.push||Se.back||Yt(Se.x)>.5||Yt(Se.y)>.5,Se.fresh=Se.push&&!Ze.push,Ze.push=Se.push,ot!==Ze.sum&&(Ze.sum=ot,Ze.at=$,Ze.ghost&&Se.held&&(Ze.ghost=!1,Ze.was==="lead"?(Oe.pad===null&&(Oe.pad=ke.lead),ke.lead=Se.i):Ze.was==="pal"&&(Oe.pad=Se.i)))}let Le=E.filter(Se=>!Se.n.ghost);Oe.pad===null||Hs(Le,Oe.pad)?ke.kid=$:$-ke.kid>10&&(Oe.pad=null),W&&!Hs(Le,ke.lead)&&!Hs(Le,Oe.pad)&&ke.lead!==null&&ke.gone>1&&(ke.lead=Oe.pad=null,Oe.player=!1);for(let Se of Le){if(!Se.held||Se.n.ghost)continue;for(let Bt of Le)Bt!==Se&&!Bt.n.ghost&&Bt.held&&Bt.n.at<Se.n.born&&ve(Se,Bt);if(!W||ke.lead===null||Se.i===ke.lead||Se.i===Oe.pad)continue;let ot=Hs(Le,ke.lead),Ze=Hs(Le,Oe.pad),ht=Bt=>Bt&&!Bt.n.ghost&&Bt.n.at<Se.n.born&&Bt.n.at>Se.n.born-25;ot?Oe.pad!==null&&!Ze?Oe.pad=Se.i:(ht(ot)||ht(Ze))&&($-Se.n.born<1.2?Se.n.soon=!0:ve(Se,ht(ot)?ot:Ze)):(Oe.pad!==null||!Se.n.born)&&(ke.lead=Se.i,ke.used=$)}for(let Se of Le)Se.n.soon&&($-Se.n.born>1.2||Se.i===ke.lead||Se.i===Oe.pad)&&(Se.n.soon=!1);return Le.filter(Se=>!Se.n.ghost)}function $c(E){if(ke.t+=E,Ii(),(ke.wait-=E)>0)return;let W=[],$=h.mode!=="title"&&!li.S.on,ve=ke.t-ke.last;ke.last=ke.t;let Le=0,Se=0,ot=!1,Ze=!1;try{for(let tn of navigator.getGamepads?navigator.getGamepads():[])if(tn&&tn.connected&&tn.axes.length>1&&tn.buttons.length){let zn=ci=>!!(tn.buttons[ci]&&tn.buttons[ci].pressed),er=(zn(15)?1:0)-(zn(14)?1:0)||tn.axes[0],La=(zn(13)?1:0)-(zn(12)?1:0)||tn.axes[1];W.push({q:tn,i:tn.index,x:er,y:La,push:zn(0)||zn(1)||zn(2)||zn(3),back:zn(8)||zn(9)||zn(16)||zn(17)||zn(4)&&zn(5),menu:zn(8)||zn(9)||zn(16)||zn(17)})}W=t_(W,$);for(let tn of W)e_(tn,ve)}catch{W=[]}!!W.length!==ke.on&&(ke.on=!!W.length,document.documentElement.classList.toggle("pad",ke.on),oe(),h.mode==="title"&&Oe.fresh(ke.on)),W.length>1!==ke.two&&(ke.two=W.length>1,document.documentElement.classList.toggle("duo",ke.two)),ke.lead!==null&&!Hs(W,ke.lead)?(h.paused||(ke.gone+=ve),ke.gone>1&&$&&!ke.told&&ke.t-ke.used<25&&(wn(!0),h.paused&&(ke.told=!0,ke.lost++,Ye="pad")),ke.gone>15&&(ke.lead=Oe.pad=null,Oe.player=!1)):(ke.gone=0,ke.told=!1);for(let tn of W){let zn=tn.push||Yt(tn.x)>.5||Yt(tn.y)>.5;zn&&(ke.at=performance.now()),($?ke.lead===null&&(Mt()?tn.push:zn)&&tn.i!==Oe.pad:tn.fresh)&&(ke.lead=tn.i),zn&&tn.i===ke.lead&&(ke.used=ke.t)}Mt()||(ke.boss=null);let ht=null,Bt=Hs(W,ke.lead);for(let tn of W){if($&&ke.lead!==null&&tn.i!==ke.lead&&!(Mt()&&(!Bt||tn.i===ke.boss))){if(tn.n.soon){Ze=Ze||tn.menu;continue}(!ht||tn.i===Oe.pad)&&(ht=tn);continue}Yt(tn.x)>Yt(Le)&&(Le=tn.x),Yt(tn.y)>Yt(Se)&&(Se=tn.y),ot=ot||tn.push,Ze=Ze||tn.back}ke.rx=ke.ry=0;for(let tn of W)if(tn!==ht&&tn.q.mapping==="standard"){let[,,zn=0,er=0]=tn.q.axes;Yt(zn)>Yt(ke.rx)&&(ke.rx=zn),Yt(er)>Yt(ke.ry)&&(ke.ry=er)}if(ht&&ht.menu&&!Mt()?(ke.hold+=ve)>.8&&(wn(!0),h.paused&&(ke.boss=ht.i,ke.back=Ze=!0,Ye="pad")):ke.hold=0,n_(ht),!W.length){ke.wait=.5,ke.x=ke.y=0;return}ke.y=Se;let Yn=Ye==="pad";(ot||Ze||Yt(Le)>.5||Yt(Se)>.5)&&(Ye="pad"),ke.x=Yt(Le)<.18?0:(Le-.18*Math.sign(Le))/.82,ke.x&&(ke.drove=ke.t);let Fi=Yt(Se)>Yt(Le)&&Yt(Se)>.6?Math.sign(Se):0,wi=Fi?0:Le>.6?1:Le<-.6?-1:0,ls=(wi||Fi)&&(wi!==ke.side||Fi!==ke.tilt);if(ls?ke.again=.45:(wi||Fi)&&Mt()&&(ke.again-=E)<=0&&(ke.again=.17,ls=!0),ls&&(Mt()?Yn&&Xn()&&Tn(wi,Fi):wi&&h.stage!=="go"&&on.pick(wi)),ke.side=wi,ke.tilt=Fi,Se>.5&&Se>Yt(Le)*.85&&!Mt()){let tn=ke.pull;ke.pull+=E,tn<.13&&ke.pull>=.13&&On()}else Se<.35&&(ke.pull=0);if(ot&&!ke.down)if(Tr(),Mt()){let tn=Xn();tn&&Dn&&tn.click()}else on.press(!1)||Ot("pad");ke.down=ot,Ze&&!ke.back&&(nt.on?Jt("shut").click():li.S.on?Jt("done").click():h.stage==="end"?le("title"):wn(!h.paused)),ke.back=Ze,Ii()}let G0=!1,q0=0;function n_(E){if(!E){Oe.x=Oe.y=0,q0=0;return}let[W,$]=[0,1].map(ot=>{let Ze=ot?E.y:E.x,ht=E.q.axes[ot+2]||0,Bt=Yt(ht)>Yt(Ze)?ht:Ze;return Yt(Bt)<.18?0:Un(Bt*1.15,-1,1)}),ve=0,Le=0;if(E.q.buttons.forEach((ot,Ze)=>{Ze>11&&Ze<16||ot&&(ot.pressed||ot.value>.4)&&(ve|=1<<Ze,q0&1<<Ze||(Le=1))}),q0=ve,h.paused||j){Oe.x=Oe.y=0;return}if(Oe.x=W,Oe.y=$,!Le&&Yt(W)<.5&&Yt($)<.5)return;Tr(),Oe.pad=E.i;let Se=Oe.on;!Se&&h.stage!=="go"||(Oe.player=!0,Se?Oe.press=yi(2,Oe.press+Le):(G0=!0,hi(h.run+45),Oe.join()))}let X0=()=>ke.two&&h.mode!=="title"&&!li.S.on&&performance.now()-ke.at<1500;Jt("swap").onclick=()=>{let E=[...navigator.getGamepads()].filter($=>$&&$.connected&&$.index!==ke.lead&&!($i.get($.index)||{}).ghost),W=E.find($=>$.index===Oe.pad)||E[0];W&&(Oe.pad=ke.lead,ke.lead=W.index,Oe.on&&(Oe.player=!0)),wn(!1)},addEventListener("keyup",E=>{E.key==="ArrowLeft"&&(yt.l=0),E.key==="ArrowRight"&&(yt.r=0)}),addEventListener("contextmenu",E=>E.preventDefault());let Dh=[720,810,900,990,1080],i_=[24,25,30,48,50,60,72,75,90,100,120,144,165],jg=+new URLSearchParams(location.search).get("q")||0,Nh=!1,yo={size:Dh.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],away:0,rest(){this.n=this.t0=this.work=0,this.gaps.length=0,this.skip=2},fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,Nl())},to(E){this.size=E,this.slow=this.sum=this.good=0,this.skip=1,Nl()},tick(E,W=0){if(!this.t0){this.t0=this.last=E;return}if(E-this.last>400){!document.hidden&&h.mode!=="title"&&h.run>2&&this.away++,this.rest(),this.t0=this.last=E;return}this.gaps.push(E-this.last),this.last=E,this.work+=W,this.n++;let $=E-this.t0;if($<1e3)return;Qg(),this.fps=this.n*1e3/$;let ve=this.work/this.n,Le=this.gaps.sort((Ze,ht)=>Ze-ht),Se=1e3/Le[Ir(Le.length*.25)],ot=i_.find(Ze=>Yt(Ze-Se)<Ze*.03);this.hz=ot||Math.round(Se),this.n=0,this.t0=E,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!jg&&!Nh&&this.judge(this.fps)),Jt("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${n.height}p \xB7 screen ${this.hz} \xB7 work ${ve.toFixed(1)} \xB7 v${32}${this.sound?` \xB7 sound restarted ${this.sound}`:""}${ke.lost?` \xB7 controller lost ${ke.lost}`:""}${this.away?` \xB7 interrupted ${this.away}`:""}`},judge(E){this.hold--;let W=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let $=this.trial;if($.sum+=E,++$.n<2)return;this.trial=null,$.sum/2>$.before+2.5?(this.need=yi(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=yi(600,this.wait*4),this.to($.from))}else E<W*.9?(this.good=0,this.sum+=E,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Ln(0,this.size-(this.size===Dh.length-1?2:1))))):(this.slow=this.sum=0,E>W*.95&&++this.good>=this.need&&this.size<Dh.length-1&&this.to(this.size+1))}};function Nl(){let E=innerWidth/innerHeight,W=Math.round(innerHeight*(devicePixelRatio||1)),$=jg||yi(Nh?1440:Dh[yo.size],W);e.setSize(Math.round($*E),$,!1),i.aspect=E,i.fov=E<1.4?62:46,i.updateProjectionMatrix()}addEventListener("resize",Nl),Nl();let Pr=null;function Qg(){let E=h.mode!=="title"&&!document.hidden;try{E&&!Pr&&navigator.wakeLock?(Pr="asked",navigator.wakeLock.request("screen").then(W=>{Pr=W,W.addEventListener("release",()=>{Pr=null}),h.mode==="title"&&W.release()},()=>{Pr="no"})):!E&&Pr&&Pr.release&&Pr.release()}catch{Pr="no"}}document.addEventListener("visibilitychange",()=>{rg(document.hidden),document.hidden?(yo.away++,Pr==="no"&&(Pr=null)):Qg(),yo.rest()});let li=Xv({kit:y,near:{get:(E,W,$)=>(K||y).get(E,W,$)},blob:bn,shadowMap:m,ute:b,paint:R,toys:Ve,worn:mt,onCoins:()=>se(0),onDone:()=>le(()=>{let E=li.S.hatWas,W=_t.looks[0];li.close(),Nh=!1,Qs&&(Qs.dispose(),Qs=null),yo.fresh(),Nl(),Ce();let $=W.hat+W.dye;((h.mode==="title"||!h.lost)&&(h.hat==="mine"||!h.hat)||$!==E)&&(h.hat=u.mine?"mine":null,h.lost=!1,on.skipShop()),Re(h.count,!0),Ge!==Be(_t.car)&&wt(Be(_t.car)),h.paused&&(Ul(1e-4),Xt()),it.seen=!1,yt.l=yt.r=0,K0=performance.now()})}),Qs=null,Y0=new bt(new _i(2,2),new Bi({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));Y0.frustumCulled=!1,li.paint=()=>{let E=n.width,W=n.height;Qs?(Qs.width!==E||Qs.height!==W)&&Qs.setSize(E,W):(Qs=new Ls(E,W,{samples:4,minFilter:vi,magFilter:vi}),e.properties.get(Qs).__useRenderToTexture=!1),e.setRenderTarget(Qs),e.render(li.scene,li.camera),e.setRenderTarget(null),Y0.material.uniforms.map.value=Qs.texture,e.render(Y0,li.camera)};let e1=li.open;li.open=E=>{li.S.hatWas=_t.looks[0].hat+_t.looks[0].dye,Xt(),A.clear(),Vt.uHeave.value.set(0,0,0,0),Vt.uHills.value.set(0,0),Vt.uDusk.value.set(...jv),Vt.uSunDir.value.copy(Xu),zt(),Y&&wt(Qe),I.visible=ee.visible=_e.shade.visible=!1,e1(E),Nh=!0,yo.fresh(),Nl()};let on=vv({scene:t,M:d,geo:u,bigShadow:f,greenShadow:x,wildShadow:_,farmShadow:T,blob:bn,G:h,ptr:it,camera:i,act:ae}),s_=new En,r_=new ii,t1=new ii,o_=new Zi,$o=js(),a_=js(),Uh=js(),as=js(),l_=js(0,-1,0),Vs=js(),n1=js(),i1=js(),An=js(),Ia=(E,W,$,ve,Le,Se,ot,Ze,ht=0,Bt=0,Yn=0)=>{E.setMatrixAt(W,s_.compose($o.set($,ve,Le),r_.setFromEuler(o_.set(ht,Bt,Yn)),a_.set(Se,ot,Ze)))},Is=E=>(E=Un(E,0,1),E*E*(3-2*E)),c_=E=>{let W=Un((E-.6)/.2,0,1),$=Zt(W*Si);return{along:Is(E/.46),y:E<.3?5.7*Zt(E/.3*Si/2):E<.6?kn(5.7,2.3,((E-.3)/.3)**2):E<.8?2.3+.1*Zt(W*38)*$:kn(2.3,-5.2,((E-.8)/.2)**2),pitch:E<.14?.5*Is(E/.14):kn(.5,-Si/2,Is((E-.14)/.38)),roll:.13*Zt(W*32)*$}},Jc=E=>{let W=($,ve,Le)=>E>$-ve&&E<$+Le;return E>ti-62||W(be(),24,4)||h.place===3&&(W(rs,28,14)||fa.some($=>$.lane===ft.lane&&W($.at,38,10)))||h.lost&&wl(h).some($=>W($.at,34,6))},Zc=()=>!!_t.robot&&!Y&&!G.up&&G.wind>=1&&h.mode!=="title"&&h.stage==="go"&&!(h.turn>0)&&!on.cutting&&!on.tied&&!h.fly&&h.y<.3&&h.run>6&&[0,15,30,45].every(E=>!Jc(h.run+E*h.f));function Fh(E=1.25){dt(!0),Object.assign(G,{to:1,k:0,rate:E,wind:0,left:h.mode==="collect"?8:14,clicks:0}),h.stage==="go"&&(h.vy=2.8,h.y=Ln(h.y,.01)),M0(!0),ae.count("robot"),ue.visible&&(ae.wool(!1),ae.puffs(b.position,12)),b.getWorldPosition(An),ae.burst(An.setY(An.y+1.4).clone(),22,6)}let Oh=(E=.95)=>{G.to&&(G.to=0,G.rate=E,M0(!1))},u_=()=>h.place===2?Ym.some(E=>{let W=Yt(E-h.s)%dn;return yi(W,dn-W)<17}):h.place===3&&ft.lane===1&&Yt(Di.at-h.run)<24,$0=E=>{h.y>.02||(h.vy=u_()?yi(E,4.6):E,h.y=.01,hs(),ae.count("bound"))};function h_(){Fe.land(1),G.quake=1,Sg(),ae.puffs(An.set(pn(h.s)+h.o,0,-h.s-.5),12);for(let E of Ie)!E.gone&&E.fly<0&&E.pay<0&&E.drop>=1&&Ct(E)&&!sn(E)&&an(E)>-7&&an(E)<13&&vt(E,!0)}let Kn={t:0,k:0,cool:0,auto:0,due:0},s1=()=>Ve.lit&&!G.up&&h.mode!=="title"&&h.stage==="go"&&!h.paused&&!(h.turn>0)&&!h.wet&&!(h.slowT>0)&&!(h.bump>0)&&!on.cutting&&!on.tied&&!(h.fly&&h.fly.on)&&h.run<ti-80&&!(h.lost&&wl(h).some(E=>E.at-h.run>-4&&E.at-h.run<45));function Kc(E){return Kn.t>0||Kn.cool>0||!s1()?!1:(Kn.t=E?5:3,Kn.cool=Kn.t+2.5,Kn.auto=Kn.t+11,Kn.due=0,ph(Kn.t),E&&(ae.party(2),Bo()),h.vy=Ln(h.vy,2.2),h.y=Ln(h.y,.01),ae.count("boost"),!0)}function f_(E){Kn.cool=Ln(0,Kn.cool-E),Kn.auto=Ln(0,Kn.auto-E),Kn.t>0&&(Kn.t-=E)>0&&!s1()&&(Kn.t=0,ph(0)),Kn.due>0&&(Kn.due-=E)<3?Kc(!0):!Kn.t&&!Kn.due&&!Kn.auto&&!h.gift&&Ve.lit&&[0,15,30,45].every(W=>!Jc(h.run+W*h.f)&&!on.busy(h.run+W*h.f,ft.lane))&&Kc(!1),Kn.k+=((Kn.t>0?1:0)-Kn.k)*ys(Kn.t>0?5:2.2,E),Kn.k<.002&&(Kn.k=0),Ve.boost=Kn.k}function r1(){return G.up?(G.to&&G.k>.85&&!(h.turn>0)&&$0(9.4),!0):Zc()?(Fh(),_t.robot<2&&(_t.robot=2,co()),!0):Kc()?!0:(G.wiggle=.5,!1)}function d_(E){if(G.show>=0)g_(E);else if(G.up){let W=Ml(h).find($=>($.at-h.run)*h.f>-12&&($.at-h.run)*h.f<44);if(G.to&&G.k>=1&&(G.left-=E,G.left<=0&&h.y<=0&&!W&&!(h.turn>0)&&Oh()),G.to&&(Jc(h.run)||h.stage!=="go")&&Oh(.8),G.to&&G.k>.9&&h.y<=0&&!(h.turn>0)){let $=W?(W.at-h.run)*h.f:99;if($<12.5&&$>-9.5){let ve=($+12.5)/15.5;$<9&&(Dc(),ae.puffs(An.set(pn(h.s)+h.o,0,-h.s),6)),$0(Ln(5,8.5*ve)),G.dash=ve,h.speed=Ln(h.speed,15.5),ae.count("river")}else h.place===1&&Lo.some(ve=>(ve.at-h.run)*h.f<6.5&&(ve.at-h.run)*h.f>2)&&$0(9.4)}}else if(_t.robot&&h.mode!=="title"&&!Y&&h.stage==="go"){if(G.wind<1&&h.speed>1){let W=Ir(G.wind*12);G.wind=yi(1,G.wind+E/(h.mode==="collect"?20:9)),Ir(G.wind*12)>W&&(G.turnTo=(G.turnTo||0)-Si/3),G.wind>=1&&(Pc(7),Ne.getWorldPosition(An),ae.burst(An.clone(),8,3))}if(h.mode==="collect"&&(G.think=(G.think||0)-E)<=0){G.think=.4;let W=Ml(h)[1],$=W?W.at-h.run:0;h.f>0&&Zc()&&($>44&&$<58||!($>-10&&$<260)&&[0,12,24,36,48,60,72].every(ve=>!Jc(h.run+ve)&&!on.busy(h.run+ve,ft.lane)))&&Fh()}}G.up&&(G.k=Un(G.k+(G.to?E:-E)/G.rate,0,1),!G.to&&G.k<=0&&dt(!1)),G.fiveT=Ln(0,G.fiveT-E),G.wiggle=Ln(0,G.wiggle-E),Ne.visible=!!_t.robot&&!Je.visible&&!G.up,G.spin+=((G.turnTo||0)-G.spin)*ys(14,E),G.up&&G.to&&G.show<0&&(G.turnTo=(G.turnTo||0)+E*2.4),Ne.rotation.z=G.spin+.4*G.wiggle*Zt(h.time*40)}function p_(E,W,$,ve){if(!G.up)return;let Le=on.friend,Se=0;Le&&(Se=Un(Pl(-(Le.x-b.position.x),-(Le.z-b.position.z)),-1,1)),Fe.step(E,W,{k:G.k,speed:ve>=0?0:h.speed,steer:h.steer,lean:h.lean,up:$,party:h.party>0&&(h.stage!=="go"||h.speed<1),five:G.fiveT>0?G.five:0,face:G.face,look:Se,spin:G.spin,roll:h.wheel,still:h.speed<.6})&&(G.foot=!G.foot,wg(G.foot))}let Pa=2.5,J0=4.3,Z0=6.3,m_=9.2;function g_(E){let W=G.show;G.show+=E;let $=G.show,ve=ht=>W<ht&&$>=ht,Le=ti-h.run,Se=pn(h.s+Le),ot=-(h.s+Le),Ze=ws(Se,ot);if(Y){Je.visible=$>.4&&$<3.4;let ht=Is(($-.4)/.9),Bt=Is(($-1.7)/1);ae.mateHead(An),Je.position.set(kn(Se,An.x,Bt),kn(Ze+kn(1.6,5.8,ht),An.y+2.4,Bt),kn(ot,An.z,Bt)),Je.rotation.set(0,$*5,0),Je.scale.setScalar(1.5*ht),ve(.45)&&xh(),ve(3.4)&&(ae.burst(Je.position.clone(),40,8),uo(),ae.party(3),G.show=-1);return}if(Je.visible=$>.4&&$<Pa,Je.visible){let ht=Is(($-.4)/.8),Bt=Is(($-1.3)/(Pa-1.3)),Yn=Bt*Bt;Ne.getWorldPosition(An),Je.position.set(kn(Se,An.x,Bt)+2.6*Zt(Bt*Si),kn(Ze+kn(1.6,5.4,ht),An.y,Yn)+1.8*Zt(Bt*Si),kn(ot,An.z+1.4*Zt(Bt*Si),Bt)),Je.rotation.set(0,(1-Bt)*$*6,0),Je.scale.setScalar(kn(2.1*ht+.01,L0,Yn))}ve(.45)&&xh(),ve(Pa)&&(ts(),Ar(),G.turnTo=G.spin=0,h.vy=1.6,h.y=Ln(h.y,.01),Ne.getWorldPosition(An),ae.burst(An.clone(),14,4));for(let ht=0;ht<6;ht++)ve(Pa+.25+ht*.27)&&(_g(ht),G.turnTo-=Si*.72,G.quake=.3+ht*.08);if($>Pa&&$<J0&&!G.up?jc=.05*(($-Pa)/(J0-Pa)):jc=0,ve(J0)&&(Fh(1.9),G.turnTo=0),ve(Z0-.4)){let ht=i.position.x-b.position.x,Bt=i.position.z-b.position.z;G.face=Pl(-ht,-Bt)+h.yaw}ve(Z0)&&(bg(),G.quake=.5),ve(Z0+.55)&&(ae.party(1e3),uo(),b.getWorldPosition(An),ae.burst(An.setY(An.y+5).clone(),40,8))}let jc=0,is={up:0,wait:0,dug:-99,fun:0,at:new fe};function x_(E,W,$){let ve=0,Le=0;if($)if(it.seen&&it.steer!==!1)ve=Un((Yt(it.y)<.1?0:it.y-.1*Math.sign(it.y))/.42,-1,1);else{let Se=Un((-ke.y-.25)/.6,0,1),ot=Yt(ke.ry||0)>.15?-ke.ry:0;ve=Yt(ot)>Se?Un(ot*1.1,-1,1):Se,Le=Yt(ke.rx||0)>.15?ke.rx:0,!ve&&!Le&&h.run>4&&h.run<30&&(ve=.9*Zt((h.run-4)/26*2*Si))}else h.mode==="collect"&&(ve=.35*Zt(W*.7));return ve=yi(ve,on.headroom()),is.wait-=E,$&&Yt(ve-is.up)>.45&&is.wait<0&&(cg(ve>is.up),is.up=ve,is.wait=.45),{lift:ve,swing:Le}}function y_(E){Ge.bucket.updateWorldMatrix(!0,!1),is.at.set(0,-.36,0).applyMatrix4(Ge.bucket.matrixWorld),E&&(h.scoop=is.at);let W=is.fun>1.08&&h.fun<=1.08;is.fun=h.fun,!(!W||h.stage!=="go"||h.wet)&&(lg(),ae.puffs(An.set(is.at.x,0,is.at.z),6),ae.count("scoop"),is.dug>h.run&&(is.dug=-99),h.run-is.dug>45&&(h.tally.dig||0)<6&&(is.dug=h.run,ae.count("dig"),ae.treat(An.set(is.at.x,.3,is.at.z),1+(h.tally.dig%3===0)),zo()))}let o1=(E,W,$,ve)=>{let Le=h.scoop;return!!Le&&Ll(W-Le.x,($-Le.y)*.9,ve-Le.z)<(sn(E)?1.8:1.3)};function Ul(E){h.time+=E,Vt.uTime.value=h.time,$c(E),d_(E);let W=h.mode!=="title",$=h.mode==="drive"||h.mode==="both",ve=on.leap(),Le=h.mode==="drive"?13:h.mode==="both"?10:h.mode==="collect"?8.5:8;h.slowT=Ln(0,h.slowT-E),h.shock=Ln(0,h.shock-E),f_(E),Le*=1+(h.mode==="collect"?.3:.5)*Kn.k,h.wet&&!G.up&&(Le=yi(Le,8.5)),h.slowT>0&&(Le=yi(Le,h.slowV));let Se=Le;W&&(Le=on.speed(Le)),G.dash>0&&(G.dash-=E,Le=Ln(Le,15.5));let ot=h.turn>0;ot&&(Le=yi(Le,4.2)),h.speed+=(Le-h.speed)*ys(h.slowT>0||Le<Se?7:Kn.t>0?3:1.7,E),Le===0&&h.speed<.05&&(h.speed=0),h.bump>0&&(h.speed=0,h.bump=h.bump<.6?0:h.bump*Dl(-4.6*E),h.bump||(h.nose=0)),ve>=0&&(h.speed=0);let Ze=ve>=0?c_(ve):null;Ze?h.from||(h.from={o:h.o,run:h.run}):h.from=null,Ze&&(h.vo=0,h.o=kn(h.from.o,0,Ze.along));let ht=1.2*Zt(h.time*.5),Bt=null;$&&((yt.l||yt.r)&&ke.on&&performance.now()-(yt.t||0)>1300&&(yt.l=yt.r=0),(yt.l||yt.r)&&h.stage==="go"&&(it.x=Un(it.x+(yt.r-yt.l)*E*1.4,-.75,.75),it.seen=it.steer=!0),ke.x?(Bt=h.f*Math.sign(ke.x)*Math.pow(Yt(ke.x),1.4),ht=h.o+Bt*3,it.steer=!1):it.seen&&it.steer!==!1?ht=h.f*it.x*i.aspect*.4245*10.5/(1-Ee):(ht=ke.on?h.o:0,ke.on&&(Bt=0)),ht=Un(ht,-on.edge(-1),on.edge(1)));let Yn=ht;W&&(ht=on.drift(ht));let Fi=$&&h.stage==="go"&&ht===Yn,wi=Math.sign(h.vo),ls=W&&Fi?A.slip:0,tn=wi&&h.o*wi>on.edge(wi)-.6?1:1-.62*ls,zn;if(Fi&&Bt!==null){let ie=Un(Bt*6.5,(-on.edge(-1)-h.o)*3,(on.edge(1)-h.o)*3);zn=(ie-h.vo)*(Yt(ie)<Yt(h.vo)?8:5)*tn,h.skid=ie-h.vo}else{let ie=Fi?4.4:$&&h.stage==="go"?6.5:2.4,en=(ht-h.o)*ie/2;zn=((Fi?Un(en,-7.5,7.5):en)-h.vo)*2*ie*tn,h.skid=Un(en,-7.5,7.5)-h.vo}let er=h.f;ot&&(h.turn=Ln(0,h.turn-E),h.spin=h.from0+h.swing*Si*Is(1-h.turn/Qt),er=xs(h.spin),h.f=er<0?-1:1,zn=0,h.skid=0,h.vo=-Zt(h.spin)*h.speed,ht=h.o,!h.turn&&Yt(h.spin)>4&&(h.look-=h.spin,h.spin=0)),h.asked>0&&(h.asked-=E,$t()),h.look+=(h.spin-h.look)*ys(ot?3.2:4.5,E),h.back=W&&xs(h.look)<0,h.f<0&&!ot&&(h.run<14||!Ie.some(ie=>!ie.gone&&Ct(ie)&&an(ie)>-3&&an(ie)<170)&&!((h.roam-=E)>0))?(h.done1=(h.done1||0)+E)>.35&&(h.done1=0,gn()):h.done1=0,h.drift+=(Un(h.skid*h.f*.055,-.26,.26)*ls-h.drift)*ys(6,E),h.vo=Un(h.vo+zn*E,-11,11),h.stage==="go"||ve>=0?h.o+=h.vo*E:h.vo=0;{let ie=(h.speed*er-h.bump*h.f)*E;h.s+=ie,h.run+=ie}let La=h.s>dn?1:h.s<0?-1:0;if(La){let ie=La*dn;h.s-=ie,W||(h.run-=ie);for(let en of Ie)en.from&&(en.from.z+=ie),en.to&&(en.to.z+=ie);for(let en of[$e,Tt,Rt])for(let $n of en)$n.z+=ie;on.shift(ie)}Gn(E),(h.y>0||h.vy>0)&&(h.vy-=17*E,h.y+=h.vy*E,h.y<=0&&(h.y=0,G.up&&h.vy<-5?(h.vy=0,h_()):h.vy<-2.4?(h.vy*=-.38,h.y=.01,ts(),Yt(h.o)<Wn&&!h.wet&&ae.puffs(An.set(pn(h.s)+h.o,0,-h.s+1),5)):h.vy=0));let ci=Es(h.s),tr=pn(h.s)+h.o,Xr=-h.s,__=Pl(ci*Ln(h.speed,1)+(ot?0:h.f*h.vo),Ln(h.speed,1));h.yaw+=(__-h.yaw)*ys(16,E),h.steer+=((ot?-.55*h.swing:Un(h.f*(ht-h.o)*.16+(Es(h.s+6*h.f)-ci)*1.2,-.55,.55))-h.steer)*ys(18,E),h.lean+=((ot?.08*h.swing*Zt(Si*h.turn/Qt):Un(-zn*h.f*.0016,-.09,.09))-h.lean)*ys(9,E);let f1=Yt(h.o)<Wn-.6,j0=f1?.012:.03,Bn=h.time;on.lead(E,Bn);let Ji=Ze?null:h.fly,Qc=Ze?Ze.y+h.high*Ze.along:h.y+(Ji?Ji.y+(Ji.z?ws(tr,Xr)-ws(tr,Xr+Ji.z):0):0),kh=Ze?Xr-Ze.along*(ti-1.5-h.from.run):Xr+(Ji?Ji.z:0),zh=Ze?kn(tr,pn(h.s+ti-h.run),Ze.along):tr;b.visible=ve<1,h.whirl=Ln(0,h.whirl-E);let Fl=(h.spin-h.yaw-h.drift+4*Si*(h.whirl>0?Is(1-h.whirl/1.5):0))*(Ze?1-Ze.along:1);he(zh,kh,Fl,Ze?1-Ze.along:Ji&&Ji.on?0:1,E),b.position.set(zh,Qc+H.y,kh),Ze?b.rotation.set(Ze.pitch,Fl,Ze.roll,"YXZ"):(h.tilt+=((h.y>.02?h.nose:0)-h.tilt)*ys(11,E),b.rotation.set(Un(h.vy*.02,-.12,.12)+h.tilt+(h.tall||Ge.c.walks?0:H.pitch),Fl,h.tall||Ge.c.walks?0:H.roll,"YXZ")),J(Ji),D.position.set(zh-Nn[0]*Qc*.6,.055,kh-Nn[2]*Qc*.6),D.rotation.y=I.rotation.y=_e.shade.rotation.y=Fl-(xs(h.spin)<0?Si:0),I.position.copy(D.position),_e.shade.position.copy(D.position),_e.shade.visible=ve<.36&&!!Ge.shadow&&!(Ji&&Ji.on),ee.position.copy(D.position),ee.rotation.y=I.rotation.y+G.face,ee.visible=ve<.36&&G.k>.4,ee.scale.setScalar(Un(G.k*1.4-.4,.1,1)),D.visible=ve<.36&&!Y&&G.k<=.4&&!(Ji&&Ji.on),I.visible=ve<.36&&Ge===et&&!(Ji&&Ji.on),ue.t<1.5&&Ge.fleece&&(ue.t+=E,Ge.fleece.scale.setScalar(Ln(.4,1-Dl(-ue.t*5)*xs(ue.t*16)*.5)));let Q0=yi(1,h.speed/6),b_=j0*(Zt(Bn*21)+Zt(Bn*33.7))*Q0+.006*Zt(Bn*40)+.012,{c:Da}=Ge,S_=Da.walks||Da.float!==void 0;for(let ie of Ge.halves)S_?(ie.shell.rotation.set(0,0,Da.bank?0:-h.lean*1.2),ie.shell.position.y=(Da.float||0)*(1+.35*Zt(Bn*2.3))*(Ze?1-Ze.along:1)):(ie.shell.rotation.set(j0*.35*Zt(Bn*17)*Q0,0,-h.lean*(Da.bank?0:1)+j0*.4*Zt(Bn*13.3)*Q0),ie.shell.position.y=b_+.9*Yt(ie.shell.rotation.z)+1.7*Yt(ie.shell.rotation.x));if(Da.bank&&(Ge.root.rotation.z=h.lean*Da.bank*(Ze?1-Ze.along:1)),jc)for(let ie of P)ie.shell.rotation.z+=jc*Zt(Bn*47);if(Ge.halves.length>1){let[ie,en]=Ge.halves;ie.g.position.z=-h.gap,en.g.position.z=h.gap*.85,ie.g.rotation.x=Un(h.gap,-.2,1.3)*.14,en.g.rotation.x=-Un(h.gap,-.2,1.3)*.12,Ge.part&&Ge.part(h.gap>.01)}if(b.scale.z=h.gap<0?1+h.gap:1,h.wheel-=h.speed*E/.52,Ge.wheels.forEach((ie,en)=>{ie.w.rotation.x=h.wheel*.52/(ie.r||.52),ie.hub.rotation.y=(Y?ie.steers:en<2)?-h.steer:0}),h.fun=Ln(0,(h.fun||0)-E),Y){let ie=on.friend,en=null;if(ie){let pi=Pl(-(ie.x-zh),-(ie.z-kh));en=Un(Pl(Zt(pi-Fl),xs(pi-Fl)),-1.25,1.25)}let $n={speed:h.speed,steer:h.steer,lean:h.lean,up:Qc-(Ji?Ji.y:0),brace:!!(Ji&&Ji.on),shock:h.shock>0,party:h.party>0,look:en,dive:Ze?Ze.along:0,low:!W,fun:h.fun,...Ge.bucket?x_(E,Bn,$&&h.stage==="go"&&!Ze):null};Ge===et&&(ct.root.rotation.z=-h.lean*1.2,ct.root.position.y=Ze?-.9*Ze.along:0),(Ge===et?ct.step(E,Bn,$n):Ge.move(E,Bn,$n))&&W&&(Ge===et?ug:Eg)(h.foot=!h.foot),h.scoop=null,Ge.bucket&&W&&!Ze&&y_($&&h.stage==="go")}G.up||Ve.step(E,Bn,h.speed,h.steer,Un(-h.face,-1.2,1.2)),p_(E,Bn,Ze?0:Qc,ve),B(E,Bn),h.tip>0&&(h.tip-=E)<=0&&(Jt("tip").className="");let Ol=h.grab>0&&h.target?h.target:null,d1=1e9;if(!Ol&&W)for(let ie of Ie){let en=an(ie);!ie.gone&&!ie.low&&Ct(ie)&&ie.fly<0&&ie.pay<0&&ie.drop>=1&&en>-2&&en<26&&en<d1&&(d1=en,Ol=ie)}h.grab=Ln(0,h.grab-E),h.party=Ln(0,h.party-E),b.updateMatrixWorld();let kl=.35*Zt(Bn*.6),Bh=0,eu=0,w_=0;if(Ol){let ie=qt(Ol);as.set(mn(Ol),Ol.y,-ie),Pe.worldToLocal(as),kl=Un(Pl(as.x,-as.z+1.5)*1.15,-1.7,1.7),eu=Un(1-(Ll(as.x,as.z)-3)/14,.25,1),Bh=Un((as.y-1)*.12,0,.5)}h.mode==="title"&&(kl=Zt(Bn*.7)*.5),on.lookAtStall?(kl=1.25,Bh=.15,eu=0):(h.stage==="chest"||h.stage==="open"||h.stage==="end")&&(kl=0,eu=0),h.party>0&&(kl=h.party>.5?Si-.35:0),xe(h.stage==="shop"),h.hat!==De&&(De=h.hat,ge.setHat(h.hat?u[h.hat]:null,h.hat==="mine"?($s[_t.looks[0].hat]||{}).over:Ky(h.hat).over,h.hat==="mine"?($s[_t.looks[0].hat]||{}).m:h.hat)),ge.sway(Bn,h.speed*.5),Me.head.rotation.y=Un(-h.steer*.7,-.4,.4),h.face+=(kl-h.face)*ys(h.party?7:8,E),ne.rotation.y=-h.face,We.rotation.set(-Bh*.6,0,.05*Zt(Bn*3)),ge.legs.rotation.y=-h.face*.75;let p1=0,Na=0;te.t>=0&&(te.t+=E,Na=yi(1,te.t/te.long),p1=(ut+.9*(te.long-Ht))*(1-Math.pow(Yt(2*Na-1),2+2.4*(te.long-Ht))),Na>=1&&(te.t=-1,te.land=0,ts())),te.land+=E,(h.party>0||h.stage!=="go")&&(te.land=9);let ep=te.t>=0&&te.kind===1?-2*Si*Is((Na-.12)/.72):0,M_=te.t>=0&&te.kind===2?2*Si*Is((Na-.08)/.8):0,m1=te.t>=0&&te.kind===3?Zt(Na*Si):0,tp=te.t>=0?-.1*Zt(yi(1,Na*3)*Si)-.2*m1:te.land<.6?.2*Dl(-te.land*7)*xs(te.land*22):0;Pe.rotation.set(ep,M_,.35*m1*Zt(Bn*20)),Pe.scale.set(1+tp*.5,1-tp,1+tp*.5),Pe.position.x=qe[0],Pe.position.z=qe[2]-1*Zt(ep),Pe.position.y=qe[1]+p1+1*(1-xs(ep))+(h.party>0&&te.t<0?Yt(Zt(Bn*9))*.28:0)+(Y||G.up?0:Ln(0,z.position.y));let Hh=h.grab>0;pe.forEach((ie,en)=>{let $n=en?1:-1,pi=en===1;w_=pi,h.shock>0?as.set($n*(.35+.1*Zt(Bn*30)),1,-.1):te.t>=0?as.set($n*(te.kind===0?1.1:te.kind===3?.25:.45),te.kind===3?.2:1,te.kind===3?-.9:-.1):h.brace?as.set($n*.16,1,.02):h.five===$n?as.set($n*.95,.85+.12*Zt(Bn*9),-.35):h.hold&&pi?as.set(.42+.22*Zt(Bn*9),1,-.25):h.party>0?as.set($n*(.55+.25*Zt(Bn*16)),1,.1):h.mode==="title"&&pi?as.set(.75+.35*Zt(Bn*7),1,-.2):pi&&(eu>0||Hh)?as.set(.25,kn(-.1,.75,Hh?1:eu)+Bh,Hh?-1.1:-.75):as.set($n*.85,-.75+.08*Zt(Bn*5),.15),t1.setFromUnitVectors(l_,as.normalize()),ie.quaternion.slerp(t1,ys(Hh?26:9,E))}),pe[1].updateWorldMatrix(!0,!1),Uh.set(0,-.55,0).applyMatrix4(pe[1].matrixWorld),st=h.mode==="collect"&&it.seen&&h.stage==="go"?we():null;let np=h.camYaw-h.look,E_=ot||Yt(h.spin-h.look)>.3,ip=[0,0,0,0,0,0],gr=0,g1=0,x1=0;if(Ie.forEach(ie=>{if(ie.gone)return;let en=an(ie);if(ie.fly<0&&ie.pay<0&&ie.drop>=1&&(en>95||en<(E_?-95:-12)))return;let $n=qt(ie),pi=mn(ie),Ws=ie.y+(sn(ie)?3.4*Is(G.k):0)+.12*Zt(Bn*2.6+ie.i),Gs=-$n,Hi=1,zl=.55*Zt(Bn*2.1+ie.i*.8);if(ie.pay>=0){ie.wait-=E,ie.wait<0&&(ie.pay+=E/.55);let ki=yi(1,ie.pay);pi=kn(ie.from.x,ie.to.x,ki),Ws=kn(ie.from.y,ie.to.y,ki)+Zt(ki*Si)*1.6,Gs=kn(ie.from.z,ie.to.z,ki),Hi=ie.pay>0?.75:0,zl=ki*10,ie.pay>=1&&(ie.pay=-1,ie.gone=!0,Hi=0)}else if(ie.drop<1){ie.wait-=E,ie.wait<0&&(ie.drop=yi(1,ie.drop+E/.75));let ki=ie.drop;pi=kn(ie.from.x,pi,ki),Gs=kn(ie.from.z,Gs,ki),Ws=kn(ie.from.y,ie.y,ki)+Zt(ki*Si)*3,Hi=ie.wait<0?yi(1,ki*8):0,zl=ki*12}else if(ie.fly<0){let ki=te.t>=0&&h.stage==="go",Xh=Yt(pi-tr);Oe.takes(ie,pi,$n,Ws)?vt(ie,!0,1):ie.low||((sn(ie)?ki&&Yt(en)<3.2&&Xh<4.2||o1(ie,pi,Ws,Gs):$&&h.stage==="go"&&Yt(en-.6)<2.3&&Xh<2.7+1.3*G.k||o1(ie,pi,Ws,Gs))?vt(ie,!0):ki&&h.mode==="collect"&&!sn(ie)&&Ct(ie)&&!te.got&&en>-3&&en<10&&(te.got=!0,vt(ie))),ie.big+=((ie===st?1.4:h.mode==="collect"?1.12:1)-ie.big)*ys(14,E),Hi=h.mode==="title"?0:ie.big*Un((95-Yt(en))/15,0,1)}if(ie.fly>=0){let ki=ie.by?Oe.mouth:Uh,Xh=ie.from.distanceTo(ki);ie.dur=ie.dur&&ie.fly>0?ie.dur:ie.by&&!ie.dur?.13:Un(Xh*.018,.2,.5),ie.fly+=E/ie.dur;let tu=yi(1,ie.fly),Yh=tu*tu*(3-2*tu);pi=kn(ie.from.x,ki.x,Yh),Ws=kn(ie.from.y,ki.y+(ie.by?0:.35),Yh)+Zt(tu*Si)*(ie.by?.3:.8),Gs=kn(ie.from.z,ki.z,Yh),Hi=kn(ie.big,.55,Yh),zl=tu*9,ie.by||(h.grab=Ln(h.grab,.1),h.target=ie),ie.fly>=1&&(ie.fly=-1,ie.dur=0,ie.by&&Oe.ate(),ce(ie,ki),Hi=0)}en<0&&Hi>0&&(Hi*=Un((Ll(i.position.x-pi,i.position.y-Ws,i.position.z-Gs)-1.6)/3,0,1));let w1=.22*Zt(ie.i*2.3),M1=1+.045*Zt(ie.i*3.7);if(Hi<.01||ie.gone||gr>=ze)return;let D_=gr++,cp=ie.i%3+(Yt(en)>24?3:0);ie.kind==="loon"?ip[cp]<6&&Ia(Ut[cp],ip[cp]++,pi,Ws,Gs,Hi,Hi,Hi,.05*Zt(Bn*1.7+ie.i),zl*.6-np,.1*Zt(Bn*1.3+ie.i*2)):ie.fly<0&&Yt(en)>24?Ia(je,x1++,pi,Ws,Gs,Hi,Hi*M1,Hi,0,-np+zl,w1):Ia(Kt,g1++,pi,Ws,Gs,Hi,Hi*M1,Hi,0,-np+zl,w1);let E1=Ws/Nn[1];Ia(me,D_,pi-Nn[0]*E1,0,Gs-Nn[2]*E1,1.5*Hi,1,1.15*Hi)}),Ut.forEach((ie,en)=>{ie.count=ip[en],ie.instanceMatrix.needsUpdate=!0}),me.count=gr,Kt.count=g1,je.count=x1,je.instanceMatrix.needsUpdate=Kt.instanceMatrix.needsUpdate=me.instanceMatrix.needsUpdate=!0,Oe.step(E,Bn),h.puffT-=E,h.puffT<=0&&A.wet>.35&&!h.wet&&h.speed>3&&h.y<.1&&ve<0){h.puffT=.11-.07*yi(1,Yt(h.drift)*4),h.side=!h.side;let ie=h.side?1:-1;ae.drops(An.set(tr+ie*1,.12,Xr+1.7*h.f),1,.9,!0)}if(h.puffT<=0&&f1&&!h.wet&&h.speed>1&&h.y<.1&&ve<0){h.puffT=(ot?.14:.34)/h.speed,h.side=!h.side;let ie=$e.find(en=>en.t>=en.life);if(ie){let en=h.side?1:-1,$n=xs(h.yaw-h.spin),pi=Zt(h.yaw-h.spin),Ws=en*.98,Gs=1.75+di()*.3;Object.assign(ie,{t:0,life:.75+di()*.5,x:tr+Ws*$n-Gs*pi,y:.16,z:Xr+Gs*$n+Ws*pi,vx:en*(.9+di()*1.9)+h.vo*.4,vy:.5+di()*1,vz:-h.speed*er*.8,size:.3+di()*.32,r:di()*6})}}gr=0,$e.forEach(ie=>{if(ie.t+=E,ie.t>=ie.life)return;let en=gr++,$n=ie.t/ie.life,pi=ie.size*yi(1,$n*5)*(.45+$n*1.5)*yi(1,(1-$n)*2.2);ie.vz*=Dl(-1.5*E),ie.vx*=Dl(-1.2*E),ie.x+=ie.vx*E,ie.y+=ie.vy*E,ie.z+=ie.vz*E,Ia(xt,en,ie.x,ie.y,ie.z,pi,pi*.86,pi,ie.r+$n*1.5,ie.r,$n)}),xt.count=gr,xt.instanceMatrix.needsUpdate=!0,gr=0,Tt.forEach(ie=>{if(ie.t+=E,ie.t>=ie.life)return;let en=gr++;ie.vy-=9*E,ie.x+=ie.vx*E,ie.y+=ie.vy*E,ie.z+=ie.vz*E;let $n=ie.size*yi(1,(1-ie.t/ie.life)*3);Ia(fn,en,ie.x,ie.y,ie.z,$n*1.25,$n*(.75+en%3*.15),$n,ie.t*7,ie.t*5,en)}),fn.count=gr,fn.instanceMatrix.needsUpdate=!0,gr=0,Rt.forEach(ie=>{if(ie.t+=E,ie.t>=ie.life||ie.y<0){ie.t=9;return}let en=gr++;ie.vy-=12*E,ie.x+=ie.vx*E,ie.y+=ie.vy*E,ie.z+=ie.vz*E;let $n=ie.size*yi(1,(1-ie.t/ie.life)*3);Ia(Xe,en,ie.x,ie.y,ie.z,$n,$n*1.25,$n,ie.t*4,0,0)}),Xe.count=gr,Xe.instanceMatrix.needsUpdate=!0;let sp=on.step(E,Bn);if(sp&&!h.wet&&W&&Dc(),h.wet=sp&&!(G.up&&h.y>.6),sp&&h.speed>1&&(h.sprayT=(h.sprayT||0)-E)<0){h.sprayT=.045,h.side=!h.side;let ie=h.side?1:-1;ae.drops(An.set(tr+ie*1.05,.15,Xr+(di()-.4)*3),1,1.8)}let T_=(h.place!==2?1:W?.55:0)*Pl(h.f*(pn(h.s+16*h.f)-pn(h.s)),16);h.camYaw+=(T_-h.camYaw)*ys(3,E),h.view+=((W?1:0)-h.view)*ys(2.6,E),Yt(h.view-(W?1:0))<.002&&(h.view=W?1:0);let xr=h.view,Ua=Ln(Ge.c.tall||0,1.25*Is(G.k)),A_=kn(Si+.86+(h.place===2?0:.1*Zt(Bn*.25)),0,xr),R_=kn(10.4+2.6*Ua,9.3+2.4*Ua+1.1*Ln(0,Ge.back-2.95),xr)+Zt(xr*Si)*2.5,C_=kn(2.3+.5*Ua,4.7+2.1*Ua,xr),I_=kn(1,Ee,xr),y1=(h.run-Di.at)*h.f,P_=W&&h.place===3&&ft.lane===1?Is((y1+14)/10)*Is((32-y1)/9):0,v1=pn(h.s)+I_*h.o,rp=h.camYaw-h.look,_1=rp+A_,b1=R_+1.5*Kn.k*xr;i.position.set(v1-Zt(_1)*b1,C_+.8*Zt(h.look)**2-on.low()*kn(.7,2,Ge.c.tall||0)-P_*2.1*Ua,Xr+xs(_1)*b1);let S1=kn(0,7,xr);Vs.set(v1+Zt(rp)*S1,kn(.1+1.1*Ua,1.15+.3*Ua,xr),Xr-xs(rp)*S1),i.lookAt(Vs);let op=W&&on.camera(n1,i1);if(h.peek+=((op?1:0)-h.peek)*ys(on.cutting?6:op?2.6:3.2,E),!op&&h.peek<.003&&(h.peek=0),h.peek>0){let ie=h.peek*h.peek*(3-2*h.peek);i.position.lerp(n1,ie),Vs.lerp(i1,ie)}if(h.place===2&&(h.quake=Ln(0,h.quake-E*1.6),i.position.y+=Yu(i.position.z)+.1*h.quake*Zt(Bn*38),Vs.y+=Yu(Vs.z)+.55*xr*(1-h.peek)),h.place===3){let ie=ws(tr,Xr),en=ws(i.position.x,i.position.z);i.position.y+=kn(Ln(kn(ie,en,.45),en-1.4),ie,h.peek),Vs.y+=kn(kn(ie,ws(Vs.x,Vs.z),.5),ie,h.peek)+1.1*on.gaze(E)*(1-h.peek)}if(G.up&&h.y>0&&!Ze&&(i.position.y+=.5*h.y*(1-h.peek),Vs.y+=.62*h.y*(1-h.peek)),G.quake>0&&(G.quake=Ln(0,G.quake-E*2.6),i.position.y+=.16*G.quake*Zt(Bn*40)),xr<1){let ie=Vs.x-i.position.x,en=Vs.z-i.position.z,$n=Ll(ie,en);Vs.x+=en/$n*1.15*(1-xr),Vs.z-=ie/$n*1.15*(1-xr)}i.lookAt(Vs),i.updateMatrixWorld();let Vh=Jt("hint"),Wh=W&&on.hint(An);Wh&&(An.y+=yc(An.x,An.z,i.position),An.project(i),Vh.style.transform=`translate(${((An.x+1)/2*innerWidth).toFixed(1)}px, ${((1-An.y)/2*innerHeight).toFixed(1)}px)`),Wh!==Vh.on&&(Vh.on=Wh,Vh.style.display=Wh?"block":"none");let L_=h.mode==="collect",Gh=$&&_t.robot===1&&Zc()||W&&L_&&h.stage==="go"&&h.f>0&&!ot&&te.t<0&&(on.hungry||(h.tally.high||0)<5&&Ie.some(ie=>!ie.gone&&sn(ie)&&ie.fly<0&&an(ie)>-1&&an(ie)<9&&Ct(ie)&&Yt(mn(ie)-tr)<4.2)),qh=Jt("tap");Gh&&(ae.mateHead(An),An.y+=yc(An.x,An.z,i.position),An.project(i),qh.style.transform=`translate(${((An.x+1)/2*innerWidth).toFixed(1)}px, ${((1-An.y)/2*innerHeight).toFixed(1)}px)`),Gh!==qh.on&&(qh.on=Gh,qh.className=Gh?"on":"");let ap=$&&Zc();ap!==G.shown&&(G.shown=ap,document.body.classList.toggle("botready",ap));let lp=W&&h.stage==="go"&&h.run<ti-58&&!on.cutting&&!on.tied&&(h.f<0||ot||h.run>14&&fi());lp!==h.able&&(h.able=lp,document.body.classList.toggle("turnable",lp)),w.update(h.s,i.position,Bn,!W,h.back),A.step(E),m0(W&&ve<0&&!!Ge.c.engine&&!G.up,Un(Yt(h.vo)/8,0,1),Ge.c.engine)}let v_=function(){this.array=null};for(let E of v)E.root.traverse(W=>{if(W.geometry&&W.geometry.boundingSphere)for(let $ of[...Object.values(W.geometry.attributes),W.geometry.index])$&&$.onUpload(v_)});n.addEventListener("webglcontextlost",()=>location.reload()),_t.car!=="ute"&&_t.car!=="dino"&&await _e.load(_t.car).catch(()=>{_t.car="ute"});for(let E of v)E.showAll(!0);wt(et),ct.colour([24,154,148]),Ae.visible=!0,Ve.show(hr.map(E=>E.id)),Ul(.016),P.forEach(E=>{E.g.visible=!0}),I.visible=_e.shade.visible=ee.visible=Fe.root.visible=Je.visible=Ne.visible=Ae.visible=ue.visible=!0,Oe.showAll(!0),on.showAll(!0),A.showAll(!0);for(let E of[Kt,je,me,...Ut,xt,fn,Xe])E.count=1;e.compile(t,i),e.render(t,i),e1(0),li.step(.016),b.visible=!0,e.compile(li.scene,li.camera),li.paint(),li.close(),Qs.dispose(),Qs=null,A.showAll(!1),_e.shade.visible=ee.visible=Fe.root.visible=Je.visible=Ne.visible=!1,Oe.showAll(!1),wt(Be(_t.car)),Ae.visible=ue.visible=!1,Ce(),se(0),Re(0,!0),Ul(.016);for(let E of v)E.showAll(!1);on.showAll(!1),mi(_t.place),h.camYaw=Es(h.s),on.fresh(),A.force("sun"),Ul(.016),document.body.className="title",Jt("loading").remove();let K0=performance.now(),a1=0;window.ASSETS||fetch(Qv("people.bin")).then(E=>E.ok?E.arrayBuffer():Promise.reject(E.status)).then(E=>{K=ng($u(E)),li.redress()}).catch(()=>{});function l1(E){requestAnimationFrame(l1);let W=Un((E-K0)/1e3,.001,.05);K0=E;let $=performance.now();yo.sound=sg(W),yo.tick(E,a1),nt.on?$c(W):li.S.on?($c(W),li.step(W),li.paint()):(h.paused?$c(W):Ul(W),e.render(t,i)),a1=performance.now()-$}requestAnimationFrame(l1);let c1=e.getContext(),u1=c1.getExtension("WEBGL_debug_renderer_info"),h1=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);qn=`${h1?"Chromium "+h1[1]:"browser ?"} \xB7 ${u1?c1.getParameter(u1.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,q(),window.__game={jets:Kn,fire:Kc,yard:nt,pad:$c,bot:Fe,B:G,canStand:Zc,noRoom:Jc,standUp:Fh,foldUp:Oh,robotPress:r1,tailKey:Ne,flyKey:Je,fork:ft,gap:Jn,mid:si,laneX:Qa,hillAt:ws,split:Gn,wool:ue,coinX:mn,layCoins:Ft,heave:Yu,ute:b,roadX:pn,settle:mi,lands:v,mount:wt,ride:ct,garage:_e,bring:Dt,quick:Be,get car(){return Ge},pal:Oe,treats:hi,toys:Ve,spring:te,tap:Ot,turnRound:gn,grabCoin:vt,coinS:qt,ahead:an,full:It,gift:Ae,about:q,get riding(){return Y},G:h,coins:Ie,renderer:e,stats:yo,ptr:it,camera:i,step:Ul,scene:t,level:on,go:In,act:ae,choose:le,stick:ke,builder:li,saved:_t,dress:Ce,buddy:ge,driver:Me,weather:A},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(E=>E.json()).then(({version:E})=>{E!==32&&new URLSearchParams(location.search).get("v")!==String(E)&&location.replace(`?v=${E}`)}).catch(()=>{})}z3().catch(n=>{Kg(n&&n.message||n),Jt("loading")&&window.stuck()});})();
