/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var O_=Object.defineProperty;var k_=(n,e)=>{for(var t in e)O_(n,t,{get:e[t],enumerable:!0})};var sx=0,Wp=1,rx=2;var Du=1,ox=2,xc=3,da=0,ds=1,no=2,el=0,yc=1,Gp=2,qp=3,Xp=4,ad=5;var tl=100,ax=101,lx=102,cx=103,ux=104,Nu=200,ld=201,cd=202,hx=203,Yp=204,$p=205,fx=206,dx=207,px=208,mx=209,gx=210,xx=211,yx=212,vx=213,_x=214,Rf=0,Cf=1,If=2,cc=3,Pf=4,Lf=5,Df=6,Nf=7,Jp=0,bx=1,Sx=2,io=0,Zp=1,Kp=2,jp=3,Qp=4,em=5,tm=6,nm=7;var im=300,Lo=301,pa=302,Uu=303,Fu=304,la=1e3,Kr=1001,Uf=1002,vi=1003,ud=1004;var sm=1005;var Di=1006,wx=1007;var Mr=1008;var lr=1009,rm=1010,om=1011,vc=1012,hd=1013,Br=1014,cr=1015,Hr=1016,fd=1017,dd=1018,nl=1020,am=35902,lm=35899,cm=1021,um=1022,Fs=1023,Qr=1026,so=1027,_c=1028,pd=1029,ma=1030,md=1031;var gd=1033,Ou=33776,ku=33777,zu=33778,Bu=33779,xd=35840,yd=35841,vd=35842,_d=35843,bd=36196,Sd=37492,wd=37496,Md=37488,Ed=37489,Hu=37490,Td=37491,Ad=37808,Rd=37809,Cd=37810,Id=37811,Pd=37812,Ld=37813,Dd=37814,Nd=37815,Ud=37816,Fd=37817,Od=37818,kd=37819,zd=37820,Bd=37821,Hd=36492,Vd=36494,Wd=36495,Gd=36283,qd=36284,Vu=36285,Xd=36286;var mu=2300,Ff=2301,Ef=2302,Op=2303,kp=2400,zp=2401,Bp=2402;var Mx=3200;var hm=0,Ex=1,Do="",rr="srgb",Ja="srgb-linear",gu="linear",ui="srgb";var Tf=7680;var Tx=519,Ax=512,Rx=513,Cx=514,fm=515,Ix=516,Px=517,dm=518,pm=519,Lx=35044,il=35048;var mm="300 es",Sr=2e3,xu=2001;function z_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var B_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(B_.Float16Array=Float16Array);function H_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function uc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dx(){let n=uc("canvas");return n.style.display="block",n}var P1={},hc=null;function gm(...n){let e="THREE."+n.shift();hc?hc("log",e,...n):console.log(e,...n)}function Nx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function vn(...n){n=Nx(n);let e="THREE."+n.shift();if(hc)hc("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function yn(...n){n=Nx(n);let e="THREE."+n.shift();if(hc)hc("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function jr(...n){let e=n.join(" ");e in P1||(P1[e]=!0,vn(...n))}function Ux(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Fx={[Rf]:Rf,[If]:Df,[Pf]:Pf,[cc]:Lf,[Cf]:Cf,[Df]:If,[Nf]:Nf,[Lf]:cc},eo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ss=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pp=Math.PI/180,Of=180/Math.PI;function Wu(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ss[n&255]+Ss[n>>8&255]+Ss[n>>16&255]+Ss[n>>24&255]+"-"+Ss[e&255]+Ss[e>>8&255]+"-"+Ss[e>>16&15|64]+Ss[e>>24&255]+"-"+Ss[t&63|128]+Ss[t>>8&255]+"-"+Ss[t>>16&255]+Ss[t>>24&255]+Ss[i&255]+Ss[i>>8&255]+Ss[i>>16&255]+Ss[i>>24&255]).toLowerCase()}function Wn(n,e,t){return Math.max(e,Math.min(t,n))}function V_(n,e){return(n%e+e)%e}function mp(n,e,t){return(1-t)*n+t*e}function Yd(n){return Math.pow(2,Math.floor(Math.log2(n)))}function xm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function W_(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=xm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function G_(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=xm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Sm=class Sm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Wn(this.x,e.x,t.x),this.y=Wn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Wn(this.x,e,t),this.y=Wn(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Wn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sm.prototype.isVector2=!0;var Cn=Sm,Zn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let a=i[s+0],c=i[s+1],g=i[s+2],m=i[s+3],f=r[o+0],x=r[o+1],_=r[o+2],T=r[o+3];if(m!==T||a!==f||c!==x||g!==_){let d=a*f+c*x+g*_+m*T;d<0&&(f=-f,x=-x,_=-_,T=-T,d=-d);let u=1-l;if(d<.9995){let y=Math.acos(d),v=Math.sin(y);u=Math.sin(u*y)/v,l=Math.sin(l*y)/v,a=a*u+f*l,c=c*u+x*l,g=g*u+_*l,m=m*u+T*l}else{a=a*u+f*l,c=c*u+x*l,g=g*u+_*l,m=m*u+T*l;let y=1/Math.sqrt(a*a+c*c+g*g+m*m);a*=y,c*=y,g*=y,m*=y}}e[t]=a,e[t+1]=c,e[t+2]=g,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,o){let l=i[s],a=i[s+1],c=i[s+2],g=i[s+3],m=r[o],f=r[o+1],x=r[o+2],_=r[o+3];return e[t]=l*_+g*m+a*x-c*f,e[t+1]=a*_+g*f+c*m-l*x,e[t+2]=c*_+g*x+l*f-a*m,e[t+3]=g*_-l*m-a*f-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(i/2),g=l(s/2),m=l(r/2),f=a(i/2),x=a(s/2),_=a(r/2);switch(o){case"XYZ":this._x=f*g*m+c*x*_,this._y=c*x*m-f*g*_,this._z=c*g*_+f*x*m,this._w=c*g*m-f*x*_;break;case"YXZ":this._x=f*g*m+c*x*_,this._y=c*x*m-f*g*_,this._z=c*g*_-f*x*m,this._w=c*g*m+f*x*_;break;case"ZXY":this._x=f*g*m-c*x*_,this._y=c*x*m+f*g*_,this._z=c*g*_+f*x*m,this._w=c*g*m-f*x*_;break;case"ZYX":this._x=f*g*m-c*x*_,this._y=c*x*m+f*g*_,this._z=c*g*_-f*x*m,this._w=c*g*m+f*x*_;break;case"YZX":this._x=f*g*m+c*x*_,this._y=c*x*m+f*g*_,this._z=c*g*_-f*x*m,this._w=c*g*m-f*x*_;break;case"XZY":this._x=f*g*m-c*x*_,this._y=c*x*m-f*g*_,this._z=c*g*_+f*x*m,this._w=c*g*m+f*x*_;break;default:vn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],g=t[6],m=t[10],f=i+l+m;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(g-a)*x,this._y=(r-c)*x,this._z=(o-s)*x}else if(i>l&&i>m){let x=2*Math.sqrt(1+i-l-m);this._w=(g-a)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+c)/x}else if(l>m){let x=2*Math.sqrt(1+l-i-m);this._w=(r-c)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(a+g)/x}else{let x=2*Math.sqrt(1+m-i-l);this._w=(o-s)/x,this._x=(r+c)/x,this._y=(a+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,g=t._w;return this._x=i*g+o*l+s*c-r*a,this._y=s*g+o*a+r*l-i*c,this._z=r*g+o*c+i*a-s*l,this._w=o*g-i*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),g=Math.sin(c);a=Math.sin(a*c)/g,t=Math.sin(t*c)/g,this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wm=class wm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(L1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(L1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*i),g=2*(l*t-r*s),m=2*(r*i-o*t);return this.x=t+a*c+o*m-l*g,this.y=i+a*g+l*c-r*m,this.z=s+a*m+r*g-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Wn(this.x,e.x,t.x),this.y=Wn(this.y,e.y,t.y),this.z=Wn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Wn(this.x,e,t),this.y=Wn(this.y,e,t),this.z=Wn(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-i*a,this.z=i*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gp.copy(this).projectOnVector(e),this.sub(gp)}reflect(e){return this.sub(gp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Wn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wm.prototype.isVector3=!0;var fe=wm,gp=new fe,L1=new Zn,Mm=class Mm{constructor(e,t,i,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,c)}set(e,t,i,s,r,o,l,a,c){let g=this.elements;return g[0]=e,g[1]=s,g[2]=l,g[3]=t,g[4]=r,g[5]=a,g[6]=i,g[7]=o,g[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],a=i[6],c=i[1],g=i[4],m=i[7],f=i[2],x=i[5],_=i[8],T=s[0],d=s[3],u=s[6],y=s[1],v=s[4],w=s[7],A=s[2],S=s[5],p=s[8];return r[0]=o*T+l*y+a*A,r[3]=o*d+l*v+a*S,r[6]=o*u+l*w+a*p,r[1]=c*T+g*y+m*A,r[4]=c*d+g*v+m*S,r[7]=c*u+g*w+m*p,r[2]=f*T+x*y+_*A,r[5]=f*d+x*v+_*S,r[8]=f*u+x*w+_*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],g=e[8];return t*o*g-t*l*c-i*r*g+i*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],g=e[8],m=g*o-l*c,f=l*a-g*r,x=c*r-o*a,_=t*m+i*f+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=m*T,e[1]=(s*c-g*i)*T,e[2]=(l*i-s*o)*T,e[3]=f*T,e[4]=(g*t-s*a)*T,e[5]=(s*r-l*t)*T,e[6]=x*T,e[7]=(i*a-c*t)*T,e[8]=(o*t-i*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(i*a,i*c,-i*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xp.makeScale(e,t)),this}rotate(e){return jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xp.makeRotation(-e)),this}translate(e,t){return jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mm.prototype.isMatrix3=!0;var bn=Mm,xp=new bn,D1=new bn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N1=new bn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q_(){let n={enabled:!0,workingColorSpace:Ja,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ui&&(s.r=Io(s.r),s.g=Io(s.g),s.b=Io(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ui&&(s.r=lc(s.r),s.g=lc(s.g),s.b=lc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Do?gu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ja]:{primaries:e,whitePoint:i,transfer:gu,toXYZ:D1,fromXYZ:N1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rr},outputColorSpaceConfig:{drawingBufferColorSpace:rr}},[rr]:{primaries:e,whitePoint:i,transfer:ui,toXYZ:D1,fromXYZ:N1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rr}}}),n}var Vn=q_();function Io(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Yl,kf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yl===void 0&&(Yl=uc("canvas")),Yl.width=e.width,Yl.height=e.height;let s=Yl.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Yl}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=uc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Io(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Io(t[i]/255)*255):t[i]=Io(t[i]);return{data:t,width:e.width,height:e.height}}else return vn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X_=0,fc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=Wu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(yp(s[o].image)):r.push(yp(s[o]))}else r=yp(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function yp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(vn("Texture: Unable to serialize Texture."),{})}var Y_=0,vp=new fe,Ns=class n extends eo{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Kr,s=Kr,r=Di,o=Mr,l=Fs,a=lr,c=n.DEFAULT_ANISOTROPY,g=Do){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=Wu(),this.name="",this.source=new fc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Cn(0,0),this.repeat=new Cn(1,1),this.center=new Cn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vp).x}get height(){return this.source.getSize(vp).y}get depth(){return this.source.getSize(vp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){vn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){vn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==im)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case la:e.x=e.x-Math.floor(e.x);break;case Kr:e.x=e.x<0?0:1;break;case Uf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case la:e.y=e.y-Math.floor(e.y);break;case Kr:e.y=e.y<0?0:1;break;case Uf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ns.DEFAULT_IMAGE=null;Ns.DEFAULT_MAPPING=im;Ns.DEFAULT_ANISOTROPY=1;var Em=class Em{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Wn(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,c=a[0],g=a[4],m=a[8],f=a[1],x=a[5],_=a[9],T=a[2],d=a[6],u=a[10];if(Math.abs(g-f)<.01&&Math.abs(m-T)<.01&&Math.abs(_-d)<.01){if(Math.abs(g+f)<.1&&Math.abs(m+T)<.1&&Math.abs(_+d)<.1&&Math.abs(c+x+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,w=(x+1)/2,A=(u+1)/2,S=(g+f)/4,p=(m+T)/4,b=(_+d)/4;return v>w&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=p/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=S/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=p/r,s=b/r),this.set(i,s,r,t),this}let y=Math.sqrt((d-_)*(d-_)+(m-T)*(m-T)+(f-g)*(f-g));return Math.abs(y)<.001&&(y=1),this.x=(d-_)/y,this.y=(m-T)/y,this.z=(f-g)/y,this.w=Math.acos((c+x+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Wn(this.x,e.x,t.x),this.y=Wn(this.y,e.y,t.y),this.z=Wn(this.z,e.z,t.z),this.w=Wn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Wn(this.x,e,t),this.y=Wn(this.y,e,t),this.z=Wn(this.z,e,t),this.w=Wn(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Em.prototype.isVector4=!0;var xi=Em,zf=class extends eo{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xi(0,0,e,t),this.scissorTest=!1,this.viewport=new xi(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ns({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Us=class extends zf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},yu=class extends Ns{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vi,this.minFilter=vi,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bf=class extends Ns{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vi,this.minFilter=vi,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var od=class od{constructor(e,t,i,s,r,o,l,a,c,g,m,f,x,_,T,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,c,g,m,f,x,_,T,d)}set(e,t,i,s,r,o,l,a,c,g,m,f,x,_,T,d){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=l,u[13]=a,u[2]=c,u[6]=g,u[10]=m,u[14]=f,u[3]=x,u[7]=_,u[11]=T,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new od().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/$l.setFromMatrixColumn(e,0).length(),r=1/$l.setFromMatrixColumn(e,1).length(),o=1/$l.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(s),c=Math.sin(s),g=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let f=o*g,x=o*m,_=l*g,T=l*m;t[0]=a*g,t[4]=-a*m,t[8]=c,t[1]=x+_*c,t[5]=f-T*c,t[9]=-l*a,t[2]=T-f*c,t[6]=_+x*c,t[10]=o*a}else if(e.order==="YXZ"){let f=a*g,x=a*m,_=c*g,T=c*m;t[0]=f+T*l,t[4]=_*l-x,t[8]=o*c,t[1]=o*m,t[5]=o*g,t[9]=-l,t[2]=x*l-_,t[6]=T+f*l,t[10]=o*a}else if(e.order==="ZXY"){let f=a*g,x=a*m,_=c*g,T=c*m;t[0]=f-T*l,t[4]=-o*m,t[8]=_+x*l,t[1]=x+_*l,t[5]=o*g,t[9]=T-f*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let f=o*g,x=o*m,_=l*g,T=l*m;t[0]=a*g,t[4]=_*c-x,t[8]=f*c+T,t[1]=a*m,t[5]=T*c+f,t[9]=x*c-_,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let f=o*a,x=o*c,_=l*a,T=l*c;t[0]=a*g,t[4]=T-f*m,t[8]=_*m+x,t[1]=m,t[5]=o*g,t[9]=-l*g,t[2]=-c*g,t[6]=x*m+_,t[10]=f-T*m}else if(e.order==="XZY"){let f=o*a,x=o*c,_=l*a,T=l*c;t[0]=a*g,t[4]=-m,t[8]=c*g,t[1]=f*m+T,t[5]=o*g,t[9]=x*m-_,t[2]=_*m-x,t[6]=l*g,t[10]=T*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($_,e,J_)}lookAt(e,t,i){let s=this.elements;return ir.subVectors(e,t),ir.lengthSq()===0&&(ir.z=1),ir.normalize(),sa.crossVectors(i,ir),sa.lengthSq()===0&&(Math.abs(i.z)===1?ir.x+=1e-4:ir.z+=1e-4,ir.normalize(),sa.crossVectors(i,ir)),sa.normalize(),jh.crossVectors(ir,sa),s[0]=sa.x,s[4]=jh.x,s[8]=ir.x,s[1]=sa.y,s[5]=jh.y,s[9]=ir.y,s[2]=sa.z,s[6]=jh.z,s[10]=ir.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],a=i[8],c=i[12],g=i[1],m=i[5],f=i[9],x=i[13],_=i[2],T=i[6],d=i[10],u=i[14],y=i[3],v=i[7],w=i[11],A=i[15],S=s[0],p=s[4],b=s[8],C=s[12],R=s[1],P=s[5],z=s[9],L=s[13],H=s[2],F=s[6],k=s[10],M=s[14],V=s[3],O=s[7],U=s[11],J=s[15];return r[0]=o*S+l*R+a*H+c*V,r[4]=o*p+l*P+a*F+c*O,r[8]=o*b+l*z+a*k+c*U,r[12]=o*C+l*L+a*M+c*J,r[1]=g*S+m*R+f*H+x*V,r[5]=g*p+m*P+f*F+x*O,r[9]=g*b+m*z+f*k+x*U,r[13]=g*C+m*L+f*M+x*J,r[2]=_*S+T*R+d*H+u*V,r[6]=_*p+T*P+d*F+u*O,r[10]=_*b+T*z+d*k+u*U,r[14]=_*C+T*L+d*M+u*J,r[3]=y*S+v*R+w*H+A*V,r[7]=y*p+v*P+w*F+A*O,r[11]=y*b+v*z+w*k+A*U,r[15]=y*C+v*L+w*M+A*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],g=e[2],m=e[6],f=e[10],x=e[14],_=e[3],T=e[7],d=e[11],u=e[15],y=a*x-c*f,v=l*x-c*m,w=l*f-a*m,A=o*x-c*g,S=o*f-a*g,p=o*m-l*g;return t*(T*y-d*v+u*w)-i*(_*y-d*A+u*S)+s*(_*v-T*A+u*p)-r*(_*w-T*S+d*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],g=e[10];return t*(o*g-l*c)-i*(r*g-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],g=e[8],m=e[9],f=e[10],x=e[11],_=e[12],T=e[13],d=e[14],u=e[15],y=t*l-i*o,v=t*a-s*o,w=t*c-r*o,A=i*a-s*l,S=i*c-r*l,p=s*c-r*a,b=g*T-m*_,C=g*d-f*_,R=g*u-x*_,P=m*d-f*T,z=m*u-x*T,L=f*u-x*d,H=y*L-v*z+w*P+A*R-S*C+p*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/H;return e[0]=(l*L-a*z+c*P)*F,e[1]=(s*z-i*L-r*P)*F,e[2]=(T*p-d*S+u*A)*F,e[3]=(f*S-m*p-x*A)*F,e[4]=(a*R-o*L-c*C)*F,e[5]=(t*L-s*R+r*C)*F,e[6]=(d*w-_*p-u*v)*F,e[7]=(g*p-f*w+x*v)*F,e[8]=(o*z-l*R+c*b)*F,e[9]=(i*R-t*z-r*b)*F,e[10]=(_*S-T*w+u*y)*F,e[11]=(m*w-g*S-x*y)*F,e[12]=(l*C-o*P-a*b)*F,e[13]=(t*P-i*C+s*b)*F,e[14]=(T*v-_*A-d*y)*F,e[15]=(g*A-m*v+f*y)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,a=e.z,c=r*o,g=r*l;return this.set(c*o+i,c*l-s*a,c*a+s*l,0,c*l+s*a,g*l+i,g*a-s*o,0,c*a-s*l,g*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,g=o+o,m=l+l,f=r*c,x=r*g,_=r*m,T=o*g,d=o*m,u=l*m,y=a*c,v=a*g,w=a*m,A=i.x,S=i.y,p=i.z;return s[0]=(1-(T+u))*A,s[1]=(x+w)*A,s[2]=(_-v)*A,s[3]=0,s[4]=(x-w)*S,s[5]=(1-(f+u))*S,s[6]=(d+y)*S,s[7]=0,s[8]=(_+v)*p,s[9]=(d-y)*p,s[10]=(1-(f+T))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=$l.set(s[0],s[1],s[2]).length(),l=$l.set(s[4],s[5],s[6]).length(),a=$l.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ur.copy(this);let c=1/o,g=1/l,m=1/a;return Ur.elements[0]*=c,Ur.elements[1]*=c,Ur.elements[2]*=c,Ur.elements[4]*=g,Ur.elements[5]*=g,Ur.elements[6]*=g,Ur.elements[8]*=m,Ur.elements[9]*=m,Ur.elements[10]*=m,t.setFromRotationMatrix(Ur),i.x=o,i.y=l,i.z=a,this}makePerspective(e,t,i,s,r,o,l=Sr,a=!1){let c=this.elements,g=2*r/(t-e),m=2*r/(i-s),f=(t+e)/(t-e),x=(i+s)/(i-s),_,T;if(a)_=r/(o-r),T=o*r/(o-r);else if(l===Sr)_=-(o+r)/(o-r),T=-2*o*r/(o-r);else if(l===xu)_=-o/(o-r),T=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=g,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=Sr,a=!1){let c=this.elements,g=2/(t-e),m=2/(i-s),f=-(t+e)/(t-e),x=-(i+s)/(i-s),_,T;if(a)_=1/(o-r),T=o/(o-r);else if(l===Sr)_=-2/(o-r),T=-(o+r)/(o-r);else if(l===xu)_=-1/(o-r),T=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=g,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};od.prototype.isMatrix4=!0;var Tn=od,$l=new fe,Ur=new Tn,$_=new fe(0,0,0),J_=new fe(1,1,1),sa=new fe,jh=new fe,ir=new fe,U1=new Tn,F1=new Zn,ji=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],g=s[9],m=s[2],f=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Wn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Wn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-g,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-Wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-g,x),this._y=0);break;default:vn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return U1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(U1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return F1.setFromEuler(this),this.setFromQuaternion(F1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var vu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Z_=0,O1=new fe,Jl=new Zn,Eo=new Tn,Qh=new fe,cu=new fe,K_=new fe,j_=new Zn,k1=new fe(1,0,0),z1=new fe(0,1,0),B1=new fe(0,0,1),H1={type:"added"},Q_={type:"removed"},Zl={type:"childadded",child:null},_p={type:"childremoved",child:null},bp=!0,Sp=!0,wr=class n extends eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z_++}),this.uuid=Wu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new fe,t=new ji,i=new Zn,s=new fe(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tn},normalMatrix:{value:new bn}}),this.matrix=new Tn,this.matrixWorld=new Tn,this.matrixAutoUpdate=bp,this.matrixWorldAutoUpdate=Sp,this.matrixWorldNeedsUpdate=!1,this.layers=new vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jl.setFromAxisAngle(e,t),this.quaternion.multiply(Jl),this}rotateOnWorldAxis(e,t){return Jl.setFromAxisAngle(e,t),this.quaternion.premultiply(Jl),this}rotateX(e){return this.rotateOnAxis(k1,e)}rotateY(e){return this.rotateOnAxis(z1,e)}rotateZ(e){return this.rotateOnAxis(B1,e)}translateOnAxis(e,t){return O1.copy(e).applyQuaternion(this.quaternion),this.position.add(O1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(k1,e)}translateY(e){return this.translateOnAxis(z1,e)}translateZ(e){return this.translateOnAxis(B1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Eo.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qh.copy(e):Qh.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),cu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Eo.lookAt(cu,Qh,this.up):Eo.lookAt(Qh,cu,this.up),this.quaternion.setFromRotationMatrix(Eo),s&&(Eo.extractRotation(s.matrixWorld),Jl.setFromRotationMatrix(Eo),this.quaternion.premultiply(Jl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(H1),Zl.child=e,this.dispatchEvent(Zl),Zl.child=null):yn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Q_),_p.child=e,this.dispatchEvent(_p),_p.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Eo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Eo.multiply(e.parent.matrixWorld)),e.applyMatrix4(Eo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(H1),Zl.child=e,this.dispatchEvent(Zl),Zl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cu,e,K_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cu,j_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,g=a.length;c<g;c++){let m=a[c];r(e.shapes,m)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),g=o(e.images),m=o(e.shapes),f=o(e.skeletons),x=o(e.animations),_=o(e.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),c.length>0&&(i.textures=c),g.length>0&&(i.images=g),m.length>0&&(i.shapes=m),f.length>0&&(i.skeletons=f),x.length>0&&(i.animations=x),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(l){let a=[];for(let c in l){let g=l[c];delete g.metadata,a.push(g)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){jr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){jr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sp=e}};wr.DEFAULT_UP=new fe(0,1,0);var Rt=class extends wr{constructor(){super(),this.isGroup=!0,this.type="Group"}},eb={type:"move"},dc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new fe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new fe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new fe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new fe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let T of e.hand.values()){let d=t.getJointPose(T,i),u=this._getHandJoint(c,T);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let g=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=g.position.distanceTo(m.position),x=.02,_=.005;c.inputState.pinching&&f>x+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=x-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(eb)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function wp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ti=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Vn.workingColorSpace){return this.r=e,this.g=t,this.b=i,Vn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Vn.workingColorSpace){if(e=V_(e,1),t=Wn(t,0,1),i=Wn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=wp(o,r,e+1/3),this.g=wp(o,r,e),this.b=wp(o,r,e-1/3)}return Vn.colorSpaceToWorking(this,s),this}setStyle(e,t=rr){function i(r){r!==void 0&&parseFloat(r)<1&&vn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:vn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);vn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rr){let i=Ox[e.toLowerCase()];return i!==void 0?this.setHex(i,t):vn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Io(e.r),this.g=Io(e.g),this.b=Io(e.b),this}copyLinearToSRGB(e){return this.r=lc(e.r),this.g=lc(e.g),this.b=lc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rr){return Vn.workingToColorSpace(ws.copy(this),e),Math.round(Wn(ws.r*255,0,255))*65536+Math.round(Wn(ws.g*255,0,255))*256+Math.round(Wn(ws.b*255,0,255))}getHexString(e=rr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vn.workingColorSpace){Vn.workingToColorSpace(ws.copy(this),t);let i=ws.r,s=ws.g,r=ws.b,o=Math.max(i,s,r),l=Math.min(i,s,r),a,c,g=(l+o)/2;if(l===o)a=0,c=0;else{let m=o-l;switch(c=g<=.5?m/(o+l):m/(2-o-l),o){case i:a=(s-r)/m+(s<r?6:0);break;case s:a=(r-i)/m+2;break;case r:a=(i-s)/m+4;break}a/=6}return e.h=a,e.s=c,e.l=g,e}getRGB(e,t=Vn.workingColorSpace){return Vn.workingToColorSpace(ws.copy(this),t),e.r=ws.r,e.g=ws.g,e.b=ws.b,e}getStyle(e=rr){Vn.workingToColorSpace(ws.copy(this),e);let t=ws.r,i=ws.g,s=ws.b;return e!==rr?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Fr),this.setHSL(Fr.h+e,Fr.s+t,Fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fr),e.getHSL(Ga),Fr.s===0&&(Fr.h=Ga.h),Ga.s===0&&(Ga.h=Fr.h);let i=mp(Fr.h,Ga.h,t),s=mp(Fr.s,Ga.s,t),r=mp(Fr.l,Ga.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ws=new ti;ti.NAMES=Ox;var Za=class extends wr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Or=new fe,To=new fe,Mp=new fe,Ao=new fe,Kl=new fe,jl=new fe,V1=new fe,Ep=new fe,Tp=new fe,Ap=new fe,Rp=new xi,Cp=new xi,Ip=new xi,_u=class n{constructor(e=new fe,t=new fe,i=new fe){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Or.subVectors(e,t),s.cross(Or);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Or.subVectors(s,t),To.subVectors(i,t),Mp.subVectors(e,t);let o=Or.dot(Or),l=Or.dot(To),a=Or.dot(Mp),c=To.dot(To),g=To.dot(Mp),m=o*c-l*l;if(m===0)return r.set(0,0,0),null;let f=1/m,x=(c*a-l*g)*f,_=(o*g-l*a)*f;return r.set(1-x-_,_,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ao)===null?!1:Ao.x>=0&&Ao.y>=0&&Ao.x+Ao.y<=1}static getInterpolation(e,t,i,s,r,o,l,a){return this.getBarycoord(e,t,i,s,Ao)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Ao.x),a.addScaledVector(o,Ao.y),a.addScaledVector(l,Ao.z),a)}static getInterpolatedAttribute(e,t,i,s,r,o){return Rp.setScalar(0),Cp.setScalar(0),Ip.setScalar(0),Rp.fromBufferAttribute(e,t),Cp.fromBufferAttribute(e,i),Ip.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rp,r.x),o.addScaledVector(Cp,r.y),o.addScaledVector(Ip,r.z),o}static isFrontFacing(e,t,i,s){return Or.subVectors(i,t),To.subVectors(e,t),Or.cross(To).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Or.subVectors(this.c,this.b),To.subVectors(this.a,this.b),Or.cross(To).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,l;Kl.subVectors(s,i),jl.subVectors(r,i),Ep.subVectors(e,i);let a=Kl.dot(Ep),c=jl.dot(Ep);if(a<=0&&c<=0)return t.copy(i);Tp.subVectors(e,s);let g=Kl.dot(Tp),m=jl.dot(Tp);if(g>=0&&m<=g)return t.copy(s);let f=a*m-g*c;if(f<=0&&a>=0&&g<=0&&a-g>0)return o=a/(a-g),t.copy(i).addScaledVector(Kl,o);Ap.subVectors(e,r);let x=Kl.dot(Ap),_=jl.dot(Ap);if(_>=0&&x<=_)return t.copy(r);let T=x*c-a*_;if(T<=0&&c>=0&&_<=0)return l=c/(c-_),t.copy(i).addScaledVector(jl,l);let d=g*_-x*m;if(d<=0&&m-g>=0&&x-_>=0)return V1.subVectors(r,s),l=(m-g)/(m-g+(x-_)),t.copy(s).addScaledVector(V1,l);let u=1/(d+T+f);return o=T*u,l=f*u,t.copy(i).addScaledVector(Kl,o).addScaledVector(jl,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},to=class{constructor(e=new fe(1/0,1/0,1/0),t=new fe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=kr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,kr):kr.fromBufferAttribute(r,o),kr.applyMatrix4(e.matrixWorld),this.expandByPoint(kr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ef.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ef.copy(i.boundingBox)),ef.applyMatrix4(e.matrixWorld),this.union(ef)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,kr),kr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(uu),tf.subVectors(this.max,uu),Ql.subVectors(e.a,uu),ec.subVectors(e.b,uu),tc.subVectors(e.c,uu),!Pp(tb,Ql,ec,tc,tf)))return!1;ra.subVectors(ec,Ql),oa.subVectors(tc,ec),qa.subVectors(Ql,tc);let t=[0,-ra.z,ra.y,0,-oa.z,oa.y,0,-qa.z,qa.y,ra.z,0,-ra.x,oa.z,0,-oa.x,qa.z,0,-qa.x,-ra.y,ra.x,0,-oa.y,oa.x,0,-qa.y,qa.x,0];return Pp(t,Ql,ec,tc,tf)?(nf.crossVectors(ra,oa),t=[nf.x,nf.y,nf.z],Pp(t,Ql,ec,tc,tf)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ro[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ro[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ro[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ro[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ro[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ro[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ro[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ro[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ro),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ro=[new fe,new fe,new fe,new fe,new fe,new fe,new fe,new fe],kr=new fe,ef=new to,Ql=new fe,ec=new fe,tc=new fe,ra=new fe,oa=new fe,qa=new fe,uu=new fe,tf=new fe,nf=new fe,Xa=new fe,tb=[1,0,0,0,1,0,0,0,1];function Pp(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Xa.fromArray(n,r);let l=s.x*Math.abs(Xa.x)+s.y*Math.abs(Xa.y)+s.z*Math.abs(Xa.z),a=e.dot(Xa),c=t.dot(Xa),g=i.dot(Xa);if(Math.max(-Math.max(a,c,g),Math.min(a,c,g))>l)return!1}return!0}var Wi=new fe,sf=new Cn,nb=0,si=class extends eo{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lx,this.updateRanges=[],this.gpuType=cr,this.version=0,this._normalizationScale=e!==void 0?xm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sf.fromBufferAttribute(this,t),sf.applyMatrix3(e),this.setXY(t,sf.x,sf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wi.fromBufferAttribute(this,t),Wi.applyMatrix3(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wi.fromBufferAttribute(this,t),Wi.applyMatrix4(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wi.fromBufferAttribute(this,t),Wi.applyNormalMatrix(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wi.fromBufferAttribute(this,t),Wi.transformDirection(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):W_(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):G_(e,this.array)}};var bu=class extends si{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Su=class extends si{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Bi=class extends si{constructor(e,t,i){super(new Float32Array(e),t,i)}},ib=new to,hu=new fe,Lp=new fe,ca=class{constructor(e=new fe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ib.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hu.subVectors(e,this.center);let t=hu.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(hu,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hu.copy(e.center).add(Lp)),this.expandByPoint(hu.copy(e.center).sub(Lp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sb=0,br=new Tn,Dp=new wr,nc=new fe,sr=new to,fu=new to,Jr=new fe,rf=new fe,of=new fe,Ni=class n extends eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=Wu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(z_(e)?Su:bu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new bn().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return br.makeRotationFromQuaternion(e),this.applyMatrix4(br),this}rotateX(e){return br.makeRotationX(e),this.applyMatrix4(br),this}rotateY(e){return br.makeRotationY(e),this.applyMatrix4(br),this}rotateZ(e){return br.makeRotationZ(e),this.applyMatrix4(br),this}translate(e,t,i){return br.makeTranslation(e,t,i),this.applyMatrix4(br),this}scale(e,t,i){return br.makeScale(e,t,i),this.applyMatrix4(br),this}lookAt(e){return Dp.lookAt(e),Dp.updateMatrix(),this.applyMatrix4(Dp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nc).negate(),this.translate(nc.x,nc.y,nc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bi(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&vn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new to);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new fe(-1/0,-1/0,-1/0),new fe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];sr.setFromBufferAttribute(r),this.morphTargetsRelative?(rf.addVectors(this.boundingBox.min,sr.min),of.addVectors(this.boundingBox.max,sr.max),this.boundingBox.expandByPoint(rf),this.boundingBox.expandByPoint(of)):(this.boundingBox.expandByPoint(sr.min),this.boundingBox.expandByPoint(sr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new fe,1/0);return}if(e){let i=this.boundingSphere.center;if(sr.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];fu.setFromBufferAttribute(l),this.morphTargetsRelative?(rf.addVectors(sr.min,fu.min),of.addVectors(sr.max,fu.max),sr.expandByPoint(rf),sr.expandByPoint(of)):(sr.expandByPoint(fu.min),sr.expandByPoint(fu.max))}sr.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Jr.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Jr));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,g=l.count;c<g;c++)Jr.fromBufferAttribute(l,c),a&&(nc.fromBufferAttribute(e,c),Jr.add(nc)),s=Math.max(s,i.distanceToSquared(Jr))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&yn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new si(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)l[C]=new fe,a[C]=new fe;let g=new fe,m=new fe,f=new fe,x=new Cn,_=new Cn,T=new Cn,d=new fe,u=new fe;function y(C,R,P){c[C]=c[R]=c[P]=1,g.fromBufferAttribute(i,C),m.fromBufferAttribute(i,R),f.fromBufferAttribute(i,P),x.fromBufferAttribute(r,C),_.fromBufferAttribute(r,R),T.fromBufferAttribute(r,P),m.sub(g),f.sub(g),_.sub(x),T.sub(x);let z=1/(_.x*T.y-T.x*_.y);isFinite(z)&&(d.copy(m).multiplyScalar(T.y).addScaledVector(f,-_.y).multiplyScalar(z),u.copy(f).multiplyScalar(_.x).addScaledVector(m,-T.x).multiplyScalar(z),l[C].add(d),l[R].add(d),l[P].add(d),a[C].add(u),a[R].add(u),a[P].add(u))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,R=v.length;C<R;++C){let P=v[C],z=P.start,L=P.count;for(let H=z,F=Math.min(e.count,z+L);H<F;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new fe,A=new fe,S=new fe,p=new fe;function b(C){S.fromBufferAttribute(s,C),p.copy(S);let R=l[C];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),A.crossVectors(p,R);let z=A.dot(a[C])<0?-1:1;o.setXYZW(C,w.x,w.y,w.z,z)}for(let C=0,R=i.count;C<R;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new si(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,x=i.count;f<x;f++)i.setXYZ(f,0,0,0);let s=new fe,r=new fe,o=new fe,l=new fe,a=new fe,c=new fe,g=new fe,m=new fe;if(e)for(let f=0,x=e.count;f<x;f+=3){let _=e.getX(f+0),T=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,T),o.fromBufferAttribute(t,d),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),l.fromBufferAttribute(i,_),a.fromBufferAttribute(i,T),c.fromBufferAttribute(i,d),l.add(g),a.add(g),c.add(g),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(T,a.x,a.y,a.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,x=t.count;f<x;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),i.setXYZ(f+0,g.x,g.y,g.z),i.setXYZ(f+1,g.x,g.y,g.z),i.setXYZ(f+2,g.x,g.y,g.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jr.fromBufferAttribute(e,t),Jr.normalize(),e.setXYZ(t,Jr.x,Jr.y,Jr.z)}toNonIndexed(){function e(l,a){let c=l.array,g=l.itemSize,m=l.normalized,f=new c.constructor(a.length*g),x=0,_=0;for(let T=0,d=a.length;T<d;T++){l.isInterleavedBufferAttribute?x=a[T]*l.data.stride+l.offset:x=a[T]*g;for(let u=0;u<g;u++)f[_++]=c[x++]}return new si(f,g,m)}if(this.index===null)return vn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let g=0,m=c.length;g<m;g++){let f=c[g],x=e(f,i);a.push(x)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let c=i[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],g=[];for(let m=0,f=c.length;m<f;m++){let x=c[m];g.push(x.toJSON(e.data))}g.length>0&&(s[a]=g,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let g=s[c];this.setAttribute(c,g.clone(t))}let r=e.morphAttributes;for(let c in r){let g=[],m=r[c];for(let f=0,x=m.length;f<x;f++)g.push(m[f].clone(t));this.morphAttributes[c]=g}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,g=o.length;c<g;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Np=new fe,rb=new fe,ob=new bn,zr=class{constructor(e=new fe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Np.subVectors(i,t).cross(rb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Np),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ob.getNormalMatrix(e),s=this.coplanarPoint(Np).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ab=0,Ka=class extends eo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=Wu(),this.name="",this.type="Material",this.blending=yc,this.side=da,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yp,this.blendDst=$p,this.blendEquation=tl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ti(0,0,0),this.blendAlpha=0,this.depthFunc=cc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tf,this.stencilZFail=Tf,this.stencilZPass=Tf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){vn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){vn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ti().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new zr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Cn().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Cn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Co=new fe,Up=new fe,af=new fe,lf=new fe,Hf=class{constructor(e=new fe,t=new fe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Co)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Co.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Co.copy(this.origin).addScaledVector(this.direction,t),Co.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Up.copy(e).add(t).multiplyScalar(.5),af.copy(t).sub(e).normalize(),lf.copy(this.origin).sub(Up);let r=e.distanceTo(t)*.5,o=-this.direction.dot(af),l=lf.dot(this.direction),a=-lf.dot(af),c=lf.lengthSq(),g=Math.abs(1-o*o),m,f,x,_;if(g>0)if(m=o*a-l,f=o*l-a,_=r*g,m>=0)if(f>=-_)if(f<=_){let T=1/g;m*=T,f*=T,x=m*(m+o*f+2*l)+f*(o*m+f+2*a)+c}else f=r,m=Math.max(0,-(o*f+l)),x=-m*m+f*(f+2*a)+c;else f=-r,m=Math.max(0,-(o*f+l)),x=-m*m+f*(f+2*a)+c;else f<=-_?(m=Math.max(0,-(-o*r+l)),f=m>0?-r:Math.min(Math.max(-r,-a),r),x=-m*m+f*(f+2*a)+c):f<=_?(m=0,f=Math.min(Math.max(-r,-a),r),x=f*(f+2*a)+c):(m=Math.max(0,-(o*r+l)),f=m>0?r:Math.min(Math.max(-r,-a),r),x=-m*m+f*(f+2*a)+c);else f=o>0?-r:r,m=Math.max(0,-(o*f+l)),x=-m*m+f*(f+2*a)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Up).addScaledVector(af,f),x}intersectSphere(e,t){if(e.radius<0)return null;Co.subVectors(e.center,this.origin);let i=Co.dot(this.direction),s=Co.dot(Co)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,a,c=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),g>=0?(r=(e.min.y-f.y)*g,o=(e.max.y-f.y)*g):(r=(e.max.y-f.y)*g,o=(e.min.y-f.y)*g),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(e.min.z-f.z)*m,a=(e.max.z-f.z)*m):(l=(e.max.z-f.z)*m,a=(e.min.z-f.z)*m),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Co)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,g=l.z,m=e.x-o.x,f=e.y-o.y,x=e.z-o.z,_=t.x-o.x,T=t.y-o.y,d=t.z-o.z,u=i.x-o.x,y=i.y-o.y,v=i.z-o.z,w=Math.abs(a),A=Math.abs(c),S=Math.abs(g),p,b,C,R,P,z,L,H,F,k,M,V;if(w>=A&&w>=S?(C=a,z=m,F=_,V=u,a>=0?(p=c,b=g,R=f,P=x,L=T,H=d,k=y,M=v):(p=g,b=c,R=x,P=f,L=d,H=T,k=v,M=y)):A>=S?(C=c,z=f,F=T,V=y,c>=0?(p=g,b=a,R=x,P=m,L=d,H=_,k=v,M=u):(p=a,b=g,R=m,P=x,L=_,H=d,k=u,M=v)):(C=g,z=x,F=d,V=v,g>=0?(p=a,b=c,R=m,P=f,L=_,H=T,k=u,M=y):(p=c,b=a,R=f,P=m,L=T,H=_,k=y,M=u)),C===0)return null;let O=p/C,U=b/C,J=1/C,le=R-O*z,Z=P-U*z,Y=L-O*F,de=H-U*F,ve=k-O*V,De=M-U*V,ne=ve*de-De*Y,Xe=le*De-Z*ve,pe=Y*Z-de*le;if(s){if(ne<0||Xe<0||pe<0)return null}else if((ne<0||Xe<0||pe<0)&&(ne>0||Xe>0||pe>0))return null;let _e=ne+Xe+pe;if(_e===0)return null;let j=J*(ne*z+Xe*F+pe*V);return(_e>0?j<0:j>0)?null:this.at(j/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vf=class extends Ka{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ti(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=Jp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},W1=new Tn,Ya=new Hf,cf=new ca,G1=new fe,uf=new fe,hf=new fe,ff=new fe,q1=new fe,X1=new fe,Y1=new fe,df=new Cn,pf=new Cn,mf=new Cn,Fp=new xi,gf=new xi,$1=new fe,xf=new fe,bt=class extends wr{constructor(e=new Ni,t=new Vf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){gf.setScalar(0);for(let c=0,g=o.length;c<g;c++){let m=a[c];m!==0&&(Fp.fromBufferAttribute(o[c],t),l?gf.addScaledVector(Fp,m):gf.addScaledVector(Fp.sub(i),m))}i.add(gf)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cf.copy(i.boundingSphere),cf.applyMatrix4(r),Ya.copy(e.ray).recast(e.near),!(cf.containsPoint(Ya.origin)===!1&&(Ya.intersectSphere(cf,G1)===null||Ya.origin.distanceToSquared(G1)>(e.far-e.near)**2))&&(W1.copy(r).invert(),Ya.copy(e.ray).applyMatrix4(W1),!(i.boundingBox!==null&&Ya.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ya)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,g=r.attributes.uv1,m=r.attributes.normal,f=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,T=f.length;_<T;_++){let d=f[_],u=o[d.materialIndex],y=Math.max(d.start,x.start),v=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let w=y,A=v;w<A;w+=3){let S=l.getX(w),p=l.getX(w+1),b=l.getX(w+2);s=yf(this,u,e,i,c,g,m,S,p,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),T=Math.min(l.count,x.start+x.count);for(let d=_,u=T;d<u;d+=3){let y=l.getX(d),v=l.getX(d+1),w=l.getX(d+2);s=yf(this,o,e,i,c,g,m,y,v,w),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let _=0,T=f.length;_<T;_++){let d=f[_],u=o[d.materialIndex],y=Math.max(d.start,x.start),v=Math.min(a.count,Math.min(d.start+d.count,x.start+x.count));for(let w=y,A=v;w<A;w+=3){let S=w,p=w+1,b=w+2;s=yf(this,u,e,i,c,g,m,S,p,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),T=Math.min(a.count,x.start+x.count);for(let d=_,u=T;d<u;d+=3){let y=d,v=d+1,w=d+2;s=yf(this,o,e,i,c,g,m,y,v,w),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function lb(n,e,t,i,s,r,o,l){let a;if(e.side===ds?a=i.intersectTriangle(o,r,s,!0,l):a=i.intersectTriangle(s,r,o,e.side===da,l),a===null)return null;xf.copy(l),xf.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(xf);return c<t.near||c>t.far?null:{distance:c,point:xf.clone(),object:n}}function yf(n,e,t,i,s,r,o,l,a,c){n.getVertexAttribute("position",l,uf),n.getVertexAttribute("position",a,hf),n.getVertexAttribute("position",c,ff);let g=lb(n,e,t,i,uf,hf,ff,$1);if(g){let m=new fe;_u.getBarycoord($1,uf,hf,ff,m),s&&(n.getVertexAttribute("uv",l,df),n.getVertexAttribute("uv",a,pf),n.getVertexAttribute("uv",c,mf),g.uv=new Cn().addScaledVector(df,m.x).addScaledVector(pf,m.y).addScaledVector(mf,m.z)),r&&(n.getVertexAttribute("uv1",l,df),n.getVertexAttribute("uv1",a,pf),n.getVertexAttribute("uv1",c,mf),g.uv1=new Cn().addScaledVector(df,m.x).addScaledVector(pf,m.y).addScaledVector(mf,m.z)),o&&(n.getVertexAttribute("normal",l,q1),n.getVertexAttribute("normal",a,X1),n.getVertexAttribute("normal",c,Y1),g.normal=new fe().addScaledVector(q1,m.x).addScaledVector(X1,m.y).addScaledVector(Y1,m.z),g.normal.dot(i.direction)>0&&g.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new fe,materialIndex:0};_u.getNormal(uf,hf,ff,f.normal),g.face=f,g.barycoord=m}return g}var or=class extends Ns{constructor(e=null,t=1,i=1,s,r,o,l,a,c=vi,g=vi,m,f){super(null,o,l,a,c,g,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ja=class extends si{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ic=new Tn,J1=new Tn,vf=[],Z1=new to,cb=new Tn,du=new bt,pu=new ca,Gi=class extends bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ja(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new to),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ic),Z1.copy(e.boundingBox).applyMatrix4(ic),this.boundingBox.union(Z1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ca),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ic),pu.copy(e.boundingSphere).applyMatrix4(ic),this.boundingSphere.union(pu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(du.geometry=this.geometry,du.material=this.material,du.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pu.copy(this.boundingSphere),pu.applyMatrix4(i),e.ray.intersectsSphere(pu)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ic),J1.multiplyMatrices(i,ic),du.matrixWorld=J1,du.raycast(e,vf);for(let o=0,l=vf.length;o<l;o++){let a=vf[o];a.instanceId=r,a.object=this,t.push(a)}vf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ja(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(s*this.count),s,this.count,_c,cr));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$a=new ca,ub=new Cn(.5,.5),_f=new fe,Qa=class{constructor(e=new zr,t=new zr,i=new zr,s=new zr,r=new zr,o=new zr){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Sr,i=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],g=r[4],m=r[5],f=r[6],x=r[7],_=r[8],T=r[9],d=r[10],u=r[11],y=r[12],v=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-o,x-g,u-_,A-y).normalize(),s[1].setComponents(c+o,x+g,u+_,A+y).normalize(),s[2].setComponents(c+l,x+m,u+T,A+v).normalize(),s[3].setComponents(c-l,x-m,u-T,A-v).normalize(),i)s[4].setComponents(a,f,d,w).normalize(),s[5].setComponents(c-a,x-f,u-d,A-w).normalize();else if(s[4].setComponents(c-a,x-f,u-d,A-w).normalize(),t===Sr)s[5].setComponents(c+a,x+f,u+d,A+w).normalize();else if(t===xu)s[5].setComponents(a,f,d,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$a.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$a.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($a)}intersectsSprite(e){$a.center.set(0,0,0);let t=ub.distanceTo(e.center);return $a.radius=.7071067811865476+t,$a.applyMatrix4(e.matrixWorld),this.intersectsSphere($a)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(_f.x=s.normal.x>0?e.max.x:e.min.x,_f.y=s.normal.y>0?e.max.y:e.min.y,_f.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_f)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},K1=new Tn,Wf=class n{constructor(){this.coordinateSystem=Sr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];K1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qa),i[s].setFromProjectionMatrix(K1,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qa),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var wu=class extends Ns{constructor(e=[],t=Lo,i,s,r,o,l,a,c,g){super(e,t,i,s,r,o,l,a,c,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Po=class extends Ns{constructor(e,t,i=Br,s,r,o,l=vi,a=vi,c,g=Qr,m=1){if(g!==Qr&&g!==so)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:m};super(f,s,r,o,l,a,g,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mu=class extends Po{constructor(e,t=Br,i=Lo,s,r,o=vi,l=vi,a,c=Qr){let g={width:e,height:e,depth:1},m=[g,g,g,g,g,g];super(e,e,t,i,s,r,o,l,a,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eu=class extends Ns{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pc=class n extends Ni{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],g=[],m=[],f=0,x=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new Bi(c,3)),this.setAttribute("normal",new Bi(g,3)),this.setAttribute("uv",new Bi(m,2));function _(T,d,u,y,v,w,A,S,p,b,C){let R=w/p,P=A/b,z=w/2,L=A/2,H=S/2,F=p+1,k=b+1,M=0,V=0,O=new fe;for(let U=0;U<k;U++){let J=U*P-L;for(let le=0;le<F;le++){let Z=le*R-z;O[T]=Z*y,O[d]=J*v,O[u]=H,c.push(O.x,O.y,O.z),O[T]=0,O[d]=0,O[u]=S>0?1:-1,g.push(O.x,O.y,O.z),m.push(le/p),m.push(1-U/b),M+=1}}for(let U=0;U<b;U++)for(let J=0;J<p;J++){let le=f+J+F*U,Z=f+J+F*(U+1),Y=f+(J+1)+F*(U+1),de=f+(J+1)+F*U;a.push(le,Z,de),a.push(Z,Y,de),V+=6}l.addGroup(x,V,C),x+=V,f+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Tu=class n extends Ni{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],c=new fe,g=new Cn;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let m=0,f=3;m<=t;m++,f+=3){let x=i+m/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),o.push(c.x,c.y,c.z),l.push(0,0,1),g.x=(o[f]/e+1)/2,g.y=(o[f+1]/e+1)/2,a.push(g.x,g.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Bi(o,3)),this.setAttribute("normal",new Bi(l,3)),this.setAttribute("uv",new Bi(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Gf=class n extends Ni{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];l(s),c(i),g(),this.setAttribute("position",new Bi(r,3)),this.setAttribute("normal",new Bi(r.slice(),3)),this.setAttribute("uv",new Bi(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let v=new fe,w=new fe,A=new fe;for(let S=0;S<t.length;S+=3)x(t[S+0],v),x(t[S+1],w),x(t[S+2],A),a(v,w,A,y)}function a(y,v,w,A){let S=A+1,p=[];for(let b=0;b<=S;b++){p[b]=[];let C=y.clone().lerp(w,b/S),R=v.clone().lerp(w,b/S),P=S-b;for(let z=0;z<=P;z++)z===0&&b===S?p[b][z]=C:p[b][z]=C.clone().lerp(R,z/P)}for(let b=0;b<S;b++)for(let C=0;C<2*(S-b)-1;C++){let R=Math.floor(C/2);C%2===0?(f(p[b][R+1]),f(p[b+1][R]),f(p[b][R])):(f(p[b][R+1]),f(p[b+1][R+1]),f(p[b+1][R]))}}function c(y){let v=new fe;for(let w=0;w<r.length;w+=3)v.x=r[w+0],v.y=r[w+1],v.z=r[w+2],v.normalize().multiplyScalar(y),r[w+0]=v.x,r[w+1]=v.y,r[w+2]=v.z}function g(){let y=new fe;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let w=d(y)/2/Math.PI+.5,A=u(y)/Math.PI+.5;o.push(w,1-A)}_(),m()}function m(){for(let y=0;y<o.length;y+=6){let v=o[y+0],w=o[y+2],A=o[y+4],S=Math.max(v,w,A),p=Math.min(v,w,A);S>.9&&p<.1&&(v<.2&&(o[y+0]+=1),w<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function x(y,v){let w=y*3;v.x=e[w+0],v.y=e[w+1],v.z=e[w+2]}function _(){let y=new fe,v=new fe,w=new fe,A=new fe,S=new Cn,p=new Cn,b=new Cn;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),v.set(r[C+3],r[C+4],r[C+5]),w.set(r[C+6],r[C+7],r[C+8]),S.set(o[R+0],o[R+1]),p.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),A.copy(y).add(v).add(w).divideScalar(3);let P=d(A);T(S,R+0,y,P),T(p,R+2,v,P),T(b,R+4,w,P)}}function T(y,v,w,A){A<0&&y.x===1&&(o[v]=y.x-1),w.x===0&&w.z===0&&(o[v]=A/2/Math.PI+.5)}function d(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Au=class n extends Gf{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},_i=class n extends Ni{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(i),a=Math.floor(s),c=l+1,g=a+1,m=e/l,f=t/a,x=[],_=[],T=[],d=[];for(let u=0;u<g;u++){let y=u*f-o;for(let v=0;v<c;v++){let w=v*m-r;_.push(w,-y,0),T.push(0,0,1),d.push(v/l),d.push(1-u/a)}}for(let u=0;u<a;u++)for(let y=0;y<l;y++){let v=y+c*u,w=y+c*(u+1),A=y+1+c*(u+1),S=y+1+c*u;x.push(v,w,S),x.push(w,A,S)}this.setIndex(x),this.setAttribute("position",new Bi(_,3)),this.setAttribute("normal",new Bi(T,3)),this.setAttribute("uv",new Bi(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ru=class n extends Ni{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(o+l,Math.PI),c=0,g=[],m=new fe,f=new fe,x=[],_=[],T=[],d=[];for(let u=0;u<=i;u++){let y=[],v=u/i,w=o+v*l,A=e*Math.cos(w),S=Math.sqrt(e*e-A*A),p=0;u===0&&o===0?p=.5/t:u===i&&a===Math.PI&&(p=-.5/t);for(let b=0;b<=t;b++){let C=b/t,R=s+C*r;m.x=-S*Math.cos(R),m.y=A,m.z=S*Math.sin(R),_.push(m.x,m.y,m.z),f.copy(m).normalize(),T.push(f.x,f.y,f.z),d.push(C+p,1-v),y.push(c++)}g.push(y)}for(let u=0;u<i;u++)for(let y=0;y<t;y++){let v=g[u][y+1],w=g[u][y],A=g[u+1][y],S=g[u+1][y+1];(u!==0||o>0)&&x.push(v,w,S),(u!==i-1||a<Math.PI)&&x.push(w,A,S)}this.setIndex(x),this.setAttribute("position",new Bi(_,3)),this.setAttribute("normal",new Bi(T,3)),this.setAttribute("uv",new Bi(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function sl(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(j1(s))s.isRenderTargetTexture?(vn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(j1(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ms(n){let e={};for(let t=0;t<n.length;t++){let i=sl(n[t]);for(let s in i)e[s]=i[s]}return e}function j1(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ym(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vn.workingColorSpace}var kx={clone:sl,merge:Ms},fb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,db=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hi=class extends Ka{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fb,this.fragmentShader=db,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sl(e.uniforms),this.uniformsGroups=hb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ti().setHex(s.value);break;case"v2":this.uniforms[i].value=new Cn().fromArray(s.value);break;case"v3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"v4":this.uniforms[i].value=new xi().fromArray(s.value);break;case"m3":this.uniforms[i].value=new bn().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Tn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qf=class extends Hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xf=class extends Ka{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yf=class extends Ka{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function bf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ua=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$f=class extends ua{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kp,endingEnd:kp}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case zp:r=e,l=2*t-i;break;case Bp:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case zp:o=e,a=2*i-t;break;case Bp:o=1,a=i+s[1]-s[0];break;default:o=e-1,a=t}let c=(i-t)*.5,g=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-i),this._offsetPrev=r*g,this._offsetNext=o*g}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,g=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,x=this._weightNext,_=(i-t)/(s-t),T=_*_,d=T*_,u=-f*d+2*f*T-f*_,y=(1+f)*d+(-1.5-2*f)*T+(-.5+f)*_+1,v=(-1-x)*d+(1.5+x)*T+.5*_,w=x*d-x*T;for(let A=0;A!==l;++A)r[A]=u*o[g+A]+y*o[c+A]+v*o[a+A]+w*o[m+A];return r}},Jf=class extends ua{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,g=(i-t)/(s-t),m=1-g;for(let f=0;f!==l;++f)r[f]=o[c+f]*m+o[a+f]*g;return r}},Zf=class extends ua{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kf=class extends ua{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,g=this.inTangents,m=this.outTangents;if(!g||!m){let _=(i-t)/(s-t),T=1-_;for(let d=0;d!==l;++d)r[d]=o[c+d]*T+o[a+d]*_;return r}let f=l*2,x=e-1;for(let _=0;_!==l;++_){let T=o[c+_],d=o[a+_],u=x*f+_*2,y=m[u],v=m[u+1],w=e*f+_*2,A=g[w],S=g[w+1],p=mb(i,t,y,A,s);r[_]=zx(p,T,v,S,d)}return r}};function zx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function pb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function mb(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let l=zx(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let a=pb(r,e,t,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var ar=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sc(t,this.TimeBufferType),this.values=sc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:sc(e.times,Array),values:sc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),bf(e.settings)&&(i.settings={inTangents:sc(e.settings.inTangents,Array),outTangents:sc(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Zf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Kf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mu:t=this.InterpolantFactoryMethodDiscrete;break;case Ff:t=this.InterpolantFactoryMethodLinear;break;case Ef:t=this.InterpolantFactoryMethodSmooth;break;case Op:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return vn("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mu;case this.InterpolantFactoryMethodLinear:return Ff;case this.InterpolantFactoryMethodSmooth:return Ef;case this.InterpolantFactoryMethodBezier:return Op}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;bf(this.settings)&&(Q1(this.settings.inTangents,e),Q1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;bf(this.settings)&&(ex(this.settings.inTangents,e),ex(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(yn("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(yn("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){yn("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){yn("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&H_(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){yn("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ef,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],g=e[l+1];if(c!==g&&(l!==1||c!==e[0]))if(s)a=!0;else{let m=l*i,f=m-i,x=m+i;for(let _=0;_!==i;++_){let T=t[m+_];if(T!==t[f+_]||T!==t[x+_]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let m=l*i,f=o*i;for(let x=0;x!==i;++x)t[f+x]=t[m+x]}++o}}if(r>0){e[o]=e[r];for(let l=r*i,a=o*i,c=0;c!==i;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,bf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Q1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ex(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ar.prototype.ValueTypeName="";ar.prototype.TimeBufferType=Float32Array;ar.prototype.ValueBufferType=Float32Array;ar.prototype.DefaultInterpolation=Ff;var ha=class extends ar{constructor(e,t,i){super(e,t,i)}};ha.prototype.ValueTypeName="bool";ha.prototype.ValueBufferType=Array;ha.prototype.DefaultInterpolation=mu;ha.prototype.InterpolantFactoryMethodLinear=void 0;ha.prototype.InterpolantFactoryMethodSmooth=void 0;var jf=class extends ar{constructor(e,t,i,s){super(e,t,i,s)}};jf.prototype.ValueTypeName="color";var Qf=class extends ar{constructor(e,t,i,s){super(e,t,i,s)}};Qf.prototype.ValueTypeName="number";var ed=class extends ua{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-t)/(s-t),c=e*l;for(let g=c+l;c!==g;c+=4)Zn.slerpFlat(r,0,o,c-l,o,c,a);return r}},Cu=class extends ar{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ed(this.times,this.values,this.getValueSize(),e)}};Cu.prototype.ValueTypeName="quaternion";Cu.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends ar{constructor(e,t,i){super(e,t,i)}};fa.prototype.ValueTypeName="string";fa.prototype.ValueBufferType=Array;fa.prototype.DefaultInterpolation=mu;fa.prototype.InterpolantFactoryMethodLinear=void 0;fa.prototype.InterpolantFactoryMethodSmooth=void 0;var td=class extends ar{constructor(e,t,i,s){super(e,t,i,s)}};td.prototype.ValueTypeName="vector";var Af={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(tx(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!tx(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function tx(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var nd=class{constructor(e,t,i){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(g){l++,r===!1&&s.onStart!==void 0&&s.onStart(g,o,l),r=!0},this.itemEnd=function(g){o++,s.onProgress!==void 0&&s.onProgress(g,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),a?a(g):g},this.setURLModifier=function(g){return a=g,this},this.addHandler=function(g,m){return c.push(g,m),this},this.removeHandler=function(g){let m=c.indexOf(g);return m!==-1&&c.splice(m,2),this},this.getHandler=function(g){for(let m=0,f=c.length;m<f;m+=2){let x=c[m],_=c[m+1];if(x.global&&(x.lastIndex=0),x.test(g))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bx=new nd,mc=class{constructor(e){this.manager=e!==void 0?e:Bx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var rc=new WeakMap,id=class extends mc{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Af.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let m=rc.get(o);m===void 0&&(m=[],rc.set(o,m)),m.push({onLoad:t,onError:s})}return o}let l=uc("img");function a(){g(),t&&t(this);let m=rc.get(this)||[];for(let f=0;f<m.length;f++){let x=m[f];x.onLoad&&x.onLoad(this)}rc.delete(this),r.manager.itemEnd(e)}function c(m){g(),s&&s(m),Af.remove(`image:${e}`);let f=rc.get(this)||[];for(let x=0;x<f.length;x++){let _=f[x];_.onError&&_.onError(m)}rc.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function g(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Af.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Iu=class extends mc{constructor(e){super(e)}load(e,t,i,s){let r=new Ns,o=new id(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var Sf=new fe,wf=new Zn,Zr=new fe,Pu=class extends wr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tn,this.projectionMatrix=new Tn,this.projectionMatrixInverse=new Tn,this.coordinateSystem=Sr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sf,wf,Zr),Zr.x===1&&Zr.y===1&&Zr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sf,wf,Zr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Sf,wf,Zr),Zr.x===1&&Zr.y===1&&Zr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sf,wf,Zr.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},aa=new fe,nx=new Cn,ix=new Cn,fs=class extends Pu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Of*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Of*2*Math.atan(Math.tan(pp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){aa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(aa.x,aa.y).multiplyScalar(-e/aa.z),aa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(aa.x,aa.y).multiplyScalar(-e/aa.z)}getViewSize(e,t){return this.getViewBounds(e,nx,ix),t.subVectors(ix,nx)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pp*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*i/c,s*=o.width/a,i*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var sd=class extends Pu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=g*this.view.offsetY,a=l-g*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Lu=class extends Ni{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var oc=-90,ac=1,gc=class extends wr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fs(oc,ac,e,t);s.layers=this.layers,this.add(s);let r=new fs(oc,ac,e,t);r.layers=this.layers,this.add(r);let o=new fs(oc,ac,e,t);o.layers=this.layers,this.add(o);let l=new fs(oc,ac,e,t);l.layers=this.layers,this.add(l);let a=new fs(oc,ac,e,t);a.layers=this.layers,this.add(a);let c=new fs(oc,ac,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===Sr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===xu)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,g]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let T=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=T,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(m,f,x),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},rd=class extends fs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vm="\\[\\]\\.:\\/",gb=new RegExp("["+vm+"]","g"),_m="[^"+vm+"]",xb="[^"+vm.replace("\\.","")+"]",yb=/((?:WC+[\/:])*)/.source.replace("WC",_m),vb=/(WCOD+)?/.source.replace("WCOD",xb),_b=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_m),bb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_m),Sb=new RegExp("^"+yb+vb+_b+bb+"$"),wb=["material","materials","bones","map"],Mf=["__proto__","constructor","prototype"],Hp=class{constructor(e,t,i){let s=i||Ei.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ei=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gb,"")}static parseTrackName(e){let t=Sb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);wb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=i(l.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){vn("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mf.includes(i)||Mf.includes(t.objectIndex)||Mf.includes(s)||Mf.includes(r)){yn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){yn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){yn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){yn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===c){c=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){yn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){yn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){yn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){yn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;yn("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){yn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){yn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){yn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ei.Composite=Hp;Ei.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ei.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ei.prototype.GetterByBindingType=[Ei.prototype._getValue_direct,Ei.prototype._getValue_array,Ei.prototype._getValue_arrayElement,Ei.prototype._getValue_toArray];Ei.prototype.SetterByBindingTypeAndVersioning=[[Ei.prototype._setValue_direct,Ei.prototype._setValue_direct_setNeedsUpdate,Ei.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ei.prototype._setValue_array,Ei.prototype._setValue_array_setNeedsUpdate,Ei.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ei.prototype._setValue_arrayElement,Ei.prototype._setValue_arrayElement_setNeedsUpdate,Ei.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ei.prototype._setValue_fromArray,Ei.prototype._setValue_fromArray_setNeedsUpdate,Ei.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $3=new Float32Array(1);var Tm=class Tm{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Tm.prototype.isMatrix2=!0;var Vp=Tm;function bm(n,e,t,i){let s=Mb(i);switch(t){case cm:return n*e;case _c:return n*e/s.components*s.byteLength;case pd:return n*e/s.components*s.byteLength;case ma:return n*e*2/s.components*s.byteLength;case md:return n*e*2/s.components*s.byteLength;case um:return n*e*3/s.components*s.byteLength;case Fs:return n*e*4/s.components*s.byteLength;case gd:return n*e*4/s.components*s.byteLength;case Ou:case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zu:case Bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yd:case _d:return Math.max(n,16)*Math.max(e,8)/4;case xd:case vd:return Math.max(n,8)*Math.max(e,8)/2;case bd:case Sd:case Md:case Ed:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wd:case Hu:case Td:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ad:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Cd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Id:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ld:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ud:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Od:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case kd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hd:case Vd:case Wd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gd:case qd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Vu:case Xd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mb(n){switch(n){case lr:case rm:return{byteLength:1,components:1};case vc:case om:case Hr:return{byteLength:2,components:1};case fd:case dd:return{byteLength:2,components:4};case Br:case hd:case cr:return{byteLength:4,components:1};case am:case lm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?vn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ly(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Tb(n){let e=new WeakMap;function t(a,c){let g=a.array,m=a.usage,f=g.byteLength,x=n.createBuffer();n.bindBuffer(c,x),n.bufferData(c,g,m),a.onUploadCallback();let _;if(g instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)_=n.HALF_FLOAT;else if(g instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(g instanceof Int16Array)_=n.SHORT;else if(g instanceof Uint32Array)_=n.UNSIGNED_INT;else if(g instanceof Int32Array)_=n.INT;else if(g instanceof Int8Array)_=n.BYTE;else if(g instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:_,bytesPerElement:g.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,g){let m=c.array,f=c.updateRanges;if(n.bindBuffer(g,a),f.length===0)n.bufferSubData(g,0,m);else{f.sort(s);let x=0;for(let _=1;_<f.length;_++){let T=f[x],d=f[_];d.start<=T.start+T.count+1?T.count=Math.max(T.count,d.start+d.count-T.start):(++x,f[x]=d)}f.length=x+1;for(let _=0,T=f.length;_<T;_++){let d=f[_];n.bufferSubData(g,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=e.get(a);(!m||m.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let g=e.get(a);if(g===void 0)e.set(a,t(a,c));else if(g.version<a.version){if(g.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(g.buffer,a,c),g.version=a.version}}return{get:r,remove:o,update:l}}var Ab=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rb=`#ifdef USE_ALPHAHASH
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
#endif`,Cb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ib=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Db=`#ifdef USE_AOMAP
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
#endif`,Nb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ub=`#ifdef USE_BATCHING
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
#endif`,Fb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ob=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bb=`#ifdef USE_IRIDESCENCE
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
#endif`,Hb=`#ifdef USE_BUMPMAP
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
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zb=`#define PI 3.141592653589793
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
} // validated`,Kb=`vec3 transformedNormal = objectNormal;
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
#endif`,jb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n2="gl_FragColor = linearToOutputTexel( gl_FragColor );",i2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s2=`#ifdef USE_ENVMAP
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
#endif`,r2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o2=`#ifdef USE_ENVMAP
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
#endif`,a2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l2=`#ifdef USE_ENVMAP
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
#endif`,c2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d2=`#ifdef USE_GRADIENTMAP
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
}`,p2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,y2=`#ifdef USE_ANISOTROPY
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
#endif`,v2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w2=`PhysicalMaterial material;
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
#endif`,M2=`uniform sampler2D dfgLUT;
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
}`,E2=`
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
#endif`,T2=`#if defined( RE_IndirectDiffuse )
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
#endif`,A2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F2=`#if defined( USE_POINTS_UV )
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
#endif`,O2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B2=`#if defined( USE_MORPHCOLORS )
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
#endif`,H2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V2=`#ifdef USE_MORPHTARGETS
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
#endif`,W2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J2=`#ifdef USE_NORMALMAP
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
#endif`,Z2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hS=`float getShadowMask() {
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
}`,fS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dS=`#ifdef USE_SKINNING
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
#endif`,pS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mS=`#ifdef USE_SKINNING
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
#endif`,gS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_S=`#ifdef USE_TRANSMISSION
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
#endif`,bS=`#ifdef USE_TRANSMISSION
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
#endif`,SS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,TS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AS=`uniform sampler2D t2D;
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
}`,RS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CS=`uniform float backgroundBlurriness;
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
}`,IS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LS=`#include <common>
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
}`,DS=`#if DEPTH_PACKING == 3200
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
}`,NS=`#define DISTANCE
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
}`,US=`#define DISTANCE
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
}`,FS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kS=`uniform float scale;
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
}`,zS=`uniform vec3 diffuse;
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
}`,BS=`#include <common>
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
}`,HS=`uniform vec3 diffuse;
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
}`,VS=`#define LAMBERT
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
}`,WS=`#define LAMBERT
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
}`,GS=`#define MATCAP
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
}`,qS=`#define MATCAP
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
}`,XS=`#define NORMAL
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
}`,YS=`#define NORMAL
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
}`,$S=`#define PHONG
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
}`,JS=`#define PHONG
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
}`,ZS=`#define STANDARD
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
}`,KS=`#define STANDARD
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
}`,jS=`#define TOON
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
}`,QS=`#define TOON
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
}`,ew=`uniform float size;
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
}`,tw=`uniform vec3 diffuse;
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
}`,nw=`#include <common>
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
}`,iw=`uniform vec3 color;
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
}`,sw=`uniform float rotation;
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
}`,rw=`uniform vec3 diffuse;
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
}`,Pn={alphahash_fragment:Ab,alphahash_pars_fragment:Rb,alphamap_fragment:Cb,alphamap_pars_fragment:Ib,alphatest_fragment:Pb,alphatest_pars_fragment:Lb,aomap_fragment:Db,aomap_pars_fragment:Nb,batching_pars_vertex:Ub,batching_vertex:Fb,begin_vertex:Ob,beginnormal_vertex:kb,bsdfs:zb,iridescence_fragment:Bb,bumpmap_pars_fragment:Hb,clipping_planes_fragment:Vb,clipping_planes_pars_fragment:Wb,clipping_planes_pars_vertex:Gb,clipping_planes_vertex:qb,color_fragment:Xb,color_pars_fragment:Yb,color_pars_vertex:$b,color_vertex:Jb,common:Zb,defaultnormal_vertex:Kb,displacementmap_pars_vertex:jb,displacementmap_vertex:Qb,emissivemap_fragment:e2,emissivemap_pars_fragment:t2,colorspace_fragment:n2,colorspace_pars_fragment:i2,envmap_fragment:s2,envmap_common_pars_fragment:r2,envmap_pars_fragment:o2,envmap_pars_vertex:a2,envmap_physical_pars_fragment:y2,envmap_vertex:l2,fog_vertex:c2,fog_pars_vertex:u2,fog_fragment:h2,fog_pars_fragment:f2,gradientmap_pars_fragment:d2,lightmap_pars_fragment:p2,lights_lambert_fragment:m2,lights_lambert_pars_fragment:g2,lights_pars_begin:x2,lights_toon_fragment:v2,lights_toon_pars_fragment:_2,lights_phong_fragment:b2,lights_phong_pars_fragment:S2,lights_physical_fragment:w2,lights_physical_pars_fragment:M2,lights_fragment_begin:E2,lights_fragment_maps:T2,lights_fragment_end:A2,lightprobes_pars_fragment:R2,logdepthbuf_fragment:C2,logdepthbuf_pars_fragment:I2,logdepthbuf_pars_vertex:P2,logdepthbuf_vertex:L2,map_fragment:D2,map_pars_fragment:N2,map_particle_fragment:U2,map_particle_pars_fragment:F2,metalnessmap_fragment:O2,metalnessmap_pars_fragment:k2,morphinstance_vertex:z2,morphcolor_vertex:B2,morphnormal_vertex:H2,morphtarget_pars_vertex:V2,morphtarget_vertex:W2,normal_fragment_begin:G2,normal_fragment_maps:q2,normal_pars_fragment:X2,normal_pars_vertex:Y2,normal_vertex:$2,normalmap_pars_fragment:J2,clearcoat_normal_fragment_begin:Z2,clearcoat_normal_fragment_maps:K2,clearcoat_pars_fragment:j2,iridescence_pars_fragment:Q2,opaque_fragment:eS,packing:tS,premultiplied_alpha_fragment:nS,project_vertex:iS,dithering_fragment:sS,dithering_pars_fragment:rS,roughnessmap_fragment:oS,roughnessmap_pars_fragment:aS,shadowmap_pars_fragment:lS,shadowmap_pars_vertex:cS,shadowmap_vertex:uS,shadowmask_pars_fragment:hS,skinbase_vertex:fS,skinning_pars_vertex:dS,skinning_vertex:pS,skinnormal_vertex:mS,specularmap_fragment:gS,specularmap_pars_fragment:xS,tonemapping_fragment:yS,tonemapping_pars_fragment:vS,transmission_fragment:_S,transmission_pars_fragment:bS,uv_pars_fragment:SS,uv_pars_vertex:wS,uv_vertex:MS,worldpos_vertex:ES,background_vert:TS,background_frag:AS,backgroundCube_vert:RS,backgroundCube_frag:CS,cube_vert:IS,cube_frag:PS,depth_vert:LS,depth_frag:DS,distance_vert:NS,distance_frag:US,equirect_vert:FS,equirect_frag:OS,linedashed_vert:kS,linedashed_frag:zS,meshbasic_vert:BS,meshbasic_frag:HS,meshlambert_vert:VS,meshlambert_frag:WS,meshmatcap_vert:GS,meshmatcap_frag:qS,meshnormal_vert:XS,meshnormal_frag:YS,meshphong_vert:$S,meshphong_frag:JS,meshphysical_vert:ZS,meshphysical_frag:KS,meshtoon_vert:jS,meshtoon_frag:QS,points_vert:ew,points_frag:tw,shadow_vert:nw,shadow_frag:iw,sprite_vert:sw,sprite_frag:rw},Xu=class extends Us{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new wu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pc(5,5,5),r=new Hi({name:"CubemapFromEquirect",uniforms:sl(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ds,blending:el});r.uniforms.tEquirect.value=t;let o=new bt(s,r),l=t.minFilter;return t.minFilter===Mr&&(t.minFilter=Di),new gc(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Zd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gc(1,10,null),this._boxMesh=new bt(new pc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Lo||e.mapping===pa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kd(n,e,t){return new Xu(n,{minFilter:Mr,generateMipmaps:e,type:Hr,colorSpace:Ja,depthBuffer:t})}function Sc(n,e,t){return new Hi({name:n,uniforms:e,vertexShader:Pn.cube_vert,fragmentShader:t,side:ds,blending:el,depthTest:!1,depthWrite:!1})}function Hx(n){return Sc(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vx(n){return Sc(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ow=256,Wx=256,aw=512,Cm=class{constructor(e){this._cubeMapGenerator=new Zd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Yd(6/r),16),ow),l=Math.min(2*o,Wx),a=2/l,c=2/o,g=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Kd(o,!1,!1),i.texture.minFilter=Di);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lw());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(g*g),f.level.value=Math.log2(m.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*g/a):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Lo||e.mapping===pa?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Yd(s),Wx),aw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function lw(){return Sc("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new ti(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bn},alphaMap:{value:null},alphaMapTransform:{value:new bn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bn}},envmap:{envMap:{value:null},envMapRotation:{value:new bn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bn},normalScale:{value:new Cn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ti(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ti(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bn},alphaTest:{value:0},uvTransform:{value:new bn}},sprite:{diffuse:{value:new ti(16777215)},opacity:{value:1},center:{value:new Cn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bn},alphaMap:{value:null},alphaMapTransform:{value:new bn},alphaTest:{value:0}}},oo={basic:{uniforms:Ms([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Pn.meshbasic_vert,fragmentShader:Pn.meshbasic_frag},lambert:{uniforms:Ms([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ti(0)},envMapIntensity:{value:1}}]),vertexShader:Pn.meshlambert_vert,fragmentShader:Pn.meshlambert_frag},phong:{uniforms:Ms([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ti(0)},specular:{value:new ti(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pn.meshphong_vert,fragmentShader:Pn.meshphong_frag},standard:{uniforms:Ms([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new ti(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pn.meshphysical_vert,fragmentShader:Pn.meshphysical_frag},toon:{uniforms:Ms([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new ti(0)}}]),vertexShader:Pn.meshtoon_vert,fragmentShader:Pn.meshtoon_frag},matcap:{uniforms:Ms([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Pn.meshmatcap_vert,fragmentShader:Pn.meshmatcap_frag},points:{uniforms:Ms([Wt.points,Wt.fog]),vertexShader:Pn.points_vert,fragmentShader:Pn.points_frag},dashed:{uniforms:Ms([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pn.linedashed_vert,fragmentShader:Pn.linedashed_frag},depth:{uniforms:Ms([Wt.common,Wt.displacementmap]),vertexShader:Pn.depth_vert,fragmentShader:Pn.depth_frag},normal:{uniforms:Ms([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Pn.meshnormal_vert,fragmentShader:Pn.meshnormal_frag},sprite:{uniforms:Ms([Wt.sprite,Wt.fog]),vertexShader:Pn.sprite_vert,fragmentShader:Pn.sprite_frag},background:{uniforms:{uvTransform:{value:new bn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pn.background_vert,fragmentShader:Pn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bn}},vertexShader:Pn.backgroundCube_vert,fragmentShader:Pn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pn.cube_vert,fragmentShader:Pn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pn.equirect_vert,fragmentShader:Pn.equirect_frag},distance:{uniforms:Ms([Wt.common,Wt.displacementmap,{referencePosition:{value:new fe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pn.distance_vert,fragmentShader:Pn.distance_frag},shadow:{uniforms:Ms([Wt.lights,Wt.fog,{color:{value:new ti(0)},opacity:{value:1}}]),vertexShader:Pn.shadow_vert,fragmentShader:Pn.shadow_frag}};oo.physical={uniforms:Ms([oo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bn},clearcoatNormalScale:{value:new Cn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bn},sheen:{value:0},sheenColor:{value:new ti(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bn},transmissionSamplerSize:{value:new Cn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bn},attenuationDistance:{value:0},attenuationColor:{value:new ti(0)},specularColor:{value:new ti(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bn},anisotropyVector:{value:new Cn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bn}}]),vertexShader:Pn.meshphysical_vert,fragmentShader:Pn.meshphysical_frag};var $d={r:0,b:0,g:0},cw=new Tn,cy=new bn;cy.set(-1,0,0,0,1,0,0,0,1);function uw(n,e,t,i,s,r){let o=new ti(0),l=s===!0?0:1,a,c,g=null,m=0,f=null,x=new WeakMap,_=null;function T(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Lo||p===pa||p===Uu||p===Fu)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(A):S=e.get(S)}return S}function d(A){let S=A.background,p=x.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},x.set(A,p));let b=A.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==b){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;_===null&&(_=new Cm(n)),p.renderTarget=_.fromTexture(S,b,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function u(A){let S=!1,p=T(A);p===null?v(o,l):p&&p.isColor&&(v(p,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(A,S){let p=T(S);p&&p.isCubeTexture?(c===void 0&&(c=new bt(new pc(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:sl(oo.backgroundCube.uniforms),vertexShader:oo.backgroundCube.vertexShader,fragmentShader:oo.backgroundCube.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cw.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cy),c.material.toneMapped=Vn.getTransfer(p.colorSpace)!==ui,(g!==p||m!==p.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,g=p,m=p.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new bt(new _i(2,2),new Hi({name:"BackgroundMaterial",uniforms:sl(oo.background.uniforms),vertexShader:oo.background.vertexShader,fragmentShader:oo.background.fragmentShader,side:da,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=p,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=Vn.getTransfer(p.colorSpace)!==ui,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(g!==p||m!==p.version||f!==n.toneMapping)&&(a.material.needsUpdate=!0,g=p,m=p.version,f=n.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null))}function v(A,S){A.getRGB($d,ym(n)),t.buffers.color.setClear($d.r,$d.g,$d.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),x=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),l=S,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,v(o,l)},render:u,addToRenderList:y,dispose:w}}function hw(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function l(P,z,L,H,F){let k=!1,M=m(P,H,L,z);r!==M&&(r=M,c(r.object)),k=x(P,H,L,F),k&&_(P,H,L,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,w(P,z,L,H),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function a(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function g(P){return n.deleteVertexArray(P)}function m(P,z,L,H){let F=H.wireframe===!0,k=i[z.id];k===void 0&&(k={},i[z.id]=k);let M=P.isInstancedMesh===!0?P.id:0,V=k[M];V===void 0&&(V={},k[M]=V);let O=V[L.id];O===void 0&&(O={},V[L.id]=O);let U=O[F];return U===void 0&&(U=f(a()),O[F]=U),U}function f(P){let z=[],L=[],H=[];for(let F=0;F<t;F++)z[F]=0,L[F]=0,H[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:L,attributeDivisors:H,object:P,attributes:{},index:null}}function x(P,z,L,H){let F=r.attributes,k=z.attributes,M=0,V=L.getAttributes();for(let O in V)if(V[O].location>=0){let J=F[O],le=k[O];if(le===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(le=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(le=P.instanceColor)),J===void 0||J.attribute!==le||le&&J.data!==le.data)return!0;M++}return r.attributesNum!==M||r.index!==H}function _(P,z,L,H){let F={},k=z.attributes,M=0,V=L.getAttributes();for(let O in V)if(V[O].location>=0){let J=k[O];J===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let le={};le.attribute=J,J&&J.data&&(le.data=J.data),F[O]=le,M++}r.attributes=F,r.attributesNum=M,r.index=H}function T(){let P=r.newAttributes;for(let z=0,L=P.length;z<L;z++)P[z]=0}function d(P){u(P,0)}function u(P,z){let L=r.newAttributes,H=r.enabledAttributes,F=r.attributeDivisors;L[P]=1,H[P]===0&&(n.enableVertexAttribArray(P),H[P]=1),F[P]!==z&&(n.vertexAttribDivisor(P,z),F[P]=z)}function y(){let P=r.newAttributes,z=r.enabledAttributes;for(let L=0,H=z.length;L<H;L++)z[L]!==P[L]&&(n.disableVertexAttribArray(L),z[L]=0)}function v(P,z,L,H,F,k,M){M===!0?n.vertexAttribIPointer(P,z,L,F,k):n.vertexAttribPointer(P,z,L,H,F,k)}function w(P,z,L,H){T();let F=H.attributes,k=L.getAttributes(),M=z.defaultAttributeValues;for(let V in k){let O=k[V];if(O.location>=0){let U=F[V];if(U===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(U=P.instanceColor)),U!==void 0){let J=U.normalized,le=U.itemSize,Z=e.get(U);if(Z===void 0)continue;let Y=Z.buffer,de=Z.type,ve=Z.bytesPerElement,De=de===n.INT||de===n.UNSIGNED_INT||U.gpuType===hd;if(U.isInterleavedBufferAttribute){let ne=U.data,Xe=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,pe=U.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let _e=0;_e<O.locationSize;_e++)u(O.location+_e,ne.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let _e=0;_e<O.locationSize;_e++)d(O.location+_e);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let _e=0;_e<O.locationSize;_e++)v(O.location+_e,le/O.locationSize,de,J,Xe*ve,(pe+le/O.locationSize*_e)*ve,De)}else{if(U.isInstancedBufferAttribute){for(let ne=0;ne<O.locationSize;ne++)u(O.location+ne,U.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ne=0;ne<O.locationSize;ne++)d(O.location+ne);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ne=0;ne<O.locationSize;ne++)v(O.location+ne,le/O.locationSize,de,J,le*ve,le/O.locationSize*ne*ve,De)}}else if(M!==void 0){let J=M[V];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(O.location,J);break;case 3:n.vertexAttrib3fv(O.location,J);break;case 4:n.vertexAttrib4fv(O.location,J);break;default:n.vertexAttrib1fv(O.location,J)}}}}y()}function A(){C();for(let P in i){let z=i[P];for(let L in z){let H=z[L];for(let F in H){let k=H[F];for(let M in k)g(k[M].object),delete k[M];delete H[F]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let z=i[P.id];for(let L in z){let H=z[L];for(let F in H){let k=H[F];for(let M in k)g(k[M].object),delete k[M];delete H[F]}}delete i[P.id]}function p(P){for(let z in i){let L=i[z];for(let H in L){let F=L[H];if(F[P.id]===void 0)continue;let k=F[P.id];for(let M in k)g(k[M].object),delete k[M];delete F[P.id]}}}function b(P){for(let z in i){let L=i[z],H=P.isInstancedMesh===!0?P.id:0,F=L[H];if(F!==void 0){for(let k in F){let M=F[k];for(let V in M)g(M[V].object),delete M[V];delete F[k]}delete L[H],Object.keys(L).length===0&&delete i[z]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:T,enableAttribute:d,disableUnusedAttributes:y}}function fw(n,e,t){let i;function s(a){i=a}function r(a,c){n.drawArrays(i,a,c),t.update(c,i,1)}function o(a,c,g){g!==0&&(n.drawArraysInstanced(i,a,c,g),t.update(c,i,g))}function l(a,c,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,c,0,g);let f=0;for(let x=0;x<g;x++)f+=c[x];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function dw(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Fs&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let b=p===Hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==lr&&p!==cr&&!b&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",g=a(c);g!==c&&(vn("WebGLRenderer:",c,"not supported, using",g,"instead."),c=g);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&vn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&vn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:w,maxSamples:A,samples:S}}function pw(n){let e=this,t=null,i=0,s=!1,r=!1,o=new zr,l=new bn,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let x=m.length!==0||f||i!==0||s;return s=f,i=m.length,x},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=g(m,f,0)},this.setState=function(m,f,x){let _=m.clippingPlanes,T=m.clipIntersection,d=m.clipShadows,u=n.get(m);if(!s||_===null||_.length===0||r&&!d)r?g(null):c();else{let y=r?0:i,v=y*4,w=u.clippingState||null;a.value=w,w=g(_,f,v,x);for(let A=0;A!==v;++A)w[A]=t[A];u.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function g(m,f,x,_){let T=m!==null?m.length:0,d=null;if(T!==0){if(d=a.value,_!==!0||d===null){let u=x+T*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(d===null||d.length<u)&&(d=new Float32Array(u));for(let v=0,w=x;v!==T;++v,w+=4)o.copy(m[v]).applyMatrix4(y,l),o.normal.toArray(d,w),d[w+3]=o.constant}a.value=d,a.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,d}}var Gx=256,mw=3,gw=20,uy=256,hy=16,xw=3,yw=new fe,vw=new ti,jd=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:l=yw}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);let m=a.autoClear,f=a.autoClearColor,x=a.autoClearDepth,_=a.autoClearStencil,T=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,T===null&&(e.background=a.getClearColor(vw));let d=new gc(i,s,g);return d.position.copy(l),d.update(a,e),a.autoClear=m,a.autoClearColor=f,a.autoClearDepth=x,a.autoClearStencil=_,e.background=T,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gx,Yd(e))}_fromTexture(e,t){e.mapping===Lo||e.mapping===pa?this._setSize(e.image.length===0?Gx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Kd(e,!1,!1),i=Math.log2(e)-mw;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_w(),this._integrationMaterial=bw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hy);for(let o=0;o<=i;o++){let l=n.lodToRoughness(o,i);if(o>i-xw)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(uy*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sw());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function _w(){return Sc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uy}u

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
	`)}function bw(){return Sc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hy}},`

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
	`)}function Sw(){return Sc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gw}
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
	`)}function ww(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,x=!1){return f==null?null:x?o(f):r(f)}function r(f){if(f&&f.isTexture){let x=f.mapping;if(x===Uu||x===Fu)if(e.has(f)){let _=e.get(f).texture;return l(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let T=new Xu(_.height);return T.fromEquirectangularTexture(n,f),e.set(f,T),f.addEventListener("dispose",c),l(T.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let x=f.mapping,_=x===Uu||x===Fu,T=x===Lo||x===pa;if(_||T){let d=t.get(f),u=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return i===null&&(i=new jd(n)),d=_?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let y=f.image;return _&&y&&y.height>0||T&&y&&a(y)?(i===null&&(i=new jd(n)),d=_?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",g),d.texture):null}}}return f}function l(f,x){return x===Uu?f.mapping=Lo:x===Fu&&(f.mapping=pa),f}function a(f){let x=0,_=6;for(let T=0;T<_;T++)f[T]!==void 0&&x++;return x===_}function c(f){let x=f.target;x.removeEventListener("dispose",c);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function g(f){let x=f.target;x.removeEventListener("dispose",g);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function Mw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&jr("WebGLRenderer: "+i+" extension not supported."),s}}}function Ew(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function l(_){a(_.target)}function a(_){_.index!==null&&e.remove(_.index);for(let d in _.attributes)e.remove(_.attributes[d]);_.removeEventListener("dispose",l),delete s[_.id],o.unregister(_);let T=r.get(_);T&&(e.remove(T),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,T){return s[T.id]!==void 0||(T.addEventListener("dispose",l),s[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function g(_){let T=_.attributes;for(let d in T)e.update(T[d],n.ARRAY_BUFFER)}function m(_){let T=_.index,d=_.attributes.position,u=0;if(d===void 0)return;let y=T!==null?T.count:d.count-1,v=d.count>=65535?Su:bu,w=new v(Math.ceil(y/3)*6,1),A=w.array;if(T!==null){let p=T.array;u=T.version;for(let b=0,C=0;b<y;b+=3){let R=p[b+0],P=p[b+1],z=p[b+2];A[C++]=R,A[C++]=P,A[C++]=P,A[C++]=z,A[C++]=z,A[C++]=R}}else{u=d.version;for(let p=0,b=0;p<y;p+=3){let C=p+0,R=p+1,P=p+2;A[b++]=C,A[b++]=R,A[b++]=R,A[b++]=P,A[b++]=P,A[b++]=C}}w.version=u;let S=r.get(_);S&&e.remove(S),r.set(_,w)}function f(_){let T=r.get(_);if(T){let d=_.index;d!==null&&T.version<d.version&&m(_)}else m(_);return r.get(_)}function x(){for(let _ in s){let T=s[_].deref();T!==void 0&&a(T)}}return{get:c,update:g,getWireframeAttribute:f,dispose:x}}function Tw(n,e,t){let i;function s(m){i=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function a(m,f){n.drawElements(i,f,r,m*o),t.update(f,i,1)}function c(m,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,m*o,x),t.update(f,i,x))}function g(m,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,m,0,x);let T=0;for(let d=0;d<x;d++)T+=f[d];t.update(T,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=g}function Aw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:yn("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Rw(n,e,t){let i=new WeakMap,s=new xi;function r(o,l,a){let c=o.morphTargetInfluences,g=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=g!==void 0?g.length:0,f=i.get(l);if(f===void 0||f.count!==m){let C=function(){p.dispose(),i.delete(l),l.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let x=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],v=0;x===!0&&(v=1),_===!0&&(v=2),T===!0&&(v=3);let w=l.attributes.position.count*v,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*A*4*m),p=new yu(S,w,A,m);p.type=cr,p.needsUpdate=!0;let b=v*4;for(let R=0;R<m;R++){let P=d[R],z=u[R],L=y[R],H=w*A*4*R;for(let F=0;F<P.count;F++){let k=F*b;x===!0&&(s.fromBufferAttribute(P,F),S[H+k+0]=s.x,S[H+k+1]=s.y,S[H+k+2]=s.z,S[H+k+3]=0),_===!0&&(s.fromBufferAttribute(z,F),S[H+k+4]=s.x,S[H+k+5]=s.y,S[H+k+6]=s.z,S[H+k+7]=0),T===!0&&(s.fromBufferAttribute(L,F),S[H+k+8]=s.x,S[H+k+9]=s.y,S[H+k+10]=s.z,S[H+k+11]=L.itemSize===4?s.w:1)}}f={count:m,texture:p,size:new Cn(w,A)},i.set(l,f),l.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let T=0;T<c.length;T++)x+=c[T];let _=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(n,"morphTargetBaseInfluence",_),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Cw(n,e,t,i,s){let r=new WeakMap;function o(c){let g=s.render.frame,m=c.geometry,f=e.get(c,m);if(r.get(f)!==g&&(e.update(f),r.set(f,g)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==g&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,g))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==g&&(x.update(),r.set(x,g))}return f}function l(){r=new WeakMap}function a(c){let g=c.target;g.removeEventListener("dispose",a),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:l}}var Iw={[Zp]:"LINEAR_TONE_MAPPING",[Kp]:"REINHARD_TONE_MAPPING",[jp]:"CINEON_TONE_MAPPING",[Qp]:"ACES_FILMIC_TONE_MAPPING",[tm]:"AGX_TONE_MAPPING",[nm]:"NEUTRAL_TONE_MAPPING",[em]:"CUSTOM_TONE_MAPPING"};function Pw(n,e,t,i,s,r){let o=new Us(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,g=new Ni;g.setAttribute("position",new Bi([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Bi([0,2,0,0,2,0],2));let m=new qf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new bt(g,m),x=new sd(-1,1,1,-1,0,1),_=null,T=null,d=!1,u,y=null,v=[],w=!1,A=performance.now();this.setSize=function(S,p){o.setSize(S,p),l!==null&&l.setSize(S,p),a!==null&&a.setSize(S,p);for(let b=0;b<v.length;b++){let C=v[b];C.setSize&&C.setSize(S,p)}},this.setEffects=function(S){v=S,w=v.length>0&&v[0].isRenderPass===!0;let p=o.width,b=o.height;v.length>0&&l===null&&(l=new Us(p,b,{type:Hr,depthBuffer:!1,stencilBuffer:!1}),a=new Us(p,b,{type:Hr,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&v.some(R=>R.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Po(p,b),r===!0&&(c.format=so,c.type=nl)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let R=0;R<v.length;R++){let P=v[R];P.setSize&&P.setSize(p,b),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,p){if(d||S.toneMapping===io&&v.length===0)return!1;if(y=p,p!==null){let b=p.width,C=p.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return w===!1&&S.setRenderTarget(o),u=S.toneMapping,S.toneMapping=io,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=u,d=!0;let p=performance.now(),b=(p-A)/1e3;A=p;let C=o,R=l;for(let P=0;P<v.length;P++){let z=v[P];z.enabled!==!1&&(z.render(S,R,C,b),z.needsSwap!==!1&&(C=R,R=R===l?a:l))}if(_!==S.outputColorSpace||T!==S.toneMapping){_=S.outputColorSpace,T=S.toneMapping,m.defines={},Vn.getTransfer(_)===ui&&(m.defines.SRGB_TRANSFER="");let P=Iw[T];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(y),S.render(f,x),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),g.dispose(),m.dispose()}}var fy=new Ns,dy=new Po(1,1),py=new Mu(1),my=new yu,gy=new Bf,xy=new wu,qx=[],Xx=[],Yx=new Float32Array(16),$x=new Float32Array(9),Jx=new Float32Array(4);function wc(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=qx[s];if(r===void 0&&(r=new Float32Array(s),qx[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function Qi(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function es(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function e0(n,e){let t=Xx[e];t===void 0&&(t=new Int32Array(e),Xx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Lw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qi(t,e))return;n.uniform2fv(this.addr,e),es(t,e)}}function Nw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qi(t,e))return;n.uniform3fv(this.addr,e),es(t,e)}}function Uw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qi(t,e))return;n.uniform4fv(this.addr,e),es(t,e)}}function Fw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),es(t,e)}else{if(Qi(t,i))return;Jx.set(i),n.uniformMatrix2fv(this.addr,!1,Jx),es(t,i)}}function Ow(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),es(t,e)}else{if(Qi(t,i))return;$x.set(i),n.uniformMatrix3fv(this.addr,!1,$x),es(t,i)}}function kw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),es(t,e)}else{if(Qi(t,i))return;Yx.set(i),n.uniformMatrix4fv(this.addr,!1,Yx),es(t,i)}}function zw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Bw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qi(t,e))return;n.uniform2iv(this.addr,e),es(t,e)}}function Hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qi(t,e))return;n.uniform3iv(this.addr,e),es(t,e)}}function Vw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qi(t,e))return;n.uniform4iv(this.addr,e),es(t,e)}}function Ww(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Gw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qi(t,e))return;n.uniform2uiv(this.addr,e),es(t,e)}}function qw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qi(t,e))return;n.uniform3uiv(this.addr,e),es(t,e)}}function Xw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qi(t,e))return;n.uniform4uiv(this.addr,e),es(t,e)}}function t0(n){return n.version===0&&(n.compareFunction=pm,n.needsUpdate=!0),n}function Yw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=t0(dy):r=fy,t.setTexture2D(e||r,s)}function $w(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gy,s)}function Jw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=t0(py):r=xy,t.setTextureCube(e||r,s)}function Zw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||my,s)}function Kw(n){switch(n){case 5126:return Lw;case 35664:return Dw;case 35665:return Nw;case 35666:return Uw;case 35674:return Fw;case 35675:return Ow;case 35676:return kw;case 5124:case 35670:return zw;case 35667:case 35671:return Bw;case 35668:case 35672:return Hw;case 35669:case 35673:return Vw;case 5125:return Ww;case 36294:return Gw;case 36295:return qw;case 36296:return Xw;case 35678:case 36198:case 36298:case 36306:case 35682:return Yw;case 35679:case 36299:case 36307:return $w;case 35680:case 36300:case 36308:case 36293:return Jw;case 36289:case 36303:case 36311:case 36292:return Zw}}function jw(n,e){n.uniform1fv(this.addr,e)}function Qw(n,e){let t=wc(e,this.size,2);n.uniform2fv(this.addr,t)}function eM(n,e){let t=wc(e,this.size,3);n.uniform3fv(this.addr,t)}function tM(n,e){let t=wc(e,this.size,4);n.uniform4fv(this.addr,t)}function nM(n,e){let t=wc(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function iM(n,e){let t=wc(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sM(n,e){let t=wc(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rM(n,e){n.uniform1iv(this.addr,e)}function oM(n,e){n.uniform2iv(this.addr,e)}function aM(n,e){n.uniform3iv(this.addr,e)}function lM(n,e){n.uniform4iv(this.addr,e)}function cM(n,e){n.uniform1uiv(this.addr,e)}function uM(n,e){n.uniform2uiv(this.addr,e)}function hM(n,e){n.uniform3uiv(this.addr,e)}function fM(n,e){n.uniform4uiv(this.addr,e)}function dM(n,e,t){let i=this.cache,s=e.length,r=e0(t,s);Qi(i,r)||(n.uniform1iv(this.addr,r),es(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=t0(dy):o=fy;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function pM(n,e,t){let i=this.cache,s=e.length,r=e0(t,s);Qi(i,r)||(n.uniform1iv(this.addr,r),es(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gy,r[o])}function mM(n,e,t){let i=this.cache,s=e.length,r=e0(t,s);Qi(i,r)||(n.uniform1iv(this.addr,r),es(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=t0(py):o=xy;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function gM(n,e,t){let i=this.cache,s=e.length,r=e0(t,s);Qi(i,r)||(n.uniform1iv(this.addr,r),es(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||my,r[o])}function xM(n){switch(n){case 5126:return jw;case 35664:return Qw;case 35665:return eM;case 35666:return tM;case 35674:return nM;case 35675:return iM;case 35676:return sM;case 5124:case 35670:return rM;case 35667:case 35671:return oM;case 35668:case 35672:return aM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return uM;case 36295:return hM;case 36296:return fM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return pM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}var Im=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Kw(t.type)}},Pm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xM(t.type)}},Lm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},Am=/(\w+)(\])?(\[|\.)?/g;function Zx(n,e){n.seq.push(e),n.map[e.id]=e}function yM(n,e,t){let i=n.name,s=i.length;for(Am.lastIndex=0;;){let r=Am.exec(i),o=Am.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Zx(t,c===void 0?new Im(l,n,e):new Pm(l,n,e));break}else{let m=t.map[l];m===void 0&&(m=new Lm(l),Zx(t,m)),t=m}}}var bc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);yM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=i[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Kx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var vM=37297,_M=0;function bM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var jx=new bn;function SM(n){Vn._getMatrix(jx,Vn.workingColorSpace,n);let e=`mat3( ${jx.elements.map(t=>t.toFixed(4))} )`;switch(Vn.getTransfer(n)){case gu:return[e,"LinearTransferOETF"];case ui:return[e,"sRGBTransferOETF"];default:return vn("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bM(n.getShaderSource(e),l)}else return r}function wM(n,e){let t=SM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var MM={[Zp]:"Linear",[Kp]:"Reinhard",[jp]:"Cineon",[Qp]:"ACESFilmic",[tm]:"AgX",[nm]:"Neutral",[em]:"Custom"};function EM(n,e){let t=MM[e];return t===void 0?(vn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jd=new fe;function TM(){Vn.getLuminanceCoefficients(Jd);let n=Jd.x.toFixed(4),e=Jd.y.toFixed(4),t=Jd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qu).join(`
`)}function RM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function CM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function qu(n){return n!==""}function ey(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ty(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dm(n){return n.replace(IM,PM)}function PM(n,e){let t=Pn[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dm(t)}var LM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ny(n){return n.replace(LM,DM)}function DM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function iy(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var NM={[Du]:"SHADOWMAP_TYPE_PCF",[xc]:"SHADOWMAP_TYPE_VSM"};function UM(n){return NM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var FM={[pa]:"ENVMAP_MODE_REFRACTION"};function OM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":FM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kM={[Jp]:"ENVMAP_BLENDING_MULTIPLY",[bx]:"ENVMAP_BLENDING_MIX",[Sx]:"ENVMAP_BLENDING_ADD"};function zM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":kM[n.combine]||"ENVMAP_BLENDING_NONE"}function BM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=UM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=OM(t),m=zM(t),f=AM(t),x=RM(r),_=s.createProgram(),T,d,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qu).join(`
`),T.length>0&&(T+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qu).join(`
`),d.length>0&&(d+=`
`)):(T=[iy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qu).join(`
`),d=[iy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==io?"#define TONE_MAPPING":"",t.toneMapping!==io?Pn.tonemapping_pars_fragment:"",t.toneMapping!==io?EM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pn.colorspace_pars_fragment,wM("linearToOutputTexel",t.outputColorSpace),TM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qu).join(`
`)),o=Dm(o),o=ey(o,t),o=ty(o,t),l=Dm(l),l=ey(l,t),l=ty(l,t),o=ny(o),l=ny(l),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,d=["#define varying in",t.glslVersion===mm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=u+T+o,v=u+d+l,w=Kx(s,s.VERTEX_SHADER,y),A=Kx(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(A)||"",H=P.trim(),F=z.trim(),k=L.trim(),M=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(M=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,A);else{let O=Qx(s,w,"vertex"),U=Qx(s,A,"fragment");yn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+O+`
`+U)}else H!==""?vn("WebGLProgram: Program Info Log:",H):(F===""||k==="")&&(V=!1);V&&(R.diagnostics={runnable:M,programLog:H,vertexShader:{log:F,prefix:T},fragmentShader:{log:k,prefix:d}})}s.deleteShader(w),s.deleteShader(A),p=new bc(s,_),b=CM(s,_)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,vM)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_M++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}var HM=0,Nm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Um(e),t.set(e,i)),i}},Um=class{constructor(e){this.id=HM++,this.code=e,this.usedTimes=0}};function VM(n){return n===ma||n===Hu||n===Vu}function WM(n,e,t,i,s,r){let o=new vu,l=new Nm,a=new Set,c=[],g=new Map,m=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(p){return a.add(p),p===0?"uv":`uv${p}`}function _(p,b,C,R,P,z){let L=R.fog,H=P.geometry,F=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,M=e.get(p.envMap||F,k),V=f[p.type],O=i.precision;p.precision!==null&&(O=i.getMaxPrecision(p.precision),O!==p.precision&&vn("WebGLProgram.getParameters:",p.precision,"not supported, using",O,"instead."));let U=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,J=U!==void 0?U.length:0,le=0;H.morphAttributes.position!==void 0&&(le=1),H.morphAttributes.normal!==void 0&&(le=2),H.morphAttributes.color!==void 0&&(le=3);let Z,Y,de,ve;if(V){let xt=oo[V];Z=xt.vertexShader,Y=xt.fragmentShader}else{Z=p.vertexShader,Y=p.fragmentShader;let xt=l.getVertexShaderStage(p),fn=l.getFragmentShaderStage(p);l.update(p,xt,fn),de=xt.id,ve=fn.id}let De=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),Xe=P.isInstancedMesh===!0,pe=P.isBatchedMesh===!0,_e=!!p.map,j=!!p.matcap,xe=!!M,He=xe&&M.isPMREMTexture===!0,tt=!!p.aoMap,me=!!p.lightMap,je=!!p.bumpMap&&p.wireframe===!1,Ze=!!p.normalMap,Et=!!p.displacementMap,ke=!!p.emissiveMap,Le=!!p.metalnessMap,We=!!p.roughnessMap,Ge=p.anisotropy>0,X=p.clearcoat>0,ht=p.diffuseRoughness>0,Dt=p.dispersion>0,_t=p.retroreflectivity>0,Se=p.iridescence>0,h=p.sheen>0,ye=p.transmission>0,Ie=Ge&&!!p.anisotropyMap,D=X&&!!p.clearcoatMap,I=X&&!!p.clearcoatNormalMap,te=X&&!!p.clearcoatRoughnessMap,Ae=ht&&!!p.diffuseRoughnessMap,he=Se&&!!p.iridescenceMap,Re=Se&&!!p.iridescenceThicknessMap,Oe=h&&!!p.sheenColorMap,G=h&&!!p.sheenRoughnessMap,Ne=!!p.specularMap,Ke=!!p.specularColorMap,pt=!!p.specularIntensityMap,K=ye&&!!p.transmissionMap,Be=ye&&!!p.thicknessMap,nt=!!p.gradientMap,lt=!!p.alphaMap,wt=p.alphaTest>0,mt=!!p.alphaHash,Zt=!!p.extensions,et=io;p.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(et=n.toneMapping);let cn=He?M.isCompressedCubeTexture?M.image[0].mipmaps:M.mipmaps:null,Ft={shaderID:V,shaderType:p.type,shaderName:p.name,vertexShader:Z,fragmentShader:Y,defines:p.defines,customVertexShaderID:de,customFragmentShaderID:ve,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:O,batching:pe,batchingColor:pe&&P._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&P.instanceColor!==null,instancingMorph:Xe&&P.morphTexture!==null,outputColorSpace:De===null?n.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Vn.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:_e,matcap:j,envMap:xe,envMapMode:xe&&M.mapping,envMapPMREM:He,envMapMaxLod:He?cn.length-1:null,envMapSize:He?cn[0].width:null,aoMap:tt,lightMap:me,bumpMap:je,normalMap:Ze,displacementMap:Et,emissiveMap:ke,normalMapObjectSpace:Ze&&p.normalMapType===Ex,normalMapTangentSpace:Ze&&p.normalMapType===hm,packedNormalMap:Ze&&p.normalMapType===hm&&VM(p.normalMap.format),metalnessMap:Le,roughnessMap:We,anisotropy:Ge,anisotropyMap:Ie,clearcoat:X,clearcoatMap:D,clearcoatNormalMap:I,clearcoatRoughnessMap:te,diffuseRoughness:ht,diffuseRoughnessMap:Ae,dispersion:Dt,retroreflection:_t,iridescence:Se,iridescenceMap:he,iridescenceThicknessMap:Re,sheen:h,sheenColorMap:Oe,sheenRoughnessMap:G,specularMap:Ne,specularColorMap:Ke,specularIntensityMap:pt,transmission:ye,transmissionMap:K,thicknessMap:Be,gradientMap:nt,opaque:p.transparent===!1&&p.blending===yc&&p.alphaToCoverage===!1,alphaMap:lt,alphaTest:wt,alphaHash:mt,combine:p.combine,mapUv:_e&&x(p.map.channel),aoMapUv:tt&&x(p.aoMap.channel),lightMapUv:me&&x(p.lightMap.channel),bumpMapUv:je&&x(p.bumpMap.channel),normalMapUv:Ze&&x(p.normalMap.channel),displacementMapUv:Et&&x(p.displacementMap.channel),emissiveMapUv:ke&&x(p.emissiveMap.channel),metalnessMapUv:Le&&x(p.metalnessMap.channel),roughnessMapUv:We&&x(p.roughnessMap.channel),anisotropyMapUv:Ie&&x(p.anisotropyMap.channel),clearcoatMapUv:D&&x(p.clearcoatMap.channel),clearcoatNormalMapUv:I&&x(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&x(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&x(p.diffuseRoughnessMap.channel),iridescenceMapUv:he&&x(p.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&x(p.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&x(p.sheenColorMap.channel),sheenRoughnessMapUv:G&&x(p.sheenRoughnessMap.channel),specularMapUv:Ne&&x(p.specularMap.channel),specularColorMapUv:Ke&&x(p.specularColorMap.channel),specularIntensityMapUv:pt&&x(p.specularIntensityMap.channel),transmissionMapUv:K&&x(p.transmissionMap.channel),thicknessMapUv:Be&&x(p.thicknessMap.channel),alphaMapUv:lt&&x(p.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ze||Ge),vertexNormals:!!H.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&(_e||lt),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||H.attributes.normal===void 0&&Ze===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ne,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:le,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:et,decodeVideoTexture:_e&&p.map.isVideoTexture===!0&&Vn.getTransfer(p.map.colorSpace)===ui,decodeVideoTextureEmissive:ke&&p.emissiveMap.isVideoTexture===!0&&Vn.getTransfer(p.emissiveMap.colorSpace)===ui,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===no,flipSided:p.side===ds,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Zt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&p.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ft.vertexUv1s=a.has(1),Ft.vertexUv2s=a.has(2),Ft.vertexUv3s=a.has(3),a.clear(),Ft}function T(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)b.push(C),b.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(d(b,p),u(b,p)),b.push(p.customProgramCacheKey),b.join()}function d(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function u(p,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function y(p){let b=f[p.type],C;if(b){let R=oo[b];C=kx.clone(R.uniforms)}else C=p.uniforms;return C}function v(p,b){let C=g.get(b);return C!==void 0?++C.usedTimes:(C=new BM(n,b,p,s),c.push(C),g.set(b,C)),C}function w(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),g.delete(p.cacheKey),p.destroy()}}function A(p){l.remove(p)}function S(){l.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:y,acquireProgram:v,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:S}}function GM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,a){n.get(o)[l]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function qM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function sy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ry(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let x=0;return f.isInstancedMesh&&(x+=2),f.isSkinnedMesh&&(x+=1),x}function l(f,x,_,T,d,u){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:x,material:_,materialVariant:o(f),groupOrder:T,renderOrder:f.renderOrder,z:d,group:u},n[e]=y):(y.id=f.id,y.object=f,y.geometry=x,y.material=_,y.materialVariant=o(f),y.groupOrder=T,y.renderOrder=f.renderOrder,y.z=d,y.group=u),e++,y}function a(f,x,_,T,d,u,y){y.reversedDepth===!0&&(d=-d);let v=l(f,x,_,T,d,u);_.transmission>0?i.push(v):_.transparent===!0?s.push(v):t.push(v)}function c(f,x,_,T,d,u){let y=l(f,x,_,T,d,u);_.transmission>0?i.unshift(y):_.transparent===!0?s.unshift(y):t.unshift(y)}function g(f,x){t.length>1&&t.sort(f||qM),i.length>1&&i.sort(x||sy),s.length>1&&s.sort(x||sy)}function m(){for(let f=e,x=n.length;f<x;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:m,sort:g}}function XM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ry,n.set(i,[o])):s>=r.length?(o=new ry,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function YM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new fe,color:new ti};break;case"SpotLight":t={position:new fe,direction:new fe,color:new ti,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new fe,color:new ti,distance:0,decay:0};break;case"HemisphereLight":t={direction:new fe,skyColor:new ti,groundColor:new ti};break;case"RectAreaLight":t={color:new ti,position:new fe,halfWidth:new fe,halfHeight:new fe};break}return n[e.id]=t,t}}}function $M(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Cn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Cn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Cn,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var JM=0;function ZM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function KM(n){let e=new YM,t=$M(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new fe,r=new Tn,o=new Tn;function l(c){let g=0,m=0,f=0,x=0,_=0,T=0,d=0,u=0,y=0,v=0,w=0,A=0,S=0,p=0,b=0,C=0;c.sort(ZM);for(let P=0,z=c.length;P<z;P++){let L=c[P],H=L.color,F=L.intensity,k=L.distance,M=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ma?M=L.shadow.map.texture:M=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)g+=H.r*F,m+=H.g*F,f+=H.b*F;else if(L.isSunLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,U=t.get(L);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[_]=U,i.sunShadowMap[_]=M;let J=O.getViewportCount();for(let le=0;le<J;le++)i.sunShadowMatrix[T+le]=O.getMatrix(le),i.sunShadowCascade[T+le]=O._cascadeData[le];T+=J,_++}i.sun[x]=V,x++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,U=t.get(L);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=M,i.directionalShadowMatrix[d]=L.shadow.matrix,A++}i.directional[d]=V,d++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(H).multiplyScalar(F),V.distance=k,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[y]=V;let O=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,O.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[y]=O.matrix,L.castShadow){let U=t.get(L);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,i.spotShadow[y]=U,i.spotShadowMap[y]=M,p++}y++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(H).multiplyScalar(F),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=V,v++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let O=L.shadow,U=t.get(L);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,U.shadowCameraNear=O.camera.near,U.shadowCameraFar=O.camera.far,i.pointShadow[u]=U,i.pointShadowMap[u]=M,i.pointShadowMatrix[u]=L.shadow.matrix,S++}i.point[u]=V,u++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(F),V.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[w]=V,w++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Wt.LTC_FLOAT_1,i.rectAreaLTC2=Wt.LTC_FLOAT_2):(i.rectAreaLTC1=Wt.LTC_HALF_1,i.rectAreaLTC2=Wt.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=m,i.ambient[2]=f;let R=i.hash;(R.sunLength!==x||R.directionalLength!==d||R.pointLength!==u||R.spotLength!==y||R.rectAreaLength!==v||R.hemiLength!==w||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==p||R.numSpotMaps!==b)&&(i.sun.length=x,i.directional.length=d,i.spot.length=y,i.rectArea.length=v,i.point.length=u,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,R.sunLength=x,R.directionalLength=d,R.pointLength=u,R.spotLength=y,R.rectAreaLength=v,R.hemiLength=w,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=p,R.numSpotMaps=b,i.version=JM++)}function a(c,g){let m=0,f=0,x=0,_=0,T=0,d=0,u=g.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let w=c[y];if(w.isSunLight){let A=i.sun[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(u),m++}else if(w.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),f++}else if(w.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(u),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),_++}else if(w.isRectAreaLight){let A=i.rectArea[T];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(u),o.identity(),r.copy(w.matrixWorld),r.premultiply(u),o.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),T++}else if(w.isPointLight){let A=i.point[x];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(u),x++}else if(w.isHemisphereLight){let A=i.hemi[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(u),d++}}}return{setup:l,setupView:a,state:i}}function oy(n){let e=new KM(n),t=[],i=[],s=[];function r(m){g.camera=m,t.length=0,i.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):t.push(m)}function l(m){i.push(m)}function a(){e.setup(t),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){e.setupView(t,m)}let g={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:g,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function jM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new oy(n),e.set(s,[l])):r>=o.length?(l=new oy(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var QM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eE=`uniform sampler2D shadow_pass;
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
}`,tE=[new fe(1,0,0),new fe(-1,0,0),new fe(0,1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1)],nE=[new fe(0,-1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1),new fe(0,-1,0),new fe(0,-1,0)],ay=new Tn,Gu=new fe,Rm=new fe;function iE(n,e,t){let i=new Qa,s=new Cn,r=new Cn,o=new xi,l=new Xf,a=new Yf,c={},g=t.maxTextureSize,m={[da]:ds,[ds]:da,[no]:no},f=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Cn},radius:{value:4}},vertexShader:QM,fragmentShader:eE}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let _=new Ni;_.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new bt(_,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let u=this.type;this.render=function(S,p,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===ox&&(vn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Du);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),z=n.state;z.setBlending(el),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let L=u!==this.type;L&&p.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(F=>F.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,F=S.length;H<F;H++){let k=S[H],M=k.shadow;if(M===void 0){vn("WebGLShadowMap:",k,"has no shadow.");continue}if(M.autoUpdate===!1&&M.needsUpdate===!1)continue;s.copy(M.mapSize);let V=M.getFrameExtents();s.multiply(V),r.copy(M.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/V.x),s.x=r.x*V.x,M.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/V.y),s.y=r.y*V.y,M.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(M.camera._reversedDepth=O,M.map===null||L===!0){if(M.map!==null&&(M.map.depthTexture!==null&&(M.map.depthTexture.dispose(),M.map.depthTexture=null),M.map.dispose()),this.type===xc){if(k.isPointLight){vn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}M.map=new Us(s.x,s.y,{format:ma,type:Hr,minFilter:Di,magFilter:Di,generateMipmaps:!1}),M.map.texture.name=k.name+".shadowMap",M.map.depthTexture=new Po(s.x,s.y,cr),M.map.depthTexture.name=k.name+".shadowMapDepth",M.map.depthTexture.format=Qr,M.map.depthTexture.compareFunction=null,M.map.depthTexture.minFilter=vi,M.map.depthTexture.magFilter=vi}else k.isPointLight?(M.map=new Xu(s.x),M.map.depthTexture=new Mu(s.x,Br)):(M.map=new Us(s.x,s.y),M.map.depthTexture=new Po(s.x,s.y,Br)),M.map.depthTexture.name=k.name+".shadowMap",M.map.depthTexture.format=Qr,this.type===Du?(M.map.depthTexture.compareFunction=O?dm:fm,M.map.depthTexture.minFilter=Di,M.map.depthTexture.magFilter=Di):(M.map.depthTexture.compareFunction=null,M.map.depthTexture.minFilter=vi,M.map.depthTexture.magFilter=vi);M.camera.updateProjectionMatrix()}M.map.isWebGLCubeRenderTarget!==!0&&(M.map.width!==s.x||M.map.height!==s.y)&&M.map.setSize(s.x,s.y);let U=M.map.isWebGLCubeRenderTarget?6:M.getViewportCount();k.isPointLight!==!0&&M.updateMatrices(k,b);let J=(M.camera.layers.mask&4294967294)!==0?M.camera.layers:b.layers;for(let le=0;le<U;le++){let Z=M.getCamera(le);if(k.isPointLight){let Y=M.camera,de=M.matrix,ve=k.distance||Y.far;ve!==Y.far&&(Y.far=ve,Y.updateProjectionMatrix()),Gu.setFromMatrixPosition(k.matrixWorld),Y.position.copy(Gu),Rm.copy(Y.position),Rm.add(tE[le]),Y.up.copy(nE[le]),Y.lookAt(Rm),Y.updateMatrixWorld(),de.makeTranslation(-Gu.x,-Gu.y,-Gu.z),ay.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),M._frustum.setFromProjectionMatrix(ay,Y.coordinateSystem,Y.reversedDepth)}if(M.map.isWebGLCubeRenderTarget)n.setRenderTarget(M.map,le),n.clear();else{le===0&&(n.setRenderTarget(M.map),n.clear());let Y=M.getViewport(le);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),z.viewport(o)}i=M.getFrustum(le),w(p,b,Z,k,J,this.type)}M.isPointLightShadow!==!0&&this.type===xc&&y(M,b),M.needsUpdate=!1}u=this.type,d.needsUpdate=!1,n.setRenderTarget(C,R,P)};function y(S,p){let b=e.update(T);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,x.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),S.mapPass===null?S.mapPass=new Us(s.x,s.y,{format:ma,type:Hr}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(p,null,b,f,T,null),x.uniforms.shadow_pass.value=S.mapPass.texture,x.uniforms.resolution.value.set(S.map.width,S.map.height),x.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(p,null,b,x,T,null)}function v(S,p,b,C){let R=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=b.isPointLight===!0?a:l,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let z=R.uuid,L=p.uuid,H=c[z];H===void 0&&(H={},c[z]=H);let F=H[L];F===void 0&&(F=R.clone(),H[L]=F,p.addEventListener("dispose",A)),R=F}if(R.visible=p.visible,R.wireframe=p.wireframe,C===xc?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:m[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=n.properties.get(R);z.light=b}return R}function w(S,p,b,C,R,P){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===xc)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let H=e.update(S),F=S.material;if(Array.isArray(F)){let k=H.groups;for(let M=0,V=k.length;M<V;M++){let O=k[M],U=F[O.materialIndex];if(U&&U.visible){let J=v(S,U,C,P);S.onBeforeShadow(n,S,p,b,H,J,O),n.renderBufferDirect(b,null,H,J,S,O),S.onAfterShadow(n,S,p,b,H,J,O)}}}else if(F.visible){let k=v(S,F,C,P);S.onBeforeShadow(n,S,p,b,H,k,null),n.renderBufferDirect(b,null,H,k,S,null),S.onAfterShadow(n,S,p,b,H,k,null)}}let L=S.children;for(let H=0,F=L.length;H<F;H++)w(L[H],p,b,C,R,P)}function A(S){S.target.removeEventListener("dispose",A);for(let b in c){let C=c[b],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function sE(n,e){function t(){let K=!1,Be=new xi,nt=null,lt=new xi(0,0,0,0);return{setMask:function(wt){nt!==wt&&!K&&(n.colorMask(wt,wt,wt,wt),nt=wt)},setLocked:function(wt){K=wt},setClear:function(wt,mt,Zt,et,cn){cn===!0&&(wt*=et,mt*=et,Zt*=et),Be.set(wt,mt,Zt,et),lt.equals(Be)===!1&&(n.clearColor(wt,mt,Zt,et),lt.copy(Be))},reset:function(){K=!1,nt=null,lt.set(-1,0,0,0)}}}function i(){let K=!1,Be=!1,nt=null,lt=null,wt=null;return{setReversed:function(mt){if(Be!==mt){let Zt=e.get("EXT_clip_control");mt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Be=mt;let et=wt;wt=null,this.setClear(et)}},getReversed:function(){return Be},setTest:function(mt){mt?ne(n.DEPTH_TEST):Xe(n.DEPTH_TEST)},setMask:function(mt){nt!==mt&&!K&&(n.depthMask(mt),nt=mt)},setFunc:function(mt){if(Be&&(mt=Fx[mt]),lt!==mt){switch(mt){case Rf:n.depthFunc(n.NEVER);break;case Cf:n.depthFunc(n.ALWAYS);break;case If:n.depthFunc(n.LESS);break;case cc:n.depthFunc(n.LEQUAL);break;case Pf:n.depthFunc(n.EQUAL);break;case Lf:n.depthFunc(n.GEQUAL);break;case Df:n.depthFunc(n.GREATER);break;case Nf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=mt}},setLocked:function(mt){K=mt},setClear:function(mt){wt!==mt&&(wt=mt,Be&&(mt=1-mt),n.clearDepth(mt))},reset:function(){K=!1,nt=null,lt=null,wt=null,Be=!1}}}function s(){let K=!1,Be=null,nt=null,lt=null,wt=null,mt=null,Zt=null,et=null,cn=null;return{setTest:function(Ft){K||(Ft?ne(n.STENCIL_TEST):Xe(n.STENCIL_TEST))},setMask:function(Ft){Be!==Ft&&!K&&(n.stencilMask(Ft),Be=Ft)},setFunc:function(Ft,xt,fn){(nt!==Ft||lt!==xt||wt!==fn)&&(n.stencilFunc(Ft,xt,fn),nt=Ft,lt=xt,wt=fn)},setOp:function(Ft,xt,fn){(mt!==Ft||Zt!==xt||et!==fn)&&(n.stencilOp(Ft,xt,fn),mt=Ft,Zt=xt,et=fn)},setLocked:function(Ft){K=Ft},setClear:function(Ft){cn!==Ft&&(n.clearStencil(Ft),cn=Ft)},reset:function(){K=!1,Be=null,nt=null,lt=null,wt=null,mt=null,Zt=null,et=null,cn=null}}}let r=new t,o=new i,l=new s,a={},c=new WeakMap,g={},m={},f={},x=new WeakMap,_=[],T=null,d=!1,u=null,y=null,v=null,w=null,A=null,S=null,p=null,b=new ti(0,0,0),C=0,R=!1,P=null,z=null,L=null,H=null,F=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,V=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),M=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),M=V>=2);let U=null,J={},le=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),Y=new xi().fromArray(le),de=new xi().fromArray(Z);function ve(K,Be,nt,lt){let wt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(K,mt),n.texParameteri(K,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(K,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<nt;Zt++)K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?n.texImage3D(Be,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(Be+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return mt}let De={};De[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ne(n.DEPTH_TEST),o.setFunc(cc),Ze(!1),Et(Wp),ne(n.CULL_FACE),me(el);function ne(K){g[K]!==!0&&(n.enable(K),g[K]=!0)}function Xe(K){g[K]!==!1&&(n.disable(K),g[K]=!1)}function pe(K,Be){return K===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===Be&&f[n.READ_FRAMEBUFFER]===Be?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Be),f[n.DRAW_FRAMEBUFFER]=Be,f[n.READ_FRAMEBUFFER]=Be,!0):f[K]===Be?!1:(n.bindFramebuffer(K,Be),f[K]=Be,!0)}function _e(K){return K===n.FRAMEBUFFER&&(K=n.DRAW_FRAMEBUFFER),f[K]||null}function j(K,Be){let nt=_,lt=!1;if(K){nt=x.get(Be),nt===void 0&&(nt=[],x.set(Be,nt));let wt=K.textures;if(nt.length!==wt.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Zt=wt.length;mt<Zt;mt++)nt[mt]=n.COLOR_ATTACHMENT0+mt;nt.length=wt.length,lt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,lt=!0);lt&&n.drawBuffers(nt)}function xe(K){return T!==K?(n.useProgram(K),T=K,!0):!1}let He={[tl]:n.FUNC_ADD,[ax]:n.FUNC_SUBTRACT,[lx]:n.FUNC_REVERSE_SUBTRACT};He[cx]=n.MIN,He[ux]=n.MAX;let tt={[Nu]:n.ZERO,[ld]:n.ONE,[cd]:n.SRC_COLOR,[Yp]:n.SRC_ALPHA,[gx]:n.SRC_ALPHA_SATURATE,[px]:n.DST_COLOR,[fx]:n.DST_ALPHA,[hx]:n.ONE_MINUS_SRC_COLOR,[$p]:n.ONE_MINUS_SRC_ALPHA,[mx]:n.ONE_MINUS_DST_COLOR,[dx]:n.ONE_MINUS_DST_ALPHA,[xx]:n.CONSTANT_COLOR,[yx]:n.ONE_MINUS_CONSTANT_COLOR,[vx]:n.CONSTANT_ALPHA,[_x]:n.ONE_MINUS_CONSTANT_ALPHA};function me(K,Be,nt,lt,wt,mt,Zt,et,cn,Ft){if(K===el){d===!0&&(Xe(n.BLEND),d=!1);return}if(d===!1&&(ne(n.BLEND),d=!0),K!==ad){if(K!==u||Ft!==R){if((y!==tl||A!==tl)&&(n.blendEquation(n.FUNC_ADD),y=tl,A=tl),Ft)switch(K){case yc:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gp:n.blendFunc(n.ONE,n.ONE);break;case qp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:yn("WebGLState: Invalid blending: ",K);break}else switch(K){case yc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gp:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qp:yn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xp:yn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yn("WebGLState: Invalid blending: ",K);break}v=null,w=null,S=null,p=null,b.set(0,0,0),C=0,u=K,R=Ft}return}wt=wt||Be,mt=mt||nt,Zt=Zt||lt,(Be!==y||wt!==A)&&(n.blendEquationSeparate(He[Be],He[wt]),y=Be,A=wt),(nt!==v||lt!==w||mt!==S||Zt!==p)&&(n.blendFuncSeparate(tt[nt],tt[lt],tt[mt],tt[Zt]),v=nt,w=lt,S=mt,p=Zt),(et.equals(b)===!1||cn!==C)&&(n.blendColor(et.r,et.g,et.b,cn),b.copy(et),C=cn),u=K,R=!1}function je(K,Be){K.side===no?Xe(n.CULL_FACE):ne(n.CULL_FACE);let nt=K.side===ds;Be&&(nt=!nt),Ze(nt),K.blending===yc&&K.transparent===!1?me(el):me(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let lt=K.stencilWrite;l.setTest(lt),lt&&(l.setMask(K.stencilWriteMask),l.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),l.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Le(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):Xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(K){P!==K&&(K?n.frontFace(n.CW):n.frontFace(n.CCW),P=K)}function Et(K){K!==sx?(ne(n.CULL_FACE),K!==z&&(K===Wp?n.cullFace(n.BACK):K===rx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xe(n.CULL_FACE),z=K}function ke(K){K!==L&&(M&&n.lineWidth(K),L=K)}function Le(K,Be,nt){K?(ne(n.POLYGON_OFFSET_FILL),(H!==Be||F!==nt)&&(H=Be,F=nt,o.getReversed()&&(Be=-Be,nt=-nt),n.polygonOffset(Be,nt))):Xe(n.POLYGON_OFFSET_FILL)}function We(K){K?ne(n.SCISSOR_TEST):Xe(n.SCISSOR_TEST)}function Ge(K){K===void 0&&(K=n.TEXTURE0+k-1),U!==K&&(n.activeTexture(K),U=K)}function X(K,Be,nt){nt===void 0&&(U===null?nt=n.TEXTURE0+k-1:nt=U);let lt=J[nt];lt===void 0&&(lt={type:void 0,texture:void 0},J[nt]=lt),(lt.type!==K||lt.texture!==Be)&&(U!==nt&&(n.activeTexture(nt),U=nt),n.bindTexture(K,Be||De[K]),lt.type=K,lt.texture=Be)}function ht(){let K=J[U];K!==void 0&&K.type!==void 0&&(n.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(K){yn("WebGLState:",K)}}function _t(){try{n.compressedTexImage3D(...arguments)}catch(K){yn("WebGLState:",K)}}function Se(){try{n.texSubImage2D(...arguments)}catch(K){yn("WebGLState:",K)}}function h(){try{n.texSubImage3D(...arguments)}catch(K){yn("WebGLState:",K)}}function ye(){try{n.compressedTexSubImage2D(...arguments)}catch(K){yn("WebGLState:",K)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(K){yn("WebGLState:",K)}}function D(){try{n.texStorage2D(...arguments)}catch(K){yn("WebGLState:",K)}}function I(){try{n.texStorage3D(...arguments)}catch(K){yn("WebGLState:",K)}}function te(){try{n.texImage2D(...arguments)}catch(K){yn("WebGLState:",K)}}function Ae(){try{n.texImage3D(...arguments)}catch(K){yn("WebGLState:",K)}}function he(K){return m[K]!==void 0?m[K]:n.getParameter(K)}function Re(K,Be){m[K]!==Be&&(n.pixelStorei(K,Be),m[K]=Be)}function Oe(K){Y.equals(K)===!1&&(n.scissor(K.x,K.y,K.z,K.w),Y.copy(K))}function G(K){de.equals(K)===!1&&(n.viewport(K.x,K.y,K.z,K.w),de.copy(K))}function Ne(K,Be){let nt=c.get(Be);nt===void 0&&(nt=new WeakMap,c.set(Be,nt));let lt=nt.get(K);lt===void 0&&(lt=n.getUniformBlockIndex(Be,K.name),n.uniformBlockBinding(Be,lt,lt),nt.set(K,lt))}function Ke(K,Be,nt){let wt=c.get(Be).get(K);a[wt]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,wt,nt),a[wt]=nt)}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),g={},m={},U=null,J={},f={},a={},x=new WeakMap,_=[],T=null,d=!1,u=null,y=null,v=null,w=null,A=null,S=null,p=null,b=new ti(0,0,0),C=0,R=!1,P=null,z=null,L=null,H=null,F=null,Y.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:ne,disable:Xe,bindFramebuffer:pe,getBoundFramebuffer:_e,drawBuffers:j,useProgram:xe,setBlending:me,setMaterial:je,setFlipSided:Ze,setCullFace:Et,setLineWidth:ke,setPolygonOffset:Le,setScissorTest:We,activeTexture:Ge,bindTexture:X,unbindTexture:ht,compressedTexImage2D:Dt,compressedTexImage3D:_t,texImage2D:te,texImage3D:Ae,pixelStorei:Re,getParameter:he,updateUBOMapping:Ne,uniformBlockBinding:Ke,texStorage2D:D,texStorage3D:I,texSubImage2D:Se,texSubImage3D:h,compressedTexSubImage2D:ye,compressedTexSubImage3D:Ie,scissor:Oe,viewport:G,reset:pt}}function rE(n,e,t,i,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Cn,g=new WeakMap,m=new Set,f,x=new WeakMap,_=new Set,T=new FinalizationRegistry(D=>_.delete(D)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(D,I){return d?new OffscreenCanvas(D,I):uc("canvas")}function y(D,I,te){let Ae=1,he=Ie(D);if((he.width>te||he.height>te)&&(Ae=te/Math.max(he.width,he.height)),Ae<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Re=Math.floor(Ae*he.width),Oe=Math.floor(Ae*he.height);f===void 0&&(f=u(Re,Oe));let G=I?u(Re,Oe):f;return G.width=Re,G.height=Oe,G.getContext("2d").drawImage(D,0,0,Re,Oe),vn("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Re+"x"+Oe+")."),G}else return"data"in D&&vn("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),D;return D}function v(D){return D.type===cr&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function w(D){n.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(D,I,te,Ae,he,Re=!1){if(D!==null){if(n[D]!==void 0)return n[D];vn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Oe;Ae&&(Oe=e.get("EXT_texture_norm16"),Oe||vn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=I;if(I===n.RED&&(te===n.FLOAT&&(G=n.R32F),te===n.HALF_FLOAT&&(G=n.R16F),te===n.UNSIGNED_BYTE&&(G=n.R8),te===n.UNSIGNED_SHORT&&Oe&&(G=Oe.R16_EXT),te===n.SHORT&&Oe&&(G=Oe.R16_SNORM_EXT)),I===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(G=n.R8UI),te===n.UNSIGNED_SHORT&&(G=n.R16UI),te===n.UNSIGNED_INT&&(G=n.R32UI),te===n.BYTE&&(G=n.R8I),te===n.SHORT&&(G=n.R16I),te===n.INT&&(G=n.R32I)),I===n.RG&&(te===n.FLOAT&&(G=n.RG32F),te===n.HALF_FLOAT&&(G=n.RG16F),te===n.UNSIGNED_BYTE&&(G=n.RG8),te===n.UNSIGNED_SHORT&&Oe&&(G=Oe.RG16_EXT),te===n.SHORT&&Oe&&(G=Oe.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(G=n.RG8UI),te===n.UNSIGNED_SHORT&&(G=n.RG16UI),te===n.UNSIGNED_INT&&(G=n.RG32UI),te===n.BYTE&&(G=n.RG8I),te===n.SHORT&&(G=n.RG16I),te===n.INT&&(G=n.RG32I)),I===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(G=n.RGB8UI),te===n.UNSIGNED_SHORT&&(G=n.RGB16UI),te===n.UNSIGNED_INT&&(G=n.RGB32UI),te===n.BYTE&&(G=n.RGB8I),te===n.SHORT&&(G=n.RGB16I),te===n.INT&&(G=n.RGB32I)),I===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),te===n.UNSIGNED_INT&&(G=n.RGBA32UI),te===n.BYTE&&(G=n.RGBA8I),te===n.SHORT&&(G=n.RGBA16I),te===n.INT&&(G=n.RGBA32I)),I===n.RGB&&(te===n.UNSIGNED_SHORT&&Oe&&(G=Oe.RGB16_EXT),te===n.SHORT&&Oe&&(G=Oe.RGB16_SNORM_EXT),te===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),te===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),I===n.RGBA){let Ne=Re?gu:Vn.getTransfer(he);te===n.FLOAT&&(G=n.RGBA32F),te===n.HALF_FLOAT&&(G=n.RGBA16F),te===n.UNSIGNED_BYTE&&(G=Ne===ui?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT&&Oe&&(G=Oe.RGBA16_EXT),te===n.SHORT&&Oe&&(G=Oe.RGBA16_SNORM_EXT),te===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function p(D,I){let te;return D?I===null||I===Br||I===nl?te=n.DEPTH24_STENCIL8:I===cr?te=n.DEPTH32F_STENCIL8:I===vc&&(te=n.DEPTH24_STENCIL8,vn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Br||I===nl?te=n.DEPTH_COMPONENT24:I===cr?te=n.DEPTH_COMPONENT32F:I===vc&&(te=n.DEPTH_COMPONENT16),te}function b(D,I){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==vi&&D.minFilter!==Di?Math.log2(Math.max(I.width,I.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?I.mipmaps.length:1}function C(D){let I=new WeakRef(D);i.get(D).__ref=I,_.add(I),T.register(D,I,I)}function R(D){let I=i.get(D).__ref;I!==void 0&&(_.delete(I),T.unregister(I))}function P(D){L(D.target)}function z(D){H(D.target)}function L(D){D.removeEventListener("dispose",P),R(D),k(D),D.isVideoTexture&&g.delete(D),D.isHTMLTexture&&m.delete(D)}function H(D){D.removeEventListener("dispose",z),R(D),V(D)}function F(){for(let D of _){let I=D.deref();I!==void 0&&(I.isRenderTarget===!0?H(I):L(I))}_.clear(),m.clear()}function k(D){let I=i.get(D);if(I.__webglInit===void 0)return;let te=D.source,Ae=x.get(te);if(Ae){let he=Ae[I.__cacheKey];he.usedTimes--,he.usedTimes===0&&M(D),Object.keys(Ae).length===0&&x.delete(te)}i.remove(D)}function M(D){let I=i.get(D);n.deleteTexture(I.__webglTexture);let te=D.source,Ae=x.get(te);delete Ae[I.__cacheKey],o.memory.textures--}function V(D){let I=i.get(D);I.__depthDisposeCallback&&I.__depthDisposeCallback();let te=D.depthTexture;if(te&&te.renderTarget===D&&L(te),D.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(I.__webglFramebuffer[he]))for(let Re=0;Re<I.__webglFramebuffer[he].length;Re++)n.deleteFramebuffer(I.__webglFramebuffer[he][Re]);else n.deleteFramebuffer(I.__webglFramebuffer[he]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[he])}else{if(Array.isArray(I.__webglFramebuffer))for(let he=0;he<I.__webglFramebuffer.length;he++)n.deleteFramebuffer(I.__webglFramebuffer[he]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let he=0;he<I.__webglColorRenderbuffer.length;he++)I.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[he]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Ae=D.textures;for(let he=0,Re=Ae.length;he<Re;he++){let Oe=i.get(Ae[he]);Oe.__webglTexture&&(n.deleteTexture(Oe.__webglTexture),o.memory.textures--),i.remove(Ae[he])}i.remove(D)}let O=0;function U(){O=0}function J(){return O}function le(D){O=D}function Z(){let D=O;return D>=s.maxTextures&&vn("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,D}function Y(D){let I=[];return I.push(D.wrapS),I.push(D.wrapT),I.push(D.wrapR||0),I.push(D.magFilter),I.push(D.minFilter),I.push(D.anisotropy),I.push(D.internalFormat),I.push(D.format),I.push(D.type),I.push(D.generateMipmaps),I.push(D.mipmapsAutoUpdate),I.push(D.premultiplyAlpha),I.push(D.flipY),I.push(D.unpackAlignment),I.push(D.colorSpace),I.join()}function de(D,I){let te=i.get(D);if(D.isVideoTexture&&h(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&te.__version!==D.version){let Ae=D.image;if(Ae===null)vn("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)vn("WebGLRenderer: Texture marked for update but image is incomplete");else{me(te,D,I);return}}else D.isExternalTexture&&(te.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+I)}function ve(D,I){let te=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&te.__version!==D.version){me(te,D,I);return}else D.isExternalTexture&&(te.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+I)}function De(D,I){let te=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&te.__version!==D.version){me(te,D,I);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+I)}function ne(D,I){let te=i.get(D);if(D.version>0&&te.__version!==D.version){je(te,D,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+I)}let Xe={[la]:n.REPEAT,[Kr]:n.CLAMP_TO_EDGE,[Uf]:n.MIRRORED_REPEAT},pe={[vi]:n.NEAREST,[ud]:n.NEAREST_MIPMAP_NEAREST,[sm]:n.NEAREST_MIPMAP_LINEAR,[Di]:n.LINEAR,[wx]:n.LINEAR_MIPMAP_NEAREST,[Mr]:n.LINEAR_MIPMAP_LINEAR},_e={[Ax]:n.NEVER,[pm]:n.ALWAYS,[Rx]:n.LESS,[fm]:n.LEQUAL,[Cx]:n.EQUAL,[dm]:n.GEQUAL,[Ix]:n.GREATER,[Px]:n.NOTEQUAL};function j(D,I){let te=I.magFilter,Ae=I.minFilter;if(I.type===cr&&I.format!==Qr&&I.format!==so&&e.has("OES_texture_float_linear")===!1&&((te!==vi||Ae!==vi&&Ae!==ud)&&jr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=vi,Ae=Ae!==vi&&Ae!==Di&&I.mipmaps.length>0?ud:vi),n.texParameteri(D,n.TEXTURE_WRAP_S,Xe[I.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Xe[I.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Xe[I.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,pe[te]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,pe[Ae]),I.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,_e[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===vi||I.minFilter!==sm&&I.minFilter!==Mr||I.type===cr&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function xe(D,I){let te=!1;D.__webglInit===void 0&&(D.__webglInit=!0,I.addEventListener("dispose",P),C(I));let Ae=I.source,he=x.get(Ae);he===void 0&&(he={},x.set(Ae,he));let Re=Y(I);if(Re!==D.__cacheKey){he[Re]===void 0&&(he[Re]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,te=!0),he[Re].usedTimes++;let Oe=he[D.__cacheKey];Oe!==void 0&&(he[D.__cacheKey].usedTimes--,Oe.usedTimes===0&&M(I)),D.__cacheKey=Re,D.__webglTexture=he[Re].texture}return te}function He(D,I,te){return Math.floor(Math.floor(D/te)/I)}function tt(D,I,te,Ae){let Re=D.updateRanges;if(Re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,te,Ae,I.data);else{Re.sort((pt,K)=>pt.start-K.start);let Oe=0;for(let pt=1;pt<Re.length;pt++){let K=Re[Oe],Be=Re[pt],nt=K.start+K.count,lt=He(Be.start,I.width,4),wt=He(K.start,I.width,4);Be.start<=nt+1&&lt===wt&&He(Be.start+Be.count-1,I.width,4)===lt?K.count=Math.max(K.count,Be.start+Be.count-K.start):(++Oe,Re[Oe]=Be)}Re.length=Oe+1;let G=t.getParameter(n.UNPACK_ROW_LENGTH),Ne=t.getParameter(n.UNPACK_SKIP_PIXELS),Ke=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let pt=0,K=Re.length;pt<K;pt++){let Be=Re[pt],nt=Math.floor(Be.start/4),lt=Math.ceil(Be.count/4),wt=nt%I.width,mt=Math.floor(nt/I.width),Zt=lt,et=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),t.pixelStorei(n.UNPACK_SKIP_ROWS,mt),t.texSubImage2D(n.TEXTURE_2D,0,wt,mt,Zt,et,te,Ae,I.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,G),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ke)}}function me(D,I,te){let Ae=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Ae=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Ae=n.TEXTURE_3D);let he=xe(D,I),Re=I.source;t.bindTexture(Ae,D.__webglTexture,n.TEXTURE0+te);let Oe=i.get(Re);if(Re.version!==Oe.__version||he===!0){if(t.activeTexture(n.TEXTURE0+te),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let et=Vn.getPrimaries(Vn.workingColorSpace),cn=I.colorSpace===Do?null:Vn.getPrimaries(I.colorSpace),Ft=I.colorSpace===Do||et===cn?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let Ne=y(I.image,!1,s.maxTextureSize);Ne=ye(I,Ne);let Ke=r.convert(I.format,I.colorSpace),pt=r.convert(I.type),K=S(I.internalFormat,Ke,pt,I.normalized,I.colorSpace,I.isVideoTexture);j(Ae,I);let Be,nt=I.mipmaps,lt=I.isVideoTexture!==!0,wt=Oe.__version===void 0||he===!0,mt=Re.dataReady,Zt=b(I,Ne);if(I.isDepthTexture)K=p(I.format===so,I.type),wt&&(lt?t.texStorage2D(n.TEXTURE_2D,1,K,Ne.width,Ne.height):t.texImage2D(n.TEXTURE_2D,0,K,Ne.width,Ne.height,0,Ke,pt,null));else if(I.isDataTexture)if(nt.length>0){lt&&wt&&t.texStorage2D(n.TEXTURE_2D,Zt,K,nt[0].width,nt[0].height);for(let et=0,cn=nt.length;et<cn;et++)Be=nt[et],lt?mt&&t.texSubImage2D(n.TEXTURE_2D,et,0,0,Be.width,Be.height,Ke,pt,Be.data):t.texImage2D(n.TEXTURE_2D,et,K,Be.width,Be.height,0,Ke,pt,Be.data);I.generateMipmaps=!1}else lt?(wt&&t.texStorage2D(n.TEXTURE_2D,Zt,K,Ne.width,Ne.height),mt&&tt(I,Ne,Ke,pt)):t.texImage2D(n.TEXTURE_2D,0,K,Ne.width,Ne.height,0,Ke,pt,Ne.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){lt&&wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,K,nt[0].width,nt[0].height,Ne.depth);for(let et=0,cn=nt.length;et<cn;et++)if(Be=nt[et],I.format!==Fs)if(Ke!==null)if(lt){if(mt)if(I.layerUpdates.size>0){let Ft=bm(Be.width,Be.height,I.format,I.type);for(let xt of I.layerUpdates){let fn=Be.data.subarray(xt*Ft/Be.data.BYTES_PER_ELEMENT,(xt+1)*Ft/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,xt,Be.width,Be.height,1,Ke,fn)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Be.width,Be.height,Ne.depth,Ke,Be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,K,Be.width,Be.height,Ne.depth,0,Be.data,0,0);else vn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?mt&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Be.width,Be.height,Ne.depth,Ke,pt,Be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,et,K,Be.width,Be.height,Ne.depth,0,Ke,pt,Be.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{lt&&wt&&t.texStorage2D(n.TEXTURE_2D,Zt,K,nt[0].width,nt[0].height);for(let et=0,cn=nt.length;et<cn;et++)Be=nt[et],I.format!==Fs?Ke!==null?lt?mt&&t.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,Be.width,Be.height,Ke,Be.data):t.compressedTexImage2D(n.TEXTURE_2D,et,K,Be.width,Be.height,0,Be.data):vn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?mt&&t.texSubImage2D(n.TEXTURE_2D,et,0,0,Be.width,Be.height,Ke,pt,Be.data):t.texImage2D(n.TEXTURE_2D,et,K,Be.width,Be.height,0,Ke,pt,Be.data)}else if(I.isDataArrayTexture)if(lt){if(wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,K,Ne.width,Ne.height,Ne.depth),mt)if(I.layerUpdates.size>0){let et=bm(Ne.width,Ne.height,I.format,I.type);for(let cn of I.layerUpdates){let Ft=Ne.data.subarray(cn*et/Ne.data.BYTES_PER_ELEMENT,(cn+1)*et/Ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,cn,Ne.width,Ne.height,1,Ke,pt,Ft)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ne.width,Ne.height,Ne.depth,Ke,pt,Ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,K,Ne.width,Ne.height,Ne.depth,0,Ke,pt,Ne.data);else if(I.isData3DTexture)lt?(wt&&t.texStorage3D(n.TEXTURE_3D,Zt,K,Ne.width,Ne.height,Ne.depth),mt&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ne.width,Ne.height,Ne.depth,Ke,pt,Ne.data)):t.texImage3D(n.TEXTURE_3D,0,K,Ne.width,Ne.height,Ne.depth,0,Ke,pt,Ne.data);else if(I.isFramebufferTexture){if(wt)if(lt)t.texStorage2D(n.TEXTURE_2D,Zt,K,Ne.width,Ne.height);else{let et=Ne.width,cn=Ne.height;for(let Ft=0;Ft<Zt;Ft++)t.texImage2D(n.TEXTURE_2D,Ft,K,et,cn,0,Ke,pt,null),et>>=1,cn>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let et=n.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Ne.hasAttribute("drawable")||Ne.setAttribute("drawable",""),Ne.parentNode!==et){et.appendChild(Ne),m.add(I),et.onpaint=fn=>{let Sn=fn.changedElements;for(let Qt of m)Sn.includes(Qt.image)&&(Qt.needsUpdate=!0)},et.requestPaint();return}let cn;try{cn=et.getElementImageDefaultSize(Ne)}catch(fn){if(fn.name!=="InvalidStateError")throw fn;et.requestPaint();return}let Ft=Math.ceil(cn.width),xt=Math.ceil(cn.height);if(Ft===0||xt===0)return;(wt||D.__width!==Ft||D.__height!==xt)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,xt,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=Ft,D.__height=xt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Ne,{width:Ft,height:xt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(nt.length>0){if(lt&&wt){let et=Ie(nt[0]);t.texStorage2D(n.TEXTURE_2D,Zt,K,et.width,et.height)}for(let et=0,cn=nt.length;et<cn;et++)Be=nt[et],lt?mt&&t.texSubImage2D(n.TEXTURE_2D,et,0,0,Ke,pt,Be):t.texImage2D(n.TEXTURE_2D,et,K,Ke,pt,Be);I.generateMipmaps=!1}else if(lt){if(wt){let et=Ie(Ne);t.texStorage2D(n.TEXTURE_2D,Zt,K,et.width,et.height)}mt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ke,pt,Ne)}else t.texImage2D(n.TEXTURE_2D,0,K,Ke,pt,Ne);v(I)&&I.mipmapsAutoUpdate===!0&&w(Ae),Oe.__version=Re.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function je(D,I,te){if(I.image.length!==6)return;let Ae=xe(D,I),he=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+te);let Re=i.get(he);if(he.version!==Re.__version||Ae===!0){t.activeTexture(n.TEXTURE0+te);let Oe=Vn.getPrimaries(Vn.workingColorSpace),G=I.colorSpace===Do?null:Vn.getPrimaries(I.colorSpace),Ne=I.colorSpace===Do||Oe===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Ke=I.isCompressedTexture||I.image[0].isCompressedTexture,pt=I.image[0]&&I.image[0].isDataTexture,K=[];for(let xt=0;xt<6;xt++)!Ke&&!pt?K[xt]=y(I.image[xt],!0,s.maxCubemapSize):K[xt]=pt?I.image[xt].image:I.image[xt],K[xt]=ye(I,K[xt]);let Be=K[0],nt=r.convert(I.format,I.colorSpace),lt=r.convert(I.type),wt=S(I.internalFormat,nt,lt,I.normalized,I.colorSpace),mt=I.isVideoTexture!==!0,Zt=Re.__version===void 0||Ae===!0,et=he.dataReady,cn=b(I,Be);j(n.TEXTURE_CUBE_MAP,I);let Ft;if(I.isDepthTexture){if(wt=p(I.format===so,I.type),Zt)if(mt)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,wt,Be.width,Be.height);else for(let xt=0;xt<6;xt++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,wt,Be.width,Be.height,0,nt,lt,null)}else if(Ke){mt&&Zt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,cn,wt,Be.width,Be.height);for(let xt=0;xt<6;xt++){Ft=K[xt].mipmaps;for(let fn=0;fn<Ft.length;fn++){let Sn=Ft[fn];I.format!==Fs?nt!==null?mt?et&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn,0,0,Sn.width,Sn.height,nt,Sn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn,wt,Sn.width,Sn.height,0,Sn.data):vn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?et&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn,0,0,Sn.width,Sn.height,nt,lt,Sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn,wt,Sn.width,Sn.height,0,nt,lt,Sn.data)}}}else{if(Ft=I.mipmaps,mt&&Zt){Ft.length>0&&cn++;let xt=Ie(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,cn,wt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(pt){mt?et&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,K[xt].width,K[xt].height,nt,lt,K[xt].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,wt,K[xt].width,K[xt].height,0,nt,lt,K[xt].data);for(let fn=0;fn<Ft.length;fn++){let Qt=Ft[fn].image[xt].image;mt?et&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn+1,0,0,Qt.width,Qt.height,nt,lt,Qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn+1,wt,Qt.width,Qt.height,0,nt,lt,Qt.data)}}else{mt?et&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,nt,lt,K[xt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,wt,nt,lt,K[xt]);for(let fn=0;fn<Ft.length;fn++){let Sn=Ft[fn];mt?et&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn+1,0,0,nt,lt,Sn.image[xt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fn+1,wt,nt,lt,Sn.image[xt])}}}v(I)&&I.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),Re.__version=he.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function Ze(D,I,te,Ae,he,Re){let Oe=r.convert(te.format,te.colorSpace),G=r.convert(te.type),Ne=S(te.internalFormat,Oe,G,te.normalized,te.colorSpace),Ke=i.get(I),pt=i.get(te);if(pt.__renderTarget=I,!Ke.__hasExternalTextures){let K=Math.max(1,I.width>>Re),Be=Math.max(1,I.height>>Re);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Re,Ne,K,Be,I.depth,0,Oe,G,null):t.texImage2D(he,Re,Ne,K,Be,0,Oe,G,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Se(I)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,he,pt.__webglTexture,0,_t(I)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ae,he,pt.__webglTexture,Re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(D,I,te){if(n.bindRenderbuffer(n.RENDERBUFFER,D),I.depthBuffer){let Ae=I.depthTexture,he=Ae&&Ae.isDepthTexture?Ae.type:null,Re=p(I.stencilBuffer,he),Oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(I)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(I),Re,I.width,I.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(I),Re,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Re,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,D)}else{let Ae=I.textures;for(let he=0;he<Ae.length;he++){let Re=Ae[he],Oe=r.convert(Re.format,Re.colorSpace),G=r.convert(Re.type),Ne=S(Re.internalFormat,Oe,G,Re.normalized,Re.colorSpace);Se(I)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(I),Ne,I.width,I.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(I),Ne,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(D,I,te){let Ae=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(I.depthTexture);he.__renderTarget=I;let Re=Ae?I.depthTexture.image[0]:I.depthTexture.image;(!he.__webglTexture||Re.width!==I.width||Re.height!==I.height)&&(Re.width=I.width,Re.height=I.height,I.depthTexture.needsUpdate=!0),Ae?ne(I.depthTexture,0):de(I.depthTexture,0);let Oe=he.__webglTexture,G=_t(I),Ne=Ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+te:n.TEXTURE_2D,Ke=I.depthTexture.format===so?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===Qr)Se(I)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ke,Ne,Oe,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,Ke,Ne,Oe,0);else if(I.depthTexture.format===so)Se(I)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ke,Ne,Oe,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,Ke,Ne,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(D){let I=i.get(D),te=D.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==D.depthTexture){let Ae=D.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Ae){let he=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Ae.removeEventListener("dispose",he)};Ae.addEventListener("dispose",he),I.__depthDisposeCallback=he}I.__boundDepthTexture=Ae}if(D.depthTexture&&!I.__autoAllocateDepthBuffer)if(te)for(let Ae=0;Ae<6;Ae++)ke(I.__webglFramebuffer[Ae],D,Ae);else D.texture.mipmaps.length>0?ke(I.__webglFramebuffer[0],D,0):ke(I.__webglFramebuffer,D,0);else if(te){I.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Ae]),I.__webglDepthbuffer[Ae]===void 0)I.__webglDepthbuffer[Ae]=n.createRenderbuffer(),Et(I.__webglDepthbuffer[Ae],D,!1);else{let he=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=I.__webglDepthbuffer[Ae];n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Re)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),Et(I.__webglDepthbuffer,D,!1);else{let he=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(D,I,te){let Ae=i.get(D);I!==void 0&&Ze(Ae.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&Le(D)}function Ge(D){let I=D.texture,te=i.get(D),Ae=i.get(I);D.addEventListener("dispose",z),C(D);let he=D.textures,Re=D.isWebGLCubeRenderTarget===!0,Oe=he.length>1;if(Oe||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture()),Ae.__version=I.version,o.memory.textures++),Re){te.__webglFramebuffer=[];for(let G=0;G<6;G++)if(I.mipmaps.length>0){te.__webglFramebuffer[G]=[];for(let Ne=0;Ne<I.mipmaps.length;Ne++)te.__webglFramebuffer[G][Ne]=n.createFramebuffer()}else te.__webglFramebuffer[G]=n.createFramebuffer()}else{if(I.mipmaps.length>0){te.__webglFramebuffer=[];for(let G=0;G<I.mipmaps.length;G++)te.__webglFramebuffer[G]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let G=0,Ne=he.length;G<Ne;G++){let Ke=i.get(he[G]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Se(D)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let G=0;G<he.length;G++){let Ne=he[G];te.__webglColorRenderbuffer[G]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[G]);let Ke=r.convert(Ne.format,Ne.colorSpace),pt=r.convert(Ne.type),K=S(Ne.internalFormat,Ke,pt,Ne.normalized,Ne.colorSpace,D.isXRRenderTarget===!0),Be=_t(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,K,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,te.__webglColorRenderbuffer[G])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),Et(te.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Re){t.bindTexture(n.TEXTURE_CUBE_MAP,Ae.__webglTexture),j(n.TEXTURE_CUBE_MAP,I);for(let G=0;G<6;G++)if(I.mipmaps.length>0)for(let Ne=0;Ne<I.mipmaps.length;Ne++)Ze(te.__webglFramebuffer[G][Ne],D,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ne);else Ze(te.__webglFramebuffer[G],D,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);v(I)?w(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let G=0,Ne=he.length;G<Ne;G++){let Ke=he[G],pt=i.get(Ke),K=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,pt.__webglTexture),j(K,Ke),Ze(te.__webglFramebuffer,D,Ke,n.COLOR_ATTACHMENT0+G,K,0),v(Ke)&&w(K)}t.unbindTexture()}else{let G=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(G=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,Ae.__webglTexture),j(G,I),I.mipmaps.length>0)for(let Ne=0;Ne<I.mipmaps.length;Ne++)Ze(te.__webglFramebuffer[Ne],D,I,n.COLOR_ATTACHMENT0,G,Ne);else Ze(te.__webglFramebuffer,D,I,n.COLOR_ATTACHMENT0,G,0);v(I)?w(G):I.mipmaps.length>0&&n.texParameteri(G,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Le(D)}function X(D){let I=D.textures;for(let te=0,Ae=I.length;te<Ae;te++){let he=I[te];if(v(he)&&he.mipmapsAutoUpdate===!0){let Re=A(D),Oe=i.get(he).__webglTexture;t.bindTexture(Re,Oe),w(Re),t.unbindTexture()}}}let ht=[];function Dt(D){if(D.samples>0){if(Se(D)===!1){let I=D.textures,te=D.width,Ae=D.height,he=n.COLOR_BUFFER_BIT,Re=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(D),G=I.length>1;if(G)for(let Ke=0;Ke<I.length;Ke++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ke=0;Ke<I.length;Ke++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),G){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ke]);let pt=i.get(I[Ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,te,Ae,0,0,te,Ae,he,n.NEAREST),a===!0&&(ht.length=0,ht.push(n.COLOR_ATTACHMENT0+Ke),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ht.push(Re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),G)for(let Ke=0;Ke<I.length;Ke++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ke,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ke]);let pt=i.get(I[Ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ke,n.TEXTURE_2D,pt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&a){let I=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function _t(D){return Math.min(s.maxSamples,D.samples)}function Se(D){let I=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function h(D){let I=o.render.frame;g.get(D)!==I&&(g.set(D,I),D.update())}function ye(D,I){let te=D.colorSpace,Ae=D.format,he=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||te!==Ja&&te!==Do&&(Vn.getTransfer(te)===ui?(Ae!==Fs||he!==lr)&&vn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yn("WebGLTextures: Unsupported texture color space:",te)),I}function Ie(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=U,this.getTextureUnits=J,this.setTextureUnits=le,this.setTexture2D=de,this.setTexture2DArray=ve,this.setTexture3D=De,this.setTextureCube=ne,this.rebindTextures=We,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=Se,this.dispose=F}function oE(n,e){function t(i,s=Do){let r,o=Vn.getTransfer(s);if(i===lr)return n.UNSIGNED_BYTE;if(i===fd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===am)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rm)return n.BYTE;if(i===om)return n.SHORT;if(i===vc)return n.UNSIGNED_SHORT;if(i===hd)return n.INT;if(i===Br)return n.UNSIGNED_INT;if(i===cr)return n.FLOAT;if(i===Hr)return n.HALF_FLOAT;if(i===cm)return n.ALPHA;if(i===um)return n.RGB;if(i===Fs)return n.RGBA;if(i===Qr)return n.DEPTH_COMPONENT;if(i===so)return n.DEPTH_STENCIL;if(i===_c)return n.RED;if(i===pd)return n.RED_INTEGER;if(i===ma)return n.RG;if(i===md)return n.RG_INTEGER;if(i===gd)return n.RGBA_INTEGER;if(i===Ou||i===ku||i===zu||i===Bu)if(o===ui)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ou)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ku)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ou)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ku)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xd||i===yd||i===vd||i===_d)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_d)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bd||i===Sd||i===wd||i===Md||i===Ed||i===Hu||i===Td)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bd||i===Sd)return o===ui?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Md)return r.COMPRESSED_R11_EAC;if(i===Ed)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Hu)return r.COMPRESSED_RG11_EAC;if(i===Td)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ad||i===Rd||i===Cd||i===Id||i===Pd||i===Ld||i===Dd||i===Nd||i===Ud||i===Fd||i===Od||i===kd||i===zd||i===Bd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ad)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Id)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ld)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ud)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Od)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bd)return o===ui?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hd||i===Vd||i===Wd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Hd)return o===ui?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gd||i===qd||i===Vu||i===Xd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nl?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var aE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lE=`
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

}`,Fm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Eu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Hi({vertexShader:aE,fragmentShader:lE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new _i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Om=class extends eo{constructor(e,t){super();let i=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,g=null,m=null,f=null,x=null,_=null,T=typeof XRWebGLBinding<"u",d=new Fm,u={},y=t.getContextAttributes(),v=null,w=null,A=[],S=[],p=new Cn,b=null,C=null,R=new fs;R.viewport=new xi;let P=new fs;P.viewport=new xi;let z=[R,P],L=new rd,H=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let de=A[Y];return de===void 0&&(de=new dc,A[Y]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Y){let de=A[Y];return de===void 0&&(de=new dc,A[Y]=de),de.getGripSpace()},this.getHand=function(Y){let de=A[Y];return de===void 0&&(de=new dc,A[Y]=de),de.getHandSpace()};function k(Y){let de=S.indexOf(Y.inputSource);if(de===-1)return;let ve=A[de];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,c||o),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function M(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",M),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<A.length;Y++){let de=S[Y];de!==null&&(S[Y]=null,A[Y].disconnect(de))}H=null,F=null,d.reset();for(let Y in u)delete u[Y];if(e.setRenderTarget(v),x=null,f=null,m=null,s=null,w=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&vn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,i.isPresenting===!0&&vn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",M),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,De=null,ne=null;y.depth&&(ne=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=y.stencil?so:Qr,De=y.stencil?nl:Br);let Xe={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Us(f.textureWidth,f.textureHeight,{format:Fs,type:lr,depthTexture:new Po(f.textureWidth,f.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),w=new Us(x.framebufferWidth,x.framebufferHeight,{format:Fs,type:lr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function V(Y){for(let de=0;de<Y.removed.length;de++){let ve=Y.removed[de],De=S.indexOf(ve);De>=0&&(S[De]=null,A[De].disconnect(ve))}for(let de=0;de<Y.added.length;de++){let ve=Y.added[de],De=S.indexOf(ve);if(De===-1){for(let Xe=0;Xe<A.length;Xe++)if(Xe>=S.length){S.push(ve),De=Xe;break}else if(S[Xe]===null){S[Xe]=ve,De=Xe;break}if(De===-1)break}let ne=A[De];ne&&ne.connect(ve)}}function O(Y,de){de===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(de.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let de=Y.near,ve=Y.far;d.texture!==null&&(d.depthNear>0&&(de=d.depthNear),d.depthFar>0&&(ve=d.depthFar)),L.near=P.near=R.near=de,L.far=P.far=R.far=ve,(H!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),H=L.near,F=L.far),L.layers.mask=Y.layers.mask|6,R.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let De=Y.parent,ne=L.cameras;O(L,De);for(let Xe=0;Xe<ne.length;Xe++)O(ne[Xe],De);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),U(Y,L,De)};function U(Y,de,ve){ve===null?Y.matrix.copy(de.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(de.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(de.projectionMatrix),Y.projectionMatrixInverse.copy(de.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Of*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&x===null))return a},this.setFoveation=function(Y){a=Y,f!==null&&(f.fixedFoveation=Y),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(Y){return u[Y]};let J=null;function le(Y,de){if(g=de.getViewerPose(c||o),_=de,g!==null){let ve=g.views;x!==null&&(e.setRenderTargetFramebuffer(w,x.framebuffer),e.setRenderTarget(w));let De=!1;ve.length!==L.cameras.length&&(L.cameras.length=0,De=!0);for(let _e=0;_e<ve.length;_e++){let j=ve[_e],xe=null;if(x!==null)xe=x.getViewport(j);else{let tt=m.getViewSubImage(f,j);xe=tt.viewport,_e===0&&(e.setRenderTargetTextures(w,tt.colorTexture,tt.depthStencilTexture),e.setRenderTarget(w))}let He=z[_e];He===void 0&&(He=new fs,He.layers.enable(_e),He.viewport=new xi,z[_e]=He),He.matrix.fromArray(j.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(j.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(xe.x,xe.y,xe.width,xe.height),_e===0&&(L.matrix.copy(He.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),De===!0&&L.cameras.push(He)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){m=i.getBinding();let _e=m.getDepthInformation(ve[0]);_e&&_e.isValid&&_e.texture&&d.init(_e,s.renderState)}if(ne&&ne.includes("camera-access")&&T){e.state.unbindTexture(),m=i.getBinding();for(let _e=0;_e<ve.length;_e++){let j=ve[_e].camera;if(j){let xe=u[j];xe||(xe=new Eu,u[j]=xe);let He=m.getCameraImage(j);xe.sourceTexture=He}}}}for(let ve=0;ve<A.length;ve++){let De=S[ve],ne=A[ve];De!==null&&ne!==void 0&&ne.update(De,de,c||o)}J&&J(Y,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),_=null}let Z=new ly;Z.setAnimationLoop(le),this.setAnimationLoop=function(Y){J=Y},this.dispose=function(){}}},cE=new Tn,yy=new bn;yy.set(-1,0,0,0,1,0,0,0,1);function uE(n,e){function t(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function i(d,u){u.color.getRGB(d.fogColor.value,ym(n)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,y,v,w){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(d,u):u.isMeshLambertMaterial?(r(d,u),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(d,u),m(d,u)):u.isMeshPhongMaterial?(r(d,u),g(d,u),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(d,u),f(d,u),u.isMeshPhysicalMaterial&&x(d,u,w)):u.isMeshMatcapMaterial?(r(d,u),_(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),T(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(o(d,u),u.isLineDashedMaterial&&l(d,u)):u.isPointsMaterial?a(d,u,y,v):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,t(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===ds&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,t(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===ds&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,t(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,t(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let y=e.get(u),v=y.envMap,w=y.envMapRotation;v&&(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4(cE.makeRotationFromEuler(w)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(yy),d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,d.aoMapTransform))}function o(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform))}function l(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function a(d,u,y,v){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*y,d.scale.value=v*.5,u.map&&(d.map.value=u.map,t(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function g(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function m(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function f(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function x(d,u,y){d.ior.value=u.ior,u.diffuseRoughness>0&&(d.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ds&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.retroreflectivity>0&&(d.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,u){u.matcap&&(d.matcap.value=u.matcap)}function T(d,u){let y=e.get(u).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hE(n,e,t,i){let s={},r={};function o(y,v){let w=v.program;i.uniformBlockBinding(y,w,s[y.id])}function l(y,v){let w=s[y.id];w===void 0&&(_(y),w=a(y),s[y.id]=w,y.addEventListener("dispose",d));let A=v.program;i.updateUBOMapping(y,A);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function a(y){let v=n.createBuffer(),w=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],w=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,p=w.length;S<p;S++){let b=w[S];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)g(b[C],S,C,A);else g(b,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(y,v,w,A){if(f(y,v,w,A)===!0){let S=y.__offset,p=y.value;if(Array.isArray(p)){let b=0;for(let C=0;C<p.length;C++){let R=p[C],P=T(R,!0);m(R,y.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function m(y,v,w){typeof y=="number"||typeof y=="boolean"?v[w]=y:y.isMatrix3?(v[w]=y.elements[0],v[w+1]=y.elements[1],v[w+2]=y.elements[2],v[w+3]=0,v[w+4]=y.elements[3],v[w+5]=y.elements[4],v[w+6]=y.elements[5],v[w+7]=0,v[w+8]=y.elements[6],v[w+9]=y.elements[7],v[w+10]=y.elements[8],v[w+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-w),w):y.toArray(v,w)}function f(y,v,w,A){let S=y.value,p=v+"_"+w;if(Array.isArray(S)){A[p]===void 0&&(A[p]=[]);let b=A[p],C=!1;for(let R=0;R<S.length;R++)x(S[R],b,R)===!0&&(C=!0);return C}return x(S,A,p)}function x(y,v,w){if(v[w]===void 0)return typeof y=="number"||typeof y=="boolean"?v[w]=y:ArrayBuffer.isView(y)?v[w]=y.slice():v[w]=y.clone(),!0;{let A=v[w];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return v[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function _(y){let v=y.uniforms,w=0,A=16;for(let p=0,b=v.length;p<b;p++){let C=Array.isArray(v[p])?v[p]:[v[p]];for(let R=0,P=C.length;R<P;R++){let z=C[R],L=Array.isArray(z.value)?z.value:[z.value],H=Array.isArray(v[p])||Array.isArray(z.value),F=w;for(let M=0,V=L.length;M<V;M++){let O=L[M],U=T(O,H),J=w%A,le=J%U.boundary,Z=J+le;w+=le,Z!==0&&A-Z<U.storage&&(w+=A-Z),M===0&&(F=w),w+=U.storage}let k=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new k((w-F)/Float32Array.BYTES_PER_ELEMENT),z.__offset=F}}let S=w%A;return S>0&&(w+=A-S),y.__size=w,y.__cache={},this}function T(y,v){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?vn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):vn("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function d(y){let v=y.target;v.removeEventListener("dispose",d),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:u}}var fE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ro=null;function dE(){return ro===null&&(ro=new or(fE,16,16,ma,Hr),ro.name="DFG_LUT",ro.minFilter=Di,ro.magFilter=Di,ro.wrapS=Kr,ro.wrapT=Kr,ro.generateMipmaps=!1,ro.needsUpdate=!0),ro}var Qd=class{constructor(e={}){let{canvas:t=Dx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:x=lr}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;let T=x,d=new Set([gd,md,pd]),u=new Set([lr,Br,vc,nl,fd,dd]),y=new Uint32Array(4),v=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,p=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=io,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,z=null,L=null,H=null,F=null;this._outputColorSpace=rr;let k=0,M=0,V=null,O=-1,U=null,J=new xi,le=new xi,Z=null,Y=new ti(0),de=0,ve=t.width,De=t.height,ne=1,Xe=null,pe=null,_e=new xi(0,0,ve,De),j=new xi(0,0,ve,De),xe=!1,He=new Qa,tt=new Wf,me=!1,je=!1,Ze=new Tn,Et=new fe,ke=new xi,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function Ge(){return V===null?ne:1}let X=i;function ht(N,se){return t.getContext(N,se)}let Dt,_t,Se,h,ye,Ie,D,I,te,Ae,he,Re,Oe,G,Ne,Ke,pt,K,Be,nt,lt,wt,mt;try{let N={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",cn,!1),t.addEventListener("webglcontextrestored",Ft,!1),t.addEventListener("webglcontextcreationerror",xt,!1),X===null){let se="webgl2";if(X=ht(se,N),X===null)throw ht(se)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(N){throw t.removeEventListener("webglcontextlost",cn,!1),t.removeEventListener("webglcontextrestored",Ft,!1),t.removeEventListener("webglcontextcreationerror",xt,!1),yn("WebGLRenderer: "+N.message),N}function Zt(){Dt=new Mw(X),Dt.init(),lt=new oE(X,Dt),_t=new dw(X,Dt,e,lt),Se=new sE(X,Dt),_t.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),L=X.createFramebuffer(),H=X.createFramebuffer(),F=X.createFramebuffer(),h=new Aw(X),ye=new GM,Ie=new rE(X,Dt,Se,ye,_t,lt,h),D=new ww(R),I=new Tb(X),wt=new hw(X,I),te=new Ew(X,I,h,wt),Ae=new Cw(X,te,I,wt,h),K=new Rw(X,_t,Ie),Ne=new pw(ye),he=new WM(R,D,Dt,_t,wt,Ne),Re=new uE(R,ye),Oe=new XM,G=new jM(Dt),pt=new uw(R,D,Se,Ae,_,a),Ke=new iE(R,Ae,_t),mt=new hE(X,h,_t,Se),Be=new fw(X,Dt,h),nt=new Tw(X,Dt,h),h.programs=he.programs,R.capabilities=_t,R.extensions=Dt,R.properties=ye,R.renderLists=Oe,R.shadowMap=Ke,R.state=Se,R.info=h}T!==lr&&(C=new Pw(T,t.width,t.height,l,s,r));let et=new Om(R,X);this.xr=et,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let N=Dt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Dt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(N){N===void 0||N===ne||(ne=N,this.setSize(ve,De,!1))},this.getSize=function(N){return N.set(ve,De)},this.setSize=function(N,se,Ce=!0){if(et.isPresenting){vn("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=N,De=se,t.width=Math.floor(N*ne),t.height=Math.floor(se*ne),Ce===!0&&(t.style.width=N+"px",t.style.height=se+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,N,se)},this.getDrawingBufferSize=function(N){return N.set(ve*ne,De*ne).floor()},this.setDrawingBufferSize=function(N,se,Ce){ve=N,De=se,ne=Ce,t.width=Math.floor(N*Ce),t.height=Math.floor(se*Ce),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,N,se)},this.setEffects=function(N){if(T===lr){yn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let se=0;se<N.length;se++)if(N[se].isOutputPass===!0){vn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(J)},this.getViewport=function(N){return N.copy(_e)},this.setViewport=function(N,se,Ce,ae){N.isVector4?_e.set(N.x,N.y,N.z,N.w):_e.set(N,se,Ce,ae),Se.viewport(J.copy(_e).multiplyScalar(Ge()).round())},this.getScissor=function(N){return N.copy(j)},this.setScissor=function(N,se,Ce,ae){N.isVector4?j.set(N.x,N.y,N.z,N.w):j.set(N,se,Ce,ae),Se.scissor(le.copy(j).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(N){Se.setScissorTest(xe=N)},this.setOpaqueSort=function(N){Xe=N},this.setTransparentSort=function(N){pe=N},this.getClearColor=function(N){return N.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(N=!0,se=!0,Ce=!0){let ae=0;if(N){let Te=!1;if(V!==null){let Ue=V.texture.format;Te=d.has(Ue)}if(Te){let Ue=V.texture.type,Ut=u.has(Ue),vt=pt.getClearColor(),Pt=pt.getClearAlpha(),B=vt.r,ue=vt.g,re=vt.b;Ut?(y[0]=B,y[1]=ue,y[2]=re,y[3]=Pt,X.clearBufferuiv(X.COLOR,0,y)):(v[0]=B,v[1]=ue,v[2]=re,v[3]=Pt,X.clearBufferiv(X.COLOR,0,v))}else ae|=X.COLOR_BUFFER_BIT}se&&(ae|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ce&&(ae|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&X.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),z=N},this.dispose=function(){t.removeEventListener("webglcontextlost",cn,!1),t.removeEventListener("webglcontextrestored",Ft,!1),t.removeEventListener("webglcontextcreationerror",xt,!1),C!==null&&C.dispose(),pt.dispose(),Oe.dispose(),G.dispose(),Ie.dispose(),ye.dispose(),D.dispose(),Ae.dispose(),te.dispose(),wt.dispose(),mt.dispose(),he.dispose(),et.dispose(),et.removeEventListener("sessionstart",Je),et.removeEventListener("sessionend",At),Ct.stop()};function cn(N){N.preventDefault(),gm("WebGLRenderer: Context Lost."),P=!0}function Ft(){gm("WebGLRenderer: Context Restored."),P=!1;let N=h.autoReset,se=Ke.enabled,Ce=Ke.autoUpdate,ae=Ke.needsUpdate,Te=Ke.type;Zt(),h.autoReset=N,Ke.enabled=se,Ke.autoUpdate=Ce,Ke.needsUpdate=ae,Ke.type=Te}function xt(N){yn("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function fn(N){let se=N.target;se.removeEventListener("dispose",fn),Sn(se)}function Sn(N){Qt(N),ye.remove(N)}function Qt(N){let se=ye.get(N).programs;se!==void 0&&(se.forEach(function(Ce){he.releaseProgram(Ce)}),(N.isShaderMaterial||N.isNodeMaterial)&&he.releaseShaderCache(N))}this.renderBufferDirect=function(N,se,Ce,ae,Te,Ue){se===null&&(se=Le);let Ut=Te.isMesh&&Te.matrixWorld.determinantAffine()<0,vt=oi(N,se,Ce,ae,Te);Se.setMaterial(ae,Ut);let Pt=Ce.index,B=1;if(ae.wireframe===!0){if(Pt=te.getWireframeAttribute(Ce),Pt===void 0)return;B=2}let ue=Ce.drawRange,re=Ce.attributes.position,Ee=ue.start*B,ot=(ue.start+ue.count)*B;Ue!==null&&(Ee=Math.max(Ee,Ue.start*B),ot=Math.min(ot,(Ue.start+Ue.count)*B)),Pt!==null?(Ee=Math.max(Ee,0),ot=Math.min(ot,Pt.count)):re!=null&&(Ee=Math.max(Ee,0),ot=Math.min(ot,re.count));let Ye=ot-Ee;if(Ye<0||Ye===1/0)return;wt.setup(Te,ae,vt,Ce,Pt);let at,Nt=Be;if(Pt!==null&&(at=I.get(Pt),Nt=nt,Nt.setIndex(at)),Te.isMesh)ae.wireframe===!0?(Se.setLineWidth(ae.wireframeLinewidth*Ge()),Nt.setMode(X.LINES)):Nt.setMode(X.TRIANGLES);else if(Te.isLine){let Fe=ae.linewidth;Fe===void 0&&(Fe=1),Se.setLineWidth(Fe*Ge()),Te.isLineSegments?Nt.setMode(X.LINES):Te.isLineLoop?Nt.setMode(X.LINE_LOOP):Nt.setMode(X.LINE_STRIP)}else Te.isPoints?Nt.setMode(X.POINTS):Te.isSprite&&Nt.setMode(X.TRIANGLES);if(Te.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(Te._multiDrawStarts,Te._multiDrawCounts,Te._multiDrawCount);else{let Fe=Te._multiDrawStarts,ie=Te._multiDrawCounts,Ht=Te._multiDrawCount,ut=Pt?I.get(Pt).bytesPerElement:1,kt=ye.get(ae).currentProgram.getUniforms();for(let en=0;en<Ht;en++)kt.setValue(X,"_gl_DrawID",en),Nt.render(Fe[en]/ut,ie[en])}else if(Te.isInstancedMesh)Nt.renderInstances(Ee,Ye,Te.count);else if(Ce.isInstancedBufferGeometry){let Fe=Ce._maxInstanceCount!==void 0?Ce._maxInstanceCount:1/0,ie=Math.min(Ce.instanceCount,Fe);Nt.renderInstances(Ee,Ye,ie)}else Nt.render(Ee,Ye)};function ge(N,se,Ce,ae){z!==null&&N.isNodeMaterial&&z.setObject(ae,N),me===!0&&Ne.setState(N,Ce,!1),N.transparent===!0&&N.side===no&&N.forceSinglePass===!1?(N.side=ds,N.needsUpdate=!0,an(N,se,ae),N.side=da,N.needsUpdate=!0,an(N,se,ae),N.side=no):an(N,se,ae)}this.compile=function(N,se,Ce=null){Ce===null&&(Ce=N),z!==null&&z.renderStart(N,se,Ce),S=G.get(Ce),S.init(se),b.push(S),Ce.traverseVisible(function(Te){Te.isLight&&Te.layers.test(se.layers)&&(S.pushLight(Te),Te.castShadow&&S.pushShadow(Te))}),N!==Ce&&N.traverseVisible(function(Te){Te.isLight&&Te.layers.test(se.layers)&&(S.pushLight(Te),Te.castShadow&&S.pushShadow(Te))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),je=this.localClippingEnabled,me=Ne.init(this.clippingPlanes,je),me===!0&&Ne.setGlobalState(this.clippingPlanes,se),z!==null&&Ke.render(S.state.shadowsArray,Ce,se);let ae=new Set;return N.traverse(function(Te){if(!(Te.isMesh||Te.isPoints||Te.isLine||Te.isSprite))return;let Ue=Te.material;if(Ue)if(Array.isArray(Ue))for(let Ut=0;Ut<Ue.length;Ut++){let vt=Ue[Ut];ge(vt,Ce,se,Te),ae.add(vt)}else ge(Ue,Ce,se,Te),ae.add(Ue)}),S=b.pop(),z!==null&&z.renderEnd(),ae},this.compileAsync=function(N,se,Ce=null){let ae=this.compile(N,se,Ce);return new Promise(Te=>{function Ue(){if(ae.forEach(function(Ut){let Pt=ye.get(Ut).currentProgram;(Pt===void 0||Pt.isReady())&&ae.delete(Ut)}),ae.size===0){Te(N);return}setTimeout(Ue,10)}Dt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let qe=null;function Pe(N){qe&&qe(N)}function Je(){Ct.stop()}function At(){Ct.start()}let Ct=new ly;Ct.setAnimationLoop(Pe),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(N){qe=N,et.setAnimationLoop(N),N===null?Ct.stop():Ct.start()},et.addEventListener("sessionstart",Je),et.addEventListener("sessionend",At),this.render=function(N,se){if(se!==void 0&&se.isCamera!==!0){yn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;z!==null&&z.renderStart(N,se);let Ce=et.enabled===!0&&et.isPresenting===!0,ae=C!==null&&(V===null||Ce)&&C.begin(R,V);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(se),se=et.getCamera()),N.isScene===!0&&N.onBeforeRender(R,N,se,V),S=G.get(N,b.length),S.init(se),S.state.textureUnits=Ie.getTextureUnits(),b.push(S),Ze.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),se.isArrayCamera?tt.setFromArrayCamera(se):He.setFromProjectionMatrix(Ze,Sr,se.reversedDepth),je=this.localClippingEnabled,me=Ne.init(this.clippingPlanes,je),A=Oe.get(N,p.length),A.init(),p.push(A),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Ut=R.xr.getDepthSensingMesh();Ut!==null&&rt(Ut,se,-1/0,R.sortObjects)}rt(N,se,0,R.sortObjects),A.finish(),z!==null&&z.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(Xe,pe),We=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,We&&pt.addToRenderList(A,N),this.info.autoReset===!0&&this.info.reset(),me===!0&&Ne.beginShadows();let Te=S.state.shadowsArray;if(Ke.render(Te,N,se),me===!0&&Ne.endShadows(),(ae&&C.hasRenderPass())===!1){let Ut=A.opaque,vt=A.transmissive;if(S.setupLights(),se.isArrayCamera){let Pt=se.cameras;if(vt.length>0)for(let B=0,ue=Pt.length;B<ue;B++){let re=Pt[B];un(Ut,vt,N,re)}We&&pt.render(N);for(let B=0,ue=Pt.length;B<ue;B++){let re=Pt[B];yt(A,N,re,re.viewport)}}else vt.length>0&&un(Ut,vt,N,se),We&&pt.render(N),yt(A,N,se)}V!==null&&M===0&&(Ie.updateMultisampleRenderTarget(V),Ie.updateRenderTargetMipmap(V)),ae&&C.end(R),N.isScene===!0&&N.onAfterRender(R,N,se),wt.resetDefaultState(),O=-1,U=null,b.pop(),b.length>0?(S=b[b.length-1],Ie.setTextureUnits(S.state.textureUnits),me===!0&&Ne.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,z!==null&&z.renderEnd()};function rt(N,se,Ce,ae){if(N.visible===!1)return;if(N.layers.test(se.layers)){if(N.isGroup)Ce=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(se);else if(N.isLight)S.pushLight(N),N.castShadow&&S.pushShadow(N);else if(N.isSprite){let Ut=se.isArrayCamera?tt:He;if(!N.frustumCulled||N.intersectsFrustum(Ut)){ae&&ke.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Ze);let vt=Ae.update(N),Pt=N.material;Pt.visible&&A.push(N,vt,Pt,Ce,ke.z,null,se)}}else if(N.isMesh||N.isLine||N.isPoints){let Ut=se.isArrayCamera?tt:He;if(!N.frustumCulled||N.intersectsFrustum(Ut)){let vt=Ae.update(N),Pt=N.material;if(ae&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ke.copy(N.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),ke.copy(vt.boundingSphere.center)),ke.applyMatrix4(N.matrixWorld).applyMatrix4(Ze)),Array.isArray(Pt)){let B=vt.groups;for(let ue=0,re=B.length;ue<re;ue++){let Ee=B[ue],ot=Pt[Ee.materialIndex];ot&&ot.visible&&A.push(N,vt,ot,Ce,ke.z,Ee,se)}}else Pt.visible&&A.push(N,vt,Pt,Ce,ke.z,null,se)}}}let Ue=N.children;for(let Ut=0,vt=Ue.length;Ut<vt;Ut++)rt(Ue[Ut],se,Ce,ae)}function yt(N,se,Ce,ae){let{opaque:Te,transmissive:Ue,transparent:Ut}=N;S.setupLightsView(Ce),me===!0&&Ne.setGlobalState(R.clippingPlanes,Ce),ae&&Se.viewport(J.copy(ae)),Te.length>0&&qt(Te,se,Ce),Ue.length>0&&qt(Ue,se,Ce),Ut.length>0&&qt(Ut,se,Ce),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function un(N,se,Ce,ae){if((Ce.isScene===!0?Ce.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ae.id]===void 0){let Ee=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ae.id]=new Us(1,1,{generateMipmaps:!0,type:Ee?Hr:lr,minFilter:Mr,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vn.workingColorSpace})}let Ue=S.state.transmissionRenderTarget[ae.id],Ut=ae.viewport||J;Ue.setSize(Ut.z*R.transmissionResolutionScale,Ut.w*R.transmissionResolutionScale);let vt=R.getRenderTarget(),Pt=R.getActiveCubeFace(),B=R.getActiveMipmapLevel();R.setRenderTarget(Ue),R.getClearColor(Y),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),We&&pt.render(Ce);let ue=R.toneMapping;R.toneMapping=io;let re=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),S.setupLightsView(ae),me===!0&&Ne.setGlobalState(R.clippingPlanes,ae),qt(N,Ce,ae),Ie.updateMultisampleRenderTarget(Ue),Ie.updateRenderTargetMipmap(Ue),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let ot=0,Ye=se.length;ot<Ye;ot++){let at=se[ot],{object:Nt,geometry:Fe,material:ie,group:Ht}=at;if(ie.side===no&&Nt.layers.test(ae.layers)){let ut=ie.side;ie.side=ds,ie.needsUpdate=!0,gn(Nt,Ce,ae,Fe,ie,Ht),ie.side=ut,ie.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ie.updateMultisampleRenderTarget(Ue),Ie.updateRenderTargetMipmap(Ue))}R.setRenderTarget(vt,Pt,B),R.setClearColor(Y,de),re!==void 0&&(ae.viewport=re),R.toneMapping=ue}function qt(N,se,Ce){let ae=se.isScene===!0?se.overrideMaterial:null;for(let Te=0,Ue=N.length;Te<Ue;Te++){let Ut=N[Te],{object:vt,geometry:Pt,group:B}=Ut,ue=Ut.material;ue.allowOverride===!0&&ae!==null&&(ue=ae),vt.layers.test(Ce.layers)&&gn(vt,se,Ce,Pt,ue,B)}}function gn(N,se,Ce,ae,Te,Ue){z!==null&&Te.isNodeMaterial&&z.setObject(N,Te),N.onBeforeRender(R,se,Ce,ae,Te,Ue),N.modelViewMatrix.multiplyMatrices(Ce.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Te.onBeforeRender(R,se,Ce,ae,N,Ue),Te.transparent===!0&&Te.side===no&&Te.forceSinglePass===!1?(Te.side=ds,Te.needsUpdate=!0,R.renderBufferDirect(Ce,se,ae,Te,N,Ue),Te.side=da,Te.needsUpdate=!0,R.renderBufferDirect(Ce,se,ae,Te,N,Ue),Te.side=no):R.renderBufferDirect(Ce,se,ae,Te,N,Ue),N.onAfterRender(R,se,Ce,ae,Te,Ue)}function It(N){let se=0;for(let Ce of N)Ce.texture!==null&&se++;return se}function an(N,se,Ce){se.isScene!==!0&&(se=Le);let ae=ye.get(N),Te=S.state.lights,Ue=S.state.shadowsArray,Ut=Te.state.version,vt=he.getParameters(N,Te.state,Ue,se,Ce,S.state.lightProbeGridArray),Pt=he.getProgramCacheKey(vt),B=ae.programs;ae.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?se.environment:null,ae.fog=se.fog;let ue=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ae.envMap=D.get(N.envMap||ae.environment,ue),ae.envMapRotation=ae.environment!==null&&N.envMap===null?se.environmentRotation:N.envMapRotation,B===void 0&&(N.addEventListener("dispose",fn),B=new Map,ae.programs=B,ae.programVariants=new Map);let re=B.get(Pt);if(re!==void 0){if(ae.currentProgram===re&&ae.lightsStateVersion===Ut)return hi(N,vt),re}else vt.uniforms=he.getUniforms(N),z!==null&&N.isNodeMaterial&&z.build(N,Ce,vt),N.onBeforeCompile(vt,R),re=he.acquireProgram(vt,Pt),B.set(Pt,re),ae.uniforms=vt.uniforms;let Ee=ae.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ee.clippingPlanes=Ne.uniform),hi(N,vt),ae.needsLights=gi(N),ae.lightsStateVersion=Ut,ae.needsLights&&(Ee.ambientLightColor.value=Te.state.ambient,Ee.sunLights.value=Te.state.sun,Ee.sunLightShadows.value=Te.state.sunShadow,Ee.directionalLights.value=Te.state.directional,Ee.directionalLightShadows.value=Te.state.directionalShadow,Ee.spotLights.value=Te.state.spot,Ee.spotLightShadows.value=Te.state.spotShadow,Ee.rectAreaLights.value=Te.state.rectArea,Ee.ltc_1.value=Te.state.rectAreaLTC1,Ee.ltc_2.value=Te.state.rectAreaLTC2,Ee.pointLights.value=Te.state.point,Ee.pointLightShadows.value=Te.state.pointShadow,Ee.hemisphereLights.value=Te.state.hemi,Ee.sunShadowMatrix.value=Te.state.sunShadowMatrix,Ee.sunShadowCascade.value=Te.state.sunShadowCascade,Ee.directionalShadowMatrix.value=Te.state.directionalShadowMatrix,Ee.spotLightMatrix.value=Te.state.spotLightMatrix,Ee.spotLightMap.value=Te.state.spotLightMap,Ee.pointShadowMatrix.value=Te.state.pointShadowMatrix),ae.numLightProbeGrids=It(S.state.lightProbeGridArray),ae.currentProgram=re,ae.uniformsList=null,re}function sn(N,se,Ce,ae,Te){let Ue=ye.get(N),Ut=Ue.currentProgram.id+","+ae+","+Te,vt=Ue.programVariants.get(Ut);return vt===void 0?(vt=an(N,se,Ce),Ue.programVariants.set(Ut,vt)):(Ue.currentProgram=vt,Ue.uniformsList=null,Ue.outputColorSpace=ae,Ue.toneMapping=Te),vt}function Ot(N){if(N.uniformsList===null){let se=N.currentProgram.getUniforms();N.uniformsList=bc.seqWithValue(se.seq,N.uniforms)}return N.uniformsList}function hi(N,se){let Ce=ye.get(N);Ce.outputColorSpace=se.outputColorSpace,Ce.batching=se.batching,Ce.batchingColor=se.batchingColor,Ce.instancing=se.instancing,Ce.instancingColor=se.instancingColor,Ce.instancingMorph=se.instancingMorph,Ce.skinning=se.skinning,Ce.morphTargets=se.morphTargets,Ce.morphNormals=se.morphNormals,Ce.morphColors=se.morphColors,Ce.morphTargetsCount=se.morphTargetsCount,Ce.numClippingPlanes=se.numClippingPlanes,Ce.numIntersection=se.numClipIntersection,Ce.vertexAlphas=se.vertexAlphas,Ce.vertexTangents=se.vertexTangents,Ce.toneMapping=se.toneMapping}function oi(N,se,Ce,ae,Te){se.isScene!==!0&&(se=Le),Ie.resetTextureUnits();let Ue=se.fog,Ut=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?se.environment:null,vt=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Vn.workingColorSpace,Pt=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,B=D.get(ae.envMap||Ut,Pt),ue=ae.vertexColors===!0&&!!Ce.attributes.color&&Ce.attributes.color.itemSize===4,re=!!Ce.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ee=!!Ce.morphAttributes.position,ot=!!Ce.morphAttributes.normal,Ye=!!Ce.morphAttributes.color,at=io;ae.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(at=R.toneMapping);let Nt=Ce.morphAttributes.position||Ce.morphAttributes.normal||Ce.morphAttributes.color,Fe=Nt!==void 0?Nt.length:0,ie=ye.get(ae),Ht=S.state.lights;if(me===!0&&(je===!0||N!==U)){let q=N===U&&ae.id===O;Ne.setState(ae,N,q)}let ut=!1,kt=!1;ae.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==Ht.state.version||Te.isBatchedMesh&&ie.batching===!1||!Te.isBatchedMesh&&ie.batching===!0||Te.isBatchedMesh&&ie.batchingColor===!0&&Te._colorsTexture===null||Te.isBatchedMesh&&ie.batchingColor===!1&&Te._colorsTexture!==null||Te.isInstancedMesh&&ie.instancing===!1||!Te.isInstancedMesh&&ie.instancing===!0||Te.isSkinnedMesh&&ie.skinning===!1||!Te.isSkinnedMesh&&ie.skinning===!0||Te.isInstancedMesh&&ie.instancingColor===!0&&Te.instanceColor===null||Te.isInstancedMesh&&ie.instancingColor===!1&&Te.instanceColor!==null||Te.isInstancedMesh&&ie.instancingMorph===!0&&Te.morphTexture===null||Te.isInstancedMesh&&ie.instancingMorph===!1&&Te.morphTexture!==null||ie.envMap!==B||ae.fog===!0&&ie.fog!==Ue||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Ne.numPlanes||ie.numIntersection!==Ne.numIntersection)||ie.vertexAlphas!==ue||ie.vertexTangents!==re||ie.morphTargets!==Ee||ie.morphNormals!==ot||ie.morphColors!==Ye||ie.morphTargetsCount!==Fe||ie.numLightProbeGrids!==It(S.state.lightProbeGridArray)?ut=!0:(ie.outputColorSpace!==vt||ie.toneMapping!==at)&&(kt=!0):(ut=!0,ie.__version=ae.version);let en=ie.currentProgram;(ut===!0||kt===!0)&&(en=kt===!0?sn(ae,se,Te,vt,at):an(ae,se,Te),z&&ae.isNodeMaterial&&z.onUpdateProgram(ae,en,ie));let fi=!1,ai=!1,On=!1,$t=en.getUniforms(),xn=ie.uniforms;if(Se.useProgram(en.program)&&(fi=!0,ai=!0,On=!0),ae.id!==O&&(O=ae.id,ai=!0),fi||U!==N){Se.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),$t.setValue(X,"projectionMatrix",N.projectionMatrix),$t.setValue(X,"viewMatrix",N.matrixWorldInverse);let oe=$t.map.cameraPosition;oe!==void 0&&oe.setValue(X,Et.setFromMatrixPosition(N.matrixWorld)),_t.logarithmicDepthBuffer&&$t.setValue(X,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&$t.setValue(X,"isOrthographic",N.isOrthographicCamera===!0),U!==N&&(U=N,ai=!0,On=!0)}if(ie.needsLights&&(Ht.state.sunShadowMap.length>0&&$t.setValue(X,"sunShadowMap",Ht.state.sunShadowMap,Ie),Ht.state.directionalShadowMap.length>0&&$t.setValue(X,"directionalShadowMap",Ht.state.directionalShadowMap,Ie),Ht.state.spotShadowMap.length>0&&$t.setValue(X,"spotShadowMap",Ht.state.spotShadowMap,Ie),Ht.state.pointShadowMap.length>0&&$t.setValue(X,"pointShadowMap",Ht.state.pointShadowMap,Ie)),Te.isSkinnedMesh){$t.setOptional(X,Te,"bindMatrix"),$t.setOptional(X,Te,"bindMatrixInverse");let q=Te.skeleton;q&&(q.boneTexture===null&&q.computeBoneTexture(),$t.setValue(X,"boneTexture",q.boneTexture,Ie))}Te.isBatchedMesh&&($t.setOptional(X,Te,"batchingTexture"),$t.setValue(X,"batchingTexture",Te._matricesTexture,Ie),$t.setOptional(X,Te,"batchingIdTexture"),$t.setValue(X,"batchingIdTexture",Te._indirectTexture,Ie),$t.setOptional(X,Te,"batchingColorTexture"),Te._colorsTexture!==null&&$t.setValue(X,"batchingColorTexture",Te._colorsTexture,Ie));let Yn=Ce.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&K.update(Te,Ce,en),(ai||ie.receiveShadow!==Te.receiveShadow)&&(ie.receiveShadow=Te.receiveShadow,$t.setValue(X,"receiveShadow",Te.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&se.environment!==null&&(xn.envMapIntensity.value=se.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=dE()),ai){if($t.setValue(X,"toneMappingExposure",R.toneMappingExposure),ie.needsLights&&Xn(xn,On),Ue&&ae.fog===!0&&Re.refreshFogUniforms(xn,Ue),Re.refreshMaterialUniforms(xn,ae,ne,De,S.state.transmissionRenderTarget[N.id]),ie.needsLights&&ie.numLightProbeGrids>0){let q=w,oe=0;for(let ee of S.state.lightProbeGridArray)ee.texture!==null&&(q.textures[oe]=ee.texture,q.min[oe]=ee.boundingBox.min,q.max[oe]=ee.boundingBox.max,q.resolution[oe]=ee.resolution,q.intensity[oe]=ee.intensity,oe++);for(let ee in q)q[ee].length=oe;xn.probesSH.value=q.textures,xn.probesMin.value=q.min,xn.probesMax.value=q.max,xn.probesResolution.value=q.resolution,xn.probesIntensity.value=q.intensity}bc.upload(X,Ot(ie),xn,Ie)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(bc.upload(X,Ot(ie),xn,Ie),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&$t.setValue(X,"center",Te.center),$t.setValue(X,"modelViewMatrix",Te.modelViewMatrix),$t.setValue(X,"normalMatrix",Te.normalMatrix),$t.setValue(X,"modelMatrix",Te.matrixWorld),ae.uniformsGroups!==void 0){let q=ae.uniformsGroups;for(let oe=0,ee=q.length;oe<ee;oe++){let ce=q[oe];mt.update(ce,en),mt.bind(ce,en)}}return en}function Xn(N,se){N.ambientLightColor.needsUpdate=se,N.sunLights.needsUpdate=se,N.sunLightShadows.needsUpdate=se,N.directionalLights.needsUpdate=se,N.directionalLightShadows.needsUpdate=se,N.pointLights.needsUpdate=se,N.pointLightShadows.needsUpdate=se,N.spotLights.needsUpdate=se,N.spotLightShadows.needsUpdate=se,N.rectAreaLights.needsUpdate=se,N.hemisphereLights.needsUpdate=se}function gi(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(N,se,Ce){let ae=ye.get(N);ae.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),ye.get(N.texture).__webglTexture=se,ye.get(N.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:Ce,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,se){let Ce=ye.get(N);Ce.__webglFramebuffer=se,Ce.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(N,se=0,Ce=0){V=N,k=se,M=Ce;let ae=null,Te=!1,Ue=!1;if(N){let vt=ye.get(N);if(vt.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(X.FRAMEBUFFER,vt.__webglFramebuffer),J.copy(N.viewport),le.copy(N.scissor),Z=N.scissorTest,Se.viewport(J),Se.scissor(le),Se.setScissorTest(Z),O=-1;return}else if(vt.__webglFramebuffer===void 0)Ie.setupRenderTarget(N);else if(vt.__hasExternalTextures)Ie.rebindTextures(N,ye.get(N.texture).__webglTexture,ye.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ue=N.depthTexture;if(vt.__boundDepthTexture!==ue){if(ue!==null&&ye.has(ue)&&(N.width!==ue.image.width||N.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(N)}}let Pt=N.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Ue=!0);let B=ye.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(B[se])?ae=B[se][Ce]:ae=B[se],Te=!0):N.samples>0&&Ie.useMultisampledRTT(N)===!1?ae=ye.get(N).__webglMultisampledFramebuffer:Array.isArray(B)?ae=B[Ce]:ae=B,J.copy(N.viewport),le.copy(N.scissor),Z=N.scissorTest}else J.copy(_e).multiplyScalar(ne).round(),le.copy(j).multiplyScalar(ne).round(),Z=xe;if(Ce!==0&&(ae=L),Se.bindFramebuffer(X.FRAMEBUFFER,ae)&&Se.drawBuffers(N,ae),Se.viewport(J),Se.scissor(le),Se.setScissorTest(Z),Te){let vt=ye.get(N.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+se,vt.__webglTexture,Ce)}else if(Ue){let vt=se;for(let Pt=0;Pt<N.textures.length;Pt++){let B=ye.get(N.textures[Pt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Pt,B.__webglTexture,Ce,vt)}}else if(N!==null&&Ce!==0){let vt=ye.get(N.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,vt.__webglTexture,Ce)}O=-1};function In(N){let se=ye.get(N);return(se.__readFormat!==N.format||se.__readType!==N.type)&&(se.__readFormat=N.format,se.__readType=N.type,se.__formatReadable=_t.textureFormatReadable(N.format),se.__typeReadable=_t.textureTypeReadable(N.type)),se}this.readRenderTargetPixels=function(N,se,Ce,ae,Te,Ue,Ut,vt=0){if(!(N&&N.isWebGLRenderTarget)){yn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=ye.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let B=Se.getBoundFramebuffer(X.READ_FRAMEBUFFER);Se.bindFramebuffer(X.READ_FRAMEBUFFER,Pt);try{let ue=N.textures[vt],re=ue.format,Ee=ue.type;N.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+vt);let ot=In(ue);if(ot.__formatReadable===!1){yn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){yn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=N.width-ae&&Ce>=0&&Ce<=N.height-Te&&X.readPixels(se,Ce,ae,Te,lt.convert(re),lt.convert(Ee),Ue)}finally{Se.bindFramebuffer(X.READ_FRAMEBUFFER,B)}}},this.readRenderTargetPixelsAsync=async function(N,se,Ce,ae,Te,Ue,Ut,vt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=ye.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(se>=0&&se<=N.width-ae&&Ce>=0&&Ce<=N.height-Te){let B=Se.getBoundFramebuffer(X.READ_FRAMEBUFFER);Se.bindFramebuffer(X.READ_FRAMEBUFFER,Pt);let ue=N.textures[vt],re=ue.format,Ee=ue.type;N.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+vt);let ot=In(ue);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ye),X.bufferData(X.PIXEL_PACK_BUFFER,Ue.byteLength,X.STREAM_READ),X.readPixels(se,Ce,ae,Te,lt.convert(re),lt.convert(Ee),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(X.READ_FRAMEBUFFER,B);let at=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Ux(X,at,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ye),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ue),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Ye),X.deleteSync(at),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,se=null,Ce=0){let ae=Math.pow(2,-Ce),Te=Math.floor(N.image.width*ae),Ue=Math.floor(N.image.height*ae),Ut=se!==null?se.x:0,vt=se!==null?se.y:0;Ie.setTexture2D(N,0),Se.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,Ce,0,0,Ut,vt,Te,Ue),Se.unbindTexture()},this.copyTextureToTexture=function(N,se,Ce=null,ae=null,Te=0,Ue=0){let Ut,vt,Pt,B,ue,re,Ee,ot,Ye,at=N.isCompressedTexture?N.mipmaps[Ue]:N.image;if(Ce!==null)Ut=Ce.max.x-Ce.min.x,vt=Ce.max.y-Ce.min.y,Pt=Ce.isBox3?Ce.max.z-Ce.min.z:1,B=Ce.min.x,ue=Ce.min.y,re=Ce.isBox3?Ce.min.z:0;else{let $t=Math.pow(2,-Te);Ut=Math.floor(N.width*$t),vt=Math.floor(N.height*$t),N.isDataArrayTexture?Pt=at.depth:N.isData3DTexture?Pt=Math.floor(at.depth*$t):Pt=1,B=0,ue=0,re=0}ae!==null?(Ee=ae.x,ot=ae.y,Ye=ae.z):(Ee=0,ot=0,Ye=0);let Nt=lt.convert(se.format),Fe=lt.convert(se.type),ie;se.isData3DTexture?(Ie.setTexture3D(se,0),ie=X.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Ie.setTexture2DArray(se,0),ie=X.TEXTURE_2D_ARRAY):(Ie.setTexture2D(se,0),ie=X.TEXTURE_2D),Se.activeTexture(X.TEXTURE0),Se.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,se.flipY),Se.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),Se.pixelStorei(X.UNPACK_ALIGNMENT,se.unpackAlignment);let Ht=Se.getParameter(X.UNPACK_ROW_LENGTH),ut=Se.getParameter(X.UNPACK_IMAGE_HEIGHT),kt=Se.getParameter(X.UNPACK_SKIP_PIXELS),en=Se.getParameter(X.UNPACK_SKIP_ROWS),fi=Se.getParameter(X.UNPACK_SKIP_IMAGES);Se.pixelStorei(X.UNPACK_ROW_LENGTH,at.width),Se.pixelStorei(X.UNPACK_IMAGE_HEIGHT,at.height),Se.pixelStorei(X.UNPACK_SKIP_PIXELS,B),Se.pixelStorei(X.UNPACK_SKIP_ROWS,ue),Se.pixelStorei(X.UNPACK_SKIP_IMAGES,re);let ai=N.isDataArrayTexture||N.isData3DTexture,On=se.isDataArrayTexture||se.isData3DTexture;if(N.isDepthTexture){let $t=ye.get(N),xn=ye.get(se),Yn=ye.get($t.__renderTarget),q=ye.get(xn.__renderTarget);Se.bindFramebuffer(X.READ_FRAMEBUFFER,Yn.__webglFramebuffer),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let oe=0;oe<Pt;oe++)ai&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ye.get(N).__webglTexture,Te,re+oe),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ye.get(se).__webglTexture,Ue,Ye+oe)),X.blitFramebuffer(B,ue,B+Ut,ue+vt,Ee,ot,Ee+Ut,ot+vt,X.DEPTH_BUFFER_BIT,X.NEAREST);Se.bindFramebuffer(X.READ_FRAMEBUFFER,null),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Te!==0||N.isRenderTargetTexture||ye.has(N)){let $t=ye.get(N),xn=ye.get(se);Se.bindFramebuffer(X.READ_FRAMEBUFFER,H),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,F);for(let Yn=0;Yn<Pt;Yn++)ai?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,$t.__webglTexture,Te,re+Yn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,$t.__webglTexture,Te),On?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,xn.__webglTexture,Ue,Ye+Yn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,xn.__webglTexture,Ue),Te!==0?X.blitFramebuffer(B,ue,B+Ut,ue+vt,Ee,ot,Ee+Ut,ot+vt,X.COLOR_BUFFER_BIT,X.NEAREST):On?X.copyTexSubImage3D(ie,Ue,Ee,ot,Ye+Yn,B,ue,Ut,vt):X.copyTexSubImage2D(ie,Ue,Ee,ot,B,ue,Ut,vt);Se.bindFramebuffer(X.READ_FRAMEBUFFER,null),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else On?N.isDataTexture||N.isData3DTexture?X.texSubImage3D(ie,Ue,Ee,ot,Ye,Ut,vt,Pt,Nt,Fe,at.data):se.isCompressedArrayTexture?X.compressedTexSubImage3D(ie,Ue,Ee,ot,Ye,at.width,at.height,Pt,Nt,at.data):X.texSubImage3D(ie,Ue,Ee,ot,Ye,Ut,vt,Pt,Nt,Fe,at):N.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ue,Ee,ot,Ut,vt,Nt,Fe,at.data):N.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ue,Ee,ot,at.width,at.height,Nt,at.data):X.texSubImage2D(X.TEXTURE_2D,Ue,Ee,ot,Ut,vt,Nt,Fe,at);Se.pixelStorei(X.UNPACK_ROW_LENGTH,Ht),Se.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ut),Se.pixelStorei(X.UNPACK_SKIP_PIXELS,kt),Se.pixelStorei(X.UNPACK_SKIP_ROWS,en),Se.pixelStorei(X.UNPACK_SKIP_IMAGES,fi),Ue===0&&se.generateMipmaps===!0&&se.mipmapsAutoUpdate===!0&&X.generateMipmap(ie),Se.unbindTexture()},this.initRenderTarget=function(N){ye.get(N).__webglFramebuffer===void 0&&Ie.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Ie.setTextureCube(N,0):N.isData3DTexture?Ie.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Ie.setTexture2DArray(N,0):Ie.setTexture2D(N,0),Se.unbindTexture()},this.resetState=function(){k=0,M=0,V=null,Se.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Vn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vn._getUnpackColorSpace()}};var Nn=[.6101936608636911,.7086119932610606,.3543059966305303],n0=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],ao=[-.42,1.06,1.3],No={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},Mc={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5,baby:2.6,signDino:17},Yu={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5,signBee:17},rl={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5,signCroc:17},ol={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},$u={ute:[-.766,-.828,.453,.719],gum1:[-.938,-.68,.195,.195],gum2:[-.992,-.688,.203,.203],gum3:[-.961,-.664,.273,.273],spinifex:[-.992,-.984,.992,.977],rock1:[-.945,-.953,.992,.945],rock2:[-.984,-.93,1,.953],mound:[-.695,-.57,.656,.563],dune:[-.93,-.492,.945,.531],daisy:[-1,-.797,.195,.172],bloom:[-1,-.797,.328,.203],tulip:[-.977,-.906,.289,.367],wattle:[-.977,-.867,.211,.18],brush:[-1,-.836,.203,.18],toadstool:[-.914,-.703,.422,.359],tuft:[-.891,-.594,.43,.438],clover:[-.93,-.711,.93,.82],ladybird:[-.977,-.977,.977,.984],can:[-.852,-.57,.398,.398],snapPot:[-.938,-.75,.352,.344],signBee:[-1,-.906,.578,.148],fig:[-.938,-.68,.313,.336],fanpalm:[-.922,-.664,.227,.211],treefern:[-.93,-.672,.305,.297],bigleaf:[-1,-.852,.594,.633],fern:[-1,-.992,1,1],hibiscus:[-.992,-.82,.828,.766],scute:[-.867,-.961,.883,.953],walker:[-.992,-.742,.297,.289],crocFace:[-.75,-.75,.5,.813],thicket:[-1,-.727,.875,.578],banana:[-1,-1,.344,.406],signCroc:[-1,-.703,.625,.172],sheep:[-.875,-.914,.766,.859],graze:[-.859,-.977,.859,.859],doze:[-.938,-.992,.938,.977],turbine:[-.969,-.711,.188,.188],shed:[-.906,-.961,.531,.547],fence:[-1,-.352,.938,.344],bale:[-1,-.797,.781,.789],pine:[-.961,-.672,.195,.195],homestead:[-.813,-.586,.852,.477],signpost:[-1,-.602,.273,.25],bigBody:[-1,-.672,.375,.211],swing:[-.969,-.711,.188,.188],posy:[-.992,-.992,1,1],spike:[-1,-.969,.969,.961],snowman:[-1,-.797,.617,.594],welcome:[-1,-.719,.742,.188],cow:[-1,-1,.516,.68],cowGraze:[-.789,-.953,.594,.813]},vy=[2.073639537722758,-2.073639537722758],_y={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},Er={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#fbd02a",wattleLeaf:"#7ea25a",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c",wagonBody:"#dfc08c",wagonRoof:"#f6f1e6",swag:"#5f7f4a",jerry:"#d8402c",taxiBody:"#f8c51f",taxiSign:"#ff9d2e",limoBody:"#f7f3ee",limoRoof:"#ece5da",busTop:"#f7f4ec",busBlue:"#2f7fd0",busGold:"#f9c32b",signRed:"#dd3127",farmRed:"#d92f22",dumpYellow:"#f2a713",dumpDark:"#c47f0c",ore:"#b8482a",oreLight:"#cf6238",digOrange:"#f0781c",digDark:"#4a4453",postRed:"#dc2c22",crate:"#3b8fd8",crateDark:"#2c74b8",whip:"#ff8a1e",hoverRed:"#e23222",hoverYellow:"#fccb22",skirting:"#3a3548",hull:"#6fa8dc",hullPale:"#dfe9f2",shipRed:"#e8402e",starGold:"#ffd23c",hideWhite:"#f8f3e8",hideBlack:"#36303a",cowPink:"#f0a79a",horsey:"#fbf7f2",horseyShade:"#eadff0",maneBlue:"#7cc4ee",manePurple:"#b48be6",manePink:"#f79cc8",maneGold:"#ffd76a",hornGold:"#f8bf2c",camelTan:"#d49a5a",camelLight:"#e8bd84",camelTuft:"#a56a36",rugBlue:"#3a7fc4",rugRed:"#cf3b2c",rugCream:"#f4e2bf",lash:"#4a3226"};var{sin:i0,cos:by,abs:pE,PI:Ku}=Math,Uo=(n,e,t)=>{let i=t<=n?0:t>=e?1:(t-n)/(e-n);return i*i*(3-2*i)},mE=480,ga=2*Ku/mE,Xs=[[8,1,.9],[2.6,3,2.2]],Sy=34,Ju=[180,330],Zu=[870,1020],s0=204;var wy=5.6,Kn=n=>n<=Ju[0]||n>=Zu[1]?0:Sy*(Uo(Ju[0],Ju[1],n)-Uo(Zu[0],Zu[1],n)),ri=n=>Xs[0][0]*i0(Xs[0][1]*ga*n+Xs[0][2])+Xs[1][0]*i0(Xs[1][1]*ga*n+Xs[1][2]),al=(n,e)=>ri(n)+e*Kn(n),dt={on:!1,shift:0,m:0,lane:0};function Tr(n,e){let t=dt.on&&n>330&&n<870,i=dt.on?Kn(n):0,s=pE(e)-i,r=0;if(t&&(r=Uo(0,.9,.5+.5*by((n-375)/90*2*Ku))*wy*(1-Uo(-22,-3,e))*(1-Uo(34,106,s))+(.5-.5*by((n-330)/60*2*Ku))*.9*Uo(3,22,e)*(1-Uo(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=Uo(15,58,s)*(1-Uo(62,104,s))*(5.2+3.1*i0(n*ga*3+o)+1.5*i0(n*ga*7+o*2.3))}return r}var Ts=(n,e)=>{let t=dt.shift-e;return Tr(t,n-ri(t))},Es=n=>{let e=n.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},My=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${Es(Xs[0][0])} * sin(${Es(Xs[0][1]*ga)} * s + ${Es(Xs[0][2])}) + ${Es(Xs[1][0])} * sin(${Es(Xs[1][1]*ga)} * s + ${Es(Xs[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${Es(Sy)} * (smoothstep(${Es(Ju[0])}, ${Es(Ju[1])}, run) - smoothstep(${Es(Zu[0])}, ${Es(Zu[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${Es(2*Ku/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${Es(2*Ku/60)});
  return inside * (big * ${Es(wy)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${Es(ga*3)} + side) + 1.5 * sin(run * ${Es(ga*7)} + side * 2.3));
}
`;var Fo=n=>{let e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255);return new fe(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var Qu=new fe(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),gE="#f2b067",_n=(...n)=>new fe(...n),As=[{sky:[_n(.957,.694,.396),_n(.892,.7,.462),_n(.725,.69,.625),_n(.44,.655,.735),_n(.285,.615,.755),_n(1,.885,.63)],light:{uSunC:_n(1.12,.9,.66),uSkyC:_n(.4,.42,.56),uGndC:_n(.46,.24,.16),uRimC:_n(1,.55,.22),uFogC:Fo(gE)},dust:[.8,.29,.12]},{sky:[_n(.985,.8,.765),_n(.955,.795,.8),_n(.825,.79,.86),_n(.555,.745,.9),_n(.36,.665,.88),_n(1,.945,.84)],light:{uSunC:_n(1.1,.97,.8),uSkyC:_n(.44,.47,.6),uGndC:_n(.3,.34,.17),uRimC:_n(.95,.66,.46),uFogC:Fo("#f3cbbd")},dust:[.5,.25,.12]},{sky:[_n(.975,.62,.66),_n(.83,.525,.73),_n(.56,.415,.76),_n(.34,.335,.69),_n(.185,.215,.53),_n(.9,.7,.86)],light:{uSunC:_n(1,.93,.98),uSkyC:_n(.46,.46,.76),uGndC:_n(.27,.27,.34),uRimC:_n(.85,.66,1),uFogC:Fo("#c08fc4")},mist:Fo("#d3bfdb"),dust:[.42,.21,.17]},{sky:[_n(.975,.93,.815),_n(.9,.915,.87),_n(.745,.865,.92),_n(.455,.725,.925),_n(.255,.59,.88),_n(1,.965,.84)],light:{uSunC:_n(1.13,1.02,.82),uSkyC:_n(.43,.5,.62),uGndC:_n(.31,.36,.18),uRimC:_n(.95,.8,.54),uFogC:Fo("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[_n(.93,.925,.945),_n(.89,.905,.94),_n(.825,.865,.93),_n(.69,.775,.89),_n(.56,.675,.84),_n(.985,.96,.945)]}],Vt={uL:{value:new fe(...Nn)},uSunDir:{value:Qu.clone()},uSunC:{value:As[0].light.uSunC.clone()},uSkyC:{value:As[0].light.uSkyC.clone()},uGndC:{value:As[0].light.uGndC.clone()},uRimC:{value:As[0].light.uRimC.clone()},uFogC:{value:As[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new xi},uHills:{value:new Cn},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:_n(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:As[0].sky}};function Ty(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],i=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,i[a]=s/2147483647;let r=(a,c,g)=>i[a*57+c*911+g*1733+a*c%13*71&4095],o=new Float32Array(256*256*4);for(let[a,c]of t)for(let g=0;g<256;g++){let m=g/256*a,f=Math.floor(m),x=(f+1)%a,_=m-f;_=_*_*(3-2*_);for(let T=0;T<256;T++){let d=T/256*a,u=Math.floor(d),y=(u+1)%a,v=d-u;v=v*v*(3-2*v);for(let w=0;w<4;w++){let A=r(u,f,w+a),S=r(y,f,w+a),p=r(u,x,w+a),b=r(y,x,w+a),C=A+(S-A)*v;o[(g*256+T)*4+w]+=c*(C+(p+(b-p)*v-C)*_)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let l=new or(e,256,256,Fs);return l.wrapS=l.wrapT=la,l.magFilter=Di,l.minFilter=Mr,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var km=n=>n<0?0:n>1?1:n*n*(3-2*n);function Ay(){let t=new Float32Array(262144),i=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,l=(T,d,u)=>{let y=Float32Array.from({length:d*d},o);for(let v=0;v<512;v++){let w=v/512*d,A=w|0,S=(A+1)%d,p=w-A;p=p*p*(3-2*p);for(let b=0;b<512;b++){let C=b/512*d,R=C|0,P=(R+1)%d,z=C-R;z=z*z*(3-2*z);let L=y[A*d+R],H=y[A*d+P],F=y[S*d+R],k=y[S*d+P],M=L+(H-L)*z;T[v*512+b]+=u*(M+(F+(k-F)*z-M)*p-.5)}}};l(i,5,.75),l(i,13,.45),l(t,7,9),l(t,19,2.2);let a=Array.from({length:6},()=>o()*9);for(let T=0;T<120;T++){let d=o()*6.283,u=Math.cos(d),y=Math.sin(d),v=T%9===2,w=v?48+o()*30:24+o()*30,A=v?19+o()*9:w*(.6+o()*.3),S=Math.floor(o()*512),p=Math.floor(o()*512),b=2.3+o()*2.4,C=(o()-.5)*2.6,R=o()*9,P=T%11===3,z=Math.ceil(w*1.35),L=t[p*512+S];for(let H=-z;H<=z;H++)for(let F=-z;F<=z;F++){let k=(F*u+H*y)/w,M=(H*u-F*y)/A,V=1+.1*Math.sin(Math.atan2(M,k)*2+R)+.06*Math.sin(Math.atan2(M,k)*3+R*2),O=Math.sqrt(k*k+M*M)/V;if(O>1.34)continue;let U=(p+H&511)*512+(S+F&511),J=km((1.12-O)/.62)*.82,le=Math.exp(-(O-1.06)*(O-1.06)*26);t[U]+=(L-b*(1-O*O*.8)+C*k-t[U])*J+.42*le,P&&O<.7&&(t[U]+=.17*km((.7-O)/.4)*Math.sin(H*1.15+5*Math.exp(-F*F/160)+Math.sin(F*.2+a[T%6])*1.4)*km(.5+.7*Math.sin(F*.31+R)+.6*Math.sin(H*.23+R*2)))}}for(let T=0;T<16;T++){let d=o()*512,u=o()*512,y=o()*6.283,v=(o()-.5)*.12,w=7+o()*16;for(let A=0;A<w;A++){y+=v,d+=Math.cos(y),u+=Math.sin(y);let S=Math.sin((A+.5)/w*Math.PI);for(let p=-4;p<=4;p++)for(let b=-4;b<=4;b++){let C=Math.round(d)+b-d,R=Math.round(u)+p-u,P=C*C+R*R;t[(Math.round(u)+p&511)*512+(Math.round(d)+b&511)]-=.16*S*Math.exp(-P/2.6)}}}l(t,59,.4),l(t,101,.16);let c=T=>T/(1+Math.abs(T)*1.7),g=T=>Math.max(0,Math.min(255,Math.round(T*255)));for(let T=0;T<512;T++)for(let d=0;d<512;d++){let u=T*512+d,y=t[T*512+(d+1&511)]-t[T*512+(d-1&511)],v=t[(T+1&511)*512+d]-t[(T-1&511)*512+d];s[u*4]=g(.5+c(y*.44)),s[u*4+1]=g(.5+c(v*.44)),s[u*4+2]=g(.55+t[u]*.045),s[u*4+3]=g(.5+i[u])}let m=new or(s,512,512,Fs);m.wrapS=m.wrapT=la,m.magFilter=Di,m.minFilter=Mr,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0;let f=512/4,x=new Uint8Array(f*f*4);for(let T=0;T<f;T++)for(let d=0;d<f;d++)for(let u=0;u<4;u++){let y=0;for(let v=-2;v<6;v++)for(let w=-2;w<6;w++)y+=s[((T*4+v&511)*512+(d*4+w&511))*4+u];x[(T*f+d)*4+u]=Math.round(y/64)}let _=new or(x,f,f,Fs);return _.wrapS=_.wrapT=la,_.magFilter=_.minFilter=Di,_.needsUpdate=!0,Vt.uSoft.value=_,m}var Ry=25,zm=36e-5,xE=(n,e,t)=>zm*Math.max(0,Math.hypot(n-t.x,e-t.z)-Ry)**2,xa=44,Cy=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${xa}.0, d)); }`,Iy=12*Math.PI/480,eh=n=>{let e=Vt.uHeave.value;return e.x*(.5-.5*Math.cos(n*Iy+e.y))},Bm=(n,e,t)=>eh(e)+(Vt.uHills.value.x?Ts(n,e):0)-Vt.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(n-t.x)-14))**2,Ec=(n,e,t)=>Bm(n,e,t)-xE(n,e,t),o0=`uniform float uBend; uniform vec4 uHeave; ${My}
#ifdef HIGH
attribute float high;
#endif
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${Ry}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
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
  w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${Iy.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,yE=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${Cy}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${o0}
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
}`,vE=`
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
}`;function gt({tint:n=[1,1,1],lump:e=.5,freq:t=.62,glow:i=0,ground:s=!1,water:r=!1,neck:o=null,paint:l=!1,round:a=l,backdrop:c=!1,up:g=!1,haze:m=.3,tracks:f=!1,foam:x=!1,melt:_=!1,baked:T=!1,stiff:d=!1,snowy:u=!1,high:y=!1}={}){let v=new Hi({vertexShader:yE,fragmentShader:vE,defines:{},uniforms:{...Vt,uTint:{value:new fe(...n)},uLump:{value:e},uFreq:{value:t},uGlow:{value:i},uHaze:{value:m}}});return(s||r)&&(v.defines.GROUND=1),r&&(v.defines.WATER=1),o&&(v.defines.NECK=1,v.uniforms.uP={value:o}),l&&(v.defines.PAINT=1,v.uniforms.uKind={value:0}),a&&(v.defines.ROUND=1),c&&(v.defines.BACKDROP=1),g&&(v.defines.UP=1),f&&(v.defines.TRACKS=1),x&&(v.defines.FOAM=1),T&&(v.defines.BAKED=1),d&&(v.defines.STIFF=1),u&&(v.defines.SNOWY=1),y&&(v.defines.HIGH=1),_&&(v.defines.MELT=1,v.uniforms.uMelt={value:new fe(..._)}),v}function jn(n,e=.62,t=!1){return new Hi({defines:t?{BAKED:1,STIFF:1}:{},blending:ad,blendSrc:Nu,blendDst:cd,blendSrcAlpha:Nu,blendDstAlpha:ld,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:n},k:{value:e},uShade:Vt.uShade,uDusk:Vt.uDusk,uBend:Vt.uBend,uHeave:Vt.uHeave,uHills:Vt.uHills,uMist:Vt.uMist},vertexShader:`varying vec3 vT; ${o0} ${Cy}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Py(){let n=new bt(new Ru(1,48,20,0,Math.PI*2,0,Math.PI*.6),new Hi({side:ds,depthWrite:!1,uniforms:{uSoft:Vt.uSoft,uSunDir:Vt.uSunDir,uFogC:Vt.uFogC,uStorm:Vt.uStorm,uFlash:Vt.uFlash,uMist:Vt.uMist,uSky:Vt.uSky,uMoon:Vt.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-10,n}function th(n){let e=new Uint32Array(n,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,s={};for(let r in t){if(r==="_spots")continue;let o=t[r],l=new Int16Array(n,i+o.p,o.n*4),a=new Float32Array(o.n*3),c=o.s/32767;for(let g=0;g<o.n;g++)a[g*3]=l[g*4]*c,a[g*3+1]=l[g*4+1]*c,a[g*3+2]=l[g*4+2]*c;s[r]={n:o.n,pos:a,nrm:new Int8Array(n,i+o.r,o.n*4),col:new Uint8Array(n,i+o.c,o.n*4),idx:new Uint16Array(n,i+o.i,o.t)}}return s}function Gt(n){let e=new Ni;return e.setAttribute("position",new si(n.pos,3)),e.setAttribute("nrm",new si(n.nrm,4,!0)),e.setAttribute("col",new si(n.col,4,!0)),n.high&&e.setAttribute("high",new si(n.high,1,!0)),e.setIndex(new si(n.idx,1)),e.computeBoundingSphere(),e}function Ti(n){let e=0,t=0;for(let o of n)e+=o.m.n,t+=o.m.idx.length;let i={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)};n.some(o=>o.foot!==void 0)&&(i.high=new Uint16Array(e));let s=0,r=0;for(let{m:o,x:l=0,y:a=0,z:c=0,s:g=1,r:m=0,tint:f=1,foot:x=0}of n){let _=Math.cos(m)*g,T=Math.sin(m)*g,d=Math.cos(m),u=Math.sin(m);for(let y=0;y<o.n;y++){let v=s+y,w=o.pos[y*3],A=o.pos[y*3+2],S=o.nrm[y*4],p=o.nrm[y*4+2];i.pos[v*3]=w*_+A*T+l,i.pos[v*3+1]=o.pos[y*3+1]*g+a,i.pos[v*3+2]=A*_-w*T+c,i.high&&(i.high[v]=Math.max(0,Math.min(1,(i.pos[v*3+1]-x)/16))*65535),i.nrm[v*4]=S*d+p*u,i.nrm[v*4+1]=o.nrm[y*4+1],i.nrm[v*4+2]=p*d-S*u,i.nrm[v*4+3]=o.nrm[y*4+3];for(let b=0;b<3;b++)i.col[v*4+b]=Math.min(255,o.col[y*4+b]*f);i.col[v*4+3]=o.col[y*4+3]}for(let y=0;y<o.idx.length;y++)i.idx[r+y]=o.idx[y]+s;s+=o.n,r+=o.idx.length}return i}function a0(n){let e=n.slice().sort((a,c)=>(c.key??c.z??0)-(a.key??a.z??0)),t=Ti(e),i=e.length,s={z0:new Float32Array(i),z1:new Float32Array(i),x0:new Float32Array(i),x1:new Float32Array(i),at:new Uint32Array(i+1)},r=0,o=0;e.forEach(({m:a},c)=>{let g=1e9,m=-1e9,f=1e9,x=-1e9;for(let _=r;_<r+a.n;_++){let T=t.pos[_*3],d=t.pos[_*3+2];d<g&&(g=d),d>m&&(m=d),T<f&&(f=T),T>x&&(x=T)}s.x0[c]=f,s.x1[c]=x,s.z0[c]=g,s.z1[c]=m,r+=a.n,s.at[c+1]=o+=a.idx.length});let l=Gt(t);return l.marks=s,l}function l0(n,e=3){let t=n.idx.length/3,i=new Int16Array(t),s=new Float32Array(t),r=1e9,o=-1e9;for(let f=0;f<t;f++){let[x,_,T]=[0,1,2].map(d=>n.pos[n.idx[f*3+d]*3+2]);s[f]=Math.min(x,_,T),i[f]=Math.floor(-Math.max(x,_,T)/e),r=Math.min(r,i[f]),o=Math.max(o,i[f])}let l=o-r+1,a={z0:new Float32Array(l).fill(1e9),z1:new Float32Array(l),at:new Uint32Array(l+1)},c=new n.idx.constructor(n.idx.length);for(let f=0;f<t;f++)a.at[i[f]-r+1]+=3;for(let f=0;f<l;f++)a.at[f+1]+=a.at[f];let g=a.at.slice();for(let f=0;f<t;f++){let x=i[f]-r;c.set(n.idx.subarray(f*3,f*3+3),g[x]),g[x]+=3,a.z0[x]=Math.min(a.z0[x],s[f])}for(let f=0;f<l;f++)a.z1[f]=-(f+r)*e;let m=Gt({...n,idx:c});return m.marks=a,m}var Vr=[0,0],ju=({z0:n,z1:e},t,i,s=0,r=n.length)=>{for(;s<r&&(n[s]>i||e[s]<t);)s++;for(;r>s&&(n[r-1]>i||e[r-1]<t);)r--;return Vr[0]=s,Vr[1]=r,r>s},Ey=({x0:n,x1:e,z0:t,z1:i},s,r,o)=>{for(let[l,a,c]of o)if(l*(l>0?e[s]:n[s])+a*((a>0?i[s]:t[s])+r)+c<-2.5)return!1;return!0},_E=(n,e,{sides:t})=>{let[i,s]=Vr;for(;i<s&&!Ey(n,i,e,t);)i++;for(;s>i&&!Ey(n,s-1,e,t);)s--;return Vr[0]=i,Vr[1]=s,s>i},lo=new fe,r0=new fe;function Ly(n,e,t){let i=n.position.z,s=i,r=i;n.updateMatrixWorld(),n.getWorldDirection(r0);for(let a of[-1,1])for(let c of[-1,1]){lo.set(a,c,.5).unproject(n).sub(n.position);let g=i+lo.z*e/lo.dot(r0);s=Math.min(s,g),r=Math.max(r,g)}t.lo=s-3,t.hi=r+3,t.z=i;let{x:o,y:l}=n.position;for(let a of[0,1]){let c=0,g=0,m=-1e9;for(let x of[-1,1]){lo.set(a?1:-1,x,.5).unproject(n).sub(n.position);let _=Math.hypot(lo.x,lo.z),T=(a?lo.z:-lo.z)/_,d=(a?-lo.x:lo.x)/_,u=T*r0.x+d*r0.z;u>m&&(m=u,c=T,g=d)}let f=t.sides[a];f[0]=c,f[1]=g,f[2]=-(c*o+g*i)}return t}function Dy(n,e,{lo:t,hi:i}){if(ju(n.geometry.marks,t-e,i-e)){let{at:s}=n.geometry.marks;n.geometry.setDrawRange(s[Vr[0]],s[Vr[1]]-s[Vr[0]]),n.visible=!0}else n.visible=!1}function c0(n,e,t,i,s,r,o,l){let a=n.geometry,c=a.marks,g=t.z-e,m=Math.max(t.lo-e,s&&!i?g+s:g-r),f=Math.min(t.hi-e,s&&i?g-s:g+r);if(!ju(c,m,f)||!_E(c,e,t)){n.visible=!1;return}let[x,_]=Vr,T=_,d=_,u=_,y=_;o&&ju(c,i?g-o[1]:-1e9,i?1e9:g+o[1],x,_)&&([T,d]=Vr),l&&(i?ju(c,-1e9,g-l[0],x,_):ju(c,g+l[0],1e9,x,_))&&([u,y]=Vr);let v=n.pool||=Array.from({length:5},()=>({start:0,count:0,materialIndex:0})),w=a.groups,A=0,S=x;for(w.length=0;S<_&&A<5;){let p=S>=T&&S<d,b=!p&&S>=u&&S<y,C=p?1:b?n.material.length>2?2:1:0,R=_;for(let z of[T,d,u,y])z>S&&z<R&&(R=z);let P=v[A];A&&v[A-1].materialIndex===C?v[A-1].count+=c.at[R]-c.at[S]:(P.start=c.at[S],P.count=c.at[R]-c.at[S],P.materialIndex=C,w.push(P),A++),S=R}n.visible=!0}var dn=480,zt=60,Gn=4.7,Ys=450,Uy=8,ll=205,_a=275,ur=160,Os=62,Ny=(n,e)=>(n=(n%dn+dn)%dn,Math.abs(n-Ys)<17||Math.abs(n-Os)<5&&Math.abs(e)<17||Math.abs(n-ll)<17&&Math.abs(e)<24||Math.abs(n-_a)<14&&e>2&&e<15||Math.abs(n-ur)<14&&Math.abs(e)<9),Oo=Math.PI*2/dn,Fy=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],Xs],[ya,va]=Fy[0],Wr=n=>{[ya,va]=Fy[n]},mn=n=>ya[0]*Math.sin(ya[1]*Oo*n+ya[2])+va[0]*Math.sin(va[1]*Oo*n+va[2])+(dt.m?dt.m*Kn(n+dt.shift):0),Rs=n=>ya[0]*ya[1]*Oo*Math.cos(ya[1]*Oo*n+ya[2])+va[0]*va[1]*Oo*Math.cos(va[1]*Oo*n+va[2])+(dt.m?dt.m*(Kn(n+dt.shift+.5)-Kn(n+dt.shift-.5)):0),ts=n=>()=>(n=n*16807%2147483647,n/2147483647),Tc=(n,e)=>.22*Math.sin(Oo*17*n+e)+.14*Math.sin(Oo*41*n+e*2.3)+.075*Math.sin(Oo*97*n+e*5.1),Fn=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Gm=Fn("#ff9d5c"),Oy=Fn("#c45f40"),bE=Fn("#ad4f36"),SE=Fn("#db7a50"),wE=[Gm,Oy,bE,SE],qm=([n,e,t,i])=>[[-Gn-.16,0,.15,n,1],[-Gn-.03,.02,1.1,n,1],[-Gn,.05,1.5,i,1],[-Gn+.14,.13,.55,i,1],[-Gn+.36,.15,-.1,e,1],[-Gn+.68,.07,-.32,e,1],[-Gn+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[Gn-1.15,0,.04,e,2],[Gn-.68,.07,.32,e,2],[Gn-.36,.15,.1,e,2],[Gn-.14,.13,-.55,i,2],[Gn,.05,-1.5,i,2],[Gn+.03,.02,-1.1,n,2],[Gn+.16,0,-.15,n,2]];function nh(n,e,t=wE,i=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(x=>[-x,0,0,r]),...qm(t),...s.slice().reverse().map(x=>[x,0,0,r])],l=(e+1)*o.length,a=new Float32Array(l*3),c=new Int8Array(l*4),g=new Uint8Array(l*4),m=[],f=0;for(let x=0;x<=e;x++)for(let _=0;_<o.length;_++,f++){let T=n*zt+x/e*zt,[d,u,y,v,w,A=0]=o[_],S=i?Math.min(1,Math.max(0,(Math.abs((T%dn+dn)%dn-Ys)-9.6)/3)):1,p=u*S,b=y*S;a.set([mn(T)+d+(w?Tc(T,w):0),p,-x/e*zt],f*3);let C=Math.hypot(b,1);if(c.set([-b/C*127,127/C,0,127-32*A],f*4),g.set([v[0],v[1],v[2],255],f*4),x<e&&_<o.length-1){let R=f,P=f+o.length;m.push(R,R+1,P,P,R+1,P+1)}}return{n:l,pos:a,nrm:c,col:g,idx:new Uint16Array(m)}}function ih(){let i=dn/.25,s=new Uint8Array(93*i),r=(o,l)=>l<-46||l>46?0:s[(o%i+i)%i*93+l+46];return{press(o,l){let a=o.attributes.position.array,c=o.index.array;for(let g=0;g<c.length;g+=3){let m=c[g]*3,f=c[g+1]*3,x=c[g+2]*3,_=a[m+1],T=a[f+1],d=a[x+1];if(Math.max(_,T,d)<.012)continue;let u=a[m],y=a[f],v=a[x],w=-a[m+2],A=-a[f+2],S=-a[x+2],p=(A-S)*(u-v)+(v-y)*(w-S);if(!(Math.abs(p)<1e-9))for(let b=Math.ceil(Math.min(w,A,S)/.25);b<=Math.max(w,A,S)/.25;b++){let C=b*.25,R=mn(l*zt+C);for(let P=Math.max(-46,Math.ceil((Math.min(u,y,v)-R)/.25));P<=Math.min(46,(Math.max(u,y,v)-R)/.25);P++){let z=R+P*.25,L=((A-S)*(z-v)+(v-y)*(C-S))/p,H=((S-w)*(z-v)+(u-v)*(C-S))/p;if(L<-.001||H<-.001||L+H>1.001)continue;let F=Math.round((L*_+H*T+(1-L-H)*d)*500),k=((b+l*zt/.25)%i+i)%i*93+P+46;F>s[k]&&(s[k]=Math.min(255,F))}}}},at(o,l){let a=o/.25,c=l/.25,g=Math.floor(a),m=Math.floor(c),f=a-g,x=c-m;return((r(g,m)*(1-x)+r(g,m+1)*x)*(1-f)+(r(g+1,m)*(1-x)+r(g+1,m+1)*x)*f)/500}}}var Hm=n=>Ys+6*Math.sin(n*.03)*Math.min(1,Math.abs(n)/14),Vm=n=>Uy+1.4*Math.sin(n*.06+1)*Math.min(1,Math.abs(n)/10);function ME(n){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,Gn+.01,Gn,3,1.5],t=[...e.map(d=>-d),0,...e.slice().reverse()],i=Fn("#c98350"),s=Fn("#9c4a30"),r=Fn("#3f9fd8"),o=Fn("#2f86c6"),l=Hm,a=Vm,c=[],g=[],m=[],f=[],x=(d,u,y,v,w)=>{let A=Math.abs(u)<Gn+.1&&Math.abs(u)>Gn-.1;c.push(mn(d)+u+(A?Tc(d,u<0?1:2):0),y,-(d-420));let S=Math.hypot(1,v);g.push(0,127/S,v/S*127,127),m.push(...w,255)},_=d=>{let u=c.length/3;d.forEach((y,v)=>t.forEach((w,A)=>{if(y(w),v&&A){let S=u+v*t.length+A,p=S-t.length,b=c[S*3+2]<c[p*3+2];f.push(...b?[p-1,p,S-1,p,S,S-1]:[p-1,S-1,p,p,S-1,S])}}))},T=d=>Math.abs(d)<=Gn;if(n)_([-1,-.6,0,.6,1].map(d=>u=>x(l(u)+d*(a(u)-.1),u,.075,0,Math.abs(d)===1?r:o)));else for(let d of[-1,1])_([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([u,y,v],w)=>A=>x(l(A)+d*(a(A)+u),A,y<0?y:y*(T(A)?.45:1),v*d*(T(A)?.5:1),T(A)?w>2?s:Oy:w>2?i:Gm)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(f)}}function Wm(n,e,t,i,s,r){let o=(t+1)*i,l={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(i-1)*6)},a=Fn(s),c=Fn(r),g=(m,f)=>{let x=Math.min(1,Math.max(0,m/t)),_=n(x),T=n(Math.min(1,x+.01)),d=n(Math.max(0,x-.01)),u=T[0]-d[0],y=T[1]-d[1],v=Math.hypot(u,y)||1,w=-.25+f/(i-1)*(Math.PI+.5),A=e(x,w);return[_[0]-y/v*Math.cos(w)*A,Math.sin(w)*A*.82,_[1]+u/v*Math.cos(w)*A]};for(let m=0,f=0,x=0;m<=t;m++)for(let _=0;_<i;_++,f++){let T=g(m,_),d=g(Math.max(0,m-.3),_),u=g(Math.min(t,m+.3),_),y=g(m,_-.3),v=g(m,_+.3),w=u.map((C,R)=>C-d[R]),A=v.map((C,R)=>C-y[R]),S=[w[1]*A[2]-w[2]*A[1],w[2]*A[0]-w[0]*A[2],w[0]*A[1]-w[1]*A[0]],p=Math.hypot(...S)||1;S=S.map(C=>C/p),S[1]<0&&_>0&&_<i-1&&(S=S.map(C=>-C));let b=Math.min(1,Math.max(0,1.15-T[1]/(e(.5,1.5)*.6)));l.pos.set(T,f*3),l.nrm.set([S[0]*127,S[1]*127,S[2]*127,127-b*45],f*4),l.col.set([...a.map((C,R)=>C+(c[R]-C)*b),255-b*105],f*4),m&&_&&(l.idx.set([f-i-1,f-1,f-i,f-i,f-1,f],x),x+=6)}return l}function EE(){let n=ts(77),e=[];for(let t=0;t<4;t++)for(let i=-64+n()*5;i<64;i+=6.4+n()*3.6){let s=Hm(i)+((t-1.5)/1.9+(n()-.5)*.12)*(Vm(i)-.6),r=1.5+n()*1.5,o=n()*9,l=(n()-.5)*.22,a=.2+n()*.1,c=Math.abs(i)<36,g=m=>.3*Math.sin((m*2-1)*2.4+o);for(let m of[0,1]){let f=r*(m?.78:1),x=m?-.3-a*.5:0;e.push({m:Wm(_=>[-Math.cos(_*Math.PI)*f+x*.7,g(.5-.5*Math.cos(_*Math.PI))+x],(_,T)=>a*(m?1.05:1)*Math.sqrt(Math.sin(_*Math.PI))*(1-.25*Math.cos(_*Math.PI)**2)*(1+.13*Math.sin(_*9+o)+.08*Math.sin(_*17+T*2+o))+.004,c?11:7,c?6:5,m?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:mn(s)+i,y:.075,z:-(s-420),r:l})}}for(let t of[-1,1])e.push({m:Wm(i=>{let s=-66+i*132,r=Hm(s)+t*(Vm(s)+.04+.07*Math.sin(s*1.7+t));return[mn(r)+s,-(r-420)]},(i,s)=>{let r=-66+i*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Ti(e)}function TE(){let n=[];for(let e of[-1,1])for(let t of[-1,1]){let i=Uy+.35,s=15,r=Wm(o=>{let l=Ys+t*AE(i,s,o);return[mn(l)+e*(Gn-.3)+Tc(l,e<0?1:2),-(l-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;n.push({m:r,y:-.13})}return n}var AE=(n,e,t)=>n+(e-n)*t;function co(n,e,t,i=e,s=!1){let r=ts(n*7919+13),o=[2,3,5].map(T=>[T,r()*6.283,.13/Math.sqrt(T)*(.6+.8*r())]),l=s?9:18,a=s?[[1,.2,.5]]:[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],c=[],g=[],m=[],f=[];a.forEach(([T,d,u],y)=>{for(let v=0;v<=l;v++){let w=v/l*Math.PI*2,A=T*o.reduce((p,[b,C,R])=>p+R*Math.sin(b*w+C),1),S=Math.hypot(1,u);if(c.push(Math.cos(w)*A,d*t,Math.sin(w)*A*.8),g.push(Math.cos(w)*u/S*127,127/S,Math.sin(w)*u/S*127,127),m.push(...y<2?i:e,y?255:190),y&&v<l){let p=y*(l+1)+v,b=p-l-1;f.push(b,p,b+1,b+1,p,p+1)}}});let x=c.length/3,_=(a.length-1)*(l+1);c.push(0,t*.92,0),g.push(0,127,0,127),m.push(...e,255);for(let T=0;T<l;T++)f.push(_+T,x,_+T+1);return{n:x+1,pos:new Float32Array(c),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(f)}}function Xm(n,e,t=No,i=1){if(i>1)return RE(n,e,t,i);let s=n.length,r=new Float32Array(s*12),o=new Float32Array(s*8),l=new Uint16Array(s*6);n.forEach(({name:c,x:g,z:m,s:f},x)=>{let _=t[c]*f,T=e.indexOf(c),d=T%4/4,u=1-(T>>2)/4,[y,v,w,A]=$u[c];[[y,v],[w,v],[w,A],[y,A]].forEach(([S,p],b)=>{r.set([g+S*_,.02,m+p*_],(x*4+b)*3),o.set([d+(S+1)/8,u-(p+1)/8],(x*4+b)*2)}),l.set([0,2,1,0,3,2].map(S=>S+x*4),x*6)});let a=new Ni;return a.setAttribute("position",new si(r,3)),a.setAttribute("uv",new si(o,2)),a.setIndex(new si(l,1)),a.computeBoundingSphere(),a}function RE(n,e,t,i){let s=[],r=[],o=[];for(let{name:a,x:c,z:g,s:m}of n){let f=t[a]*m,x=e.indexOf(a),_=s.length/3,[T,d,u,y]=$u[a],v=f*(u-T)>7?i:f>4?2:1;for(let w=0;w<=v;w++)for(let A=0;A<=v;A++){let S=T+A/v*(u-T),p=d+w/v*(y-d);if(s.push(c+S*f,.02,g+p*f),r.push(x%4/4+(S+1)/8,1-(x>>2)/4-(p+1)/8),A<v&&w<v){let b=_+w*(v+1)+A,C=b+v+1;o.push(b,C,b+1,b+1,C,C+1)}}}let l=new Ni;return l.setAttribute("position",new si(new Float32Array(s),3)),l.setAttribute("uv",new si(new Float32Array(r),2)),l.setIndex(s.length/3>65535?new si(new Uint32Array(o),1):new si(new Uint16Array(o),1)),l.computeBoundingSphere(),l}function cl(n,e){let i=[],s=[],r=[],o=[],l=[30,50,70,90,110,130,155,190,240,320];l.forEach((c,g)=>{for(let m=0;m<=40;m++){let f=m/40*Math.PI*2;if(i.push(Math.sin(f)*c,-.3,-Math.cos(f)*c),s.push(0,127,0,127),r.push(...n,255),g<l.length-1&&m<40){let x=g*41+m,_=x+40+1;o.push(x,x+1,_,_,x+1,_+1)}}});let a=new bt(Gt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return a.frustumCulled=!1,a.renderOrder=-8,a}function ky(n,e,t){let i=ih(),s={ground:gt({ground:!0,lump:.5}),floor:gt({ground:!0,tracks:!0,lump:.5}),dunes:gt({round:!0,lump:.55,freq:.085}),stuff:gt({lump:.5,freq:.24}),back:gt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:gt({foam:!0,round:!0,lump:.6,freq:.3}),shade:jn(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new Rt;n.add(r);let o=gt({water:!0,lump:.5}),l=gt({ground:!0,lump:.4}),a=Object.keys(No),c=[],g=[],m=null,f=Fn("#3f97cc"),x=Fn("#7cc3e6");for(let S=0;S<dn/zt;S++){let p=ts(1e3+S*77),b=[],C=[],R=[],P=[],z=[],L=ts(500+S*131),H=(J,le,Z,Y,de,ve,De=.25)=>{for(let ne=0;ne<12;ne++){let Xe=p()*zt,pe=S*zt+Xe,_e=le*(Z+(Y-Z)*Math.pow(p(),1.4)),j=de+(ve-de)*p(),xe=mn(pe)+_e,He=-Xe,tt=(J.startsWith("gum")?5.5:1.6)*j;if(!(Ny(pe,_e)||Math.abs(_e)-Math.abs(Rs(pe))*2<Z-.5||b.some(me=>Math.hypot(me.x-xe,me.z-He)<tt+me.room))){b.push({n:J,x:xe,z:He,s:j,r:(p()-.5)*De*2,tint:.94+p()*.1,room:tt*.6}),No[J]&&C.push({name:J,x:xe,z:He,s:j});return}}},F=()=>p()<.5?-1:1,k=J=>J[Math.floor(p()*J.length)];for(let J of[-1,1])if(L()<.75){let le=L()*zt,Z=S*zt+le,Y=J*(34+L()*22),de=.8+L()*.6;if(Math.abs((Z%dn+dn)%dn-Ys)<32)continue;let ve=mn(Z)+Y;b.push({x:ve,z:-le,room:11*de}),P.push({x:ve,z:-le,s:de,r:(L()-.5)*.9}),C.push({name:"dune",x:ve,z:-le,s:de})}for(let J=0;J<13;J++){let le=L()*zt,Z=S*zt+le,Y=1.6+L()*L()*5,de=L()<.5?-1:1,ve=de*(Gn+3.6+Y*1.3+L()*34);if(Math.abs((Z%dn+dn)%dn-Ys)<14+Y*1.3||Math.abs(ve)-Math.abs(Rs(Z))*Y<Gn+Y*1.3)continue;let De=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(L()*4)];R.push({m:co(S*20+J,De,.15/Y),x:mn(Z)+ve,z:-le,s:Y,r:L()*6})}for(let J=0;J<5;J++){let le=(J+.2+L()*.6)*zt/5,Z=S*zt+le,Y=.7+L()*.9,de=(L()-.5)*2*(J%2?9:3.6);Ny(Z,de)||(z.push({m:co(S*9+J+700,f,.06/Y,x),x:mn(Z)+de,z:-le,s:Y,r:L()*6,y:.012}),g.push({s:Z,o:de,r:Y}))}for(let J=0;J<6;J++)H(k(["gum1","gum2","gum3"]),J%2?1:-1,12,52,.85,1.2);for(let J=0;J<13;J++)H("spinifex",F(),11,34,.8,1.45,3);for(let J=0;J<4;J++)H(k(["rock1","rock2"]),J%2?1:-1,12.8,28,.7,1.7);H("mound",F(),13,26,.9,1.3);for(let J=0;J<26;J++){let le=p()*zt,Z=S*zt+le,Y=F(),de=Y*(Gn+.5+p()*p()*6.5),ve=.12+p()*.24,De=p()<.5?[205,98,62]:[240,188,138];Math.abs(Z-Ys)<13||b.push({n:"crumb",c:De,x:mn(Z)+de,y:ve*.25,z:-le,s:ve,r:p()*6,room:0})}let M=new Rt,V=["","Far"].map(J=>{let le=new Rt,Z=new bt(Gt(Ti([{m:nh(S,J?24:60)},...R,...S===Math.floor(Ys/zt)?TE():[]])),s.floor);if(Z.renderOrder=-7,J||i.press(Z.geometry,S),le.add(Z,new bt(Gt(Ti(b.filter(Y=>Y.n).map(({n:Y,c:de,...ve})=>{let De=e[Y+J];return{...ve,m:de?{...De,col:De.col.map((ne,Xe)=>(Xe&3)===3?ne:de[Xe&3])}:De}}))),s.stuff)),P.length){let Y=new bt(Gt(Ti(P.map(de=>({...de,m:e["dune"+J]})))),s.dunes);Y.renderOrder=-1,le.add(Y)}return M.add(le),le}),O=new bt(Xm(C,a),s.shade);if(O.renderOrder=-4,M.add(O),S===Math.floor(Ys/zt)&&(m=new bt(Gt(EE()),s.foam),m.frustumCulled=!1,M.add(m)),S===Math.floor(Ys/zt))for(let J of[!1,!0]){let le=new bt(Gt(ME(J)),J?o:s.ground);le.renderOrder=J?-5:-6,M.add(le)}let U=new bt(Gt(Ti(z)),l);U.renderOrder=-5,U.visible=!1,M.add(U),r.add(M),c.push({g:M,detail:V,pool:U})}let _=ts(5),T=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([S,p,b])=>T.push({m:e["hill"+p],x:Math.sin(S)*265,z:-Math.cos(S)*265,y:5,s:b,r:-S}));let d=new Rt;for(let S of T){let p=new bt(Gt(Ti([S])),s.back);p.renderOrder=-9,d.add(p)}let u=[];for(let S=0;S<11;S++){let p=S/11*6.283+_()*.3-.2,b=(S%3?30:48)+_()*20;u.push({m:e[S%2?"cloud1":"cloud2"],x:Math.sin(p)*270,y:b,z:-Math.cos(p)*270,s:1.5+_()*1,r:-p})}let y=new bt(Gt(Ti(u)),gt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));y.frustumCulled=!1;let v=cl(Gm,s.ground),w=!1,A=!1;return y.renderOrder=-9,r.add(d,y,v),{root:r,ground:s.ground,clouds:y.material,pools:g,under:i,foggy(S){A=S,d.visible=y.visible=!S},rainy(S){for(let p of c)p.pool.visible=w||S},update(S,p,b,C=!1,R=!1){let P=C?380:130,z=C?-240:-zt-40,L=C?-360:-zt-18;for(let F=0;F<c.length;F++){let k=R?S-(F+1)*zt:F*zt-S;k-=Math.floor((k+P)/dn)*dn;let M=c[F],V=k>62||k<z;M.g.position.z=R?k+zt-S:-(S+k),M.g.visible=w||(A?k<xa+8&&k>L:k<300&&k>L),M.detail[0].visible=w||!V,M.detail[1].visible=w||V}let H=m.parent.position.z-p.z;m.visible=w||(C||R?H>-62&&H<220:H>-220&&H<62),d.position.set(p.x*.85,0,p.z),v.position.set(p.x,0,p.z),y.position.copy(d.position),y.rotation.y=b*.002},showAll(S){w=S,S&&(d.visible=y.visible=!0);for(let p of c)p.pool.visible=S;for(let p of c)p.g.traverse(b=>{b.frustumCulled=!S})}}}var zy=[250,244,250,246,244,234,250,245,251,247,249,235,252,243,247,245],By=[293,289,243,278,291,311,258,272,267,298,284,258,271,293,261,271],Hy=[999,999,339,307,295,308,282,370,321,372,299,370,312,274,341,999,195,225,255,285,243,293,339,265,290,263,339,291,300,284,340,302,290,238,340,313,328,259,320,371,297,306,258,371];var{sin:sh,cos:rh,abs:$s,min:W5,max:G5,floor:u0,PI:Ym,hypot:Vy}=Math;var qy=Fn("#8cc04c"),CE=[qy,Fn("#a86d47"),Fn("#93593a"),Fn("#c18a5c")],Xy=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],ul=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],ko=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],Ac=(n,e)=>{let t=$s(((n-e)%dn+dn)%dn);return Math.min(t,dn-t)},Wy=(n,e)=>Ac(n,Os)<5&&$s(e)<13||Ac(n,ll)<17&&$s(e)<24||Ac(n,_a)<14&&e>2&&e<15||Ac(n,ur)<14&&$s(e)<9||ko.some(t=>Ac(n,t.at)<5&&$s(e)<19)||ul.some(t=>Ac(n,t.at)<7&&$s(e)<14),hr=(n,e,t)=>{let i=Fn(Er[e]),s=Fn(t),r=n.col.slice();for(let o=0;o<r.length;o+=4)$s(r[o]-i[0])+$s(r[o+1]-i[1])+$s(r[o+2]-i[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...n,col:r}},IE="#f37fb4",PE="#a67be2",LE="#5ea9ee",DE=24,NE={bloom:["petal",IE,PE,LE,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},Gy=(n,e)=>({...n,col:n.col.map((t,i)=>(i&3)===3?t:e[i&3])});function $m(n,{k:e,under:t,mats:i,models:s,kinds:r,shadows:o,blue:l,items:a,dark:c,pads:g,humps:m=[],wet:f,ground:x,cut:_}){let T=new Rt,d=["","Far","Dot"].map(w=>{let A=w&&"Far",S=new Rt,p=new bt(l0(Ti([{m:x(w?24:60)},...typeof g=="function"?g(w):g])),i.floor);if(p.renderOrder=-7,w||t.press(p.geometry,e),S.add(p),m.length){let b=new bt(Gt(Ti(m.map(C=>({...C,m:Gy(s["dune"+A],Xy[1])})))),i.dunes);b.renderOrder=-1,S.add(b)}return T.add(S),S}),u=[0,1].map(w=>["","Far","Dot"].map(A=>{let S=new bt(a0(a.filter(p=>p.n&&-p.z>=zt/2==!!w).map(({n:p,c:b,v:C,away:R,...P})=>({...P,m:b?Gy(s[p+(A&&"Far")],b):r[p+(A||(R?"Far":""))][C]}))),i.stuff);return T.add(S),S})),y=new bt(Xm(c,Object.keys(o),o,_),i.shade);y.renderOrder=-4,T.add(y);let v=new bt(Gt(Ti(f)),l);return v.renderOrder=-5,v.visible=!1,T.add(v),n.add(T),{g:T,detail:d,halves:u,pool:v}}function Yy(n,e,t){Wr(1);let i=ih(),s=new Rt;n.add(s);let r={ground:gt({ground:!0,lump:.5}),floor:gt({ground:!0,tracks:!0,lump:.5}),dunes:gt({round:!0,lump:.55,freq:.085}),stuff:gt({lump:.5,freq:.24}),back:gt({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:jn(t,.6),melt:[0,1,2,3].map(()=>gt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=gt({ground:!0,lump:.4}),l=[],a=[],c=Fn("#3f97cc"),g=Fn("#7cc3e6"),m={};for(let w of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let A of["","Far","Dot"]){let S=NE[w];m[w+A]=S?S.slice(1).map(p=>hr(e[w+A],S[0],p)):[e[w+A]]}for(let w=0;w<dn/zt;w++){let A=ts(3100+w*91),S=ts(900+w*137),p=[],b=[],C=[],R=[],P=[],z=()=>A()<.5?-1:1,L=(F,k,M,V,O,U,J,le)=>{for(let Z=0;Z<14;Z++){let Y=A()*zt,de=w*zt+Y,ve=k*(M+(V-M)*Math.pow(A(),1.35)),De=O+(U-O)*A(),ne=mn(de)+ve,Xe=-Y,pe=J*De;if(!(Wy(de,ve)||$s(ve)-$s(Rs(de))*2<M-.5||p.some(_e=>Vy(_e.x-ne,_e.z-Xe)<pe+_e.room))){p.push({n:F,away:$s(ve)>DE,v:u0(A()*m[F].length),x:ne,z:Xe,s:De,r:le===void 0?A()*6.28:(A()-.5)*le+(A()<.3?Ym:0),tint:.95+A()*.08,room:pe*.6}),b.push({name:F,x:ne,z:Xe,s:De});return}}};if(w===5){let F=w*zt+26,k=-23,M=mn(F)+k;p.push({n:"can",v:0,x:M,z:-26,s:1.5,r:.5,tint:1,room:8}),b.push({name:"can",x:M,z:-26,s:1.5})}for(let F of[-1,1])if(S()<.8){let k=S()*zt,M=w*zt+k,V=F*(36+S()*22),O=.8+S()*.6,U=mn(M)+V;if(p.some(J=>Vy(J.x-U,J.z+k)<18))continue;R.push({x:U,z:-k,s:O,r:(S()-.5)*.9,tint:.97+S()*.06}),p.push({x:U,z:-k,room:10*O})}for(let F=0;F<13;F++){let k=S()*zt,M=w*zt+k,V=1.6+S()*S()*5,O=(S()<.5?-1:1)*(Gn+3.6+V*1.3+S()*34);$s(O)-$s(Rs(M))*V<Gn+V*1.3||C.push({m:co(w*20+F+400,Xy[u0(S()*4)],.15/V),x:mn(M)+O,z:-k,s:V,r:S()*6})}for(let F=0;F<5;F++){let k=(F+.2+S()*.6)*zt/5,M=w*zt+k,V=.7+S()*.9,O=(S()-.5)*2*(F%2?9:3.6);Wy(M,O)||(P.push({m:co(w*9+F+900,c,.06/V,g),x:mn(M)+O,z:-k,s:V,r:S()*6,y:.012}),a.push({s:M,o:O,r:V}))}let H=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let F=0;F<14;F++)L(H[(F*3+w)%8],F%2?1:-1,F<9?12:24,F<9?24:56,.88,1.2,F<9?2.9:3.6,1);for(let F=0;F<2;F++)L("toadstool",F%2?1:-1,13.5,30,.6,1.25,3);for(let F=0;F<8;F++)L("tuft",z(),12.2,38,.8,1.4,1.5);for(let F=0;F<5;F++)L("clover",z(),11.5,24,.75,1.25,1.4,1.4);w%2&&L("ladybird",z(),12,15.5,1.1,1.5,1.4);for(let F=0;F<16;F++){let k=A()*zt,M=w*zt+k,V=z()*(Gn+.5+A()*A()*5.5),O=.14+A()*.26;p.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][u0(A()*3)],x:mn(M)+V,y:O*.25,z:-k,s:O,r:A()*6,room:0})}l.push($m(s,{k:w,under:i,mats:r,models:e,kinds:m,shadows:Yu,blue:o,items:p,dark:b,pads:C,humps:R,wet:P,ground:F=>nh(w,F,CE,!1)}))}Wr(0);let f=ts(8),x=new Rt,_=18,T=2*Ym,d=(w,A,S)=>{let p=[],b=[],C=[],R=[];for(let L=0;L<=4;L++){let H=w+(A-w)*L/4;[[S-2,.2],[S-1.4,0],[S+1.4,0],[S+2,-.6]].forEach(([F,k],M)=>{if(p.push(sh(H)*268,F,-rh(H)*268),b.push(-sh(H)*120,-k*127,rh(H)*120,90),C.push(248,239,225,M?235:190),L&&M){let V=L*4+M,O=V-4;R.push(O-1,V-1,O,O,V-1,V)}})}return{n:p.length/3,pos:new Float32Array(p),nrm:new Int8Array(b),col:new Uint8Array(C),idx:new Uint16Array(R)}};for(let w=0;w<_;w++){let A=T/_,S=-A/2,p=A/2,b=[{m:d(S,p,13)},{m:d(S,p,27)}];for(let R=0;R<6;R++){let P=S+(R+.5)/6*(p-S);b.push({m:e.picket,x:sh(P)*266,z:-rh(P)*266,y:-4+f()*1.2,s:1.95+f()*.1,r:-P+(f()-.5)*.06})}for(let R=0;R<2;R++){let P=S+(R+.5)/2*(p-S),z=238+R%2*11,L=1.85+f()*.45;b.push({m:e.hedge,x:sh(P)*z,z:-rh(P)*z,y:1+f()*2,s:L,r:-P+(f()<.5?Ym:0)+(f()-.5)*.12,tint:.92+f()*.1})}let C=new bt(Gt(Ti(b)),r.back);C.renderOrder=-9,C.rotation.y=-(w+.5)*A,x.add(C)}let u=[];for(let w=0;w<11;w++){let A=w/11*6.283+f()*.3,S=(w%3?36:54)+f()*20;u.push({m:e[w%2?"cloud1":"cloud2"],x:sh(A)*275,y:S,z:-rh(A)*275,s:1.5+f()*1,r:-A})}let y=new bt(Gt(Ti(u)),gt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));y.frustumCulled=!1,y.renderOrder=-8.9;let v=cl(qy,r.ground);return s.add(x,y,v),oh({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:y,plain:v,seen:zy})}function oh({root:n,under:e,mats:t,chunks:i,pools:s,back:r,clouds:o,plain:l,at:a=null,aside:c=null,sky:g=null,snug:m=!1,height:f=S=>S.y,bands:[x,_,T,d]=[30,32,78,81],lod:[u,y,v]=[330,-240,-370],seen:w=[],low:A=6}){let S=!1,p=!1,b=!1,C=!1,R={lo:0,hi:0,z:0,sides:[[0,0,0],[0,0,0]]},P=[x,_],z=[T,d],L=t.melt;L[0].uniforms.uMelt.value.set(x,_,1),L[1].uniforms.uMelt.value.set(x,_,0),L[2].uniforms.uMelt.value.set(T,d,1),L[3].uniforms.uMelt.value.set(T,d,0);for(let H of i)H.halves.forEach(F=>{F[0].material=[t.stuff,L[0]],F[1].material=[t.stuff,L[1],L[2]],F[2].material=[t.dots||t.stuff,L[3]]}),H.strips=H.detail.map(F=>F.children.filter(k=>k.geometry.marks));return{chunks:i,root:n,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(H){p=H,r.visible=o.visible=!H,g&&H&&(g.visible=!1)},rainy(H){for(let F of i)F.pool.visible=S||H;g&&(g.visible=S||!H)},update(H,F,k,M=!1,V=!1){b=M||V||f(F)>A;let O=M?380:130,U=M?y:-zt-40,J=M?v:-zt-18;for(let le=0;le<i.length;le++){let Z=i[le],Y=V?H-(le+1)*zt:le*zt-H;Y-=u0((Y+O)/dn)*dn,a&&(Y=a(Z,H,V,Y));let de=Y>140||Y<U-60?2:Y>50||Y<U?1:0;Z.g.position.z=V?Y+zt-H:-(H+Y),Z.g.visible=S||(p?Y<xa+8&&Y>J:Y<u&&Y>J),Z.detail.forEach((ve,De)=>{ve.visible=S||De===de})}r.position.set(F.x*.85,0,F.z),l.visible=S||!m||F.y>12,l.position.x=F.x,l.position.z=F.z,o.position.copy(r.position),o.rotation.y=k*.002,g&&g.position.copy(r.position)},focus(H,F){if(S||!n.visible)return;if(Ly(H,u+40,R),F){R.lo=-1e6,R.hi=1e6;for(let M of R.sides)M.fill(0)}let k=p?xa+20:1e9;for(let M=0;M<i.length;M++){let V=i[M];if(!V.g.visible)continue;let O=V.g.position.z;V.strips.forEach((U,J)=>{if(V.detail[J].visible)for(let le of U)Dy(le,O,R)}),V.halves.forEach((U,J)=>{let le=O-zt*((J&1)+.5)/2<R.z,Z=!!c&&c(V,J);Z?U[0].visible=!1:c0(U[0],O,R,le,0,_,null,P),c0(U[1],O,R,le,Z?0:x,d,Z?null:P,z),le&&!b&&!C&&!F&&R.z-(O-(J&1)*zt/2)>(w[M*2+(J&1)]??1e9)?U[2].visible=!1:c0(U[2],O,R,le,T,k,z,null)})}},beyond(H){C=H},showAll(H){if(S=H,H)for(let F of i){for(let k of F.halves)for(let M of k){let V=M.geometry;V.groups.length=0,(F===i[0]?M.material:[0]).forEach((O,U)=>V.addGroup(0,1e9,U)),M.visible=!0}for(let k of F.strips)for(let M of k)M.geometry.setDrawRange(0,1/0)}H&&(r.visible=o.visible=!0),g&&H&&(g.visible=!0);for(let F of i)F.pool.visible=H;for(let F of[...i.map(k=>k.g),r])F.traverse(k=>{k.frustumCulled=!H})}}}var{sin:ks,cos:hl,abs:zo,max:UE,floor:h0,PI:$y,hypot:Jy}=Math,FE=Fn("#4d8a5c"),OE=[FE,Fn("#b0705f"),Fn("#965a50"),Fn("#c98b74")],kE=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(Fn),zE=[75,62,52,44,37,31,25,20,15,10.5],fl=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],lh=[{at:205},{at:685}],dl=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],Zm=13.8,Km=[84,104,146,228,318,408,432],ah=(n,e)=>{let t=zo(((n-e)%dn+dn)%dn);return Math.min(t,dn-t)},BE=ur+Zm+3,Jm=(n,e)=>ah(n,Os)<6&&zo(e)<14||ah(n,_a)<14&&e>2&&e<15||ah(n,BE)<25&&zo(e)<14||fl.some(t=>ah(n,t.at)<6&&zo(e)<20)||dl.some(t=>ah(n,t.at)<7&&e*t.side>0&&zo(e)<26),HE={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function VE(n,e,t,i){let s=ts(n*6151+7),r=[2,3].map(_=>[_,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],l=[],a=[],c=[],g=[],m=e.map(_=>_*.86);o.forEach(([_,T,d],u)=>{for(let y=0;y<=t;y++){let v=y/t*$y*2,w=_*(1+.05*hl(6*v)+r.reduce((S,[p,b,C])=>S+C*ks(p*v+b),0)),A=Jy(1,d);if(l.push(hl(v)*w,T*i,ks(v)*w*.87),a.push(hl(v)*d/A*127,127/A,ks(v)*d/A*127,127),c.push(...u||t<10?e:m,u||t<10?255:170),u&&y<t){let S=u*(t+1)+y,p=S-t-1;g.push(p,S,p+1,p+1,S,S+1)}}});let f=l.length/3,x=(o.length-1)*(t+1);l.push(0,i*1.25,0),a.push(0,127,0,127),c.push(...e,255);for(let _=0;_<t;_++)g.push(x+_,f,x+_+1);return{n:f+1,pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(c),idx:new Uint16Array(g)}}function Zy(n,e,t){Wr(2);let i=ih(),s=new Rt;n.add(s);let r={ground:gt({ground:!0,lump:.5}),floor:gt({ground:!0,tracks:!0,lump:.5}),dunes:gt({round:!0,lump:.55,freq:.085}),stuff:gt({lump:.5,freq:.24}),shade:jn(t,.6),melt:[0,1,2,3].map(()=>gt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=gt({ground:!0,lump:.4}),l=[],a=[],c=Fn("#3f7fcc"),g=Fn("#86a8ea"),m={};for(let v of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let w of["","Far","Dot"]){let A=HE[v];m[v+w]=A?A.slice(1).map(S=>hr(e[v+w],A[0],S)):[e[v+w]]}for(let v of["","Far","Dot"])m["garland"+v]=m["garland"+v].map(w=>{let A=w.nrm.slice();for(let S=3;S<A.length;S+=4)A[S]=-UE(1,A[S]);return{...w,nrm:A}});for(let v=0;v<dn/zt;v++){let w=ts(5200+v*97),A=ts(1700+v*149),S=[],p=[],b=[],C=()=>w()<.5?-1:1,R=(F,k,M,V,O,U,J,le)=>{for(let Z=0;Z<14;Z++){let Y=w()*zt,de=v*zt+Y,ve=k*(M+(V-M)*Math.pow(w(),1.3)),De=O+(U-O)*w(),ne=mn(de)+ve,Xe=-Y,pe=J*De;if(!(Jm(de,ve)||zo(ve)-zo(Rs(de))*2<M-.5||S.some(_e=>Jy(_e.x-ne,_e.z-Xe)<pe+_e.room))){S.push({n:F,away:zo(ve)>24,v:h0(w()*m[F].length),x:ne,z:Xe,s:De,r:le===void 0?w()*6.28:(w()-.5)*le,tint:.95+w()*.08,room:pe*.6}),zo(ve)<22&&p.push({name:F,x:ne,z:Xe,s:De});return}}};for(let F of[-1,1])for(let k=0;k<12;k++){let M=(k+.5+(F>0?.25:-.1))*5,V=v*zt+M,O=F*(11.6+.25*ks(k*2.1+v)),U=.98+.26*ks(k*1.9+v*2+F);Jm(V,O)||(S.push({n:"scute",v:0,x:mn(V)+O,z:-M,s:U,r:-Math.atan(Rs(V))+.1*ks(k*3.3),tint:.96+.06*ks(k*2.7),room:.7}),p.push({name:"scute",x:mn(V)+O,z:-M,s:U}))}let P=F=>{let k=[],M=F==="Dot"?2:F?3:5,V=F==="Dot"?5:F?6:10;for(let O=0;O<18;O++)for(let U of[-1,1])for(let J=0;J<M;J++){let le=ts(v*5e3+O*40+J*2+(U>0?1:0)+3),Z=(O+.25+J%2*.5)*zt/18,Y=v*zt+Z,de=1.72+.2*le(),ve=U*(7.5+J*3.15+.2*le());k.push({m:VE(O*31+J*7+v,kE[h0(le()*5)],V,.17/de),x:mn(Y)+ve,z:-Z,s:de,r:(le()-.5)*.3})}return k};for(let F=0;F<5;F++){let k=(F+.2+A()*.6)*zt/5,M=v*zt+k,V=.7+A()*.9,O=(A()-.5)*2*3.6;Jm(M,O)||(b.push({m:co(v*9+F+1100,c,.06/V,g),x:mn(M)+O,z:-k,s:V,r:A()*6,y:.012}),a.push({s:M,o:O,r:V}))}let z=(F,k,M,V,O,U=0,J=!0)=>{let le=mn(k)+M,Z=-(k-v*zt);S.push({n:F,away:!1,v:0,x:le,z:Z,s:V,r:O-Math.atan(Rs(k)),tint:.95+w()*.08,room:U}),J&&p.push({name:F,x:le,z:Z,s:V})},L=Km.filter(F=>h0(F/zt)===v);for(let F of L){z("garland",F,0,1,0,0,!1);for(let k of[-1,1])z("fig",F,k*(15.4+.4*ks(F)),1.12+.08*ks(F*k),k+F,2.6)}for(let F of[-1,1])for(let k=0;k<7;k++){let M=v*zt+(k+.5)*zt/7;z("thicket",M,F*(21.8+.9*ks(k*2.4+v+F)),1.04+.16*ks(k*1.7+v*3+F),-F*$y/2+.12*ks(k*3.1),0)}let H=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let F=0;F<12-L.length*2;F++)R(H[(F*2+v)%7],F%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let F=0;F<4;F++)R(["fig","fanpalm","fig"][F%3],F%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let F=0;F<6;F++)R("bigleaf",F%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let F=0;F<4;F++)R("hibiscus",F%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let F=0;F<8;F++)R("fern",C(),13,18.5,.8,1.35,1.1);for(let F=0;F<14;F++){let k=w()*zt,M=v*zt+k,V=C()*(Gn+.4+w()*w()*4.5),O=.14+w()*.22;S.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][h0(w()*3)],x:mn(M)+V,y:O*.25,z:-k,s:O,r:w()*6,room:0})}l.push($m(s,{k:v,under:i,mats:r,models:e,kinds:m,shadows:rl,blue:o,items:S,dark:p,pads:P,wet:b,cut:4,ground:F=>nh(v,F,OE,!1,zE)}))}Wr(0);let f=ts(15),x=new Rt,_=[],T=[];for(let v=0;v<9;v++){let w=v/9*6.283+f()*.3,A=(v%3?34:56)+f()*18;_.push({m:e[v%2?"cloud1":"cloud2"],x:ks(w)*285,y:A,z:-hl(w)*285,s:1.2+f()*.8,r:-w,tint:1})}for(let v of _)v.m={...v.m,col:v.m.col.map((w,A)=>w*[.93,.7,.9,1][A&3])};for(let v=0;v<64;v++){let w=v*2.39996,A=.055+.62*Math.pow(f(),1.5),S=330;T.push({m:e.star,x:ks(w)*hl(A)*S,y:ks(A)*S,z:-hl(w)*hl(A)*S,s:1.5+f()*1.7,r:-w})}let d=new bt(Gt(Ti(_)),gt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));d.frustumCulled=!1,d.renderOrder=-8.9;let u=new bt(Gt(Ti(T)),gt({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));u.frustumCulled=!1,u.renderOrder=-9.6;let y=cl(Fn("#3f7d63"),r.ground);return y.position.y=-2.4,s.add(x,d,u,y),oh({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:d,plain:y,sky:u,snug:!0,bands:[21,23,54,57],seen:By,low:8.4,lod:[262,-70,-262]})}var{sin:uo,cos:Rc,abs:ns,min:p0,max:fh,floor:Ar,ceil:Qm,PI:WE,hypot:eg}=Math,Bo=2*WE,uh=(n,e,t)=>n+(e-n)*t,Gr=44,as=122,ml=232,Ui={at:570,lane:1},gl=[{at:412,lane:1},{at:846,lane:1}],ba=[{at:465,lane:-1},{at:825,lane:-1}],ig=[{at:555,lane:-1},{at:655,lane:1}],Cc=[{at:76},{at:735,lane:-1},{at:748,lane:1}],jy=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],Ho=300,Ic=698,Sa={from:886,to:1030,off:7.6},Qy=[375,645],g0=Fn("#83b84a"),GE=[g0,Fn("#b3835a"),Fn("#9a6c48"),Fn("#c99c6e")],tg=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(Fn),Ky=[112,96,80,66,54,44,35,27,20,14,8.5],hh=Gn+.16,f0=7,pl=qm(GE),ng=n=>{if(n<=pl[0][0]||n>=pl[pl.length-1][0])return[0,0,g0,0];let e=1;for(;pl[e][0]<n;)e++;let t=pl[e-1],i=pl[e],s=(n-t[0])/(i[0]-t[0]);return[uh(t[1],i[1],s),uh(t[2],i[2],s),t[3].map((r,o)=>uh(r,i[3][o],s)),uh(t[5]||0,i[5]||0,s)]},qE=(n,e)=>{let t=.5+.3*uo(n*Bo/480*9+e*.055)+.26*uo(n*Bo/480*23-e*.09+1)+.14*uo(e*.21+n*Bo/480*5),i=fh(0,p0(3.999,t*4)),s=Ar(i);return tg[s].map((r,o)=>uh(r,tg[s+1][o],i-s))};function XE(n,e){let i=[],s=[],r=[],[o,l,a]=[1,2,4].map(m=>Array.from({length:40/m},()=>[]));for(let m of e?[-1,1]:[0]){let f=[...m<=0?Ky.map(d=>({out:-d})):[],...m>0?Array.from({length:f0},(d,u)=>({f:1-u/f0})):[],...pl.map(d=>({p:d})),...m<0?Array.from({length:f0},(d,u)=>({f:(u+1)/f0})):[],...m>=0?Ky.slice().reverse().map(d=>({out:d})):[]],x=f.length,_=i.length/3;for(let d=0;d<=40;d++){let u=n+d/40*zt,y=e?Kn(u):0,v=ri(u),w=ri(u+.5);for(let A of f){let S,p=0,b=0,C=null,R=0;if(A.out)S=m*y+A.out;else if(A.p){let[M,,,,V]=A.p,O=M+(V?Tc(u,V):0);S=m*y+O,[,p,b,C,,R=0]=A.p,m&&S*m<0&&(S=0,[p,b,C,R]=ng(-m*y))}else{let M=p0(hh+A.f*fh(0,y-hh),y);S=m*(y-M),y<=hh&&([p,b,C,R]=ng(-m*y))}let P=Tr(u,S),z=v+S,L=(Tr(u,S+.5)-P)*2,H=(Tr(u+.5,z-w)-P)*2,F=b+L,k=eg(F,1,H);(!C||C===g0)&&(C=qE(u,S)),i.push(z,P+p,-(u-n)),s.push(-F/k*127,127/k,H/k*127,127-32*R),r.push(C[0],C[1],C[2],255)}}let T=(d,u)=>{for(let y=40-u;y>=0;y-=u)for(let v=0;v<x-1;v++){let w=_+y*x+v,A=w+u*x;d[40/u-1-y/u].push(w,w+1,A,A,w+1,A+1)}};T(o,1),T(l,2),T(a,4)}let c=Gt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o.flat())}),g=m=>{let f=new Ni;for(let x of["position","nrm","col"])f.setAttribute(x,c.attributes[x]);return f.setIndex(new si(new Uint16Array(m.flat()),1)),f.boundingSphere=c.boundingSphere,f};return[c,g(l),g(a)].map((m,f)=>{let x=[o,l,a][f],_=x.length,T=zt/_,d=new Uint32Array(_+1);return x.forEach((u,y)=>{d[y+1]=d[y]+u.length}),m.marks={z0:Float32Array.from({length:_},(u,y)=>-(_-y)*T),z1:Float32Array.from({length:_},(u,y)=>-(_-y-1)*T),at:d},m})}var jm=({m:n,x:e,z:t,s:i=1,r:s=0,tint:r},o)=>{let l=Rc(s)*i,a=uo(s)*i,c=new Float32Array(n.n*3),g=n.nrm.slice(),m=Rc(s),f=uo(s);for(let x=0;x<n.n;x++){let _=n.pos[x*3],T=n.pos[x*3+2],d=_*l+T*a+e,u=T*l-_*a+t,y=o-u;c[x*3]=d,c[x*3+1]=n.pos[x*3+1]*i+Tr(y,d-ri(y)),c[x*3+2]=u;let v=n.nrm[x*4],w=n.nrm[x*4+2];g[x*4]=v*m+w*f,g[x*4+2]=w*m-v*f}return{m:{...n,pos:c,nrm:g},tint:r}},ev=Object.keys(ol),YE=Qm(ev.length/4);function $E(n,e){let t=[],i=[],s=[];for(let{name:o,x:l,z:a,s:c}of n){let g=ol[o]*c,m=ev.indexOf(o),[f,x,_,T]=$u[o],d=fh(1,Qm(g*(_-f)/3.6)),u=fh(1,Qm(g*(T-x)/3.6)),y=t.length/3;for(let v=0;v<=u;v++)for(let w=0;w<=d;w++){let A=f+w/d*(_-f),S=x+v/u*(T-x),p=l+A*g,b=a+S*g,C=e-b;if(t.push(p,.04+Tr(C,p-ri(C)),b),i.push((m%4+(A+1)/2)/4,1-(Ar(m/4)+(S+1)/2)/YE),w<d&&v<u){let R=y+v*(d+1)+w,P=R+d+1;s.push(R,P,R+1,R+1,P,P+1)}}}let r=new Ni;return r.setAttribute("position",new si(new Float32Array(t),3)),r.setAttribute("uv",new si(new Float32Array(i),2)),r.setIndex(new si(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var d0=(n,e,t)=>t-(n.lane||0)*Kn(e),m0=(n,e)=>ns(n-Gr)<5&&ns(e)<10.5||Cc.some(t=>{let i=d0(t,n,e);return ns(n-t.at)<14&&i>2&&i<15.5})||ns(n-as)<13&&ns(e)<13||ns(n-ml)<7&&ns(e)<9||gl.some(t=>ns(n-t.at)<21&&ns(d0(t,n,e))<15)||ns(n-Ui.at)<15&&ns(d0(Ui,n,e))<18||ba.some(t=>{let i=d0(t,n,e);return ns(n-t.at)<20&&i>-14&&i<7.5})||ns(n-(dn*2+ur))<15&&ns(e)<11,ch={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function tv(n,e,t){Wr(3);let i=new Rt;n.add(i);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},l={ground:gt({ground:!0,lump:.5,...r}),floor:gt({ground:!0,tracks:!0,lump:.5,...r}),stuff:gt({...o,high:!0}),stiff:gt({...o,stiff:!0}),back:gt({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:jn(t,.6,!0),melt:[0,1,2,3].map(O=>gt({...o,high:O<3,stiff:O>2,melt:[0,1,1]}))};l.dots=l.stiff,l.floor.uniforms.uTint=l.ground.uniforms.uTint;let a=gt({ground:!0,lump:.4,...r}),c=[],g=[],m=Fn("#3f97cc"),f=Fn("#7cc3e6"),x={},_=[],T=(O,U)=>e[O+U]||e[O+"Far"]||e[O];for(let O of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let U of["","Far","Dot",...ch[O]?["Low"]:[]]){let J=ch[O],le=T(O,U);x[O+U]=J?J.slice(1).map(Z=>hr(le,J[0],Z)):[le]}let d=["turbine","homestead","rock1","bale","fence"],u=[...Array.from({length:dn/zt},(O,U)=>({k:U,base:U*zt,split:!1})),...Array.from({length:14},(O,U)=>({k:U%8,base:180+U*zt,split:!0}))];for(let{k:O,base:U,split:J}of u){dt.on=J;let le=U+(J?7e3:0),Z=ts(5100+le*13),Y=ts(2300+le*7),de=[],ve=[],De=[],ne=[],Xe=[],pe=[],_e=J?[-1,1]:[0],j=(h,ye)=>{let Ie=J?Kn(h):0;return p0(ns(ye+Ie),ns(ye-Ie))},xe=(h,ye)=>m0(h,ye)||!J&&m0(h+dn*2,ye),He=(h,ye,Ie,D,I,te=0,Ae=0,he={})=>{let Re=ri(ye)+Ie,Oe=-(ye-U);return de.push({n:h,v:Ae,x:Re,z:Oe,s:D,r:I,tint:.95+Z()*.08,room:te,away:j(ye,Ie)>21,...he}),ol[h]&&ve.push({name:h,x:Re,z:Oe,s:D}),de[de.length-1]},tt=(h,ye,Ie)=>{for(let D=0;D<12;D++){let I=U+Z()*zt,te=_e[Ar(Z()*_e.length)],Ae=J?Kn(I):0,he=h+(ye-h)*Math.pow(Z(),1.25),Re=te?Z()<.42?-te:te:Z()<.5?-1:1,Oe=te*Ae+Re*he;if(j(I,Oe)<h-.1||xe(I,Oe))continue;let G=ri(I)+Oe,Ne=-(I-U);if(!de.some(Ke=>eg(Ke.x-G,Ke.z-Ne)<Ie+Ke.room))return{run:I,u:Oe,e:j(I,Oe)}}return null};for(let h of _e)for(let ye of[-1,1])for(let Ie=0;Ie<10;Ie++){let D=U+(Ie+.5)*6,I=Ae=>ri(Ae)+h*(J?Kn(Ae):0)+ye*12.3,te=I(D)-ri(D);j(D,te)<12||xe(D,te)||de.push({n:"fence",v:0,x:I(D),z:-(D-U),s:1,r:Math.atan2(1,(I(D+3)-I(D-3))/6),tint:.94+Z()*.1,room:1.4,away:!1,drape:!0})}let me=J?[...U>=300&&U<840?[[-1,27+6*Z(),1.15]]:[],[O%2?1:-1,56+6*Z(),1.5]]:[[O%2?1:-1,55+7*Z(),1.5],...O%3===1?[[O%2?-1:1,60,1.35]]:[]];for(let[h,ye,Ie]of me){let D=U+12+Z()*36,I=h*((J?Kn(D):0)+ye);if(xe(D,I))continue;let te=-h*.25+(Z()-.5)*.5,Ae=He("turbine",D,I,Ie,te,5*Ie);Ae.away=ye>40,_.push({c:c.length,x:Ae.x,y:Tr(D,I)+15*Ie,z:Ae.z,s:Ie,yaw:te,turn:Z()*Bo,pace:.8+Z()*.4})}if(U===600&&J){He("homestead",622,2,1.5,.4,13);for(let[h,ye]of[[606,-6],[602,4],[640,9],[643,-2]])He("pine",h,ye,1+.2*Z(),Z()*6,2.4)}!J&&O===5&&He("homestead",U+30,-33,1.4,.5,13);for(let h=0;h<5;h++){let ye=tt(16,52,3.4);ye&&He("gum"+(1+Ar(Z()*3)),ye.run,ye.u,.95+Z()*.45,(Z()-.5)*1.2,2.4)}if(Y()<.7){let h=tt(24,46,5);if(h)for(let ye=-2;ye<=2;ye++){let Ie=h.run+ye*4.4,D=h.u+ye*1.1;Ie>U&&Ie<U+zt&&j(Ie,D)>17&&!xe(Ie,D)&&He("pine",Ie,D,.85+Z()*.3,Z()*6,1.8)}}for(let h=0;h<4;h++){let ye=tt(15.5,40,3.2);if(!ye)continue;let Ie=3+Ar(Z()*4);for(let D=0;D<Ie;D++){let I=D*2.4+h,te=1.5+.9*D**.7,Ae=ye.run+te*Rc(I),he=ye.u+te*uo(I);Ae<U+.5||Ae>U+zt-.5||j(Ae,he)<14||xe(Ae,he)||He(["graze","sheep","graze","doze"][Ar(Z()*4)],Ae,he,.95+Z()*.25,Z()*Bo,.6)}}if(J?O%2===0||O===5:O%3!==2){let h=tt(18,34,5);if(h)for(let ye=0,Ie=2+Ar(Y()*3);ye<Ie;ye++){let D=ye*2.1+Y(),I=ye?3.4+Y():0,te=h.run+I*Rc(D),Ae=h.u+I*uo(D);te<U+2||te>U+zt-2||j(te,Ae)<15.5||xe(te,Ae)||He(ye%2?"cowGraze":"cow",te,Ae,1+Y()*.15,Y()*Bo,1.8,0,{away:!0})}}if(Y()<.6){let h=tt(15.5,30,3);if(h)for(let ye=0;ye<3;ye++)He("bale",h.run+ye*2.3,h.u+.5*uo(ye*2),1,.3+ye*.2,1.1)}let je=(h,ye,Ie,D,I,te,Ae,he)=>{for(let Re=0;Re<I;Re++){let Oe=Ie+(Z()+Z()-1)*Ae,G=D+(Z()+Z()-1)*te,Ne=j(Oe,G);Oe<U+.3||Oe>U+zt-.3||Ne<9.7||ns(Ne-12.3)<.75||xe(Oe,G)||He(h,Oe,G,.62+Z()*.5,Z()*Bo,he,ye,{away:Ne>21?2:Ne>14?1:0})}};for(let h of _e)for(let ye of[-1,1])for(let Ie=0;Ie<(J?3:4);Ie++){let D=U+(Ie+.2+.6*Z())*zt/(J?3:4),I=Z()<.62?"posy":"spike";je(I,Ar(Z()*x[I].length),D,h*(J?Kn(D):0)+ye*10.6,5,1,5.5,0)}for(let h=0;h<(J?9:7);h++){let ye=tt(16,46,1.4),Ie=Z()<.7?"posy":"spike";ye&&je(Ie,Ar(Z()*x[Ie].length),ye.run,ye.u,8,3.6,3.6,0)}for(let h=0;h<2;h++){let ye=tt(14.5,34,2);ye&&He("rock1",ye.run,ye.u,1+Z(),Z()*6,1)}for(let h of _e)for(let ye=0;ye<12;ye++){let Ie=U+Z()*zt,D=h*(J?Kn(Ie):0)+(Z()<.5?-1:1)*(Gn+.5+Z()*Z()*4),I=.13+Z()*.2;j(Ie,D)<Gn+.4||de.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][Ar(Z()*3)],x:ri(Ie)+D,y:I*.25,z:-(Ie-U),s:I,r:Z()*6,room:0})}if(J?O%3===1:O%4===1){let h=tt(10.2,11,1.2)||tt(14,17,1.2);if(h){let ye=ri(h.run)+h.u,Ie=J?Math.sign(h.u)||1:0,D=h.u-Ie*(J?Kn(h.run):0);pe.push({m:e.snowman,x:ye,y:Tr(h.run,h.u),z:-(h.run-U),s:1.05,r:-Math.sign(D)*.5}),de.push({x:ye,z:-(h.run-U),room:2})}}for(let h=0;h<16;h++){let ye=U+Y()*zt,Ie=1.8+Y()*Y()*5,D=_e[Ar(Y()*_e.length)],I=D*(J?Kn(ye):0)+(Y()<.5?-1:1)*(11+Ie+Y()*38);if(j(ye,I)<10+Ie||ye-U<Ie||U+zt-ye<Ie)continue;let te=tg[Ar(Y()*5)],Ae={x:ri(ye)+I,z:-(ye-U),s:Ie,r:Y()*6};[ne,Xe].forEach((he,Re)=>he.push(jm({...Ae,m:co(le+h+40,te,.14/Ie,te,!!Re)},U)))}for(let h of _e)for(let ye=0;ye<4;ye++){let Ie=U+(ye+.2+Y()*.6)*zt/4,D=.7+Y()*.8,I=(Y()-.5)*6.8,te=h*(J?Kn(Ie):0)+I;xe(Ie,te)||J&&Kn(Ie)<9||De.push(jm({m:co(le+ye+900+h*9,m,.06/D,f),x:ri(Ie)+te,z:-(Ie-U),s:D,r:Y()*6},U))}let Ze=new Rt,Et=XE(U,J).map(h=>{let ye=new bt(h,l.floor);return ye.renderOrder=-7,ye}),ke=ne.length?[ne,Xe].map(h=>l0(Ti(h))):null,Le=({x:h,z:ye,y:Ie=0})=>Ie+Tr(U-ye,h-ri(U-ye))-.03,We=({n:h,c:ye,v:Ie,away:D,room:I,drape:te,...Ae},he)=>{let Re=ye?{...T(h,he&&"Far"),col:T(h,he&&"Far").col.map((Oe,G)=>(G&3)===3?Oe:ye[G&3])}:x[h+(he||(D?ch[h]&&D<2?"Low":"Far":""))][Ie];return te?{...jm({...Ae,m:Re},U),key:Ae.z,foot:1e6}:{...Ae,m:Re,y:Le(Ae),foot:d.includes(h)?1e6:Le(Ae)-(Ae.y||0)+.03}},Ge=["","Far","Dot"].map((h,ye)=>{let Ie=new Rt;if(Ie.add(Et[ye]),Ie.children[0].renderOrder=-7,ke){let D=new bt(ke[ye?1:0],l.floor);D.renderOrder=-6.8,Ie.add(D)}return Ze.add(Ie),Ie}),X=h=>h.x<ri(U-h.z),ht=(J?[0,1,2,3]:[0,1]).map(h=>{let ye=de.filter(Ie=>Ie.n&&-Ie.z>=zt/2==!!(h&1)&&(!J||X(Ie)===h<2));return["","Far","Dot"].map(Ie=>{let D=new bt(a0(ye.filter((I,te)=>Ie!=="Dot"||I.n!=="crumb"&&!(ch[I.n]&&te%2)).map(I=>We(Ie==="Dot"&&ch[I.n]?{...I,s:I.s*1.3}:I,Ie))),l.stuff);return Ze.add(D),D})}),Dt=new bt($E(ve,U),l.shade);Dt.renderOrder=-4,Ze.add(Dt);let _t=new bt(Gt(Ti(De)),a);_t.renderOrder=-5,_t.visible=!1,Ze.add(_t);let Se=pe.length?new bt(Gt(Ti(pe)),l.stiff):null;Se&&(Se.visible=!1,Ze.add(Se)),i.add(Ze),c.push({g:Ze,detail:Ge,halves:ht,pool:_t,snow:Se,run:J?U:void 0,base:U})}Wr(0),dt.on=!1;let y=[["rotor",6],["rotorFar",14],["rotorDot",26]].map(([O,U])=>{let J=new Gi(Gt(e[O]),gt({lump:.5,freq:.24,baked:!0,stiff:!0}),U);return J.frustumCulled=!1,i.add(J),J}),v=new Tn,w=new Tn,A=new Tn,S=new fe,p=ts(27),b=new Rt;for(let O=0;O<11;O++){let U=O/11*Bo+p()*.2-.2,J=1.55+p()*.5,le=new bt(Gt(e[O%2?"down1":"down2"]),l.back);le.position.set(uo(U)*268,-6,-Rc(U)*268),le.rotation.y=-U,le.scale.setScalar(J),le.renderOrder=-9,b.add(le)}let C=[];for(let O=0;O<12;O++){let U=O/12*Bo+p()*.3,J=(O%3?40:62)+p()*22;C.push({m:e[O%2?"cloud1":"cloud2"],x:uo(U)*285,y:J,z:-Rc(U)*285,s:1.4+p()*1.1,r:-U})}let R=new bt(Gt(Ti(C)),gt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));R.frustumCulled=!1,R.renderOrder=-8.9;let P=cl(g0,l.ground);i.add(b,R,P);let H=oh({root:i,under:{at(O,U){let J=0,le=0,Z=O;if(dt.on){Z=O+dt.shift,le=Kn(Z);let de=dt.m*le+U;J=de<0?-1:1,U=de-J*le,le<hh&&U*J<-le&&(U=-J*le)}let Y=ns(U);return Y>hh+.5?0:ng(Y>3.4?U-Tc(Z,U<0?1:2):U)[0]}},mats:l,chunks:c,pools:g,back:b,clouds:R,plain:P,at:(O,U,J,le)=>{if(!dt.on)return O.run===void 0?le:999;let Z=U+dt.shift,Y=de=>J?Z-de-zt:de-Z;if(O.run!==void 0)return Y(O.run);for(let de of[-1,0,2,3]){let ve=O.base+de*dn;if(ve>=180&&ve<1020)continue;let De=Y(ve);if(De>-150&&De<345)return De}return 999},snug:!0,aside:(O,U)=>O.run!==void 0&&U<2!=dt.m<0&&Kn(O.run+(U&1?45:15))>9,bands:[21,23,54,57],height:O=>O.y-Ts(O.x,O.z),seen:Hy,lod:[318,-70,-330]}),F=0,k=.7,M=!1,V=!1;return{...H,windy(O){k=.7+2.1*O},snowy(O){M=O;for(let U of c)U.snow&&(U.snow.visible=V||O)},update(O,U,J,le,Z){H.update(O,U,J,le,Z);let Y=[0,0,0],de=p0(.1,fh(0,J-F));F=J;for(let ve of c)if(ve.g.visible){let De=ns(ve.g.position.z-zt/2+O);for(let ne of ve.detail)ne.children[0].renderOrder=-7-De*4e-4,ne.children[1]&&ne.children[1].renderOrder<-6&&(ne.children[1].renderOrder=-6.8-De*4e-4)}for(let ve of _){ve.turn-=de*k*ve.pace;let De=c[ve.c];if(!De.g.visible)continue;let ne=ve.z+De.g.position.z,Xe=eg(ve.x-U.x,ne-U.z),pe=Xe>130?2:Xe>50?1:0,_e=y[pe];Y[pe]>=[6,14,26][pe]||(v.makeTranslation(ve.x,ve.y,ne).multiply(w.makeRotationY(ve.yaw)).multiply(A.makeRotationZ(ve.turn)).scale(S.setScalar(ve.s)),v.multiply(A.makeTranslation(0,0,2.6)),_e.setMatrixAt(Y[pe]++,v))}y.forEach((ve,De)=>{ve.count=V?1:Y[De],ve.instanceMatrix.needsUpdate=!0})},showAll(O){V=O,H.showAll(O);for(let U of y)U.count=1,U.visible=!0;for(let U of c)U.snow&&(U.snow.visible=O||M)}}}var{PI:Pc}=Math,dh=(n,e,t,i,s=1,r="wheelRoad",o)=>[[-n,e,i,s,r,1,o],[n,e,i,s,r,1,o],[-n,t,i,s,r,0,o],[n,t,i,s,r,0,o]],wa=[{id:"ute",name:"The ute",cut:0,engine:"ute",voice:"toot"},{id:"wagon",name:"A four-wheel drive",mate:[-.34,2.36,.95],driver:[.44,.72,-.42],small:.8,dim:!0,wheels:dh(.92,-1.62,1.42,.52,1,"wheel"),cut:.02,shade:5.4,tall:.55,engine:"ute",voice:"toot",perch:[0,null,-2.1],toys:{surf:[.46,2.73,.45],duck:[0,null,-1.95],teddy:[0,1.12,-2.94],horns:[0,1.52,-2.86],cat:[-.14,null,-.46,{turn:Pc/2,size:.85,level:!0,sink:.05}],sunnies:[0,1.74,-1.3,{tip:.12}],dog:[-.4,null,1.72],flag:[-.84,2.48,-.9],pinwheel:[.84,2.48,-.58],balloons:[-.84,2.48,2.08],rockets:[1.3,1.15,0],flowers:{y:1.3,side:[-.72,-.05,.62,1.3,1.98],back:[[.44,1.3],[.74,1.3],[-.74,1.3]],size:.85}}},{id:"taxi",name:"A taxi",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:dh(.88,-1.62,1.52,.46),cut:.28,shade:5,tall:0,engine:"car",voice:"beep",perch:[0,null,-1.9],toys:{surf:[.6,2.16,.55,{tip:.2}],duck:[-.46,null,-1.78],teddy:[0,.98,-2.7],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.98,{tip:.15}],dog:[.3,null,2.28],flag:[-.78,1.93,-.18],pinwheel:[.88,1.06,2.56],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1,side:[-.74,-.08,.58],top:[[-.55,2.44],[-.1,2.62],[.62,2.62]],size:.8}}},{id:"limo",name:"A limousine",mate:[-.36,1.3,1.45],driver:[.42,.42,-.92],small:.8,dim:!0,wheels:dh(.88,-2.52,2.42,.46),cut:.3,shade:6.2,tall:.25,engine:"car",voice:"posh",perch:[0,null,-2.6],toys:{surf:[.44,.85,{}],duck:[0,null,-2.72],teddy:[0,.98,-3.58],horns:[0,1.12,-3.34],cat:[-.36,null,-.42],sunnies:[0,1.55,-1.88,{tip:.15}],dog:[.42,null,3.04],flag:[-.78,1.93,-1.08],pinwheel:[.78,1.93,-1.08],balloons:[-.88,1.06,3.22],rockets:[1.28,.74,-.05],flowers:{y:.98,side:[-1.5,-.75,0,.75,1.5],top:[[-.55,3.3],[-.1,3.32],[.35,3.3]],size:.8}}},{id:"bus",name:"A school bus",mate:[-.3,2.5,.55],driver:[.5,.98,-1.95],small:.8,dim:!0,wheels:dh(.9,-1.85,1.85,.5),cut:.1,shade:6,tall:.75,engine:"bus",voice:"bus",perch:[0,null,-1.9],toys:{surf:[.46,.4,{}],duck:[.36,null,-2.18],teddy:[0,.78,-3.18],horns:[0,2.5,-2.9],cat:[-.46,null,-1.36],sunnies:[0,1.8,-3.12,{size:1.05}],dog:[.4,null,2.42],flag:[-.92,2.54,-.95],pinwheel:[.92,2.54,-.6],balloons:[-.92,2.54,1.9],rockets:[1.36,.92,0],flowers:{y:1.06,side:[-.9,-.3,.3,.9,2.76],back:[[.02,1.14],[.44,1.14]],size:.9}}},{id:"bike",name:"A motorbike",mate:[0,1.12,.98],driver:[0,1,-.02],small:.92,legs:"ride",wheels:[[0,-1.42,.52,1,"wheelBike",1],[0,1.18,.52,1,"wheelBike",0]],cut:.52,shade:4.2,tall:0,engine:"bike",voice:"meep",bank:4.5,perch:[0,null,-1.5],toys:{surf:[0,.52,{side:1,y:1.2,size:.8,flat:!0,out:.12}],duck:[0,1.32,-.8,{size:.5}],teddy:[0,1.36,1.47,{turn:Pc,size:.7}],horns:[0,1.44,-1.16,{size:.5}],cat:[-.366,null,1,{size:.45,level:!0,sink:.08}],sunnies:[0,1.28,-1.32,{size:.42}],dog:[0,1.16,-1.62,{size:.6}],flag:[.42,1.55,1.42],pinwheel:[-.56,1.4,-.68,{size:.7}],balloons:[-.42,1.55,1.42],rockets:[.36,.66,1.18,{size:.65}],flowers:{y:1.34,wave:0,side:[.75,1.23],back:[[-.27,1.34],[.27,1.34]],size:.75}}},{id:"tractor",name:"A tractor",mate:[-.36,.98,2.26],driver:[0,1.18,.52],small:.9,legs:"sit",wheels:[[-.72,-1.72,.52,.9,"wheel",1,"cream"],[.72,-1.72,.52,.9,"wheel",1,"cream"],[-.98,.62,.98,1.35,"wheel",0,"cream"],[.98,.62,.98,1.35,"wheel",0,"cream"]],cut:-.3,shade:5.2,tall:.2,engine:"tractor",voice:"putt",perch:[0,null,-1.5],toys:{surf:[.6,2.2,1.4,{tip:Pc/2-.36,size:.85}],duck:[0,null,-1.5,{size:.75}],teddy:[0,1.06,-2.44,{size:.8}],horns:[0,1.74,-2.12,{size:.8}],cat:[-.08,null,-.86,{size:.85}],sunnies:[0,1.44,-2.42,{size:.72}],dog:[.42,null,2.42],flag:[-.54,2.74,1.12],pinwheel:[-.96,1.22,1.96],balloons:[-.9,1.22,2.82],rockets:[.7,1.34,-.95,{size:.9}],flowers:{y:1.2,wave:0,side:[1.9,2.3,2.7],back:[[-.6,.92],[0,.92],[.6,.92]],size:.8}}},{id:"dumper",name:"A dump truck",mate:[-.38,2.1,1.1],driver:[.62,1.52,-1.35],small:.82,dim:!0,wheels:dh(.94,-1.45,1.35,.8,1.35,"wheel","dumpYellow"),cut:-.55,shade:5.6,tall:.6,rims:[242,167,19],engine:"truck",voice:"airhorn",perch:[-.44,null,-1.6],toys:{surf:[.62,.8,{}],duck:[.6,3.02,-1.1,{size:.8}],teddy:[0,1.1,-2.56],horns:[0,1.52,-2.36],cat:[-.46,null,-1.55],sunnies:[.6,2.42,-2.04,{size:.55}],dog:[-.36,null,2.02],flag:[1.16,2.68,-.7],pinwheel:[-1.16,2.68,-.7],balloons:[-1.16,2.66,2.4],rockets:[1.44,1.88,.7],flowers:{y:2.4,side:[-.22,.42,1.08,1.72],size:.95}}},{id:"digger",name:"An excavator",mate:[-.4,1.86,.88],driver:[-.5,1.02,-.42],small:.8,dim:!0,wheels:[],cut:.3,shade:5.6,tall:.45,engine:"truck",voice:"backing",perch:[-.5,null,-.6],toys:{surf:[0,1.46,{turn:Pc/2}],duck:[.44,null,-.12,{size:.65}],teddy:[-.5,1.24,-1.28,{size:.75}],horns:[-.5,2.5,-1,{size:.6}],cat:[-.52,null,-.46,{turn:-Pc/2,size:.72,level:!0}],sunnies:[-.5,1.92,-1.2,{size:.46}],dog:[.36,null,.66,{size:.85}],flag:[.92,2.04,.42],pinwheel:[.92,2.04,1.04],balloons:[-.9,2.4,-.8],rockets:[1.28,1.04,.9],flowers:{y:1.38,side:[.55,1,1.45],back:[[-.66,1.52],[-.16,1.62],[.8,1.56]],size:.95}}},{id:"hover",name:"A hovercraft",mate:[-.4,.82,.55],driver:[.42,.88,-.34],small:.9,legs:"sit",wheels:[],shade:5,tall:0,engine:"fan",voice:"whoosh",float:.1,slip:.35,bank:-.6,perch:[-.3,null,-1.5],toys:{surf:[-1.1,-.4,{}],duck:[-.32,null,-1.5,{size:.7}],teddy:[.86,.98,-2.3],horns:[0,1.06,-1.8],cat:[.48,null,.8],sunnies:[0,1.04,-2.46,{size:.8}],dog:[-.42,null,-.4],flag:[.98,.98,1.5],pinwheel:[.98,.98,-1.5],balloons:[-.98,.98,1.5],rockets:[1.44,.72,.5],flowers:{y:.86,wave:0,side:[-1.8,-.85,.2,1.3],back:[[-.5,.86],[0,.86],[.5,.86]],size:.9}}},{id:"ship",name:"A space ship",mate:[0,1.48,1.1],driver:[0,.92,-.55],small:.9,wheels:[],shade:5.2,tall:.3,engine:"ship",voice:"zap",float:.42,bank:2.2,perch:[0,null,-1.5],toys:{surf:[0,2.06,{turn:Pc/2}],duck:[-.92,null,.95,{size:.7}],teddy:[0,.95,-2.4,{size:.75}],horns:[0,1.3,-1.72,{size:.6}],cat:[.09,null,-1.56,{size:.72,level:!0,lean:.3}],sunnies:[0,1.1,-2.14,{size:.42}],dog:[0,null,.3,{size:.7}],flag:[.56,1.84,1.7],pinwheel:[-.92,1.16,.2],balloons:[-.56,1.84,1.7],rockets:[1.52,.55,.9,{size:.8}],flowers:{y:.7,wave:0,side:[.55,1,1.45],back:[[0,1.24],[-.34,.95],[.34,.95],[0,.66]],size:.85}}},{id:"cow",name:"A cow",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"moo",walks:!0,perch:[0,null,1.1],toys:{surf:[0,.34,{side:1,y:1.64,size:.8}],duck:[0,null,-1.44,{on:"head",size:.36}],teddy:[0,1.18,-1.12,{size:.8}],horns:[0,null,-.66,{on:"head",size:.6}],cat:[.05,null,-1.06,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.76,-1.2,{on:"head",size:.44}],dog:[0,null,1.26,{size:.7}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.5,{size:.8}],balloons:[-.42,null,1.42],rockets:[.83,1.24,.34,{size:.8,board:!0}],flowers:{y:1.52,side:[-.62,.02,.46,.9],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"unicorn",name:"A unicorn",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"neigh",walks:!0,perch:[0,null,1],toys:{surf:[0,.3,{side:1,y:1.66,size:.8}],duck:[0,null,-1.02,{on:"head",size:.34}],teddy:[0,1.22,-1.06,{size:.75}],horns:[0,1.3,-.52,{on:"head",size:.5}],cat:[.045,null,-.32,{on:"head",size:.37,level:!0,sink:.12}],sunnies:[0,1.04,-.78,{on:"head",size:.44}],dog:[.04,null,1.16,{size:.62}],flag:[.38,null,.92,{size:.9}],pinwheel:[.32,null,1.38,{size:.8}],balloons:[-.4,null,1.3],rockets:[.74,1.32,.26,{size:.76,board:!0}],flowers:{y:1.56,side:[-.52,.08,.5,.9],back:[[-.25,1.5],[.25,1.5]],size:.8}}},{id:"camel",name:"A camel",mate:[0,2.12,1.02],driver:[0,1.8,-.72],small:.9,legs:"ride",wheels:[],shade:5,tall:.45,voice:"grumble",walks:!0,perch:[0,null,.2],toys:{surf:[0,.26,{side:1,y:1.78,size:.8}],duck:[0,null,-1.56,{on:"head",size:.34}],teddy:[0,1.32,-1.14,{size:.7}],horns:[0,2.36,-1.04,{size:.55}],cat:[.06,null,-1.1,{on:"head",size:.46,level:!0,sink:.34,lean:.12}],sunnies:[0,1.17,-1.4,{on:"head",size:.38}],dog:[0,null,.16,{size:.8}],flag:[.42,2,1.36,{size:.9}],pinwheel:[.44,1.7,1.62,{size:.8}],balloons:[-.5,2,1.62],rockets:[.8,1.36,.28,{size:.8,board:!0}],flowers:{y:1.68,side:[.62,1,1.36],size:.85}}},{id:"dino",name:"A dinosaur",voice:"rumble",tall:1,walks:!0,toys:{surf:[0,.5,{side:1,y:2.88}],duck:[0,null,-1.5,{on:"head",size:.7}],teddy:[0,2.35,-1.15],horns:[0,.8,-.2,{on:"head",size:.95}],cat:[0,null,-.5,{on:"head",size:.55}],sunnies:[0,.42,-.95,{on:"head",size:.95}],dog:[0,null,1.98],flag:[.62,null,1.5],pinwheel:[-.62,null,1.5],balloons:[-.3,null,2.5],rockets:[null,1.6,.7],flowers:{y:2.02,side:[-.4,.2,.8,1.4],back:[],size:1}}}],Lc=n=>wa.find(e=>e.id===n)||wa[0];var Fc=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],xl=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],vl=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Js={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},_l=Object.values(Js).filter(n=>n.m).map(n=>n.m),nv=n=>Object.values(Js).find(e=>e.m===n)||{},Dc={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},yl={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},Nc={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},Oc=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(n=>({...n,wear:n.wear||{hat:n.id,top:n.id,legs:n.id}})),rg=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Rr=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),sg=n=>n[0]<<16|n[1]<<8|n[2],JE=(n,e)=>Rr(n).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function og(n){for(let f in n)if(f.startsWith("hat")){let x=n[f];if(!x.lit){x.lit=!0;for(let _=3;_<x.col.length;_+=4)x.col[_]=Math.max(x.col[_],118),x.nrm[_]=Math.sign(x.nrm[_]||1)*Math.max(Math.abs(x.nrm[_]),34)}}let e={},t=new Map,i=f=>e[f]||(e[f]=Gt(n[f])),s={},r=56,o=.76,l=f=>Math.floor((f/o+1)*r/2),a=f=>{if(s[f])return s[f];let{pos:x,idx:_}=n[f],T=s[f]=new Float32Array(r*r).fill(9);for(let d=0;d<_.length;d+=3){let[u,y,v]=[_[d]*3,_[d+1]*3,_[d+2]*3],w=(S,p)=>Math.hypot(x[S]-x[p],x[S+2]-x[p+2]),A=Math.min(24,Math.ceil(Math.max(w(u,y),w(y,v),w(v,u))/(o/r)));for(let S=0;S<=A;S++)for(let p=0;p<=A-S;p++){let b=S/A,C=p/A,R=1-b-C,P=l(x[u]*R+x[y]*b+x[v]*C),z=l(x[u+2]*R+x[y+2]*b+x[v+2]*C);P>=0&&z>=0&&P<r&&z<r&&(T[z*r+P]=Math.min(T[z*r+P],x[u+1]*R+x[y+1]*b+x[v+1]*C))}}return T},c={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},g=(f,x)=>{let _=`${f}<${x}`;if(e[_])return e[_];let T=n[f.slice(0,-3)],d=T.pos.slice(),[u,y,v]=c[x],w=f==="hairBunHat"?1:f==="hairMohawkHat"?.56:y;for(let A=0;A<d.length;A+=3){let S=d[A+1],p=Math.hypot(d[A],d[A+2]);if(!(S<=u))if(p<w){let b=Math.min(1,v/p);d[A]*=b,d[A+2]*=b,d[A+1]=Math.min(S,u+.05)}else d[A+1]=u+.09*Math.tanh((S-u)/.09)}return e[_]=Gt({...T,pos:d})},m=(f,x)=>{if(c[x])return g(f,x);let _=`${f}<${x}`;if(e[_])return e[_];let T=a(x),d=n[f].pos.slice();for(let u=0;u<d.length;u+=3){let y=l(d[u]*1.015),v=l(d[u+2]*1.015);if(y<0||v<0||y>=r||v>=r)continue;let w=9;for(let A=-1;A<2;A++)for(let S=-1;S<2;S++)y+A>=0&&v+S>=0&&y+A<r&&v+S<r&&(w=Math.min(w,T[(v+S)*r+y+A]));d[u+1]=Math.min(d[u+1],w-.012)}return e[_]=Gt({...n[f],pos:d})};return{get(f,x,_){let T=x?Object.keys(x):[];if(!T.length)return i(f);let d=f+JSON.stringify(x)+(_||""),u=t.get(d);if(u)return u;let y=_?m(f,_):i(f),v=new Map(T.map(A=>[sg(Rr(Er[A])),x[A]])),w=new Uint8Array(n[c[_]?f.slice(0,-3):f].col);for(let A=0;A<w.length;A+=4){let S=v.get(w[A]<<16|w[A+1]<<8|w[A+2]);S&&(w[A]=S[0],w[A+1]=S[1],w[A+2]=S[2])}return u=new Ni,u.setAttribute("position",y.attributes.position),u.setAttribute("nrm",y.attributes.nrm),u.setAttribute("col",new si(w,4,!0)),u.setIndex(y.index),u.boundingSphere=y.boundingSphere,t.set(d,u),u}}}var ph=(n,e)=>{let t={};for(let i in n.paint||{})t[i]=Rr(Er[n.paint[i]]);if(e)for(let i in n.dye||{})t[i]=JE(e,n.dye[i]);return t},x0=(n,e)=>{let t=Js[e.hat];return t&&t.m?n.get(t.m,ph(t,vl[e.dye])):null},ZE=(n,e,t)=>{let i=ph(n,e),s=(...o)=>{for(let l of o)if(i[l])return i[l]},r=s("navy","dino","skirt","robe")||Rr(Er[n.m==="legsPaws"?"dino":n.m==="legsSkirt"?"skirt":n.m==="legsRobe"?"robe":"navy"]);return{navy:r,cuff:n.bare?t:r,boot:s("boot")||(n.m==="legsPaws"?r:Rr(Er[n.m==="legsSkirt"?"shoe":"boot"]))}};function mh(n,e,{seated:t=!1}={}){let i=new Rt,s=new Rt,r=new Rt,o=new Rt,l=u=>{let y=new bt(n.get("face"),e);return y.frustumCulled=!1,u.add(y),y},a=l(i);i.add(s);let c=l(s);s.add(r,o),r.position.y=.98;let g=l(r),m=l(r),f=l(r),x=l(o),_=[-1,1].map(u=>{let y=l(s);return y.position.set(u*.27,.9,0),y});a.visible=!t,m.scale.set(1.015,1,1.015);let T=null,d={astride(u){T=u,a.visible=!t||!!u},root:i,chest:s,head:r,legs:a,arms:_,back:o,hat:f,look:null,kind:null,wear(u,y){d.look=u;let v=yl[u.top]||yl.tee,w=Nc[u.legs]||Nc.pants,A=vl[u.dye],S=ph(v,A),p=Rr(Fc[u.skin]);c.geometry=n.get(v.m,S),a.geometry=T?n.get(T==="sit"?"legsSit":"legsRide",ZE(w,A,p)):n.get(w.m,w.bare?{...ph(w,A),skin:p}:ph(w,A));let[b,C]=v.arm,R=P=>S[P]||Rr(Er[P]);_.forEach(P=>{P.geometry=n.get("arm",{shirt:R(b),skin:C?R(C):p})}),g.geometry=n.get("face",{skin:p,cheek:p.map((P,z)=>Math.round(P*[.98,.76,.83][z]))}),d.kind=v.back||null,x.visible=!!v.back&&!t,x.visible&&(x.geometry=n.get("back"+v.back[0].toUpperCase()+v.back.slice(1),v.back==="cape"?{}:S),o.position.set(..._y[v.back])),d.setHat(y?null:x0(n,u),(Js[u.hat]||{}).over,(Js[u.hat]||{}).m)},air(u,y){if(!f.visible)return;let v=u>.02;if(f.position.y=.66*u+(v?.025*Math.sin(y*3)*u:0),f.rotation.set(.1*u,0,.1*u*Math.sin(y*2.1)),v===d.up)return;d.up=v;let w=Dc[d.look.hair],A=v?null:(Js[d.look.hat]||{}).over;m.visible=!!w&&A!=="all",m.visible&&(m.geometry=n.get(A==="top"?w+"Hat":w,{hair:Rr(xl[d.look.tint])},A==="top"&&Js[d.look.hat].m))},setHat(u,y,v){d.up=!1,f.visible=!!u,u&&(f.geometry=u);let w=Dc[d.look.hair],A=u?y:null;if(m.visible=!!w&&A!=="all",m.visible&&(m.geometry=n.get(A==="top"?w+"Hat":w,{hair:Rr(xl[d.look.tint])},A==="top"&&v)),t&&u&&d.open)f.scale.y=1,f.position.y=0;else if(t&&u){let S=u.boundingBox||(u.computeBoundingBox(),u.boundingBox),p=S.max.y>.76?.31/(S.max.y-.45):1;f.scale.y=p,f.position.y=.45*(1-p)}},sway(u,y){x.visible&&(d.kind==="cape"?o.rotation.set(-.02-y*.022-.05*Math.sin(u*9),0,.03*Math.sin(u*5)):d.kind!=="pack"?o.rotation.set(.05*Math.sin(u*7),.28*Math.sin(u*5),0):o.rotation.set(0,0,0))}};return d}var fr=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(n=>({id:n})),bl=100,gh=20,qr=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function Uc(n,e,t,i,s=n.get(t)){let r=sg(Rr(Er[i])),o=e[t].col,l=[],a=[],c=s.index.array;for(let g=0;g<c.length;g+=3){let m=c[g]*4;(sg([o[m],o[m+1],o[m+2]])===r?l:a).push(c[g],c[g+1],c[g+2])}return[l,a].map(g=>{let m=new Ni;for(let f of["position","nrm","col"])m.setAttribute(f,s.attributes[f]);return m.setIndex(g),m})}function iv(n,e){let[t,i]=Uc(n,e,"uteFront","teal"),[s,r]=Uc(n,e,"uteBack","tray");return{panels:t,front:i,tray:s,back:r}}function sv(){let n=["teal","tray"].map(t=>{let i=gt({lump:.45,freq:.36,paint:!0});return i.userData.own=Rr(Er[t]).map(s=>s/255),i}),e=t=>{let i=qr.find(r=>r.id===t)||qr[0],s=Rr(i.c).map(r=>r/255);n.forEach((r,o)=>{let l=o===1&&!i.kind,a=l?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((c,g)=>(c/r.userData.own[g])**2)),r.uniforms.uKind.value=l?0:i.kind||0})};return e("teal"),{mats:n,set:e}}var rv="outback-treasure-hunt",ov=()=>4+Math.floor(Math.random()*3),ag=()=>11+Math.floor(Math.random()*2),St={coins:0,owned:[],looks:rg.map(n=>({...n})),ute:"teal",dry:4,mist:ag(),snow:3,car:"ute",won:[],toys:[],bare:1,found:0,place:0,robot:0},Vo=(n,e)=>Number.isInteger(n)&&n>=0&&n<e?n:0,KE=(n,e)=>{n=n&&typeof n=="object"?n:{};let t=(i,s)=>Object.prototype.hasOwnProperty.call(s,n[i])?n[i]:e[i];return{hat:t("hat",Js),hair:t("hair",Dc),top:t("top",yl),legs:t("legs",Nc),skin:Vo(n.skin,Fc.length),tint:Vo(n.tint,xl.length),dye:n.dye===void 0?e.dye:Vo(n.dye,vl.length)}};try{let n=JSON.parse(localStorage.getItem(rv));if(n&&typeof n=="object"){St.coins=Number.isInteger(n.coins)&&n.coins>=0?Math.min(n.coins,bl):0;let e=[...Oc,...qr].filter(i=>i.price).map(i=>i.id);St.owned=Array.isArray(n.owned)?e.filter(i=>n.owned.includes(i)):[],St.found=Vo(n.found,4),St.place=Vo(n.place,St.found+1),St.robot=Vo(n.robot,3),n.dry!==void 0&&(St.dry=Vo(n.dry,6)),Number.isInteger(n.mist)&&(St.mist=Vo(n.mist,13)),Number.isInteger(n.snow)&&(St.snow=Vo(n.snow,7)),wa.some(i=>i.id===n.car)&&(St.car=n.car);let t=i=>Array.isArray(i)?fr.map(s=>s.id).filter(s=>i.includes(s)):[];St.won=t(n.won),St.toys=n.bare===1?t(n.toys).filter(i=>St.won.includes(i)):[],St.looks=rg.map((i,s)=>KE(Array.isArray(n.looks)?n.looks[s]:null,i)),qr.some(i=>i.id===n.ute&&(!i.price||St.owned.includes(i.id)))&&(St.ute=n.ute)}}catch{}var y0=0,Sl=()=>{clearTimeout(y0),y0=0;try{localStorage.setItem(rv,JSON.stringify(St))}catch{}},ho=()=>{y0||(y0=setTimeout(Sl,1500))};addEventListener("pagehide",Sl);document.addEventListener("visibilitychange",()=>{document.hidden&&Sl()});var Yo={};k_(Yo,{ah:()=>_g,baa:()=>Zs,beep:()=>Eg,boing:()=>ps,buzz:()=>Hc,chomp:()=>b0,choo:()=>bg,chug:()=>yg,clap:()=>Ah,click:()=>Ir,clop:()=>Cg,cow:()=>Gc,crack:()=>i3,creak:()=>Ml,dig:()=>fg,ding:()=>kc,drop:()=>xg,drum:()=>mg,giggle:()=>dr,gulp:()=>Aa,gust:()=>C0,hooray:()=>fo,hop:()=>El,horn:()=>Rh,jets:()=>bh,moo:()=>Sh,motor:()=>v0,munch:()=>S0,nibble:()=>n3,oops:()=>po,pat:()=>s3,patter:()=>r3,pay:()=>wh,pop:()=>Vc,present:()=>Mh,rain:()=>zc,ratchet:()=>Mg,saw:()=>w0,scatter:()=>hg,servo:()=>dg,shears:()=>Rg,shutter:()=>Ig,skate:()=>Ag,skid:()=>vg,sleep:()=>cg,snore:()=>E0,sparkle:()=>qo,splash:()=>Bc,squeak:()=>t3,squelch:()=>wl,step:()=>pg,stomp:()=>Tg,stretch:()=>Sg,swipe:()=>Go,swoosh:()=>T0,tend:()=>lg,thud:()=>is,thunder:()=>ug,toot:()=>M0,toss:()=>Eh,unfold:()=>R0,voice:()=>I0,wake:()=>Cr,whee:()=>Xo,whistle:()=>wg,wind:()=>Wc,wink:()=>A0,yum:()=>Th,zoom:()=>gg});var Lt,Bs,Ta;function Cr(){if(Lt){Lt.state==="suspended"&&Lt.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Lt=new n({latencyHint:.05})}catch{Lt=new n}Bs=Lt.createGain(),Bs.gain.value=.5,Bs.connect(Lt.destination);let e=Lt.createOscillator(),t=Lt.createOscillator(),i=Lt.createBiquadFilter(),s=Lt.createGain(),r=Lt.createOscillator(),o=Lt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,i.type="lowpass",i.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(i),t.connect(i),i.connect(s),s.connect(Bs),e.start(),t.start(),r.start(),Ta={o1:e,o2:t,g:s,putt:r,pg:o,f:i}}var av={ute:[50,16,260,12,.075,.025],car:[62,20,230,19,.06,.012],bus:[38,9,210,9,.09,.03],truck:[33,8,240,8,.095,.034],tractor:[44,7,330,6.2,.08,.052],bike:[74,40,420,21,.055,.026],fan:[118,26,520,33,.04,.016],ship:[146,60,620,5,.03,.012]};function v0(n,e,t="ute"){if(!Lt)return;let i=Lt.currentTime,[s,r,o,l,a,c]=av[t]||av.ute;Ta.g.gain.setTargetAtTime(n?a:0,i,.2),Ta.pg.gain.setTargetAtTime(n?c:0,i,.2),Ta.f.frequency.setTargetAtTime(o,i,.2),Ta.o1.frequency.setTargetAtTime(s+e*r,i,.12),Ta.o2.frequency.setTargetAtTime((s+e*r)*2,i,.12),Ta.putt.frequency.setTargetAtTime(l*(1+e*.42),i,.12)}var zs={t:0,was:-1,stuck:0,again:0};function lg(n){if(!Lt||document.hidden||(zs.t+=n)<.5)return zs.again;let e=Lt.state==="running"&&Lt.currentTime>zs.was;if(zs.was=Lt.currentTime,zs.stuck=e?0:zs.stuck+zs.t,zs.t=0,zs.stuck>.9&&Lt.state!=="running"&&Lt.resume().catch(()=>{}),zs.stuck>2.4){let t=Lt;Lt=Bs=Ta=yh=Ma=Wo=Ea=void 0,vh=0,zs.stuck=zs.again<5?-2:-40,zs.was=-1,zs.again++,t.close().catch(()=>{}),Cr()}return zs.again}var vh=0,jE=26,cv=n=>vh<jE||n>.25,_0=n=>{vh++,n.onended=()=>{vh=Math.max(0,vh-1)}};function ct(n,e,t,i,s="sine",r=1){if(!Lt||!cv(i))return;let o=Lt.currentTime+e,l=Lt.createOscillator(),a=Lt.createGain();l.type=s,l.frequency.setValueAtTime(n,o),r!==1&&l.frequency.exponentialRampToValueAtTime(n*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(i,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(a),a.connect(Bs),l.start(o),l.stop(o+t+.02),_0(l)}var QE=[523,587,659,784,880,1047,1175,1319,1568,1760],kc=n=>{let e=QE[n%10];ct(e,0,.12,.3,"triangle"),ct(e*1.5,.07,.35,.28,"triangle"),ct(e*3,.07,.25,.06)},Go=()=>ct(260,0,.12,.16,"sine",2.2),is=()=>ct(150,0,.12,.2,"sine",.6),Ir=()=>{ct(420,0,.09,.3,"triangle",1.5),ct(840,.06,.16,.2,"triangle")},fo=()=>[523,659,784,1047,784,1047,1319].forEach((n,e)=>{ct(n,.18+e*.1,e===6?.6:.16,.24,"triangle"),ct(n/2,.18+e*.1,.16,.12,"square")}),cg=n=>{Lt&&(n?Lt.suspend():Lt.resume()).catch(()=>{})},yh,Ma,_h=()=>{if(!yh){yh=Lt.createBuffer(1,Lt.sampleRate,Lt.sampleRate);let e=yh.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let n=Lt.createBufferSource();return n.buffer=yh,n.loop=!0,n};function zc(n){if(!Lt||!Ma&&n<.01)return;if(!Ma){let i=_h(),s=Lt.createBiquadFilter(),r=Lt.createBiquadFilter(),o=Lt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,i.connect(r),r.connect(s),s.connect(o),o.connect(Bs),i.start(),Ma={g:o,v:0}}if(Math.abs(n-Ma.v)<.02&&(n>0||Ma.v===0))return;Ma.v=n;let e=Ma.g.gain,t=Lt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(n*.055,t,.4),n>0&&e.setTargetAtTime(n*.016,t+4,2.5)}function ug(n=1){if(!Lt)return;let e=Lt.currentTime,t=_h(),i=Lt.createBiquadFilter(),s=Lt.createGain();t.playbackRate.value=.5,i.type="lowpass",i.frequency.setValueAtTime(260,e),i.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*n),e+r)),t.connect(i),i.connect(s),s.connect(Bs),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Rn(n,e,t,i,s,r=1){if(!Lt||!cv(t))return;let o=Lt.currentTime+n,l=_h(),a=Lt.createBiquadFilter(),c=Lt.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(t,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(a),a.connect(c),c.connect(Bs),l.start(o,Math.random()*.5),l.stop(o+e+.02),_0(l)}var xh=null;function bh(n){if(!Lt)return;let e=Lt.currentTime;if(xh&&(xh.gain.cancelScheduledValues(e),xh.gain.setTargetAtTime(1e-4,e,.12),xh=null),!n)return;let t=_h(),i=Lt.createBiquadFilter(),s=Lt.createGain();i.type="lowpass",i.Q.value=.8,i.frequency.setValueAtTime(300,e),i.frequency.exponentialRampToValueAtTime(1500,e+.5),i.frequency.exponentialRampToValueAtTime(420,e+n),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.3,e+.18),s.gain.setTargetAtTime(.17,e+.5,.4),s.gain.setTargetAtTime(1e-4,e+n-.3,.25),t.connect(i),i.connect(s),s.connect(Bs),t.start(e,Math.random()*.5),t.stop(e+n+1.4),_0(t),xh=s,ct(130,0,.7,.14,"sawtooth",2.6),ct(392,.05,.5,.1,"triangle",2)}var Bc=()=>{Rn(0,.7,.5,1800,500,.7),Rn(.08,.5,.25,3500,1200,.8)},Sh=()=>{ct(150,0,.55,.3,"sawtooth",.7),ct(226,.02,.5,.14,"triangle",.7)},b0=()=>{Rn(0,.12,.7,900,300,2),ct(120,0,.14,.4,"triangle",.5),Rn(.14,.08,.4,700,300,2)},S0=()=>{for(let n=0;n<4;n++)Rn(.45+n*.32,.12,.35,650,350,2)},w0=()=>{for(let n=0;n<6;n++)Rn(n*.07,.07,.35,n%2?2600:1700,n%2?1800:2600,5)},wl=()=>{Rn(0,.25,.4,400,1500,3),ct(180,.02,.2,.35,"sine",2.6),ct(520,.2,.12,.25,"triangle",1.5)},po=()=>{ct(440,0,.16,.22,"triangle",.8),ct(330,.15,.3,.22,"triangle",.7)},hg=n=>{for(let e=0;e<n;e++)ct(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},wh=n=>{for(let e=0;e<n;e++)ct(1100-e*60,e*.11,.12,.2,"triangle");ct(1320,n*.11+.05,.4,.25,"triangle"),ct(1980,n*.11+.05,.35,.12)},fg=()=>{Rn(0,.28,.42,260,900,1.2),ct(92,0,.18,.28,"sine",.6),Rn(.34,.34,.2,1300,500,1)},dg=n=>{ct(n?150:210,0,.42,.05,"sawtooth",n?1.5:.66),Rn(0,.4,.05,500,700,4)},Ml=()=>{ct(190,0,.6,.12,"sawtooth",1.7),Rn(0,.5,.12,500,900,6)},qo=()=>[1047,1319,1568,2093,2637,3136].forEach((n,e)=>ct(n,.35+e*.07,.5,.13)),Xo=()=>{ct(300,0,1.1,.25,"triangle",4),ct(303,0,1.1,.15,"sine",4)},pg=n=>{ct(n?74:86,0,.13,.42,"sine",.55),Rn(0,.06,.1,420,200,1)},mg=()=>{for(let n=0;n<11;n++)ct(170+n*9,n*.085,.07,.1+n*.018,"triangle",.7)},Mh=()=>{Rn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((n,e)=>ct(n,.04+e*.055,.5,.15,"triangle"))},Wo;function Hc(n){if(!(!Lt||!Wo&&n<.02)){if(!Wo){let e=Lt.createOscillator(),t=Lt.createOscillator(),i=Lt.createGain(),s=Lt.createBiquadFilter(),r=Lt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,i.gain.value=9,t.connect(i),i.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(Bs),e.start(),t.start(),Wo={o:e,g:r,v:0}}Math.abs(n-Wo.v)<.015&&(n>0||Wo.v===0)||(Wo.v=n,Wo.g.gain.setTargetAtTime(n*.075,Lt.currentTime,.08),Wo.o.frequency.setTargetAtTime(118+n*52,Lt.currentTime,.1))}}var gg=()=>{ct(190,0,.5,.16,"sawtooth",1.9),ct(196,.02,.5,.12,"triangle",1.9)},dr=()=>[620,740,660,800,700,900].forEach((n,e)=>ct(n,.18+e*.075,.09,.14,"triangle",1.25)),Aa=()=>{ct(120,0,.4,.26,"sawtooth",1.8),ct(300,.3,.22,.2,"triangle",.6),ct(180,.46,.25,.22,"triangle",1.7)},xg=()=>ct(900,0,.75,.2,"triangle",.3),yg=n=>{ct(n%2?74:66,0,.09,.2,"square",.7),Rn(0,.05,.1,500,260,1.5)},M0=()=>{ct(440,0,.12,.2,"square"),ct(554,0,.12,.14,"square"),ct(440,.18,.28,.2,"square"),ct(554,.18,.28,.14,"square")},El=()=>ct(330,0,.22,.24,"triangle",2.1),Vc=()=>{Rn(0,.07,.6,1600,500,1),ct(700,0,.09,.3,"triangle",.4)},Eh=()=>{ct(380,0,.35,.2,"sine",1.9),Rn(0,.2,.12,900,2200,1)},Th=()=>{S0(),ct(294,.5,.28,.22,"triangle",1.25),ct(392,.85,.5,.24,"triangle",.85)},vg=()=>{Rn(0,.9,.35,1500,420,1.6),ct(250,0,.6,.12,"sawtooth",.6)},ps=()=>{ct(210,0,.32,.3,"triangle",2.4),ct(330,.16,.22,.2,"sine",1.7)};function e3(n){if(!Lt)return;let e=Lt.currentTime+.15,t=Lt.createOscillator(),i=Lt.createGain();t.type="sawtooth",i.gain.setValueAtTime(1e-4,Lt.currentTime);for(let s=0;s<12;s++){let r=e+s*.17,o=50+s*1.2;t.frequency.setValueAtTime(o,r),t.frequency.exponentialRampToValueAtTime(o*.85,r+.15),i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(.15*n,r+.008),i.gain.exponentialRampToValueAtTime(1e-4,r+.15)}t.connect(i),i.connect(Bs),t.start(e),t.stop(e+2.1),_0(t)}var E0=(n,e)=>{n?(Rn(0,2.5,.2*e,130,240,2.5),e3(e)):(Rn(0,1.7,.14*e,640,230,1.2),ct(420,.1,1.2,.025*e,"sine",.6))},_g=n=>{Rn(0,.5+.1*n,.1+.07*n,380+90*n,800+260*n,2.2),ct(130+26*n,0,.45+.1*n,.07+.035*n,"sawtooth",1.45)},bg=()=>{Rn(0,.1,.45,2600,3800,1.5),Rn(.1,1.5,.75,1500,210,.7),ct(210,.1,.55,.3,"sawtooth",.4),ct(105,.12,.7,.3,"triangle",.45)},T0=n=>Rn(0,.45,.34*n,300,1500,1.1),Ah=()=>{Rn(0,.07,.7,1500,900,.9),ct(520,.05,.12,.2,"triangle",1.6)},Sg=()=>{ct(150,0,.7,.13,"sawtooth",1.9),ct(230,.55,.3,.16,"triangle",1.5)},A0=()=>{ct(880,0,.12,.2,"triangle",1.3),ct(1320,.11,.4,.22,"triangle")};function Zs(n=1,e=1,t=0){if(!Lt)return;let i=Lt.currentTime+t,s=.5+.35/n*.5,r=Lt.createOscillator(),o=Lt.createBiquadFilter(),l=Lt.createGain(),a=Lt.createOscillator(),c=Lt.createGain(),g=Lt.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*n,i),r.frequency.linearRampToValueAtTime(385*n,i+.09),r.frequency.linearRampToValueAtTime(290*n,i+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(n),a.frequency.value=8.5*Math.sqrt(n),c.gain.value=.42,g.gain.value=.58,a.connect(c),c.connect(g.gain),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(.42*e,i+.05),l.gain.setValueAtTime(.42*e,i+s*.6),l.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o),o.connect(g),g.connect(l),l.connect(Bs),r.start(i),a.start(i),r.stop(i+s+.03),a.stop(i+s+.03)}var wg=()=>{ct(1500,0,.16,.2,"sine",1.5),ct(2250,.17,.12,.16,"sine",.72),ct(1500,.32,.34,.22,"sine",1.75)},Mg=(n=0)=>{Rn(0,.05,.5,2600,1300,3),ct(300+n*34,0,.09,.26,"triangle",.8),ct(620+n*60,.05,.08,.12,"square",.9)},R0=n=>{(n?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,i)=>{ct(t,i*.13,.15,.16,"square",n?1.25:.8),ct(t/2,i*.13,.16,.24,"triangle",n?1.3:.75),Rn(i*.13,.08,.35,n?500+i*260:1800-i*220,n?1400+i*300:700,2)})},Eg=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([n,e],t)=>ct(n,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),Tg=()=>{ct(92,0,.32,.6,"sine",.45),Rn(0,.16,.4,420,120,1)},Ag=n=>Rn(0,.34,.13,n?900:1050,n?1700:1500,1.2),Rh=()=>{for(let n of[0,.24])ct(392,n,.17,.14,"square"),ct(494,n,.17,.12,"square")},Rg=()=>{for(let n=0;n<9;n++)Rn(n*.1,.05,.2,3200,5200,4),Rn(n*.1+.05,.04,.16,5200,3e3,4)},C0=(n,e)=>{Rn(0,e,.34*n,260,900,1.4),Rn(e*.3,e,.26*n,700,240,1.2)},Ea;function Wc(n){if(!(!Lt||!Ea&&n<.01)){if(!Ea){let e=_h(),t=Lt.createBiquadFilter(),i=Lt.createGain(),s=Lt.createOscillator(),r=Lt.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),i.gain.value=0,e.connect(t),t.connect(i),i.connect(Bs),e.start(),s.start(),Ea={g:i,v:0}}Math.abs(n-Ea.v)<.03&&(n>0||Ea.v===0)||(Ea.v=n,Ea.g.gain.setTargetAtTime(n*.1,Lt.currentTime,.4))}}function Gc(n=1,e=1){if(!Lt)return;let t=Lt.currentTime,i=1.25,s=Lt.createOscillator(),r=Lt.createBiquadFilter(),o=Lt.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*n,t),s.frequency.linearRampToValueAtTime(172*n,t+.35),s.frequency.linearRampToValueAtTime(140*n,t+i),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+i*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(r),r.connect(o),o.connect(Bs),s.start(t),s.stop(t+i+.05)}var t3=(n=0)=>{let e=[620,760,560,880][n%4];ct(e,0,.11,.17,"triangle",1.7),ct(e*1.55,.09,.16,.15,"triangle",n%4===2?1.35:.72),ct(e*.5,0,.13,.08,"sawtooth",1.5)},n3=()=>{ct(300,0,.09,.2,"sine",1.9),ct(190,.08,.1,.2,"sine",.6)},i3=()=>{Rn(0,.05,.6,2600,1500,3),Rn(.07,.05,.5,3e3,1700,3),Rn(.13,.16,.6,2200,700,1.4)},s3=()=>{ct(210,0,.09,.2,"sine",.6)},r3=n=>{ct(n?250:285,0,.045,.05,"sine",.6)},Cg=n=>{ct(n?330:392,0,.05,.16,"triangle",.6),Rn(0,.035,.12,900,500,2)},lv={toot(){for(let n of[0,.22])ct(349,n,.16,.15,"square"),ct(440,n,.16,.11,"square")},beep(){for(let n of[0,.13,.26])ct(587,n,.08,.13,"square"),ct(740,n,.08,.1,"square")},posh(){[784,988,1175,1568].forEach((n,e)=>{ct(n,e*.15,.9,.16,"triangle"),ct(n*2.76,e*.15,.5,.03),ct(n/2,e*.15,.5,.08)})},bus(){Rn(0,.55,.34,5200,2400,.8);for(let n of[233,294])ct(n,.34,.42,.14,"square")},meep(){for(let n of[0,.15])ct(880,n,.09,.12,"square"),ct(1109,n,.09,.06,"square")},putt(){for(let n=0;n<7;n++)ct(88,n*.1,.08,.34,"sawtooth",.6),Rn(n*.1,.05,.22,700,200,1);ct(262,.72,.3,.14,"square"),ct(330,.72,.3,.1,"square")},airhorn(){for(let n of[139,175,208])ct(n,0,.32,.15,"sawtooth"),ct(n,.36,.7,.15,"sawtooth")},backing(){for(let n of[0,.42,.84])ct(1245,n,.22,.09,"square");Rn(0,1.1,.1,240,520,2)},whoosh(){Rn(0,1.1,.42,300,2100,.9),ct(120,0,.9,.12,"sawtooth",2.1)},zap(){ct(220,0,.55,.13,"sawtooth",5.2),ct(1760,.16,.5,.1,"triangle",.28),[1319,1568,2093,2637].forEach((n,e)=>ct(n,.5+e*.07,.16,.09,"triangle"))},moo(){Gc(.95,1.1)},neigh(){for(let n=0;n<9;n++)ct(980-n*62+n%2*90,n*.075,.1,.11,"sawtooth",.86);Rn(.62,.35,.2,900,420,1.2),[1568,1976,2349,3136].forEach((n,e)=>ct(n,.25+e*.09,.3,.06,"triangle"))},grumble(){for(let n=0;n<13;n++)ct(96+26*Math.sin(n*.55),n*.075,.085,.24,"sawtooth",n%2?.8:1.15);ct(210,.2,.7,.1,"triangle",.55)},rumble(){Sh()}},I0=n=>(lv[n]||lv.toot)(),Ig=()=>{for(let n=0;n<9;n++)Rn(n*.055,.05,.2,1500+n*130,700,2.2),ct(150+n*14,n*.055,.04,.09,"square");ct(420,.52,.12,.14,"triangle",1.5)};var{min:uv,max:Ks,abs:pr,sin:ei,cos:Pg,exp:Dg,floor:hv,atan2:o3,PI:ls}=Math,Pr=(n,e,t)=>n<e?e:n>t?t:n,qc=(n,e,t)=>n+(e-n)*t,Lg=(n,e)=>1-Dg(-n*e),mo=n=>(n=Pr(n,0,1),n*n*(3-2*n)),Tl=(n=0,e=0,t=0)=>new fe(n,e,t);function fv({scene:n,M:e,blob:t,G:i,act:s,X:r,Z:o,seen:l,camera:a,next:c,onward:g,met:m}){let f=new Rt;n.add(f);let x=gt({lump:.55,freq:.45,round:!0}),_=gt({lump:.4,freq:.6,round:!0}),T=(ke,Le,We)=>{let Ge=new bt(ke,Le);return Ge.frustumCulled=!1,We.add(Ge),Ge},d=new _i(1,1);d.rotateX(-ls/2);let u=ke=>{let Le=T(d,jn(t,ke),f);return Le.renderOrder=-3,Le.position.y=.07,Le},y=1.3,v=4.5,w=new Rt;w.rotation.order="YXZ",w.scale.setScalar(y),f.add(w),T(Gt(e.beeBody),x,w).name="bee";let A=Gt(e.beeWing),S=[0,1].map(ke=>{let Le=T(A,_,w);return Le.position.set(ke?-.42:.42,.74,0),Le}),p=u(.95),b=Tl(),C=Tl(),R=Tl(),P=Tl(),z=Tl(),L=null;function H(ke){let Le=r(i.run)+i.o,We=o(i.run)+.3,Ge=b.x-Le,X=b.z-We,ht=Math.hypot(Ge,X)||1,Dt=3.9,_t=i.y+8.4;ht>Dt||b.y>_t||b.y<i.y-1||(b.x=Le+Ge/ht*Dt,b.z=We+X/ht*Dt,L.how||(m.add(ke),Object.assign(L,{how:"bonk",t:0,lock:Ge<0?-1:1,high:Pr(b.y,3.5,6.5)}),ps(),dr(.2),s.count("beebonk")))}function F(ke,Le){let We=i.mode==="title",Ge=We?ul[0]:c(ul,30);if(w.visible=p.visible=!!Ge&&(We||pr(Ge.at-i.run)<l()),!w.visible)return L=null,0;(!L||L.b!==Ge)&&(L={b:Ge,lock:null,how:null,t:0,said:!1},b.set(r(Ge.at)+Ge.side*7,5,o(Ge.at+1))),R.copy(b);let X=Ge.side,ht=Ge.at-i.run,Dt=(ht-v)/Ks(i.speed,4),_t=3.5,Se=ls,h=0,ye=0;if(We)P.set(.64+.03*ei(Le*.7),.36+.05*ei(Le*1.9),.5).unproject(a).sub(a.position).normalize().multiplyScalar(17).add(a.position),P.distanceTo(b)>8&&b.copy(P),_t=7,Se=o3(b.x-a.position.x,b.z-a.position.z)+.35*ei(Le*.8),h=.14*ei(Le*2.6);else if(L.how){let Re=L.t+=ke;if(L.how==="bonk"&&Re<1.7){let Oe=mo(Re/.5);P.set(r(i.run+5*Oe)+i.o+L.lock*(4.2+2.6*Oe),L.high+1.6*ei(uv(1,Re/.7)*ls)-1*Oe,o(i.run+3+6*Oe)),_t=12,Se=ls+Re*11*(1-.5*Oe),h=.9*ei(Re*15)*(1-Re/1.7),ye=.4*ei(Re*12)}else if(L.how==="fed"&&Re<2.6){let Oe=Re-L.wait,G=Ks(i.run+9,Ge.at-14);P.set(r(G)+X*3.2+(Oe>0?1.7*ei(Oe*5.2):0),4.4+(Oe>0?1.4*(1-Pg(Oe*5.2)):0),o(G)),_t=Oe>0?9:6,h=Oe>0?.4*ei(Oe*11):0}else if(L.how==="hit"&&Re<1.9){let Oe=mo(Re/.7),G=i.run+v+.2+8.3*Oe;P.set(r(G)+qc(L.lock,i.o*.4+3.4*ei(Re*4.4),Oe),2+2.8*mo(Re/.45)+.6*Oe*ei(Re*8),o(G+1.5*Oe*Pg(Re*4.4))),_t=60,h=.55*ei(Re*4.4+1.5)}else if(L.how==="miss"&&Re<.8){let Oe=L.lock-i.o;P.set(r(Ge.at)+L.lock+(Oe<0?-1:1)*Ks(0,2.75-pr(Oe)),1.15,o(Ge.at)),_t=14,Se=ls+Re*9,h=.4*ei(Re*20)}else P.set(r(Ks(Ge.at,i.run+16))+X*26,15,o(Ks(Ge.at,i.run+16))),_t=1.7,Se=X>0?-ls/2:ls/2}else if(i.tall||!g()||m.has(Ge)){L.lock=null,L.said=!1;let Re=mo((26-ht)/14);P.set(r(Ge.at)+X*qc(6.6,4.6,Re)+.6*ei(Le*3),5+.5*Re+.4*ei(Le*2.3),o(Ge.at+1)),h=.3*Re*ei(Le*7)}else if(Dt>2.5)P.set(r(Ge.at)+X*(6.4+.9*ei(Le*.9)),5+.45*ei(Le*2),o(Ge.at+1));else if(Dt>.95){L.said||(L.said=!0,gg());let Re=mo((2.5-Dt)/.9);P.set(r(Ge.at)+qc(X*6.4,i.o*.7+X*1.6,Re),5.2+1.7*Re+.25*ei(Le*9),o(Ge.at+1)),_t=5,h=.28*Re*ei(Le*13),ye=-.25*Re}else{L.lock===null&&(L.lock=Pr(i.o+i.vo*.12,-6.5,6.5),z.copy(b),z.z-=o(Ge.at));let Re=Pr((.95-Dt)/.95,0,1),Oe=Re*Re*(2.2-1.2*Re);if(P.set(qc(z.x,r(Ge.at)+L.lock,mo(Re*1.15)),qc(z.y,2,Oe),o(Ge.at)+qc(z.z,0,Re)),_t=60,ye=-.75*ei(uv(1,Re*1.2)*ls),ht<v+.1){let G=pr(i.o-L.lock)<2.3?"hit":"miss";m.add(Ge),L.how=G,L.t=0,G==="hit"?(s.spill(),s.hop(3),i.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(P.set(r(Ge.at)+L.lock,.3,o(Ge.at)),7),is(),s.count("beemiss")),P.copy(b)}}b.lerp(P,Lg(_t,ke)),i.tall&&!We&&H(Ge);let Ie=Pr((b.x-R.x)/Ks(ke,.001)*.05,-.6,.6);w.position.copy(b);let D=(Se-w.rotation.y)%(2*ls);D>ls&&(D-=2*ls),D<-ls&&(D+=2*ls);let I=Lg(8,ke);w.rotation.y+=D*I,w.rotation.z+=(h+Ie-w.rotation.z)*I,w.rotation.x+=(ye-w.rotation.x)*I;let te=.3+.62*ei(Le*47);S[0].rotation.z=te,S[1].rotation.z=ls-te;let Ae=b.y/Nn[1],he=Pr(4.4-b.y*.3,1.6,3.8);return p.position.x=b.x-Nn[0]*Ae*.5,p.position.z=b.z-Nn[2]*Ae*.5,p.scale.set(he,1,he),We?0:Pr(1.15-pr(ht)/34,0,1)*(L.lock!==null&&!L.how?1.4:1)}let k=8,M=1.16,V=1.12,O=new Rt;f.add(O);let U=["#f58cc2","#a67be2","#5ea9ee"].map(ke=>Gt(hr(e.grubSeg,"grub",ke))),J=Object.assign(T(Gt(hr(e.grubHead,"grub","#f58cc2")),_,O),{name:"grubHead"}),le=(ke,Le,We)=>{let Ge=new Gi(ke,Le,We);return Ge.frustumCulled=!1,O.add(Ge),Ge};J.rotation.order="YXZ";let Z=U.map(ke=>Object.assign(le(ke,_,3),{name:"grubSeg"})),Y=le(d,jn(t,.8),k+1),de=Array.from({length:k+1},(ke,Le)=>({row:Le?Z[Le%3]:null,at:hv((Le-1)/3),sq:0,v:0,x:0,y:0})),ve=new Tn,De=new Zn,ne=Tl(),Xe=Tl(0,1,0);Y.renderOrder=-3,Z.forEach((ke,Le)=>{ke.count=de.filter(We=>We.row===ke).length});let pe=null,_e=.7,j=ke=>{ke.v+=11,pe&&!pe.t&&(pe.t=.001)};function xe(ke,Le){let We=i.mode==="title",Ge=We?null:c(ko,24);if(O.visible=!!Ge&&pr(Ge.at-i.run)<l(),!O.visible){pe=null;return}if(!pe||pe.g!==Ge){pe={g:Ge,o:-8.5,over:null,t:0,shy:0,f:i.f};for(let he of de)he.sq=he.v=0}let X=Ge.dir,ht=(i.run-Ge.at)*i.f,Dt=-ht/Ks(i.speed,4);pe.f!==i.f&&!(i.turn>0)&&(pe.f=i.f,pr(ht)>5&&(pe.over=null,pe.t=0));let _t=ko.indexOf(Ge),Se=0;i.f<0?Se=ht>8||pe.o>_e+.4?1.6:0:ht<-9?Se=Pr((_e-pe.o)/Ks(Dt-.7,.15),0,2.4):ht>8&&(Se=1.6),pe.o+=Se*ke,pe.over===null&&ht>-4.6&&(pe.over=!i.tall&&X*i.o<pe.o+2&&X*i.o>pe.o-11,pe.over||s.count("dodge")),pe.over&&pe.t===0?ht<-2.2?(i.y=Ks(i.y,.75*mo((ht+4.6)/2.4)),i.vy=0,i.nose=.42):(pe.t=.001,i.y=Ks(i.y,.75),i.vy=6.6,i.nose=0,s.party(1.1),ps(),dr(),s.count("bounce")):pe.t>0&&(pe.t+=ke);let h=pe.over===!1&&ht>-8&&ht<5?Ks(0,pe.o+2.1-X*i.o):0;pe.shy+=(h-pe.shy)*Lg(14,ke);let ye=Le*5.2,Ie=Pr(Se,0,1),D=pe.t>0?Dg(-pe.t*1.6):0,I=o(Ge.at),te=r(Ge.at);de.forEach((he,Re)=>{let Oe=pe.o-pe.shy*Dg(-Re*.5)-(Re?1.36+(Re-1)*M:0)-.1*ei(ye-Re*.8)*Ie,G=te+X*Oe,Ne=i.tall&&pr(ht)<3.6&&pr(X*Oe-i.o)<2.8?.36*mo((3.6-pr(ht))/1.2):pe.over&&ht>-3.4&&ht<2.8&&pr(X*Oe-i.o)<1.7?.42*mo((ht+3.4)/1.6):0;he.v+=((Ne-he.sq)*260-he.v*11)*ke,he.sq+=he.v*ke;let Ke=Pr(he.sq,-.25,.5),pt=I+.45*ei(Re*.75+.6)*(Re?1:0),K=.16*Ks(0,ei(ye-Re*.8))*Ie+D*.3*pr(ei(pe.t*13-Re*.7));he.x=G,he.y=K,he.z=pt,ne.set(V*(1+Ke*.55),V*(1-Ke),V*(1+Ke*.55)),he.row?he.row.setMatrixAt(he.at,ve.compose(C.set(G,K,pt),De.setFromAxisAngle(Xe,-X*ls/2),ne)):(J.position.set(G,K,pt),J.scale.copy(ne)),Y.setMatrixAt(Re,ve.compose(C.set(G-.35,.07,pt-.2),De.identity(),ne.set(Re?2.5:2.9,1,Re?2.4:2.8)))});for(let he of[...Z,Y])he.instanceMatrix.needsUpdate=!0;let Ae=mo((ht+24)/12)*(ht<6?1:0);J.rotation.y=-X*ls/2*(1-Ae)+-X*ls*.92*Ae,J.rotation.x=.1*ei(Le*2.3)*Ie,J.rotation.z=D*.25*ei(pe.t*12),!(!i.tall||ht<-3||ht>3||pe.t)&&(pe.t=.001,dr())}let He=58,tt=["#f58cc2","#5ea9ee","#ffb04a"].map(ke=>Gt(hr(e.flutter,"flutter",ke))),me=Gt(e.flutterBody),je=[0,1,2].map(ke=>{let Le=new Rt,We=[0,1].map(()=>T(tt[ke%3],_,Le));return T(me,_,Le),Le.rotation.order="YXZ",f.add(Le),We[0].position.x=.05,We[1].position.x=-.05,{g:Le,w:We,shade:u(.6)}}),Ze=(ke,Le)=>{let We=ei(ke*91.7+Le*47.3)*9301.7;return We-hv(We)};function Et(ke,Le){let We=i.mode==="title"||i.back?130:8,Ge=Math.ceil((i.s-We)/He),X=Vt.uWet.value>0;je.forEach((ht,Dt)=>{let _t=Ge+((Dt-Ge)%3+3)%3,Se=(_t%11+11)%11,h=_t*He;if(ht.g.visible=ht.shade.visible=!X&&pr(h-i.s)<l(),!ht.g.visible)return;let ye=Le*.7+Se*2,Ie=_t%2?1:-1,D=mn(h)+Ie*(8.6+1.2*Ze(Se,1))+1.7*ei(ye),I=3.4+1.6*Ze(Se,2)+.7*ei(ye*2.1)+.12*ei(Le*15+Dt),te=-h+1.7*Pg(ye*.8),Ae=.95*pr(ei(Le*8.5+Dt*1.3))+.12;ht.g.position.set(D,I,te),ht.g.rotation.set(.5,ye*.6+Se,.2*ei(ye)),ht.g.scale.setScalar(1.15),ht.w[0].rotation.z=Ae,ht.w[1].rotation.z=ls-Ae,ht.shade.position.set(D-Nn[0]*I*.6,.07,te-Nn[2]*I*.6),ht.shade.scale.set(1.5,1,1.5)})}return{root:f,step(ke,Le){let We=F(ke,Le);xe(ke,Le),Et(ke,Le),Hc(We)},fresh(){L=pe=null,Hc(0)},solids(ke){w.visible&&L&&i.mode!=="title"&&ke(b.x,b.z,1.6,b.y-1.1,b.y+1.1,()=>{b.y=Ks(1.2,b.y-.7)},null),O.visible&&de.forEach((Le,We)=>ke(Le.x,Le.z,We?.9:1.02,Le.y,Le.y+(We?1.66:2.32)*(1-Pr(Le.sq,-.2,.4)),j,Le))},hungry(ke){let Le=L&&!L.how&&!m.has(L.b)&&w.visible?L.b:null,We=Le?(Le.at-i.run-v)/Ks(i.speed,4):9;return We<ke&&We>.12?Le:null},feed(ke){L.how="fed",L.t=0,L.wait=ke},mouth(ke){return ke.set(b.x,b.y-.5,b.z)},shift(ke){b.z+=ke},drift(ke){return ko.forEach((Le,We)=>{let Ge=Le.at-i.run;Ge<34&&Ge>-5&&(ke=i.plan.grub===We?Pr(ke,-1,0)*Le.dir:Le.dir*5.6)}),ul.forEach(Le=>{let We=Le.at-i.run;We<24&&We>-3&&(ke=0)}),ke},showAll(ke){for(let Le of f.children)Le.visible=ke},test:{get fly(){return L},get walk(){return pe},bee:w,parts:de,p:b}}}var{min:Al,max:Hs,abs:Cs,sin:ni,cos:go,exp:Ug,floor:Ng,atan2:dv,PI:Ra,random:qi,hypot:pv}=Math,Rl=dn*2+ur,yo=(n,e,t)=>n<e?e:n>t?t:n,xo=(n,e,t)=>n+(e-n)*t,Xr=(n,e)=>1-Ug(-n*e),Yr=n=>(n=yo(n,0,1),n*n*(3-2*n)),Ca=(n=0,e=0,t=0)=>new fe(n,e,t),Fg=2.1;function mv({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:g,next:m,onward:f,met:x}){let _=new Rt;n.add(_);let T=gt({lump:.42,freq:.55,round:!0}),d=gt({lump:.5,freq:.13,round:!0}),u=(ge,qe,Pe)=>{let Je=new bt(typeof ge=="string"?Gt(e[ge]):ge,qe);return typeof ge=="string"&&(Je.name=ge),Je.frustumCulled=!1,Pe.add(Je),Je},y=new _i(1,1);y.rotateX(-Ra/2);let v=(ge,qe,Pe,Je=_)=>{let At=new Gi(ge,qe,Pe);return At.frustumCulled=!1,Je.add(At),At},w=ge=>{let qe=rl[ge],Pe=12,Je=new _i(qe*2,qe*2,Pe,Pe),At=Object.keys(rl).indexOf(ge),Ct=Je.attributes.uv;Je.rotateX(-Ra/2);for(let yt=0;yt<Ct.count;yt++)Ct.setXY(yt,(At%4+Ct.getX(yt))/4,(3-Ng(At/4)+Ct.getY(yt))/4);let rt=u(Je,jn(i,.6),_);return rt.position.y=.06,rt.renderOrder=-4,rt},A=new Tn,S=new Zn,p=new ji,b=Ca(),C=Ca(),R=Ca(),P=()=>r.mode==="collect",z=(ge,qe)=>{let Pe=ni(ge*91.7+qe*47.3)*9301.7;return Pe-Ng(Pe)},L=(ge,qe,Pe,Je,At,Ct,rt=0,yt=0,un=0)=>ge.setMatrixAt(qe,A.compose(C.set(Pe,Je,At),S.setFromEuler(p.set(rt,yt,un)),b.set(Ct,Ct,Ct))),H=44,F=["#46a04a","#7dc84c"].map(ge=>v(Gt(hr(e.jungleLeafFar,"jungle",ge)),T,H/2)),k=Array.from({length:H},()=>({t:9,life:1}));function M(ge,qe,Pe,Je,At,Ct,rt=0){for(let yt of k){if(!ge)break;if(yt.t<yt.life)continue;ge--;let un=qi()*6.283;Object.assign(yt,{t:0,life:1.1+qi()*.8,x:qe+(qi()-.5)*At,y:Pe+(qi()-.5)*At*.6,z:Je+(qi()-.5)*2,vx:go(un)*Ct,vy:Ct*(.3+qi()*.7),vz:ni(un)*Ct+rt,r:qi()*6,w:(qi()-.5)*12,k:.32+qi()*.3,fall:rt?1.5:7})}}function V(ge){let qe=[0,0];k.forEach((Pe,Je)=>{if(Pe.t+=ge,Pe.t>=Pe.life)return;Pe.vy-=Pe.fall*ge,Pe.vx*=Ug(-.8*ge),Pe.x+=Pe.vx*ge,Pe.y=Hs(.1,Pe.y+Pe.vy*ge),Pe.z+=Pe.vz*ge,Pe.r+=Pe.w*ge;let At=Je%2;L(F[At],qe[At]++,Pe.x,Pe.y,Pe.z,Pe.k*Al(1,Pe.t*8,(Pe.life-Pe.t)*4),Pe.r,Pe.r*.7,Pe.r*.4)}),F.forEach((Pe,Je)=>{Pe.count=qe[Je],Pe.visible=qe[Je]>0,Pe.instanceMatrix.needsUpdate=!0})}let O={p:0,swell:0,wind:0},U=null;function J(ge){let qe=O.p%1;O.p+=ge/6.8;let Pe=O.p%1,Je=Pe<.42?Yr(Pe/.42):1-Yr((Pe-.5)/.42),At=Rl-r.run,Ct=r.mode==="title"?.35:Yr((170-At)/95),rt=r.mode==="title"?.35:.35+.65*Yr((190-At)/150);!(U&&U.big>0)&&ye.wake<.2&&(Pe<qe&&E0(!0,rt),qe<.5&&Pe>=.5&&E0(!1,rt));let yt=U?U.big:0;O.swell+=(yt-O.swell)*Xr(yt>O.swell?3:9,ge),O.wind+=((U?U.wind:0)-O.wind)*Xr(U&&U.wind>0?14:3,ge),Vt.uHeave.value.set((.75+1.75*Je)*(1-.8*Ct)+1.5*O.swell,0,.0028,O.wind*(1+.13*ni(Vt.uTime.value*11)))}let le=1.12,Z=-1.7,Y=(ge,qe)=>{let Pe=new Rt,Je=new Rt;_.add(Pe),Pe.scale.setScalar(ge),Pe.add(Je);let At=(sn,Ot)=>u(Gt(qe?qe(e[sn]):e[sn]),T,Ot),Ct=[At("walker",Je)],rt=[At("walkerFar",Je)],yt=new Rt;yt.position.set(0,2.9,.93),Je.add(yt);let un=u("walkerEyes",T,yt),qt=u("walkerLids",T,yt),gn=u("walkerLidsFar",T,yt),It=[-.5,.5].map(sn=>{let Ot=u("walkerLeg",T,Pe);return Ot.position.x=sn,Ot}),an=[-1,1].map(sn=>{let Ot=new Rt;return Je.add(Ot),Ct.push(At("walkerArm",Ot)),rt.push(At("walkerArmFar",Ot)),Ot.position.set(sn*.82,2.95,.15),Ot.rotation.y=sn<0?Ra:0,Ot});return{g:Pe,body:Je,eyes:un,lids:qt,lids2:gn,legs:It,arms:an,whole:Ct,rough:rt,size:ge,shade:w("walker"),up:0,vu:0,eye:0,raise:[0,0]}},de=ge=>{let qe=ge.col.slice();for(let Pe=0;Pe<qe.length;Pe+=4){let[Je,At,Ct]=[qe[Pe],qe[Pe+1],qe[Pe+2]];if(At>Je*1.15&&At>110){let rt=yo((Je-40)/75,0,1);qe[Pe]=xo(214,255,rt),qe[Pe+1]=xo(96,146,rt),qe[Pe+2]=xo(190,214,rt)}}return{...ge,col:qe}},ve=Y(le,null),De=Y(.52,de),ne=null,Xe=new Rt,pe=gt({lump:.5,freq:.62,glow:.1});_.add(Xe),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([ge,qe,Pe],Je)=>{let At=u(s.coin,pe,Xe);At.position.set(ge,qe,Pe),At.rotation.z=[0,.35,-.35][Je]});let _e=0;function j(ge,qe,Pe,Je,At,Ct,rt,yt,un,qt,gn){ge.vu+=(((yt?1:0)-ge.up)*150-ge.vu*11)*un,ge.up+=ge.vu*un,ge.eye+=((yt?1:0)-ge.eye)*Xr(11,un);let It=yo(ge.vu*.035,-.12,.12),an=ni(qt*.9+ge.size*9)>.988;ge.g.position.set(qe,Je,Pe),ge.g.rotation.y=At,ge.body.position.y=ge.up+.1*Cs(ni(rt))*Ct,ge.body.rotation.z=.09*ni(rt)*Ct+.02*ni(qt*1.1),ge.body.scale.set(1-It*.5,1+It,1-It*.5),ge.eyes.visible=ge.eye>.15&&!an,ge.eyes.scale.set(1,Hs(.12,ge.eye),1),ge.lids2.visible=!ge.eyes.visible&&ge.far,ge.lids.visible=!ge.eyes.visible&&!ge.far;for(let sn of ge.whole)sn.visible=!ge.far;for(let sn of ge.rough)sn.visible=ge.far;ge.legs.forEach((sn,Ot)=>{let hi=rt+Ot*Ra;sn.position.y=ge.up+Hs(0,go(hi))*.22*Ct,sn.rotation.x=ni(hi)*.55*Ct,sn.visible=ge.up>.05}),ge.arms.forEach((sn,Ot)=>{let hi=gn&&gn[0]===(Ot?1:-1)?gn[1]:0;ge.raise[Ot]+=(hi-ge.raise[Ot])*Xr(12,un),sn.rotation.z=-1.25+.25*ni(rt+Ot*Ra)*Ct+ge.raise[Ot]}),ge.shade.position.set(qe,.06,Pe),ge.shade.scale.setScalar(ge.size*(1-Al(.5,Je*.08)))}function xe(ge,qe){let Pe=r.mode==="title"?null:m(fl,26),Je=!!Pe&&Cs(Pe.at-r.run)<c();for(let Ce of[ve,De])Ce.g.visible=Ce.shade.visible=Je;if(!Je){ne=null,_e=0,Xe.visible=!1;return}if(!ne||ne.g!==Pe){ne={g:Pe,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let Ce of[ve,De])Ce.up=Ce.vu=Ce.eye=0}let At=Pe.dir,Ct=(r.run-Pe.at)*r.f,rt=-Ct/Hs(r.speed,4),yt=Ct>-54||ne.said;yt&&!ne.said&&(ne.said=!0,Sg()),ne.f!==r.f&&!(r.turn>0)&&(ne.f=r.f,Cs(Ct)>7&&(ne.how=null,ne.five=!1));let un=0;ne.how==="bump"?un=yo((ne.aside-ne.o)*9,-15,15):ve.up>.8&&(un=r.f<0||Ct>6?ne.o<12.5?2.4:0:Ct<-6.5?yo((Z-ne.o)/Hs(rt-.6,.15),0,3.6):0),ne.o+=un*ge,ne.stride+=(2+Al(9,Cs(un))*2.2)*ge*(Cs(un)>.05?1:0);let qt=At*r.o,gn=qt>ne.o+2.3||qt<ne.o-5.6,It=f()&&!r.tall&&(!x.has(Pe)||ne.five);ne.calm=Hs(0,(ne.calm||0)-ge),!ne.how&&Ct>-5&&(ne.how="pass",gn&&It&&!ne.five&&o.count("dodge")),!P()&&ne.how==="pass"&&gn&&It&&!ne.five&&Ct<-1&&(ne.five=!0,x.add(Pe)),yt&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([Ce,ae,Te])=>{let Ue=qt-(ne.o+Ce),Ut=-3.6-ae*r.f-(r.tall?.6:0),vt=Ue<0?-1:1;if(!(Cs(Ue)>=Te||ne.y>2||Ct<Ut||Ct>2.4)){if(Ct>-1.6){r.o+=At*vt*(Te-Cs(Ue))*Xr(16,ge),r.vo*At*vt<0&&(r.vo=0);return}ne.calm>0||(ne.calm=.7,ne.how="bump",ne.five=!1,ne.aside=r.f<0?Hs(ne.o,qt+8):Al(ne.o-2,qt-4.6),ne.vy=7.5,ve.vu-=7,De.vu-=7,o.bump(),M(16,l(Pe.at)+At*ne.o,4.6,a(Pe.at)+1.5*r.f,4,4),x.has(Pe)||o.spill(),x.add(Pe),dr(),o.count("bump"))}}),(ne.vy||ne.y>0)&&(ne.vy-=25*ge,ne.y+=ne.vy*ge,ne.y<=0&&(ne.y=ne.vy=0,ve.vu-=5,De.vu-=5,is())),ne.five&&!ne.done&&Ct>-.8&&(ne.done=!0,o.hand(R),M(9,R.x,R.y,R.z,.8,3.4),Ah(),o.treat(Xe.position,3),o.party(1.1),o.count("five"),ve.vu+=6,De.vu+=7),ve.far=De.far=Cs(Ct)>58;let an=yo(Cs(un),0,1),sn=Yr((Ct+26)/16)*(Ct<5?1:0),Ot=At*xo(.95,.12,sn)*(an||sn?1:.3),hi=yt&&ve.up>.6&&Ct<1.6&&!r.tall&&f()&&ne.how!=="bump",oi=hi?[At,ne.five&&Ct>-3.4?.36:1.15+.12*ni(qe*8)]:Ct>0&&Ct<14?[At,1.7+.35*ni(qe*9)]:null,Xn=l(Pe.at)+At*ne.o,gi=a(Pe.at);j(ve,Xn,gi,ne.y,Ot,an,ne.stride,yt,ge,qe,oi);let In=hi&&!ne.done&&(ne.five||!x.has(Pe));if(_e+=((In?1:0)-_e)*Xr(In?9:30,ge),Xe.visible=_e>.03,Xe.visible){let Ce=ve.arms[At>0?1:0];Ce.updateWorldMatrix(!0,!1),Ce.localToWorld(Xe.position.set(2,1.25,0)),Xe.position.y+=.35,Xe.position.z+=.65,Xe.rotation.set(0,.5*ni(qe*2.2),.05*ni(qe*3)),Xe.scale.setScalar(1.5*_e)}let N=ne.o-3.5,se=ne.o>-10.9?an:0;j(De,l(Pe.at)+At*N,gi+1.1,ne.y*.8+.22*Cs(ni(ne.stride*1.9))*se,Ot,se,ne.stride*1.9,yt&&Ct>-48,ge,qe+1,Ct>-20&&Ct<14?[At,1.6+.4*ni(qe*11)]:null)}let He=ge=>{ge.vu-=7,M(5,ge.g.position.x,4.6*ge.size,ge.g.position.z+1,3*ge.size,3)},tt=Array.from({length:9},()=>({x:0,y:0,z:0})),me=[Ca(),Ca(),Ca(),Ca()],je=new Rt;_.add(je),u("crocTail",gt({lump:.5,freq:.3,round:!0,neck:me}),je);let Ze=9,Et=v(y,jn(t,.62),Ze);Et.renderOrder=-3;let ke=17.5,Le=null,We=Ca();function Ge(ge,qe){let Pe=r.mode==="title"?null:m(dl,26),Je=!!Pe&&Cs(Pe.at-r.run)<c();if(je.visible=Et.visible=Je,!Je){Le=null;return}(!Le||Le.q!==Pe)&&(Le={q:Pe,how:null,phi:1.1,h:1.2,jump:!1,n:0});let At=Pe.side,Ct=(r.run-Pe.at)*r.f,rt=-Ct/Hs(r.speed,4),yt=f()&&!Le.how&&!x.has(Pe),un=.55,qt=17.8;Le.jump&&yt&&o.hang(rt);let gn=(Le.how?-1:1)*(1.1+.1*ni(qe*1.3)),It=1.1+.45*ni(qe*1.9),an=4,sn=3.2,Ot=At*r.o>-1.7;if(yt&&rt<3.6&&rt>un){let gi=(3.6-rt)*2.75;gn=1-.42*(.5-.5*go(gi)),It=5+.5*ni(gi),sn=6.4,an=7;let In=Ng(gi/Ra);In>Le.n&&(Le.n=In,In%2&&T0(.5))}else if((yt||Le.how)&&rt<=un&&rt>-un){Le.sung||(Le.sung=!0,T0(1));let gi=(un-rt)/(2*un);gn=xo(1,-1,Yr(gi)),It=xo(4.4,r.tall?.9:P()&&(Ot||Le.jump)?2.75:1.35,Yr(gi*2.6)),sn=4.6,an=40}yt&&r.tall&&rt<.36&&(Le.leap||(Le.leap=!0,o.hop(6.6))),yt&&rt<.03&&(x.add(Pe),r.tall?Le.how="over":Le.jump?(Le.how="over",o.mateHead(R),o.treat(R.setY(R.y-1),3),o.party(1.2),o.count("over")):Ot?(Le.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,ps(),Xo(),o.count("swish")):(Le.how="miss",o.count("missed")));let hi=Xr(an,ge);Le.phi+=(gn-Le.phi)*hi,Le.h+=(It-Le.h)*hi,Le.arch=(Le.arch??sn)+(sn-(Le.arch??sn))*Xr(an,ge);let oi=Le.phi,Xn=.1*ni(qe*2.1);je.position.set(l(Pe.at)+At*ke,0,a(Pe.at)),je.rotation.y=At*Ra/2,me[0].set(0,-.2,0),me[1].set(At*ni(oi*.35)*qt*.3,Le.arch,-go(oi*.35)*qt*.3),me[2].set(At*ni(oi*.75+Xn)*qt*.72,Le.arch*.75+Le.h*.4,-go(oi*.75+Xn)*qt*.72),me[3].set(At*ni(oi)*qt,Le.h,-go(oi)*qt);for(let gi=0;gi<Ze;gi++){let In=(gi+.5)/Ze,N=1-In,se=tt[gi];We.set(0,0,0).addScaledVector(me[0],N*N*N).addScaledVector(me[1],3*N*N*In).addScaledVector(me[2],3*N*In*In).addScaledVector(me[3],In*In*In);let Ce=je.position.x+At*We.z,ae=je.position.z-At*We.x,Te=We.y/Nn[1],Ue=xo(4.2,2,In)*(1+We.y*.05);se.x=Ce,se.y=We.y,se.z=ae,Et.setMatrixAt(gi,A.compose(C.set(Ce-Nn[0]*Te*.6,.075,ae-Nn[2]*Te*.6),S.identity(),b.set(Ue,1,Ue)))}Et.instanceMatrix.needsUpdate=!0}let X=new Rt;_.add(X);let ht=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([ge,qe,Pe])=>{let Je=u("curl",gt({lump:.4,freq:.6,round:!0,glow:.16}),X);return Je.position.set(ge,qe,0),Je.scale.setScalar(Pe),Je}),Dt=u(y,jn(t,.7),_);Dt.renderOrder=-3,Dt.position.y=.07;let _t=u(s.hatBush,T,_),Se={t:9};function h(ge,qe){let Pe=r.mode==="title"?null:m(lh,24);if(_t.visible=Se.t<2,_t.visible){let qt=Se.t+=ge,gn=Al(1,qt/1.7);_t.position.set(Se.x+Se.s*4.5*gn,Se.y+5.5*qt-2.2*qt*qt,Se.z+(4+9*qt)*qt),_t.rotation.set(qt*5,qt*7,qt*3),_t.scale.setScalar(Al(1,(2-qt)*4))}if(!Pe||Cs(Pe.at-r.run)>110){U=null,X.visible=Dt.visible=!1;return}(!U||U.q!==Pe)&&(U={q:Pe,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let Je=U,At=(Pe.at-r.run)/Hs(r.speed,4);if(f()&&!Je.how&&!x.has(Pe)){for(let[qt,gn,It]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])At<gn&&Je.n<qt&&(Je.n=qt,Je.big=It,Je.wind=-.35*qt,_g(qt));At<1.55&&Je.n===3&&(Je.n=4,Je.big=0,Je.wind=1.5,Je.t=0,r.quake=1,bg(),pt.wake=3,Je.lock=yo(r.o+r.vo*.15,-6,6)),Je.n<4&&Je.n>1&&qi()<ge*9*Je.n&&M(1,l(r.run+8)+(qi()-.5)*22,2+qi()*4,a(r.run+4+qi()*16),1,.6,-13),Je.n===4&&At<.02&&(Je.how=r.tall?"pass":Cs(r.o-Je.lock)>2.7?"miss":Je.held?"held":"blown",x.add(Pe),Je.how==="held"?(o.mateHead(R),o.treat(R.setY(R.y+.8),3),o.party(1.2),dr(),o.count("held")):Je.how==="blown"?(o.mateHead(R),r.shock=1.4,o.slow(5,.9),M(8,R.x,R.y,R.z,2,3),po(),r.hat?(_t.geometry=s[r.hat],Object.assign(Se,{t:0,x:R.x,y:R.y,z:R.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!Je.how&&Je.n<4&&(Je.n=0,Je.big=Je.wind=0);if(Je.n===4&&(Je.t+=ge,Je.wind=1.5*Ug(-Hs(0,Je.t-.9)*2.4),Je.t<1.5)){for(let qt=0;qt<2;qt++)if(qi()<.55){let gn=34+qi()*14;M(1,l(r.run+gn)+(qi()-.5)*26,1+qi()*5,a(r.run+gn),1,1.2,30+qi()*10)}}let rt=Je.n===4?Je.how?Je.t0=(Je.t0??0)-ge*34:At*(Hs(r.speed,4)+24):99;if(X.visible=Dt.visible=Je.n===4&&rt>-22&&rt<60&&Je.lock!==null,!X.visible)return;let yt=r.run+rt,un=Al(1,Je.t*5);X.position.set(l(yt)+Je.lock,1.75+.15*ni(qe*17),a(yt)),X.scale.setScalar(1.25*un),ht.forEach((qt,gn)=>{qt.rotation.z=-qe*(9+gn*2)+gn}),Dt.position.x=X.position.x,Dt.position.z=X.position.z,Dt.scale.set(5*un,1,3.4*un),qi()<ge*26&&M(1,X.position.x,1.6,X.position.z,3,2,20)}let ye={wake:0,look:[0,0],lids:[.42,.42]},Ie=new Rt;_.add(Ie);let D=u("crocFace",d,Ie),I=u("crocFaceFar",d,Ie),te=w("crocFace"),Ae=.46,he=gt({lump:.18,freq:.3,round:!0,glow:.06}),Re=["crocEye","crocLid","crocEyeFar","crocLidFar"].map(ge=>Gt(e[ge])),Oe=[-5.1,5.1].map(ge=>{let qe=new Rt;qe.position.set(ge,6.7,-4.6),Ie.add(qe);let Pe=u("crocEye",he,qe),Je=u("crocLid",d,qe);return Pe.rotation.order="YXZ",{g:qe,ball:Pe,lid:Je,open:0,v:0}}),G=v(Gt(e.zed),gt({lump:.4,freq:.6,round:!0,glow:.22}),3);function Ne(ge,qe){let Pe=Rl-r.run,Je=r.mode!=="title"&&Pe<c();if(Ie.visible=te.visible=G.visible=Je,!Je){ye.wake=0;return}let At=l(Rl),Ct=a(Rl)-Zm,rt=r.chestT||0,yt=r.stage;D.visible=Pe<90,I.visible=!D.visible;for(let It of Oe)It.ball.geometry=Re[D.visible?0:2],It.lid.geometry=Re[D.visible?1:3];Ie.position.set(At,0,Ct),te.position.set(At,.06,Ct),Ie.scale.set(1,1+.018*ni(O.p*2*Ra-.6),1);let un=0,qt=0;if(yt==="go")un=Pe<46&&Pe>27?.34:0;else if(yt==="chest")un=rt>2&&rt%4>2.9?.3:0;else if(yt==="open")un=rt<.8?0:1,rt>2.05&&rt<2.4&&(un=0),rt>.8&&rt<.8+ge*1.5&&Ml(),rt>2.05&&rt<2.05+ge*1.5&&A0();else if(yt==="end"){let It=(rt+.6)%5;un=It>4.4&&It<4.7?0:.85,It>4.4&&It-ge<=4.4&&A0()}else yt==="leap"&&(un=rt<2.7?1:0,qt=rt<2.6?1:0);let gn=yt==="open"?rt>.7:yt==="end"||yt==="leap"&&rt<2.7;ye.wake+=((gn?1:0)-ye.wake)*Xr(5,ge),yt==="open"&&rt>.6&&!ye.told&&(ye.told=!0,pt.wake=6),yt==="go"&&(ye.told=!1),R.set(l(r.run)+r.o,1.6,a(r.run)),Oe.forEach((It,an)=>{let sn=an?un:qt;It.v+=((sn-It.open)*190-It.v*22)*ge,It.open+=It.v*ge,It.lid.rotation.x=xo(Ae,-.72,yo(It.open,0,1.1));let Ot=R.x-(At+It.g.position.x),hi=R.y-6.7,oi=R.z-(Ct-4.6),Xn=yo(dv(Ot,oi),-.45,.45),gi=yo(-dv(hi,pv(Ot,oi)),-.2,.26),In=Xr(6,ge);It.ball.rotation.y+=(Xn-It.ball.rotation.y)*In,It.ball.rotation.x+=(gi-It.ball.rotation.x)*In});for(let It=0;It<3;It++){let an=(qe/5.4+It/3)%1,sn=Yr(an*5)*Yr((1-an)*4)*(1-ye.wake)*(.8+1.7*an);L(G,It,At+8.6+3.2*an+.7*ni(an*9+It),9.4+9*an,Ct-3+2*an,sn,0,.25*ni(qe+It),.22*ni(qe*1.4+It*2))}G.instanceMatrix.needsUpdate=!0}let Ke=gt({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),pt={wake:0,next:9,flick:0},K=new Rt;_.add(K);let Be=["moonCat","moonShut","moonOpen","moonTail"].map(ge=>{let qe=u(ge,Ke,K);return qe.renderOrder=-9.5,qe}),[,nt,lt,wt]=Be;wt.position.set(2.7,-4,-.6);let mt=[.05,.088,4.9],Zt=[-1.925,.034,3.3];K.rotation.order="YXZ";function et(ge,qe){K.visible=Vt.uStorm.value<.3&&!Vt.uMist.value,Vt.uMoon.value=K.visible?1:0;let[Pe,Je,At]=r.mode==="title"?Zt:mt;R.set(ni(Pe)*go(Je),ni(Je),-go(Pe)*go(Je)),Vt.uSunDir.value.copy(R),K.position.copy(g.position).addScaledVector(R,300),K.rotation.set(Je,-Pe,0),K.scale.setScalar(At),pt.wake=Hs(0,pt.wake-ge),(pt.next-=ge)<0&&(pt.next=13+qi()*10,pt.wake=Hs(pt.wake,1.8));let Ct=pt.wake>0;pt.flick+=((Ct?1:0)-pt.flick)*Xr(4,ge),lt.visible=Ct,nt.visible=!Ct,wt.rotation.z=.16*pt.flick*ni(qe*2.6)}let cn=24,Ft=3.4,xt=v(Gt(e.crumbFar),gt({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),cn);function fn(ge){if(xt.visible=Vt.uWet.value===0,!xt.visible)return;let qe=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/Ft);for(let Pe=0;Pe<cn;Pe++){let Je=qe+((Pe-qe)%cn+cn)%cn,At=(Je%141+141)%141,Ct=Je*Ft,rt=ge*(.5+.3*z(At,3))+At,yt=mn(Ct)+(At%2?1:-1)*(6.4+5*z(At,1))+1.3*ni(rt),un=Yr((Cs(Ct-r.s)<72?72-Cs(Ct-r.s):0)/14)*Yr((pv(yt-g.position.x,-Ct-g.position.z)-4)/4);L(xt,Pe,yt,1.2+2.6*z(At,2)+.6*ni(rt*1.7),-Ct+1.2*go(rt*.9),(.2+.09*ni(ge*2.2+At*2))*un)}xt.instanceMatrix.needsUpdate=!0}function Sn(){if(!f()||r.stage!=="go"||!P()||r.tall)return null;let ge=Hs(r.speed,4);if(Le&&!Le.how&&!Le.jump&&!x.has(Le.q)&&je.visible){let qe=(Le.q.at-r.run)/ge;if(qe<1.7&&qe>.08&&Le.q.side*r.o>-2.4)return{kind:"jump",tb:qe}}if(U&&!U.how&&!U.held&&!x.has(U.q)&&U.n>2)return{kind:"hold"};if(ne&&!ne.how&&!ne.five&&!x.has(ne.g)){let qe=r.run-ne.g.at,Pe=-qe/ge;if(Pe<2.2&&Pe>.1&&ne.g.dir*r.o>ne.o+2.3)return{kind:"five"}}return null}function Qt(){let ge=Sn();return ge?(o.count("fed"),ge.kind==="jump"?(Le.jump=!0,o.leap(Hs(0,ge.tb-.45)),"jump"):ge.kind==="hold"?(U.held=!0,Aa(),"hold"):(ne.five=!0,x.add(ne.g),Eh(),"five")):!1}return{root:_,step(ge,qe){J(ge),xe(ge,qe),Ge(ge,qe),h(ge,qe),Ne(ge,qe),et(ge,qe),fn(qe),V(ge)},fresh(){ne=Le=U=null,Se.t=9,_t.visible=!1;for(let ge of k)ge.t=9;for(let ge of Oe)ge.open=ge.v=0;ye.wake=0,pt.wake=0,O.swell=O.wind=0,_.visible=r.place===2,r.place!==2&&(Vt.uHeave.value.set(0,0,0,0),Vt.uSunDir.value.copy(Qu),Vt.uMoon.value=0)},solids(ge){if(ne)for(let qe of[ve,De])qe.up>.3&&ge(qe.g.position.x,qe.g.position.z,qe===ve?1.28:.72,qe.g.position.y,qe.g.position.y+5.6*qe.size,He,qe,!0);if(Ie.visible&&Rl-r.run<40)for(let qe of[-5,-2.5,0,2.5,5])ge(l(Rl-1.3)+qe,a(Rl-1.3),2.2,0,3.2,null,null,!0)},whip(ge){if(!Le||Le.how&&Cs(Le.phi)>.98)return null;for(let qe=1;qe<Ze;qe++){let Pe=tt[qe-1],Je=tt[qe];if((Pe.x-ge)*(Je.x-ge)>0)continue;let At=(ge-Pe.x)/(Je.x-Pe.x||1);return{z:xo(Pe.z,Je.z,At),y:xo(Pe.y,Je.y,At)}}return null},shift(ge){for(let qe of k)qe.z+=ge;Se.z+=ge},meal:Sn,press:Qt,get five(){let ge=Sn();return ge&&ge.kind==="five"||ne&&ne.five&&r.run-ne.g.at<.8?-ne.g.dir:0},get holding(){return!!U&&U.held&&!U.how},drift(ge){return fl.forEach(qe=>{let Pe=qe.at-r.run;Pe<36&&Pe>-5&&(ge=qe.dir*1.5)}),dl.forEach(qe=>{let Pe=qe.at-r.run;Pe<32&&Pe>-4&&(ge=qe.side*1.2)}),lh.forEach(qe=>{let Pe=qe.at-r.run;Pe<30&&Pe>-4&&(ge=0)}),ge},coinAt(ge){let qe=fl.find(Je=>ge>Je.at-28&&ge<Je.at+10);if(qe)return qe.dir*3.6;let Pe=dl.find(Je=>ge>Je.at-28&&ge<Je.at+9);return Pe?-Pe.side*3.6:0},showAll(ge){for(let qe of _.children)qe.visible=ge;ge&&(_.visible=lt.visible=nt.visible=!0)},test:{get walk(){return ne},get lash(){return Le},get blow(){return U},face:ye,moon:pt,mum:ve,kid:De,tail:je,head:Ie,eyes:Oe,cat:K,lungs:O,leaves:k,puff:X,hat:_t}}}var{min:ms,max:mr,abs:hn,sin:ln,cos:Xi,exp:Da,floor:Og,atan2:Ia,PI:Ai,random:yi,hypot:kg}=Math,Pa=2*Ai,a3=dn*2+ur,gr=(n,e,t)=>n<e?e:n>t?t:n,zg=(n,e,t)=>n+(e-n)*t,La=(n,e)=>1-Da(-n*e),$o=n=>(n=gr(n,0,1),n*n*(3-2*n)),Xc=(n=0,e=0,t=0)=>new fe(n,e,t),gv=1.12;function xv({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:g,onward:m,met:f}){let x=new Rt;n.add(x),x.visible=!1;let _=gt({lump:.42,freq:.55,round:!0}),T=gt({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),d=gt({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),u=gt({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),y=gt({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),v=(q,oe,ee=x)=>{let ce=new bt(typeof q=="string"?Gt(e[q]):q,oe);return typeof q=="string"&&(ce.name=q),ce.frustumCulled=!1,ee.add(ce),ce},w=[],A=q=>(q.geometry.boundingSphere.radius+=18,w.push(q),q),S=(q=x)=>{let oe=new Rt;return q.add(oe),oe},p=new _i(1,1);p.rotateX(-Ai/2);let b=(q,oe,ee)=>{let ce=new Gi(typeof q=="string"?Gt(e[q]):q,oe,ee);return ce.frustumCulled=!1,ce.instanceMatrix.setUsage(il),x.add(ce),ce},C=Object.keys(ol),R=Math.max(4,Math.ceil(C.length/4)),P=(q,oe=1)=>{let ee=ol[q]*oe,ce=12,Qe=new _i(ee*2,ee*2,ce,ce),it=C.indexOf(q),Tt=Qe.attributes.uv;Qe.rotateX(-Ai/2);for(let rn=0;rn<Tt.count;rn++)Tt.setXY(rn,(it%4+Tt.getX(rn))/4,(R-1-Og(it/4)+Tt.getY(rn))/R);let Ve=v(Qe,jn(i,.6));return Ve.position.y=.06,Ve.renderOrder=-4,Ve},z=new Tn,L=new Zn,H=new ji(0,0,0,"YXZ"),F=Xc(),k=Xc(),M=Xc(),V=()=>r.mode==="collect",O=(q,oe)=>{let ee=ln(q*91.7+oe*47.3)*9301.7;return ee-Og(ee)},U=(q,oe,ee,ce,Qe,it,Tt=it,Ve=it,rn=0,wn=0,En=0)=>q.setMatrixAt(oe,z.compose(k.set(ee,ce,Qe),L.setFromEuler(H.set(rn,wn,En)),F.set(it,Tt,Ve))),J=q=>q.lane&&dt.on?al(q.at,q.lane):l(q.at),le=q=>!q.lane||q.lane===dt.lane,Z=()=>r.mode!=="title",Y=()=>r.tall&&r.car!=="dino",de=(q,oe)=>{let ee=q.filter(le);return r.back?ee.findLast(ce=>ce.at<r.run+oe):ee.find(ce=>r.run<ce.at+oe)},ve=q=>q.reduce((oe,ee)=>!oe||hn(ee.at-r.run)<hn(oe.at-r.run)?ee:oe,null),De=()=>mr(r.speed,4),ne=q=>Z()&&hn(q-r.run)<c(),Xe=60,pe=b("woolTuft",_,Xe),_e=Array.from({length:Xe},()=>({t:9,life:1}));function j(q,oe,ee,ce,Qe,it,Tt=0){for(let Ve of _e){if(!q)break;if(Ve.t<Ve.life)continue;q--;let rn=yi()*Pa;Object.assign(Ve,{t:0,life:1.3+yi()*1,x:oe+(yi()-.5)*Qe,y:ee+(yi()-.5)*Qe*.5,z:ce+(yi()-.5)*Qe,vx:Xi(rn)*it,vy:it*(.3+yi()*.7),vz:ln(rn)*it+Tt,r:yi()*6,w:(yi()-.5)*7,k:.5+yi()*.55})}}function xe(q){let oe=0;for(let ee of _e)ee.t+=q,!(ee.t>=ee.life)&&(ee.vy-=5*q,ee.vx*=Da(-.9*q),ee.x+=ee.vx*q,ee.y=mr(.15,ee.y+ee.vy*q),ee.z+=ee.vz*q,ee.r+=ee.w*q,U(pe,oe++,ee.x,ee.y,ee.z,ee.k*ms(1,ee.t*8,(ee.life-ee.t)*4,mr(0,kg(ee.x-g.position.x,ee.z-g.position.z)-1.5)/4),void 0,void 0,ee.r,ee.r*.7,ee.r*.4));pe.count=oe,pe.visible=oe>0,pe.instanceMatrix.needsUpdate=!0}let He=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([q,oe])=>Object.assign(b(q,_,oe),{name:"sheep"})),tt=b(p,jn(t,.62),60),me=[0,0,0,0],je=0;tt.renderOrder=-3;let Ze=(q,oe,ee,ce,{pitch:Qe=0,k:it=1,squash:Tt=0,fine:Ve=!1,top:rn=0}={})=>{let wn=kg(q-g.position.x,ee-g.position.z),En=Ve?0:wn<36?1:wn<105?2:3,Mt=He[En];if(me[En]<Mt.instanceMatrix.count&&U(Mt,me[En]++,q,oe,ee,it*(1+Tt*.5),it*(1-Tt),it*(1+Tt*.5),Qe,ce),rn||je>=60||wn>170)return;let Xt=mr(0,oe)/Nn[1]*.7,Mn=(2.5+oe*.12)*it;U(tt,je++,q-Nn[0]*Xt,.05,ee-Nn[2]*Xt,Mn,1,Mn)},Et=19,ke={said:0,next:0,moo:8};function Le(q,oe){ke.next-=q,ke.moo-=q,ke.moo<0&&Z()&&(ke.moo=14+yi()*14,Gc(.9+yi()*.25,.35+yi()*.3));let ee=Z()?r.run:r.s,ce=Z()&&!r.back?24:150,Qe=Math.ceil((ee-(r.back?280:ce))/Et),it=Og((ee+(r.back?24:Z()?285:60))/Et);for(let Tt=Qe;Tt<=it&&Tt<Qe+24;Tt++){let Ve=Tt*Et+6*O(Tt,1),rn=dt.on?Kn(Ve):0,wn=rn?Tt%2?1:-1:0,En=wn&&rn<26?wn:O(Tt,2)<.5?-1:1,Mt=wn*rn+En*(10.3+.7*O(Tt,3));if(O(Tt,5)<.22||m0(Ve,Mt)||Z()&&Ve>a3-20)continue;let Xt=ri(Ve)+Mt,Mn=Z()?a(Ve):-Ve,An=Ve-ee,ze=hn(An)<24&&(!wn||wn===dt.lane||!dt.lane),$n=ze?$o((24-hn(An))/8):0,Dn=oe*8.5+Tt*2,Li=hn(ln(Dn))*$n*.95,Ji=Ia(-(l(r.run)+r.o-Xt),-(-r.s-Mn)),Gs=O(Tt,4)*Pa;Ze(Xt,Li,Mn,Gs+Ia(ln(Ji-Gs),Xi(Ji-Gs))*$n,{k:1.08,pitch:.16*Xi(Dn)*$n,squash:.1*$n*(hn(ln(Dn))<.25?1:-.4)}),ze&&ke.said!==Tt&&ke.next<0&&An<16&&Z()&&(ke.said=Tt,ke.next=6+yi()*6,Zs(.9+.35*O(Tt,6),.5))}}let We=A(v("welcome",T)),Ge=P("welcome"),X=A(v("signpost",T)),ht=P("signpost",1.25);X.scale.setScalar(1.25);function Dt(q){if(We.visible=Ge.visible=ne(Gr),We.visible){let oe=ri(Gr),ee=a(Gr),ce=$o((26-hn(Gr-r.run))/10);We.position.set(oe,0,ee),Ge.position.set(oe,.06,ee),[[-4.6,.5],[5.2,-.4]].forEach(([Qe,it],Tt)=>{let Ve=q*8+Tt*1.7;Ze(oe+Qe,11.46+hn(ln(Ve))*.6*ce,ee,Ai+it,{k:.95,pitch:.12*Xi(Ve)*ce,top:1})})}X.visible=ht.visible=ne(ml),X.visible&&(X.position.set(ri(ml),0,a(ml)),ht.position.set(ri(ml),.06,a(ml)))}let _t=["shed","shedFar","shedDot"].map(q=>{let oe=A(v(q,T));return oe.scale.setScalar(gv),oe}),Se=P("shed",gv),h={cut:!1,done:!1};function ye(q){let oe=as-r.run,ee=ne(as),ce=hn(oe)<62?0:hn(oe)<150?1:2;_t.forEach((Qe,it)=>{Qe.visible=ee&&it===ce,Qe.position.set(ri(as),0,a(as))}),Se.visible=ee,Se.position.set(ri(as),.06,a(as)),!(!ee||!m())&&(!h.cut&&oe<11&&oe>0&&(h.cut=!0,Rg()),h.cut&&!h.done&&oe>-8&&yi()<q*26&&j(1,l(r.run)+r.o+(yi()-.5)*3,1.2+yi()*2.4,a(r.run+2),1,2.4),!h.done&&oe<.5&&oe>-20&&(h.done=!0,Y()||(o.wool(!0),o.party(1.5),o.count("woolly")),j(24,l(r.run)+r.o,2,a(r.run),2.6,4.4,-r.speed*.6),Zs(.75,1)))}let Ie=8,D=1.15,I=null,te=0;function Ae(q,oe){let ee=Z()?de(gl,26)||ve(gl):null;if(!ee||!dt.on||hn(ee.at-r.run)>c()){I=null;return}(!I||I.q!==ee)&&(I={q:ee,how:null,wait:0,said:!1,crew:Array.from({length:Ie},(Ve,rn)=>({i:rn,run:ee.at-11+rn*3.1,o:-10.6-2.4*O(rn,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let ce=le(ee)&&dt.lane&&m()&&!f.has(ee),Qe=ee.at-r.run;ce&&Qe<74&&!I.said&&(I.said=!0,Zs(.8,.9),Zs(1.1,.7,.25)),ce&&!I.how&&(!V()&&Qe<30?Re():r.speed<1.2&&Qe<22&&(I.wait+=q,I.wait>3.2&&(I.how="shoo",f.add(ee),Rh(),o.count("shoo")))),I.how==="leap"&&Qe<-16&&f.add(ee),ce&&(o.mateHead(M),I.top=ms(I.top??9,M.y));let it=r.tall?7.6:gr(((I.top??3)+1.3)/.88,5,7.6),Tt=ms(-6.3,r.o-5.2);for(let Ve of I.crew){let rn=J(ee)-ri(ee.at),wn=()=>ri(Ve.run)+ee.lane*Kn(Ve.run)+Ve.o,En=a(Ve.run),Mt=Ve.o,Xt=5.2,Mn=0,An=0,ze=Ai/2*.2*(Ve.i%3-1),$n=0;if(Ve.t>=0){Ve.t+=q/D;let Dn=ms(1,Ve.t);Dn<.62&&(Ve.mid+=gr(r.o-Ve.mid,-8*q,8*q),Ve.to=2*Ve.mid-Ve.from),Ve.o=zg(Ve.from,Ve.to,Dn),Ve.y=it*4*Dn*(1-Dn),Mn=.75*(.5-Dn),ze=-Ai/2,An=-.1,!Ve.paid&&Dn>.5&&(Ve.paid=!0,Ve.i%2&&o.treat(M.set(wn(),Ve.y,En),1)),Dn>=1&&(Ve.t=-1,Ve.y=0,Ve.done=!0,Ve.land=0,is())}else{if(I.how==="leap"&&!Ve.done){Mt=Tt,Xt=13;let Li=ce&&Ve.run-r.run<De()*D*.5+3.6&&Ve.run>r.run-3;Li&&r.o-Ve.o<4.4?Ve.done=Ve.stay=!0:Li&&(Ve.t=0,Ve.from=Ve.o,Ve.mid=r.o,Ve.to=2*r.o-Ve.o,El(),Zs(.9+Ve.i*.07,.6),o.count("leaps"))}else I.how==="shoo"?(Mt=9.2+2*O(Ve.i,2),Xt=6):Ve.stay?(Mt=ms(Ve.o,Tt-.4),Xt=13):Ve.done?(Mt=mr(Ve.o,8.4+2*O(Ve.i,2)),Xt=3):ce&&Qe<66&&(Mt=(Ve.i%3-1)*2.7+.8*O(Ve.i,3));let Dn=gr((Mt-Ve.o)*6,-Xt,Xt);Ve.o+=Dn*q,$n=ms(1,hn(Dn)/2),$n>.2?ze=Dn>0?-Ai/2:Ai/2:Ve.done?ze=-Ai/2+1.2*O(Ve.i,4):ze=Ai+.5*ln(Ve.i*2),Ve.y=hn(ln(oe*11+Ve.i))*.42*$n,Mn=.1*ln(oe*11+Ve.i)*$n,Ve.land=(Ve.land??9)+q,Ve.land<.5&&(An=.22*Da(-Ve.land*8)*Xi(Ve.land*24))}{let Dn=Ve.run-r.run,Li=Ve.o-r.o;if(ee.lane===dt.lane&&Dn>-r.reach[1]-.6&&Dn<r.reach[0]+.8&&Ve.y<(I.top??3)+.5&&hn(Li)<1.95){let Ji=(Li<0?-1.95:1.95)-Li;Ve.o+=Ji,Ve.t>=0&&(Ve.from+=Ji,Ve.to+=Ji,Ve.mid+=Ji)}}Ve.yaw+=Ia(ln(ze-Ve.yaw),Xi(ze-Ve.yaw))*La(12,q),Ze(wn(),Ve.y,En,Ve.yaw,{pitch:Mn,squash:An,fine:Ve.t>=0||hn(Ve.run-r.run)<9&&I.how==="leap",k:1.12})}}let he=q=>{q.t>=0||(q.land=0),Zs(1.2,.5)},Re=()=>{I.how="leap",wg(),o.party(.9),o.count("whistle")},Oe=[0,1].map(()=>{let q=S(),oe=S(q),ee=v("rooLegs",_,oe),ce=v("rooTail",_,oe);v("rooBody",_,oe),ee.position.set(0,1.1,.18),ce.position.set(0,.95,.62),q.rotation.order="YXZ";let Qe=v(p,jn(t,.66));return Qe.renderOrder=-3,{g:q,body:oe,legs:ee,tail:ce,sh:Qe,q:null}}),G=.56,Ne=[],Ke=(q,oe)=>{q.how==="over"||q.how==="away"||(q.how="over",q.hop=.02,q.dir=q.g.position.x<oe?-1:1)},pt=()=>{Ne=jy.filter(()=>yi()<.38).map(q=>({...q,side:yi()<.5?-1:1,early:1.75+yi()*.75,stops:yi()<.4}))};function K(q,oe){let ee=Z()?Ne.filter(ce=>dt.on&&hn(ce.at-r.run)<c()&&(ce.at>r.run-40||r.back)).sort((ce,Qe)=>hn(ce.at-r.run)-hn(Qe.at-r.run)).slice(0,2):[];for(let ce of Oe)if(!ee.includes(ce.q)){let Qe=ee.find(it=>!Oe.some(Tt=>Tt.q===it));ce.q=null,Qe&&Object.assign(ce,{q:Qe,o:Qe.side*11.4,y:0,k:0,how:null,wait:0,yaw:-Qe.side*.6,hop:0,land:9,calm:0})}for(let ce of Oe){if(ce.g.visible=ce.sh.visible=!!ce.q,!ce.q)continue;let Qe=ce.q,it=Qe.at-r.run,Tt=it/De(),Ve=le(Qe)&&m()&&!f.has(Qe)&&(Qe.lane?!!dt.lane:!0),rn=0,wn=.95,En=-Qe.side*.6+.3*ln(oe*.7);Ve&&!ce.how&&Tt<Qe.early&&it>3&&(ce.how="go",ps()),Ve&&ce.how==="go"&&Qe.stops&&!ce.stopped&&hn(ce.o)<1.4&&ce.hop===0&&it>2&&(ce.stopped=!0,ce.how="stare"),ce.how==="stare"&&(ce.wait+=q,(ce.wait>1.5||it<-4)&&(ce.how="go")),ce.how&&(ce.calm-=q,it<-10&&f.add(Qe)),ce.how==="go"?rn=6.4:ce.how==="away"?(rn=8.6,wn=1.7):ce.how==="over"&&(rn=9.5,wn=4.2);let Mt=ce.dir||-Qe.side,Xt=ce.o*Mt>13.5;if(rn&&!Xt){let Gs=ce.how==="over"?.95:ce.how==="away"?.72:G;ce.hop+=q/Gs,ce.o+=Mt*rn*q,ce.y=wn*4*ce.hop*(1-ce.hop),En=Mt>0?-Ai/2:Ai/2,ce.hop>=1&&(ce.hop=0,ce.y=0,ce.land=0,hn(it)<40&&El(),ce.how!=="go"&&(ce.how="away"))}else ce.hop>0?(ce.hop=ms(1,ce.hop+q/G),ce.y=wn*4*ce.hop*(1-ce.hop),ce.hop>=1&&(ce.hop=0,ce.land=0)):(ce.y=0,ce.how==="stare"?En=Ai:Xt&&(En=Mt>0?-2.4:2.4));let Mn=ce.o-r.o;Ve&&ce.how&&ce.how!=="away"&&ce.how!=="over"&&!r.tall&&ce.y<2&&it>.5&&it<4.4&&hn(Mn)<1.95?(f.add(Qe),ce.how="over",ce.hop=.02,ce.dir=Mn<0?-1:1,o.bump(),o.spill(),dr(.4),o.count("roo")):Ve&&ce.how&&it<.4&&(f.add(Qe),o.count("rooPast")),ce.land+=q,ce.yaw+=Ia(ln(En-ce.yaw),Xi(En-ce.yaw))*La(10,q);let An=ce.hop,ze=An>0?ln(An*Ai):0,$n=.16*Da(-ce.land*7)*Xi(ce.land*22),Dn=J(Qe)+ce.o,Li=a(Qe.at);ce.g.position.set(Dn,ce.y,Li),ce.g.rotation.y=ce.yaw,ce.g.scale.set(1+$n*.5,1-$n,1+$n*.5),ce.body.rotation.x=-.42*ze+.03*ln(oe*1.7),ce.legs.rotation.x=An>0?(An<.6?-1*ln(An/.6*Ai*.5):zg(-1,.45,(An-.6)/.4))+.42*ze:0,ce.tail.rotation.x=An>0?-.45*ze+.42*ze:0;let Ji=ce.y/Nn[1]*.7;ce.sh.position.set(Dn-Nn[0]*Ji,.06,Li-Nn[2]*Ji),ce.sh.scale.set(2.9+ce.y*.2,1,2.9+ce.y*.2)}}let Be=()=>dt.lane||1,nt=[],lt=["bale","baleFar"].map(q=>{let oe=Gt(e[q]);return oe.computeBoundingBox(),nt.push(oe.boundingBox.max.y),b(oe,T,3)}),wt=[0,1,2].map(q=>({k:q*.37,n:q,land:9})),mt=!1;function Zt(q,oe){let ee=ne(Ho)&&dt.on,ce=Ho-r.run,Qe=hn(ce)>60?1:0;lt.forEach((it,Tt)=>{it.visible=ee&&Tt===Qe}),ee&&(wt.forEach((it,Tt)=>{let Ve=Ho+(Tt-1)*3.9,rn=Be()*(Kn(Ve)+8.5),wn=ri(Ve)+rn,En=a(Ve),Mt=2.6+.7*O(it.n,2);it.k+=q/(.92+.1*Mt),it.land+=q,it.k>=1&&(it.k-=1,it.n++,it.land=0,hn(ce)<26&&!Tt&&ps());let Xt=Da(-it.land*7),Mn=nt[0]*(1-.26*Xt*Xi(it.land*16))-.06+Mt*4*it.k*(1-it.k),An=it.n%2?Pa*$o((it.k-.12)/.76):0,ze=Be()*.9+.7*ln(it.n*2.1+Tt),$n=.95;U(lt[Qe],Tt,wn,0,En,1.05*(1+.1*Xt),1-.26*Xt*Xi(it.land*16),1.05*(1+.1*Xt),0,.5+Tt*.4);let Dn=An+.1*ln(it.k*Pa),Li=$n*ln(Dn);Ze(wn-Li*ln(ze),Mn+$n-$n*Xi(Dn),En-Li*Xi(ze),ze,{pitch:Dn,squash:it.land<.4?.22*Xt*Xi(it.land*22):0,k:1}),U(tt,je++,wn,.05,En,3.1,1,3.1)}),lt[Qe].instanceMatrix.needsUpdate=!0,!mt&&m()&&ce<3&&(mt=!0,o.treat(M.set(J({at:Ho,lane:dt.lane})+Be()*8,4.5,a(Ho)),2),o.party(1.1),Zs(1.15,.8),dr(.3),o.count("bales")))}let et=S(),cn=["cow","cowFar","cowDot"].map(q=>v(q,_,et)),Ft=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([q,oe,ee],ce)=>["balloons","bunchFar"].map(Qe=>{let it=v(Qe,_,et);return it.position.set(q,2.2,oe-.5),it.scale.setScalar(1.75),it.rotation.y=ee,it.i=ce,it.far=Qe==="bunchFar",it})),xt=0;et.rotation.order="YXZ";function fn(q){let oe=Ic-r.run;if(!(et.visible=ne(Ic)&&dt.on&&!!dt.lane))return;let ce=ri(Ic)+dt.lane*Kn(Ic)-7.4-gr(oe,-40,110)*.1+.9*ln(q*.37),Qe=5.6+.6*ln(q*.8),it=a(Ic),Tt=hn(oe)<26?0:hn(oe)<80?1:2;cn.forEach((Ve,rn)=>{Ve.visible=rn===Tt}),et.position.set(ce,Qe,it),et.rotation.set(.1*ln(q*.9),-1.15+.25*ln(q*.31),.13*ln(q*.7));for(let Ve of Ft)Ve.visible=Ve.far===hn(oe)>34,Ve.rotation.z=.06*ln(q*1.3+Ve.i*2)-.08*ln(q*.7);U(tt,je++,ce-Nn[0]*4,.05,it-Nn[2]*4,4.6,1,4.6),m()&&oe<48&&xt<1&&(xt=1,Gc(.85,.8)),m()&&oe<5&&xt<2&&(xt=2,Gc(1.2,.9),o.treat(M.set(ce,Qe+.6,it),3),o.party(1.1),o.count("daisy"))}let Sn=S(),Qt=["","Far"],ge=Qt.map(q=>v("tractor"+q,_,Sn)),qe=S(Sn),Pe=Qt.map(q=>v("cart"+q,_,qe)),Je=S(Sn),At=Qt.map(q=>v("farmer"+q,_,Je)),Ct=1.28;Sn.rotation.order="YXZ",qe.position.set(0,0,Ct);for(let q of Pe)q.position.z=-Ct;Je.position.set(0,.98,.62);let rt=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([q,oe,ee,ce])=>{let Qe=v("wheel",_,Sn);return Qe.position.set(q,oe,ee),Qe.scale.setScalar(ce),Qe.k=ce,Qe}).concat([-.9,.9].map(q=>{let oe=v("wheel",_,qe);return oe.position.set(q,.46,2.45-Ct),oe.scale.setScalar(.88),oe.k=.88,oe})),yt={run:Sa.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function un(q,oe){let ee=yt,ce=ee.run-r.run;if(!(Sn.visible=ne(ee.run)&&dt.on&&!!dt.lane))return;let it=m()&&r.stage==="go"&&ce<34&&ce>-6&&ee.run<Sa.to-.3,Tt=it?gr(r.speed+(9.5-ce)*.9,ce>14?3.5:0,19):0;Tt=ms(Tt,(Sa.to-ee.run)*1.3),ee.v+=(Tt-ee.v)*La(Tt>ee.v?2.2:4,q),ee.run+=mr(0,ee.v)*q,ee.rear+=q;let Ve=An=>ri(An)+dt.lane*(Kn(An)+Sa.off+.35*ln(An*.16)),rn=Ve(ee.run),wn=Ia(-(Ve(ee.run+1.5)-Ve(ee.run-1.5)),3),En=ms(1,ee.v/9),Mt=ee.rear<1.3?.42*ln(ms(1,ee.rear/1.3)*Ai):0,Xt=hn(ce)<34?0:1,Mn=hn(ln(oe*13))*.05*En+(ee.v<1&&hn(ce)<30?.12*hn(ln(oe*6)):0);Sn.position.set(rn,.8*(1-Xi(Mt))+.03*En*ln(oe*29)-.02,a(ee.run)),Sn.rotation.set(Mt,wn,.03*En*ln(oe*11)),qe.rotation.x=-Mt+.02*En*ln(oe*9),qe.rotation.y=.5*(Ia(-(Ve(ee.run-1.4)-Ve(ee.run-4.4)),3)-wn),Je.position.y=.98+Mn,Je.rotation.y=ee.v<1&&hn(ce)<30?.3*ln(oe*1.4):0;for(let An of[ge,Pe,At])An.forEach((ze,$n)=>{ze.visible=$n===Xt});ee.roll-=ee.v*q;for(let An of rt)An.visible=!Xt,An.rotation.x=ee.roll/(.52*An.k);for(let[An,ze]of[[0,4],[2.5,3.2]])U(tt,je++,rn-Nn[0]*.6+ln(wn)*An,.05,a(ee.run)-Nn[2]*.6+Xi(wn)*An,ze,1,ze*1.1);ee.v>1&&hn(ce)<45&&(ee.beat+=q*(5+ee.v*.35),ee.beat>=1&&(ee.beat-=1,ee.n=(ee.n||0)+1,yg(ee.n),ee.n%4===0&&o.puffs(M.set(rn,0,a(ee.run)+1),1))),it&&(!ee.met&&ce<20&&(ee.met=!0,M0(),Zs(1.1,.7,.5),o.count("tractor")),ee.met&&!V()&&ee.rear>9&&ee.run>(Sa.from+Sa.to)/2&&!ee.tooted&&qt(),(ee.next-=q)<0&&ce<15&&ee.left>0&&ee.v>3&&(ee.left--,ee.next=.95,o.treat(M.set(rn+ln(wn)*2.4,1.7,a(ee.run)+2.4),1),Vc(),o.count("spill2")))}let qt=()=>{yt.tooted=!0,yt.rear=0,M0(),Zs(1.3,.8,.4),o.party(1.2),o.treat(M.set(l(yt.run),2.6,a(yt.run)),2),o.count("wheelie")},gn=()=>Oe.find(q=>q.q&&le(q.q)&&m()&&!f.has(q.q)&&(q.how==="go"||q.how==="stare")&&q.q.at-r.run>3&&(q.q.at-r.run)/De()<1.9&&hn(q.o)<6),It=S(),an=["bigBody","bigBodyFar"].map(q=>v(q,d,It)),sn=S(It),Ot=[v("bigHead",d,sn),v("bigEyes",_,sn),v("bigLids",d,sn),v("bigHeadFar",d,sn)],hi=v("bigTail",d,It),oi=P("bigBody");sn.position.set(-10.8,14.6,1.6),hi.position.set(9,14,0),sn.rotation.order="YXZ";let Xn={shake:9,said:!1,tickle:!1};function gi(q,oe){let ee=Ui.at-r.run,ce=dt.on&&ne(Ui.at);if(It.visible=oi.visible=ce,!ce)return;let Qe=J(Ui),it=a(Ui.at),Tt=le(Ui)&&dt.lane&&m()&&!f.has(Ui),Ve=$o((26-hn(ee))/14)*(dt.lane===1?1:0);Xn.shake+=q;let rn=Da(-Xn.shake*1.4)*ln(Xn.shake*17);It.position.set(Qe,0,it),It.rotation.z=.022*rn,It.scale.set(1,1+.008*ln(oe*1.2)+.02*rn,1),oi.position.set(Qe,.06,it),an.forEach(($n,Dn)=>{$n.visible=hn(ee)>95==!!Dn}),Ot[0].visible=hn(ee)<=95,Ot[3].visible=!Ot[0].visible,Tt&&ee<62&&!Xn.said&&(Xn.said=!0,Zs(.42,1)),o.mateHead(M);let wn=M.x-(Qe-10.8),En=M.y-14.6,Mt=M.z-(it+1.6),Xt=gr(Ia(wn,hn(Mt)+6),-.85,1),Mn=gr(-Ia(En,kg(wn,Mt)),-.2,.62),An=La(3.5,q);sn.rotation.y+=((ee>-4?Xt:.2)-sn.rotation.y)*An,sn.rotation.x+=((ee>-4?Mn*zg(.5,1,Ve):0)-sn.rotation.x)*An,sn.rotation.z=.05*ln(oe*1.1)+.05*rn;let ze=ln(oe*.8)>.985||Xn.shake<.9;if(Ot[1].visible=!ze,Ot[2].visible=ze,hi.rotation.z=(.1+.32*Da(-Xn.shake*.6))*ln(oe*(Xn.shake<4?11:3)),Tt&&ee<.4){f.add(Ui);let $n=Xn.tickle||!V();Xn.shake=$n?0:2,$n?(o.treat(M.set(l(r.run)+r.o,6.6,a(r.run)-1),4),o.party(1.6),dr(),Zs(.5,1,.35),j(14,l(r.run)+r.o,6.6,a(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(Zs(.42,.8),o.count("under"))}}let In=14.6,N=15,se=8.75,Ce=.42,ae=6.4,Te=v("swing",u),Ue=v("bigRotor",u),Ut=v("dish",u),vt=P("swing"),Pt=v(p,jn(t,.7));Ue.rotation.order="YXZ",Pt.renderOrder=-3;let B=[55,115,180,245,305],ue=b(s.coin,y,B.length),re={q:null,a:0,t:-1,got:0},Ee=Xc();function ot(q,oe){let ee=Z()?de(ba,60)||ve(ba):null,ce=!!ee&&dt.on&&hn(ee.at-r.run)<c();for(let $n of[Te,Ue,Ut,vt,Pt,ue])$n.visible=ce;if(!ce){re.q=null,r.fly=null;return}re.q!==ee&&(re={q:ee,a:dt.lane?0:1,t:-1,got:0});let Qe=J(ee),it=a(ee.at),Tt=Tr(ee.at,ee.lane*Kn(ee.at)),Ve=ee.at-r.run,rn=Ye(ee),wn=null;if(re.t>=0){let $n=re.a;re.t+=q;let Dn=ms(1,re.t/ae);for(re.a=Pa*(Dn-.85*ln(Pa*Dn)/Pa),$n<.35&&re.a>=.35&&Xo(),$n<Ai&&re.a>=Ai&&(qo(),o.party(1.6));re.got<B.length&&re.a>B[re.got]*Ai/180;){let Li=B[re.got++]*Ai/180;o.treat(M.set(Qe,Tt+N-(In-4.6)*Xi(Li),it-(In-4.6)*ln(Li)),1)}Dn>=1&&(re.t=-1,re.a=0,re.done=!0,f.add(ee),is(),o.count("ride"))}else rn?(re.a+=(.035*ln(oe*1.4)*$o((hn(Ve)-9)/6)-re.a)*La(2.5,q),Ve<.14&&Ve>-2&&hn(re.a)<.05&&(re.t=0,Ml(),o.party(1.2))):dt.lane!==ee.lane?re.a=(re.a+q*.45)%Pa:(Ve<-5.5||Ve>9||!re.done)&&(re.a+=(Ai-re.a)*La(1.8,q));let En=re.a,Mt=Qe,Xt=Tt+N-In*Xi(En),Mn=it-In*ln(En);Te.position.set(Qe-se,Tt,it),Te.rotation.y=Ai/2,Ue.position.set(Qe-se+6,Tt+N,it),Ue.rotation.set(0,Ai/2,Ai+En),Ut.position.set(Mt,Xt,Mn);let An=Math.min(1.16,(mr(...r.reach)-.1)/2.5);Ut.scale.set(An,1,An),Ut.rotation.set(.04*ln(oe*2.3),En,.05*ln(oe*1.7)*(re.t>=0?1:.3)),vt.position.set(Qe-se,.06,it);let ze=Xt-Tt-.4;Pt.position.set(Mt-Nn[0]*ze*.35,.07,Mn-Nn[2]*ze*.35),Pt.scale.set(7.2+ze*.05,1,7.2+ze*.05),ue.visible=!f.has(ee)&&dt.lane===ee.lane&&!Y(),B.forEach(($n,Dn)=>{let Li=$n*Ai/180,Ji=Dn<re.got;U(ue,Dn,Qe,Tt+N-(In-4.6)*Xi(Li),it-(In-4.6)*ln(Li),Ji?0:1.1,void 0,void 0,0,oe*2+Dn)}),ue.instanceMatrix.needsUpdate=!0,le(ee)&&dt.lane&&(re.t>=0||re.done||rn)&&hn(Ve)<6&&(wn={y:re.t>=0?In*(1-Xi(En))+Ce:Ce*$o((4.9-hn(Ve))/1.3),z:re.t>=0?-In*ln(En):0,on:re.t>=0,flat:re.t>=0?1:$o((4.9-hn(Ve))/1.3),lean:Ee.set(0,1,0).applyQuaternion(Ut.quaternion)}),r.fly=wn}let Ye=q=>le(q)&&!!dt.lane&&m()&&!Y()&&!f.has(q)&&r.stage==="go",at=S(),Nt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([q,oe,ee])=>{let ce=v("curl",gt({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),at);return ce.position.set(q,oe,0),ce.scale.setScalar(ee),ce}),Fe=v(p,jn(t,.7));Fe.renderOrder=-3,Fe.position.y=.07;let ie=v(s.hatBush,_),Ht={t:9},ut=null,kt=0;function en(q,oe){if(ie.visible=Ht.t<2,ie.visible){let Tt=Ht.t+=q,Ve=ms(1,Tt/1.7);ie.position.set(Ht.x+Ht.s*4.5*Ve,Ht.y+5.5*Tt-2.2*Tt*Tt,Ht.z+(4+9*Tt)*Tt),ie.rotation.set(Tt*5,Tt*7,Tt*3),ie.scale.setScalar(ms(1,(2-Tt)*4))}let ee=o.sky().wind||0,ce=Z()&&dt.on&&dt.lane?de(ig,24):null,Qe=ce&&hn(ce.at-r.run)<100?ut&&ut.q===ce?ut:ut={q:ce,big:0,n:0,how:null,held:!1,lock:null,t:0}:ut=null,it=ee*(.42+.2*ln(oe*1.3)+.12*ln(oe*3.1))-.05*ln(oe*.9);if(at.visible=Fe.visible=!1,Qe){let Tt=(ce.at-r.run)/De();if(m()&&!Qe.how&&!f.has(ce)){if(Tt<3.6&&Qe.n<1&&(Qe.n=1,Qe.big=.55,C0(.5,2.6)),Tt<1.6&&Qe.n===1&&(Qe.n=2,Qe.big=1.7,Qe.t=0,Qe.lock=gr(r.o+r.vo*.15,-6,6),C0(1,2)),Qe.n===2&&Tt<.02){f.add(ce),o.mateHead(M);let rn=hn(r.o-Qe.lock)<2.9;o.woolly()&&(o.wool(!1),j(46,l(r.run)+r.o,2,a(r.run),3.2,4.6,9),Vc(),o.count("fleeced")),Qe.how=Y()?"pass":Qe.held?"held":rn?"blown":"miss",Qe.how==="held"?(o.treat(M.setY(M.y+.8),3),o.party(1.2),dr(),o.count("held")):Qe.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),po(),r.hat&&(ie.geometry=s[r.hat],Object.assign(Ht,{t:0,x:M.x,y:M.y,z:M.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else Qe.how||(Qe.n=0,Qe.big=0);if(Qe.n===2){Qe.t+=q,Qe.big=1.7*Da(-mr(0,Qe.t-1.7)*2.2),Qe.t<2.2&&yi()<q*14&&j(1,l(r.run+20+yi()*20)+(yi()-.5)*22,1+yi()*4,a(r.run+24+yi()*14),1,1.2,26+yi()*10);let rn=Qe.how?Qe.d0=(Qe.d0??0)-q*34:Tt*(De()+22);at.visible=Fe.visible=rn>-22&&rn<60;let wn=r.run+rn,En=ms(1,Qe.t*5);at.position.set(l(wn)+Qe.lock,1.75+.15*ln(oe*17),a(wn)),at.scale.setScalar(1.3*En),Nt.forEach((Mt,Xt)=>{Mt.rotation.z=-oe*(9+Xt*2)+Xt}),Fe.position.x=at.position.x,Fe.position.z=at.position.z,Fe.scale.set(5*En,1,3.4*En),yi()<q*20&&j(1,at.position.x,1.6,at.position.z,3,2,18)}it=mr(it,Qe.big*(1+.12*ln(oe*11)))}kt+=(it-kt)*La(it>kt?5:2.2,q),Vt.uHeave.value.set(0,0,0,kt),o.mills(gr(mr(ee*.7,kt*.8),0,1.4)),Wc(Z()?gr(ee*.6+(Qe?Qe.big*.35:0),0,1):0)}let fi=null;function ai(){let q=Qy.find(oe=>r.run>oe+2&&r.run<oe+7);q&&q!==fi&&dt.lane===-1&&m()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(fi=q,o.hop(4.4),ps(),o.party(.7),o.count("hop"))}function On(){if(!m()||r.stage!=="go"||!V())return null;if(I&&!I.how&&le(I.q)&&dt.lane&&!f.has(I.q)){let q=I.q.at-r.run;if(q<44&&q>8)return{kind:"whistle"}}if(yt.met&&!yt.tooted&&yt.v>3&&hn(yt.run-r.run)<16)return{kind:"toot"};if(gn())return{kind:"horn"};if(!Xn.tickle&&le(Ui)&&dt.lane&&!f.has(Ui)){let q=(Ui.at-r.run)/De();if(q<1.9&&q>.1)return{kind:"tickle",tb:q}}return ut&&!ut.how&&!ut.held&&ut.n>0&&!Y()&&!f.has(ut.q)?{kind:"hold"}:null}function $t(){let q=On();if(!q)return!1;if(o.count("fed"),q.kind==="whistle")Re();else if(q.kind==="toot")Rh(),qt();else if(q.kind==="horn"){let oe=gn();f.add(oe.q),oe.how="over",oe.hop=mr(oe.hop,.02),oe.dir=oe.o-r.o<0?-1:1,Rh(),o.party(1),o.treat(M.set(J(oe.q)+oe.o,2.4,a(oe.q.at)),2),o.count("toot")}else q.kind==="tickle"?(Xn.tickle=!0,o.leap(mr(.1,q.tb))):(ut.held=!0,Aa());return q.kind}let xn=()=>re.t>=0,Yn={on:!1,p:Xc(),l:Xc()};return{root:x,meal:On,press:$t,lead:ot,step(q,oe){me.fill(0),je=0,Dt(oe),ye(q),Ae(q,oe),K(q,oe),Zt(q,oe),fn(oe),un(q,oe),gi(q,oe),en(q,oe),ai(),Le(q,oe),xe(q),He.forEach((ee,ce)=>{ee.count=me[ce],ee.visible=me[ce]>0,ee.instanceMatrix.needsUpdate=!0}),tt.count=je,tt.visible=je>0,tt.instanceMatrix.needsUpdate=!0},fresh(){x.visible=r.place===3,I=ut=fi=null,pt();for(let q of Oe)q.q=null;mt=!1,xt=0,yt={run:Sa.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},Xn={shake:9,said:!1,tickle:!1},re={q:null,a:0,t:-1,got:0},h={cut:!1,done:!1},Ht.t=9,ie.visible=!1,kt=0,r.fly=null,o.wool(!1);for(let q of _e)q.t=9;r.place===3?Vt.uHeave.value.set(0,0,0,0):Wc(0)},solids(q){if(I)for(let oe of I.crew)q(ri(oe.run)+I.q.lane*Kn(oe.run)+oe.o,a(oe.run),.8,oe.y,oe.y+1.62,he,oe);for(let oe of Oe)oe.q&&q(oe.g.position.x,oe.g.position.z,.72,oe.y,oe.y+3.3,Ke,oe,!0);if(Sn.visible){let{x:oe,z:ee}=Sn.position,ce=Sn.rotation.y;q(oe,ee,1.35,0,3.4,null,null,!0),q(oe+ln(ce)*2.6,ee+Xi(ce)*2.6,1.15,0,2.6,null,null,!0)}},shift(q){for(let oe of _e)oe.z+=q;Ht.z+=q},five:0,get holding(){return!!ut&&ut.held&&!ut.how},get tied(){return xn()||!!re.q&&Ye(re.q)&&hn(re.q.at-r.run)<9},speed(q){if(xn())return 0;let oe=ee=>{let ce=ee-r.run;ce>-2&&(q=ms(q,mr(ce*1.5,ce<.12?0:.8)))};if(re.q&&Ye(re.q)&&oe(hn(re.a)<.12||re.q.at-r.run<6?re.q.at:re.q.at-9),I&&le(I.q)&&dt.lane&&m()){let ee=I.q.at-r.run;!I.how&&!f.has(I.q)&&ee<60?oe(I.q.at-17):I.how==="leap"&&ee<20&&ee>-14?q=ms(q,7.2):I.how==="shoo"&&ee>4&&I.crew.some(ce=>ce.o<5)&&(q=ms(q,1.5))}return q},edge(q,oe,ee){if(ee(Gr,4,r.tall?4:4.8),ee(as,8,3.3),oe===dt.lane&&(ee(Ho,7,5.4),ee(yt.run,4,5)),dt.lane===1&&ee(Ui.at,8,3.8),dt.lane===-1)for(let ce of ba)oe<0&&ee(ce.at,5,4.4);return q},inner(q,oe){let ee=Kn(oe);return dt.lane&&q===-dt.lane&&ee>.8?gr(ee-7,1.4,8.8):8.8},drift(q){return re.q&&Ye(re.q)&&re.q.at-r.run<24?0:r.run>as-20&&r.run<as+10?gr(q,-2.6,2.6):q},wander(q){return q*.8},gaze(q){let oe=I&&I.how==="leap"&&I.q.at+12>r.run||Z()&&dt.lane===1&&!r.back&&r.run>Ui.at-75&&r.run<Ui.at-6;return te+=((oe?1:0)-te)*La(2,q),te},headroom(){let q=(oe,ee,ce)=>oe-r.run<ee&&oe-r.run>-ce;return q(as,24,10)||q(Gr,14,3)||dt.lane&&(q(Ui.at,20,12)&&Ui.lane===dt.lane||gl.some(oe=>oe.lane===dt.lane&&q(oe.at,44,14)))?0:1},low(){return $o((r.run-as+12)/8)*$o((as+24-r.run)/8)},busy(q,oe){return hn(q-as)<16||[Ui,...gl,...ig].some(ee=>ee.lane===oe&&q>ee.at-46&&q<ee.at+18)||Ne.some(ee=>(ee.lane||0)===oe&&q>ee.at-24&&q<ee.at+8)},tight(q,oe){return hn(q-as)<11||hn(q-Gr)<3||[Ui,...ba].some(ee=>ee.lane===oe&&hn(q-ee.at)<11)||gl.some(ee=>ee.lane===oe&&q>ee.at-18&&q<ee.at+17)},camera(q,oe){if(!xn()&&!(Yn.on&&re.done&&re.q.at-r.run>-3))return Yn.on=!1,!1;Yn.on=!0;let ee=r.fly||{y:0,z:0},ce=J(re.q),Qe=a(re.q.at);return q.set(ce+18.5,5.4+.62*ee.y,Qe+15.5+.35*ee.z),oe.set(ce-1.5,2.6+.8*ee.y,Qe-1+.7*ee.z),!0},showAll(q){for(let oe of x.children)oe.visible=q;for(let oe of w)oe.frustumCulled=!q;if(q){x.visible=!0;for(let oe of[...He,tt,pe,ue])oe.count=1}},test:{roos:Oe,get leaps(){return Ne},set leaps(q){Ne=q},get mob(){return I},get huge(){return Xn},get wheel(){return re},get blow(){return ut},get shorn(){return h},get air(){return kt}}}}var ii=dn*2+ur,Il=[{at:ll,side:-1},{at:ll+dn,side:1}],Na=[{at:Ys,sharks:1},{at:Ys+dn,sharks:2}],L0=[{at:_a},{at:_a+dn}],Pl=n=>n.place===3?Cc.filter(e=>!e.lane||e.lane===dt.lane):L0,Ll=n=>n.place?[]:Na,yv=ii-8.5,P0=1.7,vv=1,l3=8.5,Ch=2.5,c3=5,{min:vo,max:Ii,abs:bi,sin:nn,cos:Jo,exp:Sv,atan2:u3,asin:h3,floor:Ih,PI:Yi,random:js,sign:f3}=Math,$i=(n,e,t)=>n<e?e:n>t?t:n,Zo=(n,e,t)=>n+(e-n)*t,_o=(n,e)=>1-Sv(-n*e),Vs=n=>(n=$i(n,0,1),n*n*(3-2*n)),Oi=(n=0,e=0,t=0)=>new fe(n,e,t),_v=[[Il[0],{...Il[0],at:ll-dn}],[Na[0],{...Na[0],at:Ys-dn}]],bv=(n,e,t)=>n<e&&n>-t,Cl=()=>Vt.uMist.value?xa+12:290;function wv({scene:n,M:e,geo:t,bigShadow:i,greenShadow:s,wildShadow:r,farmShadow:o,blob:l,G:a,ptr:c,camera:g,act:m}){let f=(B,ue,re)=>{let Ee=new bt(t[B]||(t[B]=Gt(e[B])),ue);return Ee.name=B,Ee.frustumCulled=!1,re.add(Ee),Ee},x=(B,ue=1,re=Mc,Ee=i,ot=2)=>{let Ye=re[B]*ue,at=new _i(Ye*2,Ye*2,6,6),Nt=Object.keys(re).indexOf(B),Fe=at.attributes.uv;at.rotateX(-Yi/2);for(let Ht=0;Ht<Fe.count;Ht++)Fe.setXY(Ht,(Nt%4+Fe.getX(Ht))/4,(ot-1-Ih(Nt/4)+Fe.getY(Ht))/ot);let ie=new bt(at,jn(Ee,.66));return ie.position.y=.06,ie.renderOrder=-4,ie.frustumCulled=!1,n.add(ie),ie},_=(B,ue)=>a.back?B.findLast(re=>re.at<a.run+ue):B.find(re=>a.run<re.at+ue),T=B=>bi(B.at-a.run)<Cl(),d=()=>a.f>0&&!(a.turn>0),u=new Set,y=B=>mn(a.s+B-a.run),v=B=>-(a.s+B-a.run),w=B=>B.lane&&dt.on?al(B.at,B.lane):y(B.at),A=()=>a.place===3?It:gn,S=gt({lump:.5,freq:.2,round:!0}),p=gt({lump:.4,freq:.6,round:!0}),b=(B,ue,re,Ee,ot,Ye,at)=>{let Nt=new Rt,Fe=new Rt,ie=[Oi(),Oi(),Oi(),Oi()];n.add(Nt),f(B,S,Nt),f(ue,gt({lump:.5,freq:.2,round:!0,neck:ie}),Nt),Fe.rotation.order="YXZ",Fe.scale.setScalar(Ye),Nt.add(Fe),f(re,p,Fe);let Ht=f(Ee,p,Fe),ut=f("hatBush",p,Fe);return Ht.position.set(...ot),ut.visible=!1,{root:Nt,head:Fe,jaw:Ht,snack:ut,bend:ie,shades:at}},C=x("snapPot",1,Yu,s,4),R=[b("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[x("dinoLeft"),x("dinoRight")]),b("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[C,C])],P=new _i(1,1);P.rotateX(-Yi/2);let z=new bt(P,jn(l,.85));z.renderOrder=-3,z.frustumCulled=!1,n.add(z);let L=Oi(),H=Oi(),F=Oi(),k=Oi(),M=Oi(),V=null,O=gt({lump:.45,freq:.3,round:!0,stiff:!0}),U=[["signDino",Mc,i,2],["signBee",Yu,s,4],["signCroc",rl,r,4]].map(([B,ue,re,Ee])=>{let ot=f(B,O,n);return ot.geometry.boundingSphere.radius+=18,[ot,x(B,1,ue,re,Ee)]}),J=()=>U.forEach((B,ue)=>{let re=ue===a.place&&bi(Os-a.run)<Cl();for(let Ee of B)Ee.visible=re,re&&(Ee.position.x=y(Os),Ee.position.z=v(Os))});function le(B,ue){if(a.place>1){for(let Mt of R){Mt.root.visible=!1;for(let Xt of Mt.shades)Xt.visible=!1}z.visible=!1,V=null;return}let re=a.place===1,Ee=R[a.place],ot=Ee.root,Ye=Ee.head,{jaw:at,snack:Nt,bend:Fe}=Ee,ie=R[1-a.place];ie.root.visible=!1;for(let Mt of ie.shades)Mt.visible=!1;let Ht=a.mode==="title",ut=Ht?_v[0].find(Mt=>bv(Mt.at-a.run,80,Cl())):_(Il,34);ot.visible=!!ut&&T(ut);let kt=!Ht&&!a.tall&&d()&&!(ut&&u.has(ut));if(Ee.shades.forEach((Mt,Xt)=>{Mt.visible=ot.visible&&(re||(ut.side<0?Xt===0:Xt===1))}),z.visible=ot.visible,!ot.visible){V=null;return}let en=ut.side,fi=y(ut.at)+en*10.6,ai=v(ut.at+2.6),On=y(ut.at);(!V||V.d!==ut)&&(V={d:ut,t:99,how:null,lock:null},L.set(On+en*6.5,7.2,v(ut.at-1)),Nt.visible=!1),ot.position.set(fi,re?0:.06*nn(ue*1.7),ai),ot.rotation.y=vy[en>0?0:1],Ee.shades.forEach(Mt=>{Mt.position.x=fi,Mt.position.z=ai});let $t=(ut.at+1.3-a.run)/Ii(a.speed,4);m.mateHead(M);let xn=3,Yn=re?.16+.14*Ii(0,nn(ue*2.2)):.08+.05*nn(ue*2),q=re?.1*nn(ue*1.6):0;if(H.set(On+en*(6.2+.7*nn(ue*.9)),7.1+.35*nn(ue*1.3),v(ut.at-1)),F.copy(M),!Ht&&a.bot.up&&$t<.45&&$t>-.5&&!V.high&&(V.high=!0,m.five(en),m.treat(L,3),m.party(1.2),m.count("high5")),!Ht&&a.tall){let Mt=Vs((26-(ut.at-a.run))/14)*Vs((a.run-ut.at+24)/6+1);$t<2.6&&!V.said&&(V.said=!0,(re?Aa:Sh)()),F.set(y(a.run+3)+a.o,4,v(a.run+3));let Xt=en*(y(a.run)+a.o-On),Mn=Vs((Xt-.4)/4);H.lerp(k.set(On+en*Ii(5.6,Xt+5.6),4.9+.25*nn(ue*5)+2.4*Mn,v(ut.at-1)),Mt),xn=4.5,Yn+=.3*Mt*bi(nn(ue*6)),q=.12*Mt*nn(ue*7)}else if(!kt&&!V.how)V.lock=null,V.said=!1,!Ht&&bi(ut.at-a.run)<30&&(Yn+=.12*Ii(0,nn(ue*5)),q+=.1*nn(ue*3));else if(!V.how){let Mt=Xt=>en*$i(en*Xt,0,4.5);if($t<2.7&&$t>.72)V.said||(V.said=!0,(re?Aa:Sh)()),H.set(On+Mt(a.o)+en*.5,5.3+.2*nn(ue*6),v(ut.at-.6)),xn=4.5,Yn=.35+.15*nn(ue*7);else if($t<=.72){V.lock===null&&(V.lock=Mt(a.o+a.vo*.12),V.rear=0),V.rear+=B,Yn=.85;let Xt=bi(a.o-V.lock),Mn=re&&a.hat?Xt<2.9?"hat":"miss":Xt<1.3?"hit":Xt<2.9&&a.hat?"hat":"miss";$t>.42?(H.set(On+V.lock+en*.8,6.4,v(ut.at-.2)),xn=9):(xn=13,$t>.14||Mn==="miss"?H.set(On+V.lock,Mn==="miss"?1.9:4.6,v(ut.at)-.5):(H.copy(M),H.x+=en*.5,H.y+=Mn==="hat"?1.75:2,H.z-=.7),F.set(H.x,H.y-3,H.z+1.2)),Mn==="hat"&&$t<.26&&L.lerp(k.copy(M).add(Z[a.place]),Vs(1-$t/.26)),$t<.09&&Mn==="hat"&&(Yn=.1),$t<=0&&Y(ut,Mn)}}if(V.how){V.t+=B;let Mt=V.t;if(V.how==="hat"&&Mt<2.3){H.set(On+en*Zo(1.5,3.2,Vs(Mt)),Zo(4.2,5.4,Vs(Mt*1.4)),v(vo(ut.at+5.5,a.run+1.5+Mt*1.6))),xn=6,F.copy(g.position),Yn=Mt<.35?.1:.25+.25*nn(Mt*20),q=.12*nn(Mt*10);let Xt=Mt<1.6?1-Ih(Ii(0,Mt-.4)/.32)*.16:Ii(0,1-(Mt-1.6)*5);Nt.visible=Xt>.02,Nt.scale.setScalar(Ii(Xt,.01));let Mn=-1.15+.2*nn(Mt*20),An=.8*Xt;Nt.position.set(0,-.2-An*Jo(Mn),-1.75-.35*Xt-An*nn(Mn)),Nt.rotation.set(Mn,0,0)}else if(V.how==="fed"&&Mt<3.6){let Xt=Mt-V.wait;H.set(On+en*4.2,5.1+(Xt>0?.25*nn(Xt*9):0),v(ut.at+.4)),xn=7,F.copy(Xt<0&&Ot?Ot.p:M),Yn=Xt<0?.95:Xt<.18?.06:Xt<2?.22+.24*nn(Xt*20):.16,q=Xt>2?.22*nn(Xt*10):.06*nn(Xt*10),Xt>=0&&!V.ate&&(V.ate=!0,m.treat(L,3),m.party(1.2));let Mn=Xt<0?0:1-Ih(Ii(0,Xt-.25)/.36)*.24;Nt.visible=Mn>.05,Nt.scale.setScalar(Ii(Mn,.01)*1.05),Nt.position.set(0,-.14,-1.42),Nt.rotation.set(.1,0,.1*nn(Xt*20))}else V.how==="miss"&&Mt<1.2?(H.set(On+V.lock+en*.4*Vs(Mt*2),Mt<.45?1.8:3.4,v(ut.at)-.5),xn=8,F.set(H.x,Mt<.45?-1.5:1.5,H.z+2),q=Mt>.45?.5*nn(Mt*24):0,Yn=.05+(Mt>.45?.2:0)):V.how==="hit"&&Mt<1.2?(H.set(On+en*3,5.6,v(ut.at+2)),xn=7,Yn=.2+.2*bi(nn(Mt*14))):Nt.visible=!1}if(L.lerp(H,_o(xn,B)),L.y=Ii(L.y,.7),!Ht&&a.tall&&bi(L.z-v(a.run))<6.5){let Mt=y(a.run)+a.o+en*5.2;en*(L.x-Mt)<0&&(L.x=Mt)}ot.updateMatrixWorld(),k.copy(L),ot.worldToLocal(k),Ye.position.copy(k);let oe=k.x,ee=k.y,ce=k.z;k.copy(F),ot.worldToLocal(k),k.x-=oe,k.y-=ee,k.z-=ce,k.normalize();let Qe=$i(u3(-k.x,-k.z),-1.5,1.5)*.8,it=$i(h3($i(k.y,-1,1)),-1.2,.4),Tt=_o(10,B);Ye.rotation.y+=(Qe+q-Ye.rotation.y)*Tt,Ye.rotation.x+=(it-Ye.rotation.x)*Tt,Ye.rotation.z=q*.6,at.rotation.x+=(-Yn-at.rotation.x)*_o(22,B),Fe[0].set(0,re?2.7:3.55,re?0:.1),Fe[3].set(oe,ee,ce);let Ve=Ye.rotation.y,rn=Ye.rotation.x;Fe[2].set(oe+nn(Ve)*2.2*Jo(rn),ee+Ii(.5,-nn(rn)*2.4+.5),ce+Jo(Ve)*2.2*Jo(rn)),re?Fe[1].set(oe*.05+.35*nn(ue*1.3),7.2,ce*.05):Fe[1].set(oe*.12,Ii(6.6,Zo(6.6,ee+.6,.35)),-2.9);let wn=L.y/Nn[1]*.6,En=$i(3.8-L.y*.2,1.8,3.6);z.position.set(L.x-Nn[0]*wn,.07,L.z-Nn[2]*wn),z.scale.set(En,1,En)}let Z=[Oi(0,1.75,-.7),Oi(0,1.75,-.7)];function Y(B,ue){u.add(B),V.how=ue,V.t=0,b0(),ue==="hat"?(R[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,m.slow(2.6,1.9),S0(),m.count("hat")):ue==="hit"?(m.hop(5),a.shock=1.2,m.slow(6,.7),m.spill(),m.count("hit")):(m.puffs(k.set(y(B.at)+V.lock,.3,v(B.at)),9),is(),m.count("miss"))}let de=-3.4,ve=gt({lump:.6,freq:.5,round:!0}),De=gt({lump:.5,freq:.35,round:!0}),ne=[0,1].map(()=>{let B=new Rt;f("shark",De,B),n.add(B);let ue=f("foam",ve,n);return B.rotation.order="YXZ",{g:B,f:ue,o:4,dir:1,y:de,vy:0,v:0,turn:-Yi/2,pitch:0,froth:0,duck:null,duckT:0}}),Xe=2.25,pe=1.75,_e=.02,j=-.16,xe=null,He=new Set;function tt(B,ue){if(a.place){for(let Fe of ne)Fe.g.visible&&(Fe.g.visible=Fe.f.visible=!1,Fe.y=de,Fe.vy=Fe.froth=Fe.pitch=0,Fe.duck=null);return!1}let re=a.mode==="title",Ee=re?_v[1].find(Fe=>bv(Fe.at-a.run,100,170)):_(Na,26),ot=Na.indexOf(Ee),Ye=Ee&&bi(Ee.at-a.run)<100,at=Ee&&u.has(Ee)?Ee.side||1:0,Nt=!1;if(ne.forEach((Fe,ie)=>{if(Fe.g.visible=!!Ye&&ie<Ee.sharks,Fe.f.visible=Fe.g.visible,!Fe.g.visible){Fe.y=de,Fe.vy=Fe.froth=Fe.pitch=0,Fe.duck=null;return}let Ht=Ee.sharks>1?ie?1.7:-5.6:-5.2,ut=Ee.sharks>1?ie?5.6:-1.7:5.2,kt=(Ee.at-a.run)*a.f,en=xe&&xe.k===Fe,fi=Zo(Ht,ut,.5+.5*nn(ue*.8+ie*2.2)),ai=3.4;kt<-3&&(fi=$i(fi,Ht,ut)),at?(fi=at*(Ee.sharks>1&&at>0==(ie===0)?5.2:7.9),ai=7.5):!re&&kt<40&&kt>-1&&(a.mode==="collect"?fi=a.plan.cut===ot&&ie===0?$i(a.o,Ht,ut):Ee.sharks>1?ie?ut:Ht:a.dodge>0?Ht+1:ut-1:(fi=$i(a.o,Ht,ut),ai=Ee.sharks>1?2:2.4));let On=$i((fi-Fe.o)*3,-ai,ai);Fe.v+=(On-Fe.v)*_o(5,B),en||(Fe.o+=Fe.v*B),bi(Fe.v)>.7&&(Fe.dir=f3(Fe.v)),!re&&!Fe.duck&&!(at&&bi(Fe.o-a.o)>2.7)&&kt>-2&&(kt<9||(kt-2.6)/Ii(a.speed,4)<1.15)?(Fe.duck=Ee,Fe.duckT=0):Fe.duck&&(Fe.duck!==Ee||kt<-12||at&&bi(Fe.o-a.o)>3.2)&&(Fe.duck=null);let $t=Ee.at,xn=0,Yn=Fe.y;if(en){let it=xe.t;xn=Vs((it-.12)/.6)*(1-Vs((it-1.6)/.55)),Fe.y=Zo(de,j+.05*nn(it*21),xn),Fe.vy=0,$t=a.run+_e,Fe.dir=1,Fe.turn=-Yi/2,Fe.v=0,Fe.o=a.o-.2+.45*xn*nn(it*10.5)}else{let it=Fe.duckT;Fe.duck&&(Fe.duckT+=B);let Tt=Fe.duck?it<.18?-.6:de:at?-1+.8*bi(nn(ue*5+ie*1.4)):-1.45+.65*nn(ue*3.2+ie*2.6);Fe.vy+=((Tt-Fe.y)*42-13*Fe.vy)*B,Fe.y+=Fe.vy*B}let q=-2.75,oe=y($t)+Fe.o;(Yn-q)*(Fe.y-q)<0&&m.drops(k.set(oe,.2,v($t)),9,2.4),Fe.pitch+=($i((Fe.y-Yn)/Ii(B,.001)*.1,-.55,.4)+xn*(.07+.045*nn(xe?xe.t*10.5+1.2:0))-Fe.pitch)*_o(9,B);let ee=Fe.dir>0?-Yi/2:Yi/2;Fe.turn+=$i((ee-Fe.turn)*6,-4.5,4.5)*B,Fe.g.position.set(oe,Fe.y,v($t)),Fe.g.rotation.set(Fe.pitch,Fe.turn+(en?0:.12*nn(ue*7+ie)),en?0:.08*nn(ue*3.1));let ce=en?xn>.1?1:0:Fe.duck?Fe.duckT<.3?1.15:kt>4.5?.55:0:1;Fe.froth+=(ce-Fe.froth)*_o(en?7:9,B);let Qe=Fe.froth;if(Fe.f.visible=Qe>.02,Fe.f.position.set(oe,.06,v($t)),Fe.f.rotation.y=Fe.turn,Fe.f.scale.set(Qe*(1+.08*nn(ue*9)),Qe*(1+.25*nn(ue*7+ie)),Qe*(1+.05*nn(ue*8+1))),Fe.drip=(Fe.drip||0)-B,Fe.drip<0&&Fe.y>-2.2&&(Fe.drip=.07,m.drops(k.set(oe+(js()-.5)*1.4,.15,v($t)+(js()-.5)*.5),1,1.6,!0)),!re&&!xe&&!He.has(ot)&&d()&&a.run>=Ee.at-.25&&ie===Ee.sharks-1){He.add(ot);let it=!at&&a.run<Ee.at+3&&ne.slice(0,Ee.sharks).find(Tt=>bi(Tt.o-a.o)<1.65);it&&!a.tall&&!a.whole?(xe={k:it,t:0},w0(),m.slow(1.3,2.4),a.shock=2.6,m.count("cut")):m.count("swim")}}),Ee&&bi(Ee.at-a.run)<10&&(Nt=!0),xe){let Fe=xe.t;xe.t+=B;let ie=xe.t;for(let Ht of[.65,1.1,1.55])Fe<Ht&&ie>=Ht&&w0();Fe<.7&&ie>=.7&&m.spill(),Fe<Xe&&ie>=Xe&&wl(),a.gap=ie<Xe?pe*Vs((ie-.02)/.3)+.03*nn(ie*40):pe*(1-Vs((ie-Xe)/.16))-.14*nn($i((ie-Xe-.16)/.3,0,1)*Yi),Fe<Xe+.16&&ie>=Xe+.16&&(m.hop(3.6),m.drops(k.set(y(a.run)+a.o,.3,v(a.run)),14,4)),ie>Xe+.6&&(xe=null,a.gap=0)}return Nt}let me=new Rt;n.add(me);let je=gt({lump:.45,freq:.4,round:!0}),Ze=["stall","stallFar"].map(B=>{let ue=f(B,je,me);return ue.scale.setScalar(vv),ue});for(let B of _l)t[B+"Far"]=Gt(e[B+"Far"]);let Et=x("stall",vv),ke=1.382,Le=-.16,We=new WeakMap,Ge=["hatBush","hatCow"],X=(B,ue)=>{if(We.has(B))return We.get(B);let re=B.attributes.position,Ee=Jo(Le),ot=nn(Le),Ye=9,at=-9,Nt=0;for(let ie of new Set(B.index.array)){let Ht=re.getX(ie),ut=re.getY(ie),kt=re.getZ(ie);if(at=Ii(at,ut),Nt=Ii(Nt,bi(Ht),bi(kt)),!(ue&&Math.hypot(Ht,kt)<.62))for(let en of[Yi-.2,Yi,Yi+.2])Ye=vo(Ye,ut*Ee-(kt*Jo(en)-Ht*nn(en))*ot)}let Fe={low:Ye,wide:Nt,mid:(Ye+at)/2,up:$i(.98-(at-Ye),.05,.3)};return We.set(B,Fe),Fe},ht=new WeakMap,Dt=B=>{let ue=t[B];if(B!=="hatPirate")return ue;if(ht.has(ue))return ht.get(ue);let re=ue.attributes.position,Ee=ue.attributes.col,ot=ue.index.array,Ye=Fe=>re.getY(Fe)<.53&&Ee.getX(Fe)<.32&&Ee.getY(Fe)<.32,at=[];for(let Fe=0;Fe<ot.length;Fe+=3)Ye(ot[Fe])&&Ye(ot[Fe+1])&&Ye(ot[Fe+2])||at.push(ot[Fe],ot[Fe+1],ot[Fe+2]);let Nt=ue.clone();return Nt.setIndex(at),ht.set(ue,Nt),Nt},_t=_l.slice(0,3).map((B,ue)=>{let re=f(B,p,me);re.renderOrder=2;let Ee=new bt(P,jn(l,.62));return Ee.renderOrder=1,Ee.frustumCulled=!1,me.add(Ee),{n:B,m:re,dark:Ee,up:0,x:(ue-1)*1.42}}),Se=null,h=null,ye=()=>{let B=_t.map(re=>re.n),ue=_l.filter(re=>!B.includes(re)&&re!==a.hat);_t.forEach(re=>{re.n=ue.splice(Ih(js()*ue.length),1)[0]})},Ie=f("hatBush",p,n);Ie.visible=!1;function D(B,ue){let re=_(Pl(a),30);if(re!==h&&(h=re,re&&ye()),me.visible=Et.visible=a.mode!=="title"&&!!re&&T(re),!me.visible)return;me.position.set(w(re)+l3,0,v(re.at)),Et.position.x=me.position.x,Et.position.z=me.position.z;let Ee=bi(re.at-a.run)>60;Ze.forEach((Ye,at)=>{Ye.visible=Ee===!!at}),a.stage==="go"&&a.lost&&!Se&&d()&&re.at+1-a.run<.4&&re.at+1-a.run>-3&&(Se={q:re,t:0,pick:1,done:-1,cost:vo(c3,St.coins)},a.stage="shop",document.body.classList.add("shop"),m.price(Se.cost));let ot=Se&&Se.done<0;if(Se&&(Se.t+=B),ot&&c.seen){let Ye=I();Ye>=0&&(Se.pick=Ye)}if(_t.forEach((Ye,at)=>{let Nt=ot&&Se.pick===at;Ye.up+=((Nt?1:0)-Ye.up)*_o(12,B);let Fe=X(Ye.m.geometry=Dt(Ye.n),Ge.includes(Ye.n));Ye.low=ke-Fe.low,Ye.mid=Fe.mid;let ie=Fe.wide*2.5*(1-.35*Ye.up);Ye.dark.position.set(Ye.x+.05,ke+.01,.1),Ye.dark.scale.set(ie,1,ie*.9),Ye.dark.visible=Ye.m.visible=!(Se&&Se.done>=0&&Se.pick===at),Ee&&(Ye.m.geometry=t[Ye.n+"Far"]),Ye.m.position.set(Ye.x,Ye.low+Ye.up*Fe.up*(1+.45*bi(nn(ue*5))),.12+Ye.up*.4),Ye.m.rotation.set(Le,Yi+Zo(.2*nn(ue+at),.55*nn(ue*3),Ye.up),0)}),Se&&Se.done>=0){let Ye=Se.done;Se.done+=B;let at=$i((Se.done-.35)/.7,0,1);m.mateHead(M,!0);let Nt=_t[Se.pick];at<1?(Ie.visible=!0,k.set(me.position.x+Nt.x,1.3,me.position.z+.12).lerp(M,Vs(at)),k.y+=nn(at*Yi)*2.6,Ie.position.copy(k),Ie.rotation.set(0,Yi+Vs(at)*Yi*5,0)):(Ie.visible=!1,a.hat||(a.hat=Nt.n,a.lost=!1,m.party(1.4),kc(6))),Se.done>1.9&&(Se=null,a.stage="go",document.body.classList.remove("shop"))}}let I=()=>{let B=-1,ue=.34;return _t.forEach((re,Ee)=>{re.m.getWorldPosition(k),k.y+=(re.mid||.6)+Ec(k.x,k.z,g.position),k.project(g);let ot=Math.hypot((k.x-c.x)*g.aspect,k.y-c.y);ot<ue&&(ue=ot,B=Ee)}),B},te=new Rt,Ae=new Rt;n.add(te),te.scale.setScalar(P0),te.add(Ae),Ae.position.set(0,1.4,-1);let he=f("chestBase",gt({lump:.45,freq:.5,round:!0}),te);he.geometry.computeBoundingBox();let Re=he.geometry.boundingBox.max.x*P0,Oe=he.geometry.boundingBox.max.z*P0;f("chestLid",he.material,Ae);let G=f("chestBaseFar",he.material,te),Ne=f("chestLidFar",he.material,Ae),Ke=Ae.children[0],pt=x("chest",P0),K=["#46a04a","#7dbb3c","#2f8a6b"],Be=[["flowerPink","flowerPurple","flowerBlue"].map(B=>Gt(e[B])),K.map(B=>Gt(hr(e.jungleLeaf,"jungle",B))),[0,1,2].map(()=>Gt(e.lamb)),[0,1,2].map(()=>Gt(e.cog))],nt=9,lt=9,wt=Be[0].map(B=>{let ue=new Gi(B,gt({lump:.4,freq:.8,glow:.05}),lt);return ue.frustumCulled=!1,n.add(ue),ue}),mt=new Gi(P,jn(l,.78),lt*3);mt.renderOrder=-3,mt.frustumCulled=!1,n.add(mt);let Zt=[-1.35,-1.35,0,-1.48],et=[e.flowerPink,e.jungleLeaf,null,e.cog].map((B,ue)=>B&&Array.from({length:9},(re,Ee)=>{let ot=Jo(Zt[ue]*Ee/8),Ye=nn(Zt[ue]*Ee/8),at=0;for(let Nt=0;Nt<B.n;Nt++)at=Ii(at,Math.hypot(B.pos[Nt*3],B.pos[Nt*3+1])*ot+B.pos[Nt*3+2]*Ye);return at})),cn=B=>{let ue=$i(B,0,1)*8,re=vo(7,Ih(ue));return Zo(et[a.place][re],et[a.place][re+1],ue-re)},Ft=[],xt=B=>{let ue=.7*B.k;return Ii(...[[0,0],[ue,0],[-ue,0],[0,ue],[0,-ue]].map(([re,Ee])=>m.under(ii-B.z-Ee,y(ii)+B.x+re)))},fn=(B,ue)=>{if(a.place!==2)return 0;let re=Ii(bi(B)/5.4,ue/2.9);return Fg*(1-Vs((re-.82)/.26))},Sn=9,Qt={t:0,lid:0,vl:0,hopT:9},ge=new Tn,qe=new Zn,Pe=new ji,Je=Oi();function At(B,ue){for(let re=0;re<B;re++)Ft.push({yaw:Yi+(js()-.5)*2.4,x:(js()-.5)*2.6,y:2.4+a.high,z:(js()-.5)*1.2,vx:(js()-.5)*8,vy:ue+js()*4.5,vz:(js()-.35)*6,r:js()*6,w:(js()-.5)*9,k:(.55+js()*.45)*(a.place===2?1.5:1),t:0});for(;Ft.length>lt*3;)Ft.shift()}function Ct(B,ue){let re=a.mode!=="title"&&ii-a.run<Cl();te.visible=pt.visible=re;for(let ie of[...wt,mt])ie.visible=re&&Ft.length>0;if(!re)return;G.visible=Ne.visible=ii-a.run>70,he.visible=Ke.visible=!G.visible,a.stage==="gone"&&m.travel();let Ee=y(ii),ot=v(ii);Qt.t+=B,Qt.hopT+=B,Sn+=B,a.chestT=Qt.t;let Ye=a.place===2;a.stage==="go"&&a.run>=yv-.4&&(a.stage="chest",Qt.t=0,document.body.classList.add("chest"),qo());let at=0,Nt=0,Fe=0;if(a.stage==="chest"){let ie=Qt.t%1.5;Nt=ie<.5?.45*nn(ie/.5*Yi):0,Fe=ie<.5?.05*nn(ie*38):0,at=ie<.5?.12*nn(ie/.5*Yi):0}if(a.stage==="open"&&(at=1.95,Qt.t>(Ye?3.3:Qt.show||1.5)&&(a.stage="end",Qt.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),m.ended())),a.stage==="end"&&(at=1.95),a.stage==="leap"&&(at=Qt.t>Ch+.05?0:1.95,Qt.t>Ch*.6&&!Qt.stuck&&(Qt.stuck=!0,wl(),m.party(.9)),Qt.t>Ch+.05&&!Qt.shut&&(Qt.shut=!0,Qt.hopT=0,is(),qo(),At(Ye?3:12,5)),Qt.t>Ch+1.4)){a.stage="gone";return}Qt.hopT<.45&&(Nt=.7*nn(Qt.hopT/.45*Yi),Fe=.07*nn(Qt.hopT*40)),Qt.vl+=((at-Qt.lid)*160-Qt.vl*13)*B,Qt.lid=Ii(0,Qt.lid+Qt.vl*B),Ae.rotation.x=-Qt.lid,te.position.set(Ee,Nt+a.high,ot),te.rotation.z=Fe,pt.position.set(Ee,.06+a.high,ot),pt.scale.setScalar(Ye?.62:1),Ft.forEach(ie=>{ie.t+=B,ie.bed=Ye?0:xt(ie);let Ht=ie.low=Ye?fn(ie.x,ie.z):ie.bed+cn(1)*ie.k;ie.y<Ht&&!ie.vy&&(ie.y=Ht),Ye&&ie.y<=Ht+.01&&ie.vy<=0&&js()<B*.55&&(ie.vy=3.4,ie.turn=(js()-.5)*2),ie.turn&&(ie.yaw+=ie.turn*B*2,ie.y<=Ht&&(ie.turn=0)),(ie.y>Ht||ie.vy>0)&&(ie.vy-=12*B,ie.x+=ie.vx*B,ie.y+=ie.vy*B,ie.z+=ie.vz*B,ie.r+=ie.w*B,ie.y<Ht&&(ie.y=Ht,ie.vy=ie.vy<-3?-ie.vy*.35:0,ie.vx*=.5,ie.vz*=.5,ie.vy||(ie.vx=ie.vz=0)))}),Ft.forEach((ie,Ht)=>{if(ie.vy>0)return;let ut=.8*ie.k,kt=_o(7,B);for(let ai=0;ai<Ht;ai++){let On=Ft[ai];if(On.vy>0)continue;let $t=ie.x-On.x,xn=ie.z-On.z,Yn=ut+.8*On.k,q=Math.hypot($t,xn)||.01;if(q>=Yn)continue;let oe=(Yn-q)/q*.5*kt;$t=($t||.01)*oe,xn*=oe,ie.x+=$t,ie.z+=xn,On.x-=$t,On.z-=xn}let en=Re+ut-bi(ie.x),fi=Oe+ut-bi(ie.z);if(en>0&&fi>0&&(en<fi?ie.x+=(ie.x<0?-en:en)*kt*1.6:ie.z+=(ie.z<0?-fi:fi)*kt*1.6),Ye&&a.stage!=="leap"){let ai=ie.x-a.o,On=ie.z-(ii-a.run),$t=1.3+ut-bi(ai),xn=3+ut-bi(On);$t>0&&xn>0&&(ie.x+=(ai<0?-$t:$t)*kt*1.6)}}),wt.forEach((ie,Ht)=>{for(let ut=0;ut<lt;ut++){let kt=Ft[ut*3+Ht];if(!kt)ge.makeScale(0,0,0);else{let ai=Ye?kt.landed=kt.landed||kt.y<fn(kt.x,kt.z)+.02:kt.vy<=0&&kt.y<kt.low+.9*kt.k?1:0;kt.flat=(kt.flat||0)+(ai-(kt.flat||0))*_o(8,B),ge.compose(k.set(Ee+kt.x,Ye?kt.y:Ii(kt.y,kt.bed+cn(kt.flat)*kt.k),ot+kt.z),Ye?qe.setFromEuler(Pe.set(nn(kt.r)*.9*(1-kt.flat),kt.yaw,Jo(kt.r)*.9*(1-kt.flat))):qe.setFromEuler(Pe.set(Zt[a.place]*kt.flat,0,kt.r)),Je.setScalar(kt.k*vo(1,kt.t*6)))}ie.setMatrixAt(ut,ge);let en=kt&&!Ye?$i(1-(k.y-kt.bed-.3)/3,0,1):0,fi=en*(kt?kt.k*(2.4+1.9*en):0);ge.makeScale(fi,1,fi),en&&ge.setPosition(Ee+kt.x-.14*kt.k,kt.bed+.03,ot+kt.z+.06),mt.setMatrixAt(ut*3+Ht,ge)}ie.instanceMatrix.needsUpdate=!0}),mt.instanceMatrix.needsUpdate=!0}let rt=[[Oi(4.4,8.4,24),Oi(0,3.5,-4)],[Oi(7.4,7,8.5),Oi(3.9,5.7,-18)],[Oi(7.6,8.4,30),Oi(-.6,4.3,-2)]],yt={on:!1,p:Oi(),l:Oi()},un=0,qt=fv({scene:n,M:e,blob:l,G:a,act:m,X:y,Z:v,seen:Cl,camera:g,next:_,onward:d,met:u}),gn=mv({scene:n,M:e,blob:l,sheet:r,geo:t,G:a,act:m,X:y,Z:v,seen:Cl,camera:g,next:_,onward:d,met:u}),It=xv({scene:n,M:e,blob:l,sheet:o,geo:t,G:a,act:m,X:y,Z:v,seen:Cl,camera:g,onward:d,met:u}),an={snag:f("snag",p,n),fish:f("fish",p,n),flower:f("flowerPink",p,n)},sn=3.2;for(let B in an)an[B].visible=!1;let Ot=null,hi=0,oi=null,Xn=Oi(),gi=Oi(),In=()=>{if(a.place>1||!d()||a.stage!=="go"||a.mode!=="collect"||a.tall||xe||Ot)return null;let B=Ii(a.speed,4),ue=V&&!V.how&&!u.has(V.d)&&R[a.place].root.visible?V.d:null,re=ue?(ue.at+1.3-a.run)/B:9;if(re<sn&&re>.1)return{food:"snag",long:vo(.55,Ii(.12,re*.7)),who:ue};if(a.place){let Ye=qt.hungry(sn);return Ye?{food:"flower",long:.5,who:Ye}:null}let Ee=Na.find(Ye=>a.run<Ye.at),ot=Ee?(Ee.at-a.run)/B:9;return Ee&&!u.has(Ee)&&ot<sn+.4&&ot>.35?{food:"fish",long:.75,who:Ee}:null};function N(){if(a.place>1)return A().press();let B=In();return B?(m.hand(Xn),Ot={...B,t:0,from:Xn.clone(),p:Xn.clone(),done:!1},u.add(B.who),Eh(),m.count("fed"),B.food==="snag"?(V.how="fed",V.t=0,V.ate=!1,V.wait=B.long,R[a.place].snack.geometry=t.snag):B.food==="flower"?qt.feed(B.long):B.who.side=a.o>0?-1:1,!0):!1}function se(B,ue){let re=In();hi+=((re?1:0)-hi)*_o(14,B),a.hold=!!re,a.five=a.place>1?A().five:0,a.brace=a.place>1&&A().holding,re&&(oi=re.food);for(let at in an)an[at].visible=!1;if(m.hand(Xn),oi&&hi>.03&&!Ot){let at=an[oi];at.visible=!0,at.scale.setScalar(.72*hi),at.position.set(Xn.x,Xn.y+(oi==="flower"?.5:oi==="fish"?.42:.22)*hi+.06*nn(ue*9),Xn.z),at.rotation.set(oi==="fish"?1.2:0,oi==="fish"?0:.3,(oi==="fish"?.35:.16)*nn(ue*(oi==="fish"?24:9)))}if(!Ot)return;let Ee=an[Ot.food],ot=R[a.place].head;Ot.t+=B;let Ye=vo(1,Ot.t/Ot.long);Ot.food==="snag"?(H.set(0,-.14,-1.42),ot.updateWorldMatrix(!0,!1),ot.localToWorld(H)):Ot.food==="flower"?qt.mouth(H):H.set(y(Ot.who.at)+Ot.who.side*7,.1,v(Ot.who.at)),Ot.done||(gi.copy(Ot.p),Ot.p.lerpVectors(Ot.from,H,Ye),Ot.p.y+=nn(Ye*Yi)*(Ot.food==="fish"?3:1.5),Ee.visible=!0,Ee.scale.setScalar(Zo(.72,1.05,Ye)),Ee.position.copy(Ot.p),Ee.rotation.set(Ot.t*9,Ot.food==="fish"?Yi/2*-Ot.who.side:0,0)),Ye>=1&&!Ot.done&&(Ot.done=!0,Ot.food==="snag"?(b0(),Th()):Ot.food==="fish"?(Bc(),Th(),m.drops(H,16,4),m.treat(k.copy(H).setY(1),3),m.party(1.2)):(Th(),m.treat(H,3),m.party(1.2))),Ot.done&&Ot.food==="flower"&&qt.root.visible&&Ot.t<5?(Ee.visible=!0,Ee.scale.setScalar(1),Ee.position.copy(H),Ee.position.y-=.35,Ee.rotation.set(.5,0,.3*nn(ue*6))):Ot.done&&(Ot=null)}function Ce(B){if(a.stage==="shop"&&Se&&Se.done<0&&Se.t>.5){if(B){let re=I();if(re<0)return!0;Se.pick=re}let ue=Se.cost;return Se.done=0,Ie.geometry=t[_t[Se.pick].n],m.pay(ue,k.set(me.position.x,2.4,me.position.z)),wh(ue),m.price(0),!0}return a.stage==="chest"&&Qt.t>.4?(a.stage="open",Qt.t=0,Qt.vl=6,Ml(),qo(),a.place===3?Qt.show=m.reveal():fo(),At(a.place===2?nt:lt*3,6),m.burst(k.set(y(ii),2.6+a.high,v(ii)),26,6),a.place!==3&&m.party(2),!0):(a.stage==="open"&&(Sn=0),a.stage!=="go")}let ae=Array.from({length:40},()=>({})),Te=[],Ue=0,Ut=(B,ue,re,Ee,ot,Ye=null,at=null,Nt=!1)=>{Ue<ae.length&&Te.push(Object.assign(ae[Ue++],{x:B,z:ue,r:re,low:Ee,top:ot,hit:Ye,who:at,tall:Nt}))},vt=B=>{B.vy-=7,m.drops(k.copy(B.g.position).setY(.2),8,2.6)};function Pt(){if(Te.length=Ue=0,a.place===1?qt.solids(Ut):a.place>1&&A().solids(Ut),a.place<2&&R[a.place].root.visible){let B=R[a.place].head.getWorldDirection(H);for(let ue of a.place?[.5,1.6]:[.2,1.2])Ut(L.x-B.x*ue,L.z-B.z*ue,a.place?1.15:.75,L.y-B.y*ue-(a.place?1.1+.5*ue:.6+.4*ue),L.y+1,null,null,!0)}for(let B of ne)B.g.visible&&B.y>-2.6&&Ut(B.g.position.x-nn(B.turn)*-.5,B.g.position.z+Jo(B.turn)*.5,.95,-1,B.y+2.5,vt,B);if(te.visible&&a.place!==2)for(let B of[-1.45,0,1.45])Ut(y(ii)+B,v(ii),1.95,0,2.6,null,null,!0);return Te}return{solid:Pt,whip:B=>a.place===2?gn.whip(B):null,press:Ce,skipShop(){Se&&Se.done<0&&(Se=null,a.stage="go",document.body.classList.remove("shop"),m.price(0))},pick(B){Se&&Se.done<0&&(c.seen=!1,Se.pick=$i(Se.pick+B,0,2),Go())},fresh(){wt.forEach((B,ue)=>{B.geometry=Be[a.place][ue]}),a.high=a.place===2?Fg:0,qt.root.visible=a.place===1,qt.fresh(),gn.fresh(),It.fresh(),u.clear(),Ot=null,hi=0,oi=null,a.hold=!1;for(let B in an)an[B].visible=!1;V=null,xe=null,He.clear(),Se=h=null,Ie.visible=R[0].snack.visible=R[1].snack.visible=!1,Ft.length=0,Qt={t:0,lid:0,vl:0,hopT:9};for(let B of ne)B.o=4,B.y=de,B.v=B.vy=B.froth=B.pitch=0,B.duck=null;a.gap=0},speed(B){if(a.stage!=="go")return 0;if(a.f<0)return B;let ue=re=>{let Ee=re-a.run;Ee>-3&&(B=vo(B,Ii(Ee*1.5,.8)))};if(a.place===3&&(B=It.speed(B)),a.lost)for(let re of Pl(a))a.run<re.at+1.5&&ue(re.at+1.2);return a.run>ii-60&&ue(yv+.2),B},edge(B,ue){let re=ue??a.run,Ee=a.tall&&ue===void 0?1:0,ot=8.8,Ye=(at,Nt,Fe)=>{let ie=bi(at-re)-Nt;ie<28&&(ot=vo(ot,Zo(Fe,8.8,Vs($i(ie/28,0,1)))))};for(let at of Pl(a))B>0&&Ye(at.at,5+Ee,5-1.7*Ee);if(a.place<3&&Ye(Os,4+Ee,4.7-.7*Ee),a.place===3)return It.edge(ot,B,Ye),vo(ot,It.inner(B,re));if(a.place<2)for(let at of Il)at.side===B&&Ye(at.at,9+3*Ee,7.2-2.7*Ee);for(let at of Ll(a))Ye(at.at,9,7.2);return ot},drift(B){if(a.f<0)return B;if(a.run>ii-45)return 0;if(a.lost){for(let ue of Pl(a))if(bi(ue.at-6-a.run)<16)return 3.3}return a.place===3?It.drift(a.mode==="collect"?It.wander(B):B):a.mode!=="collect"?B:a.place>1?gn.drift(B):(Il.forEach(ue=>{ue.at-a.run<36&&a.run<ue.at+3&&(B=-ue.side*2)}),a.place?qt.drift(B):(Na.forEach((ue,re)=>{let Ee=ue.at-a.run;Ee<40&&Ee>-4&&(Ee>38&&(a.dodge=ne[0].o>0?-1:1),B=a.plan.cut===re?ne[0].o:ue.sharks>1?0:3.3*a.dodge)}),B))},get lookAtStall(){return!!Se},get friend(){return a.f>0&&a.place<2&&R[a.place].root.visible&&L.z<v(a.run-6)?L:null},get cutting(){return!!xe},get tied(){return a.place===3&&It.tied},coinAt(B){if(a.place===3)return 0;if(a.place>1)return gn.coinAt(B);let ue=Il.find(Ee=>B>Ee.at-30&&B<Ee.at+10);if(ue)return-ue.side*3.3;if(!a.place)return 0;let re=ko.find(Ee=>B>Ee.at-26&&B<Ee.at+9);return re?re.dir*4.4:0},get hungry(){return!!(a.place>1?A().meal():In())},feed:N,shift(B){L.z+=B,qt.shift(B),gn.shift(B),It.shift(B),Ot&&(Ot.from.z+=B,Ot.p.z+=B)},busy(B,ue){return a.place===3?It.busy(B,ue):(a.place>1?[...fl,...dl,...lh]:[...Il,...a.place?ul:Na]).some(re=>B>re.at-42&&B<re.at+14)},lead(B,ue){a.place===3&&It.lead(B,ue)},step(B,ue){un=B,se(B,ue),J(),le(B,ue),a.place===1&&qt.step(B,ue),a.place===2&&gn.step(B,ue),a.place===3&&It.step(B,ue);let re=tt(B,ue);return D(B,ue),Ct(B,ue),re},leap(){return a.stage==="leap"?$i(Qt.t/Ch,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&Qt.t>.4&&Sn>.7},poke(){Sn=0},dive(){this.choosing&&(a.stage="leap",Qt.t=0,m.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),Xo())},camera(B,ue){if(Se)return B.set(w(Se.q)+5.9,3.1,v(Se.q.at)+7.6),ue.set(w(Se.q)+6.5,1.95,v(Se.q.at)),!0;if(xe&&xe.t<Xe+.15)return B.set(y(a.run)+a.o+8.2,4.2,v(a.run)+6.2),ue.set(y(a.run)+a.o-.3,1.2,v(a.run)+.2),!0;if(a.place===3&&It.camera(B,ue))return!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place===2){let re=y(ii),Ee=v(ii),ot=a.stage==="end"?rt[2]:a.stage==="open"&&Qt.t>.75&&Qt.t<2.85?rt[1]:rt[0],Ye=yt.on?1-Sv(-3.4*un):1;return yt.on=!0,yt.p.lerp(ot[0],Ye),yt.l.lerp(ot[1],Ye),B.set(re,0,Ee).add(yt.p),ue.set(re,0,Ee).add(yt.l),!0}if(yt.on=!1,a.stage!=="go"&&a.stage!=="shop"){let re=y(ii),Ee=v(ii);return a.stage==="end"?(B.set(re+11.6,6,Ee+20.6),ue.set(re-1.3,1.5,Ee+3.4)):(B.set(re+9.6,5,Ee+16.2),ue.set(re-1.2,2.3,Ee+3)),!0}return!1},hint(B){return a.stage==="chest"&&Qt.t>1?(B.set(y(ii)+.4,1.2+a.high,v(ii)+1.6),!0):Se&&Se.done<0&&Se.t>2.5&&!c.seen?(_t[Se.pick].m.getWorldPosition(B),B.y+=.4,!0):!1},showAll(B){for(let[ue]of U)ue.frustumCulled=!B;qt.showAll(B),gn.showAll(B),It.showAll(B),B&&(qt.root.visible=!0);for(let ue of[z,...R.flatMap(re=>[re.root,re.snack,...re.shades]),...ne.flatMap(re=>[re.g,re.f]),me,Et,Ie,...Object.values(an),te,pt,...wt,mt,...U.flat()])ue.visible=B;B&&Ft.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:B=>a.place===3?It.gaze(B):0,tight:(B,ue)=>a.place===3&&It.tight(B,ue)||a.place<3&&bi(B-Os)<3,headroom:()=>a.mode==="title"?1:a.place===3?It.headroom():Os-a.run<15&&Os-a.run>-3?0:1,low:()=>a.place===3&&a.mode!=="title"?It.low():0,test:{sharks:ne,critters:qt,wild:gn,flock:It,met:u,FOOD:an,hp:L,SIP:Z,BEASTS:R,get toss(){return Ot},get bite(){return V},get shop(){return Se},get chest(){return Qt},petals:Ft,hats:_t}}}var{sin:gs,cos:d3,max:Dl,min:Mv,abs:Bg,exp:Ev,PI:Ph}=Math,Gg=(n,e,t)=>n<e?e:n>t?t:n,Pi=(n,e,t)=>n+(e-n)*t,D0=(n,e)=>1-Ev(-n*e),p3=n=>(n=Gg(n,0,1),n*n*(3-2*n)),Hg=n=>(n=Gg(n,0,1)-1,1+2.4*n*n*n+1.4*n*n),Yc=.53,N0=3.4,Vg=.72,Ua=-.3,Wg=.88,U0=[0,1.36,2.66],F0=.78;function Tv(n,e,t,i,s){let r=new Rt,o=new Rt,l=[...ao];r.visible=!1,r.add(o);let a=(p,b,C)=>{let R=new bt(p,b);return R.frustumCulled=!1,C.add(R),R},c=p=>{let b=new Rt;return p.add(b),b},g={},m=(p,b,C,R=i)=>{let[P,z]=g[p]||(g[p]=Uc(n,e,p,b));return a(P,t.mats[b==="teal"?0:1],C),a(z,R,C),C},f=m("botCab","teal",c(o)),x=m("botNose","teal",c(o)),_=a(n.get("botHips"),i,o),T=m("botHead","teal",c(o),s);T.rotation.order="YXZ";let d=[-1,1].map(p=>{let b=m("botArm","teal",c(o),s),C=c(b);a(g.botFore?g.botFore[0]:(g.botFore=Uc(n,e,"botFore","tray"))[0],t.mats[1],C);let R=g.botCuff||(g.botCuff=Uc(n,e,"botFore","teal",g.botFore[1]));return a(R[0],t.mats[0],C),a(R[1],s,C),C.position.y=-1.02,{g:b,fore:C,s:p,x:0,z:.2,b:.5}}),u=[-1,1].map((p,b)=>{let C=c(r),R=m(b?"botLegR":"botLegL","tray",c(C)),P=m("botBoot","teal",c(C)),z=[b,b+2].map(L=>({m:a(n.get("wheel"),s,C),from:n0[L],z:L<2?-.6:.6}));return{g:C,tray:R,boot:P,wheels:z,s:p,x:0,z:0}}),y=a(n.get("key"),s,o),v=0,w=0,A=0,S=0;return{root:r,torso:o,head:T,seat:l,key:y,land(p){w=Mv(1,p)},step(p,b,{k:C,speed:R,steer:P=0,lean:z=0,up:L=0,party:H=!1,five:F=0,face:k=0,look:M=0,spin:V=0,roll:O=0,still:U=!1}){let J=(me,je)=>p3((C-me)/(je-me)),le=Hg(J(.08,.66)),Z=J(.1,.6),Y=J(.3,.66),de=Hg((C-.48)/.34),ve=Hg((C-.7)/.3),De=Mv(1,R/9)*J(.8,1),ne=Math.floor(v*2);v+=p*(R>.5?.55+.35*De:0);let Xe=gs(v*2*Ph)*De,pe=L>.5&&C>.8?1:0;w*=Ev(-5*p),S+=(pe-S)*D0(12,p);let _e=w*d3(w*9)*.16;r.scale.set(Pi(1,Wg,le)*(1+_e*.4),Pi(1,Wg,le)*(1-_e),Pi(1,Wg,le)*(1+_e*.4)),A+=(k-A)*D0(5,p),r.rotation.set(0,A,0),r.position.x=.24*Xe*J(.8,1);let j=U?.05*Bg(gs(b*5.2))+(H?.22*Bg(gs(b*7)):0):.1*Bg(Xe),xe=Pi(Yc,N0,le);o.position.set(0,xe+(j-.16*J(0,.1)*(1-J(.1,.3)))*(C<1?C:1),Ua),o.rotation.set((.1*De-.16*S)*J(.7,1),-.16*Xe,(-z*1.4-.1*Xe+(U?(H?.1:.03)*gs(b*(H?7:2.1)):0))*J(.6,1),"YXZ"),f.position.set(0,-Yc,-Ua),x.position.set(0,-Yc,-Ua+.95*J(.34,.74)),_.scale.setScalar(Dl(.01,Y)),T.position.set(0,Pi(.9,1.77,ve),-.34),T.scale.setScalar(Dl(.01,ve)),T.rotation.set(-.1*De+.05*gs(b*2.3)+.12*S,Gg(M-P*1.2,-1,1),.07*gs(b*1.7)+.1*Xe),d.forEach(me=>{let je=me.s*Xe,Ze=.75*je,Et=.3+.12*De,ke=.75+.35*je;S>.5?(Ze=-.2,Et=2.35+.18*gs(b*17+me.s),ke=.25):F===me.s?(Ze=.55,Et=1.75+.1*gs(b*9),ke=.35):H?(Ze=.2,Et=me.s>0?2.45+.35*gs(b*9):1.5+.35*gs(b*7),ke=me.s>0?.35+.3*gs(b*9):.9):U&&(Ze=.08*gs(b*2.1),Et=.28+.05*gs(b*2.1+me.s),ke=.45);let Le=D0(11,p);me.x+=(Ze-me.x)*Le,me.z+=(Et-me.z)*Le,me.b+=(ke-me.b)*Le,me.g.position.set(me.s*Pi(.5,1.42,de),Pi(.9,1.47,de),Pi(0,-.25,de)),me.g.scale.setScalar(Dl(.01,de)),me.g.rotation.set(me.x,0,me.s*me.z*J(.5,.95)),me.fore.rotation.set(me.b,0,0)}),u.forEach(me=>{let je=Dl(0,-me.s*Xe),Ze=Dl(0,me.s*Xe),Et=S*me.s,ke=-.42*je+.16*Ze,Le=.26*je;S>.01&&(ke=Pi(ke,.75*Et,S),Le=Pi(Le,.1,S)),U&&H&&(ke=0,Le=.1*Dl(0,me.s*gs(b*7)));let We=D0(pe?10:16,p),Ge=J(.7,1);me.x+=(ke-me.x)*We,me.z+=(Le-me.z)*We,me.g.position.set(me.s*Vg,xe,Ua),me.g.rotation.set(me.x*Ge,-me.s*.3*je*Ge,me.s*me.z*Ge),me.tray.position.set(-me.s*Pi(Vg,.6,Z),Pi(-Yc,.1,Z),Pi(-Ua,-1.05,Z)),me.tray.rotation.x=Ph/2*Z,me.tray.scale.z=Pi(1,.77,Z),me.boot.position.set(0,-N0,-.05),me.boot.scale.setScalar(Dl(.01,Y)),Y<1&&(me.boot.position.y=Pi(-xe+.5,-N0,Y)),me.wheels.forEach(X=>{let ht=J(.12,.6);X.m.position.set(Pi(X.from[0]-me.s*Vg,0,ht),Pi(X.from[1]-xe,.52-N0,ht)+.5*gs(ht*Ph),Pi(X.from[2]-Ua,X.z-.05,ht)),X.m.rotation.x=O})});let He=J(.2,.62);y.position.set(0,Pi(U0[1]-Yc,.7,He)+.6*gs(He*Ph),Pi(U0[2]-Ua,.52,He)),y.rotation.z=V,y.scale.setScalar(Pi(F0,1.15,He));let tt=J(.18,.78);return l[0]=Pi(ao[0],-1.42,tt),l[1]=Pi(ao[1]-Yc,1.84,tt)+1.3*gs(tt*Ph),l[2]=Pi(ao[2]-Ua,-.25,tt),De>.2&&!pe&&Math.floor(v*2)!==ne}}}var{sin:Is,cos:Lh,exp:m3,max:Jc,min:$c,abs:Zc,hypot:Lv,floor:g3,PI:Dv}=Math,k0={surf:[.62,2.29,-.55,0],duck:[0,1.52,-1.9,0],teddy:[0,1.29,-2.8,0],horns:[0,1.62,-2.9,0],cat:[-.3,2.32,-.55,0],sunnies:[0,1.86,-1.4,0],flowers:[0,0,0,1],dog:[.5,1.07,1.72,1],flag:[-1,2.44,.14,1],balloons:[-1.08,1.5,2.5,1],pinwheel:[.96,2.44,.14,1],rocketL:[-1.36,1.18,1.18,1],rocketR:[1.36,1.18,1.18,1]},O0=Object.keys(k0),Nv=(n,e)=>{let t=new Map,i=[],s=[],r=[],o=[];for(let l=0;l<n.idx.length;l+=3){let a=[n.idx[l],n.idx[l+1],n.idx[l+2]];if(a.every(c=>e(n.pos[c*3],n.pos[c*3+1],n.pos[c*3+2])))for(let c of a){let g=t.get(c);g===void 0&&(g=i.length/3,t.set(c,g),i.push(...n.pos.slice(c*3,c*3+3)),s.push(...n.nrm.slice(c*4,c*4+4)),r.push(...n.col.slice(c*4,c*4+4))),o.push(g)}}return{pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}};function Ko(n,e,t,i=1e9){let{pos:s,idx:r}=n,[o,l,a]=e,[c,g,m]=t,f=i,x=-1;for(let A=0;A<r.length;A+=3){let S=r[A]*3,p=r[A+1]*3,b=r[A+2]*3,C=s[p]-s[S],R=s[p+1]-s[S+1],P=s[p+2]-s[S+2],z=s[b]-s[S],L=s[b+1]-s[S+1],H=s[b+2]-s[S+2],F=g*H-m*L,k=m*z-c*H,M=c*L-g*z,V=C*F+R*k+P*M;if(Zc(V)<1e-12)continue;let O=o-s[S],U=l-s[S+1],J=a-s[S+2],le=(O*F+U*k+J*M)/V;if(le<0||le>1)continue;let Z=U*P-J*R,Y=J*C-O*P,de=O*R-U*C,ve=(c*Z+g*Y+m*de)/V;if(ve<0||le+ve>1)continue;let De=(z*Z+L*Y+H*de)/V;De>1e-4&&De<f&&(f=De,x=A)}if(x<0)return null;let[_,T,d]=[r[x]*3,r[x+1]*3,r[x+2]*3],u=[0,1,2].map(A=>s[T+A]-s[_+A]),y=[0,1,2].map(A=>s[d+A]-s[_+A]),v=[u[1]*y[2]-u[2]*y[1],u[2]*y[0]-u[0]*y[2],u[0]*y[1]-u[1]*y[0]],w=Lv(...v)||1;return{p:[o+c*f,l+g*f,a+m*f],n:v.map(A=>A/w),d:f}}var Uv=(n,e)=>{let t=0,i=0;for(let{m}of n)t+=m.pos.length/3,i+=m.idx.length;let s=new Float32Array(t*3),r=new Int8Array(t*4),o=new Uint8Array(t*4),l=new Uint16Array(i),a=new fe,c=0,g=0;for(let{m,at:f,q:x,size:_}of n){let T=m.pos.length/3;for(let d=0;d<T;d++)a.fromArray(m.pos,d*3).multiplyScalar(_).applyQuaternion(x).add(f).toArray(s,(c+d)*3),a.set(m.nrm[d*4],m.nrm[d*4+1],m.nrm[d*4+2]).applyQuaternion(x),r[(c+d)*4]=a.x,r[(c+d)*4+1]=a.y,r[(c+d)*4+2]=a.z,r[(c+d)*4+3]=m.nrm[d*4+3];o.set(m.col,c*4);for(let d=0;d<m.idx.length;d++)l[g+d]=m.idx[d]+c;c+=T,g+=m.idx.length}return e({pos:s,nrm:r,col:o,idx:l})},Av=null,Rv=new fe(0,0,1),Cv=new fe(0,1,0);function x3(n,e,t){Av||=[-.72,-.24,.24].map(r=>{let o=Nv(n.toyGarland,(a,c,g)=>Zc(a-r)<.235&&g>2.62),l=o.pos.slice();for(let a=0;a<l.length;a+=3)l[a]-=r,l[a+1]-=1.33+.05*Is((r+.72)/.48*2),l[a+2]-=2.745;return{...o,pos:l}});let i=[],s=(r,o)=>{let l=Ko(e,r,o);if(!l)return;let a=i.length,c=new fe(...l.n);c.dot(new fe(...o))>0&&c.negate(),i.push({m:Av[a%3],at:new fe(...l.p),q:new Zn().setFromUnitVectors(Rv,c).multiply(new Zn().setFromAxisAngle(Rv,a*1.3)),size:t.size||1})};(t.side||[]).forEach((r,o)=>{for(let l of[-1,1])s([l*4,t.y+(t.wave??.05)*Is(o*2.2+l),r],[-l,0,0])});for(let[r,o]of t.back||[])s([r,o,6],[0,0,-1]);for(let[r,o]of t.top||[])s([r,6,o],[0,-1,0]);return Uv(i,Gt)}function z0(n,e,{low:t=.9,n:i=42,keep:s=[],size:r=1}){let{pos:o,idx:l}=e,a=[],c=0,g=7,m=()=>(g=g*16807%2147483647)/2147483647,f=[],x=new fe,_=new fe,T=new fe,d=new fe,u=new fe,y=new fe;for(let v=0;v<l.length;v+=3)d.fromArray(o,l[v]*3),u.fromArray(o,l[v+1]*3),y.fromArray(o,l[v+2]*3),c+=_.subVectors(u,d).cross(T.subVectors(y,d)).length(),a.push(c);for(let v=0;v<i*9&&f.length<i;v++){let w=m()*c,A=0,S=a.length-1;for(;A<S;){let P=A+S>>1;a[P]<w?A=P+1:S=P}let p=A*3;d.fromArray(o,l[p]*3),u.fromArray(o,l[p+1]*3),y.fromArray(o,l[p+2]*3);let b=m(),C=m();b+C>1&&(b=1-b,C=1-C),_.subVectors(u,d),T.subVectors(y,d);let R=_.clone().cross(T).normalize();x.copy(d).addScaledVector(_,b).addScaledVector(T,C),!(x.y<t||R.y<-.25||s.some(([P,z,L,H=.62])=>Lv(x.x-P,(x.y-z)*.5,x.z-L)<H)||f.some(P=>P.at.distanceToSquared(x)<.2*r*r))&&(Ko(e,[x.x+R.x*.02,x.y+R.y*.02,x.z+R.z*.02],[R.x,R.y,R.z],2.4)||f.push({m:n.woolTuft,at:x.clone(),q:new Zn().setFromUnitVectors(Cv,R).multiply(new Zn().setFromAxisAngle(Cv,m()*6)),size:r*(.62+m()*.42)}))}return Uv(f,Gt)}var y3=[.62,2.39,-.455],Iv=[-.595,.595],qg=new ji(0,0,0,"YXZ"),Pv=new Zn;function v3(n,[e,t,i]){let s=i.size||1,r=i.turn||0,o=i.side||0,l=i.tip||0,a=[],c=[],g=new fe,m=(p,b,C)=>Pv.setFromEuler(qg.set(p,b,C,"YXZ")),f=(p,b)=>{let C;if(o){let R=i.y-b*Lh(l)-p*Is(l),P=t+p*Lh(l)-b*Is(l),z=Ko(n,[o*9,R,P],[-o,0,0]);C=z&&z.p[0]*o>0?[z.p[0],R,P]:null}else{let R=e+Is(r)*p+Lh(r)*b,P=t+Lh(r)*p-Is(r)*b,z=Ko(n,[R,9,P],[0,-1,0]);C=z?[R,z.p[1],P]:null}return C&&{l:p,a:b,q:C,up:o?C[0]*o:C[1]}};for(let p of Iv)for(let b of[-.24,0,.24])for(let C of[-.1,0,.1]){let R=f((p+C)*s,b*s);R&&a.push(R)}for(let p=-1.44;p<1.46;p+=.12)for(let b of[-.18,0,.18]){let C=f(p*s,b*s*(Zc(p)>1.1?.5:1)),R=(p+.095)/1.6;C&&c.push({q:C.q,u:(.155-(R<0?.17:.06)*R*R)*s})}let x=p=>Jc(-9,...a.filter(p).map(b=>b.up)),_=x(p=>p.l<0),T=x(p=>p.l>0),d=Iv[1]*2*s,u=!i.flat&&_>-9&&T>-9?(_-T)/d:0,y=o&&!i.flat&&a.length?(x(p=>p.a<-.1*s)-x(p=>p.a>.1*s))/(.48*s):0;o?m(l,-Math.atan(u)*o,o*(-Dv/2+w3(Math.atan(y),.6))):m(Math.atan(u),r,0);let v=qg.clone(),w=new fe(0,1,0).applyQuaternion(Pv),A=new fe(e,o?i.y:0,t),S=-1e9;for(let{q:p,u:b=0}of[...a,...c])S=Jc(S,g.set(...p).sub(A).dot(w)-b);return A.addScaledVector(w,S-.025+(i.out||0)),{at:[A.x,A.y,A.z],tip:v.x,turn:v.y,roll:v.z,size:s}}var _3=null,b3=(n,[e,t,i])=>{let s=new Map;for(let r=0;r<n.pos.length;r+=3){let o=n.pos[r+1]-t;if(o>.13)continue;let l=n.pos[r]-e,a=n.pos[r+2]-i,c=`${Math.round(l/.09)},${Math.round(a/.09)}`,g=s.get(c);(!g||o<g[1])&&s.set(c,[l,o,a])}return[...s.values()]};function S3(n,e,[t,,i,s={}]){let r=s.size||1,o=.75*r,{pos:l,idx:a}=n,c=[],g=new ji(0,0,0,"YXZ"),m=new fe,f=new Map;for(let d=0;d<a.length;d+=3){let[u,y,v]=[a[d]*3,a[d+1]*3,a[d+2]*3];$c(l[u],l[y],l[v])<t+o&&Jc(l[u],l[y],l[v])>t-o&&$c(l[u+2],l[y+2],l[v+2])<i+o&&Jc(l[u+2],l[y+2],l[v+2])>i-o&&c.push(a[d],a[d+1],a[d+2])}let x=(d,u)=>{let y=Math.round(d/.04),v=Math.round(u/.04),w=y*4096+v;if(!f.has(w)){let A=Ko({pos:l,idx:c},[y*.04+.003,9,v*.04+.003],[0,-1,0]);f.set(w,A?A.p[1]:-9)}return f.get(w)},_=s.lean??.5,T=null;for(let d=-_;d<_+.01;d+=_/5||1)for(let u of s.level?[0]:[-.2,-.1,0,.1,.2]){g.set(d,s.turn||0,u);let y=e.map(A=>(m.set(...A).multiplyScalar(r).applyEuler(g),m.y-x(t+m.x,i+m.z))),v=$c(...y),w=0;for(let A of y)w+=$c(A-v,.3*r);w=w/y.length+.02*r*(Zc(d)+Zc(u)),(!T||w<T.air)&&(T={air:w,y:-v,tip:d,roll:u})}return{...s,at:[t,T.y-(s.sink??.03)*r,i],tip:T.tip,turn:s.turn||0,roll:T.roll,size:r}}var w3=(n,e)=>Jc(-e,$c(e,n));function Fv(n,e,t){let i=gt({lump:.4,freq:.7,round:!0}),s={},r=(R,P,z)=>{let L=new bt(R,i);return z&&L.position.set(...z),L.frustumCulled=!1,P.add(L),L},o=(R,P,z)=>r(n.get(R),P,z);for(let R of O0){let P=new Rt,z=new Rt;P.rotation.order="YXZ",P.add(z),z.visible=!1,s[R]={seat:P,g:z,t:9}}let l=(R,P,z)=>r(z||n.get(R),s[P].g,k0[P].slice(0,3).map(L=>-L)),a=[l("toySurf","surf"),r(n.get("toyBoard"),s.surf.g,y3.map(R=>-R))];l("toyDuck","duck"),l("toyTeddy","teddy"),l("toyHorns","horns"),l("toyPuss","cat"),l("toySunnies","sunnies");let c=l("toyGarland","flowers"),g=c.geometry,m=s.dog.g,f=o("pup",m),x=o("pupHead",m,[0,.78,-.06]),_=o("pupTail",m,[0,.2,.33]),T=s.flag.g,d=s.balloons.g;o("toyFlag",T),o("balloons",d);let u=s.pinwheel.g;o("pinStick",u);let y=o("pinWheel",u,[0,.9,.07]),v=["rocketL","rocketR"].map((R,P)=>(l("",R,Gt(Nv(e.toyRockets,z=>P?z>0:z<0))),o("flame",s[R].g,[0,0,.92]))),w=R=>R==="rockets"?[s.rocketL,s.rocketR]:[s[R]],A=new Map,S=R=>{let P=R.c.toys,z={};for(let L of O0){if(L==="flowers"){z[L]=R.id==="ute"?{to:t[1],at:[0,0,0],geo:g}:P.flowers?{to:R.seatFor(P.flowers.on,1),at:[0,0,0],geo:x3(e,R.surface(P.flowers.on),P.flowers)}:null;continue}let H=R.id==="ute"?k0[L]:L==="rocketL"&&P.rockets?[P.rockets[0]&&-P.rockets[0],...P.rockets.slice(1)]:L==="rocketR"?P.rockets:P[L];if(!H){z[L]=null;continue}let[F,k,M,V={}]=H;if(R.id==="ute"){z[L]={to:t[V],at:[F,k,M],turn:L==="dog"?-.25:0};continue}if(L==="surf"&&typeof M=="object"){z[L]={to:R.seatFor(M.on,k),...v3(R.surface(M.on),H)};continue}if(F===null){let O=L==="rocketL"?-1:1,U=Ko(R.surface(V.on),[O*6,k,M],[-O,0,0]);F=U?U.p[0]-O*.02:O}if(k===null&&L==="cat"){z[L]={to:R.seatFor(V.on,M),...S3(R.surface(V.on),_3||=b3(e.toyPuss,k0.cat),H)};continue}if(k===null){let O=Ko(R.surface(V.on),[F,9,M],[0,-1,0]);k=O?O.p[1]:1}z[L]={to:R.seatFor(V.on,M),at:[F,k,M],...V}}if(P&&z.surf&&((P.rockets||[])[3]||{}).board){let{at:L,tip:H,turn:F,roll:k,size:M}=z.surf,V=new fe(0,1,0).applyEuler(qg.set(H,F,k,"YXZ")).multiplyScalar(.13*M+.2*P.rockets[3].size);z.rocketB=[L[0]+V.x,L[1]+V.y,P.rockets[2]+.1]}return A.set(R,z),z},p=null,b=[],C=()=>{let R=p&&A.get(p);R&&R.rocketB&&s.rocketR.seat.position.set(...b.includes("surf")?R.rocketB:R.rocketR.at)};return{all:s,fit(R){if(p===R)return;p=R;let P=A.get(R)||S(R);a.forEach((z,L)=>{z.visible=R.id==="ute"==!L});for(let z of O0){let{seat:L}=s[z],H=P[z];if(!H){L.removeFromParent();continue}H.to.add(L),L.position.set(...H.at),L.rotation.set(H.tip||0,H.turn||0,H.roll||0),L.scale.setScalar(H.size||1),H.geo&&(c.geometry=H.geo)}C()},show(R){b=R;for(let{id:P}of fr)for(let z of w(P))z.g.visible=R.includes(P);C()},pop(R){for(let P of w(R))P.g.visible=!0,P.t=0},boost:0,get flames(){return v},get lit(){return s.rocketL.g.visible},step(R,P,z,L,H){let F=$c(1,z/9),k=.2+.8*F;for(let M of O0){let V=s[M];V.t>1.2||(V.t+=R,V.g.scale.setScalar(V.t>1.2?1:Jc(.01,1-m3(-V.t*6)*Lh(V.t*15))))}m.visible&&(x.rotation.set(.1*Is(P*2.3),H*.8,.1*Is(P*1.3)),_.rotation.z=.7*Is(P*13),f.rotation.z=-L*.25,m.position.y=.03*Zc(Is(P*9))*F),T.visible&&T.rotation.set(.1*k+.05*Is(P*7),.35*Is(P*6)*k,.07*Is(P*5)-L*.4),d.visible&&d.rotation.set(.32*k+.08*Is(P*2.7),0,.12*Is(P*2.1)-L*.6+.12),u.visible&&(y.rotation.z-=R*(1.2+z*1.1)),s.rocketL.g.visible&&v.forEach((M,V)=>{let O=this.boost,U=1+.55*O;M.scale.set(U,U,.45+.75*F+1.5*O+(.18+.22*O)*Is(P*31+V*2)),M.rotation.z=g3(P*12+V)*1.3%(Dv*2)})}}}var{sin:Ri,cos:Yg,max:H0,min:$g,abs:M3,exp:E3,floor:Jg,PI:Ps}=Math,Fa=(n,e)=>1-E3(-n*e),Kc=(n,e,t)=>n+(e-n)*t,Zg=(n,e,t)=>n<e?e:n>t?t:n,B0=n=>(n=Zg(n,0,1),n*n*(3-2*n)),T3=n=>"car"+n[0].toUpperCase()+n.slice(1);function A3(n,e,t){let{pos:i,nrm:s,col:r,idx:o}=n,l=[],a=[],c=[],g=[],m=new Map,f=T=>(i[T*3+2]-e)*t,x=T=>{let d=m.get(T);if(d===void 0){d=l.length/3,m.set(T,d),l.push(i[T*3],i[T*3+1],i[T*3+2]);for(let u=0;u<4;u++)a.push(s[T*4+u]),c.push(r[T*4+u])}return d},_=(T,d)=>{let u=T<d?`${T},${d}`:`${d},${T}`,y=m.get(u);if(y===void 0){let v=f(T)/(f(T)-f(d));y=l.length/3,m.set(u,y);for(let w=0;w<3;w++)l.push(Kc(i[T*3+w],i[d*3+w],v));for(let w=0;w<4;w++)a.push(Math.round(Kc(s[T*4+w],s[d*4+w],v))),c.push(Math.round(Kc(r[T*4+w],r[d*4+w],v)))}return y};for(let T=0;T<o.length;T+=3){let d=[o[T],o[T+1],o[T+2]],u=[];for(let y=0;y<3;y++){let v=d[y],w=d[(y+1)%3];f(v)>=0&&u.push(x(v)),f(v)>=0!=f(w)>=0&&u.push(_(v,w))}for(let y=2;y<u.length;y++)g.push(u[0],u[y-1],u[y])}return Gt({pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(c),idx:l.length/3>65535?new Uint32Array(g):new Uint16Array(g)})}function zv({kit:n,M:e,ute:t,scene:i,fetchFile:s}){let r=gt({lump:.45,freq:.36,round:!0}),o=gt({lump:.4,freq:.7,round:!0}),l={},a={},c=(T,d,u=o,y)=>{let v=new bt(n.get(T,y),u);return v.frustumCulled=!1,d.add(v),v},g=(T,d)=>{let u=new Rt;return d&&u.position.set(...d),T.add(u),u},m=new _i(2,2,5,5);m.rotateX(-Ps/2);{let T=m.attributes.uv;for(let d=0;d<T.count;d++)T.setY(d,1-T.getY(d))}let f=new bt(m,jn(null,.66));f.renderOrder=-3,f.material.depthTest=!1,f.frustumCulled=!1,f.visible=!1,f.position.y=.055,i.add(f);function x(T,d){let u=Lc(T),y=T3(T),v=g(t);v.visible=!1;let w=(u.cut===void 0?[0]:[0,1]).map(()=>{let k=g(v);return{g:k,shell:g(k)}}),A=w[w.length-1],S=k=>u.cut===void 0||k<u.cut?w[0]:A,p=u.walks||u.float!==void 0?g(w[0].shell):w[0].shell,b=c(y,p,r),C=(u.wheels||[]).map(([k,M,V,O,U,J,le])=>{let Z=S(M),Y=g(Z.g,[k,V,M]),de=c(U,Y,o,le?{hub:u.rims||null}:void 0),ve=V/(U==="wheel"?.52:.5);return de.scale.set(ve*O,ve,ve),{hub:Y,w:de,x:k,y:V,z:M,r:V,up:0,steers:J}}),R=null,P={id:T,c:u,root:v,halves:w,wheels:C,body:p,mate:u.mate,driver:u.driver,mateIn:u.walks||u.float!==void 0?p:S(u.mate[2]).shell,driverIn:u.walks||u.float!==void 0?p:S(u.driver[2]).shell,shadow:d,move:()=>!1,fleece:null,head:null,perch:null,front:0,back:0,seatFor:(k,M)=>k==="head"?P.head:u.walks||u.float!==void 0?p:S(M).shell,surface:k=>e[k==="head"?y+"Head":y],part(k){if(!(u.cut===void 0||k===!b.visible)&&(b.visible=!k,k&&!R&&(R=[-1,1].map((M,V)=>{let O=w[V].shell,U=new bt(A3(e[y],u.cut,M),r),J=c(y+"Cut",O,o);return U.frustumCulled=!1,O.add(U),J.position.z=u.cut+M*.059,[U,J]})),R))for(let M of R)for(let V of M)V.visible=k}};kv[T]&&(P.move=kv[T]({car:P,c:u,own:y,add:c,group:g,fine:o,skin:r,kit:n,body:p,root:v}));let{pos:z}=e[y],[L,H,F]=u.perch;P.perch=[L,H??(Ko(e[y],[L,9,F],[0,-1,0])||{p:[0,1.4]}).p[1],F];for(let k=2;k<z.length;k+=3)P.front=H0(P.front,-z[k]),P.back=H0(P.back,z[k]);return P.fleece=new bt(z0(e,e[y],{low:.95,keep:[u.mate,[u.driver[0],u.driver[1]+.6,u.driver[2]]]}),o),P.fleece.frustumCulled=!1,P.fleece.visible=!1,p.add(P.fleece),P}function _(T){return l[T]?Promise.resolve(l[T]):a[T]||=s(`rides/${T}.bin`).then(d=>{for(let[y,v]of Object.entries(th(d)))e[y]||(e[y]=v);let u=new or(new Uint8Array(d,d.byteLength-65536,65536),256,256,_c);return u.magFilter=Di,u.minFilter=Mr,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,l[T]=x(T,u)}).catch(d=>{throw delete a[T],d})}return{load:_,made:l,shade:f,dress(T){f.material.uniforms.map.value=T.shadow,f.scale.set(T.c.shade,1,T.c.shade)}}}var Xg=({hip:n,front:e,wide:t,back:i,neck:s,tail:r,beat:o,stride:l=.5,brisk:a=1})=>({own:c,add:g,group:m,body:f,car:x})=>{let _=[[-t,e],[t,e],[-t,i],[t,i]].map(([A,S])=>{let p=m(x.halves[0].shell,[A,n,S]);return g(c+"Leg",p),p}),T=m(f,s),d=m(f,r);g(c+"Head",T),g(c+"Tail",d),T.rotation.order="YXZ",x.head=T;let u=0,y=0,v=0,w=0;return(A,S,p)=>{let b=p.brace?0:$g(1,p.speed/9),C=p.speed>.4&&!p.brace?(1.1+b*1.9)*a:0,R=Jg(u*2),P=p.up>.4&&!p.brace,z=p.fun>0?Ri((1.6-p.fun)/1.6*Ps):0;u+=C*A,_.forEach((F,k)=>{let M=(u+o[k])*2*Ps,V=p.brace?(k<2?.13:-.13)+.035*Ri(S*2.3+k%2*Ps):P?k<2?Kc(.8,1.4,p.dive):-.8:z&&k<2&&w?1.1*z+.25*Ri(S*14+k*3):C?Ri(M)*(.14+l*b):0;F.rotation.x+=(V-F.rotation.x)*Fa(P?9:30,A),F.position.y=n+(P||!C?0:H0(0,Yg(M))*.16*b)});let L=C?M3(Ri(u*2*Ps+.6)):0;w=a>1?1:0,f.position.y=L*.12*b+.02*Ri(S*2.1)+.3*z*w,f.rotation.set((C?.03*b*Ri(u*4*Ps):0)+.2*z*w,0,p.brace?.035*Ri(S*2.3):.022*b*Ri(u*2*Ps));let H=.5*Ri(S*.7)*H0(0,Ri(S*.23));return y+=((p.look!==null?Zg(p.look,-.8,.8):-p.steer*1.1+H)*(1-p.dive)-y)*Fa(4,A),v+=((p.shock?.35:.05*Ri(S*1.5)+.07*Ri(u*4*Ps+1)*b+.42*z*(1-w))-.5*p.dive-v)*Fa(9,A),T.rotation.set(v,y,.04*Ri(S*1.9)),d.rotation.set(-.35*b-.1*Ri(S*2.3),0,.42*Ri(S*3.1)*(.5+.5*Ri(S*.9))),!!C&&!P&&Jg(u*2)!==R}},R3=[.46,1.46,-.72],C3=[0,1.78,-1.62],I3=[0,-1.42,0],Ov=[[.62,.02,.02],[-.1,.36,.3],[-.34,1.72,1.7]],P3=n=>{let e=Zg(n,-1,1),t=e<0?0:1,i=e<0?e+1:e;return Ov[t].map((s,r)=>Kc(s,Ov[t+1][r],i))},kv={cow:Xg({hip:1.16,front:-.66,wide:.38,back:.98,neck:[0,1.66,-.86],tail:[0,1.8,1.36],beat:[0,.5,.55,.05]}),unicorn:Xg({hip:1.28,front:-.62,wide:.29,back:.84,neck:[0,1.72,-.72],tail:[0,1.82,1.22],beat:[0,.5,.55,.05],stride:.62,brisk:1.12}),camel:Xg({hip:1.36,front:-.66,wide:.3,back:.88,neck:[0,1.74,-.92],tail:[0,1.8,1.18],beat:[0,.5,.08,.58],stride:.46,brisk:.86}),hover({own:n,add:e,group:t,body:i}){let s=[-.6,.6].map(o=>{let l=t(i,[o,1.52,2]);return e(n+"Fan",l),l}),r=0;return(o,l,a)=>(r+=o*(9+a.speed*1.6+(a.fun>0?14:0)),s.forEach((c,g)=>{c.rotation.z=g?r:-r}),!1)},ship({add:n,group:e,body:t}){let i=[-.92,.92].map(s=>{let r=e(t,[s,.7,1.9]);return n("flame",r).scale.setScalar(1.35),r});return(s,r,o)=>{let l=$g(1,o.speed/9)+(o.fun>0?.8:0);return i.forEach((a,c)=>{a.scale.set(1,1,.45+.75*l+.18*Ri(r*31+c*2)),a.rotation.z=Jg(r*12+c)*1.3%(Ps*2)}),!1}},digger({c:n,own:e,add:t,group:i,fine:s,root:r,car:o}){let l=i(o.halves[0].shell,R3),a=i(l,C3),c=i(a,I3);t(e+"Boom",l),t(e+"Dipper",a),t(e+"Bucket",c);let g=0,m=0,f=0,x=0,_=0,T=0;o.arm=l,o.bucket=c;let d=26,u=1.32,y=.345,v=2*Ps*y+4*u,w=t(e+"Pad",r).geometry;r.children.pop();let A=[0,1].map(p=>{let b=new Gi(w,s,d*2);return b.frustumCulled=!1,b.instanceMatrix.setUsage(il),o.halves[p].g.add(b),b}),S=new wr;return(p,b,C)=>{T+=C.speed*p;let R=$g(1,C.speed/9),P=C.dive,z=C.fun>0?1-C.fun/1.6:0,L=z?B0(z/.26)*(1-B0((z-.56)/.4)):0,H=z?B0((z-.28)/.3)*(1-B0((z-.86)/.14)):0,F=Fa(9,p),k=C.party&&!z?.5+.5*Ri(b*6):C.lift||0;g+=(k-g)*Fa(5.5,p),m+=((C.swing||0)-m)*Fa(5,p);let[M,V,O]=P3(Kc(g,-1,L)*(1-P));f+=(M+.03*Ri(b*1.3)+.02*R*Ri(b*9)+.3*P-f)*Fa(14,p),x+=(V+.04*Ri(b*1.3+1)+.5*P-x)*Fa(14,p),_+=(O+.04*Ri(b*1.7)+.95*H-_)*F,l.rotation.set(-f,-C.steer*.35-.42*m,0),a.rotation.x=x,c.rotation.x=-_;let U=[0,0];for(let J=0;J<d*2;J++){let le=(J%d/d*v-T)%v;le<0&&(le+=v);let Z,Y,de;if(le<2*u)Z=2*y,Y=u-le,de=0;else if(le<2*u+Ps*y){let De=(le-2*u)/y;Z=y+y*Yg(De),Y=-u-y*Ri(De),de=De}else if(le<4*u+Ps*y)Z=0,Y=-u+le-2*u-Ps*y,de=Ps;else{let De=(le-4*u-Ps*y)/y;Z=y-y*Yg(De),Y=u+y*Ri(De),de=Ps+De}let ve=Y<n.cut?0:1;S.position.set(J<d?-.82:.82,Z+.075,Y),S.rotation.set(de,0,0),S.updateMatrix(),A[ve].setMatrixAt(U[ve]++,S.matrix)}return A.forEach((J,le)=>{J.count=U[le],J.instanceMatrix.needsUpdate=!0}),!1}}};var{sin:xs,cos:Bv,max:Hv,min:L3,abs:Vv,exp:D3,PI:Nl}=Math,Dh=(n=0,e=0,t=0)=>new fe(n,e,t),Nh=(n,e)=>1-D3(-n*e),Uh=(n,e,t)=>n+(e-n)*t,Kg=.55,Fh={mate:[0,2.76,.86],driver:[0,2.66,-.22]},N3=[[-1,-.9],[1,-.9],[-1,2],[1,2]],U3=[0,.5,.55,.05];function Wv(n){let e=new Rt,t=new Rt,i=new Rt,s=new Rt,r=[Dh(),Dh(),Dh(),Dh()],o=gt({lump:.5,freq:.2,round:!0}),l=gt({lump:.4,freq:.6,round:!0}),a=(u,y,v)=>{let w=new bt(n.get(u),y);return w.frustumCulled=!1,v.add(w),w};e.add(t,s),t.scale.setScalar(Kg),t.add(i),a("rideBody",o,i),a("dinoNeck",gt({lump:.5,freq:.2,round:!0,neck:r}),i);let c=new Rt;c.rotation.order="YXZ",i.add(c),a("dinoHead",l,c);let g=a("dinoJaw",l,c);g.position.y=-.08;let m=N3.map(([u,y])=>{let v=new Rt;return v.position.set(u,3,y),a("rideLeg",o,v),t.add(v),v}),f=a("saddle",gt({lump:.4,freq:.5,round:!0}),s),x=Dh(0,8.3,-4.9),_=0,T=0,d=0;return e.visible=!1,{root:e,deck:s,head:c,hide(u){let y=u.rideBody,v=u.saddle,w=y.pos.length/3;return{pos:new Float32Array([...y.pos.map(A=>A*Kg),...v.pos]),idx:new Uint32Array([...y.idx,...[...v.idx].map(A=>A+w)])}},colour(u){f.geometry=n.get("saddle",{blanket:u})},step(u,y,{speed:v,steer:w,up:A,brace:S,shock:p,party:b,look:C,dive:R=0,low:P=!1}){let z=S?0:L3(1,v/9),L=v>.4&&!S?.9+z*1.75:0,H=Math.floor(_*2);_+=L*u;let F=.12+.46*z,k=A>.4&&!S;m.forEach((le,Z)=>{let Y=(_+U3[Z])*2*Nl,de=S?(Z<2?.1:-.1)+.03*xs(y*2.3+Z%2*Nl):k?Z<2?Uh(.75,1.5,R):-.75:L?xs(Y)*F:0;le.rotation.x+=(de-le.rotation.x)*Nh(k?9:30,u),le.position.y=3+(k||!L?0:Hv(0,Bv(Y))*.42*z)});let M=L?Vv(xs(_*2*Nl+.6)):0,V=M*.34*z+.05*xs(y*2.1);i.position.y=V,i.rotation.set(L?.035*z*xs(_*4*Nl):0,0,.03*z*xs(_*2*Nl)),s.position.y=V*Kg,s.rotation.set(i.rotation.x*.8,0,i.rotation.z*.8);let O=.55*xs(y*.7)*Hv(0,xs(y*.23)),U=C!==null?C:-w*1.5+O;d+=(U-d)*Nh(4,u),x.x+=(-xs(d)*2.6-x.x)*Nh(5,u),x.y+=((p?9:(P?6.6:8.3)+.35*xs(_*4*Nl)*z+.15*xs(y*1.4))-x.y)*Nh(8,u),x.z=Uh(P?-5.3:-4.9,-4.2,Vv(xs(d))),R&&(x.x*=1-R,x.y=Uh(x.y,3.7,R),x.z=Uh(x.z,-7.2,R),d*=1-R),c.position.copy(x);let J=p?.35:-.12+.1*xs(_*4*Nl+1)*z;return c.rotation.set(J,d*.9,.06*xs(y*1.9)),T+=((p||b?.55+.2*xs(y*14):.1+.05*xs(y*2.4))-T)*Nh(14,u),g.rotation.x=-T,r[0].set(0,3.55,.1),r[3].copy(x),r[2].set(x.x+xs(d)*1.9,x.y+.7*(1-R),x.z+Bv(d)*2.2),r[1].set(x.x*.12,Uh(P?5.9:6.6,3.7,R),-2.7),L&&!k&&Math.floor(_*2)!==H}}}var{sin:qn,cos:xr,max:di,min:jo,abs:ki,exp:Xv,sign:Ul,hypot:jc,atan2:Fl,asin:Yv,random:Qg,floor:Gv,PI:yr}=Math,bo=(n=0,e=0,t=0)=>new fe(n,e,t),Vi=(n,e,t)=>n<e?e:n>t?t:n,Ws=(n,e)=>1-Xv(-n*e),Qo=(n,e,t)=>n+(e-n)*t,Lr=n=>(n=Vi(n,0,1),n*n*(3-2*n)),Oa={hip:[.27,.6,.04],arm:[.36,1.02,-.2],tail:[0,.72,.3],neck:[0,1.22,-.06],jaw:[0,.2,-.14]},V0=1.12,jg=bo(0,.5,-.05),e1=bo(0,-.52,-.95),F3=bo(0,-.47,-.57),qv=[Yv(-.52/e1.length()),e1.length()],O3=new Zn().setFromAxisAngle(bo(1,0,0),-yr/2);function k3(n){let e=gt({lump:.4,freq:.6,round:!0}),t=new Rt,i=new Rt,s=(b,C)=>{let R=new Rt;return R.position.set(...b),C.add(R),R},r=(b,C,R)=>{let P=new bt(n.get(b),e);return P.frustumCulled=!1,R&&(P.scale.x=-1),C.add(P),P};t.scale.setScalar(V0),t.add(i),r("babyBody",i);let o=s(Oa.tail,i),l=s(Oa.neck,i),a=s(Oa.jaw,l);r("babyTail",o),r("babyHead",l),r("babyJaw",a);let c=r("babyLids",l);o.rotation.order=l.rotation.order="YXZ";let g=r("eggTop",l);g.scale.setScalar(.66),g.position.set(.04,.34,.1),g.rotation.set(-.12,.4,-.1);let m={babyPuffer:"babyBeanie",babyCoat:"babyHood"},f=(b,[C,R,P],z)=>[-1,1].map(L=>{let H=s([L*C,R,P],z);return r(b,H,L<0),H}),x=f("babyLeg",Oa.hip,t),_=f("babyArm",Oa.arm,i),T=Object.keys(m).map(b=>[r(b,i),r(m[b],l),...[0,1].map(C=>r(b+"Arm",_[C],!C))]),d=0,u=0,y=0,v=2,w=0,A=0,S=0,p=bo();return{root:t,head:l,cap:g,mouth:p,skin:e,wear(b){T.forEach((C,R)=>C.forEach((P,z)=>{P.visible=R===b&&(z!==1||!g.visible)}))},land(b=1){y=b},step(b,C,{speed:R,up:P,rise:z=0,trick:L=0,kind:H=0,swim:F=0,want:k=0,look:M=[0,0],glad:V=!1,steer:O=0,eating:U=!1}){let J=jo(1,R/7),le=P>.12&&!F,Z=F?2:R>.4?1.7+J*2:0,Y=Gv(d*2);d+=Z*b;let de=d*2*yr,ve=1-J;y*=Xv(-6*b);let De=y*xr(y*9)*.22+(le?-Vi(z*.02,-.1,.12):0)-.02*qn(C*2.6)*ve,ne=le||F?0:ki(qn(de))*.13*J+(V?ki(qn(C*8))*.2:0);t.scale.set(V0*(1+De*.55),V0*(1-De),V0*(1+De*.55)),i.position.y=ne;let Xe=le?-.1:-.2*J;return i.rotation.set(Qo(Xe,.5,F),0,.07*qn(de)*J-O*.16+(V?.1*qn(C*8):0)),x.forEach((pe,_e)=>{let j=de+_e*yr,xe=F?qn(j)*.7+.5:le?_e?.7:-.5:Z?qn(j)*.95*J:0;pe.rotation.x+=(xe-pe.rotation.x)*Ws(le?12:40,b),pe.position.y=Oa.hip[1]+(le||F||!Z?ne*.8:di(0,xr(j))*.2*J),pe.position.z=Oa.hip[2]+(le?0:.03)}),_.forEach((pe,_e)=>{let j=_e?1:-1,xe=U?0:V?2.5+.35*qn(C*13+_e):le?1.9:0,He=xe||(F?1+.7*qn(de+_e*yr):.35+.45*qn(de+_e*yr)*J+.08*qn(C*2.2+_e));pe.rotation.x+=(He-pe.rotation.x)*Ws(U?34:16,b),pe.rotation.z+=((xe?j*.55:j*.22)-pe.rotation.z)*Ws(12,b)}),S+=(V?9:2.6+5*J)*b,o.rotation.set(-.1+(le?-.35:0)+.1*qn(de*2)*J,(.22+.16*J+(V?.3:0))*qn(S)+O*.35,0),w+=(Vi(M[0],-1.1,1.1)-w)*Ws(7,b),A+=(Vi(M[1],-.5,.6)-A)*Ws(7,b),l.position.y=Oa.neck[1]+ne*.12,l.rotation.set(-i.rotation.x*.85+A+.06*qn(de*2+.8)*J+(V?.16:0),w-O*.2,.09*qn(C*1.7)*ve-i.rotation.z*.7),u+=(di(k,V?.55:.07+.05*qn(C*2.4))-u)*Ws(22,b),a.rotation.x=-u,(v-=b)<0&&(v=1.6+Qg()*3.2),c.visible=v<.12,i.updateWorldMatrix(!0,!0),p.set(0,.22,-.62).applyMatrix4(l.matrixWorld),!le&&!F&&!!Z&&Gv(d*2)!==Y}}}function $v(n,{G:e,ute:t,scene:i,shade:s,camera:r,coins:o,coinX:l,coinS:a,ours:c,ahead:g,roadX:m,roadSlope:f,gap:x,fork:_,act:T,sound:d,level:u,rivers:y,FOLLOW:v,END:w}){let A=k3(n),{root:S}=A,p=(j,xe=i)=>{let He=new bt(n.get(j),A.skin);return He.frustumCulled=!1,He.visible=!1,xe.add(He),He},b=new Rt,C=new Rt;i.add(b),b.add(C),C.add(S),b.visible=!1;let R=p("eggWhole"),P=[p("eggTop"),p("eggBottom")].map(j=>({m:j,t:9,v:bo(),r:bo()})),z=bo(),L=bo(),H=12,F=1.5,k=12,M={on:!1,player:!1,idle:99,x:0,y:0,press:0,run:6,o:-3,vs:0,vo:0,h:0,vh:0,yaw:0,kind:0,air:0,long:.85,twist:0,eat:0,chew:0,hatch:-1,capT:0,swim:0,wet:!1,happy:0,side:-1,target:null,leapt:null,squeak:0,ride:0,bump:0,held:0,whip:null,mouth:A.mouth,root:b,tot:A,egg:R,fresh(j,xe){Object.assign(M,{on:j,idle:M.player?0:99,vs:0,vo:0,h:xe?13:0,vh:xe?-1:0,yaw:0,twist:0,eat:0,chew:0,swim:0,wet:!1,happy:xe?1.6:0,side:-1,run:e.run+5.5,o:e.mode==="title"?0:-3.2,target:null,leapt:null,ride:0,bump:0,held:0,whip:null,hatch:j&&!xe&&e.mode!=="title"?0:-1,press:0,air:xe?.01:0,long:1.2,kind:0}),A.cap.visible=M.hatch>=0,M.capT=0;for(let He of P)He.t=9;R.visible=!1,b.visible=j&&M.hatch<0,s.visible=!1},join(){M.on||e.stage!=="go"||(M.fresh(!0,!1),M.side=e.o>0?-1:1,M.run=e.run+7*e.f,M.o=Vi(e.o+M.side*3.4,-6,6),M.hatch=-.55,d.whee())},takes(j,xe,He,tt){if(!M.on||M.leapt||e.stage!=="go"&&e.stage!=="shop")return!1;let me=M.hatch>-.9,je=me?R.position:b.position,Ze=ki(xe-je.x),Et=ki(He+je.z),ke=je.y;return me?M.hatch>-.15&&j.kind!=="loon"&&Ze<1.4&&Et<1.4&&tt<2.7:j.kind==="loon"?j.low&&Ze<1.9&&Et<1.9&&M.h>.35||Ze<1&&Et<1.3&&ke+2.8>tt-1.9&&ke<tt+.8:j.kind==="high"||M.ride>.3?Ze<1.4&&Et<1.4&&ke+2.8>tt-.85&&ke<tt+1.1:Ze<1.5&&Et<1.5&&ke<tt+1.1},bite(j,xe,He,tt){A.head.worldToLocal(L.copy(xe)).sub(jg);let me=di(.01,L.length());j.big=He,j.way=[Fl(L.x,-L.z),Yv(Vi(L.y/me,-1,1)),me],j.turned=(j.turned||new Zn).setFromEuler(tt)},gulp(j,xe,He,tt){let me=Lr(xe/.72),je=Vi((xe-.72)/.28,0,1),Ze=Qo(Qo(j.big,.45,me),.16,je),Et=.54*Ze,[ke,Le,We]=j.way,Ge=ke*(1-me),X=Qo(Le,qv[0],me);xe<.92&&(M.eat=.05);let ht=di(Qo(We,qv[1],me),.64+Et+.21*di(0,xr(Ge)*xr(X+.22))**3+.4*di(0,qn(X))**4),Dt=ht*qn(X),_t=di(ht*xr(X),(.54+Et)*Lr((Dt+2.25)/.35)*Lr((-.35-Dt)/.3));return A.head.localToWorld(He.set(_t*qn(Ge),Dt,-_t*xr(Ge)).lerp(F3,je).add(jg)),A.head.getWorldQuaternion(tt).multiply(O3),tt.slerp(j.turned,1-me),Ze},over:(j,xe,He,tt,me)=>M.on&&b.visible?di(xe,Qo(xe,b.position.y+2.95+.62*tt,Lr((2.5-jc(j-b.position.x,He-b.position.z))/1.2)*Lr(me*5))):xe,lips:j=>A.head.localToWorld(j.copy(e1).add(jg)),out:bo(0,0,-1),ate(){M.eat=0,M.chew=.42,M.happy=di(M.happy,0),d.nibble()},hop(j=1){if(M.on){if(M.hatch>=0){M.hatch=di(M.hatch,.9);return}M.squeak<=0&&(d.squeak(M.kind),M.squeak=.16),M.h<.05||M.swim>.5?(M.vh=7.4*j,M.h=di(M.h,.01),M.air=.001,M.long=2*M.vh/17,M.kind=(M.kind+1)%4,M.swim>.5&&T.drops(z.copy(b.position).setY(.2),9,2.6),M.capT>1.5&&A.cap.visible&&ne()):M.twist<=0&&(M.twist=.5),M.eat=di(M.eat,.2)}},step(j,xe){if(!M.on)return;let He=e.mode!=="title",tt=e.back?-1:1,me=(M.run-e.run)*e.f,je=M.o-e.o;for(M.squeak-=j,M.idle+=j,(ki(M.x)>.25||ki(M.y)>.25||M.press)&&(M.idle=0);M.press>0;)M.press--,M.hop();for(let G of P)Xe(G,j);if(M.hatch>-.9&&(pe(j,xe,me),M.hatch>=0||R.visible))return;let Ze=M.player&&M.idle<k,Et=e.stage==="chest"||e.stage==="open"||e.stage==="end",ke=u().cutting,Le=e.stage==="shop",We=0,Ge=0,X=e.stage!=="go"||ke;if(Ze&&He&&!Et&&!ke?(We=M.x*tt,Ge=-M.y*tt*e.f):He&&!X&&([We,Ge]=le(me)),!He){Z(j,xe,0,e.speed);return}if(M.leapt||e.stage==="leap"||e.stage==="gone"){_e(j,xe);return}if(Et||ke||Le){let G=Et?[e.place===2?4.2:De[0],De[1]]:Le?[9.5,5.4]:[8.4,-2.6],Ne=G[1]+(Ze&&Et?M.x*.8:0),Ke=Ne-M.o,pt=G[0]-me,K=jc(Ke,pt),Be=jo(7,K*4);M.vs+=((K>.05?pt/K*Be*e.f:0)-M.vs)*Ws(10,j),M.vo+=((K>.05?Ke/K*Be:0)-M.vo)*Ws(10,j),M.run+=M.vs*j,M.o+=M.vo*j,J(j,-8,8),Z(j,xe,M.vo,M.vs);return}let ht=e.f*e.speed*(e.turn>0?xr(e.spin)*e.f:1),Dt=jo(H,(w-3.4-e.run)*e.f>0&&e.f>0?di(F,w-(e.place===2?4.4:3.6)-e.run):H),_t=e.tall,Se=_t?13:7.6,h=ht+Ge*7*e.f,ye=We*8.4,Ie=me,D=Vi(Ie,F,Dt)-Ie;D&&(h=ht+e.f*Vi(D*5,-14,16)+(Ul(D)===Ul(Ge)?Ge*3*e.f:0));let I=di(3.4,r.aspect*.4245*(di(Ie,0)+8.6)-1.5),te=v*e.o,Ae=di(-jo(7,u().edge(-1,M.run)+.4),e.peek>.3?-9:te-I),he=jo(jo(7,u().edge(1,M.run)+.4),e.peek>.3?9:te+I),Re=_t?2.5:2.1,Oe=Ie<Se&&Ie>-e.reach[1]-.8;if(Oe&&ki(je)<Re){let G=ki(We)>.3?Ul(We):je?Ul(je):M.side;(G>0?he-e.o<Re+.1:e.o-Ae<Re+.1)&&(G=-G),G*je<0&&Ie<e.reach[0]+.8?(h=ht+e.f*9,ye=-G*di(0,1.9-ki(je))*6):ye=G*di(ki(ye),6.5+(e.vo*G>0?ki(e.vo):0))}M.o<Ae?ye=di(ye,jo(9,(Ae-M.o)*5)):M.o>he?ye=jo(ye,di(-9,(he-M.o)*5)):ye=Vi(ye,(Ae-M.o)*6,(he-M.o)*6),Oe&&ki(je)<Re&&(M.o<=Ae+.2||M.o>=he-.2)&&(h=ht+e.f*9),M.vs+=(h-M.vs)*Ws(9,j),M.vo+=(ye-M.vo)*Ws(11,j),M.run+=M.vs*j,M.o+=M.vo*j,ki(je)>1&&(M.side=Ul(je));{let G=(M.run-e.run)*e.f,Ne=M.o-e.o;if(G>-e.reach[1]&&G<e.reach[0]&&ki(Ne)<1.65)if(M.o>he-.3&&Ne>0||M.o<Ae+.3&&Ne<0)M.run+=e.f*(e.reach[0]-G)*Ws(12,j);else{let Ke=Ul(Ne||M.side)*1.65-Ne;M.o+=ki(Ke)<.5?Ke:Ke*Ws(16,j)}}M.ride>0||J(j,Ae,he),Z(j,xe,M.vo,M.vs)},showAll(j){b.visible=R.visible=s.visible=A.cap.visible=j;for(let xe of P)xe.m.visible=j}},V=.72,O=j=>{M.swim>.5&&T.drops(z.copy(b.position).setY(.2),9,2.6),M.vh=j,M.h=di(M.h,.01),M.air=.001,M.long=2*j/17,M.kind=(M.kind+1)%4},U=(j,xe)=>Vi((j+8.5*xe*xe)/xe,5,10.8);function J(j,xe,He){let tt=e.s+M.run-e.run,me=m(tt)+M.o,je=-tt,Ze=!1,Et=()=>M.h<.05&&M.vh<=0,ke=(Ge,X)=>{me+=Ge,je+=X,M.o+=Ge,M.run-=X};M.bump=di(0,M.bump-j);for(let Ge of u().solid()){let X=me-Ge.x,ht=je-Ge.z,Dt=jc(X,ht),_t=Ge.r+.5;if(Dt>14)continue;if(!Ge.tall&&Ge.low<1&&Ge.top>.3){if(Dt<Ge.r+.25&&M.vh<0&&M.h>Ge.top-1.1&&M.h<Ge.top+.1){M.h=Ge.top,O(7.2),M.happy=di(M.happy,.3),Ge.hit&&Ge.hit(Ge.who),d.boing(),M.bump<=0&&(d.giggle(),M.bump=1.2),T.count("tot");continue}if(Et()){let I=-M.vs,te=M.vo*M.vo+I*I,Ae=te>1?-(X*M.vo+ht*I)/te:9;if(Ae>.1&&Ae<V&&jc(X+M.vo*Ae,ht+I*Ae)<Ge.r){O(U(Ge.top+.12,Ae));continue}Dt<_t&&O(9.6)}}if(Dt>=_t||M.h>Ge.top-(Ge.tall?.15:.5)||M.h+1.7<Ge.low)continue;Dt<.02&&(X=.02,ht=0,Dt=.02);let Se=X/Dt,h=ht/Dt,ye=M.vo*Se-M.vs*h,Ie=_t-Dt<.4?1:Ws(30,j);Ze=!0,ke(Se*(_t-Dt)*Ie,h*(_t-Dt)*Ie),ye<0&&(M.vo-=ye*Se,M.vs+=ye*h);let D=M.o>He-.7?-1:M.o<xe+.7?1:ki(Se)>.12?Ul(Se):M.o>e.o?1:-1;ke(D*8*j*(1-ki(Se)),0),Ge.tall&&ye<-3&&M.bump<=0&&(M.bump=.6,Et()&&O(4.4),M.vo+=Se*5,d.boing(),d.squeak(1),Ge.hit&&Ge.hit(Ge.who,me),T.count("totBump"))}M.held=Ze?M.held+j:di(0,M.held-j*2),M.held>.75&&M.h<1&&e.stage==="go"&&(M.held=0,O(15.5),d.whee());let Le=u().whip(me),We=M.whip;if(M.whip=Le?Le.z-je:null,Le&&We!==null&&Et()){let Ge=(M.whip-We)/di(j,.001),X=Ge?-M.whip/Ge:9;X>.08&&X<.6&&Le.y<3.4&&(O(Vi((Le.y+.9+8.5*X*X)/X,7,12.5)),d.giggle(),T.count("totOver"))}}let le=j=>{let xe=null,He=1e9;for(let je of o){if(je.gone||je.fly>=0||je.pay>=0||je.drop<1||!c(je)||je.kind==="high"||je.kind==="loon"&&!je.low)continue;let Ze=g(je)-j;if(Ze<-.5||Ze>26)continue;let Et=Ze+(je.baby?0:9)+ki(je.o-M.o)*.7;Et<He&&(He=Et,xe=je)}xe&&xe.kind==="loon"&&g(xe)-j<2.6&&M.h<.05&&ki(xe.o-M.o)<1.6?M.hop():M.h<.05&&e.time>(M.again||0)&&(M.again&&M.hop(.85),M.again=e.time+5+Qg()*6);let tt=xe?xe.o:e.o+M.side*3.4;for(let je of u().solid()){let Ze=e.s+M.run-e.run,Et=(-Ze-je.z)*e.f,ke=je.x-m(Ze);je.tall&&Et>0&&Et<8&&je.low<1.6&&ki(tt-ke)<je.r+1&&(tt=ke+(M.o>ke?1:-1)*(je.r+1.2))}let me=5.2+1.6*qn(e.time*.6);return[Vi((tt-M.o)*.7,-.85,.85),Vi((me-j)*.4,-.8,.8)*1]};function Z(j,xe,He,tt){let me=T.sky();A.wear(me.snow?0:me.wet?1:-1);let je=e.s+M.run-e.run,Ze=e.mode!=="title",Et=Ze&&y(e).some(he=>ki(M.run-he.at)<4.6),ke=e.stage!=="go"&&Ze;Ze||(M.run=e.run+ve[0],M.o=ve[1]),Et!==M.wet&&(M.wet=Et,d.splash(),T.drops(z.copy(b.position).setY(.2),12,3));let Le=Et&&M.h<.3?1:0;if(M.swim+=(Le-M.swim)*Ws(10,j),Et&&(M.drip=(M.drip||0)-j)<0&&(M.drip=.06,T.drops(z.set(b.position.x+(Qg()-.5)*.9,.12,b.position.z+.4),1,1.4,!0)),(M.h>0||M.vh>0)&&(M.vh-=17*j,M.h+=M.vh*j,M.air+=j,M.h<=0)){let he=-M.vh;M.h=M.vh=0,M.air=0,A.land(jo(1,he/7)),Et?(T.drops(z.copy(b.position).setY(.2),10,2.8),d.splash()):(d.pat(),T.puffs(z.copy(b.position),3))}let We=m(je)+M.o,Ge=f(je),X=jc(tt,He),ht=Ze&&(e.party>0||M.happy>0||M.ride>.9)&&M.h<.05;M.happy-=j,M.eat-=j,M.chew-=j,M.twist=di(0,M.twist-j),A.cap.visible&&(M.capT+=j);let Dt=Ze?X>1.2?Fl(-(Ge*tt+He),tt):ke||e.speed<.5?Fl(-(r.position.x-We),-(r.position.z+je)):M.yaw:.12*qn(xe*.8);M.yaw+=Fl(qn(Dt-M.yaw),xr(Dt-M.yaw))*Ws(X>1.2?12:6,j);let _t=M.air>0?Vi(M.air/M.long,0,1):0,Se=M.kind===1&&_t?-2*yr*Lr((_t-.1)/.8):0,h=(M.kind===2&&_t?2*yr*Lr((_t-.05)/.85):0)+(M.twist>0?2*yr*Lr(1-M.twist/.5):0);b.position.set(We,M.h-.72*M.swim+.07*M.swim*qn(xe*5),-je),b.rotation.set(0,M.yaw+h,0),M.out.set(-qn(M.yaw),0,-xr(M.yaw)),C.position.y=.95*(1-xr(Se)),C.position.z=-.95*qn(Se),C.rotation.x=Se,b.visible=!0;let ye=e.fly&&e.fly.on?1:0;if(M.ride+=Vi(ye-M.ride,-j/.5,j/.35),M.ride>0){L.set(...e.perch).applyMatrix4(t.matrixWorld);let he=Lr(M.ride);b.position.lerp(L,he),b.position.y+=1.6*qn(he*yr),M.h=0}let Ie=null,D=9;if(Ze&&!ke)for(let he of o){if(he.gone||he.fly>=0||!c(he)||he.kind==="high")continue;let Re=jc(a(he)-je,he.o-M.o);Re<D&&(a(he)-je)*e.f>-.5&&(D=Re,Ie=he)}let I=.5*qn(xe*.9)*di(0,qn(xe*.31)),te=0;if(Ie){L.set(l(Ie)-We,0,je-a(Ie));let he=Fl(-L.x,-L.z)-M.yaw;I=Fl(qn(he),xr(he)),te=Ie.kind==="loon"?.35:0}Ze||(I=-.75+.2*qn(xe*.7),te=.05),A.step(j,xe,{speed:X,up:M.h,rise:M.vh,swim:M.swim,want:M.eat>0?.72:Ie&&D<(M.chew>0?2.4:4)?.5:M.chew>0?.3*ki(qn(M.chew*15)):0,look:[I,te],glad:ht,steer:Vi(He/9,-1,1)*e.f,eating:M.eat>0||!!Ie&&D<2.3})&&Ze&&d.patter(M.foot=!M.foot);let Ae=di(0,M.h);s.visible=M.swim<.4&&M.ride<.3,s.position.set(We+Y*Ae,.056,-je+de*Ae),s.rotation.y=M.yaw,s.scale.setScalar(Vi(1-Ae*.1,.6,1))}let Y=0,de=0;M.light=j=>{Y=-j[0]*.6,de=-j[2]*.6};let ve=[5.3,-.5],De=[4.6,3.9];function ne(){A.cap.visible=!1;let j=P[0];A.cap.getWorldPosition(j.m.position),Object.assign(j,{t:0,k:.74}),j.v.set(M.side*2.4,5.5,-e.speed*e.f*.9),j.r.set(5,2,-4),j.m.rotation.set(0,0,0),j.m.visible=!0}function Xe(j,xe){if(j.t>2.4){j.m.visible=!1;return}j.t+=xe,j.v.y-=15*xe,j.m.position.addScaledVector(j.v,xe),j.m.position.y<.1&&j.v.y<0&&(j.m.position.y=.1,j.v.set(j.v.x*.6,-j.v.y*.4,j.v.z*.55),j.r.multiplyScalar(.5)),j.m.rotation.x+=j.r.x*xe,j.m.rotation.y+=j.r.y*xe,j.m.rotation.z+=j.r.z*xe,j.m.scale.setScalar(j.k*Vi((2.4-j.t)*2.5,.001,1))}function pe(j,xe,He){let tt=M.hatch;M.hatch+=j;let me=M.hatch,je=1.12,Ze=e.speed*e.f;M.run+=(Ze+Vi(5.5-He,-3,3)*e.f)*j;let Et=e.s+M.run-e.run,ke=m(Et)+M.o,Le=me<0?40*me*me:0,We=me>0&&me<.3?.7*qn(me/.3*yr):0;tt<0&&me>=0&&(d.thud(),T.puffs(z.set(ke,0,-Et),5)),M.roll=(M.roll||0)-Ze*j/.9;let Ge=me>.35?.22*qn(me*38):0;R.visible=!0,R.scale.setScalar(je),R.rotation.set(0,f(Et)*-1,Ge);let X=.8*je;if(R.rotation.x=me<1?M.roll%(2*yr):0,R.position.set(ke,Le+We+X-X*xr(R.rotation.x),-Et-X*qn(R.rotation.x)),b.visible=!1,s.visible=me>-.1,s.position.set(ke,.056,-Et),s.scale.setScalar(.72),s.rotation.y=0,me>1.25){R.visible=!1,M.hatch=-1,M.idle=M.player?0:99,M.vs=Ze,M.happy=1.2,M.vh=7.4,M.h=.1,M.air=.001,M.long=.87,M.kind=0,M.yaw=f(Et)*-1;let ht=P[1];ht.m.position.set(ke,.2,-Et),Object.assign(ht,{t:0,k:je}),ht.v.set(-M.side*1.6,3.2,-Ze*.7),ht.r.set(-3,1,3),ht.m.rotation.set(0,0,0),ht.m.visible=!0,A.cap.visible=!0,M.capT=0,d.crack(),d.squeak(0),T.burst(z.set(ke,1.2,-Et),12,5),T.count("hatch")}}function _e(j,xe){M.leapt||(M.leapt={t:0,o:M.o,run:M.run});let He=M.leapt,tt=He.t;He.t+=j;let me=Vi((He.t-.05)/.85,0,1);if(tt||d.squeak(2),me>=1){b.visible=s.visible=!1;return}let je=Qo(He.run,w-.1,Lr(me)),Ze=Qo(He.o,0,Lr(me));M.run=je,M.o=Ze;let Et=e.s+je-e.run;M.h=0;let ke=me<.55?(e.high+4.6)*qn(me/.55*yr/2):Qo(e.high+4.6,e.high+.4,((me-.55)/.45)**2);b.position.set(m(Et)+Ze,ke,-Et),b.rotation.set(0,Fl(-(0-He.o),di(.5,w-He.run)),0),C.rotation.x=-2*yr*Lr((me-.15)/.7),C.position.set(0,.95*(1-xr(C.rotation.x)),-.95*qn(C.rotation.x)),s.visible=!1,A.step(j,xe,{speed:0,up:2,rise:2,want:.6})}return M}var z3=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],Ol=(n,e)=>{let t=String(e);n.dataset.n!==t&&(n.dataset.n=t,n.setAttribute("aria-label",t),n.setAttribute("role","img"),n.replaceChildren(...[...t].map(i=>{let s=document.createElement("i"),r=z3[i];return s.className="digit",s.style.backgroundPosition=`${i*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var ys=n=>document.getElementById(n),{sin:vs,cos:W0,PI:kl,min:G0,max:Jv,exp:Kv,abs:Zv}=Math,t1=(n,e)=>1-Kv(-n*e),q0=["hat","hair","top","legs"],B3={hat:Js,hair:Dc,top:yl,legs:Nc};function jv({kit:n,near:e,blob:t,shadowMap:i,ute:s,paint:r,toys:o,onDone:l,onCoins:a,worn:c}){let g=new Za,m=new fs(17,16/9,1,200),f=ys("builder"),x=new bt(new _i(2,2),new Hi({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:Vt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));x.renderOrder=-10,x.frustumCulled=!1,g.add(x);let _=gt({lump:.4,freq:.7,round:!0}),T=mh(e,_),d=new bt(n.get("stand"),gt({lump:.4,freq:.4,round:!0}));g.add(T.root,d);let u=new _i(1,1);u.rotateX(-kl/2);let y=new bt(u,jn(t,.8));y.position.y=.012,y.renderOrder=-4,d.renderOrder=-8,g.add(y);let v=new Tu(3.7,40);v.rotateX(-kl/2);{let pe=v.attributes.position,_e=No.ute;for(let j=0;j<pe.count;j++)v.attributes.uv.setXY(j,(pe.getX(j)/_e+1)/8,1-(pe.getZ(j)/_e+1)/8)}let w=new bt(v,jn(i,.8));w.renderOrder=-4,g.add(w);let A=new fe(0,-1,0),S=new fe,p=new Zn,b=new fe,C={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},R=(pe,_e)=>{let j=document.createElement("div");j.innerHTML=pe;let xe=j.firstElementChild;return _e.appendChild(xe),xe},P=q0.flatMap((pe,_e)=>[-1,1].map(j=>{let xe=R(`<button class="arr r${_e} ${j<0?"l":""}" aria-label="${j<0?"previous":"next"} ${pe}"><img src="${f.dataset.arrow}" alt=""></button>`,f);return xe.onclick=()=>de(pe,j),xe}));q0.forEach((pe,_e)=>{let j=R(`<img class="what r${_e}" src="${f.dataset[pe]}" alt="">`,f);j.onclick=()=>de(pe,1)});let z=Array.from({length:12},(pe,_e)=>{let j=R('<button class="tile"><i></i><span></span></button>',ys("shelf"));return j.onclick=()=>De(_e),j}),H=["skin","tint","dye"].map(pe=>{let _e=ys("pot-"+pe);return _e.onclick=()=>ne(pe),_e}).map(pe=>{let _e=pe.querySelector("canvas"),j=_e.getContext("2d"),xe=new Image,He="#fff",tt=()=>{if(!xe.naturalWidth)return;let[me,je]=[_e.width,_e.height];j.globalCompositeOperation="source-over",j.clearRect(0,0,me,je),j.drawImage(xe,0,0,me,je),j.globalCompositeOperation="multiply",j.fillStyle=He,j.fillRect(0,0,me,je),j.globalCompositeOperation="destination-in",j.drawImage(xe,0,0,me,je)};return xe.onload=tt,xe.src=_e.dataset.pot,me=>{me!==He&&(He=me,tt())}}),F=[0,1,2].map(pe=>{let _e=ys("who"+pe);return _e.onclick=()=>{C.who!==pe&&(U(),le(pe),Ir())},_e});ys("done").onclick=()=>{U(),J(),l()},ys("buy").onclick=Xe,ys("tabpaint").onclick=()=>k(!1),ys("tabtoys").onclick=()=>k(!0);let k=pe=>{C.box!==pe&&(U(),C.box=pe,C.back=!1,Ir(),Z())},M=pe=>!pe.price||St.owned.includes(pe.id),V=pe=>Oc.find(_e=>_e.id===pe&&!M(_e)),O=()=>C.who===2?qr.find(pe=>pe.id===C.ute&&!M(pe)):C.look&&["hat","top","legs"].map(pe=>V(C.look[pe])).find(Boolean);function U(){if(C.who===2)O()&&(C.ute=St.ute),St.ute=C.ute,r.set(C.ute);else if(C.look){for(let pe of["hat","top","legs"])V(C.look[pe])&&(C.look[pe]=C.before[pe]);St.looks[C.who]=C.look}}let J=()=>Sl();function le(pe){C.who=pe,C.ute=St.ute,C.back=!1,pe<2?(C.look={...St.looks[pe]},C.before={...C.look},T.wear(C.look)):C.look=null,T.root.visible=pe<2,s.visible=pe===2,C.pop=0,f.classList.toggle("car",pe===2),F.forEach((_e,j)=>_e.classList.toggle("on",j===pe)),Z()}function Z(){let pe=C.who===2?qr:Oc,_e=O(),j=C.who===2&&C.box;if(ys("tabpaint").classList.toggle("on",!C.box),ys("tabtoys").classList.toggle("on",C.box),z.forEach((xe,He)=>{if(xe.classList.toggle("toy",j),xe.classList.toggle("shut",j&&!St.won.includes(fr[He].id)),j){let{id:Ze}=fr[He],Et=St.won.includes(Ze),ke=Et?He:12;xe.firstChild.style.backgroundPosition=`${ke%7*100/6}% ${Math.floor(ke/7)*100}%, center`,xe.classList.toggle("on",Et&&c().includes(Ze)),xe.lastChild.textContent="",delete xe.lastChild.dataset.n,xe.setAttribute("aria-label",Et?Ze:"a present still to win");return}let tt=pe[He],me=He+(C.who===2?12:0),je=C.who===2?C.ute===tt.id:q0.every(Ze=>Ze==="hair"||C.look[Ze]===tt.wear[Ze]);xe.firstChild.style.backgroundPosition=`${me%6*20}% ${Math.floor(me/6)*100/3}%`,xe.classList.toggle("on",je),M(tt)?(xe.lastChild.textContent="",delete xe.lastChild.dataset.n):Ol(xe.lastChild,tt.price),xe.setAttribute("aria-label",tt.id)}),C.look){let xe=yl[C.look.top],He=Er[Object.keys(xe.dye)[0]];[Fc[C.look.skin],xl[C.look.tint],vl[C.look.dye]||He].forEach((tt,me)=>H[me](tt))}ys("buy").style.display=_e?"":"none",_e&&(Ol(ys("cost2"),_e.price),ys("buy").classList.toggle("poor",St.coins<_e.price)),Ol(ys("jar"),St.coins),ys("heap2").style.transform=`translateY(${(100-96*G0(1,St.coins/bl)**.9).toFixed(1)}%)`}let Y=()=>{C.look?T.wear(C.look):r.set(C.ute),C.pop=0,Z()};function de(pe,_e){{let j=Object.keys(B3[pe]).filter(He=>!V(He)),xe=j.indexOf(C.look[pe]);C.look[pe]=j[(xe+_e+j.length)%j.length]}C.air=pe==="hair"?4:0,Go(),Y()}let ve=["dog","flag","balloons","pinwheel","rockets","flowers"];function De(pe){if(C.who===2&&C.box){let{id:_e}=fr[pe];if(!St.won.includes(_e)){is();let xe=z[pe];xe.classList.remove("no"),xe.offsetWidth,xe.classList.add("no");return}let j=c().indexOf(_e);for(let xe of new Set([St.toys,c()])){let He=xe.indexOf(_e);j<0&&He<0?xe.push(_e):j>=0&&He>=0&&xe.splice(He,1)}o.show(c()),C.back=ve.includes(_e),j<0?(o.pop(_e),ps()):Go(),Sl(),C.pop=0,Z();return}if(C.who===2){let _e=qr[pe];if(C.ute===_e.id&&!M(_e))return Xe();C.ute=_e.id}else{let _e=Oc[pe];if(!M(_e)&&q0.every(j=>j==="hair"||C.look[j]===_e.wear[j]))return Xe();Object.assign(C.look,_e.wear,{dye:pe?0:C.look.dye})}C.air=0,wl(),Y()}function ne(pe){let _e={skin:Fc,tint:xl,dye:vl}[pe].length;C.air=pe==="tint"?4:0,pe==="tint"&&C.look.hair==="bald"?C.look.hair="short":C.look[pe]=(C.look[pe]+1)%_e,wl(),Y()}function Xe(){let pe=O();if(!pe)return;let _e=j=>{j.classList.remove("no"),j.offsetWidth,j.classList.add("no")};if(St.coins<pe.price){po(),_e(ys("buy")),_e(ys("jar").parentNode);return}St.coins-=pe.price,St.owned.push(pe.id),a(),wh(G0(8,pe.price)),fo(),C.party=2.2,C.pop=0,U(),Sl(),Z()}return{S:C,scene:g,camera:m,redress(){C.look&&T.wear(C.look)},open(pe=0){C.on=!0,C.t=0,C.air=C.up=0,C.home=s.parent,g.add(s),s.matrixAutoUpdate=!0,s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let _e of s.children)_e.position.z=0,_e.rotation.x=0;document.body.classList.add("build"),le(pe)},close(){C.on=!1,C.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(pe){C.t+=pe,C.pop+=pe,C.party=Jv(0,C.party-pe);let _e=C.t,j=C.who===2,xe=innerHeight,He=G0(xe/100,innerWidth/178),tt=j?8.4:3.3,me=j?28.7:11.3;Vt.uTime.value=_e;let je=C.pop<.55?vs(C.pop/.55*kl):0,Ze=C.pop<.9?.1*vs(C.pop*16)*Kv(-C.pop*4):0;if(j)s.position.y=.22*je+(C.party>0?.2*Zv(vs(_e*9)):0),s.scale.set(1-Ze*.3,1+Ze*.7,1-Ze*.3),C.turn+=((C.back?1.75:0)-C.turn)*t1(3.5,pe),o.step(pe,_e,3,0,.6*vs(_e*.8));else{let Se=G0(1,C.pop/.75),h=(1-(1-Se)*(1-Se))*kl*2,ye=C.party>0;T.root.rotation.y=kl+.35+.42*vs(_e*.6)+(C.pop<.75?h:0),T.root.position.y=.24*je+(ye?.18*Zv(vs(_e*9)):0),T.root.scale.set(1-Ze*.5,1+Ze,1-Ze*.5),T.head.rotation.set(0,.1*vs(_e*.9),.05*vs(_e*1.7)),T.legs.rotation.y=0,T.sway(_e,3+4*je),C.air=Jv(0,C.air-pe),C.up+=((C.air>0?1:0)-C.up)*t1(C.air>0?9:12,pe),!C.air&&C.up<.02&&(C.up=0),T.air(C.up,_e),T.arms.forEach((Ie,D)=>{let I=D?1:-1;ye||C.pop<.5?S.set(I*(.6+.2*vs(_e*16)),1,.1):D&&_e%9<1.6?S.set(.7+.3*vs(_e*9),1,-.15):S.set(I*.62,-.8+.05*vs(_e*2.2),-.05),p.setFromUnitVectors(A,S.normalize()),Ie.quaternion.slerp(p,t1(12,pe))})}let Et=j?3.75:.86;d.scale.set(Et,j?1.6:1,Et),y.scale.set(1.35,1,1.35),y.position.y=.014,y.visible=!j,w.visible=j,w.position.set(-Nn[0]*s.position.y*.6,.03,-Nn[2]*s.position.y*.6);let ke=j?kl+.8+C.turn+(.55-.1*C.turn)*vs(_e*.45):.35,Le=43.5/100*tt,We=j?.3:.12,Ge=W0(ke),X=j?vs(ke):-vs(ke),ht=j?-vs(ke):vs(ke),Dt=W0(ke),_t=j?1.75:1.3;m.aspect=innerWidth/xe,m.fov=2*Math.atan(tt/2*(xe/(100*He))/me)*180/kl,m.near=me*.7,m.far=me*1.5,m.updateProjectionMatrix(),x.material.uniforms.a.value=m.aspect,b.set(Ge*Le,_t,X*Le),m.position.set(b.x+ht*me*W0(We),_t+vs(We)*me,b.z+Dt*me*W0(We)),m.lookAt(b)}}}var{min:p4,max:H3,sin:Oh,cos:Qv,random:ea}=Math,V3=n=>n<0?0:n>1?1:n,X0=n=>(n=V3(n),n*n*(3-2*n)),Ls=(...n)=>new fe(...n),e_={uSunC:Ls(.56,.52,.54),uSkyC:Ls(.46,.48,.58),uGndC:Ls(.36,.25,.22),uRimC:Ls(.34,.33,.42),uFogC:Fo("#ad948f")},n1={uSunC:Ls(.5,.46,.45),uSkyC:Ls(.6,.59,.62),uGndC:Ls(.46,.39,.36),uRimC:Ls(.4,.38,.4),uFogC:Fo("#dccdbb")},W3={uSunC:Ls(.88,.88,.92),uSkyC:Ls(.56,.62,.76),uGndC:Ls(.46,.5,.6),uRimC:Ls(.7,.76,.95),uFogC:Fo("#e3e8ef")},t_=As[0].light,G3=n1.uFogC,n_=40;function Qc(n,e,t,i="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=Gt(n),o=new Lu;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let l=new Float32Array(e*4),a=11;for(let g=0;g<l.length;g++)a=a*16807%2147483647,l[g]=g%4===3?((g-3)/4+.5)/e:a/2147483647;o.setAttribute("seed",new ja(l,4));let c=new bt(o,new Hi({uniforms:{uTime:Vt.uTime,uL:Vt.uL,uSunC:Vt.uSunC,uSkyC:Vt.uSkyC,uGndC:Vt.uGndC,uFogC:Vt.uFogC,uDent:Vt.uDent,uBend:Vt.uBend,uHeave:Vt.uHeave,uHills:Vt.uHills,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${o0}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${n_}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${i}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return c.frustumCulled=!1,c.visible=!1,c}function i_({scene:n,M:e,world:t,camera:i}){let s=(Z,Y,de,ve)=>`float big = fract(seed.x * 53.0); vec2 q = ${Z===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${Z}.0 - cameraPosition.x, ${Z}.0) - ${Z/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${Y}.0 - uTime * (14.0 + 5.0 * big), ${Y}.0);
    float k = smoothstep(${de}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${ve}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=Qc(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Qc(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),l=Qc(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${n_}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=(Z,Y,de)=>`float big = fract(seed.x * 53.0); vec2 q = ${Z===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${Z}.0 - cameraPosition.x, ${Z}.0) - ${Z/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${Z===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${Y}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${de}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y, q.y + 0.6 * cos(a * 0.8)) + p * k;`,c=new Au(.55).attributes.position,g={n:c.count,pos:c.array,nrm:Int8Array.from({length:c.count*4},(Z,Y)=>Y%4===3?127:c.array[(Y>>2)*3+Y%4]*254),col:new Uint8Array(c.count*4).fill(255),idx:Uint16Array.from({length:c.count},(Z,Y)=>Y)},m=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],f=[Qc(e.crumbFar,200,a(40,"2.0, 5.0","1.0"),...m),Qc(g,420,a(120,"28.0, 40.0","1.2"),...m)],x=Qc(e.jungleLeafDot,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),_=new Rt,T=gt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),d=[],u=7,y=()=>(u=u*16807%2147483647)/2147483647;for(let[Z,Y,de,ve]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let De=-1.75+y()*.1;De<1.75;De+=ve*(.85+.3*y())){let ne=Z+y()*14,Xe=Y+(y()-.5)*5;d.push({m:e[y()<.5?"cloud1Far":"cloud2Far"],x:Oh(De)*ne,y:Xe,z:-Qv(De)*ne,s:de*(.85+.4*y()),r:-De+(y()-.5)*.5,tint:.8+y()*.2})}let v=new bt(Gt(Ti(d)),T);v.frustumCulled=!1;let w={uDown:{value:0}},A=["bolt1","bolt2"].map(Z=>new bt(Gt(e[Z]),new Hi({uniforms:w,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),S=[r,o,l],p=new Rt;p.add(...A),p.visible=!1,_.add(v,p),_.visible=!1,n.add(...S,...f,x,_);for(let Z of[...f,x])Z.renderOrder=8;for(let Z of A)Z.frustumCulled=!1;A.forEach(Z=>{Z.renderOrder=-8.4}),v.renderOrder=-8.3,l.renderOrder=-2,r.renderOrder=o.renderOrder=8;let b=12,C=6,R=gt({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),P=new Gi(Gt(e.cloud1Far),R,b);P.frustumCulled=!1,P.visible=!1,n.add(P);let z=new Tn,L=Ls(),H=Ls(),F=new Zn,k=Ls(0,1,0),M=(Z,Y)=>{let de=Oh(Z*127.1+Y*311.7)*43758.5;return de-Math.floor(de)},V=Z=>{let Y=Math.floor(-i.position.z/C)-1;for(let de=0;de<b;de++){let ve=Y+de,De=(ve%80+80)%80,ne=ve%2?1:-1,Xe=ve*C,pe=ne*(11+9*M(De,1))+1.8*Oh(Z*.16+De),_e=.22+.13*M(De,2);P.setMatrixAt(de,z.compose(L.set(mn(Xe)+pe,_e*3.1+.2*Oh(Z*.3+De*2)+Bm(mn(Xe)+pe,-Xe,i.position),-Xe),F.setFromAxisAngle(k,M(De,3)*6.28),H.set(_e*1.15,_e*1.45,_e*1.5)))}P.instanceMatrix.needsUpdate=!0},O=Ls(),U={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},J=(Z,Y,de,ve=0)=>{for(let Xe in e_)Vt[Xe].value.lerpVectors(t_[Xe],e_[Xe],Z),ve&&Vt[Xe].value.lerp(n1[Xe],ve),U.snow&&Vt[Xe].value.lerp(W3[Xe],U.snow);Vt.uMist.value=ve,Vt.uSkyC.value.addScalar(Y*.3),Vt.uSunC.value.addScalar(Y*.16),Vt.uStorm.value=Z,Vt.uFlash.value=Y,Vt.uShade.value=(1-.55*Z)*(1-.45*ve),Vt.uWet.value=de,T.uniforms.uGlow.value=.03+.22*Y;let De=1-.3*de;t.ground.uniforms.uTint.value.set(De,De*.99,1-.24*de);let ne=1-.5*Z;t.clouds.uniforms.uTint.value.set(ne,ne,ne*1.04)},le=Z=>{U.kind=Z,U.mist=Z==="fog"?1:0,U.wet=Z==="rain"||Z==="storm"?1:0,U.cloud=U.wet?Z==="storm"?1:.78:0,U.snow=Z==="snow"?1:0,U.wind=Z==="wind"?1:0,Vt.uSnow.value=U.snow,Vt.uSky.value=U.snow&&As[U.place].snow||As[U.place].sky,t.snowy(U.snow>0),U.next=3,U.flash=9,U.boom=0,t.rainy(U.wet>0),t.foggy(U.mist>0)};return{S:U,plan(Z){if(!Z)return le("sun");let Y=ne=>St[ne]>0?(St[ne]--,!1):!0,de=Y("dry"),ve=Y("mist");U.place===3&&Y("snow")?(St.snow=ov(),le("snow")):ve?(St.mist=ag(),le("fog")):de?(St.dry=ea()<.5?4:5,le(ea()<.55?"rain":"storm")):U.place===3&&ea()<.22?le("wind"):le("sun"),ho()},go(Z){U.place=Z,t_=As[Z].light,n1.uFogC=As[Z].mist||G3,Vt.uSky.value=As[Z].sky},force:le,clear(){let Z=U.snow;U.snow=0,J(0,0,0),U.snow=Z,zc(0)},step(Z){if(U.flash+=Z,U.kind==="storm"&&(U.next-=Z)<=0){U.next=8+ea()*7,U.flash=0,U.boom=.9+ea()*.9,i.getWorldDirection(O);let ne=Math.atan2(O.x,-O.z)+(ea()-.5)*.75,Xe=36,pe=176,_e=Xe*(1.15+ea()*.3),j=ea()<.5;p.position.set(Oh(ne)*pe,-.075*pe,-Qv(ne)*pe),p.rotation.y=-ne,p.scale.set(ea()<.5?-_e:_e,Xe+.075*pe-1,_e),A.forEach((xe,He)=>{xe.visible=He===0===j})}U.boom>0&&(U.boom-=Z)<=0&&ug(.9);let Y=U.flash,de=Y<.12?X0(Y/.12):Math.exp(-(Y-.12)*4.2);w.uDown.value=X0(Y/.13)*(Y<.5?1.1:H3(0,1.1*(1-X0((Y-.5)/.3)))),J(X0(U.cloud),Y<2?de:0,U.wet,U.mist),P.visible=U.mist>0,U.mist&&V(Vt.uTime.value);let ve=U.wet>0,De=U.kind==="storm"?1:ve?.7:0;for(let ne of S)ne.visible=ve,ne.material.uniforms.uRain.value=De;zc(De);for(let ne of f)ne.visible=U.snow>0;x.visible=U.wind>0,_.visible=ve,ve&&_.position.set(i.position.x,0,i.position.z),p.visible=Y<1.6},get wet(){return U.wet},get slip(){return U.wet||U.snow*.6},showAll(Z){for(let Y of[...S,...f,x,P,_,p,...A])Y.visible=Z}}}var s_=[.36,.15,.27],Jt=n=>document.getElementById(n),r_=n=>window.ASSETS&&window.ASSETS[n]||`${n}?v=${33}`,{min:mi,max:Ln,abs:Yt,sin:Kt,cos:_s,exp:Hl,atan2:zl,floor:Dr,PI:Si,hypot:Bl,random:pi}=Math,Un=(n,e,t)=>n<e?e:n>t?t:n,zn=(n,e,t)=>n+(e-n)*t,bs=(n,e)=>1-Hl(-n*e),Qs=(n=0,e=0,t=0)=>new fe(n,e,t),i1=n=>{Jt("problem").textContent||(Jt("problem").textContent=`problem: ${n} \xB7 v${33}`)};window.addEventListener("error",n=>i1(n.message));window.addEventListener("unhandledrejection",n=>i1(n.reason&&n.reason.message||n.reason));async function q3(){let n=Jt("view"),e;try{e=new Qd({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{Jt("loading").classList.add("no"),Jt("stats").textContent=`no 3D \xB7 v${33} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Ja,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new Za,i=new fs(46,16/9,.5,700);Vt.uTex.value=Ty(),Vt.uDent.value=Ay(),Vt.uBend.value=zm;let s=async E=>{if(window.ASSETS){if(!window.ASSETS[E])throw new Error(E);return Uint8Array.from(atob(window.ASSETS[E].split(",")[1]),W=>W.charCodeAt(0)).buffer}for(let W=1;;W++){let $=new AbortController,we=0,be=()=>{clearTimeout(we),we=setTimeout(()=>$.abort(),3e4)};try{be();let Me=await fetch(r_(E),{signal:$.signal});if(!Me.ok)throw new Error(Me.status);let st=Me.body.getReader(),$e=[];for(;;){let{done:ft,value:Bt}=await st.read();if(ft)break;be(),$e.push(Bt)}return await new Blob($e).arrayBuffer()}catch(Me){if(W===3)throw new Error(`${E} didn't arrive (${Me.message})`)}finally{clearTimeout(we)}await new Promise(Me=>{setTimeout(Me,W*1e3)})}},r=async E=>th(await s(E)),o=async E=>{let W=URL.createObjectURL(new Blob([await s(E)],{type:"image/png"}));try{return await new Iu().loadAsync(W)}catch{throw new Error(`${E} can't be read`)}finally{URL.revokeObjectURL(W)}},[l,a,c,g,m,f,x,_,T]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),o("shadows.png"),o("shadows2.png"),o("shadows3.png"),o("shadows4.png"),o("shadows5.png")]),d={...l,...a,...c,...g},u={};for(let E of["coin","coinFar","puff","loon"])u[E]=Gt(d[E]);let y=og(d);for(let E of _l)u[E]=y.get(E);let v=[ky(t,d,m),Yy(t,d,x),Zy(t,d,_),tv(t,d,T)],w=v[0];t.onBeforeRender=(E,W,$)=>{var we;return(we=w.focus)==null?void 0:we.call(w,$)},t.add(Py());let A=i_({scene:t,M:d,camera:i,world:{get ground(){return w.ground},get clouds(){return w.clouds},rainy:E=>w.rainy(E),foggy:E=>w.foggy(E),snowy:E=>{w.snowy&&w.snowy(E)}}}),S=gt({lump:.45,freq:.36,round:!0}),p=gt({lump:.4,freq:.7,round:!0}),b=new Rt;b.name="ute",t.add(b);let C=iv(y,d),R=sv();R.set(St.ute);let P=[["panels","front"],["tray","back"]].map((E,W)=>{let $=new Rt,we=new Rt;return we.add(new bt(C[E[0]],R.mats[W]),new bt(C[E[1]],S)),$.add(we),b.add($),{g:$,shell:we}}),z=P[1].shell,L=n0.map(([E,W,$],we)=>{let be=new Rt,Me=new bt(y.get("wheel"),p);return be.position.set(E,W,$),be.add(Me),P[we<2?0:1].g.add(be),{hub:be,w:Me,x:E,y:W,z:$,up:0}}),H={y:0,pitch:0,roll:0},F=(E,W,$)=>{let we=0;for(let be of[-.24,0,.24,$])for(let Me of[-.11,.11])we=Ln(we,w.under.at(be-W,E+Me-mn(be-W))-(Yt(be)===.24?.05:0));return we},k=[[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]].map(([E,W])=>({x:E,y:0,z:W,up:0})),M=new Tn,V=new Tn,O=new Zn,U=new fe(0,1,0),J=E=>{if(b.matrixAutoUpdate=!E||!E.flat,b.matrixAutoUpdate)return;let{x:W,y:$,z:we}=b.position,be=E.flat,Me=1.1,st=be*(Ts(W+Me,we)-Ts(W-Me,we))/(2*Me),$e=be*(Ts(W,we+Me)-Ts(W,we-Me))/(2*Me);b.updateMatrix(),O.setFromUnitVectors(U,wo.copy(U).lerp(E.lean,be).normalize()),M.makeRotationFromQuaternion(O),b.matrix.setPosition(0,0,0).premultiply(M).premultiply(V.set(1,0,0,0,-st,1,-$e,0,0,0,1,0,0,0,0,1)).setPosition(W,$,we),b.matrixWorldNeedsUpdate=!0},le=(E,W,$,we,be)=>{let Me=We.wheels.length?We.wheels:k,st=_s($),$e=Kt($),ft=h.speed*.045*(_s(h.spin)<0?-1:1);for(let ci of Me){let nr=we*F(E+ci.x*st+ci.z*$e,W-ci.x*$e+ci.z*st,ft);ci.up+=(nr-ci.up)*bs(nr>ci.up?30:12,be)}let Bt=0,Jn=0,Fi=0,wi=0,us=0,tn=0;for(let ci of Me)Bt+=ci.up/Me.length,Jn+=ci.z/Me.length,Fi+=ci.x*ci.up,wi+=ci.x*ci.x;for(let ci of Me)us+=(ci.z-Jn)*ci.up,tn+=(ci.z-Jn)**2;let Bn=wi?Fi/wi:0,tr=us/tn,Ba=Bt-Jn*tr;if(H.y=Ba,H.roll=.6*Bn,H.pitch=-.6*tr,We.wheels.length)for(let ci of Me)ci.hub.position.y=ci.y+Un(ci.up-Ba-.6*(Bn*ci.x+tr*ci.z),-.14,.14)},Z=null,Y=!1,de={get:(E,W)=>(Y&&Z?Z:y).get(E,W)},ve=mh(de,p),{root:De,chest:ne,head:Xe,arms:pe}=ve;De.position.set(...ao),z.add(De);let _e=[.74,.7,.72],j=gt({lump:.4,freq:.7,round:!0,tint:_e}),xe=mh(y,j,{seated:!0}),He=Fv(y,d,[P[0].shell,z]),tt=Wv(y);b.add(tt.root);let me=zv({kit:y,M:d,ute:b,scene:t,fetchFile:s}),je={id:"ute",c:Lc("ute"),halves:P,wheels:L,mate:ao,driver:[.44,.85,-.5],mateIn:z,driverIn:P[0].shell,small:.82,dim:!0,front:2.8,back:2.8,perch:[0,1.42,-1.75],fleece:null},Ze={id:"dino",c:Lc("dino"),halves:[],wheels:[],mate:Fh.mate,driver:Fh.driver,mateIn:tt.deck,driverIn:tt.deck,small:1,dim:!1,front:3,back:3,perch:[0,3,1.6],fleece:null,head:tt.head,seatFor:E=>E==="head"?tt.head:tt.deck,surface:E=>E==="head"?d.dinoHead:Ze.hide||=tt.hide(d)};Ze.fleece=new bt(z0(d,tt.hide(d),{low:1.5,n:60,size:1.35,keep:[Fh.mate,Fh.driver,[0,2.7,.3,1]]}),p),Ze.fleece.frustumCulled=Ze.fleece.visible=!1,tt.deck.add(Ze.fleece);let Et=E=>E==="dino"?Promise.resolve(Ze):E==="ute"?Promise.resolve(je):me.load(E),ke=E=>E==="dino"?Ze:me.made[E]||je,Le,We=je,Ge=ao,X=!1,ht=()=>h.mode==="title"?St.toys:h.toys,Dt=()=>{},_t=E=>{Dt(),We.fleece&&(We.fleece.visible=!1),We=E,h.car=E.id,h.whole=E.c.cut===void 0,h.reach=[E.front+.6,E.back+.4],h.perch=E.perch,He.fit(E),X=E!==je;let W=E.c,$=E.dim??W.dim;P.forEach(we=>{we.g.visible=!X}),tt.root.visible=E===Ze;for(let we in me.made)me.made[we].root.visible=me.made[we]===E;E.shadow&&me.dress(E),Ge=E.mate,E.mateIn.add(De),E.driverIn.add(xe.root),De.position.set(...Ge),xe.root.position.set(...E.driver),xe.root.scale.setScalar(E.small??W.small),j.uniforms.uTint.value.set(...$?_e:[1,1,1]),xe.open=!$,xe.astride(W.legs?W.legs:null),xe.look&&xe.wear(xe.look)},Se=()=>h.place===3?Gr:Os,h={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Rs(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0};_t(je);let ye=E=>{if(E=E&&!!Z,E!==Y){Y=E;for(let W of _l)u[W]=de.get(W);u.mine=x0(de,St.looks[0]),ve.wear(St.looks[0]),Le=void 0}},Ie=()=>{u.mine=x0(de,St.looks[0]),ve.wear(St.looks[0]),xe.wear(St.looks[1]),xe.arms.forEach((W,$)=>{let we=$?1:-1;W.quaternion.setFromUnitVectors(Qs(0,-1,0),Qs(-we*.06,-.16,-1).normalize())}),R.set(St.ute),He.show(ht());let E=qr.find(W=>W.id===St.ute);tt.colour([1,3,5].map(W=>parseInt((E.id==="rainbow"?"#f07db0":E.c).slice(W,W+2),16))),Le=void 0};Ie();let D=(()=>{let E=new _i(No.ute*2,No.ute*2,5,5);E.rotateX(-Si/2);let W=E.attributes.uv;for(let we=0;we<W.count;we++)W.setXY(we,W.getX(we)/4,.75+W.getY(we)/4);let $=new bt(E,jn(m,.66));return $.position.y=.055,$.renderOrder=-3,$.material.depthTest=!1,$.frustumCulled=!1,t.add($),$})(),[I,te,Ae]=["ride","robot","baby"].map(E=>{let W=Mc[E],$=new _i(W*2,W*2,5,5),we=Object.keys(Mc).indexOf(E),be=$.attributes.uv;$.rotateX(-Si/2);for(let st=0;st<be.count;st++)be.setXY(st,(we%4+be.getX(st))/4,(1-Dr(we/4)+be.getY(st))/2);let Me=new bt($,jn(f,.66));return Me.position.y=.055,Me.renderOrder=-3,Me.material.depthTest=!1,Me.frustumCulled=!1,Me.visible=!1,t.add(Me),Me}),he=new bt(Gt(d.woolly),p);he.visible=!1,he.t=9,P[0].shell.add(he),je.fleece=he;let Re=new bt(y.get("gift"),p);Re.visible=!1,b.add(Re);let Oe=Tv(y,d,R,S,p),G={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};b.add(Oe.root),h.bot=G,Object.defineProperty(h,"tall",{get:()=>We===Ze||G.k>.5});let Ne=new bt(y.get("key"),p);Ne.position.set(...U0),Ne.scale.setScalar(F0),Ne.visible=!1,z.add(Ne);let Ke=new bt(Ne.geometry,p);Ke.visible=!1,Ke.frustumCulled=!1,t.add(Ke);let pt=E=>{if(E!==G.up&&(G.up=E,Oe.root.visible=E,P.forEach(W=>{W.g.visible=!E}),(E?Oe.torso:z).add(De),(E?Oe.torso:P[0].shell).add(xe.root),Ge=E?Oe.seat:ao,De.position.set(...Ge),xe.root.position.set(.44,E?.32:.85,E?-.2:-.5),!E)){He.show(ht());for(let W of ht())He.pop(W)}};Dt=()=>{G.k=G.to=G.dash=G.face=0,G.show=-1,Ke.visible=!1,pt(!1)};for(let E of[b])E.traverse(W=>{W.frustumCulled=!1});let K=14,Be=48,nt=56,lt=40,wt=56,mt=(E,W,$)=>{let we=new Gi(E,W,$);return we.frustumCulled=!1,we.instanceMatrix.setUsage(il),t.add(we),we},Zt=mt(u.coin,gt({lump:.5,freq:.62,glow:.07}),Be),et=mt(u.coinFar,Zt.material,Be),cn=gt({lump:.4,freq:.4,round:!0}),Ft=["loon","loonFar"].flatMap(E=>[null,[150,104,214],[84,156,226]].map(W=>mt(y.get(E,W?{pink:W}:void 0),cn,6))),xt=mt(u.puff,gt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),nt),fn=mt(Gt(d.crumb),gt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),lt),Sn=(()=>{let W=new Uint8Array(4096);for(let we=0;we<1024;we++){let be=Bl(we%32-15.5,Dr(we/32)-15.5)/15.5;W[we*4]=255*Un(1-be,0,1)**1.3*1,W[we*4+3]=255}let $=new or(W,32,32);return $.magFilter=$.minFilter=Di,$.needsUpdate=!0,$})(),Qt=new _i(1,1);Qt.rotateX(-Si/2);let ge=mt(Qt,jn(Sn,.7),Be);ge.position.y=.07,ge.renderOrder=-3,ge.material.depthTest=!1;let qe=mt(Gt(d.crumb),gt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),wt),Pe=[],Je=[],At=[],Ct=[];for(let E=0;E<wt;E++)Ct.push({t:9,life:1});for(let E=0;E<nt;E++)Je.push({t:9,life:1});for(let E=0;E<lt;E++)At.push({t:9,life:1});h.hat=u.mine?"mine":null;let rt={x:0,y:0,seen:!1},yt={l:0,r:0},un=E=>Object.assign(E,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,by:0,gone:!!E.extra}),qt=E=>h.s+E.run-h.run,gn=E=>(E.lane?al(E.run,E.lane):mn(qt(E)))+E.o,It=E=>!E.lane||!dt.lane||E.lane===dt.lane,an=E=>(E.run-h.run)*h.f,sn=E=>!E.low&&(E.kind==="high"||E.kind==="loon");function Ot(){Pe.length=0;for(let Me=0;Me<K;Me++)Pe.push(un({extra:!0,i:Me,run:0,o:0,y:1.35}));if(h.mode==="title")return;let E=0,W=Ge[1]+3.5,$=(Me,st,$e,ft)=>Pe.push(un({i:Pe.length,run:Me,o:st,y:$e,kind:ft,lane:E})),we=(Me,st=Me)=>!on.tight(Me,E)&&!on.tight(st,E)&&!Ll(h).some($e=>Me<$e.at+13&&st>$e.at-13)&&!(h.place===3?Cc.filter($e=>!$e.lane||$e.lane===E):L0).some($e=>Me<$e.at+8&&st>$e.at-8),be=(Me,st)=>on.coinAt(Me)||3.4*Kt(st*.95)+.9*Kt(st*2.3);for(let[Me,st,$e]of h.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,ii-26]]:[[0,34,ii-26]]){E=Me;for(let ft=st,Bt=0,Jn=0;ft<$e;Bt++){if(!we(ft)){ft+=3,Bt--;continue}if(h.mode!=="collect"){if(We.bucket&&Bt%4===2&&!on.busy(ft,E)&&we(ft,ft+6)){let us=.6*be(ft,Bt);[-.15,.15,-.15].forEach((tn,Bn)=>$(ft+Bn*2.2,us,4.35+tn,"high")),ft+=4.4+15;continue}$(ft,be(ft,Bt),1.35,"road"),ft+=17;continue}let Fi="ccaccl"[Jn%6],wi=!on.busy(ft,E)&&we(ft,ft+6);Jn++,Fi==="a"&&wi?([-.2,.15,-.2].forEach((us,tn)=>$(ft+tn*2.7,.25*(tn-1),W+us,"high")),ft+=5.4+14):Fi==="l"&&wi?($(ft,.3*Kt(Bt),W+1.15,"loon"),ft+=15):($(ft,(Bt%2?1:-1)*(3.3+2.9*Yt(Kt(Bt*1.7))),1.9+1.7*Yt(Kt(Bt*2.9+1)),"side"),ft+=13)}}Ue.on&&hi(0)}function hi(E){for(let[W,$,we]of h.place===3?[[0,30,200],[-1,262,940],[1,262,940],[0,1036,ii-30]]:[[0,30,ii-30]])for(let be=$,Me=0;be<we;be+=15,Me++){if(be<E||on.tight(be,W)||on.coinAt(be)||Ll(h).some(Bt=>Yt(be-Bt.at)<13)||(h.place===3?Cc.filter(Bt=>!Bt.lane||Bt.lane===W):L0).some(Bt=>Yt(be-Bt.at)<10)||Yt(be-Se())<8||h.place===3&&Yt(be-Ho)<14)continue;let st=Me%2?1:-1,$e=4.5+1.3*Yt(Kt(Me*1.9)),ft=(Bt,Jn,Fi,wi)=>Pe.push(un({i:Pe.length,run:Bt,o:Jn,y:Fi,kind:wi,lane:W,baby:!0,low:wi==="loon"}));Me%3===1?ft(be,st*$e,3,"loon"):Me%3===2?(ft(be,st*($e-.4),1.15,"road"),ft(be+2.4,st*$e,1.15,"road")):ft(be,st*$e,1.15,"road")}}let oi=pi()<.5?1:-1;function Xn(E){let W=h.place===3;if(dt.on=W&&h.mode!=="title",dt.shift=h.run-h.s,Vt.uHills.value.set(W?dt.on?2:1:0,dt.shift),!dt.on){dt.m=dt.lane=0;return}let $=Kn(h.run),we=dt.m*$+h.o,be=h.mode!=="collect";if(h.run<s0-14)dt.lane=0;else if(h.run>=s0&&h.run<1020&&(!dt.lane||be&&h.run<s0+10&&we*dt.lane<-.5)){let st=dt.lane;dt.lane=be&&Yt(we)>.6?Math.sign(we):st||h.plan.lane,st||(oi=-dt.lane)}let Me=dt.m+Un(dt.lane-dt.m,-E/.6,E/.6);h.o-=(Me-dt.m)*$,Ue.o-=(Me-dt.m)*Kn(Ue.run),dt.m=Me}function gi(E){h.place=E,Wr(E),w=v[E],v.forEach($=>{$.root.visible=$===w}),A.go(E),Vt.uDusk.value.set(...As[E].dusk||s_),xt.material.uniforms.uTint.value.set(...As[E].dust);for(let $ of[D,I,te,Ae,ge])$.material.depthTest=E===3;let W=document.documentElement.classList;v.forEach(($,we)=>W.toggle("in"+we,we===E))}function In(E,W=!1){let{hat:$,lost:we}=h,be=W&&h.place<v.length-1;W&&(St.place=be?h.place+1:0,St.found=Ln(St.found,St.place),ho()),gi(St.place),h.paused=!1,h.mode=E,h.stage="go",document.body.className=E;let Me=E!=="title",st=ke(St.car);st!==We&&_t(st),Dt(),Object.assign(Qn,{t:0,k:0,cool:0,auto:0,due:0}),G.wind=1,G.dash=G.quake=G.think=0,h.gift&&(h.gift=null,Re.visible=!1),Jt("prize").className="",Jt("counter").classList.remove("full"),oe(),be||(h.toys=[...St.toys]),He.show(ht()),Object.assign(h,{s:Me?0:20,run:Me?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,brace:!1,chestT:0,target:null,hat:u.mine?"mine":null,lost:!1,view:Me?1:0,speed:Me?2:8,tally:{},plan:{hat:pi()<.6?0:1,cut:pi()<.4?0:1,bee:Dr(pi()*3),grub:Dr(pi()*3),lane:oi},fly:null}),be&&Object.assign(h,{hat:$,lost:we}),W&&(Object.assign(h,{y:10.5,vy:-1,party:1.6}),xg()),dt.m=dt.lane=0,Xn(0),h.camYaw=Rs(h.s),Me&&h.next?A.force(h.next):A.plan(Me),A.S.snow&&xt.material.uniforms.uTint.value.set(.86,.9,.98),Me&&(h.next=null,q());for(let $e of[Je,At,Ct])for(let ft of $e)ft.t=9;on&&on.fresh(),ae.price(0),ie.t=-1,ie.long=Ht,Me||(Ue.player=!1,Y0=!1),Ue.fresh(E==="both"||(Me?Y0:ze.on),W),Ce(be?h.count:0,!0),Ot(),So.fresh(),rt.x=0,rt.seen=!1,rt.steer=Ye!=="pad",ot=null,b.visible=!0}let N=(E,W,$)=>{E.style.transform=`translateY(${(100-96*mi(1,W/$)**.9).toFixed(1)}%)`},se=E=>{St.coins=Un(St.coins+E,0,bl),ho(),N(Jt("heap2"),St.coins,bl)},Ce=(E,W)=>{h.count=E,h.gift&&h.gift.t<1.3&&(E=gh),Ol(Jt("count"),E),N(Jt("heap"),E,gh);let $=Jt("counter");$.classList.remove("bump"),$.offsetWidth,E&&!W&&$.classList.add("bump")},ae={under(E,W){let $=h.s+E-h.run;return w.under.at($,W-mn($))},travel(){ce(()=>In(h.mode,!0),!0)},mateHead(E,W){Xe.updateWorldMatrix(!0,!1),E.set(0,W?0:.3,0).applyMatrix4(Xe.matrixWorld)},leap(E){ie.t=0,ie.got=!0,ie.kind=0,ie.long=Un(E+Ht/2,Ht,1.9),El(),ae.count("jump")},hang(E){ie.t>=0&&(ie.long=Ln(ie.long,ie.t+E+Ht/2))},bump(){h.bump=14,h.speed=0,h.vy=3.4,h.y=Ln(h.y,.01),h.nose=.1,h.shock=.9,ps()},slow(E,W){h.slowV=E,h.slowT=W},hop(E){h.vy=E,h.y=Ln(h.y,.01)},party(E){h.party=E},count(E){h.tally[E]=(h.tally[E]||0)+1},price(E){Jt("price").style.display=E?"":"none",Ol(Jt("cost"),E)},spill(){let E=mi(5,h.count);if(!E){po();return}let W=0;ae.mateHead(wo);for(let $ of Ut(E))Object.assign(un($),{gone:!1,run:h.run+14+W*5,o:Un(h.o*.5+(W%2?1:-1)*(.6+pi()*2.4),-4,4),y:1.35,drop:0,wait:W*.05,from:wo.clone()}),W++;Ce(h.count-W),se(-W),po(),hg(W)},pay(E,W){let $=0;ae.mateHead(wo);for(let we of Ut(E))Object.assign(un(we),{gone:!1,pay:0,wait:$*.11,from:wo.clone(),to:W.clone()}),$++;Ce(Ln(0,h.count-E)),se(-E)},treat(E,W,$=0){let we=0;for(let be of Ut(W))Object.assign(un(be),{by:$,gone:!1,run:h.run,fly:0,dur:.45+we*.16,from:Qs(E.x+(we-(W-1)/2)*($?.8:.5),E.y+.3*(we%2),E.z)}),$&&Ue.bite(be,be.from,.6,K0.set(0,-h.camYaw,0)),we++},puffs(E,W){for(let $ of Je){if(!W)break;if($.t<$.life)continue;W--;let we=pi()*6.283;Object.assign($,{t:0,life:.7+pi()*.4,x:E.x+_s(we)*.4,y:.25,z:E.z+Kt(we)*.4,vx:_s(we)*3,vy:.8+pi(),vz:Kt(we)*3,size:.45+pi()*.4,r:pi()*6})}},drops(E,W,$,we){for(let be of Ct){if(!W)break;if(be.t<be.life)continue;W--;let Me=pi()*6.283,st=.4+pi()*.6;Object.assign(be,{t:0,life:we?.45:.8,x:E.x,y:E.y,z:E.z,vx:_s(Me)*$*st,vz:Kt(Me)*$*st,vy:(we?1.6:3)+pi()*$,size:(we?.1:.16)+pi()*.14})}},wool(E){he.t=E?0:9,We.fleece&&(We.fleece.visible=E)},woolly:()=>!!We.fleece&&We.fleece.visible,sky:()=>A.S,mills:E=>{w.windy&&w.windy(E)},reveal(){return G.show=0,St.robot||(St.robot=1,ho()),X?4.4:y_},fold(){G.show=-1,G.face=0,ru=0,h.party=0,Ke.visible=!1,G.up&&Vh(.45)},five(E){G.five=E,G.fiveT=1.1,Ah()},burst:(...E)=>re(...E),hand:E=>E.copy(ta),ended(){let E=Jt("won");E.innerHTML="",h.toys.forEach(W=>{let $=fr.findIndex(be=>be.id===W),we=document.createElement("i");we.style.backgroundPosition=`${$%7*100/6}% ${Dr($/7)*100}%`,E.appendChild(we)}),Jt("end").classList.toggle("loot",h.toys.length>0)}},Te=.5,Ue=$v(y,{G:h,ute:b,scene:t,shade:Ae,camera:i,coins:Pe,coinX:gn,coinS:qt,ours:It,ahead:an,roadX:mn,roadSlope:Rs,gap:Kn,fork:dt,act:ae,sound:Yo,level:()=>on,rivers:Ll,FOLLOW:Te,END:ii});Ue.light(Nn);let Ut=E=>{let W=Pe.filter($=>$.extra&&$.fly<0&&$.pay<0&&$.drop>=1);return[...W.filter($=>$.gone),...W.filter($=>!$.gone&&an($)<-14)].slice(0,E)};function vt(E,W,$=0){if(E.gone||E.fly>=0||E.drop<1)return;let we=qt(E);if(sn(E)&&ae.count("high"),E.kind==="loon"){E.gone=!0,pn.set(gn(E),E.y,-we),re(pn,16,5,$?Ue.out:null),Vc(),ae.treat(pn.setY(E.y-($?.4:1.2)),2,$),ae.count("pop"),$&&(Ue.happy=.8);return}if(E.fly=0,E.dur=$?.24:0,E.from=Qs(gn(E),E.y,-we),E.by=$,$){ae.count("baby");return}h.grab=.45,h.target=E,W||Go()}function Pt(){let E=fr.map(Me=>Me.id),W=E.filter(Me=>!h.toys.includes(Me)),$=W.filter(Me=>!St.won.includes(Me)),we=$.length&&pi()<.6?$:W.length?W:E,be=we[Dr(pi()*we.length)];St.won.includes(be)||St.won.push(be),h.toys.includes(be)||h.toys.push(be),h.gift={id:be,t:0},Ce(Ln(0,h.count-gh),!0),ho(),mg(),Jt("counter").classList.add("full")}function B(E,W){let $=h.gift;if(!$)return;let we=$.t;$.t+=E;let be=$.t,Me=Ge[1]+2.65,st=$e=>we<$e&&be>=$e;if(st(1.3)&&(Jt("counter").classList.remove("full"),Ce(h.count,!0),ae.party(3.2)),Re.visible=be>1&&be<2.5,Re.visible){let $e=mi(1,(be-1)/.45),ft=Ln(0,be-1.45),Bt=.22*Hl(-ft*6)*_s(ft*24)*(be>1.45?1:0),Jn=be>2.25?1+(be-2.25)*1.6:1;Re.position.set(0,zn(Me+7,Me,$e*$e),.6),Re.scale.set(Jn*(1+Bt*.6),Jn*(1-Bt),Jn*(1+Bt*.6)),Re.rotation.set(0,.5,be>1.6?.13*Kt((be-1.6)*34)*mi(1,(be-1.6)*2):0)}if(st(1.45)&&is(),st(2.5)){Re.getWorldPosition(wo),ae.burst(wo.clone(),40,8),Mh(),fo(),He.show(ht()),He.pop($.id);let $e=fr.findIndex(ft=>ft.id===$.id);Jt("prize").firstElementChild.style.backgroundPosition=`${$e%7*100/6}% ${Dr($e/7)*100}%`,Jt("prize").className="on"}st(2.7)&&(ps(),$.id==="rockets"&&(Qn.due=9)),be>5.4&&(Jt("prize").className="",h.gift=null)}function ue(E,W){Ce(h.count+1),se(1),kc(h.count-1),E.gone=!0;let $=E.by?Ue.out:null;re(W,7,3,$),h.count>=gh&&!h.gift?Pt():h.count%10===0&&(h.party=2.2,fo(),re(W,26,6,$))}function re(E,W,$,we){for(let be of At){if(!W)break;if(be.t<be.life)continue;W--;let Me=pi()*6.283,st=pi();if(be.t=0,be.life=.6+pi()*.5,be.x=E.x,be.y=E.y,be.z=E.z,be.vx=_s(Me)*$*st,be.vz=Kt(Me)*$*st,we){let $e=be.vx*we.x+be.vz*we.z;$e<.5&&(be.vx+=we.x*(.5-2*$e),be.vz+=we.z*(.5-2*$e))}be.vz-=h.speed*h.f*(we?1:.8),be.vy=2+pi()*$,be.size=(.12+pi()*.14)*(we?.7:1)}}let Ee=()=>{let E=null,W=1,$=Qs(),we=i.aspect;for(let be of Pe){if(be.gone||be.fly>=0||be.drop<1||!It(be))continue;let Me=an(be),st=qt(be),$e=gn(be);if(Me>(A.S.mist?40:62)||Me<-9||($.set($e,be.y+Ec($e,-st,i.position),-st).project(i),$.z>1||Yt($.x)>1.1))continue;let ft=Bl(i.position.x-$e,i.position.z+st),Bt=.6/(ft*.4245),Jn=Bl(($.x-rt.x)*we,$.y-rt.y)/Ln(.17,Bt*1.7);Jn<W&&(W=Jn,E=be)}return E},ot=null,Ye="remote",at={t:0,sum:0},Nt=(E,W)=>{if(J0())return;let $=E.clientX/innerWidth*2-1,we=1-E.clientY/innerHeight*2;if(W!==!0&&ze.on&&rt.steer===!1&&(h.mode==="drive"||h.mode==="both")&&!li.S.on){let be=performance.now(),Me=Math.hypot($-rt.x,we-rt.y);if(be-at.t>500?at.sum=0:at.sum+=Me,at.t=be,rt.x=$,rt.y=we,Mt()||h.stage!=="go"){Ye="remote",rt.seen=!0;return}if(at.sum<1.8||ze.t-ze.drove<2.5)return}Ye="remote",rt.x=$,rt.y=we,rt.seen=rt.steer=!0,yt.l=yt.r=0},Fe=window.PointerEvent?"pointer":"mouse";addEventListener(Fe+"move",Nt,{passive:!0}),addEventListener(Fe+"down",E=>{Nt(E,!0),Cr(),!(li.S.on||h.paused||J0())&&(E.target.closest&&E.target.closest("button")||on.press(!0)||kt("pointer"))});let ie={t:-1,kind:3,land:9,got:!1},Ht=.9,ut=1.55;function kt(E){if(!(h.mode==="title"||h.stage!=="go"||h.paused||li.S.on||h.tapBy!==E&&h.time-h.tapped<.3)){if(h.tapped=h.time,h.tapBy=E,St.robot&&!X&&(h.mode!=="collect"||E==="driver")){if(f1()||E==="driver")return}else if((h.mode!=="collect"||E==="driver")&&(su(),h.fun>0||(h.fun=1.6,I0(We.c.voice)),E==="driver"))return;if(h.mode==="both"&&!Ue.player&&Ue.press++,on.feed(ta)){h.grab=.35,h.target=null;return}if(E==="pointer"&&h.mode==="collect"){let W=Ee();if(W&&!sn(W)){vt(W);return}}ie.t<0&&(ie.t=0,ie.got=!1,ie.long=Ht,ie.kind=(ie.kind+1)%4,El(),ae.count("jump"))}}let en=1.5,fi=()=>Pe.some(E=>!E.gone&&It(E)&&E.fly<0&&an(E)<-5&&an(E)>-170),ai=()=>h.mode!=="title"&&h.stage==="go"&&!h.paused&&!(h.turn>0)&&h.y<.2&&h.run<ii-58&&!on.cutting&&!on.tied&&(h.f<0||h.run>14),On=()=>{h.turn>0||(h.asked=1.6,$t())},$t=()=>{if(ai()){let E=h.f>0;h.asked=0,xn(),h.roam=E&&!fi()?7:0}};function xn(){ai()&&(h.turn=en,h.from0=h.spin,h.swing=h.o*h.f>0?1:-1,rt.steer=!1,rt.x=0,vg(),ae.count("turn"))}Jt("bot").onclick=()=>{kt("driver"),Jt("bot").blur()},Jt("turn").onclick=()=>{On(),Jt("turn").blur()};let Yn="",q=()=>{Jt("about").textContent=h.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",wind:"windy",snow:"snow"}[h.next]}`:Yn};Jt("corner").onclick=()=>{if(h.mode!=="title"||ee)return;let E=[null,"fog","rain","storm",...h.place===3?["wind","snow"]:[]];h.next=E[(E.indexOf(h.next||null)+1)%E.length],Cr(),Ir(),q()};let oe=()=>{let E=h.mode!=="title"&&ze.on;Jt("tip").className=E?"on":"",h.tip=E?8:0},ee=!1,ce=(E,W)=>{ee||(ee=!0,W||(Cr(),Ir(),E!=="title"&&Qe()),Jt("wipe").className="on",setTimeout(()=>{typeof E=="function"?E():In(E),setTimeout(()=>{Jt("wipe").className="",ee=!1},90)},230))},Qe=()=>{try{if(!document.fullscreenElement){let E=document.documentElement.requestFullscreen();E&&E.catch(()=>{})}}catch{}};Jt("drive").onclick=()=>ce("drive"),Jt("collect").onclick=()=>ce("collect"),Jt("both").onclick=()=>ce("both"),Jt("build").onclick=Jt("me").onclick=()=>ce(()=>li.open(h.mode==="drive"?1:0)),Jt("home").onclick=()=>ce("title"),Jt("again").onclick=()=>{on.choosing?ce(h.mode):on.poke()},Jt("next").onclick=()=>{if(!on.choosing||ee){on.poke();return}Ir(),on.dive(),Jt("next").blur()},v.forEach((E,W)=>{Jt("to"+W).onclick=()=>{W===h.place?(Cr(),ps(),h.party=1.2):ce(()=>{St.place=W,St.found=Ln(St.found,W),ho(),In("title")})}}),Jt("pads").onclick=()=>{Cr(),Ir(),setTimeout(()=>{location.href=`pads.html?v=${33}`},150)};let it={on:!1},Tt=wa.map((E,W)=>{let $=document.createElement("button"),we=document.createElement("i");return $.className="tile",$.setAttribute("aria-label",E.name),we.style.backgroundPosition=`${W%5*25}% ${Dr(W/5)*50}%, center`,$.appendChild(we),$.onclick=()=>wn(E.id,$),Jt("garage").insertBefore($,Jt("shut")),$}),Ve=()=>{let E=Ln(0,wa.findIndex(W=>W.id===St.car));Tt.forEach((W,$)=>W.classList.toggle("on",E===$)),Jt("cars").lastElementChild.style.backgroundPosition=`${E%5*25}% ${Dr(E/5)*50}%`},rn=E=>{it.on=E,document.body.classList.toggle("garage",E),document.activeElement&&document.activeElement.blur(),E&&(Xt(),Ve(),it.all||(it.all=wa.reduce((W,$)=>W.then(()=>Et($.id)).catch(()=>{}),Promise.resolve())))};async function wn(E,W){if(!(ee||it.wait)){it.wait=!0,Cr(),Ir(),I0(Lc(E).voice),W.classList.remove("picked"),W.offsetWidth,W.classList.add("picked"),Tt.forEach($=>$.classList.toggle("on",$===W));try{await Promise.all([Et(E),new Promise($=>{setTimeout($,750)})]),St.car=E,ho(),ce(()=>{rn(!1),Ve(),In("title"),h.party=1.6,h.fun=1.6},!0)}catch{is(),Ve()}it.wait=!1}}Jt("cars").onclick=()=>{Cr(),Ig(),ce(()=>rn(!0),!0)},Jt("shut").onclick=()=>ce(()=>rn(!1)),Ve();let En={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Mt=()=>li.S.on||h.paused||h.mode==="title"||h.stage==="end",Xt=()=>{bh(0),v0(!1,0),zc(0),Hc(0),Wc(0)},Mn=E=>{E===!!h.paused||E&&(ee||li.S.on||h.mode==="title"||h.stage==="end")||(h.paused=E,document.body.classList.toggle("paused",E),E?(Xt(),yt.l=yt.r=0):(rt.seen=!1,rt.steer=Ye!=="pad",document.activeElement&&document.activeElement.blur()),Ir())};Jt("onward").onclick=()=>Mn(!1),Jt("home3").onclick=()=>ce("title"),Jt("halt").onclick=()=>Mn(!0),Jt("me3").onclick=Jt("me").onclick,addEventListener("keydown",E=>{if(J0()){E.preventDefault();return}let W=En[E.key];if(E.key==="Enter"&&!Mt()&&!(document.activeElement&&document.activeElement.closest("button"))&&!E.repeat){E.preventDefault(),on.press(!1)||kt("key");return}if(W){if(W[1]>0&&!Mt()&&!E.repeat&&!(ze.on&&Yt(ze.y)>.3)&&On(),E.preventDefault(),Mt()){Ye="pad",E.repeat||An(...W);return}!W[0]||ze.on&&performance.now()-ze.at<1500||(yt.t=performance.now(),W[0]<0?yt.l=1:yt.r=1,E.repeat||on.pick(W[0]))}});function An(E,W){let $=document.activeElement,we=[...document.querySelectorAll("button")].filter(Bt=>Bt.offsetWidth&&getComputedStyle(Bt).visibility!=="hidden"),be=Bt=>{let Jn=Bt.getBoundingClientRect();return[Jn.left+Jn.width/2,Jn.top+Jn.height/2]};if(!we.includes($)){(it.on?Tt.find(Jn=>Jn.classList.contains("on")):li.S.on?Jt("shelf").firstChild:h.paused?Jt("onward"):h.stage==="end"?Jt("next"):E>0?Jt("collect"):Jt("drive")).focus({focusVisible:!0});return}let[Me,st]=be($),$e=null,ft=1e9;for(let Bt of we){if(Bt===$)continue;let[Jn,Fi]=be(Bt),wi=(Jn-Me)*E+(Fi-st)*W,us=Yt((Jn-Me)*W)+Yt((Fi-st)*E);if(wi<8||us>wi*2.2)continue;let tn=wi*(us<(E?$.offsetHeight:$.offsetWidth)*.4?.4:1)+us*1.8;tn<ft&&(ft=tn,$e=Bt)}$e&&($e.focus({focusVisible:!0}),Go())}let ze={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,lead:null,gone:0,t:0,last:0,kid:0,used:-99,hold:0,told:!1,boss:null,lost:0,drove:-99,two:!1,at:-1e9,pull:0},$n=()=>{let E=document.activeElement&&document.activeElement.closest("button");return E&&E.offsetWidth&&getComputedStyle(E).visibility!=="hidden"?E:null},Dn=!1,Li=()=>{let E=Ye==="pad"&&Mt();if(E!==Dn&&(Dn=E,document.documentElement.classList.toggle("steer",E)),E&&!ee&&!$n()){let W=it.on?Tt.find($=>$.classList.contains("on")):li.S.on?Jt("shelf").firstChild:h.paused?Jt("onward"):h.stage==="end"?Jt("next"):Jt("drive");W&&W.focus({focusVisible:!0})}},Ji=new Map,Gs=(E,W)=>W==null?void 0:E.find($=>$.i===W);function o_(E,W){let $=E.n.mid||(E.n.mid={v:[0,0],at:[0,0],t:[0,0]});["x","y"].forEach((we,be)=>{let Me=E[we];Yt(Me)>.3||Yt(Me-$.at[be])>.03?($.at[be]=Me,$.t[be]=0):($.t[be]+=W)>1.6&&($.v[be]+=($.at[be]-$.v[be])*bs(3,W));let st=$.v[be];Yt(Me)<1&&(E[we]=Un((Me-st)/(1-st*Math.sign(Me-st)),-1,1))})}function a_(E,W){let $=ze.t;for(let Me of Ji.keys())Gs(E,Me)||Ji.delete(Me);let we=(Me,st)=>{let $e=Ji.get(st.i);$e.ghost=!0,$e.was=st.i===ze.lead?"lead":st.i===Ue.pad?"pal":"",$e.was==="lead"?(ze.lead=Me.i,ze.used=$,Ue.pad===Me.i&&(Ue.pad=null)):$e.was&&(Ue.pad=Me.i),ze.lost++};for(let Me of E){let st=0;for(let ft of Me.q.axes)st=st*1.37+ft;for(let ft of Me.q.buttons)st=st*1.37+ft.value+(ft.pressed?1:0);let $e=Ji.get(Me.i);$e||Ji.set(Me.i,$e={born:$,at:$,sum:st,ghost:!1,was:"",push:Me.push}),Me.n=$e,Me.held=Me.push||Me.back||Yt(Me.x)>.5||Yt(Me.y)>.5,Me.fresh=Me.push&&!$e.push,$e.push=Me.push,st!==$e.sum&&($e.sum=st,$e.at=$,$e.ghost&&Me.held&&($e.ghost=!1,$e.was==="lead"?(Ue.pad===null&&(Ue.pad=ze.lead),ze.lead=Me.i):$e.was==="pal"&&(Ue.pad=Me.i)))}let be=E.filter(Me=>!Me.n.ghost);Ue.pad===null||Gs(be,Ue.pad)?ze.kid=$:$-ze.kid>10&&(Ue.pad=null),W&&!Gs(be,ze.lead)&&!Gs(be,Ue.pad)&&ze.lead!==null&&ze.gone>1&&(ze.lead=Ue.pad=null,Ue.player=!1);for(let Me of be){if(!Me.held||Me.n.ghost)continue;for(let Bt of be)Bt!==Me&&!Bt.n.ghost&&Bt.held&&Bt.n.at<Me.n.born&&we(Me,Bt);if(!W||ze.lead===null||Me.i===ze.lead||Me.i===Ue.pad)continue;let st=Gs(be,ze.lead),$e=Gs(be,Ue.pad),ft=Bt=>Bt&&!Bt.n.ghost&&Bt.n.at<Me.n.born&&Bt.n.at>Me.n.born-25;st?Ue.pad!==null&&!$e?Ue.pad=Me.i:(ft(st)||ft($e))&&($-Me.n.born<1.2?Me.n.soon=!0:we(Me,ft(st)?st:$e)):(Ue.pad!==null||!Me.n.born)&&(ze.lead=Me.i,ze.used=$)}for(let Me of be)Me.n.soon&&($-Me.n.born>1.2||Me.i===ze.lead||Me.i===Ue.pad)&&(Me.n.soon=!1);return be.filter(Me=>!Me.n.ghost)}function tu(E){if(ze.t+=E,Li(),(ze.wait-=E)>0)return;let W=[],$=h.mode!=="title"&&!li.S.on,we=ze.t-ze.last;ze.last=ze.t;let be=0,Me=0,st=!1,$e=!1;try{for(let tn of navigator.getGamepads?navigator.getGamepads():[])if(tn&&tn.connected&&tn.axes.length>1&&tn.buttons.length){let Bn=ci=>!!(tn.buttons[ci]&&tn.buttons[ci].pressed),tr=(Bn(15)?1:0)-(Bn(14)?1:0)||tn.axes[0],Ba=(Bn(13)?1:0)-(Bn(12)?1:0)||tn.axes[1];W.push({q:tn,i:tn.index,x:tr,y:Ba,push:Bn(0)||Bn(1)||Bn(2)||Bn(3),back:Bn(8)||Bn(9)||Bn(16)||Bn(17)||Bn(4)&&Bn(5),menu:Bn(8)||Bn(9)||Bn(16)||Bn(17)})}W=a_(W,$);for(let tn of W)o_(tn,we)}catch{W=[]}!!W.length!==ze.on&&(ze.on=!!W.length,document.documentElement.classList.toggle("pad",ze.on),oe(),h.mode==="title"&&Ue.fresh(ze.on)),W.length>1!==ze.two&&(ze.two=W.length>1,document.documentElement.classList.toggle("duo",ze.two)),ze.lead!==null&&!Gs(W,ze.lead)?(h.paused||(ze.gone+=we),ze.gone>1&&$&&!ze.told&&ze.t-ze.used<25&&(Mn(!0),h.paused&&(ze.told=!0,ze.lost++,Ye="pad")),ze.gone>15&&(ze.lead=Ue.pad=null,Ue.player=!1)):(ze.gone=0,ze.told=!1);for(let tn of W){let Bn=tn.push||Yt(tn.x)>.5||Yt(tn.y)>.5;Bn&&(ze.at=performance.now()),($?ze.lead===null&&(Mt()?tn.push:Bn)&&tn.i!==Ue.pad:tn.fresh)&&(ze.lead=tn.i),Bn&&tn.i===ze.lead&&(ze.used=ze.t)}Mt()||(ze.boss=null);let ft=null,Bt=Gs(W,ze.lead);for(let tn of W){if($&&ze.lead!==null&&tn.i!==ze.lead&&!(Mt()&&(!Bt||tn.i===ze.boss))){if(tn.n.soon){$e=$e||tn.menu;continue}(!ft||tn.i===Ue.pad)&&(ft=tn);continue}Yt(tn.x)>Yt(be)&&(be=tn.x),Yt(tn.y)>Yt(Me)&&(Me=tn.y),st=st||tn.push,$e=$e||tn.back}ze.rx=ze.ry=0;for(let tn of W)if(tn!==ft&&tn.q.mapping==="standard"){let[,,Bn=0,tr=0]=tn.q.axes;Yt(Bn)>Yt(ze.rx)&&(ze.rx=Bn),Yt(tr)>Yt(ze.ry)&&(ze.ry=tr)}if(ft&&ft.menu&&!Mt()?(ze.hold+=we)>.8&&(Mn(!0),h.paused&&(ze.boss=ft.i,ze.back=$e=!0,Ye="pad")):ze.hold=0,l_(ft),!W.length){ze.wait=.5,ze.x=ze.y=0;return}ze.y=Me;let Jn=Ye==="pad";(st||$e||Yt(be)>.5||Yt(Me)>.5)&&(Ye="pad"),ze.x=Yt(be)<.18?0:(be-.18*Math.sign(be))/.82,ze.x&&(ze.drove=ze.t);let Fi=Yt(Me)>Yt(be)&&Yt(Me)>.6?Math.sign(Me):0,wi=Fi?0:be>.6?1:be<-.6?-1:0,us=(wi||Fi)&&(wi!==ze.side||Fi!==ze.tilt);if(us?ze.again=.45:(wi||Fi)&&Mt()&&(ze.again-=E)<=0&&(ze.again=.17,us=!0),us&&(Mt()?Jn&&$n()&&An(wi,Fi):wi&&h.stage!=="go"&&on.pick(wi)),ze.side=wi,ze.tilt=Fi,Me>.5&&Me>Yt(be)*.85&&!Mt()){let tn=ze.pull;ze.pull+=E,tn<.13&&ze.pull>=.13&&On()}else Me<.35&&(ze.pull=0);if(st&&!ze.down)if(Cr(),Mt()){let tn=$n();tn&&Dn&&tn.click()}else on.press(!1)||kt("pad");ze.down=st,$e&&!ze.back&&(it.on?Jt("shut").click():li.S.on?Jt("done").click():h.stage==="end"?ce("title"):Mn(!h.paused)),ze.back=$e,Li()}let Y0=!1,$0=0;function l_(E){if(!E){Ue.x=Ue.y=0,$0=0;return}let[W,$]=[0,1].map(st=>{let $e=st?E.y:E.x,ft=E.q.axes[st+2]||0,Bt=Yt(ft)>Yt($e)?ft:$e;return Yt(Bt)<.18?0:Un(Bt*1.15,-1,1)}),we=0,be=0;if(E.q.buttons.forEach((st,$e)=>{$e>11&&$e<16||st&&(st.pressed||st.value>.4)&&(we|=1<<$e,$0&1<<$e||(be=1))}),$0=we,h.paused||ee){Ue.x=Ue.y=0;return}if(Ue.x=W,Ue.y=$,!be&&Yt(W)<.5&&Yt($)<.5)return;Cr(),Ue.pad=E.i;let Me=Ue.on;!Me&&h.stage!=="go"||(Ue.player=!0,Me?Ue.press=mi(2,Ue.press+be):(Y0=!0,hi(h.run+45),Ue.join()))}let J0=()=>ze.two&&h.mode!=="title"&&!li.S.on&&performance.now()-ze.at<1500;Jt("swap").onclick=()=>{let E=[...navigator.getGamepads()].filter($=>$&&$.connected&&$.index!==ze.lead&&!(Ji.get($.index)||{}).ghost),W=E.find($=>$.index===Ue.pad)||E[0];W&&(Ue.pad=ze.lead,ze.lead=W.index,Ue.on&&(Ue.player=!0)),Mn(!1)},addEventListener("keyup",E=>{E.key==="ArrowLeft"&&(yt.l=0),E.key==="ArrowRight"&&(yt.r=0)}),addEventListener("contextmenu",E=>E.preventDefault());let kh=[720,810,900,990,1080],c_=[24,25,30,48,50,60,72,75,90,100,120,144,165],s1=+new URLSearchParams(location.search).get("q")||0,zh=!1,So={size:kh.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],away:0,rest(){this.n=this.t0=this.work=0,this.gaps.length=0,this.skip=2},fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,Vl())},to(E){this.size=E,this.slow=this.sum=this.good=0,this.skip=1,Vl()},tick(E,W=0){if(!this.t0){this.t0=this.last=E;return}if(E-this.last>400){!document.hidden&&h.mode!=="title"&&h.run>2&&this.away++,this.rest(),this.t0=this.last=E;return}this.gaps.push(E-this.last),this.last=E,this.work+=W,this.n++;let $=E-this.t0;if($<1e3)return;r1(),this.fps=this.n*1e3/$;let we=this.work/this.n,be=this.gaps.sort(($e,ft)=>$e-ft),Me=1e3/be[Dr(be.length*.25)],st=c_.find($e=>Yt($e-Me)<$e*.03);this.hz=st||Math.round(Me),this.n=0,this.t0=E,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!s1&&!zh&&this.judge(this.fps)),Jt("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${n.height}p \xB7 screen ${this.hz} \xB7 work ${we.toFixed(1)} \xB7 v${33}${this.sound?` \xB7 sound restarted ${this.sound}`:""}${ze.lost?` \xB7 controller lost ${ze.lost}`:""}${this.away?` \xB7 interrupted ${this.away}`:""}`},judge(E){this.hold--;let W=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let $=this.trial;if($.sum+=E,++$.n<2)return;this.trial=null,$.sum/2>$.before+2.5?(this.need=mi(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=mi(600,this.wait*4),this.to($.from))}else E<W*.9?(this.good=0,this.sum+=E,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Ln(0,this.size-(this.size===kh.length-1?2:1))))):(this.slow=this.sum=0,E>W*.95&&++this.good>=this.need&&this.size<kh.length-1&&this.to(this.size+1))}};function Vl(){let E=innerWidth/innerHeight,W=Math.round(innerHeight*(devicePixelRatio||1)),$=s1||mi(zh?1440:kh[So.size],W);e.setSize(Math.round($*E),$,!1),i.aspect=E,i.fov=E<1.4?62:46,i.updateProjectionMatrix()}addEventListener("resize",Vl),Vl();let Nr=null;function r1(){let E=h.mode!=="title"&&!document.hidden;try{E&&!Nr&&navigator.wakeLock?(Nr="asked",navigator.wakeLock.request("screen").then(W=>{Nr=W,W.addEventListener("release",()=>{Nr=null}),h.mode==="title"&&W.release()},()=>{Nr="no"})):!E&&Nr&&Nr.release&&Nr.release()}catch{Nr="no"}}document.addEventListener("visibilitychange",()=>{cg(document.hidden),document.hidden?(So.away++,Nr==="no"&&(Nr=null)):r1(),So.rest()});let li=jv({kit:y,near:{get:(E,W,$)=>(Z||y).get(E,W,$)},blob:Sn,shadowMap:m,ute:b,paint:R,toys:He,worn:ht,onCoins:()=>se(0),onDone:()=>ce(()=>{let E=li.S.hatWas,W=St.looks[0];li.close(),zh=!1,er&&(er.dispose(),er=null),So.fresh(),Vl(),Ie();let $=W.hat+W.dye;((h.mode==="title"||!h.lost)&&(h.hat==="mine"||!h.hat)||$!==E)&&(h.hat=u.mine?"mine":null,h.lost=!1,on.skipShop()),Ce(h.count,!0),We!==ke(St.car)&&_t(ke(St.car)),h.paused&&(Wl(1e-4),Xt()),rt.seen=!1,yt.l=yt.r=0,tp=performance.now()})}),er=null,Z0=new bt(new _i(2,2),new Hi({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));Z0.frustumCulled=!1,li.paint=()=>{let E=n.width,W=n.height;er?(er.width!==E||er.height!==W)&&er.setSize(E,W):(er=new Us(E,W,{samples:4,minFilter:vi,magFilter:vi}),e.properties.get(er).__useRenderToTexture=!1),e.setRenderTarget(er),e.render(li.scene,li.camera),e.setRenderTarget(null),Z0.material.uniforms.map.value=er.texture,e.render(Z0,li.camera)};let o1=li.open;li.open=E=>{li.S.hatWas=St.looks[0].hat+St.looks[0].dye,Xt(),A.clear(),Vt.uHeave.value.set(0,0,0,0),Vt.uHills.value.set(0,0),Vt.uDusk.value.set(...s_),Vt.uSunDir.value.copy(Qu),Dt(),X&&_t(je),I.visible=te.visible=me.shade.visible=!1,o1(E),zh=!0,So.fresh(),Vl()};let on=wv({scene:t,M:d,geo:u,bigShadow:f,greenShadow:x,wildShadow:_,farmShadow:T,blob:Sn,G:h,ptr:rt,camera:i,act:ae}),a1=new Tn,u_=new Zn,Bh=new Zn,K0=new ji,wo=Qs(),l1=Qs(),ta=Qs(),cs=Qs(),h_=Qs(0,-1,0),qs=Qs(),c1=Qs(),u1=Qs(),pn=Qs(),ka=(E,W,$,we,be,Me,st,$e,ft=0,Bt=0,Jn=0)=>{E.setMatrixAt(W,a1.compose(wo.set($,we,be),u_.setFromEuler(K0.set(ft,Bt,Jn)),l1.set(Me,st,$e)))},Ds=E=>(E=Un(E,0,1),E*E*(3-2*E)),f_=E=>{let W=Un((E-.6)/.2,0,1),$=Kt(W*Si);return{along:Ds(E/.46),y:E<.3?5.7*Kt(E/.3*Si/2):E<.6?zn(5.7,2.3,((E-.3)/.3)**2):E<.8?2.3+.1*Kt(W*38)*$:zn(2.3,-5.2,((E-.8)/.2)**2),pitch:E<.14?.5*Ds(E/.14):zn(.5,-Si/2,Ds((E-.14)/.38)),roll:.13*Kt(W*32)*$}},nu=E=>{let W=($,we,be)=>E>$-we&&E<$+be;return E>ii-62||W(Se(),24,4)||h.place===3&&(W(as,28,14)||ba.some($=>$.lane===dt.lane&&W($.at,38,10)))||h.lost&&Pl(h).some($=>W($.at,34,6))},iu=()=>!!St.robot&&!X&&!G.up&&G.wind>=1&&h.mode!=="title"&&h.stage==="go"&&!(h.turn>0)&&!on.cutting&&!on.tied&&!h.fly&&h.y<.3&&h.run>6&&[0,15,30,45].every(E=>!nu(h.run+E*h.f));function Hh(E=1.25){pt(!0),Object.assign(G,{to:1,k:0,rate:E,wind:0,left:h.mode==="collect"?8:14,clicks:0}),h.stage==="go"&&(h.vy=2.8,h.y=Ln(h.y,.01)),R0(!0),ae.count("robot"),he.visible&&(ae.wool(!1),ae.puffs(b.position,12)),b.getWorldPosition(pn),ae.burst(pn.setY(pn.y+1.4).clone(),22,6)}let Vh=(E=.95)=>{G.to&&(G.to=0,G.rate=E,R0(!1))},d_=()=>h.place===2?Km.some(E=>{let W=Yt(E-h.s)%dn;return mi(W,dn-W)<17}):h.place===3&&dt.lane===1&&Yt(Ui.at-h.run)<24,j0=E=>{h.y>.02||(h.vy=d_()?mi(E,4.6):E,h.y=.01,ps(),ae.count("bound"))};function p_(){Oe.land(1),G.quake=1,Tg(),ae.puffs(pn.set(mn(h.s)+h.o,0,-h.s-.5),12);for(let E of Pe)!E.gone&&E.fly<0&&E.pay<0&&E.drop>=1&&It(E)&&!sn(E)&&an(E)>-7&&an(E)<13&&vt(E,!0)}let Qn={t:0,k:0,cool:0,auto:0,due:0},h1=()=>He.lit&&!G.up&&h.mode!=="title"&&h.stage==="go"&&!h.paused&&!(h.turn>0)&&!h.wet&&!(h.slowT>0)&&!(h.bump>0)&&!on.cutting&&!on.tied&&!(h.fly&&h.fly.on)&&h.run<ii-80&&!(h.lost&&Pl(h).some(E=>E.at-h.run>-4&&E.at-h.run<45));function su(E){return Qn.t>0||Qn.cool>0||!h1()?!1:(Qn.t=E?5:3,Qn.cool=Qn.t+2.5,Qn.auto=Qn.t+11,Qn.due=0,bh(Qn.t),E&&(ae.party(2),Xo()),h.vy=Ln(h.vy,2.2),h.y=Ln(h.y,.01),ae.count("boost"),!0)}function m_(E){Qn.cool=Ln(0,Qn.cool-E),Qn.auto=Ln(0,Qn.auto-E),Qn.t>0&&(Qn.t-=E)>0&&!h1()&&(Qn.t=0,bh(0)),Qn.due>0&&(Qn.due-=E)<3?su(!0):!Qn.t&&!Qn.due&&!Qn.auto&&!h.gift&&He.lit&&[0,15,30,45].every(W=>!nu(h.run+W*h.f)&&!on.busy(h.run+W*h.f,dt.lane))&&su(!1),Qn.k+=((Qn.t>0?1:0)-Qn.k)*bs(Qn.t>0?5:2.2,E),Qn.k<.002&&(Qn.k=0),He.boost=Qn.k}function f1(){return G.up?(G.to&&G.k>.85&&!(h.turn>0)&&j0(9.4),!0):iu()?(Hh(),St.robot<2&&(St.robot=2,ho()),!0):su()?!0:(G.wiggle=.5,!1)}function g_(E){if(G.show>=0)v_(E);else if(G.up){let W=Ll(h).find($=>($.at-h.run)*h.f>-12&&($.at-h.run)*h.f<44);if(G.to&&G.k>=1&&(G.left-=E,G.left<=0&&h.y<=0&&!W&&!(h.turn>0)&&Vh()),G.to&&(nu(h.run)||h.stage!=="go")&&Vh(.8),G.to&&G.k>.9&&h.y<=0&&!(h.turn>0)){let $=W?(W.at-h.run)*h.f:99;if($<12.5&&$>-9.5){let we=($+12.5)/15.5;$<9&&(Bc(),ae.puffs(pn.set(mn(h.s)+h.o,0,-h.s),6)),j0(Ln(5,8.5*we)),G.dash=we,h.speed=Ln(h.speed,15.5),ae.count("river")}else h.place===1&&ko.some(we=>(we.at-h.run)*h.f<6.5&&(we.at-h.run)*h.f>2)&&j0(9.4)}}else if(St.robot&&h.mode!=="title"&&!X&&h.stage==="go"){if(G.wind<1&&h.speed>1){let W=Dr(G.wind*12);G.wind=mi(1,G.wind+E/(h.mode==="collect"?20:9)),Dr(G.wind*12)>W&&(G.turnTo=(G.turnTo||0)-Si/3),G.wind>=1&&(kc(7),Ne.getWorldPosition(pn),ae.burst(pn.clone(),8,3))}if(h.mode==="collect"&&(G.think=(G.think||0)-E)<=0){G.think=.4;let W=Ll(h)[1],$=W?W.at-h.run:0;h.f>0&&iu()&&($>44&&$<58||!($>-10&&$<260)&&[0,12,24,36,48,60,72].every(we=>!nu(h.run+we)&&!on.busy(h.run+we,dt.lane)))&&Hh()}}G.up&&(G.k=Un(G.k+(G.to?E:-E)/G.rate,0,1),!G.to&&G.k<=0&&pt(!1)),G.fiveT=Ln(0,G.fiveT-E),G.wiggle=Ln(0,G.wiggle-E),Ne.visible=!!St.robot&&!Ke.visible&&!G.up,G.spin+=((G.turnTo||0)-G.spin)*bs(14,E),G.up&&G.to&&G.show<0&&(G.turnTo=(G.turnTo||0)+E*2.4),Ne.rotation.z=G.spin+.4*G.wiggle*Kt(h.time*40)}function x_(E,W,$,we){if(!G.up)return;let be=on.friend,Me=0;be&&(Me=Un(zl(-(be.x-b.position.x),-(be.z-b.position.z)),-1,1)),Oe.step(E,W,{k:G.k,speed:we>=0?0:h.speed,steer:h.steer,lean:h.lean,up:$,party:h.party>0&&(h.stage!=="go"||h.speed<1),five:G.fiveT>0?G.five:0,face:G.face,look:Me,spin:G.spin,roll:h.wheel,still:h.speed<.6})&&(G.foot=!G.foot,Ag(G.foot))}let za=2.5,Q0=4.3,ep=6.3,y_=9.2;function v_(E){let W=G.show;G.show+=E;let $=G.show,we=ft=>W<ft&&$>=ft,be=ii-h.run,Me=mn(h.s+be),st=-(h.s+be),$e=Ts(Me,st);if(X){Ke.visible=$>.4&&$<3.4;let ft=Ds(($-.4)/.9),Bt=Ds(($-1.7)/1);ae.mateHead(pn),Ke.position.set(zn(Me,pn.x,Bt),zn($e+zn(1.6,5.8,ft),pn.y+2.4,Bt),zn(st,pn.z,Bt)),Ke.rotation.set(0,$*5,0),Ke.scale.setScalar(1.5*ft),we(.45)&&Mh(),we(3.4)&&(ae.burst(Ke.position.clone(),40,8),fo(),ae.party(3),G.show=-1);return}if(Ke.visible=$>.4&&$<za,Ke.visible){let ft=Ds(($-.4)/.8),Bt=Ds(($-1.3)/(za-1.3)),Jn=Bt*Bt;Ne.getWorldPosition(pn),Ke.position.set(zn(Me,pn.x,Bt)+2.6*Kt(Bt*Si),zn($e+zn(1.6,5.4,ft),pn.y,Jn)+1.8*Kt(Bt*Si),zn(st,pn.z+1.4*Kt(Bt*Si),Bt)),Ke.rotation.set(0,(1-Bt)*$*6,0),Ke.scale.setScalar(zn(2.1*ft+.01,F0,Jn))}we(.45)&&Mh(),we(za)&&(is(),Ir(),G.turnTo=G.spin=0,h.vy=1.6,h.y=Ln(h.y,.01),Ne.getWorldPosition(pn),ae.burst(pn.clone(),14,4));for(let ft=0;ft<6;ft++)we(za+.25+ft*.27)&&(Mg(ft),G.turnTo-=Si*.72,G.quake=.3+ft*.08);if($>za&&$<Q0&&!G.up?ru=.05*(($-za)/(Q0-za)):ru=0,we(Q0)&&(Hh(1.9),G.turnTo=0),we(ep-.4)){let ft=i.position.x-b.position.x,Bt=i.position.z-b.position.z;G.face=zl(-ft,-Bt)+h.yaw}we(ep)&&(Eg(),G.quake=.5),we(ep+.55)&&(ae.party(1e3),fo(),b.getWorldPosition(pn),ae.burst(pn.setY(pn.y+5).clone(),40,8))}let ru=0,ss={up:0,wait:0,dug:-99,fun:0,at:new fe};function __(E,W,$){let we=0,be=0;if($)if(rt.seen&&rt.steer!==!1)we=Un((Yt(rt.y)<.1?0:rt.y-.1*Math.sign(rt.y))/.42,-1,1);else{let Me=Un((-ze.y-.25)/.6,0,1),st=Yt(ze.ry||0)>.15?-ze.ry:0;we=Yt(st)>Me?Un(st*1.1,-1,1):Me,be=Yt(ze.rx||0)>.15?ze.rx:0,!we&&!be&&h.run>4&&h.run<30&&(we=.9*Kt((h.run-4)/26*2*Si))}else h.mode==="collect"&&(we=.35*Kt(W*.7));return we=mi(we,on.headroom()),ss.wait-=E,$&&Yt(we-ss.up)>.45&&ss.wait<0&&(dg(we>ss.up),ss.up=we,ss.wait=.45),{lift:we,swing:be}}function b_(E){We.bucket.updateWorldMatrix(!0,!1),ss.at.set(0,-.36,0).applyMatrix4(We.bucket.matrixWorld),E&&(h.scoop=ss.at);let W=ss.fun>1.08&&h.fun<=1.08;ss.fun=h.fun,!(!W||h.stage!=="go"||h.wet)&&(fg(),ae.puffs(pn.set(ss.at.x,0,ss.at.z),6),ae.count("scoop"),ss.dug>h.run&&(ss.dug=-99),h.run-ss.dug>45&&(h.tally.dig||0)<6&&(ss.dug=h.run,ae.count("dig"),ae.treat(pn.set(ss.at.x,.3,ss.at.z),1+(h.tally.dig%3===0)),qo()))}let d1=(E,W,$,we)=>{let be=h.scoop;return!!be&&Bl(W-be.x,($-be.y)*.9,we-be.z)<(sn(E)?1.8:1.3)};function Wl(E){h.time+=E,Vt.uTime.value=h.time,tu(E),g_(E);let W=h.mode!=="title",$=h.mode==="drive"||h.mode==="both",we=on.leap(),be=h.mode==="drive"?13:h.mode==="both"?10:h.mode==="collect"?8.5:8;h.slowT=Ln(0,h.slowT-E),h.shock=Ln(0,h.shock-E),m_(E),be*=1+(h.mode==="collect"?.3:.5)*Qn.k,h.wet&&!G.up&&(be=mi(be,8.5)),h.slowT>0&&(be=mi(be,h.slowV));let Me=be;W&&(be=on.speed(be)),G.dash>0&&(G.dash-=E,be=Ln(be,15.5));let st=h.turn>0;st&&(be=mi(be,4.2)),h.speed+=(be-h.speed)*bs(h.slowT>0||be<Me?7:Qn.t>0?3:1.7,E),be===0&&h.speed<.05&&(h.speed=0),h.bump>0&&(h.speed=0,h.bump=h.bump<.6?0:h.bump*Hl(-4.6*E),h.bump||(h.nose=0)),we>=0&&(h.speed=0);let $e=we>=0?f_(we):null;$e?h.from||(h.from={o:h.o,run:h.run}):h.from=null,$e&&(h.vo=0,h.o=zn(h.from.o,0,$e.along));let ft=1.2*Kt(h.time*.5),Bt=null;$&&((yt.l||yt.r)&&ze.on&&performance.now()-(yt.t||0)>1300&&(yt.l=yt.r=0),(yt.l||yt.r)&&h.stage==="go"&&(rt.x=Un(rt.x+(yt.r-yt.l)*E*1.4,-.75,.75),rt.seen=rt.steer=!0),ze.x?(Bt=h.f*Math.sign(ze.x)*Math.pow(Yt(ze.x),1.4),ft=h.o+Bt*3,rt.steer=!1):rt.seen&&rt.steer!==!1?ft=h.f*rt.x*i.aspect*.4245*10.5/(1-Te):(ft=ze.on?h.o:0,ze.on&&(Bt=0)),ft=Un(ft,-on.edge(-1),on.edge(1)));let Jn=ft;W&&(ft=on.drift(ft));let Fi=$&&h.stage==="go"&&ft===Jn,wi=Math.sign(h.vo),us=W&&Fi?A.slip:0,tn=wi&&h.o*wi>on.edge(wi)-.6?1:1-.62*us,Bn;if(Fi&&Bt!==null){let Q=Un(Bt*6.5,(-on.edge(-1)-h.o)*3,(on.edge(1)-h.o)*3);Bn=(Q-h.vo)*(Yt(Q)<Yt(h.vo)?8:5)*tn,h.skid=Q-h.vo}else{let Q=Fi?4.4:$&&h.stage==="go"?6.5:2.4,jt=(ft-h.o)*Q/2;Bn=((Fi?Un(jt,-7.5,7.5):jt)-h.vo)*2*Q*tn,h.skid=Un(jt,-7.5,7.5)-h.vo}let tr=h.f;st&&(h.turn=Ln(0,h.turn-E),h.spin=h.from0+h.swing*Si*Ds(1-h.turn/en),tr=_s(h.spin),h.f=tr<0?-1:1,Bn=0,h.skid=0,h.vo=-Kt(h.spin)*h.speed,ft=h.o,!h.turn&&Yt(h.spin)>4&&(h.look-=h.spin,h.spin=0)),h.asked>0&&(h.asked-=E,$t()),h.look+=(h.spin-h.look)*bs(st?3.2:4.5,E),h.back=W&&_s(h.look)<0,h.f<0&&!st&&(h.run<14||!Pe.some(Q=>!Q.gone&&It(Q)&&an(Q)>-3&&an(Q)<170)&&!((h.roam-=E)>0))?(h.done1=(h.done1||0)+E)>.35&&(h.done1=0,xn()):h.done1=0,h.drift+=(Un(h.skid*h.f*.055,-.26,.26)*us-h.drift)*bs(6,E),h.vo=Un(h.vo+Bn*E,-11,11),h.stage==="go"||we>=0?h.o+=h.vo*E:h.vo=0;{let Q=(h.speed*tr-h.bump*h.f)*E;h.s+=Q,h.run+=Q}let Ba=h.s>dn?1:h.s<0?-1:0;if(Ba){let Q=Ba*dn;h.s-=Q,W||(h.run-=Q);for(let jt of Pe)jt.from&&(jt.from.z+=Q),jt.to&&(jt.to.z+=Q);for(let jt of[Je,At,Ct])for(let kn of jt)kn.z+=Q;on.shift(Q)}Xn(E),(h.y>0||h.vy>0)&&(h.vy-=17*E,h.y+=h.vy*E,h.y<=0&&(h.y=0,G.up&&h.vy<-5?(h.vy=0,p_()):h.vy<-2.4?(h.vy*=-.38,h.y=.01,is(),Yt(h.o)<Gn&&!h.wet&&ae.puffs(pn.set(mn(h.s)+h.o,0,-h.s+1),5)):h.vy=0));let ci=Rs(h.s),nr=mn(h.s)+h.o,$r=-h.s,w_=zl(ci*Ln(h.speed,1)+(st?0:h.f*h.vo),Ln(h.speed,1));h.yaw+=(w_-h.yaw)*bs(16,E),h.steer+=((st?-.55*h.swing:Un(h.f*(ft-h.o)*.16+(Rs(h.s+6*h.f)-ci)*1.2,-.55,.55))-h.steer)*bs(18,E),h.lean+=((st?.08*h.swing*Kt(Si*h.turn/en):Un(-Bn*h.f*.0016,-.09,.09))-h.lean)*bs(9,E);let v1=Yt(h.o)<Gn-.6,np=v1?.012:.03,Hn=h.time;on.lead(E,Hn);let Zi=$e?null:h.fly,ou=$e?$e.y+h.high*$e.along:h.y+(Zi?Zi.y+(Zi.z?Ts(nr,$r)-Ts(nr,$r+Zi.z):0):0),Wh=$e?$r-$e.along*(ii-1.5-h.from.run):$r+(Zi?Zi.z:0),Gh=$e?zn(nr,mn(h.s+ii-h.run),$e.along):nr;b.visible=we<1,h.whirl=Ln(0,h.whirl-E);let Gl=(h.spin-h.yaw-h.drift+4*Si*(h.whirl>0?Ds(1-h.whirl/1.5):0))*($e?1-$e.along:1);le(Gh,Wh,Gl,$e?1-$e.along:Zi&&Zi.on?0:1,E),b.position.set(Gh,ou+H.y,Wh),$e?b.rotation.set($e.pitch,Gl,$e.roll,"YXZ"):(h.tilt+=((h.y>.02?h.nose:0)-h.tilt)*bs(11,E),b.rotation.set(Un(h.vy*.02,-.12,.12)+h.tilt+(h.tall||We.c.walks?0:H.pitch),Gl,h.tall||We.c.walks?0:H.roll,"YXZ")),J(Zi),D.position.set(Gh-Nn[0]*ou*.6,.055,Wh-Nn[2]*ou*.6),D.rotation.y=I.rotation.y=me.shade.rotation.y=Gl-(_s(h.spin)<0?Si:0),I.position.copy(D.position),me.shade.position.copy(D.position),me.shade.visible=we<.36&&!!We.shadow&&!(Zi&&Zi.on),te.position.copy(D.position),te.rotation.y=I.rotation.y+G.face,te.visible=we<.36&&G.k>.4,te.scale.setScalar(Un(G.k*1.4-.4,.1,1)),D.visible=we<.36&&!X&&G.k<=.4&&!(Zi&&Zi.on),I.visible=we<.36&&We===Ze&&!(Zi&&Zi.on),he.t<1.5&&We.fleece&&(he.t+=E,We.fleece.scale.setScalar(Ln(.4,1-Hl(-he.t*5)*_s(he.t*16)*.5)));let ip=mi(1,h.speed/6),M_=np*(Kt(Hn*21)+Kt(Hn*33.7))*ip+.006*Kt(Hn*40)+.012,{c:Ha}=We,E_=Ha.walks||Ha.float!==void 0;for(let Q of We.halves)E_?(Q.shell.rotation.set(0,0,Ha.bank?0:-h.lean*1.2),Q.shell.position.y=(Ha.float||0)*(1+.35*Kt(Hn*2.3))*($e?1-$e.along:1)):(Q.shell.rotation.set(np*.35*Kt(Hn*17)*ip,0,-h.lean*(Ha.bank?0:1)+np*.4*Kt(Hn*13.3)*ip),Q.shell.position.y=M_+.9*Yt(Q.shell.rotation.z)+1.7*Yt(Q.shell.rotation.x));if(Ha.bank&&(We.root.rotation.z=h.lean*Ha.bank*($e?1-$e.along:1)),ru)for(let Q of P)Q.shell.rotation.z+=ru*Kt(Hn*47);if(We.halves.length>1){let[Q,jt]=We.halves;Q.g.position.z=-h.gap,jt.g.position.z=h.gap*.85,Q.g.rotation.x=Un(h.gap,-.2,1.3)*.14,jt.g.rotation.x=-Un(h.gap,-.2,1.3)*.12,We.part&&We.part(h.gap>.01)}if(b.scale.z=h.gap<0?1+h.gap:1,h.wheel-=h.speed*E/.52,We.wheels.forEach((Q,jt)=>{Q.w.rotation.x=h.wheel*.52/(Q.r||.52),Q.hub.rotation.y=(X?Q.steers:jt<2)?-h.steer:0}),h.fun=Ln(0,(h.fun||0)-E),X){let Q=on.friend,jt=null;if(Q){let zi=zl(-(Q.x-Gh),-(Q.z-Wh));jt=Un(zl(Kt(zi-Gl),_s(zi-Gl)),-1.25,1.25)}let kn={speed:h.speed,steer:h.steer,lean:h.lean,up:ou-(Zi?Zi.y:0),brace:!!(Zi&&Zi.on),shock:h.shock>0,party:h.party>0,look:jt,dive:$e?$e.along:0,low:!W,fun:h.fun,...We.bucket?__(E,Hn,$&&h.stage==="go"&&!$e):null};We===Ze&&(tt.root.rotation.z=-h.lean*1.2,tt.root.position.y=$e?-.9*$e.along:0),(We===Ze?tt.step(E,Hn,kn):We.move(E,Hn,kn))&&W&&(We===Ze?pg:Cg)(h.foot=!h.foot),h.scoop=null,We.bucket&&W&&!$e&&b_($&&h.stage==="go")}G.up||He.step(E,Hn,h.speed,h.steer,Un(-h.face,-1.2,1.2)),x_(E,Hn,$e?0:ou,we),B(E,Hn),h.tip>0&&(h.tip-=E)<=0&&(Jt("tip").className="");let ql=h.grab>0&&h.target?h.target:null,_1=1e9;if(!ql&&W)for(let Q of Pe){let jt=an(Q);!Q.gone&&!Q.low&&It(Q)&&Q.fly<0&&Q.pay<0&&Q.drop>=1&&jt>-2&&jt<26&&jt<_1&&(_1=jt,ql=Q)}h.grab=Ln(0,h.grab-E),h.party=Ln(0,h.party-E),b.updateMatrixWorld();let Xl=.35*Kt(Hn*.6),qh=0,au=0,T_=0;if(ql){let Q=qt(ql);cs.set(gn(ql),ql.y,-Q),De.worldToLocal(cs),Xl=Un(zl(cs.x,-cs.z+1.5)*1.15,-1.7,1.7),au=Un(1-(Bl(cs.x,cs.z)-3)/14,.25,1),qh=Un((cs.y-1)*.12,0,.5)}h.mode==="title"&&(Xl=Kt(Hn*.7)*.5),on.lookAtStall?(Xl=1.25,qh=.15,au=0):(h.stage==="chest"||h.stage==="open"||h.stage==="end")&&(Xl=0,au=0),h.party>0&&(Xl=h.party>.5?Si-.35:0),ye(h.stage==="shop"),h.hat!==Le&&(Le=h.hat,ve.setHat(h.hat?u[h.hat]:null,h.hat==="mine"?(Js[St.looks[0].hat]||{}).over:nv(h.hat).over,h.hat==="mine"?(Js[St.looks[0].hat]||{}).m:h.hat)),ve.sway(Hn,h.speed*.5),xe.head.rotation.y=Un(-h.steer*.7,-.4,.4),h.face+=(Xl-h.face)*bs(h.party?7:8,E),ne.rotation.y=-h.face,Xe.rotation.set(-qh*.6,0,.05*Kt(Hn*3)),ve.legs.rotation.y=-h.face*.75;let b1=0,Va=0;ie.t>=0&&(ie.t+=E,Va=mi(1,ie.t/ie.long),b1=(ut+.9*(ie.long-Ht))*(1-Math.pow(Yt(2*Va-1),2+2.4*(ie.long-Ht))),Va>=1&&(ie.t=-1,ie.land=0,is())),ie.land+=E,(h.party>0||h.stage!=="go")&&(ie.land=9);let sp=ie.t>=0&&ie.kind===1?-2*Si*Ds((Va-.12)/.72):0,A_=ie.t>=0&&ie.kind===2?2*Si*Ds((Va-.08)/.8):0,S1=ie.t>=0&&ie.kind===3?Kt(Va*Si):0,rp=ie.t>=0?-.1*Kt(mi(1,Va*3)*Si)-.2*S1:ie.land<.6?.2*Hl(-ie.land*7)*_s(ie.land*22):0;De.rotation.set(sp,A_,.35*S1*Kt(Hn*20)),De.scale.set(1+rp*.5,1-rp,1+rp*.5),De.position.x=Ge[0],De.position.z=Ge[2]-1*Kt(sp),De.position.y=Ge[1]+b1+1*(1-_s(sp))+(h.party>0&&ie.t<0?Yt(Kt(Hn*9))*.28:0)+(X||G.up?0:Ln(0,z.position.y));let Xh=h.grab>0;pe.forEach((Q,jt)=>{let kn=jt?1:-1,zi=jt===1;T_=zi,h.shock>0?cs.set(kn*(.35+.1*Kt(Hn*30)),1,-.1):ie.t>=0?cs.set(kn*(ie.kind===0?1.1:ie.kind===3?.25:.45),ie.kind===3?.2:1,ie.kind===3?-.9:-.1):h.brace?cs.set(kn*.16,1,.02):h.five===kn?cs.set(kn*.95,.85+.12*Kt(Hn*9),-.35):h.hold&&zi?cs.set(.42+.22*Kt(Hn*9),1,-.25):h.party>0?cs.set(kn*(.55+.25*Kt(Hn*16)),1,.1):h.mode==="title"&&zi?cs.set(.75+.35*Kt(Hn*7),1,-.2):zi&&(au>0||Xh)?cs.set(.25,zn(-.1,.75,Xh?1:au)+qh,Xh?-1.1:-.75):cs.set(kn*.85,-.75+.08*Kt(Hn*5),.15),Bh.setFromUnitVectors(h_,cs.normalize()),Q.quaternion.slerp(Bh,bs(Xh?26:9,E))}),pe[1].updateWorldMatrix(!0,!1),ta.set(0,-.55,0).applyMatrix4(pe[1].matrixWorld),Ue.step(E,Hn);let w1=(Q,jt,kn,zi,na,Ci)=>{Q.drop=1,vt(Q,!0,1),!(Q.fly<0)&&(pn.set(jt,kn,zi),Ue.hatch>=-.9?(Q.fly=-1,Q.dur=0,ue(Q,pn)):Ue.bite(Q,pn,Q.big,K0.set(0,na,Ci)))};ot=h.mode==="collect"&&rt.seen&&h.stage==="go"?Ee():null;let lu=h.camYaw-h.look,R_=st||Yt(h.spin-h.look)>.3,op=[0,0,0,0,0,0],vr=0,ap=0,M1=0;if(Pe.forEach(Q=>{if(Q.gone)return;let jt=an(Q);if(Q.fly<0&&Q.pay<0&&Q.drop>=1&&(jt>95||jt<(R_?-95:-12)))return;let kn=qt(Q),zi=.22*Kt(Q.i*2.3),na=1+.045*Kt(Q.i*3.7),Ci=gn(Q),rs=Q.y+(sn(Q)?3.4*Ds(G.k):0)+.12*Kt(Hn*2.6+Q.i),hs=-kn,Mi=1,ia=.55*Kt(Hn*2.1+Q.i*.8);if(Q.pay>=0){Q.wait-=E,Q.wait<0&&(Q.pay+=E/.55);let Ki=mi(1,Q.pay);Ci=zn(Q.from.x,Q.to.x,Ki),rs=zn(Q.from.y,Q.to.y,Ki)+Kt(Ki*Si)*1.6,hs=zn(Q.from.z,Q.to.z,Ki),Mi=Q.pay>0?.75:0,ia=Ki*10,Q.pay>=1&&(Q.pay=-1,Q.gone=!0,Mi=0)}else if(Q.drop<1){Q.wait-=E,Q.wait<0&&(Q.drop=mi(1,Q.drop+E/.75));let Ki=Q.drop;Ci=zn(Q.from.x,Ci,Ki),hs=zn(Q.from.z,hs,Ki),rs=zn(Q.from.y,Q.y,Ki)+Kt(Ki*Si)*3,Mi=Q.wait<0?mi(1,Ki*8):0,ia=Ki*12,Ki>.12&&Ki<1&&Ue.takes(Q,Ci,-hs,rs)&&w1(Q,Ci,rs,hs,ia-lu,zi)}else if(Q.fly<0){let Ki=ie.t>=0&&h.stage==="go",Mo=Yt(Ci-nr);if(Ue.takes(Q,Ci,kn,rs)?w1(Q,Ci,rs,hs,ia-lu,zi):Q.low||((sn(Q)?Ki&&Yt(jt)<3.2&&Mo<4.2||d1(Q,Ci,rs,hs):$&&h.stage==="go"&&Yt(jt-.6)<2.3&&Mo<2.7+1.3*G.k||d1(Q,Ci,rs,hs))?vt(Q,!0):Ki&&h.mode==="collect"&&!sn(Q)&&It(Q)&&!ie.got&&jt>-3&&jt<10&&(ie.got=!0,vt(Q))),Q.gone)return;Q.fly<0&&(Q.big+=((Q===ot?1.4:h.mode==="collect"?1.12:1)-Q.big)*bs(14,E)),Mi=h.mode==="title"?0:Q.big*Un((95-Yt(jt))/15,0,1)}if(Q.gone)return;if(Q.fly>=0&&Q.by){if(Q.fly+=E/Q.dur,Mi=Ue.gulp(Q,mi(1,Q.fly),pn,Bh),Ci=pn.x,rs=pn.y,hs=pn.z,Q.fly>=1){Q.fly=-1,Q.dur=0,Ue.ate(),ue(Q,Ue.lips(pn));return}}else if(Q.fly>=0){let Ki=Q.from.distanceTo(ta);Q.dur=Q.dur&&Q.fly>0?Q.dur:Un(Ki*.018,.2,.5),Q.fly+=E/Q.dur;let Mo=mi(1,Q.fly),Kh=Mo*Mo*(3-2*Mo);Ci=zn(Q.from.x,ta.x,Kh),rs=zn(Q.from.y,ta.y+.35,Kh)+Kt(Mo*Si)*.8,hs=zn(Q.from.z,ta.z,Kh),Mi=zn(Q.big,.55,Kh),ia=Mo*9,rs=Ue.over(Ci,rs,hs,Mi,Mo),h.grab=Ln(h.grab,.1),h.target=Q,Q.fly>=1&&(Q.fly=-1,Q.dur=0,ue(Q,ta),Mi=0)}if(jt<0&&Mi>0&&(Mi*=Un((Bl(i.position.x-Ci,i.position.y-rs,i.position.z-hs)-1.6)/3,0,1)),Mi<.01||Q.gone||vr>=Be)return;let F_=vr++,dp=Q.i%3+(Yt(jt)>24?3:0);Q.kind==="loon"?op[dp]<6&&ka(Ft[dp],op[dp]++,Ci,rs,hs,Mi,Mi,Mi,.05*Kt(Hn*1.7+Q.i),ia*.6-lu,.1*Kt(Hn*1.3+Q.i*2)):Q.fly>=0&&Q.by?Zt.setMatrixAt(ap++,a1.compose(wo.set(Ci,rs,hs),Bh,l1.set(Mi,Mi*na,Mi))):Q.fly<0&&Yt(jt)>24?ka(et,M1++,Ci,rs,hs,Mi,Mi*na,Mi,0,-lu+ia,zi):ka(Zt,ap++,Ci,rs,hs,Mi,Mi*na,Mi,0,-lu+ia,zi);let I1=rs/Nn[1];ka(ge,F_,Ci-Nn[0]*I1,0,hs-Nn[2]*I1,1.5*Mi,1,1.15*Mi)}),Ft.forEach((Q,jt)=>{Q.count=op[jt],Q.instanceMatrix.needsUpdate=!0}),ge.count=vr,Zt.count=ap,et.count=M1,et.instanceMatrix.needsUpdate=Zt.instanceMatrix.needsUpdate=ge.instanceMatrix.needsUpdate=!0,h.puffT-=E,h.puffT<=0&&A.wet>.35&&!h.wet&&h.speed>3&&h.y<.1&&we<0){h.puffT=.11-.07*mi(1,Yt(h.drift)*4),h.side=!h.side;let Q=h.side?1:-1;ae.drops(pn.set(nr+Q*1,.12,$r+1.7*h.f),1,.9,!0)}if(h.puffT<=0&&v1&&!h.wet&&h.speed>1&&h.y<.1&&we<0){h.puffT=(st?.14:.34)/h.speed,h.side=!h.side;let Q=Je.find(jt=>jt.t>=jt.life);if(Q){let jt=h.side?1:-1,kn=_s(h.yaw-h.spin),zi=Kt(h.yaw-h.spin),na=jt*.98,Ci=1.75+pi()*.3;Object.assign(Q,{t:0,life:.75+pi()*.5,x:nr+na*kn-Ci*zi,y:.16,z:$r+Ci*kn+na*zi,vx:jt*(.9+pi()*1.9)+h.vo*.4,vy:.5+pi()*1,vz:-h.speed*tr*.8,size:.3+pi()*.32,r:pi()*6})}}vr=0,Je.forEach(Q=>{if(Q.t+=E,Q.t>=Q.life)return;let jt=vr++,kn=Q.t/Q.life,zi=Q.size*mi(1,kn*5)*(.45+kn*1.5)*mi(1,(1-kn)*2.2);Q.vz*=Hl(-1.5*E),Q.vx*=Hl(-1.2*E),Q.x+=Q.vx*E,Q.y+=Q.vy*E,Q.z+=Q.vz*E,ka(xt,jt,Q.x,Q.y,Q.z,zi,zi*.86,zi,Q.r+kn*1.5,Q.r,kn)}),xt.count=vr,xt.instanceMatrix.needsUpdate=!0,vr=0,At.forEach(Q=>{if(Q.t+=E,Q.t>=Q.life)return;let jt=vr++;Q.vy-=9*E,Q.x+=Q.vx*E,Q.y+=Q.vy*E,Q.z+=Q.vz*E;let kn=Q.size*mi(1,(1-Q.t/Q.life)*3);ka(fn,jt,Q.x,Q.y,Q.z,kn*1.25,kn*(.75+jt%3*.15),kn,Q.t*7,Q.t*5,jt)}),fn.count=vr,fn.instanceMatrix.needsUpdate=!0,vr=0,Ct.forEach(Q=>{if(Q.t+=E,Q.t>=Q.life||Q.y<0){Q.t=9;return}let jt=vr++;Q.vy-=12*E,Q.x+=Q.vx*E,Q.y+=Q.vy*E,Q.z+=Q.vz*E;let kn=Q.size*mi(1,(1-Q.t/Q.life)*3);ka(qe,jt,Q.x,Q.y,Q.z,kn,kn*1.25,kn,Q.t*4,0,0)}),qe.count=vr,qe.instanceMatrix.needsUpdate=!0;let lp=on.step(E,Hn);if(lp&&!h.wet&&W&&Bc(),h.wet=lp&&!(G.up&&h.y>.6),lp&&h.speed>1&&(h.sprayT=(h.sprayT||0)-E)<0){h.sprayT=.045,h.side=!h.side;let Q=h.side?1:-1;ae.drops(pn.set(nr+Q*1.05,.15,$r+(pi()-.4)*3),1,1.8)}let C_=(h.place!==2?1:W?.55:0)*zl(h.f*(mn(h.s+16*h.f)-mn(h.s)),16);h.camYaw+=(C_-h.camYaw)*bs(3,E),h.view+=((W?1:0)-h.view)*bs(2.6,E),Yt(h.view-(W?1:0))<.002&&(h.view=W?1:0);let _r=h.view,Wa=Ln(We.c.tall||0,1.25*Ds(G.k)),I_=zn(Si+.86+(h.place===2?0:.1*Kt(Hn*.25)),0,_r),P_=zn(10.4+2.6*Wa,9.3+2.4*Wa+1.1*Ln(0,We.back-2.95),_r)+Kt(_r*Si)*2.5,L_=zn(2.3+.5*Wa,4.7+2.1*Wa,_r),D_=zn(1,Te,_r),E1=(h.run-Ui.at)*h.f,N_=W&&h.place===3&&dt.lane===1?Ds((E1+14)/10)*Ds((32-E1)/9):0,T1=mn(h.s)+D_*h.o,cp=h.camYaw-h.look,A1=cp+I_,R1=P_+1.5*Qn.k*_r;i.position.set(T1-Kt(A1)*R1,L_+.8*Kt(h.look)**2-on.low()*zn(.7,2,We.c.tall||0)-N_*2.1*Wa,$r+_s(A1)*R1);let C1=zn(0,7,_r);qs.set(T1+Kt(cp)*C1,zn(.1+1.1*Wa,1.15+.3*Wa,_r),$r-_s(cp)*C1),i.lookAt(qs);let up=W&&on.camera(c1,u1);if(h.peek+=((up?1:0)-h.peek)*bs(on.cutting?6:up?2.6:3.2,E),!up&&h.peek<.003&&(h.peek=0),h.peek>0){let Q=h.peek*h.peek*(3-2*h.peek);i.position.lerp(c1,Q),qs.lerp(u1,Q)}if(h.place===2&&(h.quake=Ln(0,h.quake-E*1.6),i.position.y+=eh(i.position.z)+.1*h.quake*Kt(Hn*38),qs.y+=eh(qs.z)+.55*_r*(1-h.peek)),h.place===3){let Q=Ts(nr,$r),jt=Ts(i.position.x,i.position.z);i.position.y+=zn(Ln(zn(Q,jt,.45),jt-1.4),Q,h.peek),qs.y+=zn(zn(Q,Ts(qs.x,qs.z),.5),Q,h.peek)+1.1*on.gaze(E)*(1-h.peek)}if(G.up&&h.y>0&&!$e&&(i.position.y+=.5*h.y*(1-h.peek),qs.y+=.62*h.y*(1-h.peek)),G.quake>0&&(G.quake=Ln(0,G.quake-E*2.6),i.position.y+=.16*G.quake*Kt(Hn*40)),_r<1){let Q=qs.x-i.position.x,jt=qs.z-i.position.z,kn=Bl(Q,jt);qs.x+=jt/kn*1.15*(1-_r),qs.z-=Q/kn*1.15*(1-_r)}i.lookAt(qs),i.updateMatrixWorld();let Yh=Jt("hint"),$h=W&&on.hint(pn);$h&&(pn.y+=Ec(pn.x,pn.z,i.position),pn.project(i),Yh.style.transform=`translate(${((pn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-pn.y)/2*innerHeight).toFixed(1)}px)`),$h!==Yh.on&&(Yh.on=$h,Yh.style.display=$h?"block":"none");let U_=h.mode==="collect",Jh=$&&St.robot===1&&iu()||W&&U_&&h.stage==="go"&&h.f>0&&!st&&ie.t<0&&(on.hungry||(h.tally.high||0)<5&&Pe.some(Q=>!Q.gone&&sn(Q)&&Q.fly<0&&an(Q)>-1&&an(Q)<9&&It(Q)&&Yt(gn(Q)-nr)<4.2)),Zh=Jt("tap");Jh&&(ae.mateHead(pn),pn.y+=Ec(pn.x,pn.z,i.position),pn.project(i),Zh.style.transform=`translate(${((pn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-pn.y)/2*innerHeight).toFixed(1)}px)`),Jh!==Zh.on&&(Zh.on=Jh,Zh.className=Jh?"on":"");let hp=$&&iu();hp!==G.shown&&(G.shown=hp,document.body.classList.toggle("botready",hp));let fp=W&&h.stage==="go"&&h.run<ii-58&&!on.cutting&&!on.tied&&(h.f<0||st||h.run>14&&fi());fp!==h.able&&(h.able=fp,document.body.classList.toggle("turnable",fp)),w.update(h.s,i.position,Hn,!W,h.back),A.step(E),v0(W&&we<0&&!!We.c.engine&&!G.up,Un(Yt(h.vo)/8,0,1),We.c.engine)}let S_=function(){this.array=null};for(let E of v)E.root.traverse(W=>{if(W.geometry&&W.geometry.boundingSphere)for(let $ of[...Object.values(W.geometry.attributes),W.geometry.index])$&&$.onUpload(S_)});n.addEventListener("webglcontextlost",()=>location.reload()),St.car!=="ute"&&St.car!=="dino"&&await me.load(St.car).catch(()=>{St.car="ute"});for(let E of v)E.showAll(!0);_t(Ze),tt.colour([24,154,148]),Re.visible=!0,He.show(fr.map(E=>E.id)),Wl(.016),P.forEach(E=>{E.g.visible=!0}),I.visible=me.shade.visible=te.visible=Oe.root.visible=Ke.visible=Ne.visible=Re.visible=he.visible=!0,Ue.showAll(!0),on.showAll(!0),A.showAll(!0);for(let E of[Zt,et,ge,...Ft,xt,fn,qe])E.count=1;e.compile(t,i),e.render(t,i),o1(0),li.step(.016),b.visible=!0,e.compile(li.scene,li.camera),li.paint(),li.close(),er.dispose(),er=null,A.showAll(!1),me.shade.visible=te.visible=Oe.root.visible=Ke.visible=Ne.visible=!1,Ue.showAll(!1),_t(ke(St.car)),Re.visible=he.visible=!1,Ie(),se(0),Ce(0,!0),Wl(.016);for(let E of v)E.showAll(!1);on.showAll(!1),gi(St.place),h.camYaw=Rs(h.s),on.fresh(),A.force("sun"),Wl(.016),document.body.className="title",Jt("loading").remove();let tp=performance.now(),p1=0;window.ASSETS||fetch(r_("people.bin")).then(E=>E.ok?E.arrayBuffer():Promise.reject(E.status)).then(E=>{Z=og(th(E)),li.redress()}).catch(()=>{});function m1(E){requestAnimationFrame(m1);let W=Un((E-tp)/1e3,.001,.05);tp=E;let $=performance.now();So.sound=lg(W),So.tick(E,p1),it.on?tu(W):li.S.on?(tu(W),li.step(W),li.paint()):(h.paused?tu(W):Wl(W),e.render(t,i)),p1=performance.now()-$}requestAnimationFrame(m1);let g1=e.getContext(),x1=g1.getExtension("WEBGL_debug_renderer_info"),y1=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);Yn=`${y1?"Chromium "+y1[1]:"browser ?"} \xB7 ${x1?g1.getParameter(x1.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,q(),window.__game={jets:Qn,fire:su,yard:it,pad:tu,bot:Oe,B:G,canStand:iu,noRoom:nu,standUp:Hh,foldUp:Vh,robotPress:f1,tailKey:Ne,flyKey:Ke,fork:dt,gap:Kn,mid:ri,laneX:al,hillAt:Ts,split:Xn,wool:he,coinX:gn,layCoins:Ot,heave:eh,ute:b,roadX:mn,settle:gi,lands:v,mount:_t,ride:tt,garage:me,bring:Et,quick:ke,get car(){return We},pal:Ue,treats:hi,toys:He,spring:ie,tap:kt,turnRound:xn,grabCoin:vt,coinS:qt,ahead:an,full:Pt,gift:Re,about:q,get riding(){return X},G:h,coins:Pe,renderer:e,stats:So,ptr:rt,camera:i,step:Wl,scene:t,level:on,go:In,act:ae,choose:ce,stick:ze,builder:li,saved:St,dress:Ie,buddy:ve,driver:xe,weather:A},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(E=>E.json()).then(({version:E})=>{E!==33&&new URLSearchParams(location.search).get("v")!==String(E)&&location.replace(`?v=${E}`)}).catch(()=>{})}q3().catch(n=>{i1(n&&n.message||n),Jt("loading")&&window.stuck()});})();
