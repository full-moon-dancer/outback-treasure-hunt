/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var r_=Object.defineProperty;var o_=(n,e)=>{for(var t in e)r_(n,t,{get:e[t],enumerable:!0})};var D1=0,S0=1,N1=2;var fu=1,U1=2,tc=3,Go=0,ts=1,qr=2,Ua=0,nc=1,M0=2,w0=3,E0=4,kf=5;var Fa=100,F1=101,O1=102,k1=103,z1=104,du=200,zf=201,Bf=202,B1=203,T0=204,A0=205,H1=206,V1=207,W1=208,G1=209,q1=210,X1=211,Y1=212,$1=213,J1=214,rf=0,of=1,af=2,Yl=3,lf=4,cf=5,uf=6,hf=7,R0=0,Z1=1,K1=2,Xr=0,C0=1,I0=2,P0=3,L0=4,D0=5,N0=6,U0=7;var F0=300,yo=301,qo=302,pu=303,mu=304,zo=1e3,Br=1001,ff=1002,fi=1003,Hf=1004;var O0=1005;var wi=1006,j1=1007;var cr=1008;var Js=1009,k0=1010,z0=1011,ic=1012,Vf=1013,Ar=1014,Zs=1015,Rr=1016,Wf=1017,Gf=1018,Oa=1020,B0=35902,H0=35899,V0=1021,W0=1022,ws=1023,Vr=1026,Yr=1027,sc=1028,qf=1029,Xo=1030,Xf=1031;var Yf=1033,gu=33776,xu=33777,yu=33778,vu=33779,$f=35840,Jf=35841,Zf=35842,Kf=35843,jf=36196,Qf=37492,ed=37496,td=37488,nd=37489,_u=37490,id=37491,sd=37808,rd=37809,od=37810,ad=37811,ld=37812,cd=37813,ud=37814,hd=37815,fd=37816,dd=37817,pd=37818,md=37819,gd=37820,xd=37821,yd=36492,vd=36494,_d=36495,bd=36283,Sd=36284,bu=36285,Md=36286;var $c=2300,df=2301,tf=2302,g0=2303,x0=2400,y0=2401,v0=2402;var Q1=3200;var G0=0,ex=1,vo="",Xs="srgb",Ia="srgb-linear",Jc="linear",Qn="srgb";var nf=7680;var tx=519,nx=512,ix=513,sx=514,q0=515,rx=516,ox=517,X0=518,Y0=519,ax=35044,ka=35048;var $0="300 es",ar=2e3,Zc=2001;function a_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var l_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(l_.Float16Array=Float16Array);function c_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $l(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lx(){let n=$l("canvas");return n.style.display="block",n}var o1={},Jl=null;function J0(...n){let e="THREE."+n.shift();Jl?Jl("log",e,...n):console.log(e,...n)}function cx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function cn(...n){n=cx(n);let e="THREE."+n.shift();if(Jl)Jl("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ln(...n){n=cx(n);let e="THREE."+n.shift();if(Jl)Jl("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Hr(...n){let e=n.join(" ");e in o1||(o1[e]=!0,cn(...n))}function ux(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var hx={[rf]:rf,[af]:uf,[lf]:lf,[Yl]:cf,[of]:of,[uf]:af,[hf]:hf,[cf]:Yl},Wr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},us=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yp=Math.PI/180,pf=180/Math.PI;function Su(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(us[n&255]+us[n>>8&255]+us[n>>16&255]+us[n>>24&255]+"-"+us[e&255]+us[e>>8&255]+"-"+us[e>>16&15|64]+us[e>>24&255]+"-"+us[t&63|128]+us[t>>8&255]+"-"+us[t>>16&255]+us[t>>24&255]+us[i&255]+us[i>>8&255]+us[i>>16&255]+us[i>>24&255]).toLowerCase()}function Pn(n,e,t){return Math.max(e,Math.min(t,n))}function u_(n,e){return(n%e+e)%e}function $p(n,e,t){return(1-t)*n+t*e}function wd(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Z0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function h_(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Z0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function f_(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Z0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var tm=class tm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pn(this.x,e.x,t.x),this.y=Pn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pn(this.x,e,t),this.y=Pn(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tm.prototype.isVector2=!0;var yn=tm,$n=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let a=i[s+0],u=i[s+1],g=i[s+2],m=i[s+3],d=r[o+0],x=r[o+1],_=r[o+2],E=r[o+3];if(m!==E||a!==d||u!==x||g!==_){let p=a*d+u*x+g*_+m*E;p<0&&(d=-d,x=-x,_=-_,E=-E,p=-p);let h=1-l;if(p<.9995){let b=Math.acos(p),M=Math.sin(b);h=Math.sin(h*b)/M,l=Math.sin(l*b)/M,a=a*h+d*l,u=u*h+x*l,g=g*h+_*l,m=m*h+E*l}else{a=a*h+d*l,u=u*h+x*l,g=g*h+_*l,m=m*h+E*l;let b=1/Math.sqrt(a*a+u*u+g*g+m*m);a*=b,u*=b,g*=b,m*=b}}e[t]=a,e[t+1]=u,e[t+2]=g,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,o){let l=i[s],a=i[s+1],u=i[s+2],g=i[s+3],m=r[o],d=r[o+1],x=r[o+2],_=r[o+3];return e[t]=l*_+g*m+a*x-u*d,e[t+1]=a*_+g*d+u*m-l*x,e[t+2]=u*_+g*x+l*d-a*m,e[t+3]=g*_-l*m-a*d-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,u=l(i/2),g=l(s/2),m=l(r/2),d=a(i/2),x=a(s/2),_=a(r/2);switch(o){case"XYZ":this._x=d*g*m+u*x*_,this._y=u*x*m-d*g*_,this._z=u*g*_+d*x*m,this._w=u*g*m-d*x*_;break;case"YXZ":this._x=d*g*m+u*x*_,this._y=u*x*m-d*g*_,this._z=u*g*_-d*x*m,this._w=u*g*m+d*x*_;break;case"ZXY":this._x=d*g*m-u*x*_,this._y=u*x*m+d*g*_,this._z=u*g*_+d*x*m,this._w=u*g*m-d*x*_;break;case"ZYX":this._x=d*g*m-u*x*_,this._y=u*x*m+d*g*_,this._z=u*g*_-d*x*m,this._w=u*g*m+d*x*_;break;case"YZX":this._x=d*g*m+u*x*_,this._y=u*x*m+d*g*_,this._z=u*g*_-d*x*m,this._w=u*g*m-d*x*_;break;case"XZY":this._x=d*g*m-u*x*_,this._y=u*x*m-d*g*_,this._z=u*g*_+d*x*m,this._w=u*g*m+d*x*_;break;default:cn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],u=t[2],g=t[6],m=t[10],d=i+l+m;if(d>0){let x=.5/Math.sqrt(d+1);this._w=.25/x,this._x=(g-a)*x,this._y=(r-u)*x,this._z=(o-s)*x}else if(i>l&&i>m){let x=2*Math.sqrt(1+i-l-m);this._w=(g-a)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+u)/x}else if(l>m){let x=2*Math.sqrt(1+l-i-m);this._w=(r-u)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(a+g)/x}else{let x=2*Math.sqrt(1+m-i-l);this._w=(o-s)/x,this._x=(r+u)/x,this._y=(a+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,u=t._z,g=t._w;return this._x=i*g+o*l+s*u-r*a,this._y=s*g+o*a+r*l-i*u,this._z=r*g+o*u+i*a-s*l,this._w=o*g-i*l-s*a-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let u=Math.acos(l),g=Math.sin(u);a=Math.sin(a*u)/g,t=Math.sin(t*u)/g,this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nm=class nm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(a1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(a1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,u=2*(o*s-l*i),g=2*(l*t-r*s),m=2*(r*i-o*t);return this.x=t+a*u+o*m-l*g,this.y=i+a*g+l*u-r*m,this.z=s+a*m+r*g-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pn(this.x,e.x,t.x),this.y=Pn(this.y,e.y,t.y),this.z=Pn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pn(this.x,e,t),this.y=Pn(this.y,e,t),this.z=Pn(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-i*a,this.z=i*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jp.copy(this).projectOnVector(e),this.sub(Jp)}reflect(e){return this.sub(Jp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nm.prototype.isVector3=!0;var he=nm,Jp=new he,a1=new $n,im=class im{constructor(e,t,i,s,r,o,l,a,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,u)}set(e,t,i,s,r,o,l,a,u){let g=this.elements;return g[0]=e,g[1]=s,g[2]=l,g[3]=t,g[4]=r,g[5]=a,g[6]=i,g[7]=o,g[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],a=i[6],u=i[1],g=i[4],m=i[7],d=i[2],x=i[5],_=i[8],E=s[0],p=s[3],h=s[6],b=s[1],M=s[4],w=s[7],R=s[2],v=s[5],f=s[8];return r[0]=o*E+l*b+a*R,r[3]=o*p+l*M+a*v,r[6]=o*h+l*w+a*f,r[1]=u*E+g*b+m*R,r[4]=u*p+g*M+m*v,r[7]=u*h+g*w+m*f,r[2]=d*E+x*b+_*R,r[5]=d*p+x*M+_*v,r[8]=d*h+x*w+_*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],u=e[7],g=e[8];return t*o*g-t*l*u-i*r*g+i*l*a+s*r*u-s*o*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],u=e[7],g=e[8],m=g*o-l*u,d=l*a-g*r,x=u*r-o*a,_=t*m+i*d+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/_;return e[0]=m*E,e[1]=(s*u-g*i)*E,e[2]=(l*i-s*o)*E,e[3]=d*E,e[4]=(g*t-s*a)*E,e[5]=(s*r-l*t)*E,e[6]=x*E,e[7]=(i*a-u*t)*E,e[8]=(o*t-i*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){let a=Math.cos(r),u=Math.sin(r);return this.set(i*a,i*u,-i*(a*o+u*l)+o+e,-s*u,s*a,-s*(-u*o+a*l)+l+t,0,0,1),this}scale(e,t){return Hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zp.makeScale(e,t)),this}rotate(e){return Hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zp.makeRotation(-e)),this}translate(e,t){return Hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};im.prototype.isMatrix3=!0;var hn=im,Zp=new hn,l1=new hn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),c1=new hn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d_(){let n={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qn&&(s.r=go(s.r),s.g=go(s.g),s.b=go(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qn&&(s.r=Xl(s.r),s.g=Xl(s.g),s.b=Xl(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vo?Jc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ia]:{primaries:e,whitePoint:i,transfer:Jc,toXYZ:l1,fromXYZ:c1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xs},outputColorSpaceConfig:{drawingBufferColorSpace:Xs}},[Xs]:{primaries:e,whitePoint:i,transfer:Qn,toXYZ:l1,fromXYZ:c1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xs}}}),n}var In=d_();function go(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Pl,mf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Pl===void 0&&(Pl=$l("canvas")),Pl.width=e.width,Pl.height=e.height;let s=Pl.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Pl}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$l("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=go(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(go(t[i]/255)*255):t[i]=go(t[i]);return{data:t,width:e.width,height:e.height}}else return cn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},p_=0,Zl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=Su(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Kp(s[o].image)):r.push(Kp(s[o]))}else r=Kp(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Kp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(cn("Texture: Unable to serialize Texture."),{})}var m_=0,jp=new he,Ss=class n extends Wr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Br,s=Br,r=wi,o=cr,l=ws,a=Js,u=n.DEFAULT_ANISOTROPY,g=vo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=Su(),this.name="",this.source=new Zl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=a,this.offset=new yn(0,0),this.repeat=new yn(1,1),this.center=new yn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new hn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jp).x}get height(){return this.source.getSize(jp).y}get depth(){return this.source.getSize(jp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){cn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){cn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==F0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zo:e.x=e.x-Math.floor(e.x);break;case Br:e.x=e.x<0?0:1;break;case ff:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zo:e.y=e.y-Math.floor(e.y);break;case Br:e.y=e.y<0?0:1;break;case ff:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ss.DEFAULT_IMAGE=null;Ss.DEFAULT_MAPPING=F0;Ss.DEFAULT_ANISOTROPY=1;var sm=class sm{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Pn(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,u=a[0],g=a[4],m=a[8],d=a[1],x=a[5],_=a[9],E=a[2],p=a[6],h=a[10];if(Math.abs(g-d)<.01&&Math.abs(m-E)<.01&&Math.abs(_-p)<.01){if(Math.abs(g+d)<.1&&Math.abs(m+E)<.1&&Math.abs(_+p)<.1&&Math.abs(u+x+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(u+1)/2,w=(x+1)/2,R=(h+1)/2,v=(g+d)/4,f=(m+E)/4,y=(_+p)/4;return M>w&&M>R?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=v/i,r=f/i):w>R?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=v/s,r=y/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=f/r,s=y/r),this.set(i,s,r,t),this}let b=Math.sqrt((p-_)*(p-_)+(m-E)*(m-E)+(d-g)*(d-g));return Math.abs(b)<.001&&(b=1),this.x=(p-_)/b,this.y=(m-E)/b,this.z=(d-g)/b,this.w=Math.acos((u+x+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pn(this.x,e.x,t.x),this.y=Pn(this.y,e.y,t.y),this.z=Pn(this.z,e.z,t.z),this.w=Pn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pn(this.x,e,t),this.y=Pn(this.y,e,t),this.z=Pn(this.z,e,t),this.w=Pn(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sm.prototype.isVector4=!0;var ai=sm,gf=class extends Wr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ai(0,0,e,t),this.scissorTest=!1,this.viewport=new ai(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ss({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ms=class extends gf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Kc=class extends Ss{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=Br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xf=class extends Ss{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=Br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Of=class Of{constructor(e,t,i,s,r,o,l,a,u,g,m,d,x,_,E,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,u,g,m,d,x,_,E,p)}set(e,t,i,s,r,o,l,a,u,g,m,d,x,_,E,p){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=l,h[13]=a,h[2]=u,h[6]=g,h[10]=m,h[14]=d,h[3]=x,h[7]=_,h[11]=E,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Of().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ll.setFromMatrixColumn(e,0).length(),r=1/Ll.setFromMatrixColumn(e,1).length(),o=1/Ll.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(s),u=Math.sin(s),g=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let d=o*g,x=o*m,_=l*g,E=l*m;t[0]=a*g,t[4]=-a*m,t[8]=u,t[1]=x+_*u,t[5]=d-E*u,t[9]=-l*a,t[2]=E-d*u,t[6]=_+x*u,t[10]=o*a}else if(e.order==="YXZ"){let d=a*g,x=a*m,_=u*g,E=u*m;t[0]=d+E*l,t[4]=_*l-x,t[8]=o*u,t[1]=o*m,t[5]=o*g,t[9]=-l,t[2]=x*l-_,t[6]=E+d*l,t[10]=o*a}else if(e.order==="ZXY"){let d=a*g,x=a*m,_=u*g,E=u*m;t[0]=d-E*l,t[4]=-o*m,t[8]=_+x*l,t[1]=x+_*l,t[5]=o*g,t[9]=E-d*l,t[2]=-o*u,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let d=o*g,x=o*m,_=l*g,E=l*m;t[0]=a*g,t[4]=_*u-x,t[8]=d*u+E,t[1]=a*m,t[5]=E*u+d,t[9]=x*u-_,t[2]=-u,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let d=o*a,x=o*u,_=l*a,E=l*u;t[0]=a*g,t[4]=E-d*m,t[8]=_*m+x,t[1]=m,t[5]=o*g,t[9]=-l*g,t[2]=-u*g,t[6]=x*m+_,t[10]=d-E*m}else if(e.order==="XZY"){let d=o*a,x=o*u,_=l*a,E=l*u;t[0]=a*g,t[4]=-m,t[8]=u*g,t[1]=d*m+E,t[5]=o*g,t[9]=x*m-_,t[2]=_*m-x,t[6]=l*g,t[10]=E*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g_,e,x_)}lookAt(e,t,i){let s=this.elements;return Gs.subVectors(e,t),Gs.lengthSq()===0&&(Gs.z=1),Gs.normalize(),Uo.crossVectors(i,Gs),Uo.lengthSq()===0&&(Math.abs(i.z)===1?Gs.x+=1e-4:Gs.z+=1e-4,Gs.normalize(),Uo.crossVectors(i,Gs)),Uo.normalize(),Ch.crossVectors(Gs,Uo),s[0]=Uo.x,s[4]=Ch.x,s[8]=Gs.x,s[1]=Uo.y,s[5]=Ch.y,s[9]=Gs.y,s[2]=Uo.z,s[6]=Ch.z,s[10]=Gs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],a=i[8],u=i[12],g=i[1],m=i[5],d=i[9],x=i[13],_=i[2],E=i[6],p=i[10],h=i[14],b=i[3],M=i[7],w=i[11],R=i[15],v=s[0],f=s[4],y=s[8],T=s[12],I=s[1],L=s[5],V=s[9],U=s[13],X=s[2],B=s[6],H=s[10],C=s[14],Y=s[3],z=s[7],F=s[11],Z=s[15];return r[0]=o*v+l*I+a*X+u*Y,r[4]=o*f+l*L+a*B+u*z,r[8]=o*y+l*V+a*H+u*F,r[12]=o*T+l*U+a*C+u*Z,r[1]=g*v+m*I+d*X+x*Y,r[5]=g*f+m*L+d*B+x*z,r[9]=g*y+m*V+d*H+x*F,r[13]=g*T+m*U+d*C+x*Z,r[2]=_*v+E*I+p*X+h*Y,r[6]=_*f+E*L+p*B+h*z,r[10]=_*y+E*V+p*H+h*F,r[14]=_*T+E*U+p*C+h*Z,r[3]=b*v+M*I+w*X+R*Y,r[7]=b*f+M*L+w*B+R*z,r[11]=b*y+M*V+w*H+R*F,r[15]=b*T+M*U+w*C+R*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],u=e[13],g=e[2],m=e[6],d=e[10],x=e[14],_=e[3],E=e[7],p=e[11],h=e[15],b=a*x-u*d,M=l*x-u*m,w=l*d-a*m,R=o*x-u*g,v=o*d-a*g,f=o*m-l*g;return t*(E*b-p*M+h*w)-i*(_*b-p*R+h*v)+s*(_*M-E*R+h*f)-r*(_*w-E*v+p*f)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],u=e[6],g=e[10];return t*(o*g-l*u)-i*(r*g-l*a)+s*(r*u-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],u=e[7],g=e[8],m=e[9],d=e[10],x=e[11],_=e[12],E=e[13],p=e[14],h=e[15],b=t*l-i*o,M=t*a-s*o,w=t*u-r*o,R=i*a-s*l,v=i*u-r*l,f=s*u-r*a,y=g*E-m*_,T=g*p-d*_,I=g*h-x*_,L=m*p-d*E,V=m*h-x*E,U=d*h-x*p,X=b*U-M*V+w*L+R*I-v*T+f*y;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/X;return e[0]=(l*U-a*V+u*L)*B,e[1]=(s*V-i*U-r*L)*B,e[2]=(E*f-p*v+h*R)*B,e[3]=(d*v-m*f-x*R)*B,e[4]=(a*I-o*U-u*T)*B,e[5]=(t*U-s*I+r*T)*B,e[6]=(p*w-_*f-h*M)*B,e[7]=(g*f-d*w+x*M)*B,e[8]=(o*V-l*I+u*y)*B,e[9]=(i*I-t*V-r*y)*B,e[10]=(_*v-E*w+h*b)*B,e[11]=(m*w-g*v-x*b)*B,e[12]=(l*T-o*L-a*y)*B,e[13]=(t*L-i*T+s*y)*B,e[14]=(E*M-_*R-p*b)*B,e[15]=(g*R-m*M+d*b)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,a=e.z,u=r*o,g=r*l;return this.set(u*o+i,u*l-s*a,u*a+s*l,0,u*l+s*a,g*l+i,g*a-s*o,0,u*a-s*l,g*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,u=r+r,g=o+o,m=l+l,d=r*u,x=r*g,_=r*m,E=o*g,p=o*m,h=l*m,b=a*u,M=a*g,w=a*m,R=i.x,v=i.y,f=i.z;return s[0]=(1-(E+h))*R,s[1]=(x+w)*R,s[2]=(_-M)*R,s[3]=0,s[4]=(x-w)*v,s[5]=(1-(d+h))*v,s[6]=(p+b)*v,s[7]=0,s[8]=(_+M)*f,s[9]=(p-b)*f,s[10]=(1-(d+E))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ll.set(s[0],s[1],s[2]).length(),l=Ll.set(s[4],s[5],s[6]).length(),a=Ll.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Sr.copy(this);let u=1/o,g=1/l,m=1/a;return Sr.elements[0]*=u,Sr.elements[1]*=u,Sr.elements[2]*=u,Sr.elements[4]*=g,Sr.elements[5]*=g,Sr.elements[6]*=g,Sr.elements[8]*=m,Sr.elements[9]*=m,Sr.elements[10]*=m,t.setFromRotationMatrix(Sr),i.x=o,i.y=l,i.z=a,this}makePerspective(e,t,i,s,r,o,l=ar,a=!1){let u=this.elements,g=2*r/(t-e),m=2*r/(i-s),d=(t+e)/(t-e),x=(i+s)/(i-s),_,E;if(a)_=r/(o-r),E=o*r/(o-r);else if(l===ar)_=-(o+r)/(o-r),E=-2*o*r/(o-r);else if(l===Zc)_=-o/(o-r),E=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=g,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=m,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=E,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=ar,a=!1){let u=this.elements,g=2/(t-e),m=2/(i-s),d=-(t+e)/(t-e),x=-(i+s)/(i-s),_,E;if(a)_=1/(o-r),E=o/(o-r);else if(l===ar)_=-2/(o-r),E=-(o+r)/(o-r);else if(l===Zc)_=-1/(o-r),E=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=g,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=m,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=_,u[14]=E,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Of.prototype.isMatrix4=!0;var vn=Of,Ll=new he,Sr=new vn,g_=new he(0,0,0),x_=new he(1,1,1),Uo=new he,Ch=new he,Gs=new he,u1=new vn,h1=new $n,Ji=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],u=s[5],g=s[9],m=s[2],d=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Pn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Pn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,x),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-g,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-Pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-g,x),this._y=0);break;default:cn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return u1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(u1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return h1.setFromEuler(this),this.setFromQuaternion(h1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var jc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y_=0,f1=new he,Dl=new $n,uo=new vn,Ih=new he,Vc=new he,v_=new he,__=new $n,d1=new he(1,0,0),p1=new he(0,1,0),m1=new he(0,0,1),g1={type:"added"},b_={type:"removed"},Nl={type:"childadded",child:null},Qp={type:"childremoved",child:null},e0=!0,t0=!0,lr=class n extends Wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=Su(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new he,t=new Ji,i=new $n,s=new he(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vn},normalMatrix:{value:new hn}}),this.matrix=new vn,this.matrixWorld=new vn,this.matrixAutoUpdate=e0,this.matrixWorldAutoUpdate=t0,this.matrixWorldNeedsUpdate=!1,this.layers=new jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dl.setFromAxisAngle(e,t),this.quaternion.multiply(Dl),this}rotateOnWorldAxis(e,t){return Dl.setFromAxisAngle(e,t),this.quaternion.premultiply(Dl),this}rotateX(e){return this.rotateOnAxis(d1,e)}rotateY(e){return this.rotateOnAxis(p1,e)}rotateZ(e){return this.rotateOnAxis(m1,e)}translateOnAxis(e,t){return f1.copy(e).applyQuaternion(this.quaternion),this.position.add(f1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(d1,e)}translateY(e){return this.translateOnAxis(p1,e)}translateZ(e){return this.translateOnAxis(m1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(uo.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ih.copy(e):Ih.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?uo.lookAt(Vc,Ih,this.up):uo.lookAt(Ih,Vc,this.up),this.quaternion.setFromRotationMatrix(uo),s&&(uo.extractRotation(s.matrixWorld),Dl.setFromRotationMatrix(uo),this.quaternion.premultiply(Dl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ln("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(g1),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null):ln("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b_),Qp.child=e,this.dispatchEvent(Qp),Qp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),uo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),uo.multiply(e.parent.matrixWorld)),e.applyMatrix4(uo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(g1),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,e,v_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,__,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let u=0,g=a.length;u<g;u++){let m=a[u];r(e.shapes,m)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,u=this.material.length;a<u;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),u=o(e.textures),g=o(e.images),m=o(e.shapes),d=o(e.skeletons),x=o(e.animations),_=o(e.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),u.length>0&&(i.textures=u),g.length>0&&(i.images=g),m.length>0&&(i.shapes=m),d.length>0&&(i.skeletons=d),x.length>0&&(i.animations=x),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(l){let a=[];for(let u in l){let g=l[u];delete g.metadata,a.push(g)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),e0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),e0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),t0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),t0=e}};lr.DEFAULT_UP=new he(0,1,0);var mt=class extends lr{constructor(){super(),this.isGroup=!0,this.type="Group"}},S_={type:"move"},Kl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let E of e.hand.values()){let p=t.getJointPose(E,i),h=this._getHandJoint(u,E);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let g=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],d=g.position.distanceTo(m.position),x=.02,_=.005;u.inputState.pinching&&d>x+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=x-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(S_)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},fx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function n0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Wn=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xs){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,In.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=In.workingColorSpace){return this.r=e,this.g=t,this.b=i,In.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=In.workingColorSpace){if(e=u_(e,1),t=Pn(t,0,1),i=Pn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=n0(o,r,e+1/3),this.g=n0(o,r,e),this.b=n0(o,r,e-1/3)}return In.colorSpaceToWorking(this,s),this}setStyle(e,t=Xs){function i(r){r!==void 0&&parseFloat(r)<1&&cn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:cn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);cn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xs){let i=fx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):cn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}copyLinearToSRGB(e){return this.r=Xl(e.r),this.g=Xl(e.g),this.b=Xl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xs){return In.workingToColorSpace(hs.copy(this),e),Math.round(Pn(hs.r*255,0,255))*65536+Math.round(Pn(hs.g*255,0,255))*256+Math.round(Pn(hs.b*255,0,255))}getHexString(e=Xs){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=In.workingColorSpace){In.workingToColorSpace(hs.copy(this),t);let i=hs.r,s=hs.g,r=hs.b,o=Math.max(i,s,r),l=Math.min(i,s,r),a,u,g=(l+o)/2;if(l===o)a=0,u=0;else{let m=o-l;switch(u=g<=.5?m/(o+l):m/(2-o-l),o){case i:a=(s-r)/m+(s<r?6:0);break;case s:a=(r-i)/m+2;break;case r:a=(i-s)/m+4;break}a/=6}return e.h=a,e.s=u,e.l=g,e}getRGB(e,t=In.workingColorSpace){return In.workingToColorSpace(hs.copy(this),t),e.r=hs.r,e.g=hs.g,e.b=hs.b,e}getStyle(e=Xs){In.workingToColorSpace(hs.copy(this),e);let t=hs.r,i=hs.g,s=hs.b;return e!==Xs?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(Ea),Mr.s===0&&(Mr.h=Ea.h),Ea.s===0&&(Ea.h=Mr.h);let i=$p(Mr.h,Ea.h,t),s=$p(Mr.s,Ea.s,t),r=$p(Mr.l,Ea.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hs=new Wn;Wn.NAMES=fx;var Pa=class extends lr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wr=new he,ho=new he,i0=new he,fo=new he,Ul=new he,Fl=new he,x1=new he,s0=new he,r0=new he,o0=new he,a0=new ai,l0=new ai,c0=new ai,Qc=class n{constructor(e=new he,t=new he,i=new he){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wr.subVectors(e,t),s.cross(wr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){wr.subVectors(s,t),ho.subVectors(i,t),i0.subVectors(e,t);let o=wr.dot(wr),l=wr.dot(ho),a=wr.dot(i0),u=ho.dot(ho),g=ho.dot(i0),m=o*u-l*l;if(m===0)return r.set(0,0,0),null;let d=1/m,x=(u*a-l*g)*d,_=(o*g-l*a)*d;return r.set(1-x-_,_,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,fo)===null?!1:fo.x>=0&&fo.y>=0&&fo.x+fo.y<=1}static getInterpolation(e,t,i,s,r,o,l,a){return this.getBarycoord(e,t,i,s,fo)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,fo.x),a.addScaledVector(o,fo.y),a.addScaledVector(l,fo.z),a)}static getInterpolatedAttribute(e,t,i,s,r,o){return a0.setScalar(0),l0.setScalar(0),c0.setScalar(0),a0.fromBufferAttribute(e,t),l0.fromBufferAttribute(e,i),c0.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(a0,r.x),o.addScaledVector(l0,r.y),o.addScaledVector(c0,r.z),o}static isFrontFacing(e,t,i,s){return wr.subVectors(i,t),ho.subVectors(e,t),wr.cross(ho).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wr.subVectors(this.c,this.b),ho.subVectors(this.a,this.b),wr.cross(ho).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,l;Ul.subVectors(s,i),Fl.subVectors(r,i),s0.subVectors(e,i);let a=Ul.dot(s0),u=Fl.dot(s0);if(a<=0&&u<=0)return t.copy(i);r0.subVectors(e,s);let g=Ul.dot(r0),m=Fl.dot(r0);if(g>=0&&m<=g)return t.copy(s);let d=a*m-g*u;if(d<=0&&a>=0&&g<=0&&a-g>0)return o=a/(a-g),t.copy(i).addScaledVector(Ul,o);o0.subVectors(e,r);let x=Ul.dot(o0),_=Fl.dot(o0);if(_>=0&&x<=_)return t.copy(r);let E=x*u-a*_;if(E<=0&&u>=0&&_<=0)return l=u/(u-_),t.copy(i).addScaledVector(Fl,l);let p=g*_-x*m;if(p<=0&&m-g>=0&&x-_>=0)return x1.subVectors(r,s),l=(m-g)/(m-g+(x-_)),t.copy(s).addScaledVector(x1,l);let h=1/(p+E+d);return o=E*h,l=d*h,t.copy(i).addScaledVector(Ul,o).addScaledVector(Fl,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gr=class{constructor(e=new he(1/0,1/0,1/0),t=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Er):Er.fromBufferAttribute(r,o),Er.applyMatrix4(e.matrixWorld),this.expandByPoint(Er);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ph.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ph.copy(i.boundingBox)),Ph.applyMatrix4(e.matrixWorld),this.union(Ph)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Er),Er.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Wc),Lh.subVectors(this.max,Wc),Ol.subVectors(e.a,Wc),kl.subVectors(e.b,Wc),zl.subVectors(e.c,Wc),!u0(M_,Ol,kl,zl,Lh)))return!1;Fo.subVectors(kl,Ol),Oo.subVectors(zl,kl),Ta.subVectors(Ol,zl);let t=[0,-Fo.z,Fo.y,0,-Oo.z,Oo.y,0,-Ta.z,Ta.y,Fo.z,0,-Fo.x,Oo.z,0,-Oo.x,Ta.z,0,-Ta.x,-Fo.y,Fo.x,0,-Oo.y,Oo.x,0,-Ta.y,Ta.x,0];return u0(t,Ol,kl,zl,Lh)?(Dh.crossVectors(Fo,Oo),t=[Dh.x,Dh.y,Dh.z],u0(t,Ol,kl,zl,Lh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(po[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),po[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),po[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),po[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),po[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),po[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),po[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),po[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(po),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},po=[new he,new he,new he,new he,new he,new he,new he,new he],Er=new he,Ph=new Gr,Ol=new he,kl=new he,zl=new he,Fo=new he,Oo=new he,Ta=new he,Wc=new he,Lh=new he,Dh=new he,Aa=new he,M_=[1,0,0,0,1,0,0,0,1];function u0(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Aa.fromArray(n,r);let l=s.x*Math.abs(Aa.x)+s.y*Math.abs(Aa.y)+s.z*Math.abs(Aa.z),a=e.dot(Aa),u=t.dot(Aa),g=i.dot(Aa);if(Math.max(-Math.max(a,u,g),Math.min(a,u,g))>l)return!1}return!0}var Di=new he,Nh=new yn,w_=0,Xn=class extends Wr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ax,this.updateRanges=[],this.gpuType=Zs,this.version=0,this._normalizationScale=e!==void 0?Z0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nh.fromBufferAttribute(this,t),Nh.applyMatrix3(e),this.setXY(t,Nh.x,Nh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.applyMatrix3(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.applyMatrix4(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.applyNormalMatrix(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.transformDirection(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):h_(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):f_(e,this.array)}};var eu=class extends Xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var tu=class extends Xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ii=class extends Xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},E_=new Gr,Gc=new he,h0=new he,Bo=class{constructor(e=new he,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):E_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gc.subVectors(e,this.center);let t=Gc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Gc,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(h0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gc.copy(e.center).add(h0)),this.expandByPoint(Gc.copy(e.center).sub(h0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},T_=0,or=new vn,f0=new lr,Bl=new he,qs=new Gr,qc=new Gr,kr=new he,Uh=new he,Fh=new he,Ei=class n extends Wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=Su(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a_(e)?tu:eu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new hn().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return or.makeRotationFromQuaternion(e),this.applyMatrix4(or),this}rotateX(e){return or.makeRotationX(e),this.applyMatrix4(or),this}rotateY(e){return or.makeRotationY(e),this.applyMatrix4(or),this}rotateZ(e){return or.makeRotationZ(e),this.applyMatrix4(or),this}translate(e,t,i){return or.makeTranslation(e,t,i),this.applyMatrix4(or),this}scale(e,t,i){return or.makeScale(e,t,i),this.applyMatrix4(or),this}lookAt(e){return f0.lookAt(e),f0.updateMatrix(),this.applyMatrix4(f0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bl).negate(),this.translate(Bl.x,Bl.y,Bl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ii(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&cn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ln("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];qs.setFromBufferAttribute(r),this.morphTargetsRelative?(Uh.addVectors(this.boundingBox.min,qs.min),Fh.addVectors(this.boundingBox.max,qs.max),this.boundingBox.expandByPoint(Uh),this.boundingBox.expandByPoint(Fh)):(this.boundingBox.expandByPoint(qs.min),this.boundingBox.expandByPoint(qs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ln('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ln("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(e){let i=this.boundingSphere.center;if(qs.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];qc.setFromBufferAttribute(l),this.morphTargetsRelative?(Uh.addVectors(qs.min,qc.min),Fh.addVectors(qs.max,qc.max),qs.expandByPoint(Uh),qs.expandByPoint(Fh)):(qs.expandByPoint(qc.min),qs.expandByPoint(qc.max))}qs.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)kr.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(kr));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let u=0,g=l.count;u<g;u++)kr.fromBufferAttribute(l,u),a&&(Bl.fromBufferAttribute(e,u),kr.add(Bl)),s=Math.max(s,i.distanceToSquared(kr))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ln('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ln("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],a=[],u=new Uint8Array(i.count);for(let T=0;T<i.count;T++)l[T]=new he,a[T]=new he;let g=new he,m=new he,d=new he,x=new yn,_=new yn,E=new yn,p=new he,h=new he;function b(T,I,L){u[T]=u[I]=u[L]=1,g.fromBufferAttribute(i,T),m.fromBufferAttribute(i,I),d.fromBufferAttribute(i,L),x.fromBufferAttribute(r,T),_.fromBufferAttribute(r,I),E.fromBufferAttribute(r,L),m.sub(g),d.sub(g),_.sub(x),E.sub(x);let V=1/(_.x*E.y-E.x*_.y);isFinite(V)&&(p.copy(m).multiplyScalar(E.y).addScaledVector(d,-_.y).multiplyScalar(V),h.copy(d).multiplyScalar(_.x).addScaledVector(m,-E.x).multiplyScalar(V),l[T].add(p),l[I].add(p),l[L].add(p),a[T].add(h),a[I].add(h),a[L].add(h))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,I=M.length;T<I;++T){let L=M[T],V=L.start,U=L.count;for(let X=V,B=Math.min(e.count,V+U);X<B;X+=3)b(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let w=new he,R=new he,v=new he,f=new he;function y(T){v.fromBufferAttribute(s,T),f.copy(v);let I=l[T];w.copy(I),w.sub(v.multiplyScalar(v.dot(I))).normalize(),w.lengthSq()===0&&(Math.abs(f.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(f,w).normalize()),R.crossVectors(f,I);let V=R.dot(a[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,V)}for(let T=0,I=i.count;T<I;++T)u[T]&&y(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,x=i.count;d<x;d++)i.setXYZ(d,0,0,0);let s=new he,r=new he,o=new he,l=new he,a=new he,u=new he,g=new he,m=new he;if(e)for(let d=0,x=e.count;d<x;d+=3){let _=e.getX(d+0),E=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,E),o.fromBufferAttribute(t,p),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),l.fromBufferAttribute(i,_),a.fromBufferAttribute(i,E),u.fromBufferAttribute(i,p),l.add(g),a.add(g),u.add(g),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(E,a.x,a.y,a.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,x=t.count;d<x;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),i.setXYZ(d+0,g.x,g.y,g.z),i.setXYZ(d+1,g.x,g.y,g.z),i.setXYZ(d+2,g.x,g.y,g.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kr.fromBufferAttribute(e,t),kr.normalize(),e.setXYZ(t,kr.x,kr.y,kr.z)}toNonIndexed(){function e(l,a){let u=l.array,g=l.itemSize,m=l.normalized,d=new u.constructor(a.length*g),x=0,_=0;for(let E=0,p=a.length;E<p;E++){l.isInterleavedBufferAttribute?x=a[E]*l.data.stride+l.offset:x=a[E]*g;for(let h=0;h<g;h++)d[_++]=u[x++]}return new Xn(d,g,m)}if(this.index===null)return cn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],u=e(a,i);t.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let a=[],u=r[l];for(let g=0,m=u.length;g<m;g++){let d=u[g],x=e(d,i);a.push(x)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let u=o[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let u in a)a[u]!==void 0&&(e[u]=a[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let u=i[a];e.data.attributes[a]=u.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let u=this.morphAttributes[a],g=[];for(let m=0,d=u.length;m<d;m++){let x=u[m];g.push(x.toJSON(e.data))}g.length>0&&(s[a]=g,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let u in s){let g=s[u];this.setAttribute(u,g.clone(t))}let r=e.morphAttributes;for(let u in r){let g=[],m=r[u];for(let d=0,x=m.length;d<x;d++)g.push(m[d].clone(t));this.morphAttributes[u]=g}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,g=o.length;u<g;u++){let m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var d0=new he,A_=new he,R_=new hn,Tr=class{constructor(e=new he(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=d0.subVectors(i,t).cross(A_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(d0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||R_.getNormalMatrix(e),s=this.coplanarPoint(d0).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},C_=0,La=class extends Wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=Su(),this.name="",this.type="Material",this.blending=nc,this.side=Go,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=T0,this.blendDst=A0,this.blendEquation=Fa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wn(0,0,0),this.blendAlpha=0,this.depthFunc=Yl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nf,this.stencilZFail=nf,this.stencilZPass=nf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){cn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){cn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Wn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Tr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new yn().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var mo=new he,p0=new he,Oh=new he,kh=new he,yf=class{constructor(e=new he,t=new he(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mo.copy(this.origin).addScaledVector(this.direction,t),mo.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){p0.copy(e).add(t).multiplyScalar(.5),Oh.copy(t).sub(e).normalize(),kh.copy(this.origin).sub(p0);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Oh),l=kh.dot(this.direction),a=-kh.dot(Oh),u=kh.lengthSq(),g=Math.abs(1-o*o),m,d,x,_;if(g>0)if(m=o*a-l,d=o*l-a,_=r*g,m>=0)if(d>=-_)if(d<=_){let E=1/g;m*=E,d*=E,x=m*(m+o*d+2*l)+d*(o*m+d+2*a)+u}else d=r,m=Math.max(0,-(o*d+l)),x=-m*m+d*(d+2*a)+u;else d=-r,m=Math.max(0,-(o*d+l)),x=-m*m+d*(d+2*a)+u;else d<=-_?(m=Math.max(0,-(-o*r+l)),d=m>0?-r:Math.min(Math.max(-r,-a),r),x=-m*m+d*(d+2*a)+u):d<=_?(m=0,d=Math.min(Math.max(-r,-a),r),x=d*(d+2*a)+u):(m=Math.max(0,-(o*r+l)),d=m>0?r:Math.min(Math.max(-r,-a),r),x=-m*m+d*(d+2*a)+u);else d=o>0?-r:r,m=Math.max(0,-(o*d+l)),x=-m*m+d*(d+2*a)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(p0).addScaledVector(Oh,d),x}intersectSphere(e,t){if(e.radius<0)return null;mo.subVectors(e.center,this.origin);let i=mo.dot(this.direction),s=mo.dot(mo)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,a,u=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),g>=0?(r=(e.min.y-d.y)*g,o=(e.max.y-d.y)*g):(r=(e.max.y-d.y)*g,o=(e.min.y-d.y)*g),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(e.min.z-d.z)*m,a=(e.max.z-d.z)*m):(l=(e.max.z-d.z)*m,a=(e.min.z-d.z)*m),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,mo)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,l=this.direction,a=l.x,u=l.y,g=l.z,m=e.x-o.x,d=e.y-o.y,x=e.z-o.z,_=t.x-o.x,E=t.y-o.y,p=t.z-o.z,h=i.x-o.x,b=i.y-o.y,M=i.z-o.z,w=Math.abs(a),R=Math.abs(u),v=Math.abs(g),f,y,T,I,L,V,U,X,B,H,C,Y;if(w>=R&&w>=v?(T=a,V=m,B=_,Y=h,a>=0?(f=u,y=g,I=d,L=x,U=E,X=p,H=b,C=M):(f=g,y=u,I=x,L=d,U=p,X=E,H=M,C=b)):R>=v?(T=u,V=d,B=E,Y=b,u>=0?(f=g,y=a,I=x,L=m,U=p,X=_,H=M,C=h):(f=a,y=g,I=m,L=x,U=_,X=p,H=h,C=M)):(T=g,V=x,B=p,Y=M,g>=0?(f=a,y=u,I=m,L=d,U=_,X=E,H=h,C=b):(f=u,y=a,I=d,L=m,U=E,X=_,H=b,C=h)),T===0)return null;let z=f/T,F=y/T,Z=1/T,ce=I-z*V,j=L-F*V,$=U-z*B,pe=X-F*B,xe=H-z*Y,Re=C-F*Y,k=xe*pe-Re*$,re=ce*Re-j*xe,fe=$*j-pe*ce;if(s){if(k<0||re<0||fe<0)return null}else if((k<0||re<0||fe<0)&&(k>0||re>0||fe>0))return null;let ue=k+re+fe;if(ue===0)return null;let be=Z*(k*V+re*B+fe*Y);return(ue>0?be<0:be>0)?null:this.at(be/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vf=class extends La{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=R0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},y1=new vn,Ra=new yf,zh=new Bo,v1=new he,Bh=new he,Hh=new he,Vh=new he,_1=new he,b1=new he,S1=new he,Wh=new yn,Gh=new yn,qh=new yn,m0=new ai,Xh=new ai,M1=new he,Yh=new he,dt=class extends lr{constructor(e=new Ei,t=new vf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){Xh.setScalar(0);for(let u=0,g=o.length;u<g;u++){let m=a[u];m!==0&&(m0.fromBufferAttribute(o[u],t),l?Xh.addScaledVector(m0,m):Xh.addScaledVector(m0.sub(i),m))}i.add(Xh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zh.copy(i.boundingSphere),zh.applyMatrix4(r),Ra.copy(e.ray).recast(e.near),!(zh.containsPoint(Ra.origin)===!1&&(Ra.intersectSphere(zh,v1)===null||Ra.origin.distanceToSquared(v1)>(e.far-e.near)**2))&&(y1.copy(r).invert(),Ra.copy(e.ray).applyMatrix4(y1),!(i.boundingBox!==null&&Ra.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ra)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,u=r.attributes.uv,g=r.attributes.uv1,m=r.attributes.normal,d=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,E=d.length;_<E;_++){let p=d[_],h=o[p.materialIndex],b=Math.max(p.start,x.start),M=Math.min(l.count,Math.min(p.start+p.count,x.start+x.count));for(let w=b,R=M;w<R;w+=3){let v=l.getX(w),f=l.getX(w+1),y=l.getX(w+2);s=$h(this,h,e,i,u,g,m,v,f,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),E=Math.min(l.count,x.start+x.count);for(let p=_,h=E;p<h;p+=3){let b=l.getX(p),M=l.getX(p+1),w=l.getX(p+2);s=$h(this,o,e,i,u,g,m,b,M,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let _=0,E=d.length;_<E;_++){let p=d[_],h=o[p.materialIndex],b=Math.max(p.start,x.start),M=Math.min(a.count,Math.min(p.start+p.count,x.start+x.count));for(let w=b,R=M;w<R;w+=3){let v=w,f=w+1,y=w+2;s=$h(this,h,e,i,u,g,m,v,f,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),E=Math.min(a.count,x.start+x.count);for(let p=_,h=E;p<h;p+=3){let b=p,M=p+1,w=p+2;s=$h(this,o,e,i,u,g,m,b,M,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function I_(n,e,t,i,s,r,o,l){let a;if(e.side===ts?a=i.intersectTriangle(o,r,s,!0,l):a=i.intersectTriangle(s,r,o,e.side===Go,l),a===null)return null;Yh.copy(l),Yh.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(Yh);return u<t.near||u>t.far?null:{distance:u,point:Yh.clone(),object:n}}function $h(n,e,t,i,s,r,o,l,a,u){n.getVertexAttribute("position",l,Bh),n.getVertexAttribute("position",a,Hh),n.getVertexAttribute("position",u,Vh);let g=I_(n,e,t,i,Bh,Hh,Vh,M1);if(g){let m=new he;Qc.getBarycoord(M1,Bh,Hh,Vh,m),s&&(n.getVertexAttribute("uv",l,Wh),n.getVertexAttribute("uv",a,Gh),n.getVertexAttribute("uv",u,qh),g.uv=new yn().addScaledVector(Wh,m.x).addScaledVector(Gh,m.y).addScaledVector(qh,m.z)),r&&(n.getVertexAttribute("uv1",l,Wh),n.getVertexAttribute("uv1",a,Gh),n.getVertexAttribute("uv1",u,qh),g.uv1=new yn().addScaledVector(Wh,m.x).addScaledVector(Gh,m.y).addScaledVector(qh,m.z)),o&&(n.getVertexAttribute("normal",l,_1),n.getVertexAttribute("normal",a,b1),n.getVertexAttribute("normal",u,S1),g.normal=new he().addScaledVector(_1,m.x).addScaledVector(b1,m.y).addScaledVector(S1,m.z),g.normal.dot(i.direction)>0&&g.normal.multiplyScalar(-1));let d={a:l,b:a,c:u,normal:new he,materialIndex:0};Qc.getNormal(Bh,Hh,Vh,d.normal),g.face=d,g.barycoord=m}return g}var Ys=class extends Ss{constructor(e=null,t=1,i=1,s,r,o,l,a,u=fi,g=fi,m,d){super(null,o,l,a,u,g,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Da=class extends Xn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hl=new vn,w1=new vn,Jh=[],E1=new Gr,P_=new vn,Xc=new dt,Yc=new Bo,Ni=class extends dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Da(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,P_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hl),E1.copy(e.boundingBox).applyMatrix4(Hl),this.boundingBox.union(E1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hl),Yc.copy(e.boundingSphere).applyMatrix4(Hl),this.boundingSphere.union(Yc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Xc.geometry=this.geometry,Xc.material=this.material,Xc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yc.copy(this.boundingSphere),Yc.applyMatrix4(i),e.ray.intersectsSphere(Yc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hl),w1.multiplyMatrices(i,Hl),Xc.matrixWorld=w1,Xc.raycast(e,Jh);for(let o=0,l=Jh.length;o<l;o++){let a=Jh[o];a.instanceId=r,a.object=this,t.push(a)}Jh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(s*this.count),s,this.count,sc,Zs));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<i.length;u++)o+=i[u];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ca=new Bo,L_=new yn(.5,.5),Zh=new he,Na=class{constructor(e=new Tr,t=new Tr,i=new Tr,s=new Tr,r=new Tr,o=new Tr){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ar,i=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],u=r[3],g=r[4],m=r[5],d=r[6],x=r[7],_=r[8],E=r[9],p=r[10],h=r[11],b=r[12],M=r[13],w=r[14],R=r[15];if(s[0].setComponents(u-o,x-g,h-_,R-b).normalize(),s[1].setComponents(u+o,x+g,h+_,R+b).normalize(),s[2].setComponents(u+l,x+m,h+E,R+M).normalize(),s[3].setComponents(u-l,x-m,h-E,R-M).normalize(),i)s[4].setComponents(a,d,p,w).normalize(),s[5].setComponents(u-a,x-d,h-p,R-w).normalize();else if(s[4].setComponents(u-a,x-d,h-p,R-w).normalize(),t===ar)s[5].setComponents(u+a,x+d,h+p,R+w).normalize();else if(t===Zc)s[5].setComponents(a,d,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ca.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ca.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ca)}intersectsSprite(e){Ca.center.set(0,0,0);let t=L_.distanceTo(e.center);return Ca.radius=.7071067811865476+t,Ca.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ca)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Zh.x=s.normal.x>0?e.max.x:e.min.x,Zh.y=s.normal.y>0?e.max.y:e.min.y,Zh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},T1=new vn,_f=class n{constructor(){this.coordinateSystem=ar,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];T1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Na),i[s].setFromProjectionMatrix(T1,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Na),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var nu=class extends Ss{constructor(e=[],t=yo,i,s,r,o,l,a,u,g){super(e,t,i,s,r,o,l,a,u,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var xo=class extends Ss{constructor(e,t,i=Ar,s,r,o,l=fi,a=fi,u,g=Vr,m=1){if(g!==Vr&&g!==Yr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:m};super(d,s,r,o,l,a,g,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},iu=class extends xo{constructor(e,t=Ar,i=yo,s,r,o=fi,l=fi,a,u=Vr){let g={width:e,height:e,depth:1},m=[g,g,g,g,g,g];super(e,e,t,i,s,r,o,l,a,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},su=class extends Ss{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jl=class n extends Ei{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],u=[],g=[],m=[],d=0,x=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new Ii(u,3)),this.setAttribute("normal",new Ii(g,3)),this.setAttribute("uv",new Ii(m,2));function _(E,p,h,b,M,w,R,v,f,y,T){let I=w/f,L=R/y,V=w/2,U=R/2,X=v/2,B=f+1,H=y+1,C=0,Y=0,z=new he;for(let F=0;F<H;F++){let Z=F*L-U;for(let ce=0;ce<B;ce++){let j=ce*I-V;z[E]=j*b,z[p]=Z*M,z[h]=X,u.push(z.x,z.y,z.z),z[E]=0,z[p]=0,z[h]=v>0?1:-1,g.push(z.x,z.y,z.z),m.push(ce/f),m.push(1-F/y),C+=1}}for(let F=0;F<y;F++)for(let Z=0;Z<f;Z++){let ce=d+Z+B*F,j=d+Z+B*(F+1),$=d+(Z+1)+B*(F+1),pe=d+(Z+1)+B*F;a.push(ce,j,pe),a.push(j,$,pe),Y+=6}l.addGroup(x,Y,T),x+=Y,d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ru=class n extends Ei{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],u=new he,g=new yn;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let m=0,d=3;m<=t;m++,d+=3){let x=i+m/t*s;u.x=e*Math.cos(x),u.y=e*Math.sin(x),o.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(o[d]/e+1)/2,g.y=(o[d+1]/e+1)/2,a.push(g.x,g.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Ii(o,3)),this.setAttribute("normal",new Ii(l,3)),this.setAttribute("uv",new Ii(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var bf=class n extends Ei{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];l(s),u(i),g(),this.setAttribute("position",new Ii(r,3)),this.setAttribute("normal",new Ii(r.slice(),3)),this.setAttribute("uv",new Ii(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(b){let M=new he,w=new he,R=new he;for(let v=0;v<t.length;v+=3)x(t[v+0],M),x(t[v+1],w),x(t[v+2],R),a(M,w,R,b)}function a(b,M,w,R){let v=R+1,f=[];for(let y=0;y<=v;y++){f[y]=[];let T=b.clone().lerp(w,y/v),I=M.clone().lerp(w,y/v),L=v-y;for(let V=0;V<=L;V++)V===0&&y===v?f[y][V]=T:f[y][V]=T.clone().lerp(I,V/L)}for(let y=0;y<v;y++)for(let T=0;T<2*(v-y)-1;T++){let I=Math.floor(T/2);T%2===0?(d(f[y][I+1]),d(f[y+1][I]),d(f[y][I])):(d(f[y][I+1]),d(f[y+1][I+1]),d(f[y+1][I]))}}function u(b){let M=new he;for(let w=0;w<r.length;w+=3)M.x=r[w+0],M.y=r[w+1],M.z=r[w+2],M.normalize().multiplyScalar(b),r[w+0]=M.x,r[w+1]=M.y,r[w+2]=M.z}function g(){let b=new he;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let w=p(b)/2/Math.PI+.5,R=h(b)/Math.PI+.5;o.push(w,1-R)}_(),m()}function m(){for(let b=0;b<o.length;b+=6){let M=o[b+0],w=o[b+2],R=o[b+4],v=Math.max(M,w,R),f=Math.min(M,w,R);v>.9&&f<.1&&(M<.2&&(o[b+0]+=1),w<.2&&(o[b+2]+=1),R<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function x(b,M){let w=b*3;M.x=e[w+0],M.y=e[w+1],M.z=e[w+2]}function _(){let b=new he,M=new he,w=new he,R=new he,v=new yn,f=new yn,y=new yn;for(let T=0,I=0;T<r.length;T+=9,I+=6){b.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),w.set(r[T+6],r[T+7],r[T+8]),v.set(o[I+0],o[I+1]),f.set(o[I+2],o[I+3]),y.set(o[I+4],o[I+5]),R.copy(b).add(M).add(w).divideScalar(3);let L=p(R);E(v,I+0,b,L),E(f,I+2,M,L),E(y,I+4,w,L)}}function E(b,M,w,R){R<0&&b.x===1&&(o[M]=b.x-1),w.x===0&&w.z===0&&(o[M]=R/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function h(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ou=class n extends bf{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var di=class n extends Ei{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(i),a=Math.floor(s),u=l+1,g=a+1,m=e/l,d=t/a,x=[],_=[],E=[],p=[];for(let h=0;h<g;h++){let b=h*d-o;for(let M=0;M<u;M++){let w=M*m-r;_.push(w,-b,0),E.push(0,0,1),p.push(M/l),p.push(1-h/a)}}for(let h=0;h<a;h++)for(let b=0;b<l;b++){let M=b+u*h,w=b+u*(h+1),R=b+1+u*(h+1),v=b+1+u*h;x.push(M,w,v),x.push(w,R,v)}this.setIndex(x),this.setAttribute("position",new Ii(_,3)),this.setAttribute("normal",new Ii(E,3)),this.setAttribute("uv",new Ii(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var au=class n extends Ei{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(o+l,Math.PI),u=0,g=[],m=new he,d=new he,x=[],_=[],E=[],p=[];for(let h=0;h<=i;h++){let b=[],M=h/i,w=o+M*l,R=e*Math.cos(w),v=Math.sqrt(e*e-R*R),f=0;h===0&&o===0?f=.5/t:h===i&&a===Math.PI&&(f=-.5/t);for(let y=0;y<=t;y++){let T=y/t,I=s+T*r;m.x=-v*Math.cos(I),m.y=R,m.z=v*Math.sin(I),_.push(m.x,m.y,m.z),d.copy(m).normalize(),E.push(d.x,d.y,d.z),p.push(T+f,1-M),b.push(u++)}g.push(b)}for(let h=0;h<i;h++)for(let b=0;b<t;b++){let M=g[h][b+1],w=g[h][b],R=g[h+1][b],v=g[h+1][b+1];(h!==0||o>0)&&x.push(M,w,v),(h!==i-1||a<Math.PI)&&x.push(w,R,v)}this.setIndex(x),this.setAttribute("position",new Ii(_,3)),this.setAttribute("normal",new Ii(E,3)),this.setAttribute("uv",new Ii(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function za(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(A1(s))s.isRenderTargetTexture?(cn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(A1(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function fs(n){let e={};for(let t=0;t<n.length;t++){let i=za(n[t]);for(let s in i)e[s]=i[s]}return e}function A1(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function D_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function K0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:In.workingColorSpace}var dx={clone:za,merge:fs},N_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends La{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N_,this.fragmentShader=U_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=za(e.uniforms),this.uniformsGroups=D_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Wn().setHex(s.value);break;case"v2":this.uniforms[i].value=new yn().fromArray(s.value);break;case"v3":this.uniforms[i].value=new he().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ai().fromArray(s.value);break;case"m3":this.uniforms[i].value=new hn().fromArray(s.value);break;case"m4":this.uniforms[i].value=new vn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sf=class extends Pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Mf=class extends La{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Q1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wf=class extends La{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Kh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ho=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ef=class extends Ho{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:x0,endingEnd:x0}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case y0:r=e,l=2*t-i;break;case v0:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case y0:o=e,a=2*i-t;break;case v0:o=1,a=i+s[1]-s[0];break;default:o=e-1,a=t}let u=(i-t)*.5,g=this.valueSize;this._weightPrev=u/(t-l),this._weightNext=u/(a-i),this._offsetPrev=r*g,this._offsetNext=o*g}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,u=a-l,g=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,x=this._weightNext,_=(i-t)/(s-t),E=_*_,p=E*_,h=-d*p+2*d*E-d*_,b=(1+d)*p+(-1.5-2*d)*E+(-.5+d)*_+1,M=(-1-x)*p+(1.5+x)*E+.5*_,w=x*p-x*E;for(let R=0;R!==l;++R)r[R]=h*o[g+R]+b*o[u+R]+M*o[a+R]+w*o[m+R];return r}},Tf=class extends Ho{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,u=a-l,g=(i-t)/(s-t),m=1-g;for(let d=0;d!==l;++d)r[d]=o[u+d]*m+o[a+d]*g;return r}},Af=class extends Ho{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rf=class extends Ho{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,u=a-l,g=this.inTangents,m=this.outTangents;if(!g||!m){let _=(i-t)/(s-t),E=1-_;for(let p=0;p!==l;++p)r[p]=o[u+p]*E+o[a+p]*_;return r}let d=l*2,x=e-1;for(let _=0;_!==l;++_){let E=o[u+_],p=o[a+_],h=x*d+_*2,b=m[h],M=m[h+1],w=e*d+_*2,R=g[w],v=g[w+1],f=O_(i,t,b,R,s);r[_]=px(f,E,M,v,p)}return r}};function px(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function F_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function O_(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let l=px(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let a=F_(r,e,t,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var $s=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vl(t,this.TimeBufferType),this.values=Vl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Vl(e.times,Array),values:Vl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Kh(e.settings)&&(i.settings={inTangents:Vl(e.settings.inTangents,Array),outTangents:Vl(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $c:t=this.InterpolantFactoryMethodDiscrete;break;case df:t=this.InterpolantFactoryMethodLinear;break;case tf:t=this.InterpolantFactoryMethodSmooth;break;case g0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return cn("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $c;case this.InterpolantFactoryMethodLinear:return df;case this.InterpolantFactoryMethodSmooth:return tf;case this.InterpolantFactoryMethodBezier:return g0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Kh(this.settings)&&(R1(this.settings.inTangents,e),R1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Kh(this.settings)&&(C1(this.settings.inTangents,e),C1(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ln("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ln("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){ln("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){ln("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&c_(s))for(let l=0,a=s.length;l!==a;++l){let u=s[l];if(isNaN(u)){ln("KeyframeTrack: Value is not a valid number.",this,l,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tf,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,u=e[l],g=e[l+1];if(u!==g&&(l!==1||u!==e[0]))if(s)a=!0;else{let m=l*i,d=m-i,x=m+i;for(let _=0;_!==i;++_){let E=t[m+_];if(E!==t[d+_]||E!==t[x+_]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let m=l*i,d=o*i;for(let x=0;x!==i;++x)t[d+x]=t[m+x]}++o}}if(r>0){e[o]=e[r];for(let l=r*i,a=o*i,u=0;u!==i;++u)t[a+u]=t[l+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Kh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function R1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function C1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}$s.prototype.ValueTypeName="";$s.prototype.TimeBufferType=Float32Array;$s.prototype.ValueBufferType=Float32Array;$s.prototype.DefaultInterpolation=df;var Vo=class extends $s{constructor(e,t,i){super(e,t,i)}};Vo.prototype.ValueTypeName="bool";Vo.prototype.ValueBufferType=Array;Vo.prototype.DefaultInterpolation=$c;Vo.prototype.InterpolantFactoryMethodLinear=void 0;Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}};Cf.prototype.ValueTypeName="color";var If=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}};If.prototype.ValueTypeName="number";var Pf=class extends Ho{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-t)/(s-t),u=e*l;for(let g=u+l;u!==g;u+=4)$n.slerpFlat(r,0,o,u-l,o,u,a);return r}},lu=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Pf(this.times,this.values,this.getValueSize(),e)}};lu.prototype.ValueTypeName="quaternion";lu.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends $s{constructor(e,t,i){super(e,t,i)}};Wo.prototype.ValueTypeName="string";Wo.prototype.ValueBufferType=Array;Wo.prototype.DefaultInterpolation=$c;Wo.prototype.InterpolantFactoryMethodLinear=void 0;Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Lf=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}};Lf.prototype.ValueTypeName="vector";var sf={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(I1(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!I1(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function I1(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Df=class{constructor(e,t,i){let s=this,r=!1,o=0,l=0,a,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(g){l++,r===!1&&s.onStart!==void 0&&s.onStart(g,o,l),r=!0},this.itemEnd=function(g){o++,s.onProgress!==void 0&&s.onProgress(g,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),a?a(g):g},this.setURLModifier=function(g){return a=g,this},this.addHandler=function(g,m){return u.push(g,m),this},this.removeHandler=function(g){let m=u.indexOf(g);return m!==-1&&u.splice(m,2),this},this.getHandler=function(g){for(let m=0,d=u.length;m<d;m+=2){let x=u[m],_=u[m+1];if(x.global&&(x.lastIndex=0),x.test(g))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mx=new Df,Ql=class{constructor(e){this.manager=e!==void 0?e:mx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wl=new WeakMap,Nf=class extends Ql{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=sf.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let m=Wl.get(o);m===void 0&&(m=[],Wl.set(o,m)),m.push({onLoad:t,onError:s})}return o}let l=$l("img");function a(){g(),t&&t(this);let m=Wl.get(this)||[];for(let d=0;d<m.length;d++){let x=m[d];x.onLoad&&x.onLoad(this)}Wl.delete(this),r.manager.itemEnd(e)}function u(m){g(),s&&s(m),sf.remove(`image:${e}`);let d=Wl.get(this)||[];for(let x=0;x<d.length;x++){let _=d[x];_.onError&&_.onError(m)}Wl.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function g(){l.removeEventListener("load",a,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),sf.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var cu=class extends Ql{constructor(e){super(e)}load(e,t,i,s){let r=new Ss,o=new Nf(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var jh=new he,Qh=new $n,zr=new he,uu=class extends lr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vn,this.projectionMatrix=new vn,this.projectionMatrixInverse=new vn,this.coordinateSystem=ar,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jh,Qh,zr),zr.x===1&&zr.y===1&&zr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jh,Qh,zr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(jh,Qh,zr),zr.x===1&&zr.y===1&&zr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jh,Qh,zr.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ko=new he,P1=new yn,L1=new yn,es=class extends uu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pf*2*Math.atan(Math.tan(Yp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ko.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ko.x,ko.y).multiplyScalar(-e/ko.z),ko.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ko.x,ko.y).multiplyScalar(-e/ko.z)}getViewSize(e,t){return this.getViewBounds(e,P1,L1),t.subVectors(L1,P1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yp*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*i/u,s*=o.width/a,i*=o.height/u}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Uf=class extends uu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,l-=g*this.view.offsetY,a=l-g*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var hu=class extends Ei{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Gl=-90,ql=1,ec=class extends lr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new es(Gl,ql,e,t);s.layers=this.layers,this.add(s);let r=new es(Gl,ql,e,t);r.layers=this.layers,this.add(r);let o=new es(Gl,ql,e,t);o.layers=this.layers,this.add(o);let l=new es(Gl,ql,e,t);l.layers=this.layers,this.add(l);let a=new es(Gl,ql,e,t);a.layers=this.layers,this.add(a);let u=new es(Gl,ql,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,a]=t;for(let u of t)this.remove(u);if(e===ar)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Zc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,u,g]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let E=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=E,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(m,d,x),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Ff=class extends es{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var j0="\\[\\]\\.:\\/",k_=new RegExp("["+j0+"]","g"),Q0="[^"+j0+"]",z_="[^"+j0.replace("\\.","")+"]",B_=/((?:WC+[\/:])*)/.source.replace("WC",Q0),H_=/(WCOD+)?/.source.replace("WCOD",z_),V_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Q0),W_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Q0),G_=new RegExp("^"+B_+H_+V_+W_+"$"),q_=["material","materials","bones","map"],ef=["__proto__","constructor","prototype"],_0=class{constructor(e,t,i){let s=i||gi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gi=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(k_,"")}static parseTrackName(e){let t=G_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);q_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=i(l.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){cn("PropertyBinding: No target node found for track: "+this.path+".");return}if(ef.includes(i)||ef.includes(t.objectIndex)||ef.includes(s)||ef.includes(r)){ln("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){ln("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ln("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ln("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===u){u=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ln("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ln("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ln("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){ln("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;ln("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ln("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ln("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ln("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gi.Composite=_0;gi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gi.prototype.GetterByBindingType=[gi.prototype._getValue_direct,gi.prototype._getValue_array,gi.prototype._getValue_arrayElement,gi.prototype._getValue_toArray];gi.prototype.SetterByBindingTypeAndVersioning=[[gi.prototype._setValue_direct,gi.prototype._setValue_direct_setNeedsUpdate,gi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gi.prototype._setValue_array,gi.prototype._setValue_array_setNeedsUpdate,gi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gi.prototype._setValue_arrayElement,gi.prototype._setValue_arrayElement_setNeedsUpdate,gi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gi.prototype._setValue_fromArray,gi.prototype._setValue_fromArray_setNeedsUpdate,gi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c3=new Float32Array(1);var rm=class rm{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};rm.prototype.isMatrix2=!0;var b0=rm;function em(n,e,t,i){let s=X_(i);switch(t){case V0:return n*e;case sc:return n*e/s.components*s.byteLength;case qf:return n*e/s.components*s.byteLength;case Xo:return n*e*2/s.components*s.byteLength;case Xf:return n*e*2/s.components*s.byteLength;case W0:return n*e*3/s.components*s.byteLength;case ws:return n*e*4/s.components*s.byteLength;case Yf:return n*e*4/s.components*s.byteLength;case gu:case xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yu:case vu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jf:case Kf:return Math.max(n,16)*Math.max(e,8)/4;case $f:case Zf:return Math.max(n,8)*Math.max(e,8)/2;case jf:case Qf:case td:case nd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ed:case _u:case id:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case od:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ad:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ld:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ud:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case md:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case yd:case vd:case _d:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bd:case Sd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bu:case Md:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X_(n){switch(n){case Js:case k0:return{byteLength:1,components:1};case ic:case z0:case Rr:return{byteLength:2,components:1};case Wf:case Gf:return{byteLength:2,components:4};case Ar:case Vf:case Zs:return{byteLength:4,components:1};case B0:case H0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?cn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ox(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $_(n){let e=new WeakMap;function t(a,u){let g=a.array,m=a.usage,d=g.byteLength,x=n.createBuffer();n.bindBuffer(u,x),n.bufferData(u,g,m),a.onUploadCallback();let _;if(g instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)_=n.HALF_FLOAT;else if(g instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(g instanceof Int16Array)_=n.SHORT;else if(g instanceof Uint32Array)_=n.UNSIGNED_INT;else if(g instanceof Int32Array)_=n.INT;else if(g instanceof Int8Array)_=n.BYTE;else if(g instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:_,bytesPerElement:g.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,u,g){let m=u.array,d=u.updateRanges;if(n.bindBuffer(g,a),d.length===0)n.bufferSubData(g,0,m);else{d.sort(s);let x=0;for(let _=1;_<d.length;_++){let E=d[x],p=d[_];p.start<=E.start+E.count+1?E.count=Math.max(E.count,p.start+p.count-E.start):(++x,d[x]=p)}d.length=x+1;for(let _=0,E=d.length;_<E;_++){let p=d[_];n.bufferSubData(g,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(a,u){return a.start-u.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let u=e.get(a);u&&(n.deleteBuffer(u.buffer),e.delete(a))}function l(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=e.get(a);(!m||m.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let g=e.get(a);if(g===void 0)e.set(a,t(a,u));else if(g.version<a.version){if(g.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(g.buffer,a,u),g.version=a.version}}return{get:r,remove:o,update:l}}var J_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z_=`#ifdef USE_ALPHAHASH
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
#endif`,K_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tb=`#ifdef USE_AOMAP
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
#endif`,nb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ib=`#ifdef USE_BATCHING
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
#endif`,sb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ob=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ab=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lb=`#ifdef USE_IRIDESCENCE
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
#endif`,cb=`#ifdef USE_BUMPMAP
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
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yb=`#define PI 3.141592653589793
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
} // validated`,vb=`vec3 transformedNormal = objectNormal;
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
#endif`,_b=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tb=`#ifdef USE_ENVMAP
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
#endif`,Ab=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rb=`#ifdef USE_ENVMAP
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
#endif`,Cb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ib=`#ifdef USE_ENVMAP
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
#endif`,Pb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Db=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ub=`#ifdef USE_GRADIENTMAP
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
}`,Fb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ob=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bb=`#ifdef USE_ANISOTROPY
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
#endif`,Hb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qb=`PhysicalMaterial material;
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
#endif`,Xb=`uniform sampler2D dfgLUT;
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
}`,Yb=`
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
#endif`,$b=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s2=`#if defined( USE_POINTS_UV )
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
#endif`,r2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l2=`#if defined( USE_MORPHCOLORS )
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
#endif`,c2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u2=`#ifdef USE_MORPHTARGETS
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
#endif`,h2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x2=`#ifdef USE_NORMALMAP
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
#endif`,y2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D2=`float getShadowMask() {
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
}`,N2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U2=`#ifdef USE_SKINNING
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
#endif`,F2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O2=`#ifdef USE_SKINNING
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
#endif`,k2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V2=`#ifdef USE_TRANSMISSION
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
#endif`,W2=`#ifdef USE_TRANSMISSION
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
#endif`,G2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J2=`uniform sampler2D t2D;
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
}`,Z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K2=`uniform float backgroundBlurriness;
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
}`,j2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eS=`#include <common>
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
}`,tS=`#if DEPTH_PACKING == 3200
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
}`,nS=`#define DISTANCE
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
}`,iS=`#define DISTANCE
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
}`,sS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oS=`uniform float scale;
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
}`,aS=`uniform vec3 diffuse;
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
}`,lS=`#include <common>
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
}`,cS=`uniform vec3 diffuse;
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
}`,uS=`#define LAMBERT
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
}`,hS=`#define LAMBERT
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
}`,fS=`#define MATCAP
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
}`,dS=`#define MATCAP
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
}`,pS=`#define NORMAL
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
}`,mS=`#define NORMAL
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
}`,gS=`#define PHONG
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
}`,xS=`#define PHONG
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
}`,yS=`#define STANDARD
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
}`,vS=`#define STANDARD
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
}`,_S=`#define TOON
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
}`,bS=`#define TOON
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
}`,SS=`uniform float size;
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
}`,MS=`uniform vec3 diffuse;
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
}`,wS=`#include <common>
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
}`,ES=`uniform vec3 color;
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
}`,TS=`uniform float rotation;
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
}`,AS=`uniform vec3 diffuse;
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
}`,bn={alphahash_fragment:J_,alphahash_pars_fragment:Z_,alphamap_fragment:K_,alphamap_pars_fragment:j_,alphatest_fragment:Q_,alphatest_pars_fragment:eb,aomap_fragment:tb,aomap_pars_fragment:nb,batching_pars_vertex:ib,batching_vertex:sb,begin_vertex:rb,beginnormal_vertex:ob,bsdfs:ab,iridescence_fragment:lb,bumpmap_pars_fragment:cb,clipping_planes_fragment:ub,clipping_planes_pars_fragment:hb,clipping_planes_pars_vertex:fb,clipping_planes_vertex:db,color_fragment:pb,color_pars_fragment:mb,color_pars_vertex:gb,color_vertex:xb,common:yb,defaultnormal_vertex:vb,displacementmap_pars_vertex:_b,displacementmap_vertex:bb,emissivemap_fragment:Sb,emissivemap_pars_fragment:Mb,colorspace_fragment:wb,colorspace_pars_fragment:Eb,envmap_fragment:Tb,envmap_common_pars_fragment:Ab,envmap_pars_fragment:Rb,envmap_pars_vertex:Cb,envmap_physical_pars_fragment:Bb,envmap_vertex:Ib,fog_vertex:Pb,fog_pars_vertex:Lb,fog_fragment:Db,fog_pars_fragment:Nb,gradientmap_pars_fragment:Ub,lightmap_pars_fragment:Fb,lights_lambert_fragment:Ob,lights_lambert_pars_fragment:kb,lights_pars_begin:zb,lights_toon_fragment:Hb,lights_toon_pars_fragment:Vb,lights_phong_fragment:Wb,lights_phong_pars_fragment:Gb,lights_physical_fragment:qb,lights_physical_pars_fragment:Xb,lights_fragment_begin:Yb,lights_fragment_maps:$b,lights_fragment_end:Jb,lightprobes_pars_fragment:Zb,logdepthbuf_fragment:Kb,logdepthbuf_pars_fragment:jb,logdepthbuf_pars_vertex:Qb,logdepthbuf_vertex:e2,map_fragment:t2,map_pars_fragment:n2,map_particle_fragment:i2,map_particle_pars_fragment:s2,metalnessmap_fragment:r2,metalnessmap_pars_fragment:o2,morphinstance_vertex:a2,morphcolor_vertex:l2,morphnormal_vertex:c2,morphtarget_pars_vertex:u2,morphtarget_vertex:h2,normal_fragment_begin:f2,normal_fragment_maps:d2,normal_pars_fragment:p2,normal_pars_vertex:m2,normal_vertex:g2,normalmap_pars_fragment:x2,clearcoat_normal_fragment_begin:y2,clearcoat_normal_fragment_maps:v2,clearcoat_pars_fragment:_2,iridescence_pars_fragment:b2,opaque_fragment:S2,packing:M2,premultiplied_alpha_fragment:w2,project_vertex:E2,dithering_fragment:T2,dithering_pars_fragment:A2,roughnessmap_fragment:R2,roughnessmap_pars_fragment:C2,shadowmap_pars_fragment:I2,shadowmap_pars_vertex:P2,shadowmap_vertex:L2,shadowmask_pars_fragment:D2,skinbase_vertex:N2,skinning_pars_vertex:U2,skinning_vertex:F2,skinnormal_vertex:O2,specularmap_fragment:k2,specularmap_pars_fragment:z2,tonemapping_fragment:B2,tonemapping_pars_fragment:H2,transmission_fragment:V2,transmission_pars_fragment:W2,uv_pars_fragment:G2,uv_pars_vertex:q2,uv_vertex:X2,worldpos_vertex:Y2,background_vert:$2,background_frag:J2,backgroundCube_vert:Z2,backgroundCube_frag:K2,cube_vert:j2,cube_frag:Q2,depth_vert:eS,depth_frag:tS,distance_vert:nS,distance_frag:iS,equirect_vert:sS,equirect_frag:rS,linedashed_vert:oS,linedashed_frag:aS,meshbasic_vert:lS,meshbasic_frag:cS,meshlambert_vert:uS,meshlambert_frag:hS,meshmatcap_vert:fS,meshmatcap_frag:dS,meshnormal_vert:pS,meshnormal_frag:mS,meshphong_vert:gS,meshphong_frag:xS,meshphysical_vert:yS,meshphysical_frag:vS,meshtoon_vert:_S,meshtoon_frag:bS,points_vert:SS,points_frag:MS,shadow_vert:wS,shadow_frag:ES,sprite_vert:TS,sprite_frag:AS},Eu=class extends Ms{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new nu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jl(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:za(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ts,blending:Ua});r.uniforms.tEquirect.value=t;let o=new dt(s,r),l=t.minFilter;return t.minFilter===cr&&(t.minFilter=wi),new ec(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ad=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ec(1,10,null),this._boxMesh=new dt(new jl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===yo||e.mapping===qo?(this._cubemapMaterial===null&&(this._cubemapMaterial=xx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rd(n,e,t){return new Eu(n,{minFilter:cr,generateMipmaps:e,type:Rr,colorSpace:Ia,depthBuffer:t})}function oc(n,e,t){return new Pi({name:n,uniforms:e,vertexShader:bn.cube_vert,fragmentShader:t,side:ts,blending:Ua,depthTest:!1,depthWrite:!1})}function gx(n){return oc(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xx(n){return oc(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var RS=256,yx=256,CS=512,lm=class{constructor(e){this._cubeMapGenerator=new Ad(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(wd(6/r),16),RS),l=Math.min(2*o,yx),a=2/l,u=2/o,g=Math.max(Math.sqrt(Math.max(r*r-u*u/3-a*a/6,0)),.25*u);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Rd(o,!1,!1),i.texture.minFilter=wi);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=IS());let d=this._blurMaterial.uniforms;return d.envMap.value=m.texture,d.falloff.value=-.5/(g*g),d.level.value=Math.log2(m.width/l),d.sourceSize.value=l,d.radius.value=o>16?Math.ceil(4*g/a):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===yo||e.mapping===qo?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wd(s),yx),CS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function IS(){return oc("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new Wn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new hn},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new hn}},envmap:{envMap:{value:null},envMapRotation:{value:new hn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new hn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new hn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new hn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new hn},normalScale:{value:new yn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new hn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new hn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new hn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new hn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0},uvTransform:{value:new hn}},sprite:{diffuse:{value:new Wn(16777215)},opacity:{value:1},center:{value:new yn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new hn},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0}}},Jr={basic:{uniforms:fs([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:bn.meshbasic_vert,fragmentShader:bn.meshbasic_frag},lambert:{uniforms:fs([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Wn(0)},envMapIntensity:{value:1}}]),vertexShader:bn.meshlambert_vert,fragmentShader:bn.meshlambert_frag},phong:{uniforms:fs([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Wn(0)},specular:{value:new Wn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bn.meshphong_vert,fragmentShader:bn.meshphong_frag},standard:{uniforms:fs([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Wn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bn.meshphysical_vert,fragmentShader:bn.meshphysical_frag},toon:{uniforms:fs([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Wn(0)}}]),vertexShader:bn.meshtoon_vert,fragmentShader:bn.meshtoon_frag},matcap:{uniforms:fs([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:bn.meshmatcap_vert,fragmentShader:bn.meshmatcap_frag},points:{uniforms:fs([Ct.points,Ct.fog]),vertexShader:bn.points_vert,fragmentShader:bn.points_frag},dashed:{uniforms:fs([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bn.linedashed_vert,fragmentShader:bn.linedashed_frag},depth:{uniforms:fs([Ct.common,Ct.displacementmap]),vertexShader:bn.depth_vert,fragmentShader:bn.depth_frag},normal:{uniforms:fs([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:bn.meshnormal_vert,fragmentShader:bn.meshnormal_frag},sprite:{uniforms:fs([Ct.sprite,Ct.fog]),vertexShader:bn.sprite_vert,fragmentShader:bn.sprite_frag},background:{uniforms:{uvTransform:{value:new hn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bn.background_vert,fragmentShader:bn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new hn}},vertexShader:bn.backgroundCube_vert,fragmentShader:bn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bn.cube_vert,fragmentShader:bn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bn.equirect_vert,fragmentShader:bn.equirect_frag},distance:{uniforms:fs([Ct.common,Ct.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bn.distance_vert,fragmentShader:bn.distance_frag},shadow:{uniforms:fs([Ct.lights,Ct.fog,{color:{value:new Wn(0)},opacity:{value:1}}]),vertexShader:bn.shadow_vert,fragmentShader:bn.shadow_frag}};Jr.physical={uniforms:fs([Jr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new hn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new hn},clearcoatNormalScale:{value:new yn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new hn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new hn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new hn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new hn},sheen:{value:0},sheenColor:{value:new Wn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new hn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new hn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new hn},transmissionSamplerSize:{value:new yn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new hn},attenuationDistance:{value:0},attenuationColor:{value:new Wn(0)},specularColor:{value:new Wn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new hn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new hn},anisotropyVector:{value:new yn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new hn}}]),vertexShader:bn.meshphysical_vert,fragmentShader:bn.meshphysical_frag};var Ed={r:0,b:0,g:0},PS=new vn,kx=new hn;kx.set(-1,0,0,0,1,0,0,0,1);function LS(n,e,t,i,s,r){let o=new Wn(0),l=s===!0?0:1,a,u,g=null,m=0,d=null,x=new WeakMap,_=null;function E(R){let v=R.isScene===!0?R.background:null;if(v&&v.isTexture){let f=v.mapping;(f===yo||f===qo||f===pu||f===mu)&&R.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(R):v=e.get(v)}return v}function p(R){let v=R.background,f=x.get(R);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},x.set(R,f));let y=R.backgroundBlurriness;if(f.texture!==v||f.version!==v.pmremVersion||f.blurriness!==y){let T=v.image;if(!(T&&(v.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;_===null&&(_=new lm(n)),f.renderTarget=_.fromTexture(v,y,f.renderTarget),f.texture!==v&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),v.addEventListener("dispose",f.onTextureDispose),f.texture=v),f.version=v.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function h(R){let v=!1,f=E(R);f===null?M(o,l):f&&f.isColor&&(M(f,1),v=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(R,v){let f=E(v);f&&f.isCubeTexture?(u===void 0&&(u=new dt(new jl(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:za(Jr.backgroundCube.uniforms),vertexShader:Jr.backgroundCube.vertexShader,fragmentShader:Jr.backgroundCube.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=f,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(PS.makeRotationFromEuler(v.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(kx),u.material.toneMapped=In.getTransfer(f.colorSpace)!==Qn,(g!==f||m!==f.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,g=f,m=f.version,d=n.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):f&&f.isTexture&&(a===void 0&&(a=new dt(new di(2,2),new Pi({name:"BackgroundMaterial",uniforms:za(Jr.background.uniforms),vertexShader:Jr.background.vertexShader,fragmentShader:Jr.background.fragmentShader,side:Go,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=f,a.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,a.material.toneMapped=In.getTransfer(f.colorSpace)!==Qn,f.matrixAutoUpdate===!0&&f.updateMatrix(),a.material.uniforms.uvTransform.value.copy(f.matrix),(g!==f||m!==f.version||d!==n.toneMapping)&&(a.material.needsUpdate=!0,g=f,m=f.version,d=n.toneMapping),a.layers.enableAll(),R.unshift(a,a.geometry,a.material,0,0,null))}function M(R,v){R.getRGB(Ed,K0(n)),t.buffers.color.setClear(Ed.r,Ed.g,Ed.b,v,r)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),x=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(R,v=1){o.set(R),l=v,M(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,M(o,l)},render:h,addToRenderList:b,dispose:w}}function DS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function l(L,V,U,X,B){let H=!1,C=m(L,X,U,V);r!==C&&(r=C,u(r.object)),H=x(L,X,U,B),H&&_(L,X,U,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,w(L,V,U,X),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function a(){return n.createVertexArray()}function u(L){return n.bindVertexArray(L)}function g(L){return n.deleteVertexArray(L)}function m(L,V,U,X){let B=X.wireframe===!0,H=i[V.id];H===void 0&&(H={},i[V.id]=H);let C=L.isInstancedMesh===!0?L.id:0,Y=H[C];Y===void 0&&(Y={},H[C]=Y);let z=Y[U.id];z===void 0&&(z={},Y[U.id]=z);let F=z[B];return F===void 0&&(F=d(a()),z[B]=F),F}function d(L){let V=[],U=[],X=[];for(let B=0;B<t;B++)V[B]=0,U[B]=0,X[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:U,attributeDivisors:X,object:L,attributes:{},index:null}}function x(L,V,U,X){let B=r.attributes,H=V.attributes,C=0,Y=U.getAttributes();for(let z in Y)if(Y[z].location>=0){let Z=B[z],ce=H[z];if(ce===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor)),Z===void 0||Z.attribute!==ce||ce&&Z.data!==ce.data)return!0;C++}return r.attributesNum!==C||r.index!==X}function _(L,V,U,X){let B={},H=V.attributes,C=0,Y=U.getAttributes();for(let z in Y)if(Y[z].location>=0){let Z=H[z];Z===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor));let ce={};ce.attribute=Z,Z&&Z.data&&(ce.data=Z.data),B[z]=ce,C++}r.attributes=B,r.attributesNum=C,r.index=X}function E(){let L=r.newAttributes;for(let V=0,U=L.length;V<U;V++)L[V]=0}function p(L){h(L,0)}function h(L,V){let U=r.newAttributes,X=r.enabledAttributes,B=r.attributeDivisors;U[L]=1,X[L]===0&&(n.enableVertexAttribArray(L),X[L]=1),B[L]!==V&&(n.vertexAttribDivisor(L,V),B[L]=V)}function b(){let L=r.newAttributes,V=r.enabledAttributes;for(let U=0,X=V.length;U<X;U++)V[U]!==L[U]&&(n.disableVertexAttribArray(U),V[U]=0)}function M(L,V,U,X,B,H,C){C===!0?n.vertexAttribIPointer(L,V,U,B,H):n.vertexAttribPointer(L,V,U,X,B,H)}function w(L,V,U,X){E();let B=X.attributes,H=U.getAttributes(),C=V.defaultAttributeValues;for(let Y in H){let z=H[Y];if(z.location>=0){let F=B[Y];if(F===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(F=L.instanceColor)),F!==void 0){let Z=F.normalized,ce=F.itemSize,j=e.get(F);if(j===void 0)continue;let $=j.buffer,pe=j.type,xe=j.bytesPerElement,Re=pe===n.INT||pe===n.UNSIGNED_INT||F.gpuType===Vf;if(F.isInterleavedBufferAttribute){let k=F.data,re=k.isInterleavedBuffer===!0?k.stride:k.itemSize,fe=F.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let ue=0;ue<z.locationSize;ue++)h(z.location+ue,k.meshPerAttribute);L.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ue=0;ue<z.locationSize;ue++)p(z.location+ue);n.bindBuffer(n.ARRAY_BUFFER,$);for(let ue=0;ue<z.locationSize;ue++)M(z.location+ue,ce/z.locationSize,pe,Z,re*xe,(fe+ce/z.locationSize*ue)*xe,Re)}else{if(F.isInstancedBufferAttribute){for(let k=0;k<z.locationSize;k++)h(z.location+k,F.meshPerAttribute);L.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let k=0;k<z.locationSize;k++)p(z.location+k);n.bindBuffer(n.ARRAY_BUFFER,$);for(let k=0;k<z.locationSize;k++)M(z.location+k,ce/z.locationSize,pe,Z,ce*xe,ce/z.locationSize*k*xe,Re)}}else if(C!==void 0){let Z=C[Y];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(z.location,Z);break;case 3:n.vertexAttrib3fv(z.location,Z);break;case 4:n.vertexAttrib4fv(z.location,Z);break;default:n.vertexAttrib1fv(z.location,Z)}}}}b()}function R(){T();for(let L in i){let V=i[L];for(let U in V){let X=V[U];for(let B in X){let H=X[B];for(let C in H)g(H[C].object),delete H[C];delete X[B]}}delete i[L]}}function v(L){if(i[L.id]===void 0)return;let V=i[L.id];for(let U in V){let X=V[U];for(let B in X){let H=X[B];for(let C in H)g(H[C].object),delete H[C];delete X[B]}}delete i[L.id]}function f(L){for(let V in i){let U=i[V];for(let X in U){let B=U[X];if(B[L.id]===void 0)continue;let H=B[L.id];for(let C in H)g(H[C].object),delete H[C];delete B[L.id]}}}function y(L){for(let V in i){let U=i[V],X=L.isInstancedMesh===!0?L.id:0,B=U[X];if(B!==void 0){for(let H in B){let C=B[H];for(let Y in C)g(C[Y].object),delete C[Y];delete B[H]}delete U[X],Object.keys(U).length===0&&delete i[V]}}}function T(){I(),o=!0,r!==s&&(r=s,u(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:T,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:v,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:E,enableAttribute:p,disableUnusedAttributes:b}}function NS(n,e,t){let i;function s(a){i=a}function r(a,u){n.drawArrays(i,a,u),t.update(u,i,1)}function o(a,u,g){g!==0&&(n.drawArraysInstanced(i,a,u,g),t.update(u,i,g))}function l(a,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,u,0,g);let d=0;for(let x=0;x<g;x++)d+=u[x];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function US(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==ws&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let y=f===Rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Js&&f!==Zs&&!y&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",g=a(u);g!==u&&(cn("WebGLRenderer:",u,"not supported, using",g,"instead."),u=g);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&cn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&cn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:_,maxTextureSize:E,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:w,maxSamples:R,samples:v}}function FS(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Tr,l=new hn,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let x=m.length!==0||d||i!==0||s;return s=d,i=m.length,x},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){t=g(m,d,0)},this.setState=function(m,d,x){let _=m.clippingPlanes,E=m.clipIntersection,p=m.clipShadows,h=n.get(m);if(!s||_===null||_.length===0||r&&!p)r?g(null):u();else{let b=r?0:i,M=b*4,w=h.clippingState||null;a.value=w,w=g(_,d,M,x);for(let R=0;R!==M;++R)w[R]=t[R];h.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=b}};function u(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function g(m,d,x,_){let E=m!==null?m.length:0,p=null;if(E!==0){if(p=a.value,_!==!0||p===null){let h=x+E*4,b=d.matrixWorldInverse;l.getNormalMatrix(b),(p===null||p.length<h)&&(p=new Float32Array(h));for(let M=0,w=x;M!==E;++M,w+=4)o.copy(m[M]).applyMatrix4(b,l),o.normal.toArray(p,w),p[w+3]=o.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,p}}var vx=256,OS=3,kS=20,zx=256,Bx=16,zS=3,BS=new he,HS=new Wn,Cd=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ad(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:l=BS}=r,a=this._renderer;this._setSize(o);let u=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);let m=a.autoClear,d=a.autoClearColor,x=a.autoClearDepth,_=a.autoClearStencil,E=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,E===null&&(e.background=a.getClearColor(HS));let p=new ec(i,s,g);return p.position.copy(l),p.update(a,e),a.autoClear=m,a.autoClearColor=d,a.autoClearDepth=x,a.autoClearStencil=_,e.background=E,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vx,wd(e))}_fromTexture(e,t){e.mapping===yo||e.mapping===qo?this._setSize(e.image.length===0?vx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Rd(e,!1,!1),i=Math.log2(e)-OS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VS(),this._integrationMaterial=WS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bx);for(let o=0;o<=i;o++){let l=n.lodToRoughness(o,i);if(o>i-zS)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(zx*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=GS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function VS(){return oc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zx}u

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
	`)}function WS(){return oc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bx}},`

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
	`)}function GS(){return oc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kS}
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
	`)}function qS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,x=!1){return d==null?null:x?o(d):r(d)}function r(d){if(d&&d.isTexture){let x=d.mapping;if(x===pu||x===mu)if(e.has(d)){let _=e.get(d).texture;return l(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let E=new Eu(_.height);return E.fromEquirectangularTexture(n,d),e.set(d,E),d.addEventListener("dispose",u),l(E.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let x=d.mapping,_=x===pu||x===mu,E=x===yo||x===qo;if(_||E){let p=t.get(d),h=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h)return i===null&&(i=new Cd(n)),p=_?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let b=d.image;return _&&b&&b.height>0||E&&b&&a(b)?(i===null&&(i=new Cd(n)),p=_?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",g),p.texture):null}}}return d}function l(d,x){return x===pu?d.mapping=yo:x===mu&&(d.mapping=qo),d}function a(d){let x=0,_=6;for(let E=0;E<_;E++)d[E]!==void 0&&x++;return x===_}function u(d){let x=d.target;x.removeEventListener("dispose",u);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function g(d){let x=d.target;x.removeEventListener("dispose",g);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function XS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Hr("WebGLRenderer: "+i+" extension not supported."),s}}}function YS(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function l(_){a(_.target)}function a(_){_.index!==null&&e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",l),delete s[_.id],o.unregister(_);let E=r.get(_);E&&(e.remove(E),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function u(_,E){return s[E.id]!==void 0||(E.addEventListener("dispose",l),s[E.id]=new WeakRef(E),o.register(E,E.id,E),t.memory.geometries++),E}function g(_){let E=_.attributes;for(let p in E)e.update(E[p],n.ARRAY_BUFFER)}function m(_){let E=_.index,p=_.attributes.position,h=0;if(p===void 0)return;let b=E!==null?E.count:p.count-1,M=p.count>=65535?tu:eu,w=new M(Math.ceil(b/3)*6,1),R=w.array;if(E!==null){let f=E.array;h=E.version;for(let y=0,T=0;y<b;y+=3){let I=f[y+0],L=f[y+1],V=f[y+2];R[T++]=I,R[T++]=L,R[T++]=L,R[T++]=V,R[T++]=V,R[T++]=I}}else{h=p.version;for(let f=0,y=0;f<b;f+=3){let T=f+0,I=f+1,L=f+2;R[y++]=T,R[y++]=I,R[y++]=I,R[y++]=L,R[y++]=L,R[y++]=T}}w.version=h;let v=r.get(_);v&&e.remove(v),r.set(_,w)}function d(_){let E=r.get(_);if(E){let p=_.index;p!==null&&E.version<p.version&&m(_)}else m(_);return r.get(_)}function x(){for(let _ in s){let E=s[_].deref();E!==void 0&&a(E)}}return{get:u,update:g,getWireframeAttribute:d,dispose:x}}function $S(n,e,t){let i;function s(m){i=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function a(m,d){n.drawElements(i,d,r,m*o),t.update(d,i,1)}function u(m,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,m*o,x),t.update(d,i,x))}function g(m,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,x);let E=0;for(let p=0;p<x;p++)E+=d[p];t.update(E,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=u,this.renderMultiDraw=g}function JS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:ln("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ZS(n,e,t){let i=new WeakMap,s=new ai;function r(o,l,a){let u=o.morphTargetInfluences,g=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=g!==void 0?g.length:0,d=i.get(l);if(d===void 0||d.count!==m){let T=function(){f.dispose(),i.delete(l),l.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let x=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,E=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],h=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],M=0;x===!0&&(M=1),_===!0&&(M=2),E===!0&&(M=3);let w=l.attributes.position.count*M,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let v=new Float32Array(w*R*4*m),f=new Kc(v,w,R,m);f.type=Zs,f.needsUpdate=!0;let y=M*4;for(let I=0;I<m;I++){let L=p[I],V=h[I],U=b[I],X=w*R*4*I;for(let B=0;B<L.count;B++){let H=B*y;x===!0&&(s.fromBufferAttribute(L,B),v[X+H+0]=s.x,v[X+H+1]=s.y,v[X+H+2]=s.z,v[X+H+3]=0),_===!0&&(s.fromBufferAttribute(V,B),v[X+H+4]=s.x,v[X+H+5]=s.y,v[X+H+6]=s.z,v[X+H+7]=0),E===!0&&(s.fromBufferAttribute(U,B),v[X+H+8]=s.x,v[X+H+9]=s.y,v[X+H+10]=s.z,v[X+H+11]=U.itemSize===4?s.w:1)}}d={count:m,texture:f,size:new yn(w,R)},i.set(l,d),l.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let E=0;E<u.length;E++)x+=u[E];let _=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(n,"morphTargetBaseInfluence",_),a.getUniforms().setValue(n,"morphTargetInfluences",u)}a.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function KS(n,e,t,i,s){let r=new WeakMap;function o(u){let g=s.render.frame,m=u.geometry,d=e.get(u,m);if(r.get(d)!==g&&(e.update(d),r.set(d,g)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),r.get(u)!==g&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,g))),u.isSkinnedMesh){let x=u.skeleton;r.get(x)!==g&&(x.update(),r.set(x,g))}return d}function l(){r=new WeakMap}function a(u){let g=u.target;g.removeEventListener("dispose",a),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:l}}var jS={[C0]:"LINEAR_TONE_MAPPING",[I0]:"REINHARD_TONE_MAPPING",[P0]:"CINEON_TONE_MAPPING",[L0]:"ACES_FILMIC_TONE_MAPPING",[N0]:"AGX_TONE_MAPPING",[U0]:"NEUTRAL_TONE_MAPPING",[D0]:"CUSTOM_TONE_MAPPING"};function QS(n,e,t,i,s,r){let o=new Ms(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,u=null,g=new Ei;g.setAttribute("position",new Ii([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Ii([0,2,0,0,2,0],2));let m=new Sf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new dt(g,m),x=new Uf(-1,1,1,-1,0,1),_=null,E=null,p=!1,h,b=null,M=[],w=!1,R=performance.now();this.setSize=function(v,f){o.setSize(v,f),l!==null&&l.setSize(v,f),a!==null&&a.setSize(v,f);for(let y=0;y<M.length;y++){let T=M[y];T.setSize&&T.setSize(v,f)}},this.setEffects=function(v){M=v,w=M.length>0&&M[0].isRenderPass===!0;let f=o.width,y=o.height;M.length>0&&l===null&&(l=new Ms(f,y,{type:Rr,depthBuffer:!1,stencilBuffer:!1}),a=new Ms(f,y,{type:Rr,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(I=>I.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&u===null&&(u=new xo(f,y),r===!0&&(u.format=Yr,u.type=Oa)),o.dispose(),o.depthTexture=T?u:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let I=0;I<M.length;I++){let L=M[I];L.setSize&&L.setSize(f,y),T&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(u)}},this.begin=function(v,f){if(p||v.toneMapping===Xr&&M.length===0)return!1;if(b=f,f!==null){let y=f.width,T=f.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return w===!1&&v.setRenderTarget(o),h=v.toneMapping,v.toneMapping=Xr,!0},this.hasRenderPass=function(){return w},this.end=function(v){v.toneMapping=h,p=!0;let f=performance.now(),y=(f-R)/1e3;R=f;let T=o,I=l;for(let L=0;L<M.length;L++){let V=M[L];V.enabled!==!1&&(V.render(v,I,T,y),V.needsSwap!==!1&&(T=I,I=I===l?a:l))}if(_!==v.outputColorSpace||E!==v.toneMapping){_=v.outputColorSpace,E=v.toneMapping,m.defines={},In.getTransfer(_)===Qn&&(m.defines.SRGB_TRANSFER="");let L=jS[E];L&&(m.defines[L]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=T.texture,v.setRenderTarget(b),v.render(d,x),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),u!==null&&u.dispose(),g.dispose(),m.dispose()}}var Hx=new Ss,Vx=new xo(1,1),Wx=new iu(1),Gx=new Kc,qx=new xf,Xx=new nu,_x=[],bx=[],Sx=new Float32Array(16),Mx=new Float32Array(9),wx=new Float32Array(4);function ac(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=_x[s];if(r===void 0&&(r=new Float32Array(s),_x[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function Bi(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Hi(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pd(n,e){let t=bx[e];t===void 0&&(t=new Int32Array(e),bx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function eM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bi(t,e))return;n.uniform2fv(this.addr,e),Hi(t,e)}}function nM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bi(t,e))return;n.uniform3fv(this.addr,e),Hi(t,e)}}function iM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bi(t,e))return;n.uniform4fv(this.addr,e),Hi(t,e)}}function sM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Hi(t,e)}else{if(Bi(t,i))return;wx.set(i),n.uniformMatrix2fv(this.addr,!1,wx),Hi(t,i)}}function rM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Hi(t,e)}else{if(Bi(t,i))return;Mx.set(i),n.uniformMatrix3fv(this.addr,!1,Mx),Hi(t,i)}}function oM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Hi(t,e)}else{if(Bi(t,i))return;Sx.set(i),n.uniformMatrix4fv(this.addr,!1,Sx),Hi(t,i)}}function aM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bi(t,e))return;n.uniform2iv(this.addr,e),Hi(t,e)}}function cM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bi(t,e))return;n.uniform3iv(this.addr,e),Hi(t,e)}}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bi(t,e))return;n.uniform4iv(this.addr,e),Hi(t,e)}}function hM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bi(t,e))return;n.uniform2uiv(this.addr,e),Hi(t,e)}}function dM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bi(t,e))return;n.uniform3uiv(this.addr,e),Hi(t,e)}}function pM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bi(t,e))return;n.uniform4uiv(this.addr,e),Hi(t,e)}}function Ld(n){return n.version===0&&(n.compareFunction=Y0,n.needsUpdate=!0),n}function mM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ld(Vx):r=Hx,t.setTexture2D(e||r,s)}function gM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||qx,s)}function xM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ld(Wx):r=Xx,t.setTextureCube(e||r,s)}function yM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Gx,s)}function vM(n){switch(n){case 5126:return eM;case 35664:return tM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return oM;case 5124:case 35670:return aM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return uM;case 5125:return hM;case 36294:return fM;case 36295:return dM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return xM;case 36289:case 36303:case 36311:case 36292:return yM}}function _M(n,e){n.uniform1fv(this.addr,e)}function bM(n,e){let t=ac(e,this.size,2);n.uniform2fv(this.addr,t)}function SM(n,e){let t=ac(e,this.size,3);n.uniform3fv(this.addr,t)}function MM(n,e){let t=ac(e,this.size,4);n.uniform4fv(this.addr,t)}function wM(n,e){let t=ac(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function EM(n,e){let t=ac(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function TM(n,e){let t=ac(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function AM(n,e){n.uniform1iv(this.addr,e)}function RM(n,e){n.uniform2iv(this.addr,e)}function CM(n,e){n.uniform3iv(this.addr,e)}function IM(n,e){n.uniform4iv(this.addr,e)}function PM(n,e){n.uniform1uiv(this.addr,e)}function LM(n,e){n.uniform2uiv(this.addr,e)}function DM(n,e){n.uniform3uiv(this.addr,e)}function NM(n,e){n.uniform4uiv(this.addr,e)}function UM(n,e,t){let i=this.cache,s=e.length,r=Pd(t,s);Bi(i,r)||(n.uniform1iv(this.addr,r),Hi(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ld(Vx):o=Hx;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function FM(n,e,t){let i=this.cache,s=e.length,r=Pd(t,s);Bi(i,r)||(n.uniform1iv(this.addr,r),Hi(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qx,r[o])}function OM(n,e,t){let i=this.cache,s=e.length,r=Pd(t,s);Bi(i,r)||(n.uniform1iv(this.addr,r),Hi(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ld(Wx):o=Xx;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function kM(n,e,t){let i=this.cache,s=e.length,r=Pd(t,s);Bi(i,r)||(n.uniform1iv(this.addr,r),Hi(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gx,r[o])}function zM(n){switch(n){case 5126:return _M;case 35664:return bM;case 35665:return SM;case 35666:return MM;case 35674:return wM;case 35675:return EM;case 35676:return TM;case 5124:case 35670:return AM;case 35667:case 35671:return RM;case 35668:case 35672:return CM;case 35669:case 35673:return IM;case 5125:return PM;case 36294:return LM;case 36295:return DM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return UM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return OM;case 36289:case 36303:case 36311:case 36292:return kM}}var cm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vM(t.type)}},um=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zM(t.type)}},hm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},om=/(\w+)(\])?(\[|\.)?/g;function Ex(n,e){n.seq.push(e),n.map[e.id]=e}function BM(n,e,t){let i=n.name,s=i.length;for(om.lastIndex=0;;){let r=om.exec(i),o=om.lastIndex,l=r[1],a=r[2]==="]",u=r[3];if(a&&(l=l|0),u===void 0||u==="["&&o+2===s){Ex(t,u===void 0?new cm(l,n,e):new um(l,n,e));break}else{let m=t.map[l];m===void 0&&(m=new hm(l),Ex(t,m)),t=m}}}var rc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);BM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=i[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Tx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var HM=37297,VM=0;function WM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var Ax=new hn;function GM(n){In._getMatrix(Ax,In.workingColorSpace,n);let e=`mat3( ${Ax.elements.map(t=>t.toFixed(4))} )`;switch(In.getTransfer(n)){case Jc:return[e,"LinearTransferOETF"];case Qn:return[e,"sRGBTransferOETF"];default:return cn("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+WM(n.getShaderSource(e),l)}else return r}function qM(n,e){let t=GM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XM={[C0]:"Linear",[I0]:"Reinhard",[P0]:"Cineon",[L0]:"ACESFilmic",[N0]:"AgX",[U0]:"Neutral",[D0]:"Custom"};function YM(n,e){let t=XM[e];return t===void 0?(cn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Td=new he;function $M(){In.getLuminanceCoefficients(Td);let n=Td.x.toFixed(4),e=Td.y.toFixed(4),t=Td.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function JM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wu).join(`
`)}function ZM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function KM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function wu(n){return n!==""}function Cx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ix(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jM=/^[ \t]*#include +<([\w\d./]+)>/gm;function fm(n){return n.replace(jM,QM)}function QM(n,e){let t=bn[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fm(t)}var ew=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Px(n){return n.replace(ew,tw)}function tw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var nw={[fu]:"SHADOWMAP_TYPE_PCF",[tc]:"SHADOWMAP_TYPE_VSM"};function iw(n){return nw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sw={[qo]:"ENVMAP_MODE_REFRACTION"};function rw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ow={[R0]:"ENVMAP_BLENDING_MULTIPLY",[Z1]:"ENVMAP_BLENDING_MIX",[K1]:"ENVMAP_BLENDING_ADD"};function aw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ow[n.combine]||"ENVMAP_BLENDING_NONE"}function lw(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=iw(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=rw(t),m=aw(t),d=JM(t),x=ZM(r),_=s.createProgram(),E,p,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(wu).join(`
`),E.length>0&&(E+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(wu).join(`
`),p.length>0&&(p+=`
`)):(E=[Lx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wu).join(`
`),p=[Lx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xr?"#define TONE_MAPPING":"",t.toneMapping!==Xr?bn.tonemapping_pars_fragment:"",t.toneMapping!==Xr?YM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bn.colorspace_pars_fragment,qM("linearToOutputTexel",t.outputColorSpace),$M(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wu).join(`
`)),o=fm(o),o=Cx(o,t),o=Ix(o,t),l=fm(l),l=Cx(l,t),l=Ix(l,t),o=Px(o),l=Px(l),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,E=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,p=["#define varying in",t.glslVersion===$0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=h+E+o,M=h+p+l,w=Tx(s,s.VERTEX_SHADER,b),R=Tx(s,s.FRAGMENT_SHADER,M);s.attachShader(_,w),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function v(I){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(R)||"",X=L.trim(),B=V.trim(),H=U.trim(),C=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(C=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,R);else{let z=Rx(s,w,"vertex"),F=Rx(s,R,"fragment");ln("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+z+`
`+F)}else X!==""?cn("WebGLProgram: Program Info Log:",X):(B===""||H==="")&&(Y=!1);Y&&(I.diagnostics={runnable:C,programLog:X,vertexShader:{log:B,prefix:E},fragmentShader:{log:H,prefix:p}})}s.deleteShader(w),s.deleteShader(R),f=new rc(s,_),y=KM(s,_)}let f;this.getUniforms=function(){return f===void 0&&v(this),f};let y;this.getAttributes=function(){return y===void 0&&v(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,HM)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=VM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=R,this}var cw=0,dm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pm(e),t.set(e,i)),i}},pm=class{constructor(e){this.id=cw++,this.code=e,this.usedTimes=0}};function uw(n){return n===Xo||n===_u||n===bu}function hw(n,e,t,i,s,r){let o=new jc,l=new dm,a=new Set,u=[],g=new Map,m=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return a.add(f),f===0?"uv":`uv${f}`}function _(f,y,T,I,L,V){let U=I.fog,X=L.geometry,B=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?I.environment:null,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,C=e.get(f.envMap||B,H),Y=d[f.type],z=i.precision;f.precision!==null&&(z=i.getMaxPrecision(f.precision),z!==f.precision&&cn("WebGLProgram.getParameters:",f.precision,"not supported, using",z,"instead."));let F=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Z=F!==void 0?F.length:0,ce=0;X.morphAttributes.position!==void 0&&(ce=1),X.morphAttributes.normal!==void 0&&(ce=2),X.morphAttributes.color!==void 0&&(ce=3);let j,$,pe,xe;if(Y){let Be=Jr[Y];j=Be.vertexShader,$=Be.fragmentShader}else{j=f.vertexShader,$=f.fragmentShader;let Be=l.getVertexShaderStage(f),ie=l.getFragmentShaderStage(f);l.update(f,Be,ie),pe=Be.id,xe=ie.id}let Re=n.getRenderTarget(),k=n.state.buffers.depth.getReversed(),re=L.isInstancedMesh===!0,fe=L.isBatchedMesh===!0,ue=!!f.map,be=!!f.matcap,Ee=!!C,We=Ee&&C.isPMREMTexture===!0,et=!!f.aoMap,De=!!f.lightMap,Ke=!!f.bumpMap&&f.wireframe===!1,ke=!!f.normalMap,Ae=!!f.displacementMap,je=!!f.emissiveMap,Ze=!!f.metalnessMap,Tt=!!f.roughnessMap,Lt=f.anisotropy>0,c=f.clearcoat>0,qt=f.diffuseRoughness>0,vt=f.dispersion>0,Mt=f.retroreflectivity>0,ye=f.iridescence>0,Ie=f.sheen>0,we=f.transmission>0,ge=Lt&&!!f.anisotropyMap,D=c&&!!f.clearcoatMap,P=c&&!!f.clearcoatNormalMap,O=c&&!!f.clearcoatRoughnessMap,oe=qt&&!!f.diffuseRoughnessMap,de=ye&&!!f.iridescenceMap,ze=ye&&!!f.iridescenceThicknessMap,$e=Ie&&!!f.sheenColorMap,ve=Ie&&!!f.sheenRoughnessMap,Ce=!!f.specularMap,tt=!!f.specularColorMap,At=!!f.specularIntensityMap,K=we&&!!f.transmissionMap,Le=we&&!!f.thicknessMap,Ge=!!f.gradientMap,nt=!!f.alphaMap,pt=f.alphaTest>0,st=!!f.alphaHash,Dt=!!f.extensions,Xe=Xr;f.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let Zt=We?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,St={shaderID:Y,shaderType:f.type,shaderName:f.name,vertexShader:j,fragmentShader:$,defines:f.defines,customVertexShaderID:pe,customFragmentShaderID:xe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:z,batching:fe,batchingColor:fe&&L._colorsTexture!==null,instancing:re,instancingColor:re&&L.instanceColor!==null,instancingMorph:re&&L.morphTexture!==null,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:In.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ue,matcap:be,envMap:Ee,envMapMode:Ee&&C.mapping,envMapPMREM:We,envMapMaxLod:We?Zt.length-1:null,envMapSize:We?Zt[0].width:null,aoMap:et,lightMap:De,bumpMap:Ke,normalMap:ke,displacementMap:Ae,emissiveMap:je,normalMapObjectSpace:ke&&f.normalMapType===ex,normalMapTangentSpace:ke&&f.normalMapType===G0,packedNormalMap:ke&&f.normalMapType===G0&&uw(f.normalMap.format),metalnessMap:Ze,roughnessMap:Tt,anisotropy:Lt,anisotropyMap:ge,clearcoat:c,clearcoatMap:D,clearcoatNormalMap:P,clearcoatRoughnessMap:O,diffuseRoughness:qt,diffuseRoughnessMap:oe,dispersion:vt,retroreflection:Mt,iridescence:ye,iridescenceMap:de,iridescenceThicknessMap:ze,sheen:Ie,sheenColorMap:$e,sheenRoughnessMap:ve,specularMap:Ce,specularColorMap:tt,specularIntensityMap:At,transmission:we,transmissionMap:K,thicknessMap:Le,gradientMap:Ge,opaque:f.transparent===!1&&f.blending===nc&&f.alphaToCoverage===!1,alphaMap:nt,alphaTest:pt,alphaHash:st,combine:f.combine,mapUv:ue&&x(f.map.channel),aoMapUv:et&&x(f.aoMap.channel),lightMapUv:De&&x(f.lightMap.channel),bumpMapUv:Ke&&x(f.bumpMap.channel),normalMapUv:ke&&x(f.normalMap.channel),displacementMapUv:Ae&&x(f.displacementMap.channel),emissiveMapUv:je&&x(f.emissiveMap.channel),metalnessMapUv:Ze&&x(f.metalnessMap.channel),roughnessMapUv:Tt&&x(f.roughnessMap.channel),anisotropyMapUv:ge&&x(f.anisotropyMap.channel),clearcoatMapUv:D&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:P&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&x(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&x(f.diffuseRoughnessMap.channel),iridescenceMapUv:de&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(f.sheenRoughnessMap.channel),specularMapUv:Ce&&x(f.specularMap.channel),specularColorMapUv:tt&&x(f.specularColorMap.channel),specularIntensityMapUv:At&&x(f.specularIntensityMap.channel),transmissionMapUv:K&&x(f.transmissionMap.channel),thicknessMapUv:Le&&x(f.thicknessMap.channel),alphaMapUv:nt&&x(f.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ke||Lt),vertexNormals:!!X.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!X.attributes.uv&&(ue||nt),fog:!!U,useFog:f.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||X.attributes.normal===void 0&&ke===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:k,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ce,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:ue&&f.map.isVideoTexture===!0&&In.getTransfer(f.map.colorSpace)===Qn,decodeVideoTextureEmissive:je&&f.emissiveMap.isVideoTexture===!0&&In.getTransfer(f.emissiveMap.colorSpace)===Qn,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===qr,flipSided:f.side===ts,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Dt&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&f.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return St.vertexUv1s=a.has(1),St.vertexUv2s=a.has(2),St.vertexUv3s=a.has(3),a.clear(),St}function E(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let T in f.defines)y.push(T),y.push(f.defines[T]);return f.isRawShaderMaterial===!1&&(p(y,f),h(y,f)),y.push(f.customProgramCacheKey),y.join()}function p(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function h(f,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function b(f){let y=d[f.type],T;if(y){let I=Jr[y];T=dx.clone(I.uniforms)}else T=f.uniforms;return T}function M(f,y){let T=g.get(y);return T!==void 0?++T.usedTimes:(T=new lw(n,y,f,s),u.push(T),g.set(y,T)),T}function w(f){if(--f.usedTimes===0){let y=u.indexOf(f);u[y]=u[u.length-1],u.pop(),g.delete(f.cacheKey),f.destroy()}}function R(f){l.remove(f)}function v(){l.dispose()}return{getParameters:_,getProgramCacheKey:E,getUniforms:b,acquireProgram:M,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:v}}function fw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,a){n.get(o)[l]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function dw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Dx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let x=0;return d.isInstancedMesh&&(x+=2),d.isSkinnedMesh&&(x+=1),x}function l(d,x,_,E,p,h){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:x,material:_,materialVariant:o(d),groupOrder:E,renderOrder:d.renderOrder,z:p,group:h},n[e]=b):(b.id=d.id,b.object=d,b.geometry=x,b.material=_,b.materialVariant=o(d),b.groupOrder=E,b.renderOrder=d.renderOrder,b.z=p,b.group=h),e++,b}function a(d,x,_,E,p,h,b){b.reversedDepth===!0&&(p=-p);let M=l(d,x,_,E,p,h);_.transmission>0?i.push(M):_.transparent===!0?s.push(M):t.push(M)}function u(d,x,_,E,p,h){let b=l(d,x,_,E,p,h);_.transmission>0?i.unshift(b):_.transparent===!0?s.unshift(b):t.unshift(b)}function g(d,x){t.length>1&&t.sort(d||dw),i.length>1&&i.sort(x||Dx),s.length>1&&s.sort(x||Dx)}function m(){for(let d=e,x=n.length;d<x;d++){let _=n[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:u,finish:m,sort:g}}function pw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Nx,n.set(i,[o])):s>=r.length?(o=new Nx,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function mw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new he,color:new Wn};break;case"SpotLight":t={position:new he,direction:new he,color:new Wn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new he,color:new Wn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new he,skyColor:new Wn,groundColor:new Wn};break;case"RectAreaLight":t={color:new Wn,position:new he,halfWidth:new he,halfHeight:new he};break}return n[e.id]=t,t}}}function gw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yn,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var xw=0;function yw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vw(n){let e=new mw,t=gw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new he,r=new vn,o=new vn;function l(u){let g=0,m=0,d=0,x=0,_=0,E=0,p=0,h=0,b=0,M=0,w=0,R=0,v=0,f=0,y=0,T=0;u.sort(yw);for(let L=0,V=u.length;L<V;L++){let U=u[L],X=U.color,B=U.intensity,H=U.distance,C=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Xo?C=U.shadow.map.texture:C=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)g+=X.r*B,m+=X.g*B,d+=X.b*B;else if(U.isSunLight){let Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let z=U.shadow,F=t.get(U);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[_]=F,i.sunShadowMap[_]=C;let Z=z.getViewportCount();for(let ce=0;ce<Z;ce++)i.sunShadowMatrix[E+ce]=z.getMatrix(ce),i.sunShadowCascade[E+ce]=z._cascadeData[ce];E+=Z,_++}i.sun[x]=Y,x++}else if(U.isDirectionalLight){let Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let z=U.shadow,F=t.get(U);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=C,i.directionalShadowMatrix[p]=U.shadow.matrix,R++}i.directional[p]=Y,p++}else if(U.isSpotLight){let Y=e.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(X).multiplyScalar(B),Y.distance=H,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,i.spot[b]=Y;let z=U.shadow;if(U.map&&(i.spotLightMap[y]=U.map,y++,z.updateMatrices(U),U.castShadow&&T++),i.spotLightMatrix[b]=z.matrix,U.castShadow){let F=t.get(U);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.spotShadow[b]=F,i.spotShadowMap[b]=C,f++}b++}else if(U.isRectAreaLight){let Y=e.get(U);Y.color.copy(X).multiplyScalar(B),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),i.rectArea[M]=Y,M++}else if(U.isPointLight){let Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){let z=U.shadow,F=t.get(U);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,F.shadowCameraNear=z.camera.near,F.shadowCameraFar=z.camera.far,i.pointShadow[h]=F,i.pointShadowMap[h]=C,i.pointShadowMatrix[h]=U.shadow.matrix,v++}i.point[h]=Y,h++}else if(U.isHemisphereLight){let Y=e.get(U);Y.skyColor.copy(U.color).multiplyScalar(B),Y.groundColor.copy(U.groundColor).multiplyScalar(B),i.hemi[w]=Y,w++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=m,i.ambient[2]=d;let I=i.hash;(I.sunLength!==x||I.directionalLength!==p||I.pointLength!==h||I.spotLength!==b||I.rectAreaLength!==M||I.hemiLength!==w||I.numSunShadows!==_||I.numDirectionalShadows!==R||I.numPointShadows!==v||I.numSpotShadows!==f||I.numSpotMaps!==y)&&(i.sun.length=x,i.directional.length=p,i.spot.length=b,i.rectArea.length=M,i.point.length=h,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,I.sunLength=x,I.directionalLength=p,I.pointLength=h,I.spotLength=b,I.rectAreaLength=M,I.hemiLength=w,I.numSunShadows=_,I.numDirectionalShadows=R,I.numPointShadows=v,I.numSpotShadows=f,I.numSpotMaps=y,i.version=xw++)}function a(u,g){let m=0,d=0,x=0,_=0,E=0,p=0,h=g.matrixWorldInverse;for(let b=0,M=u.length;b<M;b++){let w=u[b];if(w.isSunLight){let R=i.sun[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(h),m++}else if(w.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),d++}else if(w.isSpotLight){let R=i.spot[_];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(h),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),_++}else if(w.isRectAreaLight){let R=i.rectArea[E];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(h),o.identity(),r.copy(w.matrixWorld),r.premultiply(h),o.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),E++}else if(w.isPointLight){let R=i.point[x];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(h),x++}else if(w.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(h),p++}}}return{setup:l,setupView:a,state:i}}function Ux(n){let e=new vw(n),t=[],i=[],s=[];function r(m){g.camera=m,t.length=0,i.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):t.push(m)}function l(m){i.push(m)}function a(){e.setup(t),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function u(m){e.setupView(t,m)}let g={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:g,setupLights:a,setupLightsView:u,pushLight:o,pushShadow:l}}function _w(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new Ux(n),e.set(s,[l])):r>=o.length?(l=new Ux(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var bw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sw=`uniform sampler2D shadow_pass;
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
}`,Mw=[new he(1,0,0),new he(-1,0,0),new he(0,1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1)],ww=[new he(0,-1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1),new he(0,-1,0),new he(0,-1,0)],Fx=new vn,Mu=new he,am=new he;function Ew(n,e,t){let i=new Na,s=new yn,r=new yn,o=new ai,l=new Mf,a=new wf,u={},g=t.maxTextureSize,m={[Go]:ts,[ts]:Go,[qr]:qr},d=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yn},radius:{value:4}},vertexShader:bw,fragmentShader:Sw}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let _=new Ei;_.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new dt(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let h=this.type;this.render=function(v,f,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===U1&&(cn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fu);let T=n.getRenderTarget(),I=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Ua),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let U=h!==this.type;U&&f.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(B=>B.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,B=v.length;X<B;X++){let H=v[X],C=H.shadow;if(C===void 0){cn("WebGLShadowMap:",H,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let Y=C.getFrameExtents();s.multiply(Y),r.copy(C.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/Y.x),s.x=r.x*Y.x,C.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/Y.y),s.y=r.y*Y.y,C.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(C.camera._reversedDepth=z,C.map===null||U===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===tc){if(H.isPointLight){cn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new Ms(s.x,s.y,{format:Xo,type:Rr,minFilter:wi,magFilter:wi,generateMipmaps:!1}),C.map.texture.name=H.name+".shadowMap",C.map.depthTexture=new xo(s.x,s.y,Zs),C.map.depthTexture.name=H.name+".shadowMapDepth",C.map.depthTexture.format=Vr,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=fi,C.map.depthTexture.magFilter=fi}else H.isPointLight?(C.map=new Eu(s.x),C.map.depthTexture=new iu(s.x,Ar)):(C.map=new Ms(s.x,s.y),C.map.depthTexture=new xo(s.x,s.y,Ar)),C.map.depthTexture.name=H.name+".shadowMap",C.map.depthTexture.format=Vr,this.type===fu?(C.map.depthTexture.compareFunction=z?X0:q0,C.map.depthTexture.minFilter=wi,C.map.depthTexture.magFilter=wi):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=fi,C.map.depthTexture.magFilter=fi);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);let F=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();H.isPointLight!==!0&&C.updateMatrices(H,y);let Z=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:y.layers;for(let ce=0;ce<F;ce++){let j=C.getCamera(ce);if(H.isPointLight){let $=C.camera,pe=C.matrix,xe=H.distance||$.far;xe!==$.far&&($.far=xe,$.updateProjectionMatrix()),Mu.setFromMatrixPosition(H.matrixWorld),$.position.copy(Mu),am.copy($.position),am.add(Mw[ce]),$.up.copy(ww[ce]),$.lookAt(am),$.updateMatrixWorld(),pe.makeTranslation(-Mu.x,-Mu.y,-Mu.z),Fx.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),C._frustum.setFromProjectionMatrix(Fx,$.coordinateSystem,$.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)n.setRenderTarget(C.map,ce),n.clear();else{ce===0&&(n.setRenderTarget(C.map),n.clear());let $=C.getViewport(ce);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),V.viewport(o)}i=C.getFrustum(ce),w(f,y,j,H,Z,this.type)}C.isPointLightShadow!==!0&&this.type===tc&&b(C,y),C.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(T,I,L)};function b(v,f){let y=e.update(E);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,x.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),v.mapPass===null?v.mapPass=new Ms(s.x,s.y,{format:Xo,type:Rr}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(f,null,y,d,E,null),x.uniforms.shadow_pass.value=v.mapPass.texture,x.uniforms.resolution.value.set(v.map.width,v.map.height),x.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(f,null,y,x,E,null)}function M(v,f,y,T){let I=null,L=y.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)I=L;else if(I=y.isPointLight===!0?a:l,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let V=I.uuid,U=f.uuid,X=u[V];X===void 0&&(X={},u[V]=X);let B=X[U];B===void 0&&(B=I.clone(),X[U]=B,f.addEventListener("dispose",R)),I=B}if(I.visible=f.visible,I.wireframe=f.wireframe,T===tc?I.side=f.shadowSide!==null?f.shadowSide:f.side:I.side=f.shadowSide!==null?f.shadowSide:m[f.side],I.alphaMap=f.alphaMap,I.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,I.map=f.map,I.clipShadows=f.clipShadows,I.clippingPlanes=f.clippingPlanes,I.clipIntersection=f.clipIntersection,I.displacementMap=f.displacementMap,I.displacementScale=f.displacementScale,I.displacementBias=f.displacementBias,I.wireframeLinewidth=f.wireframeLinewidth,I.linewidth=f.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let V=n.properties.get(I);V.light=y}return I}function w(v,f,y,T,I,L){if(v.visible===!1)return;if(v.layers.test(I)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&L===tc)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,v.matrixWorld);let X=e.update(v),B=v.material;if(Array.isArray(B)){let H=X.groups;for(let C=0,Y=H.length;C<Y;C++){let z=H[C],F=B[z.materialIndex];if(F&&F.visible){let Z=M(v,F,T,L);v.onBeforeShadow(n,v,f,y,X,Z,z),n.renderBufferDirect(y,null,X,Z,v,z),v.onAfterShadow(n,v,f,y,X,Z,z)}}}else if(B.visible){let H=M(v,B,T,L);v.onBeforeShadow(n,v,f,y,X,H,null),n.renderBufferDirect(y,null,X,H,v,null),v.onAfterShadow(n,v,f,y,X,H,null)}}let U=v.children;for(let X=0,B=U.length;X<B;X++)w(U[X],f,y,T,I,L)}function R(v){v.target.removeEventListener("dispose",R);for(let y in u){let T=u[y],I=v.target.uuid;I in T&&(T[I].dispose(),delete T[I])}}}function Tw(n,e){function t(){let K=!1,Le=new ai,Ge=null,nt=new ai(0,0,0,0);return{setMask:function(pt){Ge!==pt&&!K&&(n.colorMask(pt,pt,pt,pt),Ge=pt)},setLocked:function(pt){K=pt},setClear:function(pt,st,Dt,Xe,Zt){Zt===!0&&(pt*=Xe,st*=Xe,Dt*=Xe),Le.set(pt,st,Dt,Xe),nt.equals(Le)===!1&&(n.clearColor(pt,st,Dt,Xe),nt.copy(Le))},reset:function(){K=!1,Ge=null,nt.set(-1,0,0,0)}}}function i(){let K=!1,Le=!1,Ge=null,nt=null,pt=null;return{setReversed:function(st){if(Le!==st){let Dt=e.get("EXT_clip_control");st?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Le=st;let Xe=pt;pt=null,this.setClear(Xe)}},getReversed:function(){return Le},setTest:function(st){st?k(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(st){Ge!==st&&!K&&(n.depthMask(st),Ge=st)},setFunc:function(st){if(Le&&(st=hx[st]),nt!==st){switch(st){case rf:n.depthFunc(n.NEVER);break;case of:n.depthFunc(n.ALWAYS);break;case af:n.depthFunc(n.LESS);break;case Yl:n.depthFunc(n.LEQUAL);break;case lf:n.depthFunc(n.EQUAL);break;case cf:n.depthFunc(n.GEQUAL);break;case uf:n.depthFunc(n.GREATER);break;case hf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=st}},setLocked:function(st){K=st},setClear:function(st){pt!==st&&(pt=st,Le&&(st=1-st),n.clearDepth(st))},reset:function(){K=!1,Ge=null,nt=null,pt=null,Le=!1}}}function s(){let K=!1,Le=null,Ge=null,nt=null,pt=null,st=null,Dt=null,Xe=null,Zt=null;return{setTest:function(St){K||(St?k(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(St){Le!==St&&!K&&(n.stencilMask(St),Le=St)},setFunc:function(St,Be,ie){(Ge!==St||nt!==Be||pt!==ie)&&(n.stencilFunc(St,Be,ie),Ge=St,nt=Be,pt=ie)},setOp:function(St,Be,ie){(st!==St||Dt!==Be||Xe!==ie)&&(n.stencilOp(St,Be,ie),st=St,Dt=Be,Xe=ie)},setLocked:function(St){K=St},setClear:function(St){Zt!==St&&(n.clearStencil(St),Zt=St)},reset:function(){K=!1,Le=null,Ge=null,nt=null,pt=null,st=null,Dt=null,Xe=null,Zt=null}}}let r=new t,o=new i,l=new s,a={},u=new WeakMap,g={},m={},d={},x=new WeakMap,_=[],E=null,p=!1,h=null,b=null,M=null,w=null,R=null,v=null,f=null,y=new Wn(0,0,0),T=0,I=!1,L=null,V=null,U=null,X=null,B=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,Y=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),C=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),C=Y>=2);let F=null,Z={},ce=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),$=new ai().fromArray(ce),pe=new ai().fromArray(j);function xe(K,Le,Ge,nt){let pt=new Uint8Array(4),st=n.createTexture();n.bindTexture(K,st),n.texParameteri(K,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(K,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<Ge;Dt++)K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?n.texImage3D(Le,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(Le+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return st}let Re={};Re[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),k(n.DEPTH_TEST),o.setFunc(Yl),ke(!1),Ae(S0),k(n.CULL_FACE),De(Ua);function k(K){g[K]!==!0&&(n.enable(K),g[K]=!0)}function re(K){g[K]!==!1&&(n.disable(K),g[K]=!1)}function fe(K,Le){return K===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Le&&d[n.READ_FRAMEBUFFER]===Le?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Le),d[n.DRAW_FRAMEBUFFER]=Le,d[n.READ_FRAMEBUFFER]=Le,!0):d[K]===Le?!1:(n.bindFramebuffer(K,Le),d[K]=Le,!0)}function ue(K){return K===n.FRAMEBUFFER&&(K=n.DRAW_FRAMEBUFFER),d[K]||null}function be(K,Le){let Ge=_,nt=!1;if(K){Ge=x.get(Le),Ge===void 0&&(Ge=[],x.set(Le,Ge));let pt=K.textures;if(Ge.length!==pt.length||Ge[0]!==n.COLOR_ATTACHMENT0){for(let st=0,Dt=pt.length;st<Dt;st++)Ge[st]=n.COLOR_ATTACHMENT0+st;Ge.length=pt.length,nt=!0}}else Ge[0]!==n.BACK&&(Ge[0]=n.BACK,nt=!0);nt&&n.drawBuffers(Ge)}function Ee(K){return E!==K?(n.useProgram(K),E=K,!0):!1}let We={[Fa]:n.FUNC_ADD,[F1]:n.FUNC_SUBTRACT,[O1]:n.FUNC_REVERSE_SUBTRACT};We[k1]=n.MIN,We[z1]=n.MAX;let et={[du]:n.ZERO,[zf]:n.ONE,[Bf]:n.SRC_COLOR,[T0]:n.SRC_ALPHA,[q1]:n.SRC_ALPHA_SATURATE,[W1]:n.DST_COLOR,[H1]:n.DST_ALPHA,[B1]:n.ONE_MINUS_SRC_COLOR,[A0]:n.ONE_MINUS_SRC_ALPHA,[G1]:n.ONE_MINUS_DST_COLOR,[V1]:n.ONE_MINUS_DST_ALPHA,[X1]:n.CONSTANT_COLOR,[Y1]:n.ONE_MINUS_CONSTANT_COLOR,[$1]:n.CONSTANT_ALPHA,[J1]:n.ONE_MINUS_CONSTANT_ALPHA};function De(K,Le,Ge,nt,pt,st,Dt,Xe,Zt,St){if(K===Ua){p===!0&&(re(n.BLEND),p=!1);return}if(p===!1&&(k(n.BLEND),p=!0),K!==kf){if(K!==h||St!==I){if((b!==Fa||R!==Fa)&&(n.blendEquation(n.FUNC_ADD),b=Fa,R=Fa),St)switch(K){case nc:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case M0:n.blendFunc(n.ONE,n.ONE);break;case w0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case E0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ln("WebGLState: Invalid blending: ",K);break}else switch(K){case nc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case M0:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case w0:ln("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case E0:ln("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ln("WebGLState: Invalid blending: ",K);break}M=null,w=null,v=null,f=null,y.set(0,0,0),T=0,h=K,I=St}return}pt=pt||Le,st=st||Ge,Dt=Dt||nt,(Le!==b||pt!==R)&&(n.blendEquationSeparate(We[Le],We[pt]),b=Le,R=pt),(Ge!==M||nt!==w||st!==v||Dt!==f)&&(n.blendFuncSeparate(et[Ge],et[nt],et[st],et[Dt]),M=Ge,w=nt,v=st,f=Dt),(Xe.equals(y)===!1||Zt!==T)&&(n.blendColor(Xe.r,Xe.g,Xe.b,Zt),y.copy(Xe),T=Zt),h=K,I=!1}function Ke(K,Le){K.side===qr?re(n.CULL_FACE):k(n.CULL_FACE);let Ge=K.side===ts;Le&&(Ge=!Ge),ke(Ge),K.blending===nc&&K.transparent===!1?De(Ua):De(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let nt=K.stencilWrite;l.setTest(nt),nt&&(l.setMask(K.stencilWriteMask),l.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),l.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Ze(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(K){L!==K&&(K?n.frontFace(n.CW):n.frontFace(n.CCW),L=K)}function Ae(K){K!==D1?(k(n.CULL_FACE),K!==V&&(K===S0?n.cullFace(n.BACK):K===N1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),V=K}function je(K){K!==U&&(C&&n.lineWidth(K),U=K)}function Ze(K,Le,Ge){K?(k(n.POLYGON_OFFSET_FILL),(X!==Le||B!==Ge)&&(X=Le,B=Ge,o.getReversed()&&(Le=-Le,Ge=-Ge),n.polygonOffset(Le,Ge))):re(n.POLYGON_OFFSET_FILL)}function Tt(K){K?k(n.SCISSOR_TEST):re(n.SCISSOR_TEST)}function Lt(K){K===void 0&&(K=n.TEXTURE0+H-1),F!==K&&(n.activeTexture(K),F=K)}function c(K,Le,Ge){Ge===void 0&&(F===null?Ge=n.TEXTURE0+H-1:Ge=F);let nt=Z[Ge];nt===void 0&&(nt={type:void 0,texture:void 0},Z[Ge]=nt),(nt.type!==K||nt.texture!==Le)&&(F!==Ge&&(n.activeTexture(Ge),F=Ge),n.bindTexture(K,Le||Re[K]),nt.type=K,nt.texture=Le)}function qt(){let K=Z[F];K!==void 0&&K.type!==void 0&&(n.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function vt(){try{n.compressedTexImage2D(...arguments)}catch(K){ln("WebGLState:",K)}}function Mt(){try{n.compressedTexImage3D(...arguments)}catch(K){ln("WebGLState:",K)}}function ye(){try{n.texSubImage2D(...arguments)}catch(K){ln("WebGLState:",K)}}function Ie(){try{n.texSubImage3D(...arguments)}catch(K){ln("WebGLState:",K)}}function we(){try{n.compressedTexSubImage2D(...arguments)}catch(K){ln("WebGLState:",K)}}function ge(){try{n.compressedTexSubImage3D(...arguments)}catch(K){ln("WebGLState:",K)}}function D(){try{n.texStorage2D(...arguments)}catch(K){ln("WebGLState:",K)}}function P(){try{n.texStorage3D(...arguments)}catch(K){ln("WebGLState:",K)}}function O(){try{n.texImage2D(...arguments)}catch(K){ln("WebGLState:",K)}}function oe(){try{n.texImage3D(...arguments)}catch(K){ln("WebGLState:",K)}}function de(K){return m[K]!==void 0?m[K]:n.getParameter(K)}function ze(K,Le){m[K]!==Le&&(n.pixelStorei(K,Le),m[K]=Le)}function $e(K){$.equals(K)===!1&&(n.scissor(K.x,K.y,K.z,K.w),$.copy(K))}function ve(K){pe.equals(K)===!1&&(n.viewport(K.x,K.y,K.z,K.w),pe.copy(K))}function Ce(K,Le){let Ge=u.get(Le);Ge===void 0&&(Ge=new WeakMap,u.set(Le,Ge));let nt=Ge.get(K);nt===void 0&&(nt=n.getUniformBlockIndex(Le,K.name),n.uniformBlockBinding(Le,nt,nt),Ge.set(K,nt))}function tt(K,Le,Ge){let pt=u.get(Le).get(K);a[pt]!==Ge&&(n.bindBufferBase(n.UNIFORM_BUFFER,pt,Ge),a[pt]=Ge)}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),g={},m={},F=null,Z={},d={},a={},x=new WeakMap,_=[],E=null,p=!1,h=null,b=null,M=null,w=null,R=null,v=null,f=null,y=new Wn(0,0,0),T=0,I=!1,L=null,V=null,U=null,X=null,B=null,$.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:k,disable:re,bindFramebuffer:fe,getBoundFramebuffer:ue,drawBuffers:be,useProgram:Ee,setBlending:De,setMaterial:Ke,setFlipSided:ke,setCullFace:Ae,setLineWidth:je,setPolygonOffset:Ze,setScissorTest:Tt,activeTexture:Lt,bindTexture:c,unbindTexture:qt,compressedTexImage2D:vt,compressedTexImage3D:Mt,texImage2D:O,texImage3D:oe,pixelStorei:ze,getParameter:de,updateUBOMapping:Ce,uniformBlockBinding:tt,texStorage2D:D,texStorage3D:P,texSubImage2D:ye,texSubImage3D:Ie,compressedTexSubImage2D:we,compressedTexSubImage3D:ge,scissor:$e,viewport:ve,reset:At}}function Aw(n,e,t,i,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new yn,g=new WeakMap,m=new Set,d,x=new WeakMap,_=new Set,E=new FinalizationRegistry(D=>_.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(D,P){return p?new OffscreenCanvas(D,P):$l("canvas")}function b(D,P,O){let oe=1,de=ge(D);if((de.width>O||de.height>O)&&(oe=O/Math.max(de.width,de.height)),oe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ze=Math.floor(oe*de.width),$e=Math.floor(oe*de.height);d===void 0&&(d=h(ze,$e));let ve=P?h(ze,$e):d;return ve.width=ze,ve.height=$e,ve.getContext("2d").drawImage(D,0,0,ze,$e),cn("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ze+"x"+$e+")."),ve}else return"data"in D&&cn("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function M(D){return D.type===Zs&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function w(D){n.generateMipmap(D)}function R(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(D,P,O,oe,de,ze=!1){if(D!==null){if(n[D]!==void 0)return n[D];cn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let $e;oe&&($e=e.get("EXT_texture_norm16"),$e||cn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=P;if(P===n.RED&&(O===n.FLOAT&&(ve=n.R32F),O===n.HALF_FLOAT&&(ve=n.R16F),O===n.UNSIGNED_BYTE&&(ve=n.R8),O===n.UNSIGNED_SHORT&&$e&&(ve=$e.R16_EXT),O===n.SHORT&&$e&&(ve=$e.R16_SNORM_EXT)),P===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(ve=n.R8UI),O===n.UNSIGNED_SHORT&&(ve=n.R16UI),O===n.UNSIGNED_INT&&(ve=n.R32UI),O===n.BYTE&&(ve=n.R8I),O===n.SHORT&&(ve=n.R16I),O===n.INT&&(ve=n.R32I)),P===n.RG&&(O===n.FLOAT&&(ve=n.RG32F),O===n.HALF_FLOAT&&(ve=n.RG16F),O===n.UNSIGNED_BYTE&&(ve=n.RG8),O===n.UNSIGNED_SHORT&&$e&&(ve=$e.RG16_EXT),O===n.SHORT&&$e&&(ve=$e.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(ve=n.RG8UI),O===n.UNSIGNED_SHORT&&(ve=n.RG16UI),O===n.UNSIGNED_INT&&(ve=n.RG32UI),O===n.BYTE&&(ve=n.RG8I),O===n.SHORT&&(ve=n.RG16I),O===n.INT&&(ve=n.RG32I)),P===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(ve=n.RGB8UI),O===n.UNSIGNED_SHORT&&(ve=n.RGB16UI),O===n.UNSIGNED_INT&&(ve=n.RGB32UI),O===n.BYTE&&(ve=n.RGB8I),O===n.SHORT&&(ve=n.RGB16I),O===n.INT&&(ve=n.RGB32I)),P===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(ve=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(ve=n.RGBA16UI),O===n.UNSIGNED_INT&&(ve=n.RGBA32UI),O===n.BYTE&&(ve=n.RGBA8I),O===n.SHORT&&(ve=n.RGBA16I),O===n.INT&&(ve=n.RGBA32I)),P===n.RGB&&(O===n.UNSIGNED_SHORT&&$e&&(ve=$e.RGB16_EXT),O===n.SHORT&&$e&&(ve=$e.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(ve=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(ve=n.R11F_G11F_B10F)),P===n.RGBA){let Ce=ze?Jc:In.getTransfer(de);O===n.FLOAT&&(ve=n.RGBA32F),O===n.HALF_FLOAT&&(ve=n.RGBA16F),O===n.UNSIGNED_BYTE&&(ve=Ce===Qn?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&$e&&(ve=$e.RGBA16_EXT),O===n.SHORT&&$e&&(ve=$e.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(ve=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(ve=n.RGB5_A1)}return(ve===n.R16F||ve===n.R32F||ve===n.RG16F||ve===n.RG32F||ve===n.RGBA16F||ve===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function f(D,P){let O;return D?P===null||P===Ar||P===Oa?O=n.DEPTH24_STENCIL8:P===Zs?O=n.DEPTH32F_STENCIL8:P===ic&&(O=n.DEPTH24_STENCIL8,cn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ar||P===Oa?O=n.DEPTH_COMPONENT24:P===Zs?O=n.DEPTH_COMPONENT32F:P===ic&&(O=n.DEPTH_COMPONENT16),O}function y(D,P){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==fi&&D.minFilter!==wi?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function T(D){let P=new WeakRef(D);i.get(D).__ref=P,_.add(P),E.register(D,P,P)}function I(D){let P=i.get(D).__ref;P!==void 0&&(_.delete(P),E.unregister(P))}function L(D){U(D.target)}function V(D){X(D.target)}function U(D){D.removeEventListener("dispose",L),I(D),H(D),D.isVideoTexture&&g.delete(D),D.isHTMLTexture&&m.delete(D)}function X(D){D.removeEventListener("dispose",V),I(D),Y(D)}function B(){for(let D of _){let P=D.deref();P!==void 0&&(P.isRenderTarget===!0?X(P):U(P))}_.clear(),m.clear()}function H(D){let P=i.get(D);if(P.__webglInit===void 0)return;let O=D.source,oe=x.get(O);if(oe){let de=oe[P.__cacheKey];de.usedTimes--,de.usedTimes===0&&C(D),Object.keys(oe).length===0&&x.delete(O)}i.remove(D)}function C(D){let P=i.get(D);n.deleteTexture(P.__webglTexture);let O=D.source,oe=x.get(O);delete oe[P.__cacheKey],o.memory.textures--}function Y(D){let P=i.get(D);P.__depthDisposeCallback&&P.__depthDisposeCallback();let O=D.depthTexture;if(O&&O.renderTarget===D&&U(O),D.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(P.__webglFramebuffer[de]))for(let ze=0;ze<P.__webglFramebuffer[de].length;ze++)n.deleteFramebuffer(P.__webglFramebuffer[de][ze]);else n.deleteFramebuffer(P.__webglFramebuffer[de]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[de])}else{if(Array.isArray(P.__webglFramebuffer))for(let de=0;de<P.__webglFramebuffer.length;de++)n.deleteFramebuffer(P.__webglFramebuffer[de]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let de=0;de<P.__webglColorRenderbuffer.length;de++)P.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[de]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let oe=D.textures;for(let de=0,ze=oe.length;de<ze;de++){let $e=i.get(oe[de]);$e.__webglTexture&&(n.deleteTexture($e.__webglTexture),o.memory.textures--),i.remove(oe[de])}i.remove(D)}let z=0;function F(){z=0}function Z(){return z}function ce(D){z=D}function j(){let D=z;return D>=s.maxTextures&&cn("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,D}function $(D){let P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.mipmapsAutoUpdate),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function pe(D,P){let O=i.get(D);if(D.isVideoTexture&&Ie(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&O.__version!==D.version){let oe=D.image;if(oe===null)cn("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)cn("WebGLRenderer: Texture marked for update but image is incomplete");else{De(O,D,P);return}}else D.isExternalTexture&&(O.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+P)}function xe(D,P){let O=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&O.__version!==D.version){De(O,D,P);return}else D.isExternalTexture&&(O.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+P)}function Re(D,P){let O=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&O.__version!==D.version){De(O,D,P);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+P)}function k(D,P){let O=i.get(D);if(D.version>0&&O.__version!==D.version){Ke(O,D,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+P)}let re={[zo]:n.REPEAT,[Br]:n.CLAMP_TO_EDGE,[ff]:n.MIRRORED_REPEAT},fe={[fi]:n.NEAREST,[Hf]:n.NEAREST_MIPMAP_NEAREST,[O0]:n.NEAREST_MIPMAP_LINEAR,[wi]:n.LINEAR,[j1]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},ue={[nx]:n.NEVER,[Y0]:n.ALWAYS,[ix]:n.LESS,[q0]:n.LEQUAL,[sx]:n.EQUAL,[X0]:n.GEQUAL,[rx]:n.GREATER,[ox]:n.NOTEQUAL};function be(D,P){let O=P.magFilter,oe=P.minFilter;if(P.type===Zs&&P.format!==Vr&&P.format!==Yr&&e.has("OES_texture_float_linear")===!1&&((O!==fi||oe!==fi&&oe!==Hf)&&Hr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=fi,oe=oe!==fi&&oe!==wi&&P.mipmaps.length>0?Hf:fi),n.texParameteri(D,n.TEXTURE_WRAP_S,re[P.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,re[P.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,re[P.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,fe[O]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,fe[oe]),P.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ue[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===fi||P.minFilter!==O0&&P.minFilter!==cr||P.type===Zs&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Ee(D,P){let O=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",L),T(P));let oe=P.source,de=x.get(oe);de===void 0&&(de={},x.set(oe,de));let ze=$(P);if(ze!==D.__cacheKey){de[ze]===void 0&&(de[ze]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),de[ze].usedTimes++;let $e=de[D.__cacheKey];$e!==void 0&&(de[D.__cacheKey].usedTimes--,$e.usedTimes===0&&C(P)),D.__cacheKey=ze,D.__webglTexture=de[ze].texture}return O}function We(D,P,O){return Math.floor(Math.floor(D/O)/P)}function et(D,P,O,oe){let ze=D.updateRanges;if(ze.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,O,oe,P.data);else{ze.sort((At,K)=>At.start-K.start);let $e=0;for(let At=1;At<ze.length;At++){let K=ze[$e],Le=ze[At],Ge=K.start+K.count,nt=We(Le.start,P.width,4),pt=We(K.start,P.width,4);Le.start<=Ge+1&&nt===pt&&We(Le.start+Le.count-1,P.width,4)===nt?K.count=Math.max(K.count,Le.start+Le.count-K.start):(++$e,ze[$e]=Le)}ze.length=$e+1;let ve=t.getParameter(n.UNPACK_ROW_LENGTH),Ce=t.getParameter(n.UNPACK_SKIP_PIXELS),tt=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let At=0,K=ze.length;At<K;At++){let Le=ze[At],Ge=Math.floor(Le.start/4),nt=Math.ceil(Le.count/4),pt=Ge%P.width,st=Math.floor(Ge/P.width),Dt=nt,Xe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),t.pixelStorei(n.UNPACK_SKIP_ROWS,st),t.texSubImage2D(n.TEXTURE_2D,0,pt,st,Dt,Xe,O,oe,P.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ve),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,tt)}}function De(D,P,O){let oe=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(oe=n.TEXTURE_3D);let de=Ee(D,P),ze=P.source;t.bindTexture(oe,D.__webglTexture,n.TEXTURE0+O);let $e=i.get(ze);if(ze.version!==$e.__version||de===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let Xe=In.getPrimaries(In.workingColorSpace),Zt=P.colorSpace===vo?null:In.getPrimaries(P.colorSpace),St=P.colorSpace===vo||Xe===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let Ce=b(P.image,!1,s.maxTextureSize);Ce=we(P,Ce);let tt=r.convert(P.format,P.colorSpace),At=r.convert(P.type),K=v(P.internalFormat,tt,At,P.normalized,P.colorSpace,P.isVideoTexture);be(oe,P);let Le,Ge=P.mipmaps,nt=P.isVideoTexture!==!0,pt=$e.__version===void 0||de===!0,st=ze.dataReady,Dt=y(P,Ce);if(P.isDepthTexture)K=f(P.format===Yr,P.type),pt&&(nt?t.texStorage2D(n.TEXTURE_2D,1,K,Ce.width,Ce.height):t.texImage2D(n.TEXTURE_2D,0,K,Ce.width,Ce.height,0,tt,At,null));else if(P.isDataTexture)if(Ge.length>0){nt&&pt&&t.texStorage2D(n.TEXTURE_2D,Dt,K,Ge[0].width,Ge[0].height);for(let Xe=0,Zt=Ge.length;Xe<Zt;Xe++)Le=Ge[Xe],nt?st&&t.texSubImage2D(n.TEXTURE_2D,Xe,0,0,Le.width,Le.height,tt,At,Le.data):t.texImage2D(n.TEXTURE_2D,Xe,K,Le.width,Le.height,0,tt,At,Le.data);P.generateMipmaps=!1}else nt?(pt&&t.texStorage2D(n.TEXTURE_2D,Dt,K,Ce.width,Ce.height),st&&et(P,Ce,tt,At)):t.texImage2D(n.TEXTURE_2D,0,K,Ce.width,Ce.height,0,tt,At,Ce.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){nt&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,K,Ge[0].width,Ge[0].height,Ce.depth);for(let Xe=0,Zt=Ge.length;Xe<Zt;Xe++)if(Le=Ge[Xe],P.format!==ws)if(tt!==null)if(nt){if(st)if(P.layerUpdates.size>0){let St=em(Le.width,Le.height,P.format,P.type);for(let Be of P.layerUpdates){let ie=Le.data.subarray(Be*St/Le.data.BYTES_PER_ELEMENT,(Be+1)*St/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Xe,0,0,Be,Le.width,Le.height,1,tt,ie)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Xe,0,0,0,Le.width,Le.height,Ce.depth,tt,Le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Xe,K,Le.width,Le.height,Ce.depth,0,Le.data,0,0);else cn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?st&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Xe,0,0,0,Le.width,Le.height,Ce.depth,tt,At,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Xe,K,Le.width,Le.height,Ce.depth,0,tt,At,Le.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{nt&&pt&&t.texStorage2D(n.TEXTURE_2D,Dt,K,Ge[0].width,Ge[0].height);for(let Xe=0,Zt=Ge.length;Xe<Zt;Xe++)Le=Ge[Xe],P.format!==ws?tt!==null?nt?st&&t.compressedTexSubImage2D(n.TEXTURE_2D,Xe,0,0,Le.width,Le.height,tt,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,Xe,K,Le.width,Le.height,0,Le.data):cn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?st&&t.texSubImage2D(n.TEXTURE_2D,Xe,0,0,Le.width,Le.height,tt,At,Le.data):t.texImage2D(n.TEXTURE_2D,Xe,K,Le.width,Le.height,0,tt,At,Le.data)}else if(P.isDataArrayTexture)if(nt){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,K,Ce.width,Ce.height,Ce.depth),st)if(P.layerUpdates.size>0){let Xe=em(Ce.width,Ce.height,P.format,P.type);for(let Zt of P.layerUpdates){let St=Ce.data.subarray(Zt*Xe/Ce.data.BYTES_PER_ELEMENT,(Zt+1)*Xe/Ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,Ce.width,Ce.height,1,tt,At,St)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ce.width,Ce.height,Ce.depth,tt,At,Ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,K,Ce.width,Ce.height,Ce.depth,0,tt,At,Ce.data);else if(P.isData3DTexture)nt?(pt&&t.texStorage3D(n.TEXTURE_3D,Dt,K,Ce.width,Ce.height,Ce.depth),st&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ce.width,Ce.height,Ce.depth,tt,At,Ce.data)):t.texImage3D(n.TEXTURE_3D,0,K,Ce.width,Ce.height,Ce.depth,0,tt,At,Ce.data);else if(P.isFramebufferTexture){if(pt)if(nt)t.texStorage2D(n.TEXTURE_2D,Dt,K,Ce.width,Ce.height);else{let Xe=Ce.width,Zt=Ce.height;for(let St=0;St<Dt;St++)t.texImage2D(n.TEXTURE_2D,St,K,Xe,Zt,0,tt,At,null),Xe>>=1,Zt>>=1}}else if(P.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Xe=n.canvas;if(Xe.getAttribute("content")!=="drawable"&&Xe.setAttribute("content","drawable"),Ce.hasAttribute("drawable")||Ce.setAttribute("drawable",""),Ce.parentNode!==Xe){Xe.appendChild(Ce),m.add(P),Xe.onpaint=ie=>{let He=ie.changedElements;for(let Te of m)He.includes(Te.image)&&(Te.needsUpdate=!0)},Xe.requestPaint();return}let Zt;try{Zt=Xe.getElementImageDefaultSize(Ce)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;Xe.requestPaint();return}let St=Math.ceil(Zt.width),Be=Math.ceil(Zt.height);if(St===0||Be===0)return;(pt||D.__width!==St||D.__height!==Be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,St,Be,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=St,D.__height=Be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Ce,{width:St,height:Be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(nt&&pt){let Xe=ge(Ge[0]);t.texStorage2D(n.TEXTURE_2D,Dt,K,Xe.width,Xe.height)}for(let Xe=0,Zt=Ge.length;Xe<Zt;Xe++)Le=Ge[Xe],nt?st&&t.texSubImage2D(n.TEXTURE_2D,Xe,0,0,tt,At,Le):t.texImage2D(n.TEXTURE_2D,Xe,K,tt,At,Le);P.generateMipmaps=!1}else if(nt){if(pt){let Xe=ge(Ce);t.texStorage2D(n.TEXTURE_2D,Dt,K,Xe.width,Xe.height)}st&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,tt,At,Ce)}else t.texImage2D(n.TEXTURE_2D,0,K,tt,At,Ce);M(P)&&P.mipmapsAutoUpdate===!0&&w(oe),$e.__version=ze.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function Ke(D,P,O){if(P.image.length!==6)return;let oe=Ee(D,P),de=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+O);let ze=i.get(de);if(de.version!==ze.__version||oe===!0){t.activeTexture(n.TEXTURE0+O);let $e=In.getPrimaries(In.workingColorSpace),ve=P.colorSpace===vo?null:In.getPrimaries(P.colorSpace),Ce=P.colorSpace===vo||$e===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let tt=P.isCompressedTexture||P.image[0].isCompressedTexture,At=P.image[0]&&P.image[0].isDataTexture,K=[];for(let Be=0;Be<6;Be++)!tt&&!At?K[Be]=b(P.image[Be],!0,s.maxCubemapSize):K[Be]=At?P.image[Be].image:P.image[Be],K[Be]=we(P,K[Be]);let Le=K[0],Ge=r.convert(P.format,P.colorSpace),nt=r.convert(P.type),pt=v(P.internalFormat,Ge,nt,P.normalized,P.colorSpace),st=P.isVideoTexture!==!0,Dt=ze.__version===void 0||oe===!0,Xe=de.dataReady,Zt=y(P,Le);be(n.TEXTURE_CUBE_MAP,P);let St;if(P.isDepthTexture){if(pt=f(P.format===Yr,P.type),Dt)if(st)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pt,Le.width,Le.height);else for(let Be=0;Be<6;Be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,pt,Le.width,Le.height,0,Ge,nt,null)}else if(tt){st&&Dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,pt,Le.width,Le.height);for(let Be=0;Be<6;Be++){St=K[Be].mipmaps;for(let ie=0;ie<St.length;ie++){let He=St[ie];P.format!==ws?Ge!==null?st?Xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ie,0,0,He.width,He.height,Ge,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ie,pt,He.width,He.height,0,He.data):cn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ie,0,0,He.width,He.height,Ge,nt,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ie,pt,He.width,He.height,0,Ge,nt,He.data)}}}else{if(St=P.mipmaps,st&&Dt){St.length>0&&Zt++;let Be=ge(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,pt,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(At){st?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,K[Be].width,K[Be].height,Ge,nt,K[Be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,pt,K[Be].width,K[Be].height,0,Ge,nt,K[Be].data);for(let ie=0;ie<St.length;ie++){let Te=St[ie].image[Be].image;st?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ie+1,0,0,Te.width,Te.height,Ge,nt,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ie+1,pt,Te.width,Te.height,0,Ge,nt,Te.data)}}else{st?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ge,nt,K[Be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,pt,Ge,nt,K[Be]);for(let ie=0;ie<St.length;ie++){let He=St[ie];st?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ie+1,0,0,Ge,nt,He.image[Be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ie+1,pt,Ge,nt,He.image[Be])}}}M(P)&&P.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ze.__version=de.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function ke(D,P,O,oe,de,ze){let $e=r.convert(O.format,O.colorSpace),ve=r.convert(O.type),Ce=v(O.internalFormat,$e,ve,O.normalized,O.colorSpace),tt=i.get(P),At=i.get(O);if(At.__renderTarget=P,!tt.__hasExternalTextures){let K=Math.max(1,P.width>>ze),Le=Math.max(1,P.height>>ze);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,ze,Ce,K,Le,P.depth,0,$e,ve,null):t.texImage2D(de,ze,Ce,K,Le,0,$e,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),ye(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,de,At.__webglTexture,0,Mt(P)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,de,At.__webglTexture,ze),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(D,P,O){if(n.bindRenderbuffer(n.RENDERBUFFER,D),P.depthBuffer){let oe=P.depthTexture,de=oe&&oe.isDepthTexture?oe.type:null,ze=f(P.stencilBuffer,de),$e=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(P),ze,P.width,P.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(P),ze,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ze,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$e,n.RENDERBUFFER,D)}else{let oe=P.textures;for(let de=0;de<oe.length;de++){let ze=oe[de],$e=r.convert(ze.format,ze.colorSpace),ve=r.convert(ze.type),Ce=v(ze.internalFormat,$e,ve,ze.normalized,ze.colorSpace);ye(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(P),Ce,P.width,P.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(P),Ce,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(D,P,O){let oe=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=i.get(P.depthTexture);de.__renderTarget=P;let ze=oe?P.depthTexture.image[0]:P.depthTexture.image;(!de.__webglTexture||ze.width!==P.width||ze.height!==P.height)&&(ze.width=P.width,ze.height=P.height,P.depthTexture.needsUpdate=!0),oe?k(P.depthTexture,0):pe(P.depthTexture,0);let $e=de.__webglTexture,ve=Mt(P),Ce=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,tt=P.depthTexture.format===Yr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===Vr)ye(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,Ce,$e,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,tt,Ce,$e,0);else if(P.depthTexture.format===Yr)ye(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,Ce,$e,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,tt,Ce,$e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(D){let P=i.get(D),O=D.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==D.depthTexture){let oe=D.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),oe){let de=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,oe.removeEventListener("dispose",de)};oe.addEventListener("dispose",de),P.__depthDisposeCallback=de}P.__boundDepthTexture=oe}if(D.depthTexture&&!P.__autoAllocateDepthBuffer)if(O)for(let oe=0;oe<6;oe++)je(P.__webglFramebuffer[oe],D,oe);else D.texture.mipmaps.length>0?je(P.__webglFramebuffer[0],D,0):je(P.__webglFramebuffer,D,0);else if(O){P.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[oe]),P.__webglDepthbuffer[oe]===void 0)P.__webglDepthbuffer[oe]=n.createRenderbuffer(),Ae(P.__webglDepthbuffer[oe],D,!1);else{let de=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=P.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ze),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ze)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),Ae(P.__webglDepthbuffer,D,!1);else{let de=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ze),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ze)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(D,P,O){let oe=i.get(D);P!==void 0&&ke(oe.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ze(D)}function Lt(D){let P=D.texture,O=i.get(D),oe=i.get(P);D.addEventListener("dispose",V),T(D);let de=D.textures,ze=D.isWebGLCubeRenderTarget===!0,$e=de.length>1;if($e||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=P.version,o.memory.textures++),ze){O.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(P.mipmaps.length>0){O.__webglFramebuffer[ve]=[];for(let Ce=0;Ce<P.mipmaps.length;Ce++)O.__webglFramebuffer[ve][Ce]=n.createFramebuffer()}else O.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(P.mipmaps.length>0){O.__webglFramebuffer=[];for(let ve=0;ve<P.mipmaps.length;ve++)O.__webglFramebuffer[ve]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if($e)for(let ve=0,Ce=de.length;ve<Ce;ve++){let tt=i.get(de[ve]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&ye(D)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ve=0;ve<de.length;ve++){let Ce=de[ve];O.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ve]);let tt=r.convert(Ce.format,Ce.colorSpace),At=r.convert(Ce.type),K=v(Ce.internalFormat,tt,At,Ce.normalized,Ce.colorSpace,D.isXRRenderTarget===!0),Le=Mt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,K,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,O.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Ae(O.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ze){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),be(n.TEXTURE_CUBE_MAP,P);for(let ve=0;ve<6;ve++)if(P.mipmaps.length>0)for(let Ce=0;Ce<P.mipmaps.length;Ce++)ke(O.__webglFramebuffer[ve][Ce],D,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ce);else ke(O.__webglFramebuffer[ve],D,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);M(P)?w(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if($e){for(let ve=0,Ce=de.length;ve<Ce;ve++){let tt=de[ve],At=i.get(tt),K=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,At.__webglTexture),be(K,tt),ke(O.__webglFramebuffer,D,tt,n.COLOR_ATTACHMENT0+ve,K,0),M(tt)&&w(K)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ve=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,oe.__webglTexture),be(ve,P),P.mipmaps.length>0)for(let Ce=0;Ce<P.mipmaps.length;Ce++)ke(O.__webglFramebuffer[Ce],D,P,n.COLOR_ATTACHMENT0,ve,Ce);else ke(O.__webglFramebuffer,D,P,n.COLOR_ATTACHMENT0,ve,0);M(P)?w(ve):P.mipmaps.length>0&&n.texParameteri(ve,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Ze(D)}function c(D){let P=D.textures;for(let O=0,oe=P.length;O<oe;O++){let de=P[O];if(M(de)&&de.mipmapsAutoUpdate===!0){let ze=R(D),$e=i.get(de).__webglTexture;t.bindTexture(ze,$e),w(ze),t.unbindTexture()}}}let qt=[];function vt(D){if(D.samples>0){if(ye(D)===!1){let P=D.textures,O=D.width,oe=D.height,de=n.COLOR_BUFFER_BIT,ze=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$e=i.get(D),ve=P.length>1;if(ve)for(let tt=0;tt<P.length;tt++)t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let tt=0;tt<P.length;tt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$e.__webglColorRenderbuffer[tt]);let At=i.get(P[tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,O,oe,0,0,O,oe,de,n.NEAREST),a===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+tt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&qt.push(ze),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let tt=0;tt<P.length;tt++){t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,$e.__webglColorRenderbuffer[tt]);let At=i.get(P[tt]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.TEXTURE_2D,At,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&a){let P=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function Mt(D){return Math.min(s.maxSamples,D.samples)}function ye(D){let P=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ie(D){let P=o.render.frame;g.get(D)!==P&&(g.set(D,P),D.update())}function we(D,P){let O=D.colorSpace,oe=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||O!==Ia&&O!==vo&&(In.getTransfer(O)===Qn?(oe!==ws||de!==Js)&&cn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ln("WebGLTextures: Unsupported texture color space:",O)),P}function ge(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=j,this.resetTextureUnits=F,this.getTextureUnits=Z,this.setTextureUnits=ce,this.setTexture2D=pe,this.setTexture2DArray=xe,this.setTexture3D=Re,this.setTextureCube=k,this.rebindTextures=Tt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=c,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=ye,this.dispose=B}function Rw(n,e){function t(i,s=vo){let r,o=In.getTransfer(s);if(i===Js)return n.UNSIGNED_BYTE;if(i===Wf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===B0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===H0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===k0)return n.BYTE;if(i===z0)return n.SHORT;if(i===ic)return n.UNSIGNED_SHORT;if(i===Vf)return n.INT;if(i===Ar)return n.UNSIGNED_INT;if(i===Zs)return n.FLOAT;if(i===Rr)return n.HALF_FLOAT;if(i===V0)return n.ALPHA;if(i===W0)return n.RGB;if(i===ws)return n.RGBA;if(i===Vr)return n.DEPTH_COMPONENT;if(i===Yr)return n.DEPTH_STENCIL;if(i===sc)return n.RED;if(i===qf)return n.RED_INTEGER;if(i===Xo)return n.RG;if(i===Xf)return n.RG_INTEGER;if(i===Yf)return n.RGBA_INTEGER;if(i===gu||i===xu||i===yu||i===vu)if(o===Qn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===gu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===gu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$f||i===Jf||i===Zf||i===Kf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$f)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jf||i===Qf||i===ed||i===td||i===nd||i===_u||i===id)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jf||i===Qf)return o===Qn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ed)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===td)return r.COMPRESSED_R11_EAC;if(i===nd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===_u)return r.COMPRESSED_RG11_EAC;if(i===id)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sd||i===rd||i===od||i===ad||i===ld||i===cd||i===ud||i===hd||i===fd||i===dd||i===pd||i===md||i===gd||i===xd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sd)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rd)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===od)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ad)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ld)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cd)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ud)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hd)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fd)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dd)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pd)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===md)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gd)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xd)return o===Qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yd||i===vd||i===_d)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===yd)return o===Qn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_d)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bd||i===Sd||i===bu||i===Md)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===bd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Md)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Oa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Cw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iw=`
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

}`,mm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new su(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pi({vertexShader:Cw,fragmentShader:Iw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gm=class extends Wr{constructor(e,t){super();let i=this,s=null,r=1,o=null,l="local-floor",a=1,u=null,g=null,m=null,d=null,x=null,_=null,E=typeof XRWebGLBinding<"u",p=new mm,h={},b=t.getContextAttributes(),M=null,w=null,R=[],v=[],f=new yn,y=null,T=null,I=new es;I.viewport=new ai;let L=new es;L.viewport=new ai;let V=[I,L],U=new Ff,X=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pe=R[$];return pe===void 0&&(pe=new Kl,R[$]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function($){let pe=R[$];return pe===void 0&&(pe=new Kl,R[$]=pe),pe.getGripSpace()},this.getHand=function($){let pe=R[$];return pe===void 0&&(pe=new Kl,R[$]=pe),pe.getHandSpace()};function H($){let pe=v.indexOf($.inputSource);if(pe===-1)return;let xe=R[pe];xe!==void 0&&(xe.update($.inputSource,$.frame,u||o),xe.dispatchEvent({type:$.type,data:$.inputSource}))}function C(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<R.length;$++){let pe=v[$];pe!==null&&(v[$]=null,R[$].disconnect(pe))}X=null,B=null,p.reset();for(let $ in h)delete h[$];if(e.setRenderTarget(M),x=null,d=null,m=null,s=null,w=null,j.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(f.width,f.height,!1),T!==null){let $=T.camera;$.fov=T.fov,$.zoom=T.zoom,$.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&cn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,i.isPresenting===!0&&cn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return d!==null?d:x},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",C),s.addEventListener("inputsourceschange",Y),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(f),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Re=null,k=null;b.depth&&(k=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=b.stencil?Yr:Vr,Re=b.stencil?Oa:Ar);let re={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(re),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Ms(d.textureWidth,d.textureHeight,{format:ws,type:Js,depthTexture:new xo(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),w=new Ms(x.framebufferWidth,x.framebufferHeight,{format:ws,type:Js,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),u=null,o=await s.requestReferenceSpace(l),j.setContext(s),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y($){for(let pe=0;pe<$.removed.length;pe++){let xe=$.removed[pe],Re=v.indexOf(xe);Re>=0&&(v[Re]=null,R[Re].disconnect(xe))}for(let pe=0;pe<$.added.length;pe++){let xe=$.added[pe],Re=v.indexOf(xe);if(Re===-1){for(let re=0;re<R.length;re++)if(re>=v.length){v.push(xe),Re=re;break}else if(v[re]===null){v[re]=xe,Re=re;break}if(Re===-1)break}let k=R[Re];k&&k.connect(xe)}}function z($,pe){pe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let pe=$.near,xe=$.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),U.near=L.near=I.near=pe,U.far=L.far=I.far=xe,(X!==U.near||B!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),X=U.near,B=U.far),U.layers.mask=$.layers.mask|6,I.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let Re=$.parent,k=U.cameras;z(U,Re);for(let re=0;re<k.length;re++)z(k[re],Re);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),T===null&&$.isPerspectiveCamera&&(T={camera:$,fov:$.fov,zoom:$.zoom}),F($,U,Re)};function F($,pe,xe){xe===null?$.matrix.copy(pe.matrixWorld):($.matrix.copy(xe.matrixWorld),$.matrix.invert(),$.matrix.multiply(pe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pe.projectionMatrix),$.projectionMatrixInverse.copy(pe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=pf*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&x===null))return a},this.setFoveation=function($){a=$,d!==null&&(d.fixedFoveation=$),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function($){return h[$]};let Z=null;function ce($,pe){if(g=pe.getViewerPose(u||o),_=pe,g!==null){let xe=g.views;x!==null&&(e.setRenderTargetFramebuffer(w,x.framebuffer),e.setRenderTarget(w));let Re=!1;xe.length!==U.cameras.length&&(U.cameras.length=0,Re=!0);for(let ue=0;ue<xe.length;ue++){let be=xe[ue],Ee=null;if(x!==null)Ee=x.getViewport(be);else{let et=m.getViewSubImage(d,be);Ee=et.viewport,ue===0&&(e.setRenderTargetTextures(w,et.colorTexture,et.depthStencilTexture),e.setRenderTarget(w))}let We=V[ue];We===void 0&&(We=new es,We.layers.enable(ue),We.viewport=new ai,V[ue]=We),We.matrix.fromArray(be.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(be.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),ue===0&&(U.matrix.copy(We.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Re===!0&&U.cameras.push(We)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){m=i.getBinding();let ue=m.getDepthInformation(xe[0]);ue&&ue.isValid&&ue.texture&&p.init(ue,s.renderState)}if(k&&k.includes("camera-access")&&E){e.state.unbindTexture(),m=i.getBinding();for(let ue=0;ue<xe.length;ue++){let be=xe[ue].camera;if(be){let Ee=h[be];Ee||(Ee=new su,h[be]=Ee);let We=m.getCameraImage(be);Ee.sourceTexture=We}}}}for(let xe=0;xe<R.length;xe++){let Re=v[xe],k=R[xe];Re!==null&&k!==void 0&&k.update(Re,pe,u||o)}Z&&Z($,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),_=null}let j=new Ox;j.setAnimationLoop(ce),this.setAnimationLoop=function($){Z=$},this.dispose=function(){}}},Pw=new vn,Yx=new hn;Yx.set(-1,0,0,0,1,0,0,0,1);function Lw(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,K0(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,b,M,w){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(p,h):h.isMeshLambertMaterial?(r(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(p,h),m(p,h)):h.isMeshPhongMaterial?(r(p,h),g(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(p,h),d(p,h),h.isMeshPhysicalMaterial&&x(p,h,w)):h.isMeshMatcapMaterial?(r(p,h),_(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),E(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&l(p,h)):h.isPointsMaterial?a(p,h,b,M):h.isSpriteMaterial?u(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===ts&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===ts&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let b=e.get(h),M=b.envMap,w=b.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Pw.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Yx),p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function l(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function a(p,h,b,M){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*b,p.scale.value=M*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function g(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function m(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function x(p,h,b){p.ior.value=h.ior,h.diffuseRoughness>0&&(p.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ts&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.retroreflectivity>0&&(p.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,h){h.matcap&&(p.matcap.value=h.matcap)}function E(p,h){let b=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dw(n,e,t,i){let s={},r={};function o(b,M){let w=M.program;i.uniformBlockBinding(b,w,s[b.id])}function l(b,M){let w=s[b.id];w===void 0&&(_(b),w=a(b),s[b.id]=w,b.addEventListener("dispose",p));let R=M.program;i.updateUBOMapping(b,R);let v=e.render.frame;r[b.id]!==v&&(u(b),r[b.id]=v)}function a(b){let M=n.createBuffer(),w=b.__size,R=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,w,R),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function u(b){let M=s[b.id],w=b.uniforms,R=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let v=0,f=w.length;v<f;v++){let y=w[v];if(Array.isArray(y))for(let T=0,I=y.length;T<I;T++)g(y[T],v,T,R);else g(y,v,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(b,M,w,R){if(d(b,M,w,R)===!0){let v=b.__offset,f=b.value;if(Array.isArray(f)){let y=0;for(let T=0;T<f.length;T++){let I=f[T],L=E(I,!0);m(I,b.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else m(f,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,b.__data)}}function m(b,M,w){typeof b=="number"||typeof b=="boolean"?M[w]=b:b.isMatrix3?(M[w]=b.elements[0],M[w+1]=b.elements[1],M[w+2]=b.elements[2],M[w+3]=0,M[w+4]=b.elements[3],M[w+5]=b.elements[4],M[w+6]=b.elements[5],M[w+7]=0,M[w+8]=b.elements[6],M[w+9]=b.elements[7],M[w+10]=b.elements[8],M[w+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-w),w):b.toArray(M,w)}function d(b,M,w,R){let v=b.value,f=M+"_"+w;if(Array.isArray(v)){R[f]===void 0&&(R[f]=[]);let y=R[f],T=!1;for(let I=0;I<v.length;I++)x(v[I],y,I)===!0&&(T=!0);return T}return x(v,R,f)}function x(b,M,w){if(M[w]===void 0)return typeof b=="number"||typeof b=="boolean"?M[w]=b:ArrayBuffer.isView(b)?M[w]=b.slice():M[w]=b.clone(),!0;{let R=M[w];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return M[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function _(b){let M=b.uniforms,w=0,R=16;for(let f=0,y=M.length;f<y;f++){let T=Array.isArray(M[f])?M[f]:[M[f]];for(let I=0,L=T.length;I<L;I++){let V=T[I],U=Array.isArray(V.value)?V.value:[V.value],X=Array.isArray(M[f])||Array.isArray(V.value),B=w;for(let C=0,Y=U.length;C<Y;C++){let z=U[C],F=E(z,X),Z=w%R,ce=Z%F.boundary,j=Z+ce;w+=ce,j!==0&&R-j<F.storage&&(w+=R-j),C===0&&(B=w),w+=F.storage}let H=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new H((w-B)/Float32Array.BYTES_PER_ELEMENT),V.__offset=B}}let v=w%R;return v>0&&(w+=R-v),b.__size=w,b.__cache={},this}function E(b,M){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?cn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):cn("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(b){let M=b.target;M.removeEventListener("dispose",p),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function h(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:l,dispose:h}}var Nw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$r=null;function Uw(){return $r===null&&($r=new Ys(Nw,16,16,Xo,Rr),$r.name="DFG_LUT",$r.minFilter=wi,$r.magFilter=wi,$r.wrapS=Br,$r.wrapT=Br,$r.generateMipmaps=!1,$r.needsUpdate=!0),$r}var Id=class{constructor(e={}){let{canvas:t=lx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:u=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:x=Js}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;let E=x,p=new Set([Yf,Xf,qf]),h=new Set([Js,Ar,ic,Oa,Wf,Gf]),b=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,v=null,f=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,V=null,U=null,X=null,B=null;this._outputColorSpace=Xs;let H=0,C=0,Y=null,z=-1,F=null,Z=new ai,ce=new ai,j=null,$=new Wn(0),pe=0,xe=t.width,Re=t.height,k=1,re=null,fe=null,ue=new ai(0,0,xe,Re),be=new ai(0,0,xe,Re),Ee=!1,We=new Na,et=new _f,De=!1,Ke=!1,ke=new vn,Ae=new he,je=new ai,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Lt(){return Y===null?k:1}let c=i;function qt(S,N){return t.getContext(S,N)}let vt,Mt,ye,Ie,we,ge,D,P,O,oe,de,ze,$e,ve,Ce,tt,At,K,Le,Ge,nt,pt,st;try{let S={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:u,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Zt,!1),t.addEventListener("webglcontextrestored",St,!1),t.addEventListener("webglcontextcreationerror",Be,!1),c===null){let N="webgl2";if(c=qt(N,S),c===null)throw qt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(S){throw t.removeEventListener("webglcontextlost",Zt,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ln("WebGLRenderer: "+S.message),S}function Dt(){vt=new XS(c),vt.init(),nt=new Rw(c,vt),Mt=new US(c,vt,e,nt),ye=new Tw(c,vt),Mt.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),U=c.createFramebuffer(),X=c.createFramebuffer(),B=c.createFramebuffer(),Ie=new JS(c),we=new fw,ge=new Aw(c,vt,ye,we,Mt,nt,Ie),D=new qS(I),P=new $_(c),pt=new DS(c,P),O=new YS(c,P,Ie,pt),oe=new KS(c,O,P,pt,Ie),K=new ZS(c,Mt,ge),Ce=new FS(we),de=new hw(I,D,vt,Mt,pt,Ce),ze=new Lw(I,we),$e=new pw,ve=new _w(vt),At=new LS(I,D,ye,oe,_,a),tt=new Ew(I,oe,Mt),st=new Dw(c,Ie,Mt,ye),Le=new NS(c,vt,Ie),Ge=new $S(c,vt,Ie),Ie.programs=de.programs,I.capabilities=Mt,I.extensions=vt,I.properties=we,I.renderLists=$e,I.shadowMap=tt,I.state=ye,I.info=Ie}E!==Js&&(T=new QS(E,t.width,t.height,l,s,r));let Xe=new gm(I,c);this.xr=Xe,this.getContext=function(){return c},this.getContextAttributes=function(){return c.getContextAttributes()},this.forceContextLoss=function(){let S=vt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=vt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(S){S===void 0||S===k||(k=S,this.setSize(xe,Re,!1))},this.getSize=function(S){return S.set(xe,Re)},this.setSize=function(S,N,G=!0){if(Xe.isPresenting){cn("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=S,Re=N,t.width=Math.floor(S*k),t.height=Math.floor(N*k),G===!0&&(t.style.width=S+"px",t.style.height=N+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(xe*k,Re*k).floor()},this.setDrawingBufferSize=function(S,N,G){xe=S,Re=N,k=G,t.width=Math.floor(S*G),t.height=Math.floor(N*G),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(E===Js){ln("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){cn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Z)},this.getViewport=function(S){return S.copy(ue)},this.setViewport=function(S,N,G,q){S.isVector4?ue.set(S.x,S.y,S.z,S.w):ue.set(S,N,G,q),ye.viewport(Z.copy(ue).multiplyScalar(Lt()).round())},this.getScissor=function(S){return S.copy(be)},this.setScissor=function(S,N,G,q){S.isVector4?be.set(S.x,S.y,S.z,S.w):be.set(S,N,G,q),ye.scissor(ce.copy(be).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(S){ye.setScissorTest(Ee=S)},this.setOpaqueSort=function(S){re=S},this.setTransparentSort=function(S){fe=S},this.getClearColor=function(S){return S.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,G=!0){let q=0;if(S){let te=!1;if(Y!==null){let Me=Y.texture.format;te=p.has(Me)}if(te){let Me=Y.texture.type,Ve=h.has(Me),Fe=At.getClearColor(),le=At.getClearAlpha(),se=Fe.r,ut=Fe.g,ct=Fe.b;Ve?(b[0]=se,b[1]=ut,b[2]=ct,b[3]=le,c.clearBufferuiv(c.COLOR,0,b)):(M[0]=se,M[1]=ut,M[2]=ct,M[3]=le,c.clearBufferiv(c.COLOR,0,M))}else q|=c.COLOR_BUFFER_BIT}N&&(q|=c.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(q|=c.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&c.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),V=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Zt,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),T!==null&&T.dispose(),At.dispose(),$e.dispose(),ve.dispose(),ge.dispose(),we.dispose(),D.dispose(),oe.dispose(),O.dispose(),pt.dispose(),st.dispose(),de.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",Et),Xe.removeEventListener("sessionend",Pt),Ut.stop()};function Zt(S){S.preventDefault(),J0("WebGLRenderer: Context Lost."),L=!0}function St(){J0("WebGLRenderer: Context Restored."),L=!1;let S=Ie.autoReset,N=tt.enabled,G=tt.autoUpdate,q=tt.needsUpdate,te=tt.type;Dt(),Ie.autoReset=S,tt.enabled=N,tt.autoUpdate=G,tt.needsUpdate=q,tt.type=te}function Be(S){ln("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ie(S){let N=S.target;N.removeEventListener("dispose",ie),He(N)}function He(S){Te(S),we.remove(S)}function Te(S){let N=we.get(S).programs;N!==void 0&&(N.forEach(function(G){de.releaseProgram(G)}),(S.isShaderMaterial||S.isNodeMaterial)&&de.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,G,q,te,Me){N===null&&(N=Ze);let Ve=te.isMesh&&te.matrixWorld.determinantAffine()<0,Fe=qn(S,N,G,q,te);ye.setMaterial(q,Ve);let le=G.index,se=1;if(q.wireframe===!0){if(le=O.getWireframeAttribute(G),le===void 0)return;se=2}let ut=G.drawRange,ct=G.attributes.position,_e=ut.start*se,yt=(ut.start+ut.count)*se;Me!==null&&(_e=Math.max(_e,Me.start*se),yt=Math.min(yt,(Me.start+Me.count)*se)),le!==null?(_e=Math.max(_e,0),yt=Math.min(yt,le.count)):ct!=null&&(_e=Math.max(_e,0),yt=Math.min(yt,ct.count));let rn=yt-_e;if(rn<0||rn===1/0)return;pt.setup(te,q,Fe,G,le);let Yt,Vt=Le;if(le!==null&&(Yt=P.get(le),Vt=Ge,Vt.setIndex(Yt)),te.isMesh)q.wireframe===!0?(ye.setLineWidth(q.wireframeLinewidth*Lt()),Vt.setMode(c.LINES)):Vt.setMode(c.TRIANGLES);else if(te.isLine){let zt=q.linewidth;zt===void 0&&(zt=1),ye.setLineWidth(zt*Lt()),te.isLineSegments?Vt.setMode(c.LINES):te.isLineLoop?Vt.setMode(c.LINE_LOOP):Vt.setMode(c.LINE_STRIP)}else te.isPoints?Vt.setMode(c.POINTS):te.isSprite&&Vt.setMode(c.TRIANGLES);if(te.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Vt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let zt=te._multiDrawStarts,at=te._multiDrawCounts,En=te._multiDrawCount,Qt=le?P.get(le).bytesPerElement:1,ri=we.get(q).currentProgram.getUniforms();for(let ei=0;ei<En;ei++)ri.setValue(c,"_gl_DrawID",ei),Vt.render(zt[ei]/Qt,at[ei])}else if(te.isInstancedMesh)Vt.renderInstances(_e,rn,te.count);else if(G.isInstancedBufferGeometry){let zt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,at=Math.min(G.instanceCount,zt);Vt.renderInstances(_e,rn,at)}else Vt.render(_e,rn)};function qe(S,N,G,q){V!==null&&S.isNodeMaterial&&V.setObject(q,S),De===!0&&Ce.setState(S,G,!1),S.transparent===!0&&S.side===qr&&S.forceSinglePass===!1?(S.side=ts,S.needsUpdate=!0,Nn(S,N,q),S.side=Go,S.needsUpdate=!0,Nn(S,N,q),S.side=qr):Nn(S,N,q)}this.compile=function(S,N,G=null){G===null&&(G=S),V!==null&&V.renderStart(S,N,G),v=ve.get(G),v.init(N),y.push(v),G.traverseVisible(function(te){te.isLight&&te.layers.test(N.layers)&&(v.pushLight(te),te.castShadow&&v.pushShadow(te))}),S!==G&&S.traverseVisible(function(te){te.isLight&&te.layers.test(N.layers)&&(v.pushLight(te),te.castShadow&&v.pushShadow(te))}),v.setupLights(),V!==null&&V.updateLights(v.state.lightsArray),Ke=this.localClippingEnabled,De=Ce.init(this.clippingPlanes,Ke),De===!0&&Ce.setGlobalState(this.clippingPlanes,N),V!==null&&tt.render(v.state.shadowsArray,G,N);let q=new Set;return S.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Me=te.material;if(Me)if(Array.isArray(Me))for(let Ve=0;Ve<Me.length;Ve++){let Fe=Me[Ve];qe(Fe,G,N,te),q.add(Fe)}else qe(Me,G,N,te),q.add(Me)}),v=y.pop(),V!==null&&V.renderEnd(),q},this.compileAsync=function(S,N,G=null){let q=this.compile(S,N,G);return new Promise(te=>{function Me(){if(q.forEach(function(Ve){let le=we.get(Ve).currentProgram;(le===void 0||le.isReady())&&q.delete(Ve)}),q.size===0){te(S);return}setTimeout(Me,10)}vt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Je=null;function xt(S){Je&&Je(S)}function Et(){Ut.stop()}function Pt(){Ut.start()}let Ut=new Ox;Ut.setAnimationLoop(xt),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(S){Je=S,Xe.setAnimationLoop(S),S===null?Ut.stop():Ut.start()},Xe.addEventListener("sessionstart",Et),Xe.addEventListener("sessionend",Pt),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){ln("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;V!==null&&V.renderStart(S,N);let G=Xe.enabled===!0&&Xe.isPresenting===!0,q=T!==null&&(Y===null||G)&&T.begin(I,Y);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(N),N=Xe.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,N,Y),v=ve.get(S,y.length),v.init(N),v.state.textureUnits=ge.getTextureUnits(),y.push(v),ke.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?et.setFromArrayCamera(N):We.setFromProjectionMatrix(ke,ar,N.reversedDepth),Ke=this.localClippingEnabled,De=Ce.init(this.clippingPlanes,Ke),R=$e.get(S,f.length),R.init(),f.push(R),this.info.render.frame++,Xe.enabled===!0&&Xe.isPresenting===!0){let Ve=I.xr.getDepthSensingMesh();Ve!==null&&Ot(Ve,N,-1/0,I.sortObjects)}Ot(S,N,0,I.sortObjects),R.finish(),V!==null&&V.updateLights(v.state.lightsArray),I.sortObjects===!0&&R.sort(re,fe),Tt=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,Tt&&At.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),De===!0&&Ce.beginShadows();let te=v.state.shadowsArray;if(tt.render(te,S,N),De===!0&&Ce.endShadows(),(q&&T.hasRenderPass())===!1){let Ve=R.opaque,Fe=R.transmissive;if(v.setupLights(),N.isArrayCamera){let le=N.cameras;if(Fe.length>0)for(let se=0,ut=le.length;se<ut;se++){let ct=le[se];It(Ve,Fe,S,ct)}Tt&&At.render(S);for(let se=0,ut=le.length;se<ut;se++){let ct=le[se];Kt(R,S,ct,ct.viewport)}}else Fe.length>0&&It(Ve,Fe,S,N),Tt&&At.render(S),Kt(R,S,N)}Y!==null&&C===0&&(ge.updateMultisampleRenderTarget(Y),ge.updateRenderTargetMipmap(Y)),q&&T.end(I),S.isScene===!0&&S.onAfterRender(I,S,N),pt.resetDefaultState(),z=-1,F=null,y.pop(),y.length>0?(v=y[y.length-1],ge.setTextureUnits(v.state.textureUnits),De===!0&&Ce.setGlobalState(I.clippingPlanes,v.state.camera)):v=null,f.pop(),f.length>0?R=f[f.length-1]:R=null,V!==null&&V.renderEnd()};function Ot(S,N,G,q){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)v.pushLight(S),S.castShadow&&v.pushShadow(S);else if(S.isSprite){let Ve=N.isArrayCamera?et:We;if(!S.frustumCulled||S.intersectsFrustum(Ve)){q&&je.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ke);let Fe=oe.update(S),le=S.material;le.visible&&R.push(S,Fe,le,G,je.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Ve=N.isArrayCamera?et:We;if(!S.frustumCulled||S.intersectsFrustum(Ve)){let Fe=oe.update(S),le=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),je.copy(S.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),je.copy(Fe.boundingSphere.center)),je.applyMatrix4(S.matrixWorld).applyMatrix4(ke)),Array.isArray(le)){let se=Fe.groups;for(let ut=0,ct=se.length;ut<ct;ut++){let _e=se[ut],yt=le[_e.materialIndex];yt&&yt.visible&&R.push(S,Fe,yt,G,je.z,_e,N)}}else le.visible&&R.push(S,Fe,le,G,je.z,null,N)}}}let Me=S.children;for(let Ve=0,Fe=Me.length;Ve<Fe;Ve++)Ot(Me[Ve],N,G,q)}function Kt(S,N,G,q){let{opaque:te,transmissive:Me,transparent:Ve}=S;v.setupLightsView(G),De===!0&&Ce.setGlobalState(I.clippingPlanes,G),q&&ye.viewport(Z.copy(q)),te.length>0&&an(te,N,G),Me.length>0&&an(Me,N,G),Ve.length>0&&an(Ve,N,G),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function It(S,N,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[q.id]===void 0){let _e=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[q.id]=new Ms(1,1,{generateMipmaps:!0,type:_e?Rr:Js,minFilter:cr,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:In.workingColorSpace})}let Me=v.state.transmissionRenderTarget[q.id],Ve=q.viewport||Z;Me.setSize(Ve.z*I.transmissionResolutionScale,Ve.w*I.transmissionResolutionScale);let Fe=I.getRenderTarget(),le=I.getActiveCubeFace(),se=I.getActiveMipmapLevel();I.setRenderTarget(Me),I.getClearColor($),pe=I.getClearAlpha(),pe<1&&I.setClearColor(16777215,.5),I.clear(),Tt&&At.render(G);let ut=I.toneMapping;I.toneMapping=Xr;let ct=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),v.setupLightsView(q),De===!0&&Ce.setGlobalState(I.clippingPlanes,q),an(S,G,q),ge.updateMultisampleRenderTarget(Me),ge.updateRenderTargetMipmap(Me),vt.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let yt=0,rn=N.length;yt<rn;yt++){let Yt=N[yt],{object:Vt,geometry:zt,material:at,group:En}=Yt;if(at.side===qr&&Vt.layers.test(q.layers)){let Qt=at.side;at.side=ts,at.needsUpdate=!0,dn(Vt,G,q,zt,at,En),at.side=Qt,at.needsUpdate=!0,_e=!0}}_e===!0&&(ge.updateMultisampleRenderTarget(Me),ge.updateRenderTargetMipmap(Me))}I.setRenderTarget(Fe,le,se),I.setClearColor($,pe),ct!==void 0&&(q.viewport=ct),I.toneMapping=ut}function an(S,N,G){let q=N.isScene===!0?N.overrideMaterial:null;for(let te=0,Me=S.length;te<Me;te++){let Ve=S[te],{object:Fe,geometry:le,group:se}=Ve,ut=Ve.material;ut.allowOverride===!0&&q!==null&&(ut=q),Fe.layers.test(G.layers)&&dn(Fe,N,G,le,ut,se)}}function dn(S,N,G,q,te,Me){V!==null&&te.isNodeMaterial&&V.setObject(S,te),S.onBeforeRender(I,N,G,q,te,Me),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),te.onBeforeRender(I,N,G,q,S,Me),te.transparent===!0&&te.side===qr&&te.forceSinglePass===!1?(te.side=ts,te.needsUpdate=!0,I.renderBufferDirect(G,N,q,te,S,Me),te.side=Go,te.needsUpdate=!0,I.renderBufferDirect(G,N,q,te,S,Me),te.side=qr):I.renderBufferDirect(G,N,q,te,S,Me),S.onAfterRender(I,N,G,q,te,Me)}function gt(S){let N=0;for(let G of S)G.texture!==null&&N++;return N}function Nn(S,N,G){N.isScene!==!0&&(N=Ze);let q=we.get(S),te=v.state.lights,Me=v.state.shadowsArray,Ve=te.state.version,Fe=de.getParameters(S,te.state,Me,N,G,v.state.lightProbeGridArray),le=de.getProgramCacheKey(Fe),se=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,q.fog=N.fog;let ut=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=D.get(S.envMap||q.environment,ut),q.envMapRotation=q.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,se===void 0&&(S.addEventListener("dispose",ie),se=new Map,q.programs=se,q.programVariants=new Map);let ct=se.get(le);if(ct!==void 0){if(q.currentProgram===ct&&q.lightsStateVersion===Ve)return Sn(S,Fe),ct}else Fe.uniforms=de.getUniforms(S),V!==null&&S.isNodeMaterial&&V.build(S,G,Fe),S.onBeforeCompile(Fe,I),ct=de.acquireProgram(Fe,le),se.set(le,ct),q.uniforms=Fe.uniforms;let _e=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(_e.clippingPlanes=Ce.uniform),Sn(S,Fe),q.needsLights=tn(S),q.lightsStateVersion=Ve,q.needsLights&&(_e.ambientLightColor.value=te.state.ambient,_e.sunLights.value=te.state.sun,_e.sunLightShadows.value=te.state.sunShadow,_e.directionalLights.value=te.state.directional,_e.directionalLightShadows.value=te.state.directionalShadow,_e.spotLights.value=te.state.spot,_e.spotLightShadows.value=te.state.spotShadow,_e.rectAreaLights.value=te.state.rectArea,_e.ltc_1.value=te.state.rectAreaLTC1,_e.ltc_2.value=te.state.rectAreaLTC2,_e.pointLights.value=te.state.point,_e.pointLightShadows.value=te.state.pointShadow,_e.hemisphereLights.value=te.state.hemi,_e.sunShadowMatrix.value=te.state.sunShadowMatrix,_e.sunShadowCascade.value=te.state.sunShadowCascade,_e.directionalShadowMatrix.value=te.state.directionalShadowMatrix,_e.spotLightMatrix.value=te.state.spotLightMatrix,_e.spotLightMap.value=te.state.spotLightMap,_e.pointShadowMatrix.value=te.state.pointShadowMatrix),q.numLightProbeGrids=gt(v.state.lightProbeGridArray),q.currentProgram=ct,q.uniformsList=null,ct}function Yn(S,N,G,q,te){let Me=we.get(S),Ve=Me.currentProgram.id+","+q+","+te,Fe=Me.programVariants.get(Ve);return Fe===void 0?(Fe=Nn(S,N,G),Me.programVariants.set(Ve,Fe)):(Me.currentProgram=Fe,Me.uniformsList=null,Me.outputColorSpace=q,Me.toneMapping=te),Fe}function ui(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=rc.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Sn(S,N){let G=we.get(S);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function qn(S,N,G,q,te){N.isScene!==!0&&(N=Ze),ge.resetTextureUnits();let Me=N.fog,Ve=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?N.environment:null,Fe=Y===null?I.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:In.workingColorSpace,le=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,se=D.get(q.envMap||Ve,le),ut=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ct=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),_e=!!G.morphAttributes.position,yt=!!G.morphAttributes.normal,rn=!!G.morphAttributes.color,Yt=Xr;q.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Yt=I.toneMapping);let Vt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,zt=Vt!==void 0?Vt.length:0,at=we.get(q),En=v.state.lights;if(De===!0&&(Ke===!0||S!==F)){let ae=S===F&&q.id===z;Ce.setState(q,S,ae)}let Qt=!1,ri=!1;q.version===at.__version?at.needsLights&&at.lightsStateVersion!==En.state.version||te.isBatchedMesh&&at.batching===!1||!te.isBatchedMesh&&at.batching===!0||te.isBatchedMesh&&at.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&at.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&at.instancing===!1||!te.isInstancedMesh&&at.instancing===!0||te.isSkinnedMesh&&at.skinning===!1||!te.isSkinnedMesh&&at.skinning===!0||te.isInstancedMesh&&at.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&at.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&at.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&at.instancingMorph===!1&&te.morphTexture!==null||at.envMap!==se||q.fog===!0&&at.fog!==Me||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Ce.numPlanes||at.numIntersection!==Ce.numIntersection)||at.vertexAlphas!==ut||at.vertexTangents!==ct||at.morphTargets!==_e||at.morphNormals!==yt||at.morphColors!==rn||at.morphTargetsCount!==zt||at.numLightProbeGrids!==gt(v.state.lightProbeGridArray)?Qt=!0:(at.outputColorSpace!==Fe||at.toneMapping!==Yt)&&(ri=!0):(Qt=!0,at.__version=q.version);let ei=at.currentProgram;(Qt===!0||ri===!0)&&(ei=ri===!0?Yn(q,N,te,Fe,Yt):Nn(q,N,te),V&&q.isNodeMaterial&&V.onUpdateProgram(q,ei,at));let Xi=!1,Ai=!1,Vn=!1,W=ei.getUniforms(),me=at.uniforms;if(ye.useProgram(ei.program)&&(Xi=!0,Ai=!0,Vn=!0),q.id!==z&&(z=q.id,Ai=!0),Xi||F!==S){ye.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),W.setValue(c,"projectionMatrix",S.projectionMatrix),W.setValue(c,"viewMatrix",S.matrixWorldInverse);let Ue=W.map.cameraPosition;Ue!==void 0&&Ue.setValue(c,Ae.setFromMatrixPosition(S.matrixWorld)),Mt.logarithmicDepthBuffer&&W.setValue(c,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&W.setValue(c,"isOrthographic",S.isOrthographicCamera===!0),F!==S&&(F=S,Ai=!0,Vn=!0)}if(at.needsLights&&(En.state.sunShadowMap.length>0&&W.setValue(c,"sunShadowMap",En.state.sunShadowMap,ge),En.state.directionalShadowMap.length>0&&W.setValue(c,"directionalShadowMap",En.state.directionalShadowMap,ge),En.state.spotShadowMap.length>0&&W.setValue(c,"spotShadowMap",En.state.spotShadowMap,ge),En.state.pointShadowMap.length>0&&W.setValue(c,"pointShadowMap",En.state.pointShadowMap,ge)),te.isSkinnedMesh){W.setOptional(c,te,"bindMatrix"),W.setOptional(c,te,"bindMatrixInverse");let ae=te.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),W.setValue(c,"boneTexture",ae.boneTexture,ge))}te.isBatchedMesh&&(W.setOptional(c,te,"batchingTexture"),W.setValue(c,"batchingTexture",te._matricesTexture,ge),W.setOptional(c,te,"batchingIdTexture"),W.setValue(c,"batchingIdTexture",te._indirectTexture,ge),W.setOptional(c,te,"batchingColorTexture"),te._colorsTexture!==null&&W.setValue(c,"batchingColorTexture",te._colorsTexture,ge));let Q=G.morphAttributes;if((Q.position!==void 0||Q.normal!==void 0||Q.color!==void 0)&&K.update(te,G,ei),(Ai||at.receiveShadow!==te.receiveShadow)&&(at.receiveShadow=te.receiveShadow,W.setValue(c,"receiveShadow",te.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&N.environment!==null&&(me.envMapIntensity.value=N.environmentIntensity),me.dfgLUT!==void 0&&(me.dfgLUT.value=Uw()),Ai){if(W.setValue(c,"toneMappingExposure",I.toneMappingExposure),at.needsLights&&jn(me,Vn),Me&&q.fog===!0&&ze.refreshFogUniforms(me,Me),ze.refreshMaterialUniforms(me,q,k,Re,v.state.transmissionRenderTarget[S.id]),at.needsLights&&at.numLightProbeGrids>0){let ae=w,Ue=0;for(let Ne of v.state.lightProbeGridArray)Ne.texture!==null&&(ae.textures[Ue]=Ne.texture,ae.min[Ue]=Ne.boundingBox.min,ae.max[Ue]=Ne.boundingBox.max,ae.resolution[Ue]=Ne.resolution,ae.intensity[Ue]=Ne.intensity,Ue++);for(let Ne in ae)ae[Ne].length=Ue;me.probesSH.value=ae.textures,me.probesMin.value=ae.min,me.probesMax.value=ae.max,me.probesResolution.value=ae.resolution,me.probesIntensity.value=ae.intensity}rc.upload(c,ui(at),me,ge)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(rc.upload(c,ui(at),me,ge),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&W.setValue(c,"center",te.center),W.setValue(c,"modelViewMatrix",te.modelViewMatrix),W.setValue(c,"normalMatrix",te.normalMatrix),W.setValue(c,"modelMatrix",te.matrixWorld),q.uniformsGroups!==void 0){let ae=q.uniformsGroups;for(let Ue=0,Ne=ae.length;Ue<Ne;Ue++){let Ye=ae[Ue];st.update(Ye,ei),st.bind(Ye,ei)}}return ei}function jn(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function tn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(S,N,G){let q=we.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),we.get(S.texture).__webglTexture=N,we.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:G,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let G=we.get(S);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,G=0){Y=S,H=N,C=G;let q=null,te=!1,Me=!1;if(S){let Fe=we.get(S);if(Fe.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(c.FRAMEBUFFER,Fe.__webglFramebuffer),Z.copy(S.viewport),ce.copy(S.scissor),j=S.scissorTest,ye.viewport(Z),ye.scissor(ce),ye.setScissorTest(j),z=-1;return}else if(Fe.__webglFramebuffer===void 0)ge.setupRenderTarget(S);else if(Fe.__hasExternalTextures)ge.rebindTextures(S,we.get(S.texture).__webglTexture,we.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ut=S.depthTexture;if(Fe.__boundDepthTexture!==ut){if(ut!==null&&we.has(ut)&&(S.width!==ut.image.width||S.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(S)}}let le=S.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Me=!0);let se=we.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(se[N])?q=se[N][G]:q=se[N],te=!0):S.samples>0&&ge.useMultisampledRTT(S)===!1?q=we.get(S).__webglMultisampledFramebuffer:Array.isArray(se)?q=se[G]:q=se,Z.copy(S.viewport),ce.copy(S.scissor),j=S.scissorTest}else Z.copy(ue).multiplyScalar(k).round(),ce.copy(be).multiplyScalar(k).round(),j=Ee;if(G!==0&&(q=U),ye.bindFramebuffer(c.FRAMEBUFFER,q)&&ye.drawBuffers(S,q),ye.viewport(Z),ye.scissor(ce),ye.setScissorTest(j),te){let Fe=we.get(S.texture);c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+N,Fe.__webglTexture,G)}else if(Me){let Fe=N;for(let le=0;le<S.textures.length;le++){let se=we.get(S.textures[le]);c.framebufferTextureLayer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+le,se.__webglTexture,G,Fe)}}else if(S!==null&&G!==0){let Fe=we.get(S.texture);c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,Fe.__webglTexture,G)}z=-1};function hi(S){let N=we.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Mt.textureFormatReadable(S.format),N.__typeReadable=Mt.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,G,q,te,Me,Ve,Fe=0){if(!(S&&S.isWebGLRenderTarget)){ln("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ve!==void 0&&(le=le[Ve]),Array.isArray(le)&&(le=le[0]),le){let se=ye.getBoundFramebuffer(c.READ_FRAMEBUFFER);ye.bindFramebuffer(c.READ_FRAMEBUFFER,le);try{let ut=S.textures[Fe],ct=ut.format,_e=ut.type;S.textures.length>1&&c.readBuffer(c.COLOR_ATTACHMENT0+Fe);let yt=hi(ut);if(yt.__formatReadable===!1){ln("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){ln("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-q&&G>=0&&G<=S.height-te&&c.readPixels(N,G,q,te,nt.convert(ct),nt.convert(_e),Me)}finally{ye.bindFramebuffer(c.READ_FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(S,N,G,q,te,Me,Ve,Fe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ve!==void 0&&(le=le[Ve]),Array.isArray(le)&&(le=le[0]),le)if(N>=0&&N<=S.width-q&&G>=0&&G<=S.height-te){let se=ye.getBoundFramebuffer(c.READ_FRAMEBUFFER);ye.bindFramebuffer(c.READ_FRAMEBUFFER,le);let ut=S.textures[Fe],ct=ut.format,_e=ut.type;S.textures.length>1&&c.readBuffer(c.COLOR_ATTACHMENT0+Fe);let yt=hi(ut);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=c.createBuffer();c.bindBuffer(c.PIXEL_PACK_BUFFER,rn),c.bufferData(c.PIXEL_PACK_BUFFER,Me.byteLength,c.STREAM_READ),c.readPixels(N,G,q,te,nt.convert(ct),nt.convert(_e),0),c.bindBuffer(c.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(c.READ_FRAMEBUFFER,se);let Yt=c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0);return c.flush(),await ux(c,Yt,4),c.bindBuffer(c.PIXEL_PACK_BUFFER,rn),c.getBufferSubData(c.PIXEL_PACK_BUFFER,0,Me),c.bindBuffer(c.PIXEL_PACK_BUFFER,null),c.deleteBuffer(rn),c.deleteSync(Yt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,G=0){let q=Math.pow(2,-G),te=Math.floor(S.image.width*q),Me=Math.floor(S.image.height*q),Ve=N!==null?N.x:0,Fe=N!==null?N.y:0;ge.setTexture2D(S,0),ye.activeTexture(c.TEXTURE0),c.copyTexSubImage2D(c.TEXTURE_2D,G,0,0,Ve,Fe,te,Me),ye.unbindTexture()},this.copyTextureToTexture=function(S,N,G=null,q=null,te=0,Me=0){let Ve,Fe,le,se,ut,ct,_e,yt,rn,Yt=S.isCompressedTexture?S.mipmaps[Me]:S.image;if(G!==null)Ve=G.max.x-G.min.x,Fe=G.max.y-G.min.y,le=G.isBox3?G.max.z-G.min.z:1,se=G.min.x,ut=G.min.y,ct=G.isBox3?G.min.z:0;else{let W=Math.pow(2,-te);Ve=Math.floor(S.width*W),Fe=Math.floor(S.height*W),S.isDataArrayTexture?le=Yt.depth:S.isData3DTexture?le=Math.floor(Yt.depth*W):le=1,se=0,ut=0,ct=0}q!==null?(_e=q.x,yt=q.y,rn=q.z):(_e=0,yt=0,rn=0);let Vt=nt.convert(N.format),zt=nt.convert(N.type),at;N.isData3DTexture?(ge.setTexture3D(N,0),at=c.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ge.setTexture2DArray(N,0),at=c.TEXTURE_2D_ARRAY):(ge.setTexture2D(N,0),at=c.TEXTURE_2D),ye.activeTexture(c.TEXTURE0),ye.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,N.flipY),ye.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ye.pixelStorei(c.UNPACK_ALIGNMENT,N.unpackAlignment);let En=ye.getParameter(c.UNPACK_ROW_LENGTH),Qt=ye.getParameter(c.UNPACK_IMAGE_HEIGHT),ri=ye.getParameter(c.UNPACK_SKIP_PIXELS),ei=ye.getParameter(c.UNPACK_SKIP_ROWS),Xi=ye.getParameter(c.UNPACK_SKIP_IMAGES);ye.pixelStorei(c.UNPACK_ROW_LENGTH,Yt.width),ye.pixelStorei(c.UNPACK_IMAGE_HEIGHT,Yt.height),ye.pixelStorei(c.UNPACK_SKIP_PIXELS,se),ye.pixelStorei(c.UNPACK_SKIP_ROWS,ut),ye.pixelStorei(c.UNPACK_SKIP_IMAGES,ct);let Ai=S.isDataArrayTexture||S.isData3DTexture,Vn=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let W=we.get(S),me=we.get(N),Q=we.get(W.__renderTarget),ae=we.get(me.__renderTarget);ye.bindFramebuffer(c.READ_FRAMEBUFFER,Q.__webglFramebuffer),ye.bindFramebuffer(c.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let Ue=0;Ue<le;Ue++)Ai&&(c.framebufferTextureLayer(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,we.get(S).__webglTexture,te,ct+Ue),c.framebufferTextureLayer(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0,we.get(N).__webglTexture,Me,rn+Ue)),c.blitFramebuffer(se,ut,se+Ve,ut+Fe,_e,yt,_e+Ve,yt+Fe,c.DEPTH_BUFFER_BIT,c.NEAREST);ye.bindFramebuffer(c.READ_FRAMEBUFFER,null),ye.bindFramebuffer(c.DRAW_FRAMEBUFFER,null)}else if(te!==0||S.isRenderTargetTexture||we.has(S)){let W=we.get(S),me=we.get(N);ye.bindFramebuffer(c.READ_FRAMEBUFFER,X),ye.bindFramebuffer(c.DRAW_FRAMEBUFFER,B);for(let Q=0;Q<le;Q++)Ai?c.framebufferTextureLayer(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,W.__webglTexture,te,ct+Q):c.framebufferTexture2D(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,W.__webglTexture,te),Vn?c.framebufferTextureLayer(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0,me.__webglTexture,Me,rn+Q):c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,me.__webglTexture,Me),te!==0?c.blitFramebuffer(se,ut,se+Ve,ut+Fe,_e,yt,_e+Ve,yt+Fe,c.COLOR_BUFFER_BIT,c.NEAREST):Vn?c.copyTexSubImage3D(at,Me,_e,yt,rn+Q,se,ut,Ve,Fe):c.copyTexSubImage2D(at,Me,_e,yt,se,ut,Ve,Fe);ye.bindFramebuffer(c.READ_FRAMEBUFFER,null),ye.bindFramebuffer(c.DRAW_FRAMEBUFFER,null)}else Vn?S.isDataTexture||S.isData3DTexture?c.texSubImage3D(at,Me,_e,yt,rn,Ve,Fe,le,Vt,zt,Yt.data):N.isCompressedArrayTexture?c.compressedTexSubImage3D(at,Me,_e,yt,rn,Yt.width,Yt.height,le,Vt,Yt.data):c.texSubImage3D(at,Me,_e,yt,rn,Ve,Fe,le,Vt,zt,Yt):S.isDataTexture?c.texSubImage2D(c.TEXTURE_2D,Me,_e,yt,Ve,Fe,Vt,zt,Yt.data):S.isCompressedTexture?c.compressedTexSubImage2D(c.TEXTURE_2D,Me,_e,yt,Yt.width,Yt.height,Vt,Yt.data):c.texSubImage2D(c.TEXTURE_2D,Me,_e,yt,Ve,Fe,Vt,zt,Yt);ye.pixelStorei(c.UNPACK_ROW_LENGTH,En),ye.pixelStorei(c.UNPACK_IMAGE_HEIGHT,Qt),ye.pixelStorei(c.UNPACK_SKIP_PIXELS,ri),ye.pixelStorei(c.UNPACK_SKIP_ROWS,ei),ye.pixelStorei(c.UNPACK_SKIP_IMAGES,Xi),Me===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&c.generateMipmap(at),ye.unbindTexture()},this.initRenderTarget=function(S){we.get(S).__webglFramebuffer===void 0&&ge.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ge.setTextureCube(S,0):S.isData3DTexture?ge.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ge.setTexture2DArray(S,0):ge.setTexture2D(S,0),ye.unbindTexture()},this.resetState=function(){H=0,C=0,Y=null,ye.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=In._getDrawingBufferColorSpace(e),t.unpackColorSpace=In._getUnpackColorSpace()}};var wn=[.6101936608636911,.7086119932610606,.3543059966305303],Dd=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Zr=[-.42,1.06,1.3],_o={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},lc={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5,baby:2.6,signDino:17},Tu={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5,signBee:17},Ba={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5,signCroc:17},Ha={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},Au={ute:[-.766,-.828,.453,.719],gum1:[-.938,-.68,.195,.195],gum2:[-.992,-.688,.203,.203],gum3:[-.961,-.664,.273,.273],spinifex:[-.992,-.984,.992,.977],rock1:[-.945,-.953,.992,.945],rock2:[-.984,-.93,1,.953],mound:[-.695,-.57,.656,.563],dune:[-.93,-.492,.945,.531],daisy:[-1,-.797,.195,.172],bloom:[-1,-.797,.328,.203],tulip:[-.977,-.906,.289,.367],wattle:[-.977,-.867,.211,.18],brush:[-1,-.836,.203,.18],toadstool:[-.914,-.703,.422,.359],tuft:[-.891,-.594,.43,.438],clover:[-.93,-.711,.93,.82],ladybird:[-.977,-.977,.977,.984],can:[-.852,-.57,.398,.398],snapPot:[-.938,-.75,.352,.344],signBee:[-1,-.906,.578,.148],fig:[-.938,-.68,.313,.336],fanpalm:[-.922,-.664,.227,.211],treefern:[-.93,-.672,.305,.297],bigleaf:[-1,-.852,.594,.633],fern:[-1,-.992,1,1],hibiscus:[-.992,-.82,.828,.766],scute:[-.867,-.961,.883,.953],walker:[-.992,-.742,.297,.289],crocFace:[-.75,-.75,.5,.813],thicket:[-1,-.727,.875,.578],banana:[-1,-1,.344,.406],signCroc:[-1,-.703,.625,.172],sheep:[-.875,-.914,.766,.859],graze:[-.859,-.977,.859,.859],doze:[-.938,-.992,.938,.977],turbine:[-.969,-.711,.188,.188],shed:[-.906,-.961,.531,.547],fence:[-1,-.352,.938,.344],bale:[-1,-.797,.781,.789],pine:[-.961,-.672,.195,.195],homestead:[-.813,-.586,.852,.477],signpost:[-1,-.602,.273,.25],bigBody:[-1,-.672,.375,.211],swing:[-.969,-.711,.188,.188],posy:[-.992,-.992,1,1],spike:[-1,-.969,.969,.961],snowman:[-1,-.797,.617,.594],welcome:[-1,-.719,.742,.188],cow:[-1,-1,.516,.68],cowGraze:[-.789,-.953,.594,.813]},$x=[2.073639537722758,-2.073639537722758],Jx={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},ur={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#fbd02a",wattleLeaf:"#7ea25a",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c",wagonBody:"#dfc08c",wagonRoof:"#f6f1e6",swag:"#5f7f4a",jerry:"#d8402c",taxiBody:"#f8c51f",taxiSign:"#ff9d2e",limoBody:"#f7f3ee",limoRoof:"#ece5da",busTop:"#f7f4ec",busBlue:"#2f7fd0",busGold:"#f9c32b",signRed:"#dd3127",farmRed:"#d92f22",dumpYellow:"#f2a713",dumpDark:"#c47f0c",ore:"#b8482a",oreLight:"#cf6238",digOrange:"#f0781c",digDark:"#4a4453",postRed:"#dc2c22",crate:"#3b8fd8",crateDark:"#2c74b8",whip:"#ff8a1e",hoverRed:"#e23222",hoverYellow:"#fccb22",skirting:"#3a3548",hull:"#6fa8dc",hullPale:"#dfe9f2",shipRed:"#e8402e",starGold:"#ffd23c",hideWhite:"#f8f3e8",hideBlack:"#36303a",cowPink:"#f0a79a",horsey:"#fbf7f2",horseyShade:"#eadff0",maneBlue:"#7cc4ee",manePurple:"#b48be6",manePink:"#f79cc8",maneGold:"#ffd76a",hornGold:"#f8bf2c",camelTan:"#d49a5a",camelLight:"#e8bd84",camelTuft:"#a56a36",rugBlue:"#3a7fc4",rugRed:"#cf3b2c",rugCream:"#f4e2bf",lash:"#4a3226"};var{sin:Nd,cos:Zx,abs:Fw,PI:Iu}=Math,bo=(n,e,t)=>{let i=t<=n?0:t>=e?1:(t-n)/(e-n);return i*i*(3-2*i)},Ow=480,Yo=2*Iu/Ow,Ds=[[8,1,.9],[2.6,3,2.2]],Kx=34,Ru=[180,330],Cu=[870,1020],Ud=204;var jx=5.6,Hn=n=>n<=Ru[0]||n>=Cu[1]?0:Kx*(bo(Ru[0],Ru[1],n)-bo(Cu[0],Cu[1],n)),Jn=n=>Ds[0][0]*Nd(Ds[0][1]*Yo*n+Ds[0][2])+Ds[1][0]*Nd(Ds[1][1]*Yo*n+Ds[1][2]),Va=(n,e)=>Jn(n)+e*Hn(n),rt={on:!1,shift:0,m:0,lane:0};function hr(n,e){let t=rt.on&&n>330&&n<870,i=rt.on?Hn(n):0,s=Fw(e)-i,r=0;if(t&&(r=bo(0,.9,.5+.5*Zx((n-375)/90*2*Iu))*jx*(1-bo(-22,-3,e))*(1-bo(34,106,s))+(.5-.5*Zx((n-330)/60*2*Iu))*.9*bo(3,22,e)*(1-bo(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=bo(15,58,s)*(1-bo(62,104,s))*(5.2+3.1*Nd(n*Yo*3+o)+1.5*Nd(n*Yo*7+o*2.3))}return r}var Kr=(n,e)=>{let t=rt.shift-e;return hr(t,n-Jn(t))},ds=n=>{let e=n.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},Qx=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${ds(Ds[0][0])} * sin(${ds(Ds[0][1]*Yo)} * s + ${ds(Ds[0][2])}) + ${ds(Ds[1][0])} * sin(${ds(Ds[1][1]*Yo)} * s + ${ds(Ds[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${ds(Kx)} * (smoothstep(${ds(Ru[0])}, ${ds(Ru[1])}, run) - smoothstep(${ds(Cu[0])}, ${ds(Cu[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${ds(2*Iu/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${ds(2*Iu/60)});
  return inside * (big * ${ds(jx)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${ds(Yo*3)} + side) + 1.5 * sin(run * ${ds(Yo*7)} + side * 2.3));
}
`;var So=n=>{let e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255);return new he(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var Lu=new he(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),kw="#f2b067",un=(...n)=>new he(...n),ps=[{sky:[un(.957,.694,.396),un(.892,.7,.462),un(.725,.69,.625),un(.44,.655,.735),un(.285,.615,.755),un(1,.885,.63)],light:{uSunC:un(1.12,.9,.66),uSkyC:un(.4,.42,.56),uGndC:un(.46,.24,.16),uRimC:un(1,.55,.22),uFogC:So(kw)},dust:[.8,.29,.12]},{sky:[un(.985,.8,.765),un(.955,.795,.8),un(.825,.79,.86),un(.555,.745,.9),un(.36,.665,.88),un(1,.945,.84)],light:{uSunC:un(1.1,.97,.8),uSkyC:un(.44,.47,.6),uGndC:un(.3,.34,.17),uRimC:un(.95,.66,.46),uFogC:So("#f3cbbd")},dust:[.5,.25,.12]},{sky:[un(.975,.62,.66),un(.83,.525,.73),un(.56,.415,.76),un(.34,.335,.69),un(.185,.215,.53),un(.9,.7,.86)],light:{uSunC:un(1,.93,.98),uSkyC:un(.46,.46,.76),uGndC:un(.27,.27,.34),uRimC:un(.85,.66,1),uFogC:So("#c08fc4")},mist:So("#d3bfdb"),dust:[.42,.21,.17]},{sky:[un(.975,.93,.815),un(.9,.915,.87),un(.745,.865,.92),un(.455,.725,.925),un(.255,.59,.88),un(1,.965,.84)],light:{uSunC:un(1.13,1.02,.82),uSkyC:un(.43,.5,.62),uGndC:un(.31,.36,.18),uRimC:un(.95,.8,.54),uFogC:So("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[un(.93,.925,.945),un(.89,.905,.94),un(.825,.865,.93),un(.69,.775,.89),un(.56,.675,.84),un(.985,.96,.945)]}],Rt={uL:{value:new he(...wn)},uSunDir:{value:Lu.clone()},uSunC:{value:ps[0].light.uSunC.clone()},uSkyC:{value:ps[0].light.uSkyC.clone()},uGndC:{value:ps[0].light.uGndC.clone()},uRimC:{value:ps[0].light.uRimC.clone()},uFogC:{value:ps[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new ai},uHills:{value:new yn},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:un(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:ps[0].sky}};function ty(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],i=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,i[a]=s/2147483647;let r=(a,u,g)=>i[a*57+u*911+g*1733+a*u%13*71&4095],o=new Float32Array(256*256*4);for(let[a,u]of t)for(let g=0;g<256;g++){let m=g/256*a,d=Math.floor(m),x=(d+1)%a,_=m-d;_=_*_*(3-2*_);for(let E=0;E<256;E++){let p=E/256*a,h=Math.floor(p),b=(h+1)%a,M=p-h;M=M*M*(3-2*M);for(let w=0;w<4;w++){let R=r(h,d,w+a),v=r(b,d,w+a),f=r(h,x,w+a),y=r(b,x,w+a),T=R+(v-R)*M;o[(g*256+E)*4+w]+=u*(T+(f+(y-f)*M-T)*_)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let l=new Ys(e,256,256,ws);return l.wrapS=l.wrapT=zo,l.magFilter=wi,l.minFilter=cr,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var xm=n=>n<0?0:n>1?1:n*n*(3-2*n);function ny(){let t=new Float32Array(262144),i=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,l=(E,p,h)=>{let b=Float32Array.from({length:p*p},o);for(let M=0;M<512;M++){let w=M/512*p,R=w|0,v=(R+1)%p,f=w-R;f=f*f*(3-2*f);for(let y=0;y<512;y++){let T=y/512*p,I=T|0,L=(I+1)%p,V=T-I;V=V*V*(3-2*V);let U=b[R*p+I],X=b[R*p+L],B=b[v*p+I],H=b[v*p+L],C=U+(X-U)*V;E[M*512+y]+=h*(C+(B+(H-B)*V-C)*f-.5)}}};l(i,5,.75),l(i,13,.45),l(t,7,9),l(t,19,2.2);let a=Array.from({length:6},()=>o()*9);for(let E=0;E<120;E++){let p=o()*6.283,h=Math.cos(p),b=Math.sin(p),M=E%9===2,w=M?48+o()*30:24+o()*30,R=M?19+o()*9:w*(.6+o()*.3),v=Math.floor(o()*512),f=Math.floor(o()*512),y=2.3+o()*2.4,T=(o()-.5)*2.6,I=o()*9,L=E%11===3,V=Math.ceil(w*1.35),U=t[f*512+v];for(let X=-V;X<=V;X++)for(let B=-V;B<=V;B++){let H=(B*h+X*b)/w,C=(X*h-B*b)/R,Y=1+.1*Math.sin(Math.atan2(C,H)*2+I)+.06*Math.sin(Math.atan2(C,H)*3+I*2),z=Math.sqrt(H*H+C*C)/Y;if(z>1.34)continue;let F=(f+X&511)*512+(v+B&511),Z=xm((1.12-z)/.62)*.82,ce=Math.exp(-(z-1.06)*(z-1.06)*26);t[F]+=(U-y*(1-z*z*.8)+T*H-t[F])*Z+.42*ce,L&&z<.7&&(t[F]+=.17*xm((.7-z)/.4)*Math.sin(X*1.15+5*Math.exp(-B*B/160)+Math.sin(B*.2+a[E%6])*1.4)*xm(.5+.7*Math.sin(B*.31+I)+.6*Math.sin(X*.23+I*2)))}}for(let E=0;E<16;E++){let p=o()*512,h=o()*512,b=o()*6.283,M=(o()-.5)*.12,w=7+o()*16;for(let R=0;R<w;R++){b+=M,p+=Math.cos(b),h+=Math.sin(b);let v=Math.sin((R+.5)/w*Math.PI);for(let f=-4;f<=4;f++)for(let y=-4;y<=4;y++){let T=Math.round(p)+y-p,I=Math.round(h)+f-h,L=T*T+I*I;t[(Math.round(h)+f&511)*512+(Math.round(p)+y&511)]-=.16*v*Math.exp(-L/2.6)}}}l(t,59,.4),l(t,101,.16);let u=E=>E/(1+Math.abs(E)*1.7),g=E=>Math.max(0,Math.min(255,Math.round(E*255)));for(let E=0;E<512;E++)for(let p=0;p<512;p++){let h=E*512+p,b=t[E*512+(p+1&511)]-t[E*512+(p-1&511)],M=t[(E+1&511)*512+p]-t[(E-1&511)*512+p];s[h*4]=g(.5+u(b*.44)),s[h*4+1]=g(.5+u(M*.44)),s[h*4+2]=g(.55+t[h]*.045),s[h*4+3]=g(.5+i[h])}let m=new Ys(s,512,512,ws);m.wrapS=m.wrapT=zo,m.magFilter=wi,m.minFilter=cr,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0;let d=512/4,x=new Uint8Array(d*d*4);for(let E=0;E<d;E++)for(let p=0;p<d;p++)for(let h=0;h<4;h++){let b=0;for(let M=-2;M<6;M++)for(let w=-2;w<6;w++)b+=s[((E*4+M&511)*512+(p*4+w&511))*4+h];x[(E*d+p)*4+h]=Math.round(b/64)}let _=new Ys(x,d,d,ws);return _.wrapS=_.wrapT=zo,_.magFilter=_.minFilter=wi,_.needsUpdate=!0,Rt.uSoft.value=_,m}var iy=25,ym=36e-5,zw=(n,e,t)=>ym*Math.max(0,Math.hypot(n-t.x,e-t.z)-iy)**2,$o=44,sy=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${$o}.0, d)); }`,ry=12*Math.PI/480,Du=n=>{let e=Rt.uHeave.value;return e.x*(.5-.5*Math.cos(n*ry+e.y))},vm=(n,e,t)=>Du(e)+(Rt.uHills.value.x?Kr(n,e):0)-Rt.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(n-t.x)-14))**2,cc=(n,e,t)=>vm(n,e,t)-zw(n,e,t),Od=`uniform float uBend; uniform vec4 uHeave; ${Qx}
#ifdef HIGH
attribute float high;
#endif
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${iy}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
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
  w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${ry.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,Bw=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${sy}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${Od}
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
}`,Hw=`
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
}`;function ot({tint:n=[1,1,1],lump:e=.5,freq:t=.62,glow:i=0,ground:s=!1,water:r=!1,neck:o=null,paint:l=!1,round:a=l,backdrop:u=!1,up:g=!1,haze:m=.3,tracks:d=!1,foam:x=!1,melt:_=!1,baked:E=!1,stiff:p=!1,snowy:h=!1,high:b=!1}={}){let M=new Pi({vertexShader:Bw,fragmentShader:Hw,defines:{},uniforms:{...Rt,uTint:{value:new he(...n)},uLump:{value:e},uFreq:{value:t},uGlow:{value:i},uHaze:{value:m}}});return(s||r)&&(M.defines.GROUND=1),r&&(M.defines.WATER=1),o&&(M.defines.NECK=1,M.uniforms.uP={value:o}),l&&(M.defines.PAINT=1,M.uniforms.uKind={value:0}),a&&(M.defines.ROUND=1),u&&(M.defines.BACKDROP=1),g&&(M.defines.UP=1),d&&(M.defines.TRACKS=1),x&&(M.defines.FOAM=1),E&&(M.defines.BAKED=1),p&&(M.defines.STIFF=1),h&&(M.defines.SNOWY=1),b&&(M.defines.HIGH=1),_&&(M.defines.MELT=1,M.uniforms.uMelt={value:new he(..._)}),M}function kn(n,e=.62,t=!1){return new Pi({defines:t?{BAKED:1,STIFF:1}:{},blending:kf,blendSrc:du,blendDst:Bf,blendSrcAlpha:du,blendDstAlpha:zf,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:n},k:{value:e},uShade:Rt.uShade,uDusk:Rt.uDusk,uBend:Rt.uBend,uHeave:Rt.uHeave,uHills:Rt.uHills,uMist:Rt.uMist},vertexShader:`varying vec3 vT; ${Od} ${sy}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function oy(){let n=new dt(new au(1,48,20,0,Math.PI*2,0,Math.PI*.6),new Pi({side:ts,depthWrite:!1,uniforms:{uSoft:Rt.uSoft,uSunDir:Rt.uSunDir,uFogC:Rt.uFogC,uStorm:Rt.uStorm,uFlash:Rt.uFlash,uMist:Rt.uMist,uSky:Rt.uSky,uMoon:Rt.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-10,n}function uc(n){let e=new Uint32Array(n,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,s={};for(let r in t){if(r==="_spots")continue;let o=t[r],l=new Int16Array(n,i+o.p,o.n*4),a=new Float32Array(o.n*3),u=o.s/32767;for(let g=0;g<o.n;g++)a[g*3]=l[g*4]*u,a[g*3+1]=l[g*4+1]*u,a[g*3+2]=l[g*4+2]*u;s[r]={n:o.n,pos:a,nrm:new Int8Array(n,i+o.r,o.n*4),col:new Uint8Array(n,i+o.c,o.n*4),idx:new Uint16Array(n,i+o.i,o.t)}}return s}function Nt(n){let e=new Ei;return e.setAttribute("position",new Xn(n.pos,3)),e.setAttribute("nrm",new Xn(n.nrm,4,!0)),e.setAttribute("col",new Xn(n.col,4,!0)),n.high&&e.setAttribute("high",new Xn(n.high,1,!0)),e.setIndex(new Xn(n.idx,1)),e.computeBoundingSphere(),e}function xi(n){let e=0,t=0;for(let o of n)e+=o.m.n,t+=o.m.idx.length;let i={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)};n.some(o=>o.foot!==void 0)&&(i.high=new Uint16Array(e));let s=0,r=0;for(let{m:o,x:l=0,y:a=0,z:u=0,s:g=1,r:m=0,tint:d=1,foot:x=0}of n){let _=Math.cos(m)*g,E=Math.sin(m)*g,p=Math.cos(m),h=Math.sin(m);for(let b=0;b<o.n;b++){let M=s+b,w=o.pos[b*3],R=o.pos[b*3+2],v=o.nrm[b*4],f=o.nrm[b*4+2];i.pos[M*3]=w*_+R*E+l,i.pos[M*3+1]=o.pos[b*3+1]*g+a,i.pos[M*3+2]=R*_-w*E+u,i.high&&(i.high[M]=Math.max(0,Math.min(1,(i.pos[M*3+1]-x)/16))*65535),i.nrm[M*4]=v*p+f*h,i.nrm[M*4+1]=o.nrm[b*4+1],i.nrm[M*4+2]=f*p-v*h,i.nrm[M*4+3]=o.nrm[b*4+3];for(let y=0;y<3;y++)i.col[M*4+y]=Math.min(255,o.col[b*4+y]*d);i.col[M*4+3]=o.col[b*4+3]}for(let b=0;b<o.idx.length;b++)i.idx[r+b]=o.idx[b]+s;s+=o.n,r+=o.idx.length}return i}function kd(n){let e=n.slice().sort((a,u)=>(u.key??u.z??0)-(a.key??a.z??0)),t=xi(e),i=e.length,s={z0:new Float32Array(i),z1:new Float32Array(i),x0:new Float32Array(i),x1:new Float32Array(i),at:new Uint32Array(i+1)},r=0,o=0;e.forEach(({m:a},u)=>{let g=1e9,m=-1e9,d=1e9,x=-1e9;for(let _=r;_<r+a.n;_++){let E=t.pos[_*3],p=t.pos[_*3+2];p<g&&(g=p),p>m&&(m=p),E<d&&(d=E),E>x&&(x=E)}s.x0[u]=d,s.x1[u]=x,s.z0[u]=g,s.z1[u]=m,r+=a.n,s.at[u+1]=o+=a.idx.length});let l=Nt(t);return l.marks=s,l}function zd(n,e=3){let t=n.idx.length/3,i=new Int16Array(t),s=new Float32Array(t),r=1e9,o=-1e9;for(let d=0;d<t;d++){let[x,_,E]=[0,1,2].map(p=>n.pos[n.idx[d*3+p]*3+2]);s[d]=Math.min(x,_,E),i[d]=Math.floor(-Math.max(x,_,E)/e),r=Math.min(r,i[d]),o=Math.max(o,i[d])}let l=o-r+1,a={z0:new Float32Array(l).fill(1e9),z1:new Float32Array(l),at:new Uint32Array(l+1)},u=new n.idx.constructor(n.idx.length);for(let d=0;d<t;d++)a.at[i[d]-r+1]+=3;for(let d=0;d<l;d++)a.at[d+1]+=a.at[d];let g=a.at.slice();for(let d=0;d<t;d++){let x=i[d]-r;u.set(n.idx.subarray(d*3,d*3+3),g[x]),g[x]+=3,a.z0[x]=Math.min(a.z0[x],s[d])}for(let d=0;d<l;d++)a.z1[d]=-(d+r)*e;let m=Nt({...n,idx:u});return m.marks=a,m}var Cr=[0,0],Pu=({z0:n,z1:e},t,i,s=0,r=n.length)=>{for(;s<r&&(n[s]>i||e[s]<t);)s++;for(;r>s&&(n[r-1]>i||e[r-1]<t);)r--;return Cr[0]=s,Cr[1]=r,r>s},ey=({x0:n,x1:e,z0:t,z1:i},s,r,o)=>{for(let[l,a,u]of o)if(l*(l>0?e[s]:n[s])+a*((a>0?i[s]:t[s])+r)+u<-2.5)return!1;return!0},Vw=(n,e,{sides:t})=>{let[i,s]=Cr;for(;i<s&&!ey(n,i,e,t);)i++;for(;s>i&&!ey(n,s-1,e,t);)s--;return Cr[0]=i,Cr[1]=s,s>i},jr=new he,Fd=new he;function ay(n,e,t){let i=n.position.z,s=i,r=i;n.updateMatrixWorld(),n.getWorldDirection(Fd);for(let a of[-1,1])for(let u of[-1,1]){jr.set(a,u,.5).unproject(n).sub(n.position);let g=i+jr.z*e/jr.dot(Fd);s=Math.min(s,g),r=Math.max(r,g)}t.lo=s-3,t.hi=r+3,t.z=i;let{x:o,y:l}=n.position;for(let a of[0,1]){let u=0,g=0,m=-1e9;for(let x of[-1,1]){jr.set(a?1:-1,x,.5).unproject(n).sub(n.position);let _=Math.hypot(jr.x,jr.z),E=(a?jr.z:-jr.z)/_,p=(a?-jr.x:jr.x)/_,h=E*Fd.x+p*Fd.z;h>m&&(m=h,u=E,g=p)}let d=t.sides[a];d[0]=u,d[1]=g,d[2]=-(u*o+g*i)}return t}function ly(n,e,{lo:t,hi:i}){if(Pu(n.geometry.marks,t-e,i-e)){let{at:s}=n.geometry.marks;n.geometry.setDrawRange(s[Cr[0]],s[Cr[1]]-s[Cr[0]]),n.visible=!0}else n.visible=!1}function Bd(n,e,t,i,s,r,o,l){let a=n.geometry,u=a.marks,g=t.z-e,m=Math.max(t.lo-e,s&&!i?g+s:g-r),d=Math.min(t.hi-e,s&&i?g-s:g+r);if(!Pu(u,m,d)||!Vw(u,e,t)){n.visible=!1;return}let[x,_]=Cr,E=_,p=_,h=_,b=_;o&&Pu(u,i?g-o[1]:-1e9,i?1e9:g+o[1],x,_)&&([E,p]=Cr),l&&(i?Pu(u,-1e9,g-l[0],x,_):Pu(u,g+l[0],1e9,x,_))&&([h,b]=Cr);let M=n.pool||=Array.from({length:5},()=>({start:0,count:0,materialIndex:0})),w=a.groups,R=0,v=x;for(w.length=0;v<_&&R<5;){let f=v>=E&&v<p,y=!f&&v>=h&&v<b,T=f?1:y?n.material.length>2?2:1:0,I=_;for(let V of[E,p,h,b])V>v&&V<I&&(I=V);let L=M[R];R&&M[R-1].materialIndex===T?M[R-1].count+=u.at[I]-u.at[v]:(L.start=u.at[v],L.count=u.at[I]-u.at[v],L.materialIndex=T,w.push(L),R++),v=I}n.visible=!0}var nn=480,wt=60,Ln=4.7,Ns=450,uy=8,Wa=205,Ko=275,Ks=160,Us=62,cy=(n,e)=>(n=(n%nn+nn)%nn,Math.abs(n-Ns)<17||Math.abs(n-Us)<5&&Math.abs(e)<17||Math.abs(n-Wa)<17&&Math.abs(e)<24||Math.abs(n-Ko)<14&&e>2&&e<15||Math.abs(n-Ks)<14&&Math.abs(e)<9),Mo=Math.PI*2/nn,hy=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],Ds],[Jo,Zo]=hy[0],Ir=n=>{[Jo,Zo]=hy[n]},on=n=>Jo[0]*Math.sin(Jo[1]*Mo*n+Jo[2])+Zo[0]*Math.sin(Zo[1]*Mo*n+Zo[2])+(rt.m?rt.m*Hn(n+rt.shift):0),ms=n=>Jo[0]*Jo[1]*Mo*Math.cos(Jo[1]*Mo*n+Jo[2])+Zo[0]*Zo[1]*Mo*Math.cos(Zo[1]*Mo*n+Zo[2])+(rt.m?rt.m*(Hn(n+rt.shift+.5)-Hn(n+rt.shift-.5)):0),Vi=n=>()=>(n=n*16807%2147483647,n/2147483647),hc=(n,e)=>.22*Math.sin(Mo*17*n+e)+.14*Math.sin(Mo*41*n+e*2.3)+.075*Math.sin(Mo*97*n+e*5.1),Tn=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Mm=Tn("#ff9d5c"),fy=Tn("#c45f40"),Ww=Tn("#ad4f36"),Gw=Tn("#db7a50"),qw=[Mm,fy,Ww,Gw],wm=([n,e,t,i])=>[[-Ln-.16,0,.15,n,1],[-Ln-.03,.02,1.1,n,1],[-Ln,.05,1.5,i,1],[-Ln+.14,.13,.55,i,1],[-Ln+.36,.15,-.1,e,1],[-Ln+.68,.07,-.32,e,1],[-Ln+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[Ln-1.15,0,.04,e,2],[Ln-.68,.07,.32,e,2],[Ln-.36,.15,.1,e,2],[Ln-.14,.13,-.55,i,2],[Ln,.05,-1.5,i,2],[Ln+.03,.02,-1.1,n,2],[Ln+.16,0,-.15,n,2]];function Nu(n,e,t=qw,i=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(x=>[-x,0,0,r]),...wm(t),...s.slice().reverse().map(x=>[x,0,0,r])],l=(e+1)*o.length,a=new Float32Array(l*3),u=new Int8Array(l*4),g=new Uint8Array(l*4),m=[],d=0;for(let x=0;x<=e;x++)for(let _=0;_<o.length;_++,d++){let E=n*wt+x/e*wt,[p,h,b,M,w,R=0]=o[_],v=i?Math.min(1,Math.max(0,(Math.abs((E%nn+nn)%nn-Ns)-9.6)/3)):1,f=h*v,y=b*v;a.set([on(E)+p+(w?hc(E,w):0),f,-x/e*wt],d*3);let T=Math.hypot(y,1);if(u.set([-y/T*127,127/T,0,127-32*R],d*4),g.set([M[0],M[1],M[2],255],d*4),x<e&&_<o.length-1){let I=d,L=d+o.length;m.push(I,I+1,L,L,I+1,L+1)}}return{n:l,pos:a,nrm:u,col:g,idx:new Uint16Array(m)}}function Uu(){let i=nn/.25,s=new Uint8Array(93*i),r=(o,l)=>l<-46||l>46?0:s[(o%i+i)%i*93+l+46];return{press(o,l){let a=o.attributes.position.array,u=o.index.array;for(let g=0;g<u.length;g+=3){let m=u[g]*3,d=u[g+1]*3,x=u[g+2]*3,_=a[m+1],E=a[d+1],p=a[x+1];if(Math.max(_,E,p)<.012)continue;let h=a[m],b=a[d],M=a[x],w=-a[m+2],R=-a[d+2],v=-a[x+2],f=(R-v)*(h-M)+(M-b)*(w-v);if(!(Math.abs(f)<1e-9))for(let y=Math.ceil(Math.min(w,R,v)/.25);y<=Math.max(w,R,v)/.25;y++){let T=y*.25,I=on(l*wt+T);for(let L=Math.max(-46,Math.ceil((Math.min(h,b,M)-I)/.25));L<=Math.min(46,(Math.max(h,b,M)-I)/.25);L++){let V=I+L*.25,U=((R-v)*(V-M)+(M-b)*(T-v))/f,X=((v-w)*(V-M)+(h-M)*(T-v))/f;if(U<-.001||X<-.001||U+X>1.001)continue;let B=Math.round((U*_+X*E+(1-U-X)*p)*500),H=((y+l*wt/.25)%i+i)%i*93+L+46;B>s[H]&&(s[H]=Math.min(255,B))}}}},at(o,l){let a=o/.25,u=l/.25,g=Math.floor(a),m=Math.floor(u),d=a-g,x=u-m;return((r(g,m)*(1-x)+r(g,m+1)*x)*(1-d)+(r(g+1,m)*(1-x)+r(g+1,m+1)*x)*d)/500}}}var _m=n=>Ns+6*Math.sin(n*.03)*Math.min(1,Math.abs(n)/14),bm=n=>uy+1.4*Math.sin(n*.06+1)*Math.min(1,Math.abs(n)/10);function Xw(n){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,Ln+.01,Ln,3,1.5],t=[...e.map(p=>-p),0,...e.slice().reverse()],i=Tn("#c98350"),s=Tn("#9c4a30"),r=Tn("#3f9fd8"),o=Tn("#2f86c6"),l=_m,a=bm,u=[],g=[],m=[],d=[],x=(p,h,b,M,w)=>{let R=Math.abs(h)<Ln+.1&&Math.abs(h)>Ln-.1;u.push(on(p)+h+(R?hc(p,h<0?1:2):0),b,-(p-420));let v=Math.hypot(1,M);g.push(0,127/v,M/v*127,127),m.push(...w,255)},_=p=>{let h=u.length/3;p.forEach((b,M)=>t.forEach((w,R)=>{if(b(w),M&&R){let v=h+M*t.length+R,f=v-t.length,y=u[v*3+2]<u[f*3+2];d.push(...y?[f-1,f,v-1,f,v,v-1]:[f-1,v-1,f,f,v-1,v])}}))},E=p=>Math.abs(p)<=Ln;if(n)_([-1,-.6,0,.6,1].map(p=>h=>x(l(h)+p*(a(h)-.1),h,.075,0,Math.abs(p)===1?r:o)));else for(let p of[-1,1])_([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([h,b,M],w)=>R=>x(l(R)+p*(a(R)+h),R,b<0?b:b*(E(R)?.45:1),M*p*(E(R)?.5:1),E(R)?w>2?s:fy:w>2?i:Mm)));return{n:u.length/3,pos:new Float32Array(u),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(d)}}function Sm(n,e,t,i,s,r){let o=(t+1)*i,l={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(i-1)*6)},a=Tn(s),u=Tn(r),g=(m,d)=>{let x=Math.min(1,Math.max(0,m/t)),_=n(x),E=n(Math.min(1,x+.01)),p=n(Math.max(0,x-.01)),h=E[0]-p[0],b=E[1]-p[1],M=Math.hypot(h,b)||1,w=-.25+d/(i-1)*(Math.PI+.5),R=e(x,w);return[_[0]-b/M*Math.cos(w)*R,Math.sin(w)*R*.82,_[1]+h/M*Math.cos(w)*R]};for(let m=0,d=0,x=0;m<=t;m++)for(let _=0;_<i;_++,d++){let E=g(m,_),p=g(Math.max(0,m-.3),_),h=g(Math.min(t,m+.3),_),b=g(m,_-.3),M=g(m,_+.3),w=h.map((T,I)=>T-p[I]),R=M.map((T,I)=>T-b[I]),v=[w[1]*R[2]-w[2]*R[1],w[2]*R[0]-w[0]*R[2],w[0]*R[1]-w[1]*R[0]],f=Math.hypot(...v)||1;v=v.map(T=>T/f),v[1]<0&&_>0&&_<i-1&&(v=v.map(T=>-T));let y=Math.min(1,Math.max(0,1.15-E[1]/(e(.5,1.5)*.6)));l.pos.set(E,d*3),l.nrm.set([v[0]*127,v[1]*127,v[2]*127,127-y*45],d*4),l.col.set([...a.map((T,I)=>T+(u[I]-T)*y),255-y*105],d*4),m&&_&&(l.idx.set([d-i-1,d-1,d-i,d-i,d-1,d],x),x+=6)}return l}function Yw(){let n=Vi(77),e=[];for(let t=0;t<4;t++)for(let i=-64+n()*5;i<64;i+=6.4+n()*3.6){let s=_m(i)+((t-1.5)/1.9+(n()-.5)*.12)*(bm(i)-.6),r=1.5+n()*1.5,o=n()*9,l=(n()-.5)*.22,a=.2+n()*.1,u=Math.abs(i)<36,g=m=>.3*Math.sin((m*2-1)*2.4+o);for(let m of[0,1]){let d=r*(m?.78:1),x=m?-.3-a*.5:0;e.push({m:Sm(_=>[-Math.cos(_*Math.PI)*d+x*.7,g(.5-.5*Math.cos(_*Math.PI))+x],(_,E)=>a*(m?1.05:1)*Math.sqrt(Math.sin(_*Math.PI))*(1-.25*Math.cos(_*Math.PI)**2)*(1+.13*Math.sin(_*9+o)+.08*Math.sin(_*17+E*2+o))+.004,u?11:7,u?6:5,m?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:on(s)+i,y:.075,z:-(s-420),r:l})}}for(let t of[-1,1])e.push({m:Sm(i=>{let s=-66+i*132,r=_m(s)+t*(bm(s)+.04+.07*Math.sin(s*1.7+t));return[on(r)+s,-(r-420)]},(i,s)=>{let r=-66+i*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return xi(e)}function $w(){let n=[];for(let e of[-1,1])for(let t of[-1,1]){let i=uy+.35,s=15,r=Sm(o=>{let l=Ns+t*Jw(i,s,o);return[on(l)+e*(Ln-.3)+hc(l,e<0?1:2),-(l-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;n.push({m:r,y:-.13})}return n}var Jw=(n,e,t)=>n+(e-n)*t;function Qr(n,e,t,i=e,s=!1){let r=Vi(n*7919+13),o=[2,3,5].map(E=>[E,r()*6.283,.13/Math.sqrt(E)*(.6+.8*r())]),l=s?9:18,a=s?[[1,.2,.5]]:[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],u=[],g=[],m=[],d=[];a.forEach(([E,p,h],b)=>{for(let M=0;M<=l;M++){let w=M/l*Math.PI*2,R=E*o.reduce((f,[y,T,I])=>f+I*Math.sin(y*w+T),1),v=Math.hypot(1,h);if(u.push(Math.cos(w)*R,p*t,Math.sin(w)*R*.8),g.push(Math.cos(w)*h/v*127,127/v,Math.sin(w)*h/v*127,127),m.push(...b<2?i:e,b?255:190),b&&M<l){let f=b*(l+1)+M,y=f-l-1;d.push(y,f,y+1,y+1,f,f+1)}}});let x=u.length/3,_=(a.length-1)*(l+1);u.push(0,t*.92,0),g.push(0,127,0,127),m.push(...e,255);for(let E=0;E<l;E++)d.push(_+E,x,_+E+1);return{n:x+1,pos:new Float32Array(u),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(d)}}function Em(n,e,t=_o,i=1){if(i>1)return Zw(n,e,t,i);let s=n.length,r=new Float32Array(s*12),o=new Float32Array(s*8),l=new Uint16Array(s*6);n.forEach(({name:u,x:g,z:m,s:d},x)=>{let _=t[u]*d,E=e.indexOf(u),p=E%4/4,h=1-(E>>2)/4,[b,M,w,R]=Au[u];[[b,M],[w,M],[w,R],[b,R]].forEach(([v,f],y)=>{r.set([g+v*_,.02,m+f*_],(x*4+y)*3),o.set([p+(v+1)/8,h-(f+1)/8],(x*4+y)*2)}),l.set([0,2,1,0,3,2].map(v=>v+x*4),x*6)});let a=new Ei;return a.setAttribute("position",new Xn(r,3)),a.setAttribute("uv",new Xn(o,2)),a.setIndex(new Xn(l,1)),a.computeBoundingSphere(),a}function Zw(n,e,t,i){let s=[],r=[],o=[];for(let{name:a,x:u,z:g,s:m}of n){let d=t[a]*m,x=e.indexOf(a),_=s.length/3,[E,p,h,b]=Au[a],M=d*(h-E)>7?i:d>4?2:1;for(let w=0;w<=M;w++)for(let R=0;R<=M;R++){let v=E+R/M*(h-E),f=p+w/M*(b-p);if(s.push(u+v*d,.02,g+f*d),r.push(x%4/4+(v+1)/8,1-(x>>2)/4-(f+1)/8),R<M&&w<M){let y=_+w*(M+1)+R,T=y+M+1;o.push(y,T,y+1,y+1,T,T+1)}}}let l=new Ei;return l.setAttribute("position",new Xn(new Float32Array(s),3)),l.setAttribute("uv",new Xn(new Float32Array(r),2)),l.setIndex(s.length/3>65535?new Xn(new Uint32Array(o),1):new Xn(new Uint16Array(o),1)),l.computeBoundingSphere(),l}function Ga(n,e){let i=[],s=[],r=[],o=[],l=[30,50,70,90,110,130,155,190,240,320];l.forEach((u,g)=>{for(let m=0;m<=40;m++){let d=m/40*Math.PI*2;if(i.push(Math.sin(d)*u,-.3,-Math.cos(d)*u),s.push(0,127,0,127),r.push(...n,255),g<l.length-1&&m<40){let x=g*41+m,_=x+40+1;o.push(x,x+1,_,_,x+1,_+1)}}});let a=new dt(Nt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return a.frustumCulled=!1,a.renderOrder=-8,a}function dy(n,e,t){let i=Uu(),s={ground:ot({ground:!0,lump:.5}),floor:ot({ground:!0,tracks:!0,lump:.5}),dunes:ot({round:!0,lump:.55,freq:.085}),stuff:ot({lump:.5,freq:.24}),back:ot({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:ot({foam:!0,round:!0,lump:.6,freq:.3}),shade:kn(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new mt;n.add(r);let o=ot({water:!0,lump:.5}),l=ot({ground:!0,lump:.4}),a=Object.keys(_o),u=[],g=[],m=null,d=Tn("#3f97cc"),x=Tn("#7cc3e6");for(let v=0;v<nn/wt;v++){let f=Vi(1e3+v*77),y=[],T=[],I=[],L=[],V=[],U=Vi(500+v*131),X=(Z,ce,j,$,pe,xe,Re=.25)=>{for(let k=0;k<12;k++){let re=f()*wt,fe=v*wt+re,ue=ce*(j+($-j)*Math.pow(f(),1.4)),be=pe+(xe-pe)*f(),Ee=on(fe)+ue,We=-re,et=(Z.startsWith("gum")?5.5:1.6)*be;if(!(cy(fe,ue)||Math.abs(ue)-Math.abs(ms(fe))*2<j-.5||y.some(De=>Math.hypot(De.x-Ee,De.z-We)<et+De.room))){y.push({n:Z,x:Ee,z:We,s:be,r:(f()-.5)*Re*2,tint:.94+f()*.1,room:et*.6}),_o[Z]&&T.push({name:Z,x:Ee,z:We,s:be});return}}},B=()=>f()<.5?-1:1,H=Z=>Z[Math.floor(f()*Z.length)];for(let Z of[-1,1])if(U()<.75){let ce=U()*wt,j=v*wt+ce,$=Z*(34+U()*22),pe=.8+U()*.6;if(Math.abs((j%nn+nn)%nn-Ns)<32)continue;let xe=on(j)+$;y.push({x:xe,z:-ce,room:11*pe}),L.push({x:xe,z:-ce,s:pe,r:(U()-.5)*.9}),T.push({name:"dune",x:xe,z:-ce,s:pe})}for(let Z=0;Z<13;Z++){let ce=U()*wt,j=v*wt+ce,$=1.6+U()*U()*5,pe=U()<.5?-1:1,xe=pe*(Ln+3.6+$*1.3+U()*34);if(Math.abs((j%nn+nn)%nn-Ns)<14+$*1.3||Math.abs(xe)-Math.abs(ms(j))*$<Ln+$*1.3)continue;let Re=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(U()*4)];I.push({m:Qr(v*20+Z,Re,.15/$),x:on(j)+xe,z:-ce,s:$,r:U()*6})}for(let Z=0;Z<5;Z++){let ce=(Z+.2+U()*.6)*wt/5,j=v*wt+ce,$=.7+U()*.9,pe=(U()-.5)*2*(Z%2?9:3.6);cy(j,pe)||(V.push({m:Qr(v*9+Z+700,d,.06/$,x),x:on(j)+pe,z:-ce,s:$,r:U()*6,y:.012}),g.push({s:j,o:pe,r:$}))}for(let Z=0;Z<6;Z++)X(H(["gum1","gum2","gum3"]),Z%2?1:-1,12,52,.85,1.2);for(let Z=0;Z<13;Z++)X("spinifex",B(),11,34,.8,1.45,3);for(let Z=0;Z<4;Z++)X(H(["rock1","rock2"]),Z%2?1:-1,12.8,28,.7,1.7);X("mound",B(),13,26,.9,1.3);for(let Z=0;Z<26;Z++){let ce=f()*wt,j=v*wt+ce,$=B(),pe=$*(Ln+.5+f()*f()*6.5),xe=.12+f()*.24,Re=f()<.5?[205,98,62]:[240,188,138];Math.abs(j-Ns)<13||y.push({n:"crumb",c:Re,x:on(j)+pe,y:xe*.25,z:-ce,s:xe,r:f()*6,room:0})}let C=new mt,Y=["","Far"].map(Z=>{let ce=new mt,j=new dt(Nt(xi([{m:Nu(v,Z?24:60)},...I,...v===Math.floor(Ns/wt)?$w():[]])),s.floor);if(j.renderOrder=-7,Z||i.press(j.geometry,v),ce.add(j,new dt(Nt(xi(y.filter($=>$.n).map(({n:$,c:pe,...xe})=>{let Re=e[$+Z];return{...xe,m:pe?{...Re,col:Re.col.map((k,re)=>(re&3)===3?k:pe[re&3])}:Re}}))),s.stuff)),L.length){let $=new dt(Nt(xi(L.map(pe=>({...pe,m:e["dune"+Z]})))),s.dunes);$.renderOrder=-1,ce.add($)}return C.add(ce),ce}),z=new dt(Em(T,a),s.shade);if(z.renderOrder=-4,C.add(z),v===Math.floor(Ns/wt)&&(m=new dt(Nt(Yw()),s.foam),m.frustumCulled=!1,C.add(m)),v===Math.floor(Ns/wt))for(let Z of[!1,!0]){let ce=new dt(Nt(Xw(Z)),Z?o:s.ground);ce.renderOrder=Z?-5:-6,C.add(ce)}let F=new dt(Nt(xi(V)),l);F.renderOrder=-5,F.visible=!1,C.add(F),r.add(C),u.push({g:C,detail:Y,pool:F})}let _=Vi(5),E=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([v,f,y])=>E.push({m:e["hill"+f],x:Math.sin(v)*265,z:-Math.cos(v)*265,y:5,s:y,r:-v}));let p=new mt;for(let v of E){let f=new dt(Nt(xi([v])),s.back);f.renderOrder=-9,p.add(f)}let h=[];for(let v=0;v<11;v++){let f=v/11*6.283+_()*.3-.2,y=(v%3?30:48)+_()*20;h.push({m:e[v%2?"cloud1":"cloud2"],x:Math.sin(f)*270,y,z:-Math.cos(f)*270,s:1.5+_()*1,r:-f})}let b=new dt(Nt(xi(h)),ot({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));b.frustumCulled=!1;let M=Ga(Mm,s.ground),w=!1,R=!1;return b.renderOrder=-9,r.add(p,b,M),{root:r,ground:s.ground,clouds:b.material,pools:g,under:i,foggy(v){R=v,p.visible=b.visible=!v},rainy(v){for(let f of u)f.pool.visible=w||v},update(v,f,y,T=!1,I=!1){let L=T?380:130,V=T?-240:-wt-40,U=T?-360:-wt-18;for(let B=0;B<u.length;B++){let H=I?v-(B+1)*wt:B*wt-v;H-=Math.floor((H+L)/nn)*nn;let C=u[B],Y=H>62||H<V;C.g.position.z=I?H+wt-v:-(v+H),C.g.visible=w||(R?H<$o+8&&H>U:H<300&&H>U),C.detail[0].visible=w||!Y,C.detail[1].visible=w||Y}let X=m.parent.position.z-f.z;m.visible=w||(T||I?X>-62&&X<220:X>-220&&X<62),p.position.set(f.x*.85,0,f.z),M.position.set(f.x,0,f.z),b.position.copy(p.position),b.rotation.y=y*.002},showAll(v){w=v,v&&(p.visible=b.visible=!0);for(let f of u)f.pool.visible=v;for(let f of u)f.g.traverse(y=>{y.frustumCulled=!v})}}}var{sin:Fu,cos:Ou,abs:Fs,min:n5,max:i5,floor:Hd,PI:Tm,hypot:py}=Math;var xy=Tn("#8cc04c"),Kw=[xy,Tn("#a86d47"),Tn("#93593a"),Tn("#c18a5c")],yy=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],qa=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],wo=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],fc=(n,e)=>{let t=Fs(((n-e)%nn+nn)%nn);return Math.min(t,nn-t)},my=(n,e)=>fc(n,Us)<5&&Fs(e)<13||fc(n,Wa)<17&&Fs(e)<24||fc(n,Ko)<14&&e>2&&e<15||fc(n,Ks)<14&&Fs(e)<9||wo.some(t=>fc(n,t.at)<5&&Fs(e)<19)||qa.some(t=>fc(n,t.at)<7&&Fs(e)<14),js=(n,e,t)=>{let i=Tn(ur[e]),s=Tn(t),r=n.col.slice();for(let o=0;o<r.length;o+=4)Fs(r[o]-i[0])+Fs(r[o+1]-i[1])+Fs(r[o+2]-i[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...n,col:r}},jw="#f37fb4",Qw="#a67be2",eE="#5ea9ee",tE=24,nE={bloom:["petal",jw,Qw,eE,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},gy=(n,e)=>({...n,col:n.col.map((t,i)=>(i&3)===3?t:e[i&3])});function Am(n,{k:e,under:t,mats:i,models:s,kinds:r,shadows:o,blue:l,items:a,dark:u,pads:g,humps:m=[],wet:d,ground:x,cut:_}){let E=new mt,p=["","Far","Dot"].map(w=>{let R=w&&"Far",v=new mt,f=new dt(zd(xi([{m:x(w?24:60)},...typeof g=="function"?g(w):g])),i.floor);if(f.renderOrder=-7,w||t.press(f.geometry,e),v.add(f),m.length){let y=new dt(Nt(xi(m.map(T=>({...T,m:gy(s["dune"+R],yy[1])})))),i.dunes);y.renderOrder=-1,v.add(y)}return E.add(v),v}),h=[0,1].map(w=>["","Far","Dot"].map(R=>{let v=new dt(kd(a.filter(f=>f.n&&-f.z>=wt/2==!!w).map(({n:f,c:y,v:T,away:I,...L})=>({...L,m:y?gy(s[f+(R&&"Far")],y):r[f+(R||(I?"Far":""))][T]}))),i.stuff);return E.add(v),v})),b=new dt(Em(u,Object.keys(o),o,_),i.shade);b.renderOrder=-4,E.add(b);let M=new dt(Nt(xi(d)),l);return M.renderOrder=-5,M.visible=!1,E.add(M),n.add(E),{g:E,detail:p,halves:h,pool:M}}function vy(n,e,t){Ir(1);let i=Uu(),s=new mt;n.add(s);let r={ground:ot({ground:!0,lump:.5}),floor:ot({ground:!0,tracks:!0,lump:.5}),dunes:ot({round:!0,lump:.55,freq:.085}),stuff:ot({lump:.5,freq:.24}),back:ot({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:kn(t,.6),melt:[0,1,2,3].map(()=>ot({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=ot({ground:!0,lump:.4}),l=[],a=[],u=Tn("#3f97cc"),g=Tn("#7cc3e6"),m={};for(let w of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let R of["","Far","Dot"]){let v=nE[w];m[w+R]=v?v.slice(1).map(f=>js(e[w+R],v[0],f)):[e[w+R]]}for(let w=0;w<nn/wt;w++){let R=Vi(3100+w*91),v=Vi(900+w*137),f=[],y=[],T=[],I=[],L=[],V=()=>R()<.5?-1:1,U=(B,H,C,Y,z,F,Z,ce)=>{for(let j=0;j<14;j++){let $=R()*wt,pe=w*wt+$,xe=H*(C+(Y-C)*Math.pow(R(),1.35)),Re=z+(F-z)*R(),k=on(pe)+xe,re=-$,fe=Z*Re;if(!(my(pe,xe)||Fs(xe)-Fs(ms(pe))*2<C-.5||f.some(ue=>py(ue.x-k,ue.z-re)<fe+ue.room))){f.push({n:B,away:Fs(xe)>tE,v:Hd(R()*m[B].length),x:k,z:re,s:Re,r:ce===void 0?R()*6.28:(R()-.5)*ce+(R()<.3?Tm:0),tint:.95+R()*.08,room:fe*.6}),y.push({name:B,x:k,z:re,s:Re});return}}};if(w===5){let B=w*wt+26,H=-23,C=on(B)+H;f.push({n:"can",v:0,x:C,z:-26,s:1.5,r:.5,tint:1,room:8}),y.push({name:"can",x:C,z:-26,s:1.5})}for(let B of[-1,1])if(v()<.8){let H=v()*wt,C=w*wt+H,Y=B*(36+v()*22),z=.8+v()*.6,F=on(C)+Y;if(f.some(Z=>py(Z.x-F,Z.z+H)<18))continue;I.push({x:F,z:-H,s:z,r:(v()-.5)*.9,tint:.97+v()*.06}),f.push({x:F,z:-H,room:10*z})}for(let B=0;B<13;B++){let H=v()*wt,C=w*wt+H,Y=1.6+v()*v()*5,z=(v()<.5?-1:1)*(Ln+3.6+Y*1.3+v()*34);Fs(z)-Fs(ms(C))*Y<Ln+Y*1.3||T.push({m:Qr(w*20+B+400,yy[Hd(v()*4)],.15/Y),x:on(C)+z,z:-H,s:Y,r:v()*6})}for(let B=0;B<5;B++){let H=(B+.2+v()*.6)*wt/5,C=w*wt+H,Y=.7+v()*.9,z=(v()-.5)*2*(B%2?9:3.6);my(C,z)||(L.push({m:Qr(w*9+B+900,u,.06/Y,g),x:on(C)+z,z:-H,s:Y,r:v()*6,y:.012}),a.push({s:C,o:z,r:Y}))}let X=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let B=0;B<14;B++)U(X[(B*3+w)%8],B%2?1:-1,B<9?12:24,B<9?24:56,.88,1.2,B<9?2.9:3.6,1);for(let B=0;B<2;B++)U("toadstool",B%2?1:-1,13.5,30,.6,1.25,3);for(let B=0;B<8;B++)U("tuft",V(),12.2,38,.8,1.4,1.5);for(let B=0;B<5;B++)U("clover",V(),11.5,24,.75,1.25,1.4,1.4);w%2&&U("ladybird",V(),12,15.5,1.1,1.5,1.4);for(let B=0;B<16;B++){let H=R()*wt,C=w*wt+H,Y=V()*(Ln+.5+R()*R()*5.5),z=.14+R()*.26;f.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][Hd(R()*3)],x:on(C)+Y,y:z*.25,z:-H,s:z,r:R()*6,room:0})}l.push(Am(s,{k:w,under:i,mats:r,models:e,kinds:m,shadows:Tu,blue:o,items:f,dark:y,pads:T,humps:I,wet:L,ground:B=>Nu(w,B,Kw,!1)}))}Ir(0);let d=Vi(8),x=new mt,_=18,E=2*Tm,p=(w,R,v)=>{let f=[],y=[],T=[],I=[];for(let U=0;U<=4;U++){let X=w+(R-w)*U/4;[[v-2,.2],[v-1.4,0],[v+1.4,0],[v+2,-.6]].forEach(([B,H],C)=>{if(f.push(Fu(X)*268,B,-Ou(X)*268),y.push(-Fu(X)*120,-H*127,Ou(X)*120,90),T.push(248,239,225,C?235:190),U&&C){let Y=U*4+C,z=Y-4;I.push(z-1,Y-1,z,z,Y-1,Y)}})}return{n:f.length/3,pos:new Float32Array(f),nrm:new Int8Array(y),col:new Uint8Array(T),idx:new Uint16Array(I)}};for(let w=0;w<_;w++){let R=E/_,v=-R/2,f=R/2,y=[{m:p(v,f,13)},{m:p(v,f,27)}];for(let I=0;I<6;I++){let L=v+(I+.5)/6*(f-v);y.push({m:e.picket,x:Fu(L)*266,z:-Ou(L)*266,y:-4+d()*1.2,s:1.95+d()*.1,r:-L+(d()-.5)*.06})}for(let I=0;I<2;I++){let L=v+(I+.5)/2*(f-v),V=238+I%2*11,U=1.85+d()*.45;y.push({m:e.hedge,x:Fu(L)*V,z:-Ou(L)*V,y:1+d()*2,s:U,r:-L+(d()<.5?Tm:0)+(d()-.5)*.12,tint:.92+d()*.1})}let T=new dt(Nt(xi(y)),r.back);T.renderOrder=-9,T.rotation.y=-(w+.5)*R,x.add(T)}let h=[];for(let w=0;w<11;w++){let R=w/11*6.283+d()*.3,v=(w%3?36:54)+d()*20;h.push({m:e[w%2?"cloud1":"cloud2"],x:Fu(R)*275,y:v,z:-Ou(R)*275,s:1.5+d()*1,r:-R})}let b=new dt(Nt(xi(h)),ot({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));b.frustumCulled=!1,b.renderOrder=-8.9;let M=Ga(xy,r.ground);return s.add(x,b,M),ku({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:b,plain:M})}function ku({root:n,under:e,mats:t,chunks:i,pools:s,back:r,clouds:o,plain:l,at:a=null,aside:u=null,sky:g=null,snug:m=!1,bands:[d,x,_,E]=[30,32,78,81],lod:[p,h,b]=[330,-240,-370]}){let M=!1,w=!1,R={lo:0,hi:0,z:0,sides:[[0,0,0],[0,0,0]]},v=[d,x],f=[_,E],y=t.melt;y[0].uniforms.uMelt.value.set(d,x,1),y[1].uniforms.uMelt.value.set(d,x,0),y[2].uniforms.uMelt.value.set(_,E,1),y[3].uniforms.uMelt.value.set(_,E,0);for(let T of i)T.halves.forEach(I=>{I[0].material=[t.stuff,y[0]],I[1].material=[t.stuff,y[1],y[2]],I[2].material=[t.dots||t.stuff,y[3]]}),T.strips=T.detail.map(I=>I.children.filter(L=>L.geometry.marks));return{chunks:i,root:n,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(T){w=T,r.visible=o.visible=!T,g&&T&&(g.visible=!1)},rainy(T){for(let I of i)I.pool.visible=M||T;g&&(g.visible=M||!T)},update(T,I,L,V=!1,U=!1){let X=V?380:130,B=V?h:-wt-40,H=V?b:-wt-18;for(let C=0;C<i.length;C++){let Y=i[C],z=U?T-(C+1)*wt:C*wt-T;z-=Hd((z+X)/nn)*nn,a&&(z=a(Y,T,U,z));let F=z>140||z<B-60?2:z>50||z<B?1:0;Y.g.position.z=U?z+wt-T:-(T+z),Y.g.visible=M||(w?z<$o+8&&z>H:z<p&&z>H),Y.detail.forEach((Z,ce)=>{Z.visible=M||ce===F})}r.position.set(I.x*.85,0,I.z),l.visible=M||!m||I.y>12,l.position.x=I.x,l.position.z=I.z,o.position.copy(r.position),o.rotation.y=L*.002,g&&g.position.copy(r.position)},focus(T,I){if(M||!n.visible)return;if(ay(T,p+40,R),I){R.lo=-1e6,R.hi=1e6;for(let V of R.sides)V.fill(0)}let L=w?$o+20:1e9;for(let V of i)if(V.g.visible){let U=V.g.position.z;V.strips.forEach((X,B)=>{if(V.detail[B].visible)for(let H of X)ly(H,U,R)}),V.halves.forEach((X,B)=>{let H=U-wt*((B&1)+.5)/2<R.z,C=!!u&&u(V,B);C?X[0].visible=!1:Bd(X[0],U,R,H,0,x,null,v),Bd(X[1],U,R,H,C?0:d,E,C?null:v,f),Bd(X[2],U,R,H,_,L,f,null)})}},showAll(T){if(M=T,T)for(let I of i){for(let L of I.halves)for(let V of L){let U=V.geometry;U.groups.length=0,(I===i[0]?V.material:[0]).forEach((X,B)=>U.addGroup(0,1e9,B)),V.visible=!0}for(let L of I.strips)for(let V of L)V.geometry.setDrawRange(0,1/0)}T&&(r.visible=o.visible=!0),g&&T&&(g.visible=!0);for(let I of i)I.pool.visible=T;for(let I of[...i.map(L=>L.g),r])I.traverse(L=>{L.frustumCulled=!T})}}}var{sin:Es,cos:Xa,abs:Eo,max:iE,floor:Vd,PI:_y,hypot:by}=Math,sE=Tn("#4d8a5c"),rE=[sE,Tn("#b0705f"),Tn("#965a50"),Tn("#c98b74")],oE=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(Tn),aE=[75,62,52,44,37,31,25,20,15,10.5],Ya=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],Bu=[{at:205},{at:685}],$a=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],Cm=13.8,Im=[84,104,146,228,318,408,432],zu=(n,e)=>{let t=Eo(((n-e)%nn+nn)%nn);return Math.min(t,nn-t)},lE=Ks+Cm+3,Rm=(n,e)=>zu(n,Us)<6&&Eo(e)<14||zu(n,Ko)<14&&e>2&&e<15||zu(n,lE)<25&&Eo(e)<14||Ya.some(t=>zu(n,t.at)<6&&Eo(e)<20)||$a.some(t=>zu(n,t.at)<7&&e*t.side>0&&Eo(e)<26),cE={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function uE(n,e,t,i){let s=Vi(n*6151+7),r=[2,3].map(_=>[_,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],l=[],a=[],u=[],g=[],m=e.map(_=>_*.86);o.forEach(([_,E,p],h)=>{for(let b=0;b<=t;b++){let M=b/t*_y*2,w=_*(1+.05*Xa(6*M)+r.reduce((v,[f,y,T])=>v+T*Es(f*M+y),0)),R=by(1,p);if(l.push(Xa(M)*w,E*i,Es(M)*w*.87),a.push(Xa(M)*p/R*127,127/R,Es(M)*p/R*127,127),u.push(...h||t<10?e:m,h||t<10?255:170),h&&b<t){let v=h*(t+1)+b,f=v-t-1;g.push(f,v,f+1,f+1,v,v+1)}}});let d=l.length/3,x=(o.length-1)*(t+1);l.push(0,i*1.25,0),a.push(0,127,0,127),u.push(...e,255);for(let _=0;_<t;_++)g.push(x+_,d,x+_+1);return{n:d+1,pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(u),idx:new Uint16Array(g)}}function Sy(n,e,t){Ir(2);let i=Uu(),s=new mt;n.add(s);let r={ground:ot({ground:!0,lump:.5}),floor:ot({ground:!0,tracks:!0,lump:.5}),dunes:ot({round:!0,lump:.55,freq:.085}),stuff:ot({lump:.5,freq:.24}),shade:kn(t,.6),melt:[0,1,2,3].map(()=>ot({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=ot({ground:!0,lump:.4}),l=[],a=[],u=Tn("#3f7fcc"),g=Tn("#86a8ea"),m={};for(let M of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let w of["","Far","Dot"]){let R=cE[M];m[M+w]=R?R.slice(1).map(v=>js(e[M+w],R[0],v)):[e[M+w]]}for(let M of["","Far","Dot"])m["garland"+M]=m["garland"+M].map(w=>{let R=w.nrm.slice();for(let v=3;v<R.length;v+=4)R[v]=-iE(1,R[v]);return{...w,nrm:R}});for(let M=0;M<nn/wt;M++){let w=Vi(5200+M*97),R=Vi(1700+M*149),v=[],f=[],y=[],T=()=>w()<.5?-1:1,I=(B,H,C,Y,z,F,Z,ce)=>{for(let j=0;j<14;j++){let $=w()*wt,pe=M*wt+$,xe=H*(C+(Y-C)*Math.pow(w(),1.3)),Re=z+(F-z)*w(),k=on(pe)+xe,re=-$,fe=Z*Re;if(!(Rm(pe,xe)||Eo(xe)-Eo(ms(pe))*2<C-.5||v.some(ue=>by(ue.x-k,ue.z-re)<fe+ue.room))){v.push({n:B,away:Eo(xe)>24,v:Vd(w()*m[B].length),x:k,z:re,s:Re,r:ce===void 0?w()*6.28:(w()-.5)*ce,tint:.95+w()*.08,room:fe*.6}),Eo(xe)<22&&f.push({name:B,x:k,z:re,s:Re});return}}};for(let B of[-1,1])for(let H=0;H<12;H++){let C=(H+.5+(B>0?.25:-.1))*5,Y=M*wt+C,z=B*(11.6+.25*Es(H*2.1+M)),F=.98+.26*Es(H*1.9+M*2+B);Rm(Y,z)||(v.push({n:"scute",v:0,x:on(Y)+z,z:-C,s:F,r:-Math.atan(ms(Y))+.1*Es(H*3.3),tint:.96+.06*Es(H*2.7),room:.7}),f.push({name:"scute",x:on(Y)+z,z:-C,s:F}))}let L=B=>{let H=[],C=B==="Dot"?3:B?4:5,Y=B==="Dot"?5:B?6:12;for(let z=0;z<18;z++)for(let F of[-1,1])for(let Z=0;Z<C;Z++){let ce=Vi(M*5e3+z*40+Z*2+(F>0?1:0)+3),j=(z+.25+Z%2*.5)*wt/18,$=M*wt+j,pe=1.72+.2*ce(),xe=F*(7.5+Z*3.15+.2*ce());H.push({m:uE(z*31+Z*7+M,oE[Vd(ce()*5)],Y,.17/pe),x:on($)+xe,z:-j,s:pe,r:(ce()-.5)*.3})}return H};for(let B=0;B<5;B++){let H=(B+.2+R()*.6)*wt/5,C=M*wt+H,Y=.7+R()*.9,z=(R()-.5)*2*3.6;Rm(C,z)||(y.push({m:Qr(M*9+B+1100,u,.06/Y,g),x:on(C)+z,z:-H,s:Y,r:R()*6,y:.012}),a.push({s:C,o:z,r:Y}))}let V=(B,H,C,Y,z,F=0,Z=!0)=>{let ce=on(H)+C,j=-(H-M*wt);v.push({n:B,away:!1,v:0,x:ce,z:j,s:Y,r:z-Math.atan(ms(H)),tint:.95+w()*.08,room:F}),Z&&f.push({name:B,x:ce,z:j,s:Y})},U=Im.filter(B=>Vd(B/wt)===M);for(let B of U){V("garland",B,0,1,0,0,!1);for(let H of[-1,1])V("fig",B,H*(15.4+.4*Es(B)),1.12+.08*Es(B*H),H+B,2.6)}for(let B of[-1,1])for(let H=0;H<7;H++){let C=M*wt+(H+.5)*wt/7;V("thicket",C,B*(21.8+.9*Es(H*2.4+M+B)),1.04+.16*Es(H*1.7+M*3+B),-B*_y/2+.12*Es(H*3.1),0)}let X=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let B=0;B<12-U.length*2;B++)I(X[(B*2+M)%7],B%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let B=0;B<4;B++)I(["fig","fanpalm","fig"][B%3],B%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let B=0;B<6;B++)I("bigleaf",B%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let B=0;B<4;B++)I("hibiscus",B%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let B=0;B<8;B++)I("fern",T(),13,18.5,.8,1.35,1.1);for(let B=0;B<14;B++){let H=w()*wt,C=M*wt+H,Y=T()*(Ln+.4+w()*w()*4.5),z=.14+w()*.22;v.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][Vd(w()*3)],x:on(C)+Y,y:z*.25,z:-H,s:z,r:w()*6,room:0})}l.push(Am(s,{k:M,under:i,mats:r,models:e,kinds:m,shadows:Ba,blue:o,items:v,dark:f,pads:L,wet:y,cut:4,ground:B=>Nu(M,B,rE,!1,aE)}))}Ir(0);let d=Vi(15),x=new mt,_=[],E=[];for(let M=0;M<9;M++){let w=M/9*6.283+d()*.3,R=(M%3?34:56)+d()*18;_.push({m:e[M%2?"cloud1":"cloud2"],x:Es(w)*285,y:R,z:-Xa(w)*285,s:1.2+d()*.8,r:-w,tint:1})}for(let M of _)M.m={...M.m,col:M.m.col.map((w,R)=>w*[.93,.7,.9,1][R&3])};for(let M=0;M<64;M++){let w=M*2.39996,R=.055+.62*Math.pow(d(),1.5),v=330;E.push({m:e.star,x:Es(w)*Xa(R)*v,y:Es(R)*v,z:-Xa(w)*Xa(R)*v,s:1.5+d()*1.7,r:-w})}let p=new dt(Nt(xi(_)),ot({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));p.frustumCulled=!1,p.renderOrder=-8.9;let h=new dt(Nt(xi(E)),ot({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));h.frustumCulled=!1,h.renderOrder=-9.6;let b=Ga(Tn("#3f7d63"),r.ground);return b.position.y=-2.4,s.add(x,p,h,b),ku({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:p,plain:b,sky:h,snug:!0,bands:[26,28,64,67],lod:[262,-70,-262]})}var{sin:eo,cos:dc,abs:Wi,min:qd,max:Gu,floor:fr,ceil:Lm,PI:hE,hypot:Dm}=Math,To=2*hE,Vu=(n,e,t)=>n+(e-n)*t,Pr=44,Ki=122,Za=232,Ti={at:570,lane:1},Ka=[{at:412,lane:1},{at:846,lane:1}],jo=[{at:465,lane:-1},{at:825,lane:-1}],Fm=[{at:555,lane:-1},{at:655,lane:1}],pc=[{at:76},{at:735,lane:-1},{at:748,lane:1}],wy=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],Ao=300,mc=698,Qo={from:886,to:1030,off:7.6},Ey=[375,645],Yd=Tn("#83b84a"),fE=[Yd,Tn("#b3835a"),Tn("#9a6c48"),Tn("#c99c6e")],Nm=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(Tn),My=[112,96,80,66,54,44,35,27,20,14,8.5],Wu=Ln+.16,Wd=7,Ja=wm(fE),Um=n=>{if(n<=Ja[0][0]||n>=Ja[Ja.length-1][0])return[0,0,Yd,0];let e=1;for(;Ja[e][0]<n;)e++;let t=Ja[e-1],i=Ja[e],s=(n-t[0])/(i[0]-t[0]);return[Vu(t[1],i[1],s),Vu(t[2],i[2],s),t[3].map((r,o)=>Vu(r,i[3][o],s)),Vu(t[5]||0,i[5]||0,s)]},dE=(n,e)=>{let t=.5+.3*eo(n*To/480*9+e*.055)+.26*eo(n*To/480*23-e*.09+1)+.14*eo(e*.21+n*To/480*5),i=Gu(0,qd(3.999,t*4)),s=fr(i);return Nm[s].map((r,o)=>Vu(r,Nm[s+1][o],i-s))};function pE(n,e){let i=[],s=[],r=[],[o,l,a]=[1,2,4].map(m=>Array.from({length:40/m},()=>[]));for(let m of e?[-1,1]:[0]){let d=[...m<=0?My.map(p=>({out:-p})):[],...m>0?Array.from({length:Wd},(p,h)=>({f:1-h/Wd})):[],...Ja.map(p=>({p})),...m<0?Array.from({length:Wd},(p,h)=>({f:(h+1)/Wd})):[],...m>=0?My.slice().reverse().map(p=>({out:p})):[]],x=d.length,_=i.length/3;for(let p=0;p<=40;p++){let h=n+p/40*wt,b=e?Hn(h):0,M=Jn(h),w=Jn(h+.5);for(let R of d){let v,f=0,y=0,T=null,I=0;if(R.out)v=m*b+R.out;else if(R.p){let[C,,,,Y]=R.p,z=C+(Y?hc(h,Y):0);v=m*b+z,[,f,y,T,,I=0]=R.p,m&&v*m<0&&(v=0,[f,y,T,I]=Um(-m*b))}else{let C=qd(Wu+R.f*Gu(0,b-Wu),b);v=m*(b-C),b<=Wu&&([f,y,T,I]=Um(-m*b))}let L=hr(h,v),V=M+v,U=(hr(h,v+.5)-L)*2,X=(hr(h+.5,V-w)-L)*2,B=y+U,H=Dm(B,1,X);(!T||T===Yd)&&(T=dE(h,v)),i.push(V,L+f,-(h-n)),s.push(-B/H*127,127/H,X/H*127,127-32*I),r.push(T[0],T[1],T[2],255)}}let E=(p,h)=>{for(let b=40-h;b>=0;b-=h)for(let M=0;M<x-1;M++){let w=_+b*x+M,R=w+h*x;p[40/h-1-b/h].push(w,w+1,R,R,w+1,R+1)}};E(o,1),E(l,2),E(a,4)}let u=Nt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o.flat())}),g=m=>{let d=new Ei;for(let x of["position","nrm","col"])d.setAttribute(x,u.attributes[x]);return d.setIndex(new Xn(new Uint16Array(m.flat()),1)),d.boundingSphere=u.boundingSphere,d};return[u,g(l),g(a)].map((m,d)=>{let x=[o,l,a][d],_=x.length,E=wt/_,p=new Uint32Array(_+1);return x.forEach((h,b)=>{p[b+1]=p[b]+h.length}),m.marks={z0:Float32Array.from({length:_},(h,b)=>-(_-b)*E),z1:Float32Array.from({length:_},(h,b)=>-(_-b-1)*E),at:p},m})}var Pm=({m:n,x:e,z:t,s:i=1,r:s=0,tint:r},o)=>{let l=dc(s)*i,a=eo(s)*i,u=new Float32Array(n.n*3),g=n.nrm.slice(),m=dc(s),d=eo(s);for(let x=0;x<n.n;x++){let _=n.pos[x*3],E=n.pos[x*3+2],p=_*l+E*a+e,h=E*l-_*a+t,b=o-h;u[x*3]=p,u[x*3+1]=n.pos[x*3+1]*i+hr(b,p-Jn(b)),u[x*3+2]=h;let M=n.nrm[x*4],w=n.nrm[x*4+2];g[x*4]=M*m+w*d,g[x*4+2]=w*m-M*d}return{m:{...n,pos:u,nrm:g},tint:r}},Ty=Object.keys(Ha),mE=Lm(Ty.length/4);function gE(n,e){let t=[],i=[],s=[];for(let{name:o,x:l,z:a,s:u}of n){let g=Ha[o]*u,m=Ty.indexOf(o),[d,x,_,E]=Au[o],p=Gu(1,Lm(g*(_-d)/3.6)),h=Gu(1,Lm(g*(E-x)/3.6)),b=t.length/3;for(let M=0;M<=h;M++)for(let w=0;w<=p;w++){let R=d+w/p*(_-d),v=x+M/h*(E-x),f=l+R*g,y=a+v*g,T=e-y;if(t.push(f,.04+hr(T,f-Jn(T)),y),i.push((m%4+(R+1)/2)/4,1-(fr(m/4)+(v+1)/2)/mE),w<p&&M<h){let I=b+M*(p+1)+w,L=I+p+1;s.push(I,L,I+1,I+1,L,L+1)}}}let r=new Ei;return r.setAttribute("position",new Xn(new Float32Array(t),3)),r.setAttribute("uv",new Xn(new Float32Array(i),2)),r.setIndex(new Xn(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var Gd=(n,e,t)=>t-(n.lane||0)*Hn(e),Xd=(n,e)=>Wi(n-Pr)<5&&Wi(e)<10.5||pc.some(t=>{let i=Gd(t,n,e);return Wi(n-t.at)<14&&i>2&&i<15.5})||Wi(n-Ki)<13&&Wi(e)<13||Wi(n-Za)<7&&Wi(e)<9||Ka.some(t=>Wi(n-t.at)<21&&Wi(Gd(t,n,e))<15)||Wi(n-Ti.at)<15&&Wi(Gd(Ti,n,e))<18||jo.some(t=>{let i=Gd(t,n,e);return Wi(n-t.at)<20&&i>-14&&i<7.5})||Wi(n-(nn*2+Ks))<15&&Wi(e)<11,Hu={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function Ay(n,e,t){Ir(3);let i=new mt;n.add(i);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},l={ground:ot({ground:!0,lump:.5,...r}),floor:ot({ground:!0,tracks:!0,lump:.5,...r}),stuff:ot({...o,high:!0}),stiff:ot({...o,stiff:!0}),back:ot({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:kn(t,.6,!0),melt:[0,1,2,3].map(z=>ot({...o,high:z<3,stiff:z>2,melt:[0,1,1]}))};l.dots=l.stiff,l.floor.uniforms.uTint=l.ground.uniforms.uTint;let a=ot({ground:!0,lump:.4,...r}),u=[],g=[],m=Tn("#3f97cc"),d=Tn("#7cc3e6"),x={},_=[],E=(z,F)=>e[z+F]||e[z+"Far"]||e[z];for(let z of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let F of["","Far","Dot",...Hu[z]?["Low"]:[]]){let Z=Hu[z],ce=E(z,F);x[z+F]=Z?Z.slice(1).map(j=>js(ce,Z[0],j)):[ce]}let p=["turbine","homestead","rock1","bale","fence"],h=[...Array.from({length:nn/wt},(z,F)=>({k:F,base:F*wt,split:!1})),...Array.from({length:14},(z,F)=>({k:F%8,base:180+F*wt,split:!0}))];for(let{k:z,base:F,split:Z}of h){rt.on=Z;let ce=F+(Z?7e3:0),j=Vi(5100+ce*13),$=Vi(2300+ce*7),pe=[],xe=[],Re=[],k=[],re=[],fe=[],ue=Z?[-1,1]:[0],be=(Ie,we)=>{let ge=Z?Hn(Ie):0;return qd(Wi(we+ge),Wi(we-ge))},Ee=(Ie,we)=>Xd(Ie,we)||!Z&&Xd(Ie+nn*2,we),We=(Ie,we,ge,D,P,O=0,oe=0,de={})=>{let ze=Jn(we)+ge,$e=-(we-F);return pe.push({n:Ie,v:oe,x:ze,z:$e,s:D,r:P,tint:.95+j()*.08,room:O,away:be(we,ge)>21,...de}),Ha[Ie]&&xe.push({name:Ie,x:ze,z:$e,s:D}),pe[pe.length-1]},et=(Ie,we,ge)=>{for(let D=0;D<12;D++){let P=F+j()*wt,O=ue[fr(j()*ue.length)],oe=Z?Hn(P):0,de=Ie+(we-Ie)*Math.pow(j(),1.25),ze=O?j()<.42?-O:O:j()<.5?-1:1,$e=O*oe+ze*de;if(be(P,$e)<Ie-.1||Ee(P,$e))continue;let ve=Jn(P)+$e,Ce=-(P-F);if(!pe.some(tt=>Dm(tt.x-ve,tt.z-Ce)<ge+tt.room))return{run:P,u:$e,e:be(P,$e)}}return null};for(let Ie of ue)for(let we of[-1,1])for(let ge=0;ge<10;ge++){let D=F+(ge+.5)*6,P=oe=>Jn(oe)+Ie*(Z?Hn(oe):0)+we*12.3,O=P(D)-Jn(D);be(D,O)<12||Ee(D,O)||pe.push({n:"fence",v:0,x:P(D),z:-(D-F),s:1,r:Math.atan2(1,(P(D+3)-P(D-3))/6),tint:.94+j()*.1,room:1.4,away:!1,drape:!0})}let De=Z?[...F>=300&&F<840?[[-1,27+6*j(),1.15]]:[],[z%2?1:-1,56+6*j(),1.5]]:[[z%2?1:-1,55+7*j(),1.5],...z%3===1?[[z%2?-1:1,60,1.35]]:[]];for(let[Ie,we,ge]of De){let D=F+12+j()*36,P=Ie*((Z?Hn(D):0)+we);if(Ee(D,P))continue;let O=-Ie*.25+(j()-.5)*.5,oe=We("turbine",D,P,ge,O,5*ge);oe.away=we>40,_.push({c:u.length,x:oe.x,y:hr(D,P)+15*ge,z:oe.z,s:ge,yaw:O,turn:j()*To,pace:.8+j()*.4})}if(F===600&&Z){We("homestead",622,2,1.5,.4,13);for(let[Ie,we]of[[606,-6],[602,4],[640,9],[643,-2]])We("pine",Ie,we,1+.2*j(),j()*6,2.4)}!Z&&z===5&&We("homestead",F+30,-33,1.4,.5,13);for(let Ie=0;Ie<5;Ie++){let we=et(16,52,3.4);we&&We("gum"+(1+fr(j()*3)),we.run,we.u,.95+j()*.45,(j()-.5)*1.2,2.4)}if($()<.7){let Ie=et(24,46,5);if(Ie)for(let we=-2;we<=2;we++){let ge=Ie.run+we*4.4,D=Ie.u+we*1.1;ge>F&&ge<F+wt&&be(ge,D)>17&&!Ee(ge,D)&&We("pine",ge,D,.85+j()*.3,j()*6,1.8)}}for(let Ie=0;Ie<4;Ie++){let we=et(15.5,40,3.2);if(!we)continue;let ge=3+fr(j()*4);for(let D=0;D<ge;D++){let P=D*2.4+Ie,O=1.5+.9*D**.7,oe=we.run+O*dc(P),de=we.u+O*eo(P);oe<F+.5||oe>F+wt-.5||be(oe,de)<14||Ee(oe,de)||We(["graze","sheep","graze","doze"][fr(j()*4)],oe,de,.95+j()*.25,j()*To,.6)}}if(Z?z%2===0||z===5:z%3!==2){let Ie=et(18,34,5);if(Ie)for(let we=0,ge=2+fr($()*3);we<ge;we++){let D=we*2.1+$(),P=we?3.4+$():0,O=Ie.run+P*dc(D),oe=Ie.u+P*eo(D);O<F+2||O>F+wt-2||be(O,oe)<15.5||Ee(O,oe)||We(we%2?"cowGraze":"cow",O,oe,1+$()*.15,$()*To,1.8,0,{away:!0})}}if($()<.6){let Ie=et(15.5,30,3);if(Ie)for(let we=0;we<3;we++)We("bale",Ie.run+we*2.3,Ie.u+.5*eo(we*2),1,.3+we*.2,1.1)}let Ke=(Ie,we,ge,D,P,O,oe,de)=>{for(let ze=0;ze<P;ze++){let $e=ge+(j()+j()-1)*oe,ve=D+(j()+j()-1)*O,Ce=be($e,ve);$e<F+.3||$e>F+wt-.3||Ce<9.7||Wi(Ce-12.3)<.75||Ee($e,ve)||We(Ie,$e,ve,.62+j()*.5,j()*To,de,we,{away:Ce>21?2:Ce>14?1:0})}};for(let Ie of ue)for(let we of[-1,1])for(let ge=0;ge<(Z?3:4);ge++){let D=F+(ge+.2+.6*j())*wt/(Z?3:4),P=j()<.62?"posy":"spike";Ke(P,fr(j()*x[P].length),D,Ie*(Z?Hn(D):0)+we*10.6,5,1,5.5,0)}for(let Ie=0;Ie<(Z?9:7);Ie++){let we=et(16,46,1.4),ge=j()<.7?"posy":"spike";we&&Ke(ge,fr(j()*x[ge].length),we.run,we.u,8,3.6,3.6,0)}for(let Ie=0;Ie<2;Ie++){let we=et(14.5,34,2);we&&We("rock1",we.run,we.u,1+j(),j()*6,1)}for(let Ie of ue)for(let we=0;we<12;we++){let ge=F+j()*wt,D=Ie*(Z?Hn(ge):0)+(j()<.5?-1:1)*(Ln+.5+j()*j()*4),P=.13+j()*.2;be(ge,D)<Ln+.4||pe.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][fr(j()*3)],x:Jn(ge)+D,y:P*.25,z:-(ge-F),s:P,r:j()*6,room:0})}if(Z?z%3===1:z%4===1){let Ie=et(10.2,11,1.2)||et(14,17,1.2);if(Ie){let we=Jn(Ie.run)+Ie.u,ge=Z?Math.sign(Ie.u)||1:0,D=Ie.u-ge*(Z?Hn(Ie.run):0);fe.push({m:e.snowman,x:we,y:hr(Ie.run,Ie.u),z:-(Ie.run-F),s:1.05,r:-Math.sign(D)*.5}),pe.push({x:we,z:-(Ie.run-F),room:2})}}for(let Ie=0;Ie<16;Ie++){let we=F+$()*wt,ge=1.8+$()*$()*5,D=ue[fr($()*ue.length)],P=D*(Z?Hn(we):0)+($()<.5?-1:1)*(11+ge+$()*38);if(be(we,P)<10+ge||we-F<ge||F+wt-we<ge)continue;let O=Nm[fr($()*5)],oe={x:Jn(we)+P,z:-(we-F),s:ge,r:$()*6};[k,re].forEach((de,ze)=>de.push(Pm({...oe,m:Qr(ce+Ie+40,O,.14/ge,O,!!ze)},F)))}for(let Ie of ue)for(let we=0;we<4;we++){let ge=F+(we+.2+$()*.6)*wt/4,D=.7+$()*.8,P=($()-.5)*6.8,O=Ie*(Z?Hn(ge):0)+P;Ee(ge,O)||Z&&Hn(ge)<9||Re.push(Pm({m:Qr(ce+we+900+Ie*9,m,.06/D,d),x:Jn(ge)+O,z:-(ge-F),s:D,r:$()*6},F))}let ke=new mt,Ae=pE(F,Z).map(Ie=>{let we=new dt(Ie,l.floor);return we.renderOrder=-7,we}),je=k.length?[k,re].map(Ie=>zd(xi(Ie))):null,Ze=({x:Ie,z:we,y:ge=0})=>ge+hr(F-we,Ie-Jn(F-we))-.03,Tt=({n:Ie,c:we,v:ge,away:D,room:P,drape:O,...oe},de)=>{let ze=we?{...E(Ie,de&&"Far"),col:E(Ie,de&&"Far").col.map(($e,ve)=>(ve&3)===3?$e:we[ve&3])}:x[Ie+(de||(D?Hu[Ie]&&D<2?"Low":"Far":""))][ge];return O?{...Pm({...oe,m:ze},F),key:oe.z,foot:1e6}:{...oe,m:ze,y:Ze(oe),foot:p.includes(Ie)?1e6:Ze(oe)-(oe.y||0)+.03}},Lt=["","Far","Dot"].map((Ie,we)=>{let ge=new mt;if(ge.add(Ae[we]),ge.children[0].renderOrder=-7,je){let D=new dt(je[we?1:0],l.floor);D.renderOrder=-6.8,ge.add(D)}return ke.add(ge),ge}),c=Ie=>Ie.x<Jn(F-Ie.z),qt=(Z?[0,1,2,3]:[0,1]).map(Ie=>{let we=pe.filter(ge=>ge.n&&-ge.z>=wt/2==!!(Ie&1)&&(!Z||c(ge)===Ie<2));return["","Far","Dot"].map(ge=>{let D=new dt(kd(we.filter((P,O)=>ge!=="Dot"||P.n!=="crumb"&&!(Hu[P.n]&&O%2)).map(P=>Tt(ge==="Dot"&&Hu[P.n]?{...P,s:P.s*1.3}:P,ge))),l.stuff);return ke.add(D),D})}),vt=new dt(gE(xe,F),l.shade);vt.renderOrder=-4,ke.add(vt);let Mt=new dt(Nt(xi(Re)),a);Mt.renderOrder=-5,Mt.visible=!1,ke.add(Mt);let ye=fe.length?new dt(Nt(xi(fe)),l.stiff):null;ye&&(ye.visible=!1,ke.add(ye)),i.add(ke),u.push({g:ke,detail:Lt,halves:qt,pool:Mt,snow:ye,run:Z?F:void 0,base:F})}Ir(0),rt.on=!1;let b=[["rotor",6],["rotorFar",14],["rotorDot",26]].map(([z,F])=>{let Z=new Ni(Nt(e[z]),ot({lump:.5,freq:.24,baked:!0,stiff:!0}),F);return Z.frustumCulled=!1,i.add(Z),Z}),M=new vn,w=new vn,R=new vn,v=new he,f=Vi(27),y=new mt;for(let z=0;z<11;z++){let F=z/11*To+f()*.2-.2,Z=1.55+f()*.5,ce=new dt(Nt(e[z%2?"down1":"down2"]),l.back);ce.position.set(eo(F)*268,-6,-dc(F)*268),ce.rotation.y=-F,ce.scale.setScalar(Z),ce.renderOrder=-9,y.add(ce)}let T=[];for(let z=0;z<12;z++){let F=z/12*To+f()*.3,Z=(z%3?40:62)+f()*22;T.push({m:e[z%2?"cloud1":"cloud2"],x:eo(F)*285,y:Z,z:-dc(F)*285,s:1.4+f()*1.1,r:-F})}let I=new dt(Nt(xi(T)),ot({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));I.frustumCulled=!1,I.renderOrder=-8.9;let L=Ga(Yd,l.ground);i.add(y,I,L);let X=ku({root:i,under:{at(z,F){let Z=0,ce=0,j=z;if(rt.on){j=z+rt.shift,ce=Hn(j);let pe=rt.m*ce+F;Z=pe<0?-1:1,F=pe-Z*ce,ce<Wu&&F*Z<-ce&&(F=-Z*ce)}let $=Wi(F);return $>Wu+.5?0:Um($>3.4?F-hc(j,F<0?1:2):F)[0]}},mats:l,chunks:u,pools:g,back:y,clouds:I,plain:L,at:(z,F,Z,ce)=>{if(!rt.on)return z.run===void 0?ce:999;let j=F+rt.shift,$=pe=>Z?j-pe-wt:pe-j;if(z.run!==void 0)return $(z.run);for(let pe of[-1,0,2,3]){let xe=z.base+pe*nn;if(xe>=180&&xe<1020)continue;let Re=$(xe);if(Re>-150&&Re<345)return Re}return 999},snug:!0,aside:(z,F)=>z.run!==void 0&&F<2!=rt.m<0&&Hn(z.run+(F&1?45:15))>9,bands:[26,28,64,67],lod:[318,-70,-330]}),B=0,H=.7,C=!1,Y=!1;return{...X,windy(z){H=.7+2.1*z},snowy(z){C=z;for(let F of u)F.snow&&(F.snow.visible=Y||z)},update(z,F,Z,ce,j){X.update(z,F,Z,ce,j);let $=[0,0,0],pe=qd(.1,Gu(0,Z-B));B=Z;for(let xe of u)if(xe.g.visible){let Re=Wi(xe.g.position.z-wt/2+z);for(let k of xe.detail)k.children[0].renderOrder=-7-Re*4e-4,k.children[1]&&k.children[1].renderOrder<-6&&(k.children[1].renderOrder=-6.8-Re*4e-4)}for(let xe of _){xe.turn-=pe*H*xe.pace;let Re=u[xe.c];if(!Re.g.visible)continue;let k=xe.z+Re.g.position.z,re=Dm(xe.x-F.x,k-F.z),fe=re>130?2:re>50?1:0,ue=b[fe];$[fe]>=[6,14,26][fe]||(M.makeTranslation(xe.x,xe.y,k).multiply(w.makeRotationY(xe.yaw)).multiply(R.makeRotationZ(xe.turn)).scale(v.setScalar(xe.s)),M.multiply(R.makeTranslation(0,0,2.6)),ue.setMatrixAt($[fe]++,M))}b.forEach((xe,Re)=>{xe.count=Y?1:$[Re],xe.instanceMatrix.needsUpdate=!0})},showAll(z){Y=z,X.showAll(z);for(let F of b)F.count=1,F.visible=!0;for(let F of u)F.snow&&(F.snow.visible=z||C)}}}var{PI:$d}=Math,qu=(n,e,t,i,s=1,r="wheelRoad",o)=>[[-n,e,i,s,r,1,o],[n,e,i,s,r,1,o],[-n,t,i,s,r,0,o],[n,t,i,s,r,0,o]],ea=[{id:"ute",name:"The ute",cut:0,engine:"ute",voice:"toot"},{id:"wagon",name:"A four-wheel drive",mate:[-.34,2.36,.95],driver:[.44,.72,-.42],small:.8,dim:!0,wheels:qu(.92,-1.62,1.42,.52,1,"wheel"),cut:.02,shade:5.4,tall:.55,engine:"ute",voice:"toot",perch:[0,null,-2.1],toys:{surf:[.46,2.73,.45],duck:[0,null,-1.95],teddy:[0,1.12,-2.94],horns:[0,1.52,-2.86],cat:[-.3,null,-.36],sunnies:[0,1.74,-1.3,{tip:.12}],dog:[-.4,null,1.72],flag:[-.84,2.48,-.9],pinwheel:[.84,2.48,-.58],balloons:[-.84,2.48,2.08],rockets:[1.3,1.15,0],flowers:{y:1.3,side:[-.72,-.05,.62,1.3,1.98],back:[[.44,1.3],[.74,1.3],[-.74,1.3]],size:.85}}},{id:"taxi",name:"A taxi",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:qu(.88,-1.62,1.52,.46),cut:.28,shade:5,tall:0,engine:"car",voice:"beep",perch:[0,null,-1.9],toys:{surf:[.6,2.16,.55,{tip:.2}],duck:[-.46,null,-1.78],teddy:[0,.98,-2.7],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.98,{tip:.15}],dog:[.3,null,2.28],flag:[-.78,1.93,-.18],pinwheel:[.88,1.06,2.56],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1,side:[-.74,-.08,.58],top:[[-.55,2.44],[-.1,2.62],[.62,2.62]],size:.8}}},{id:"limo",name:"A limousine",mate:[-.36,1.3,1.45],driver:[.42,.42,-.92],small:.8,dim:!0,wheels:qu(.88,-2.52,2.42,.46),cut:.3,shade:6.2,tall:.25,engine:"car",voice:"posh",perch:[0,null,-2.6],toys:{surf:[.44,.85,{}],duck:[0,null,-2.72],teddy:[0,.98,-3.58],horns:[0,1.12,-3.34],cat:[-.36,null,-.42],sunnies:[0,1.55,-1.88,{tip:.15}],dog:[.42,null,3.04],flag:[-.78,1.93,-1.08],pinwheel:[.78,1.93,-1.08],balloons:[-.88,1.06,3.22],rockets:[1.28,.74,-.05],flowers:{y:.98,side:[-1.5,-.75,0,.75,1.5],top:[[-.55,3.3],[-.1,3.32],[.35,3.3]],size:.8}}},{id:"bus",name:"A school bus",mate:[-.3,2.5,.55],driver:[.5,.98,-1.95],small:.8,dim:!0,wheels:qu(.9,-1.85,1.85,.5),cut:.1,shade:6,tall:.75,engine:"bus",voice:"bus",perch:[0,null,-1.9],toys:{surf:[.46,.4,{}],duck:[.36,null,-2.18],teddy:[0,.78,-3.18],horns:[0,2.5,-2.9],cat:[-.46,null,-1.36],sunnies:[0,1.8,-3.12,{size:1.05}],dog:[.4,null,2.42],flag:[-.92,2.54,-.95],pinwheel:[.92,2.54,-.6],balloons:[-.92,2.54,1.9],rockets:[1.36,.92,0],flowers:{y:1.06,side:[-.9,-.3,.3,.9,2.76],back:[[.02,1.14],[.44,1.14]],size:.9}}},{id:"bike",name:"A motorbike",mate:[0,1.12,.98],driver:[0,1,-.02],small:.92,legs:"ride",wheels:[[0,-1.42,.52,1,"wheelBike",1],[0,1.18,.52,1,"wheelBike",0]],cut:.52,shade:4.2,tall:0,engine:"bike",voice:"meep",bank:4.5,perch:[0,null,-1.5],toys:{surf:[0,.52,{side:1,y:1.2,size:.8,flat:!0,out:.12}],duck:[0,1.32,-.8,{size:.5}],teddy:[0,1.36,1.47,{turn:$d,size:.7}],horns:[0,1.44,-1.16,{size:.5}],cat:[-.36,1.58,1.34,{size:.45}],sunnies:[0,1.28,-1.32,{size:.42}],dog:[0,1.16,-1.62,{size:.6}],flag:[.42,1.55,1.42],pinwheel:[-.56,1.4,-.68,{size:.7}],balloons:[-.42,1.55,1.42],rockets:[.36,.66,1.18,{size:.65}],flowers:{y:1.34,wave:0,side:[.75,1.23],back:[[-.27,1.34],[.27,1.34]],size:.75}}},{id:"tractor",name:"A tractor",mate:[-.36,.98,2.26],driver:[0,1.18,.52],small:.9,legs:"sit",wheels:[[-.72,-1.72,.52,.9,"wheel",1,"cream"],[.72,-1.72,.52,.9,"wheel",1,"cream"],[-.98,.62,.98,1.35,"wheel",0,"cream"],[.98,.62,.98,1.35,"wheel",0,"cream"]],cut:-.3,shade:5.2,tall:.2,engine:"tractor",voice:"putt",perch:[0,null,-1.5],toys:{surf:[.6,2.2,1.4,{tip:$d/2-.36,size:.85}],duck:[0,null,-1.5,{size:.75}],teddy:[0,1.06,-2.44,{size:.8}],horns:[0,1.74,-2.12,{size:.8}],cat:[-.08,null,-.86,{size:.85}],sunnies:[0,1.44,-2.42,{size:.72}],dog:[.42,null,2.42],flag:[-.54,2.74,1.12],pinwheel:[-.96,1.22,1.96],balloons:[-.9,1.22,2.82],rockets:[.7,1.34,-.95,{size:.9}],flowers:{y:1.2,wave:0,side:[1.9,2.3,2.7],back:[[-.6,.92],[0,.92],[.6,.92]],size:.8}}},{id:"dumper",name:"A dump truck",mate:[-.38,2.1,1.1],driver:[.62,1.52,-1.35],small:.82,dim:!0,wheels:qu(.94,-1.45,1.35,.8,1.35,"wheel","dumpYellow"),cut:-.55,shade:5.6,tall:.6,rims:[242,167,19],engine:"truck",voice:"airhorn",perch:[-.44,null,-1.6],toys:{surf:[.62,.8,{}],duck:[.6,3.02,-1.1,{size:.8}],teddy:[0,1.1,-2.56],horns:[0,1.52,-2.36],cat:[-.46,null,-1.55],sunnies:[.6,2.42,-2.04,{size:.55}],dog:[-.36,null,2.02],flag:[1.16,2.68,-.7],pinwheel:[-1.16,2.68,-.7],balloons:[-1.16,2.66,2.4],rockets:[1.44,1.88,.7],flowers:{y:2.4,side:[-.22,.42,1.08,1.72],size:.95}}},{id:"digger",name:"An excavator",mate:[-.4,1.86,.88],driver:[-.5,1.02,-.42],small:.8,dim:!0,wheels:[],cut:.3,shade:5.6,tall:.45,engine:"truck",voice:"backing",perch:[-.5,null,-.6],toys:{surf:[0,1.46,{turn:$d/2}],duck:[.44,null,-.12,{size:.65}],teddy:[-.5,1.24,-1.28,{size:.75}],horns:[-.5,2.5,-1,{size:.6}],cat:[-.5,null,-.4,{size:.8}],sunnies:[-.5,1.92,-1.2,{size:.46}],dog:[.36,null,.66,{size:.85}],flag:[.92,2.04,.42],pinwheel:[.92,2.04,1.04],balloons:[-.9,2.4,-.8],rockets:[1.28,1.04,.9],flowers:{y:1.38,side:[.55,1,1.45],back:[[-.66,1.52],[-.16,1.62],[.8,1.56]],size:.95}}},{id:"hover",name:"A hovercraft",mate:[-.4,.82,.55],driver:[.42,.88,-.34],small:.9,legs:"sit",wheels:[],shade:5,tall:0,engine:"fan",voice:"whoosh",float:.1,slip:.35,bank:-.6,perch:[-.3,null,-1.5],toys:{surf:[-1.1,-.4,{}],duck:[-.32,null,-1.5,{size:.7}],teddy:[.86,.98,-2.3],horns:[0,1.06,-1.8],cat:[.48,null,.8],sunnies:[0,1.04,-2.46,{size:.8}],dog:[-.42,null,-.4],flag:[.98,.98,1.5],pinwheel:[.98,.98,-1.5],balloons:[-.98,.98,1.5],rockets:[1.44,.72,.5],flowers:{y:.86,wave:0,side:[-1.8,-.85,.2,1.3],back:[[-.5,.86],[0,.86],[.5,.86]],size:.9}}},{id:"ship",name:"A space ship",mate:[0,1.48,1.1],driver:[0,.92,-.55],small:.9,wheels:[],shade:5.2,tall:.3,engine:"ship",voice:"zap",float:.42,bank:2.2,perch:[0,null,-1.5],toys:{surf:[0,2.06,{turn:$d/2}],duck:[-.92,null,.95,{size:.7}],teddy:[0,.95,-2.4,{size:.75}],horns:[0,1.3,-1.72,{size:.6}],cat:[0,null,-1.46,{size:.8}],sunnies:[0,1.1,-2.14,{size:.42}],dog:[0,null,.3,{size:.7}],flag:[.56,1.84,1.7],pinwheel:[-.92,1.16,.2],balloons:[-.56,1.84,1.7],rockets:[1.52,.55,.9,{size:.8}],flowers:{y:.7,wave:0,side:[.55,1,1.45],back:[[0,1.24],[-.34,.95],[.34,.95],[0,.66]],size:.85}}},{id:"cow",name:"A cow",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"moo",walks:!0,perch:[0,null,1.1],toys:{surf:[0,.34,{side:1,y:1.64,size:.8}],duck:[0,null,-1.44,{on:"head",size:.36}],teddy:[0,1.18,-1.12,{size:.8}],horns:[0,null,-.66,{on:"head",size:.6}],cat:[0,null,-1.1,{on:"head",size:.45}],sunnies:[0,.76,-1.2,{on:"head",size:.44}],dog:[0,null,1.26,{size:.7}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.5,{size:.8}],balloons:[-.42,null,1.42],rockets:[null,.96,.42,{size:.72}],flowers:{y:1.52,side:[-.62,.02,.46,.9],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"unicorn",name:"A unicorn",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"neigh",walks:!0,perch:[0,null,1],toys:{surf:[0,.3,{side:1,y:1.66,size:.8}],duck:[0,null,-1.02,{on:"head",size:.34}],teddy:[0,1.22,-1.06,{size:.75}],horns:[0,1.3,-.52,{on:"head",size:.5}],cat:[0,null,-.44,{on:"head",size:.4}],sunnies:[0,1.04,-.78,{on:"head",size:.44}],dog:[.04,null,1.16,{size:.62}],flag:[.38,null,.92,{size:.9}],pinwheel:[.32,null,1.38,{size:.8}],balloons:[-.4,null,1.3],rockets:[null,1.18,.36,{size:.72}],flowers:{y:1.56,side:[-.52,.08,.5,.9],back:[[-.25,1.5],[.25,1.5]],size:.8}}},{id:"camel",name:"A camel",mate:[0,2.12,1.02],driver:[0,1.8,-.72],small:.9,legs:"ride",wheels:[],shade:5,tall:.45,voice:"grumble",walks:!0,perch:[0,null,.2],toys:{surf:[0,.26,{side:1,y:1.78,size:.8}],duck:[0,null,-1.56,{on:"head",size:.34}],teddy:[0,1.32,-1.14,{size:.7}],horns:[0,2.36,-1.04,{size:.55}],cat:[0,null,-1.04,{on:"head",size:.5}],sunnies:[0,1.17,-1.4,{on:"head",size:.38}],dog:[0,null,.16,{size:.8}],flag:[.42,2,1.36,{size:.9}],pinwheel:[.44,1.7,1.62,{size:.8}],balloons:[-.5,2,1.62],rockets:[null,1.26,.28,{size:.72}],flowers:{y:1.68,side:[.62,1,1.36],size:.85}}},{id:"dino",name:"A dinosaur",voice:"rumble",tall:1,walks:!0,toys:{surf:[0,.5,{side:1,y:2.88}],duck:[0,null,-1.5,{on:"head",size:.7}],teddy:[0,2.35,-1.15],horns:[0,.8,-.2,{on:"head",size:.95}],cat:[0,null,-.5,{on:"head",size:.55}],sunnies:[0,.42,-.95,{on:"head",size:.95}],dog:[0,null,1.98],flag:[.62,null,1.5],pinwheel:[-.62,null,1.5],balloons:[-.3,null,2.5],rockets:[null,1.6,.7],flowers:{y:2.02,side:[-.4,.2,.8,1.4],back:[],size:1}}}],gc=n=>ea.find(e=>e.id===n)||ea[0];var _c=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],ja=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],el=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Os={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},tl=Object.values(Os).filter(n=>n.m).map(n=>n.m),Ry=n=>Object.values(Os).find(e=>e.m===n)||{},xc={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},Qa={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},yc={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},bc=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(n=>({...n,wear:n.wear||{hat:n.id,top:n.id,legs:n.id}})),km=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],dr=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Om=n=>n[0]<<16|n[1]<<8|n[2],xE=(n,e)=>dr(n).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function zm(n){for(let d in n)if(d.startsWith("hat")){let x=n[d];if(!x.lit){x.lit=!0;for(let _=3;_<x.col.length;_+=4)x.col[_]=Math.max(x.col[_],118),x.nrm[_]=Math.sign(x.nrm[_]||1)*Math.max(Math.abs(x.nrm[_]),34)}}let e={},t=new Map,i=d=>e[d]||(e[d]=Nt(n[d])),s={},r=56,o=.76,l=d=>Math.floor((d/o+1)*r/2),a=d=>{if(s[d])return s[d];let{pos:x,idx:_}=n[d],E=s[d]=new Float32Array(r*r).fill(9);for(let p=0;p<_.length;p+=3){let[h,b,M]=[_[p]*3,_[p+1]*3,_[p+2]*3],w=(v,f)=>Math.hypot(x[v]-x[f],x[v+2]-x[f+2]),R=Math.min(24,Math.ceil(Math.max(w(h,b),w(b,M),w(M,h))/(o/r)));for(let v=0;v<=R;v++)for(let f=0;f<=R-v;f++){let y=v/R,T=f/R,I=1-y-T,L=l(x[h]*I+x[b]*y+x[M]*T),V=l(x[h+2]*I+x[b+2]*y+x[M+2]*T);L>=0&&V>=0&&L<r&&V<r&&(E[V*r+L]=Math.min(E[V*r+L],x[h+1]*I+x[b+1]*y+x[M+1]*T))}}return E},u={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},g=(d,x)=>{let _=`${d}<${x}`;if(e[_])return e[_];let E=n[d.slice(0,-3)],p=E.pos.slice(),[h,b,M]=u[x],w=d==="hairBunHat"?1:d==="hairMohawkHat"?.56:b;for(let R=0;R<p.length;R+=3){let v=p[R+1],f=Math.hypot(p[R],p[R+2]);if(!(v<=h))if(f<w){let y=Math.min(1,M/f);p[R]*=y,p[R+2]*=y,p[R+1]=Math.min(v,h+.05)}else p[R+1]=h+.09*Math.tanh((v-h)/.09)}return e[_]=Nt({...E,pos:p})},m=(d,x)=>{if(u[x])return g(d,x);let _=`${d}<${x}`;if(e[_])return e[_];let E=a(x),p=n[d].pos.slice();for(let h=0;h<p.length;h+=3){let b=l(p[h]*1.015),M=l(p[h+2]*1.015);if(b<0||M<0||b>=r||M>=r)continue;let w=9;for(let R=-1;R<2;R++)for(let v=-1;v<2;v++)b+R>=0&&M+v>=0&&b+R<r&&M+v<r&&(w=Math.min(w,E[(M+v)*r+b+R]));p[h+1]=Math.min(p[h+1],w-.012)}return e[_]=Nt({...n[d],pos:p})};return{get(d,x,_){let E=x?Object.keys(x):[];if(!E.length)return i(d);let p=d+JSON.stringify(x)+(_||""),h=t.get(p);if(h)return h;let b=_?m(d,_):i(d),M=new Map(E.map(R=>[Om(dr(ur[R])),x[R]])),w=new Uint8Array(n[u[_]?d.slice(0,-3):d].col);for(let R=0;R<w.length;R+=4){let v=M.get(w[R]<<16|w[R+1]<<8|w[R+2]);v&&(w[R]=v[0],w[R+1]=v[1],w[R+2]=v[2])}return h=new Ei,h.setAttribute("position",b.attributes.position),h.setAttribute("nrm",b.attributes.nrm),h.setAttribute("col",new Xn(w,4,!0)),h.setIndex(b.index),h.boundingSphere=b.boundingSphere,t.set(p,h),h}}}var Xu=(n,e)=>{let t={};for(let i in n.paint||{})t[i]=dr(ur[n.paint[i]]);if(e)for(let i in n.dye||{})t[i]=xE(e,n.dye[i]);return t},Jd=(n,e)=>{let t=Os[e.hat];return t&&t.m?n.get(t.m,Xu(t,el[e.dye])):null},yE=(n,e,t)=>{let i=Xu(n,e),s=(...o)=>{for(let l of o)if(i[l])return i[l]},r=s("navy","dino","skirt","robe")||dr(ur[n.m==="legsPaws"?"dino":n.m==="legsSkirt"?"skirt":n.m==="legsRobe"?"robe":"navy"]);return{navy:r,cuff:n.bare?t:r,boot:s("boot")||(n.m==="legsPaws"?r:dr(ur[n.m==="legsSkirt"?"shoe":"boot"]))}};function Yu(n,e,{seated:t=!1}={}){let i=new mt,s=new mt,r=new mt,o=new mt,l=h=>{let b=new dt(n.get("face"),e);return b.frustumCulled=!1,h.add(b),b},a=l(i);i.add(s);let u=l(s);s.add(r,o),r.position.y=.98;let g=l(r),m=l(r),d=l(r),x=l(o),_=[-1,1].map(h=>{let b=l(s);return b.position.set(h*.27,.9,0),b});a.visible=!t,m.scale.set(1.015,1,1.015);let E=null,p={astride(h){E=h,a.visible=!t||!!h},root:i,chest:s,head:r,legs:a,arms:_,back:o,hat:d,look:null,kind:null,wear(h,b){p.look=h;let M=Qa[h.top]||Qa.tee,w=yc[h.legs]||yc.pants,R=el[h.dye],v=Xu(M,R),f=dr(_c[h.skin]);u.geometry=n.get(M.m,v),a.geometry=E?n.get(E==="sit"?"legsSit":"legsRide",yE(w,R,f)):n.get(w.m,w.bare?{...Xu(w,R),skin:f}:Xu(w,R));let[y,T]=M.arm,I=L=>v[L]||dr(ur[L]);_.forEach(L=>{L.geometry=n.get("arm",{shirt:I(y),skin:T?I(T):f})}),g.geometry=n.get("face",{skin:f,cheek:f.map((L,V)=>Math.round(L*[.98,.76,.83][V]))}),p.kind=M.back||null,x.visible=!!M.back&&!t,x.visible&&(x.geometry=n.get("back"+M.back[0].toUpperCase()+M.back.slice(1),M.back==="cape"?{}:v),o.position.set(...Jx[M.back])),p.setHat(b?null:Jd(n,h),(Os[h.hat]||{}).over,(Os[h.hat]||{}).m)},air(h,b){if(!d.visible)return;let M=h>.02;if(d.position.y=.66*h+(M?.025*Math.sin(b*3)*h:0),d.rotation.set(.1*h,0,.1*h*Math.sin(b*2.1)),M===p.up)return;p.up=M;let w=xc[p.look.hair],R=M?null:(Os[p.look.hat]||{}).over;m.visible=!!w&&R!=="all",m.visible&&(m.geometry=n.get(R==="top"?w+"Hat":w,{hair:dr(ja[p.look.tint])},R==="top"&&Os[p.look.hat].m))},setHat(h,b,M){p.up=!1,d.visible=!!h,h&&(d.geometry=h);let w=xc[p.look.hair],R=h?b:null;if(m.visible=!!w&&R!=="all",m.visible&&(m.geometry=n.get(R==="top"?w+"Hat":w,{hair:dr(ja[p.look.tint])},R==="top"&&M)),t&&h&&p.open)d.scale.y=1,d.position.y=0;else if(t&&h){let v=h.boundingBox||(h.computeBoundingBox(),h.boundingBox),f=v.max.y>.76?.31/(v.max.y-.45):1;d.scale.y=f,d.position.y=.45*(1-f)}},sway(h,b){x.visible&&(p.kind==="cape"?o.rotation.set(-.02-b*.022-.05*Math.sin(h*9),0,.03*Math.sin(h*5)):p.kind!=="pack"?o.rotation.set(.05*Math.sin(h*7),.28*Math.sin(h*5),0):o.rotation.set(0,0,0))}};return p}var Qs=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(n=>({id:n})),nl=100,$u=20,Lr=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function vc(n,e,t,i,s=n.get(t)){let r=Om(dr(ur[i])),o=e[t].col,l=[],a=[],u=s.index.array;for(let g=0;g<u.length;g+=3){let m=u[g]*4;(Om([o[m],o[m+1],o[m+2]])===r?l:a).push(u[g],u[g+1],u[g+2])}return[l,a].map(g=>{let m=new Ei;for(let d of["position","nrm","col"])m.setAttribute(d,s.attributes[d]);return m.setIndex(g),m})}function Cy(n,e){let[t,i]=vc(n,e,"uteFront","teal"),[s,r]=vc(n,e,"uteBack","tray");return{panels:t,front:i,tray:s,back:r}}function Iy(){let n=["teal","tray"].map(t=>{let i=ot({lump:.45,freq:.36,paint:!0});return i.userData.own=dr(ur[t]).map(s=>s/255),i}),e=t=>{let i=Lr.find(r=>r.id===t)||Lr[0],s=dr(i.c).map(r=>r/255);n.forEach((r,o)=>{let l=o===1&&!i.kind,a=l?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((u,g)=>(u/r.userData.own[g])**2)),r.uniforms.uKind.value=l?0:i.kind||0})};return e("teal"),{mats:n,set:e}}var Py="outback-treasure-hunt",Ly=()=>4+Math.floor(Math.random()*3),Bm=()=>11+Math.floor(Math.random()*2),ht={coins:0,owned:[],looks:km.map(n=>({...n})),ute:"teal",dry:4,mist:Bm(),snow:3,car:"ute",won:[],toys:[],bare:1,found:0,place:0,robot:0},Ro=(n,e)=>Number.isInteger(n)&&n>=0&&n<e?n:0,vE=(n,e)=>{n=n&&typeof n=="object"?n:{};let t=(i,s)=>Object.prototype.hasOwnProperty.call(s,n[i])?n[i]:e[i];return{hat:t("hat",Os),hair:t("hair",xc),top:t("top",Qa),legs:t("legs",yc),skin:Ro(n.skin,_c.length),tint:Ro(n.tint,ja.length),dye:n.dye===void 0?e.dye:Ro(n.dye,el.length)}};try{let n=JSON.parse(localStorage.getItem(Py));if(n&&typeof n=="object"){ht.coins=Number.isInteger(n.coins)&&n.coins>=0?Math.min(n.coins,nl):0;let e=[...bc,...Lr].filter(i=>i.price).map(i=>i.id);ht.owned=Array.isArray(n.owned)?e.filter(i=>n.owned.includes(i)):[],ht.found=Ro(n.found,4),ht.place=Ro(n.place,ht.found+1),ht.robot=Ro(n.robot,3),n.dry!==void 0&&(ht.dry=Ro(n.dry,6)),Number.isInteger(n.mist)&&(ht.mist=Ro(n.mist,13)),Number.isInteger(n.snow)&&(ht.snow=Ro(n.snow,7)),ea.some(i=>i.id===n.car)&&(ht.car=n.car);let t=i=>Array.isArray(i)?Qs.map(s=>s.id).filter(s=>i.includes(s)):[];ht.won=t(n.won),ht.toys=n.bare===1?t(n.toys).filter(i=>ht.won.includes(i)):[],ht.looks=km.map((i,s)=>vE(Array.isArray(n.looks)?n.looks[s]:null,i)),Lr.some(i=>i.id===n.ute&&(!i.price||ht.owned.includes(i.id)))&&(ht.ute=n.ute)}}catch{}var Zd=0,il=()=>{clearTimeout(Zd),Zd=0;try{localStorage.setItem(Py,JSON.stringify(ht))}catch{}},to=()=>{Zd||(Zd=setTimeout(il,1500))};addEventListener("pagehide",il);document.addEventListener("visibilitychange",()=>{document.hidden&&il()});var Po={};o_(Po,{ah:()=>jm,baa:()=>er,beep:()=>ig,boing:()=>gs,buzz:()=>Ec,chomp:()=>ep,choo:()=>Qm,chug:()=>Zm,clap:()=>eh,click:()=>mr,clop:()=>ag,cow:()=>Rc,crack:()=>ME,creak:()=>ll,dig:()=>Gm,ding:()=>Sc,drop:()=>Jm,drum:()=>Ym,giggle:()=>gr,gulp:()=>na,gust:()=>lp,hooray:()=>no,hop:()=>ul,horn:()=>th,moo:()=>Ju,motor:()=>jd,munch:()=>tp,nibble:()=>SE,oops:()=>io,pat:()=>wE,patter:()=>EE,pay:()=>Zu,pop:()=>Tc,present:()=>Ku,rain:()=>Mc,ratchet:()=>ng,saw:()=>np,scatter:()=>Wm,servo:()=>qm,shears:()=>og,shutter:()=>lg,skate:()=>rg,skid:()=>Km,sleep:()=>Hm,snore:()=>sp,sparkle:()=>Io,splash:()=>wc,squeak:()=>bE,squelch:()=>al,step:()=>Xm,stomp:()=>sg,stretch:()=>eg,swipe:()=>Co,swoosh:()=>rp,thud:()=>Gi,thunder:()=>Vm,toot:()=>ip,toss:()=>ju,unfold:()=>ap,voice:()=>cp,wake:()=>Dr,whee:()=>cl,whistle:()=>tg,wind:()=>Ac,wink:()=>op,yum:()=>Qu,zoom:()=>$m});var Bt,pr,ol;function Dr(){if(Bt){Bt.state==="suspended"&&Bt.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Bt=new n,pr=Bt.createGain(),pr.gain.value=.5,pr.connect(Bt.destination);let e=Bt.createOscillator(),t=Bt.createOscillator(),i=Bt.createBiquadFilter(),s=Bt.createGain(),r=Bt.createOscillator(),o=Bt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,i.type="lowpass",i.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(i),t.connect(i),i.connect(s),s.connect(pr),e.start(),t.start(),r.start(),ol={o1:e,o2:t,g:s,putt:r,pg:o,f:i}}var Dy={ute:[50,16,260,12,.075,.025],car:[62,20,230,19,.06,.012],bus:[38,9,210,9,.09,.03],truck:[33,8,240,8,.095,.034],tractor:[44,7,330,6.2,.08,.052],bike:[74,40,420,21,.055,.026],fan:[118,26,520,33,.04,.016],ship:[146,60,620,5,.03,.012]};function jd(n,e,t="ute"){if(!Bt)return;let i=Bt.currentTime,[s,r,o,l,a,u]=Dy[t]||Dy.ute;ol.g.gain.setTargetAtTime(n?a:0,i,.2),ol.pg.gain.setTargetAtTime(n?u:0,i,.2),ol.f.frequency.setTargetAtTime(o,i,.2),ol.o1.frequency.setTargetAtTime(s+e*r,i,.12),ol.o2.frequency.setTargetAtTime((s+e*r)*2,i,.12),ol.putt.frequency.setTargetAtTime(l*(1+e*.42),i,.12)}function Qe(n,e,t,i,s="sine",r=1){if(!Bt)return;let o=Bt.currentTime+e,l=Bt.createOscillator(),a=Bt.createGain();l.type=s,l.frequency.setValueAtTime(n,o),r!==1&&l.frequency.exponentialRampToValueAtTime(n*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(i,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(a),a.connect(pr),l.start(o),l.stop(o+t+.02)}var _E=[523,587,659,784,880,1047,1175,1319,1568,1760],Sc=n=>{let e=_E[n%10];Qe(e,0,.12,.3,"triangle"),Qe(e*1.5,.07,.35,.28,"triangle"),Qe(e*3,.07,.25,.06)},Co=()=>Qe(260,0,.12,.16,"sine",2.2),Gi=()=>Qe(150,0,.12,.2,"sine",.6),mr=()=>{Qe(420,0,.09,.3,"triangle",1.5),Qe(840,.06,.16,.2,"triangle")},no=()=>[523,659,784,1047,784,1047,1319].forEach((n,e)=>{Qe(n,.18+e*.1,e===6?.6:.16,.24,"triangle"),Qe(n/2,.18+e*.1,.16,.12,"square")}),Hm=n=>{Bt&&(n?Bt.suspend():Bt.resume())},Kd,sl,Qd=()=>{if(!Kd){Kd=Bt.createBuffer(1,Bt.sampleRate,Bt.sampleRate);let e=Kd.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let n=Bt.createBufferSource();return n.buffer=Kd,n.loop=!0,n};function Mc(n){if(!Bt||!sl&&n<.01)return;if(!sl){let i=Qd(),s=Bt.createBiquadFilter(),r=Bt.createBiquadFilter(),o=Bt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,i.connect(r),r.connect(s),s.connect(o),o.connect(pr),i.start(),sl={g:o,v:0}}if(Math.abs(n-sl.v)<.02&&(n>0||sl.v===0))return;sl.v=n;let e=sl.g.gain,t=Bt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(n*.055,t,.4),n>0&&e.setTargetAtTime(n*.016,t+4,2.5)}function Vm(n=1){if(!Bt)return;let e=Bt.currentTime,t=Qd(),i=Bt.createBiquadFilter(),s=Bt.createGain();t.playbackRate.value=.5,i.type="lowpass",i.frequency.setValueAtTime(260,e),i.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*n),e+r)),t.connect(i),i.connect(s),s.connect(pr),t.start(e,Math.random()*.5),t.stop(e+3.4)}function gn(n,e,t,i,s,r=1){if(!Bt)return;let o=Bt.currentTime+n,l=Qd(),a=Bt.createBiquadFilter(),u=Bt.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(s,o+e),u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(t,o+.015),u.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(a),a.connect(u),u.connect(pr),l.start(o,Math.random()*.5),l.stop(o+e+.02)}var wc=()=>{gn(0,.7,.5,1800,500,.7),gn(.08,.5,.25,3500,1200,.8)},Ju=()=>{Qe(150,0,.55,.3,"sawtooth",.7),Qe(226,.02,.5,.14,"triangle",.7)},ep=()=>{gn(0,.12,.7,900,300,2),Qe(120,0,.14,.4,"triangle",.5),gn(.14,.08,.4,700,300,2)},tp=()=>{for(let n=0;n<4;n++)gn(.45+n*.32,.12,.35,650,350,2)},np=()=>{for(let n=0;n<6;n++)gn(n*.07,.07,.35,n%2?2600:1700,n%2?1800:2600,5)},al=()=>{gn(0,.25,.4,400,1500,3),Qe(180,.02,.2,.35,"sine",2.6),Qe(520,.2,.12,.25,"triangle",1.5)},io=()=>{Qe(440,0,.16,.22,"triangle",.8),Qe(330,.15,.3,.22,"triangle",.7)},Wm=n=>{for(let e=0;e<n;e++)Qe(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},Zu=n=>{for(let e=0;e<n;e++)Qe(1100-e*60,e*.11,.12,.2,"triangle");Qe(1320,n*.11+.05,.4,.25,"triangle"),Qe(1980,n*.11+.05,.35,.12)},Gm=()=>{gn(0,.28,.42,260,900,1.2),Qe(92,0,.18,.28,"sine",.6),gn(.34,.34,.2,1300,500,1)},qm=n=>{Qe(n?150:210,0,.42,.05,"sawtooth",n?1.5:.66),gn(0,.4,.05,500,700,4)},ll=()=>{Qe(190,0,.6,.12,"sawtooth",1.7),gn(0,.5,.12,500,900,6)},Io=()=>[1047,1319,1568,2093,2637,3136].forEach((n,e)=>Qe(n,.35+e*.07,.5,.13)),cl=()=>{Qe(300,0,1.1,.25,"triangle",4),Qe(303,0,1.1,.15,"sine",4)},Xm=n=>{Qe(n?74:86,0,.13,.42,"sine",.55),gn(0,.06,.1,420,200,1)},Ym=()=>{for(let n=0;n<11;n++)Qe(170+n*9,n*.085,.07,.1+n*.018,"triangle",.7)},Ku=()=>{gn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((n,e)=>Qe(n,.04+e*.055,.5,.15,"triangle"))},ta;function Ec(n){if(!(!Bt||!ta&&n<.02)){if(!ta){let e=Bt.createOscillator(),t=Bt.createOscillator(),i=Bt.createGain(),s=Bt.createBiquadFilter(),r=Bt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,i.gain.value=9,t.connect(i),i.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(pr),e.start(),t.start(),ta={o:e,g:r,v:0}}Math.abs(n-ta.v)<.015&&(n>0||ta.v===0)||(ta.v=n,ta.g.gain.setTargetAtTime(n*.075,Bt.currentTime,.08),ta.o.frequency.setTargetAtTime(118+n*52,Bt.currentTime,.1))}}var $m=()=>{Qe(190,0,.5,.16,"sawtooth",1.9),Qe(196,.02,.5,.12,"triangle",1.9)},gr=()=>[620,740,660,800,700,900].forEach((n,e)=>Qe(n,.18+e*.075,.09,.14,"triangle",1.25)),na=()=>{Qe(120,0,.4,.26,"sawtooth",1.8),Qe(300,.3,.22,.2,"triangle",.6),Qe(180,.46,.25,.22,"triangle",1.7)},Jm=()=>Qe(900,0,.75,.2,"triangle",.3),Zm=n=>{Qe(n%2?74:66,0,.09,.2,"square",.7),gn(0,.05,.1,500,260,1.5)},ip=()=>{Qe(440,0,.12,.2,"square"),Qe(554,0,.12,.14,"square"),Qe(440,.18,.28,.2,"square"),Qe(554,.18,.28,.14,"square")},ul=()=>Qe(330,0,.22,.24,"triangle",2.1),Tc=()=>{gn(0,.07,.6,1600,500,1),Qe(700,0,.09,.3,"triangle",.4)},ju=()=>{Qe(380,0,.35,.2,"sine",1.9),gn(0,.2,.12,900,2200,1)},Qu=()=>{tp(),Qe(294,.5,.28,.22,"triangle",1.25),Qe(392,.85,.5,.24,"triangle",.85)},Km=()=>{gn(0,.9,.35,1500,420,1.6),Qe(250,0,.6,.12,"sawtooth",.6)},gs=()=>{Qe(210,0,.32,.3,"triangle",2.4),Qe(330,.16,.22,.2,"sine",1.7)},sp=(n,e)=>{if(n){gn(0,2.5,.2*e,130,240,2.5);for(let t=0;t<12;t++)Qe(50+t*1.2,.15+t*.17,.15,.15*e,"sawtooth",.85)}else gn(0,1.7,.14*e,640,230,1.2),Qe(420,.1,1.2,.025*e,"sine",.6)},jm=n=>{gn(0,.5+.1*n,.1+.07*n,380+90*n,800+260*n,2.2),Qe(130+26*n,0,.45+.1*n,.07+.035*n,"sawtooth",1.45)},Qm=()=>{gn(0,.1,.45,2600,3800,1.5),gn(.1,1.5,.75,1500,210,.7),Qe(210,.1,.55,.3,"sawtooth",.4),Qe(105,.12,.7,.3,"triangle",.45)},rp=n=>gn(0,.45,.34*n,300,1500,1.1),eh=()=>{gn(0,.07,.7,1500,900,.9),Qe(520,.05,.12,.2,"triangle",1.6)},eg=()=>{Qe(150,0,.7,.13,"sawtooth",1.9),Qe(230,.55,.3,.16,"triangle",1.5)},op=()=>{Qe(880,0,.12,.2,"triangle",1.3),Qe(1320,.11,.4,.22,"triangle")};function er(n=1,e=1,t=0){if(!Bt)return;let i=Bt.currentTime+t,s=.5+.35/n*.5,r=Bt.createOscillator(),o=Bt.createBiquadFilter(),l=Bt.createGain(),a=Bt.createOscillator(),u=Bt.createGain(),g=Bt.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*n,i),r.frequency.linearRampToValueAtTime(385*n,i+.09),r.frequency.linearRampToValueAtTime(290*n,i+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(n),a.frequency.value=8.5*Math.sqrt(n),u.gain.value=.42,g.gain.value=.58,a.connect(u),u.connect(g.gain),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(.42*e,i+.05),l.gain.setValueAtTime(.42*e,i+s*.6),l.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o),o.connect(g),g.connect(l),l.connect(pr),r.start(i),a.start(i),r.stop(i+s+.03),a.stop(i+s+.03)}var tg=()=>{Qe(1500,0,.16,.2,"sine",1.5),Qe(2250,.17,.12,.16,"sine",.72),Qe(1500,.32,.34,.22,"sine",1.75)},ng=(n=0)=>{gn(0,.05,.5,2600,1300,3),Qe(300+n*34,0,.09,.26,"triangle",.8),Qe(620+n*60,.05,.08,.12,"square",.9)},ap=n=>{(n?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,i)=>{Qe(t,i*.13,.15,.16,"square",n?1.25:.8),Qe(t/2,i*.13,.16,.24,"triangle",n?1.3:.75),gn(i*.13,.08,.35,n?500+i*260:1800-i*220,n?1400+i*300:700,2)})},ig=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([n,e],t)=>Qe(n,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),sg=()=>{Qe(92,0,.32,.6,"sine",.45),gn(0,.16,.4,420,120,1)},rg=n=>gn(0,.34,.13,n?900:1050,n?1700:1500,1.2),th=()=>{for(let n of[0,.24])Qe(392,n,.17,.14,"square"),Qe(494,n,.17,.12,"square")},og=()=>{for(let n=0;n<9;n++)gn(n*.1,.05,.2,3200,5200,4),gn(n*.1+.05,.04,.16,5200,3e3,4)},lp=(n,e)=>{gn(0,e,.34*n,260,900,1.4),gn(e*.3,e,.26*n,700,240,1.2)},rl;function Ac(n){if(!(!Bt||!rl&&n<.01)){if(!rl){let e=Qd(),t=Bt.createBiquadFilter(),i=Bt.createGain(),s=Bt.createOscillator(),r=Bt.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),i.gain.value=0,e.connect(t),t.connect(i),i.connect(pr),e.start(),s.start(),rl={g:i,v:0}}Math.abs(n-rl.v)<.03&&(n>0||rl.v===0)||(rl.v=n,rl.g.gain.setTargetAtTime(n*.1,Bt.currentTime,.4))}}function Rc(n=1,e=1){if(!Bt)return;let t=Bt.currentTime,i=1.25,s=Bt.createOscillator(),r=Bt.createBiquadFilter(),o=Bt.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*n,t),s.frequency.linearRampToValueAtTime(172*n,t+.35),s.frequency.linearRampToValueAtTime(140*n,t+i),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+i*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(r),r.connect(o),o.connect(pr),s.start(t),s.stop(t+i+.05)}var bE=(n=0)=>{let e=[620,760,560,880][n%4];Qe(e,0,.11,.17,"triangle",1.7),Qe(e*1.55,.09,.16,.15,"triangle",n%4===2?1.35:.72),Qe(e*.5,0,.13,.08,"sawtooth",1.5)},SE=()=>{Qe(300,0,.09,.2,"sine",1.9),Qe(190,.08,.1,.2,"sine",.6)},ME=()=>{gn(0,.05,.6,2600,1500,3),gn(.07,.05,.5,3e3,1700,3),gn(.13,.16,.6,2200,700,1.4)},wE=()=>{Qe(210,0,.09,.2,"sine",.6)},EE=n=>{Qe(n?250:285,0,.045,.05,"sine",.6)},ag=n=>{Qe(n?330:392,0,.05,.16,"triangle",.6),gn(0,.035,.12,900,500,2)},Ny={toot(){for(let n of[0,.22])Qe(349,n,.16,.15,"square"),Qe(440,n,.16,.11,"square")},beep(){for(let n of[0,.13,.26])Qe(587,n,.08,.13,"square"),Qe(740,n,.08,.1,"square")},posh(){[784,988,1175,1568].forEach((n,e)=>{Qe(n,e*.15,.9,.16,"triangle"),Qe(n*2.76,e*.15,.5,.03),Qe(n/2,e*.15,.5,.08)})},bus(){gn(0,.55,.34,5200,2400,.8);for(let n of[233,294])Qe(n,.34,.42,.14,"square")},meep(){for(let n of[0,.15])Qe(880,n,.09,.12,"square"),Qe(1109,n,.09,.06,"square")},putt(){for(let n=0;n<7;n++)Qe(88,n*.1,.08,.34,"sawtooth",.6),gn(n*.1,.05,.22,700,200,1);Qe(262,.72,.3,.14,"square"),Qe(330,.72,.3,.1,"square")},airhorn(){for(let n of[139,175,208])Qe(n,0,.32,.15,"sawtooth"),Qe(n,.36,.7,.15,"sawtooth")},backing(){for(let n of[0,.42,.84])Qe(1245,n,.22,.09,"square");gn(0,1.1,.1,240,520,2)},whoosh(){gn(0,1.1,.42,300,2100,.9),Qe(120,0,.9,.12,"sawtooth",2.1)},zap(){Qe(220,0,.55,.13,"sawtooth",5.2),Qe(1760,.16,.5,.1,"triangle",.28),[1319,1568,2093,2637].forEach((n,e)=>Qe(n,.5+e*.07,.16,.09,"triangle"))},moo(){Rc(.95,1.1)},neigh(){for(let n=0;n<9;n++)Qe(980-n*62+n%2*90,n*.075,.1,.11,"sawtooth",.86);gn(.62,.35,.2,900,420,1.2),[1568,1976,2349,3136].forEach((n,e)=>Qe(n,.25+e*.09,.3,.06,"triangle"))},grumble(){for(let n=0;n<13;n++)Qe(96+26*Math.sin(n*.55),n*.075,.085,.24,"sawtooth",n%2?.8:1.15);Qe(210,.2,.7,.1,"triangle",.55)},rumble(){Ju()}},cp=n=>(Ny[n]||Ny.toot)(),lg=()=>{for(let n=0;n<9;n++)gn(n*.055,.05,.2,1500+n*130,700,2.2),Qe(150+n*14,n*.055,.04,.09,"square");Qe(420,.52,.12,.14,"triangle",1.5)};var{min:TE,max:tr,abs:so,sin:Zn,cos:cg,exp:hg,floor:Uy,atan2:AE,PI:xs}=Math,ro=(n,e,t)=>n<e?e:n>t?t:n,Cc=(n,e,t)=>n+(e-n)*t,ug=(n,e)=>1-hg(-n*e),ia=n=>(n=ro(n,0,1),n*n*(3-2*n)),hl=(n=0,e=0,t=0)=>new he(n,e,t);function Fy({scene:n,M:e,blob:t,G:i,act:s,X:r,Z:o,seen:l,camera:a,next:u,onward:g,met:m}){let d=new mt;n.add(d);let x=ot({lump:.55,freq:.45,round:!0}),_=ot({lump:.4,freq:.6,round:!0}),E=(ke,Ae,je)=>{let Ze=new dt(ke,Ae);return Ze.frustumCulled=!1,je.add(Ze),Ze},p=new di(1,1);p.rotateX(-xs/2);let h=ke=>{let Ae=E(p,kn(t,ke),d);return Ae.renderOrder=-3,Ae.position.y=.07,Ae},b=1.3,M=4.5,w=new mt;w.rotation.order="YXZ",w.scale.setScalar(b),d.add(w),E(Nt(e.beeBody),x,w);let R=Nt(e.beeWing),v=[0,1].map(ke=>{let Ae=E(R,_,w);return Ae.position.set(ke?-.42:.42,.74,0),Ae}),f=h(.95),y=hl(),T=hl(),I=hl(),L=hl(),V=hl(),U=null;function X(ke,Ae){let je=i.mode==="title",Ze=je?qa[0]:u(qa,30);if(w.visible=f.visible=!!Ze&&(je||so(Ze.at-i.run)<l()),!w.visible)return U=null,0;(!U||U.b!==Ze)&&(U={b:Ze,lock:null,how:null,t:0,said:!1},y.set(r(Ze.at)+Ze.side*7,5,o(Ze.at+1))),I.copy(y);let Tt=Ze.side,Lt=Ze.at-i.run,c=(Lt-M)/tr(i.speed,4),qt=3.5,vt=xs,Mt=0,ye=0;if(je)L.set(.64+.03*Zn(Ae*.7),.36+.05*Zn(Ae*1.9),.5).unproject(a).sub(a.position).normalize().multiplyScalar(17).add(a.position),L.distanceTo(y)>8&&y.copy(L),qt=7,vt=AE(y.x-a.position.x,y.z-a.position.z)+.35*Zn(Ae*.8),Mt=.14*Zn(Ae*2.6);else if(U.how){let oe=U.t+=ke;if(U.how==="fed"&&oe<2.6){let de=oe-U.wait,ze=tr(i.run+9,Ze.at-14);L.set(r(ze)+Tt*3.2+(de>0?1.7*Zn(de*5.2):0),4.4+(de>0?1.4*(1-cg(de*5.2)):0),o(ze)),qt=de>0?9:6,Mt=de>0?.4*Zn(de*11):0}else if(U.how==="hit"&&oe<1.9){let de=ia(oe/.7),ze=i.run+M+.2+8.3*de;L.set(r(ze)+Cc(U.lock,i.o*.4+3.4*Zn(oe*4.4),de),2+2.8*ia(oe/.45)+.6*de*Zn(oe*8),o(ze+1.5*de*cg(oe*4.4))),qt=60,Mt=.55*Zn(oe*4.4+1.5)}else if(U.how==="miss"&&oe<.8){let de=U.lock-i.o;L.set(r(Ze.at)+U.lock+(de<0?-1:1)*tr(0,2.75-so(de)),1.15,o(Ze.at)),qt=14,vt=xs+oe*9,Mt=.4*Zn(oe*20)}else L.set(r(tr(Ze.at,i.run+16))+Tt*26,15,o(tr(Ze.at,i.run+16))),qt=1.7,vt=Tt>0?-xs/2:xs/2}else if(i.tall||!g()||m.has(Ze)){U.lock=null,U.said=!1;let oe=ia((26-Lt)/14);L.set(r(Ze.at)+Tt*Cc(6.6,4.6,oe)+.6*Zn(Ae*3),5+.5*oe+.4*Zn(Ae*2.3),o(Ze.at+1)),Mt=.3*oe*Zn(Ae*7)}else if(c>2.5)L.set(r(Ze.at)+Tt*(6.4+.9*Zn(Ae*.9)),5+.45*Zn(Ae*2),o(Ze.at+1));else if(c>.95){U.said||(U.said=!0,$m());let oe=ia((2.5-c)/.9);L.set(r(Ze.at)+Cc(Tt*6.4,i.o*.7+Tt*1.6,oe),5.2+1.7*oe+.25*Zn(Ae*9),o(Ze.at+1)),qt=5,Mt=.28*oe*Zn(Ae*13),ye=-.25*oe}else{U.lock===null&&(U.lock=ro(i.o+i.vo*.12,-6.5,6.5),V.copy(y),V.z-=o(Ze.at));let oe=ro((.95-c)/.95,0,1),de=oe*oe*(2.2-1.2*oe);if(L.set(Cc(V.x,r(Ze.at)+U.lock,ia(oe*1.15)),Cc(V.y,2,de),o(Ze.at)+Cc(V.z,0,oe)),qt=60,ye=-.75*Zn(TE(1,oe*1.2)*xs),Lt<M+.1){let ze=so(i.o-U.lock)<2.3?"hit":"miss";m.add(Ze),U.how=ze,U.t=0,ze==="hit"?(s.spill(),s.hop(3),i.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(L.set(r(Ze.at)+U.lock,.3,o(Ze.at)),7),Gi(),s.count("beemiss")),L.copy(y)}}y.lerp(L,ug(qt,ke));let Ie=ro((y.x-I.x)/tr(ke,.001)*.05,-.6,.6);w.position.copy(y);let we=(vt-w.rotation.y)%(2*xs);we>xs&&(we-=2*xs),we<-xs&&(we+=2*xs);let ge=ug(8,ke);w.rotation.y+=we*ge,w.rotation.z+=(Mt+Ie-w.rotation.z)*ge,w.rotation.x+=(ye-w.rotation.x)*ge;let D=.3+.62*Zn(Ae*47);v[0].rotation.z=D,v[1].rotation.z=xs-D;let P=y.y/wn[1],O=ro(4.4-y.y*.3,1.6,3.8);return f.position.x=y.x-wn[0]*P*.5,f.position.z=y.z-wn[2]*P*.5,f.scale.set(O,1,O),je?0:ro(1.15-so(Lt)/34,0,1)*(U.lock!==null&&!U.how?1.4:1)}let B=8,H=1.16,C=1.12,Y=new mt;d.add(Y);let z=["#f58cc2","#a67be2","#5ea9ee"].map(ke=>Nt(js(e.grubSeg,"grub",ke))),F=E(Nt(js(e.grubHead,"grub","#f58cc2")),_,Y),Z=(ke,Ae,je)=>{let Ze=new Ni(ke,Ae,je);return Ze.frustumCulled=!1,Y.add(Ze),Ze};F.rotation.order="YXZ";let ce=z.map(ke=>Z(ke,_,3)),j=Z(p,kn(t,.8),B+1),$=Array.from({length:B+1},(ke,Ae)=>({row:Ae?ce[Ae%3]:null,at:Uy((Ae-1)/3),sq:0,v:0,x:0,y:0})),pe=new vn,xe=new $n,Re=hl(),k=hl(0,1,0);j.renderOrder=-3,ce.forEach((ke,Ae)=>{ke.count=$.filter(je=>je.row===ke).length});let re=null,fe=.7;function ue(ke,Ae){let je=i.mode==="title",Ze=je?null:u(wo,24);if(Y.visible=!!Ze&&so(Ze.at-i.run)<l(),!Y.visible){re=null;return}if(!re||re.g!==Ze){re={g:Ze,o:-8.5,over:null,t:0,shy:0,f:i.f};for(let O of $)O.sq=O.v=0}let Tt=Ze.dir,Lt=(i.run-Ze.at)*i.f,c=-Lt/tr(i.speed,4);re.f!==i.f&&!(i.turn>0)&&(re.f=i.f,so(Lt)>5&&(re.over=null,re.t=0));let qt=wo.indexOf(Ze),vt=0;i.f<0?vt=Lt>8||re.o>fe+.4?1.6:0:Lt<-9?vt=ro((fe-re.o)/tr(c-.7,.15),0,2.4):Lt>8&&(vt=1.6),re.o+=vt*ke,re.over===null&&Lt>-4.6&&(re.over=!i.tall&&Tt*i.o<re.o+2&&Tt*i.o>re.o-11,re.over||s.count("dodge")),re.over&&re.t===0?Lt<-2.2?(i.y=tr(i.y,.75*ia((Lt+4.6)/2.4)),i.vy=0,i.nose=.42):(re.t=.001,i.y=tr(i.y,.75),i.vy=6.6,i.nose=0,s.party(1.1),gs(),gr(),s.count("bounce")):re.t>0&&(re.t+=ke);let Mt=re.over===!1&&Lt>-8&&Lt<5?tr(0,re.o+2.1-Tt*i.o):0;re.shy+=(Mt-re.shy)*ug(14,ke);let ye=Ae*5.2,Ie=ro(vt,0,1),we=re.t>0?hg(-re.t*1.6):0,ge=o(Ze.at),D=r(Ze.at);$.forEach((O,oe)=>{let de=re.o-re.shy*hg(-oe*.5)-(oe?1.36+(oe-1)*H:0)-.1*Zn(ye-oe*.8)*Ie,ze=D+Tt*de,$e=re.over&&Lt>-3.4&&Lt<2.8&&so(Tt*de-i.o)<1.7?.42*ia((Lt+3.4)/1.6):0;O.v+=(($e-O.sq)*260-O.v*11)*ke,O.sq+=O.v*ke;let ve=ro(O.sq,-.25,.5),Ce=ge+.45*Zn(oe*.75+.6)*(oe?1:0),tt=.16*tr(0,Zn(ye-oe*.8))*Ie+we*.3*so(Zn(re.t*13-oe*.7));O.x=ze,O.y=tt,Re.set(C*(1+ve*.55),C*(1-ve),C*(1+ve*.55)),O.row?O.row.setMatrixAt(O.at,pe.compose(T.set(ze,tt,Ce),xe.setFromAxisAngle(k,-Tt*xs/2),Re)):(F.position.set(ze,tt,Ce),F.scale.copy(Re)),j.setMatrixAt(oe,pe.compose(T.set(ze-.35,.07,Ce-.2),xe.identity(),Re.set(oe?2.5:2.9,1,oe?2.4:2.8)))});for(let O of[...ce,j])O.instanceMatrix.needsUpdate=!0;let P=ia((Lt+24)/12)*(Lt<6?1:0);F.rotation.y=-Tt*xs/2*(1-P)+-Tt*xs*.92*P,F.rotation.x=.1*Zn(Ae*2.3)*Ie,F.rotation.z=we*.25*Zn(re.t*12),!(!i.tall||Lt<-3||Lt>3||re.t)&&(re.t=.001,gr())}let be=58,Ee=["#f58cc2","#5ea9ee","#ffb04a"].map(ke=>Nt(js(e.flutter,"flutter",ke))),We=Nt(e.flutterBody),et=[0,1,2].map(ke=>{let Ae=new mt,je=[0,1].map(()=>E(Ee[ke%3],_,Ae));return E(We,_,Ae),Ae.rotation.order="YXZ",d.add(Ae),je[0].position.x=.05,je[1].position.x=-.05,{g:Ae,w:je,shade:h(.6)}}),De=(ke,Ae)=>{let je=Zn(ke*91.7+Ae*47.3)*9301.7;return je-Uy(je)};function Ke(ke,Ae){let je=i.mode==="title"||i.back?130:8,Ze=Math.ceil((i.s-je)/be),Tt=Rt.uWet.value>0;et.forEach((Lt,c)=>{let qt=Ze+((c-Ze)%3+3)%3,vt=(qt%11+11)%11,Mt=qt*be;if(Lt.g.visible=Lt.shade.visible=!Tt&&so(Mt-i.s)<l(),!Lt.g.visible)return;let ye=Ae*.7+vt*2,Ie=qt%2?1:-1,we=on(Mt)+Ie*(8.6+1.2*De(vt,1))+1.7*Zn(ye),ge=3.4+1.6*De(vt,2)+.7*Zn(ye*2.1)+.12*Zn(Ae*15+c),D=-Mt+1.7*cg(ye*.8),P=.95*so(Zn(Ae*8.5+c*1.3))+.12;Lt.g.position.set(we,ge,D),Lt.g.rotation.set(.5,ye*.6+vt,.2*Zn(ye)),Lt.g.scale.setScalar(1.15),Lt.w[0].rotation.z=P,Lt.w[1].rotation.z=xs-P,Lt.shade.position.set(we-wn[0]*ge*.6,.07,D-wn[2]*ge*.6),Lt.shade.scale.set(1.5,1,1.5)})}return{root:d,step(ke,Ae){let je=X(ke,Ae);ue(ke,Ae),Ke(ke,Ae),Ec(je)},fresh(){U=re=null,Ec(0)},hungry(ke){let Ae=U&&!U.how&&!m.has(U.b)&&w.visible?U.b:null,je=Ae?(Ae.at-i.run-M)/tr(i.speed,4):9;return je<ke&&je>.12?Ae:null},feed(ke){U.how="fed",U.t=0,U.wait=ke},mouth(ke){return ke.set(y.x,y.y-.5,y.z)},shift(ke){y.z+=ke},drift(ke){return wo.forEach((Ae,je)=>{let Ze=Ae.at-i.run;Ze<34&&Ze>-5&&(ke=i.plan.grub===je?ro(ke,-1,0)*Ae.dir:Ae.dir*5.6)}),qa.forEach(Ae=>{let je=Ae.at-i.run;je<24&&je>-3&&(ke=0)}),ke},showAll(ke){for(let Ae of d.children)Ae.visible=ke},test:{get fly(){return U},get walk(){return re},bee:w,parts:$,p:y}}}var{min:fl,max:Ts,abs:As,sin:Gn,cos:oo,exp:dg,floor:fg,atan2:Oy,PI:sa,random:Ui,hypot:ky}=Math,up=nn*2+Ks,ao=(n,e,t)=>n<e?e:n>t?t:n,ra=(n,e,t)=>n+(e-n)*t,Nr=(n,e)=>1-dg(-n*e),Ur=n=>(n=ao(n,0,1),n*n*(3-2*n)),oa=(n=0,e=0,t=0)=>new he(n,e,t),pg=2.1;function zy({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:u,camera:g,next:m,onward:d,met:x}){let _=new mt;n.add(_);let E=ot({lump:.42,freq:.55,round:!0}),p=ot({lump:.5,freq:.13,round:!0}),h=(ie,He,Te)=>{let qe=new dt(typeof ie=="string"?Nt(e[ie]):ie,He);return qe.frustumCulled=!1,Te.add(qe),qe},b=new di(1,1);b.rotateX(-sa/2);let M=(ie,He,Te,qe=_)=>{let Je=new Ni(ie,He,Te);return Je.frustumCulled=!1,qe.add(Je),Je},w=ie=>{let He=Ba[ie],Te=12,qe=new di(He*2,He*2,Te,Te),Je=Object.keys(Ba).indexOf(ie),xt=qe.attributes.uv;qe.rotateX(-sa/2);for(let Pt=0;Pt<xt.count;Pt++)xt.setXY(Pt,(Je%4+xt.getX(Pt))/4,(3-fg(Je/4)+xt.getY(Pt))/4);let Et=h(qe,kn(i,.6),_);return Et.position.y=.06,Et.renderOrder=-4,Et},R=new vn,v=new $n,f=new Ji,y=oa(),T=oa(),I=oa(),L=()=>r.mode==="collect",V=(ie,He)=>{let Te=Gn(ie*91.7+He*47.3)*9301.7;return Te-fg(Te)},U=(ie,He,Te,qe,Je,xt,Et=0,Pt=0,Ut=0)=>ie.setMatrixAt(He,R.compose(T.set(Te,qe,Je),v.setFromEuler(f.set(Et,Pt,Ut)),y.set(xt,xt,xt))),X=44,B=["#46a04a","#7dc84c"].map(ie=>M(Nt(js(e.jungleLeafFar,"jungle",ie)),E,X/2)),H=Array.from({length:X},()=>({t:9,life:1}));function C(ie,He,Te,qe,Je,xt,Et=0){for(let Pt of H){if(!ie)break;if(Pt.t<Pt.life)continue;ie--;let Ut=Ui()*6.283;Object.assign(Pt,{t:0,life:1.1+Ui()*.8,x:He+(Ui()-.5)*Je,y:Te+(Ui()-.5)*Je*.6,z:qe+(Ui()-.5)*2,vx:oo(Ut)*xt,vy:xt*(.3+Ui()*.7),vz:Gn(Ut)*xt+Et,r:Ui()*6,w:(Ui()-.5)*12,k:.32+Ui()*.3,fall:Et?1.5:7})}}function Y(ie){let He=[0,0];H.forEach((Te,qe)=>{if(Te.t+=ie,Te.t>=Te.life)return;Te.vy-=Te.fall*ie,Te.vx*=dg(-.8*ie),Te.x+=Te.vx*ie,Te.y=Ts(.1,Te.y+Te.vy*ie),Te.z+=Te.vz*ie,Te.r+=Te.w*ie;let Je=qe%2;U(B[Je],He[Je]++,Te.x,Te.y,Te.z,Te.k*fl(1,Te.t*8,(Te.life-Te.t)*4),Te.r,Te.r*.7,Te.r*.4)}),B.forEach((Te,qe)=>{Te.count=He[qe],Te.visible=He[qe]>0,Te.instanceMatrix.needsUpdate=!0})}let z={p:0,swell:0,wind:0},F=null;function Z(ie){let He=z.p%1;z.p+=ie/6.8;let Te=z.p%1,qe=Te<.42?Ur(Te/.42):1-Ur((Te-.5)/.42),Je=up-r.run,xt=r.mode==="title"?.35:Ur((170-Je)/95),Et=r.mode==="title"?.35:.35+.65*Ur((190-Je)/150);!(F&&F.big>0)&&ye.wake<.2&&(Te<He&&sp(!0,Et),He<.5&&Te>=.5&&sp(!1,Et));let Pt=F?F.big:0;z.swell+=(Pt-z.swell)*Nr(Pt>z.swell?3:9,ie),z.wind+=((F?F.wind:0)-z.wind)*Nr(F&&F.wind>0?14:3,ie),Rt.uHeave.value.set((.75+1.75*qe)*(1-.8*xt)+1.5*z.swell,0,.0028,z.wind*(1+.13*Gn(Rt.uTime.value*11)))}let ce=1.12,j=-1.7,$=(ie,He)=>{let Te=new mt,qe=new mt;_.add(Te),Te.scale.setScalar(ie),Te.add(qe);let Je=(dn,gt)=>h(Nt(He?He(e[dn]):e[dn]),E,gt),xt=[Je("walker",qe)],Et=[Je("walkerFar",qe)],Pt=new mt;Pt.position.set(0,2.9,.93),qe.add(Pt);let Ut=h("walkerEyes",E,Pt),Ot=h("walkerLids",E,Pt),Kt=h("walkerLidsFar",E,Pt),It=[-.5,.5].map(dn=>{let gt=h("walkerLeg",E,Te);return gt.position.x=dn,gt}),an=[-1,1].map(dn=>{let gt=new mt;return qe.add(gt),xt.push(Je("walkerArm",gt)),Et.push(Je("walkerArmFar",gt)),gt.position.set(dn*.82,2.95,.15),gt.rotation.y=dn<0?sa:0,gt});return{g:Te,body:qe,eyes:Ut,lids:Ot,lids2:Kt,legs:It,arms:an,whole:xt,rough:Et,size:ie,shade:w("walker"),up:0,vu:0,eye:0,raise:[0,0]}},pe=ie=>{let He=ie.col.slice();for(let Te=0;Te<He.length;Te+=4){let[qe,Je,xt]=[He[Te],He[Te+1],He[Te+2]];if(Je>qe*1.15&&Je>110){let Et=ao((qe-40)/75,0,1);He[Te]=ra(214,255,Et),He[Te+1]=ra(96,146,Et),He[Te+2]=ra(190,214,Et)}}return{...ie,col:He}},xe=$(ce,null),Re=$(.52,pe),k=null,re=new mt,fe=ot({lump:.5,freq:.62,glow:.1});_.add(re),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([ie,He,Te],qe)=>{let Je=h(s.coin,fe,re);Je.position.set(ie,He,Te),Je.rotation.z=[0,.35,-.35][qe]});let ue=0;function be(ie,He,Te,qe,Je,xt,Et,Pt,Ut,Ot,Kt){ie.vu+=(((Pt?1:0)-ie.up)*150-ie.vu*11)*Ut,ie.up+=ie.vu*Ut,ie.eye+=((Pt?1:0)-ie.eye)*Nr(11,Ut);let It=ao(ie.vu*.035,-.12,.12),an=Gn(Ot*.9+ie.size*9)>.988;ie.g.position.set(He,qe,Te),ie.g.rotation.y=Je,ie.body.position.y=ie.up+.1*As(Gn(Et))*xt,ie.body.rotation.z=.09*Gn(Et)*xt+.02*Gn(Ot*1.1),ie.body.scale.set(1-It*.5,1+It,1-It*.5),ie.eyes.visible=ie.eye>.15&&!an,ie.eyes.scale.set(1,Ts(.12,ie.eye),1),ie.lids2.visible=!ie.eyes.visible&&ie.far,ie.lids.visible=!ie.eyes.visible&&!ie.far;for(let dn of ie.whole)dn.visible=!ie.far;for(let dn of ie.rough)dn.visible=ie.far;ie.legs.forEach((dn,gt)=>{let Nn=Et+gt*sa;dn.position.y=ie.up+Ts(0,oo(Nn))*.22*xt,dn.rotation.x=Gn(Nn)*.55*xt,dn.visible=ie.up>.05}),ie.arms.forEach((dn,gt)=>{let Nn=Kt&&Kt[0]===(gt?1:-1)?Kt[1]:0;ie.raise[gt]+=(Nn-ie.raise[gt])*Nr(12,Ut),dn.rotation.z=-1.25+.25*Gn(Et+gt*sa)*xt+ie.raise[gt]}),ie.shade.position.set(He,.06,Te),ie.shade.scale.setScalar(ie.size*(1-fl(.5,qe*.08)))}function Ee(ie,He){let Te=r.mode==="title"?null:m(Ya,26),qe=!!Te&&As(Te.at-r.run)<u();for(let hi of[xe,Re])hi.g.visible=hi.shade.visible=qe;if(!qe){k=null,ue=0,re.visible=!1;return}if(!k||k.g!==Te){k={g:Te,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let hi of[xe,Re])hi.up=hi.vu=hi.eye=0}let Je=Te.dir,xt=(r.run-Te.at)*r.f,Et=-xt/Ts(r.speed,4),Pt=xt>-54||k.said;Pt&&!k.said&&(k.said=!0,eg()),k.f!==r.f&&!(r.turn>0)&&(k.f=r.f,As(xt)>7&&(k.how=null,k.five=!1));let Ut=0;k.how==="bump"?Ut=ao((k.aside-k.o)*9,-15,15):xe.up>.8&&(Ut=r.f<0||xt>6?k.o<12.5?2.4:0:xt<-6.5?ao((j-k.o)/Ts(Et-.6,.15),0,3.6):0),k.o+=Ut*ie,k.stride+=(2+fl(9,As(Ut))*2.2)*ie*(As(Ut)>.05?1:0);let Ot=Je*r.o,Kt=Ot>k.o+2.3||Ot<k.o-5.6,It=d()&&!r.tall&&(!x.has(Te)||k.five);k.calm=Ts(0,(k.calm||0)-ie),!k.how&&xt>-5&&(k.how="pass",Kt&&It&&!k.five&&o.count("dodge")),!L()&&k.how==="pass"&&Kt&&It&&!k.five&&xt<-1&&(k.five=!0,x.add(Te)),Pt&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([hi,S,N])=>{let G=Ot-(k.o+hi),q=-3.6-S*r.f-(r.tall?.6:0),te=G<0?-1:1;if(!(As(G)>=N||k.y>2||xt<q||xt>2.4)){if(xt>-1.6){r.o+=Je*te*(N-As(G))*Nr(16,ie),r.vo*Je*te<0&&(r.vo=0);return}k.calm>0||(k.calm=.7,k.how="bump",k.five=!1,k.aside=r.f<0?Ts(k.o,Ot+8):fl(k.o-2,Ot-4.6),k.vy=7.5,xe.vu-=7,Re.vu-=7,o.bump(),C(16,l(Te.at)+Je*k.o,4.6,a(Te.at)+1.5*r.f,4,4),x.has(Te)||o.spill(),x.add(Te),gr(),o.count("bump"))}}),(k.vy||k.y>0)&&(k.vy-=25*ie,k.y+=k.vy*ie,k.y<=0&&(k.y=k.vy=0,xe.vu-=5,Re.vu-=5,Gi())),k.five&&!k.done&&xt>-.8&&(k.done=!0,o.hand(I),C(9,I.x,I.y,I.z,.8,3.4),eh(),o.treat(re.position,3),o.party(1.1),o.count("five"),xe.vu+=6,Re.vu+=7),xe.far=Re.far=As(xt)>58;let an=ao(As(Ut),0,1),dn=Ur((xt+26)/16)*(xt<5?1:0),gt=Je*ra(.95,.12,dn)*(an||dn?1:.3),Nn=Pt&&xe.up>.6&&xt<1.6&&!r.tall&&d()&&k.how!=="bump",Yn=Nn?[Je,k.five&&xt>-3.4?.36:1.15+.12*Gn(He*8)]:xt>0&&xt<14?[Je,1.7+.35*Gn(He*9)]:null,ui=l(Te.at)+Je*k.o,Sn=a(Te.at);be(xe,ui,Sn,k.y,gt,an,k.stride,Pt,ie,He,Yn);let qn=Nn&&!k.done&&(k.five||!x.has(Te));if(ue+=((qn?1:0)-ue)*Nr(qn?9:30,ie),re.visible=ue>.03,re.visible){let hi=xe.arms[Je>0?1:0];hi.updateWorldMatrix(!0,!1),hi.localToWorld(re.position.set(2,1.25,0)),re.position.y+=.35,re.position.z+=.65,re.rotation.set(0,.5*Gn(He*2.2),.05*Gn(He*3)),re.scale.setScalar(1.5*ue)}let jn=k.o-3.5,tn=k.o>-10.9?an:0;be(Re,l(Te.at)+Je*jn,Sn+1.1,k.y*.8+.22*As(Gn(k.stride*1.9))*tn,gt,tn,k.stride*1.9,Pt&&xt>-48,ie,He+1,xt>-20&&xt<14?[Je,1.6+.4*Gn(He*11)]:null)}let We=[oa(),oa(),oa(),oa()],et=new mt;_.add(et),h("crocTail",ot({lump:.5,freq:.3,round:!0,neck:We}),et);let De=9,Ke=M(b,kn(t,.62),De);Ke.renderOrder=-3;let ke=17.5,Ae=null,je=oa();function Ze(ie,He){let Te=r.mode==="title"?null:m($a,26),qe=!!Te&&As(Te.at-r.run)<u();if(et.visible=Ke.visible=qe,!qe){Ae=null;return}(!Ae||Ae.q!==Te)&&(Ae={q:Te,how:null,phi:1.1,h:1.2,jump:!1,n:0});let Je=Te.side,xt=(r.run-Te.at)*r.f,Et=-xt/Ts(r.speed,4),Pt=d()&&!Ae.how&&!x.has(Te),Ut=.55,Ot=17.8;Ae.jump&&Pt&&o.hang(Et);let Kt=(Ae.how?-1:1)*(1.1+.1*Gn(He*1.3)),It=1.1+.45*Gn(He*1.9),an=4,dn=3.2,gt=Je*r.o>-1.7;if(Pt&&Et<3.6&&Et>Ut){let Sn=(3.6-Et)*2.75;Kt=1-.42*(.5-.5*oo(Sn)),It=5+.5*Gn(Sn),dn=6.4,an=7;let qn=fg(Sn/sa);qn>Ae.n&&(Ae.n=qn,qn%2&&rp(.5))}else if((Pt||Ae.how)&&Et<=Ut&&Et>-Ut){Ae.sung||(Ae.sung=!0,rp(1));let Sn=(Ut-Et)/(2*Ut);Kt=ra(1,-1,Ur(Sn)),It=ra(4.4,r.tall?.9:L()&&(gt||Ae.jump)?2.75:1.35,Ur(Sn*2.6)),dn=4.6,an=40}Pt&&r.tall&&Et<.36&&(Ae.leap||(Ae.leap=!0,o.hop(6.6))),Pt&&Et<.03&&(x.add(Te),r.tall?Ae.how="over":Ae.jump?(Ae.how="over",o.mateHead(I),o.treat(I.setY(I.y-1),3),o.party(1.2),o.count("over")):gt?(Ae.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,gs(),cl(),o.count("swish")):(Ae.how="miss",o.count("missed")));let Nn=Nr(an,ie);Ae.phi+=(Kt-Ae.phi)*Nn,Ae.h+=(It-Ae.h)*Nn,Ae.arch=(Ae.arch??dn)+(dn-(Ae.arch??dn))*Nr(an,ie);let Yn=Ae.phi,ui=.1*Gn(He*2.1);et.position.set(l(Te.at)+Je*ke,0,a(Te.at)),et.rotation.y=Je*sa/2,We[0].set(0,-.2,0),We[1].set(Je*Gn(Yn*.35)*Ot*.3,Ae.arch,-oo(Yn*.35)*Ot*.3),We[2].set(Je*Gn(Yn*.75+ui)*Ot*.72,Ae.arch*.75+Ae.h*.4,-oo(Yn*.75+ui)*Ot*.72),We[3].set(Je*Gn(Yn)*Ot,Ae.h,-oo(Yn)*Ot);for(let Sn=0;Sn<De;Sn++){let qn=(Sn+.5)/De,jn=1-qn;je.set(0,0,0).addScaledVector(We[0],jn*jn*jn).addScaledVector(We[1],3*jn*jn*qn).addScaledVector(We[2],3*jn*qn*qn).addScaledVector(We[3],qn*qn*qn);let tn=et.position.x+Je*je.z,hi=et.position.z-Je*je.x,S=je.y/wn[1],N=ra(4.2,2,qn)*(1+je.y*.05);Ke.setMatrixAt(Sn,R.compose(T.set(tn-wn[0]*S*.6,.075,hi-wn[2]*S*.6),v.identity(),y.set(N,1,N)))}Ke.instanceMatrix.needsUpdate=!0}let Tt=new mt;_.add(Tt);let Lt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([ie,He,Te])=>{let qe=h("curl",ot({lump:.4,freq:.6,round:!0,glow:.16}),Tt);return qe.position.set(ie,He,0),qe.scale.setScalar(Te),qe}),c=h(b,kn(t,.7),_);c.renderOrder=-3,c.position.y=.07;let qt=h(s.hatBush,E,_),vt={t:9};function Mt(ie,He){let Te=r.mode==="title"?null:m(Bu,24);if(qt.visible=vt.t<2,qt.visible){let Ot=vt.t+=ie,Kt=fl(1,Ot/1.7);qt.position.set(vt.x+vt.s*4.5*Kt,vt.y+5.5*Ot-2.2*Ot*Ot,vt.z+(4+9*Ot)*Ot),qt.rotation.set(Ot*5,Ot*7,Ot*3),qt.scale.setScalar(fl(1,(2-Ot)*4))}if(!Te||As(Te.at-r.run)>110){F=null,Tt.visible=c.visible=!1;return}(!F||F.q!==Te)&&(F={q:Te,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let qe=F,Je=(Te.at-r.run)/Ts(r.speed,4);if(d()&&!qe.how&&!x.has(Te)){for(let[Ot,Kt,It]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])Je<Kt&&qe.n<Ot&&(qe.n=Ot,qe.big=It,qe.wind=-.35*Ot,jm(Ot));Je<1.55&&qe.n===3&&(qe.n=4,qe.big=0,qe.wind=1.5,qe.t=0,r.quake=1,Qm(),ve.wake=3,qe.lock=ao(r.o+r.vo*.15,-6,6)),qe.n<4&&qe.n>1&&Ui()<ie*9*qe.n&&C(1,l(r.run+8)+(Ui()-.5)*22,2+Ui()*4,a(r.run+4+Ui()*16),1,.6,-13),qe.n===4&&Je<.02&&(qe.how=r.tall?"pass":As(r.o-qe.lock)>2.7?"miss":qe.held?"held":"blown",x.add(Te),qe.how==="held"?(o.mateHead(I),o.treat(I.setY(I.y+.8),3),o.party(1.2),gr(),o.count("held")):qe.how==="blown"?(o.mateHead(I),r.shock=1.4,o.slow(5,.9),C(8,I.x,I.y,I.z,2,3),io(),r.hat?(qt.geometry=s[r.hat],Object.assign(vt,{t:0,x:I.x,y:I.y,z:I.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!qe.how&&qe.n<4&&(qe.n=0,qe.big=qe.wind=0);if(qe.n===4&&(qe.t+=ie,qe.wind=1.5*dg(-Ts(0,qe.t-.9)*2.4),qe.t<1.5)){for(let Ot=0;Ot<2;Ot++)if(Ui()<.55){let Kt=34+Ui()*14;C(1,l(r.run+Kt)+(Ui()-.5)*26,1+Ui()*5,a(r.run+Kt),1,1.2,30+Ui()*10)}}let Et=qe.n===4?qe.how?qe.t0=(qe.t0??0)-ie*34:Je*(Ts(r.speed,4)+24):99;if(Tt.visible=c.visible=qe.n===4&&Et>-22&&Et<60&&qe.lock!==null,!Tt.visible)return;let Pt=r.run+Et,Ut=fl(1,qe.t*5);Tt.position.set(l(Pt)+qe.lock,1.75+.15*Gn(He*17),a(Pt)),Tt.scale.setScalar(1.25*Ut),Lt.forEach((Ot,Kt)=>{Ot.rotation.z=-He*(9+Kt*2)+Kt}),c.position.x=Tt.position.x,c.position.z=Tt.position.z,c.scale.set(5*Ut,1,3.4*Ut),Ui()<ie*26&&C(1,Tt.position.x,1.6,Tt.position.z,3,2,20)}let ye={wake:0,look:[0,0],lids:[.42,.42]},Ie=new mt;_.add(Ie);let we=h("crocFace",p,Ie),ge=h("crocFaceFar",p,Ie),D=w("crocFace"),P=.46,O=ot({lump:.18,freq:.3,round:!0,glow:.06}),oe=[-5.1,5.1].map(ie=>{let He=new mt;He.position.set(ie,6.7,-4.6),Ie.add(He);let Te=h("crocEye",O,He),qe=h("crocLid",p,He);return Te.rotation.order="YXZ",{g:He,ball:Te,lid:qe,open:0,v:0}}),de=M(Nt(e.zed),ot({lump:.4,freq:.6,round:!0,glow:.22}),3);function ze(ie,He){let Te=up-r.run,qe=r.mode!=="title"&&Te<u();if(Ie.visible=D.visible=de.visible=qe,!qe){ye.wake=0;return}let Je=l(up),xt=a(up)-Cm,Et=r.chestT||0,Pt=r.stage;we.visible=Te<90,ge.visible=!we.visible,Ie.position.set(Je,0,xt),D.position.set(Je,.06,xt),Ie.scale.set(1,1+.018*Gn(z.p*2*sa-.6),1);let Ut=0,Ot=0;if(Pt==="go")Ut=Te<46&&Te>27?.34:0;else if(Pt==="chest")Ut=Et>2&&Et%4>2.9?.3:0;else if(Pt==="open")Ut=Et<.8?0:1,Et>2.05&&Et<2.4&&(Ut=0),Et>.8&&Et<.8+ie*1.5&&ll(),Et>2.05&&Et<2.05+ie*1.5&&op();else if(Pt==="end"){let It=(Et+.6)%5;Ut=It>4.4&&It<4.7?0:.85,It>4.4&&It-ie<=4.4&&op()}else Pt==="leap"&&(Ut=Et<2.7?1:0,Ot=Et<2.6?1:0);let Kt=Pt==="open"?Et>.7:Pt==="end"||Pt==="leap"&&Et<2.7;ye.wake+=((Kt?1:0)-ye.wake)*Nr(5,ie),Pt==="open"&&Et>.6&&!ye.told&&(ye.told=!0,ve.wake=6),Pt==="go"&&(ye.told=!1),I.set(l(r.run)+r.o,1.6,a(r.run)),oe.forEach((It,an)=>{let dn=an?Ut:Ot;It.v+=((dn-It.open)*190-It.v*22)*ie,It.open+=It.v*ie,It.lid.rotation.x=ra(P,-.72,ao(It.open,0,1.1));let gt=I.x-(Je+It.g.position.x),Nn=I.y-6.7,Yn=I.z-(xt-4.6),ui=ao(Oy(gt,Yn),-.45,.45),Sn=ao(-Oy(Nn,ky(gt,Yn)),-.2,.26),qn=Nr(6,ie);It.ball.rotation.y+=(ui-It.ball.rotation.y)*qn,It.ball.rotation.x+=(Sn-It.ball.rotation.x)*qn});for(let It=0;It<3;It++){let an=(He/5.4+It/3)%1,dn=Ur(an*5)*Ur((1-an)*4)*(1-ye.wake)*(.8+1.7*an);U(de,It,Je+8.6+3.2*an+.7*Gn(an*9+It),9.4+9*an,xt-3+2*an,dn,0,.25*Gn(He+It),.22*Gn(He*1.4+It*2))}de.instanceMatrix.needsUpdate=!0}let $e=ot({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),ve={wake:0,next:9,flick:0},Ce=new mt;_.add(Ce);let tt=["moonCat","moonShut","moonOpen","moonTail"].map(ie=>{let He=h(ie,$e,Ce);return He.renderOrder=-9.5,He}),[,At,K,Le]=tt;Le.position.set(2.7,-4,-.6);let Ge=[.05,.088,4.9],nt=[-1.925,.034,3.3];Ce.rotation.order="YXZ";function pt(ie,He){Ce.visible=Rt.uStorm.value<.3&&!Rt.uMist.value,Rt.uMoon.value=Ce.visible?1:0;let[Te,qe,Je]=r.mode==="title"?nt:Ge;I.set(Gn(Te)*oo(qe),Gn(qe),-oo(Te)*oo(qe)),Rt.uSunDir.value.copy(I),Ce.position.copy(g.position).addScaledVector(I,300),Ce.rotation.set(qe,-Te,0),Ce.scale.setScalar(Je),ve.wake=Ts(0,ve.wake-ie),(ve.next-=ie)<0&&(ve.next=13+Ui()*10,ve.wake=Ts(ve.wake,1.8));let xt=ve.wake>0;ve.flick+=((xt?1:0)-ve.flick)*Nr(4,ie),K.visible=xt,At.visible=!xt,Le.rotation.z=.16*ve.flick*Gn(He*2.6)}let st=24,Dt=3.4,Xe=M(Nt(e.crumbFar),ot({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),st);function Zt(ie){if(Xe.visible=Rt.uWet.value===0,!Xe.visible)return;let He=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/Dt);for(let Te=0;Te<st;Te++){let qe=He+((Te-He)%st+st)%st,Je=(qe%141+141)%141,xt=qe*Dt,Et=ie*(.5+.3*V(Je,3))+Je,Pt=on(xt)+(Je%2?1:-1)*(6.4+5*V(Je,1))+1.3*Gn(Et),Ut=Ur((As(xt-r.s)<72?72-As(xt-r.s):0)/14)*Ur((ky(Pt-g.position.x,-xt-g.position.z)-4)/4);U(Xe,Te,Pt,1.2+2.6*V(Je,2)+.6*Gn(Et*1.7),-xt+1.2*oo(Et*.9),(.2+.09*Gn(ie*2.2+Je*2))*Ut)}Xe.instanceMatrix.needsUpdate=!0}function St(){if(!d()||r.stage!=="go"||!L()||r.tall)return null;let ie=Ts(r.speed,4);if(Ae&&!Ae.how&&!Ae.jump&&!x.has(Ae.q)&&et.visible){let He=(Ae.q.at-r.run)/ie;if(He<1.7&&He>.08&&Ae.q.side*r.o>-2.4)return{kind:"jump",tb:He}}if(F&&!F.how&&!F.held&&!x.has(F.q)&&F.n>2)return{kind:"hold"};if(k&&!k.how&&!k.five&&!x.has(k.g)){let He=r.run-k.g.at,Te=-He/ie;if(Te<2.2&&Te>.1&&k.g.dir*r.o>k.o+2.3)return{kind:"five"}}return null}function Be(){let ie=St();return ie?(o.count("fed"),ie.kind==="jump"?(Ae.jump=!0,o.leap(Ts(0,ie.tb-.45)),"jump"):ie.kind==="hold"?(F.held=!0,na(),"hold"):(k.five=!0,x.add(k.g),ju(),"five")):!1}return{root:_,step(ie,He){Z(ie),Ee(ie,He),Ze(ie,He),Mt(ie,He),ze(ie,He),pt(ie,He),Zt(He),Y(ie)},fresh(){k=Ae=F=null,vt.t=9,qt.visible=!1;for(let ie of H)ie.t=9;for(let ie of oe)ie.open=ie.v=0;ye.wake=0,ve.wake=0,z.swell=z.wind=0,_.visible=r.place===2,r.place!==2&&(Rt.uHeave.value.set(0,0,0,0),Rt.uSunDir.value.copy(Lu),Rt.uMoon.value=0)},shift(ie){for(let He of H)He.z+=ie;vt.z+=ie},meal:St,press:Be,get five(){let ie=St();return ie&&ie.kind==="five"||k&&k.five&&r.run-k.g.at<.8?-k.g.dir:0},get holding(){return!!F&&F.held&&!F.how},drift(ie){return Ya.forEach(He=>{let Te=He.at-r.run;Te<36&&Te>-5&&(ie=He.dir*1.5)}),$a.forEach(He=>{let Te=He.at-r.run;Te<32&&Te>-4&&(ie=He.side*1.2)}),Bu.forEach(He=>{let Te=He.at-r.run;Te<30&&Te>-4&&(ie=0)}),ie},coinAt(ie){let He=Ya.find(qe=>ie>qe.at-28&&ie<qe.at+10);if(He)return He.dir*3.6;let Te=$a.find(qe=>ie>qe.at-28&&ie<qe.at+9);return Te?-Te.side*3.6:0},showAll(ie){for(let He of _.children)He.visible=ie;ie&&(_.visible=K.visible=At.visible=!0)},test:{get walk(){return k},get lash(){return Ae},get blow(){return F},face:ye,moon:ve,mum:xe,kid:Re,tail:et,head:Ie,eyes:oe,cat:Ce,lungs:z,leaves:H,puff:Tt,hat:qt}}}var{min:ns,max:nr,abs:sn,sin:jt,cos:qi,exp:ha,floor:mg,atan2:aa,PI:yi,random:li,hypot:gg}=Math,la=2*yi,RE=nn*2+Ks,ir=(n,e,t)=>n<e?e:n>t?t:n,xg=(n,e,t)=>n+(e-n)*t,ca=(n,e)=>1-ha(-n*e),ua=n=>(n=ir(n,0,1),n*n*(3-2*n)),nh=(n=0,e=0,t=0)=>new he(n,e,t),By=1.12;function Hy({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:u,camera:g,onward:m,met:d}){let x=new mt;n.add(x),x.visible=!1;let _=ot({lump:.42,freq:.55,round:!0}),E=ot({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),p=ot({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),h=ot({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),b=ot({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),M=(W,me,Q=x)=>{let ae=new dt(typeof W=="string"?Nt(e[W]):W,me);return ae.frustumCulled=!1,Q.add(ae),ae},w=[],R=W=>(W.geometry.boundingSphere.radius+=18,w.push(W),W),v=(W=x)=>{let me=new mt;return W.add(me),me},f=new di(1,1);f.rotateX(-yi/2);let y=(W,me,Q)=>{let ae=new Ni(typeof W=="string"?Nt(e[W]):W,me,Q);return ae.frustumCulled=!1,ae.instanceMatrix.setUsage(ka),x.add(ae),ae},T=Object.keys(Ha),I=Math.max(4,Math.ceil(T.length/4)),L=(W,me=1)=>{let Q=Ha[W]*me,ae=12,Ue=new di(Q*2,Q*2,ae,ae),Ne=T.indexOf(W),Ye=Ue.attributes.uv;Ue.rotateX(-yi/2);for(let Gt=0;Gt<Ye.count;Gt++)Ye.setXY(Gt,(Ne%4+Ye.getX(Gt))/4,(I-1-mg(Ne/4)+Ye.getY(Gt))/I);let Pe=M(Ue,kn(i,.6));return Pe.position.y=.06,Pe.renderOrder=-4,Pe},V=new vn,U=new $n,X=new Ji(0,0,0,"YXZ"),B=nh(),H=nh(),C=nh(),Y=()=>r.mode==="collect",z=(W,me)=>{let Q=jt(W*91.7+me*47.3)*9301.7;return Q-mg(Q)},F=(W,me,Q,ae,Ue,Ne,Ye=Ne,Pe=Ne,Gt=0,fn=0,pn=0)=>W.setMatrixAt(me,V.compose(H.set(Q,ae,Ue),U.setFromEuler(X.set(Gt,fn,pn)),B.set(Ne,Ye,Pe))),Z=W=>W.lane&&rt.on?Va(W.at,W.lane):l(W.at),ce=W=>!W.lane||W.lane===rt.lane,j=()=>r.mode!=="title",$=()=>r.tall&&r.car!=="dino",pe=(W,me)=>{let Q=W.filter(ce);return r.back?Q.findLast(ae=>ae.at<r.run+me):Q.find(ae=>r.run<ae.at+me)},xe=W=>W.reduce((me,Q)=>!me||sn(Q.at-r.run)<sn(me.at-r.run)?Q:me,null),Re=()=>nr(r.speed,4),k=W=>j()&&sn(W-r.run)<u(),re=60,fe=y("woolTuft",_,re),ue=Array.from({length:re},()=>({t:9,life:1}));function be(W,me,Q,ae,Ue,Ne,Ye=0){for(let Pe of ue){if(!W)break;if(Pe.t<Pe.life)continue;W--;let Gt=li()*la;Object.assign(Pe,{t:0,life:1.3+li()*1,x:me+(li()-.5)*Ue,y:Q+(li()-.5)*Ue*.5,z:ae+(li()-.5)*Ue,vx:qi(Gt)*Ne,vy:Ne*(.3+li()*.7),vz:jt(Gt)*Ne+Ye,r:li()*6,w:(li()-.5)*7,k:.5+li()*.55})}}function Ee(W){let me=0;for(let Q of ue)Q.t+=W,!(Q.t>=Q.life)&&(Q.vy-=5*W,Q.vx*=ha(-.9*W),Q.x+=Q.vx*W,Q.y=nr(.15,Q.y+Q.vy*W),Q.z+=Q.vz*W,Q.r+=Q.w*W,F(fe,me++,Q.x,Q.y,Q.z,Q.k*ns(1,Q.t*8,(Q.life-Q.t)*4,nr(0,gg(Q.x-g.position.x,Q.z-g.position.z)-1.5)/4),void 0,void 0,Q.r,Q.r*.7,Q.r*.4));fe.count=me,fe.visible=me>0,fe.instanceMatrix.needsUpdate=!0}let We=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([W,me])=>y(W,_,me)),et=y(f,kn(t,.62),60),De=[0,0,0,0],Ke=0;et.renderOrder=-3;let ke=(W,me,Q,ae,{pitch:Ue=0,k:Ne=1,squash:Ye=0,fine:Pe=!1,top:Gt=0}={})=>{let fn=gg(W-g.position.x,Q-g.position.z),pn=Pe?0:fn<36?1:fn<105?2:3,Un=We[pn];if(De[pn]<Un.instanceMatrix.count&&F(Un,De[pn]++,W,me,Q,Ne*(1+Ye*.5),Ne*(1-Ye),Ne*(1+Ye*.5),Ue,ae),Gt||Ke>=60||fn>170)return;let lt=nr(0,me)/wn[1]*.7,mi=(2.5+me*.12)*Ne;F(et,Ke++,W-wn[0]*lt,.05,Q-wn[2]*lt,mi,1,mi)},Ae=19,je={said:0,next:0,moo:8};function Ze(W,me){je.next-=W,je.moo-=W,je.moo<0&&j()&&(je.moo=14+li()*14,Rc(.9+li()*.25,.35+li()*.3));let Q=j()?r.run:r.s,ae=j()&&!r.back?24:150,Ue=Math.ceil((Q-(r.back?280:ae))/Ae),Ne=mg((Q+(r.back?24:j()?285:60))/Ae);for(let Ye=Ue;Ye<=Ne&&Ye<Ue+24;Ye++){let Pe=Ye*Ae+6*z(Ye,1),Gt=rt.on?Hn(Pe):0,fn=Gt?Ye%2?1:-1:0,pn=fn&&Gt<26?fn:z(Ye,2)<.5?-1:1,Un=fn*Gt+pn*(10.3+.7*z(Ye,3));if(z(Ye,5)<.22||Xd(Pe,Un)||j()&&Pe>RE-20)continue;let lt=Jn(Pe)+Un,mi=j()?a(Pe):-Pe,_n=Pe-Q,zn=sn(_n)<24&&(!fn||fn===rt.lane||!rt.lane),Rn=zn?ua((24-sn(_n))/8):0,Mn=me*8.5+Ye*2,bi=sn(jt(Mn))*Rn*.95,Cs=aa(-(l(r.run)+r.o-lt),-(-r.s-mi)),co=z(Ye,4)*la;ke(lt,bi,mi,co+aa(jt(Cs-co),qi(Cs-co))*Rn,{k:1.08,pitch:.16*qi(Mn)*Rn,squash:.1*Rn*(sn(jt(Mn))<.25?1:-.4)}),zn&&je.said!==Ye&&je.next<0&&_n<16&&j()&&(je.said=Ye,je.next=6+li()*6,er(.9+.35*z(Ye,6),.5))}}let Tt=R(M("welcome",E)),Lt=L("welcome"),c=R(M("signpost",E)),qt=L("signpost",1.25);c.scale.setScalar(1.25);function vt(W){if(Tt.visible=Lt.visible=k(Pr),Tt.visible){let me=Jn(Pr),Q=a(Pr),ae=ua((26-sn(Pr-r.run))/10);Tt.position.set(me,0,Q),Lt.position.set(me,.06,Q),[[-4.6,.5],[5.2,-.4]].forEach(([Ue,Ne],Ye)=>{let Pe=W*8+Ye*1.7;ke(me+Ue,11.46+sn(jt(Pe))*.6*ae,Q,yi+Ne,{k:.95,pitch:.12*qi(Pe)*ae,top:1})})}c.visible=qt.visible=k(Za),c.visible&&(c.position.set(Jn(Za),0,a(Za)),qt.position.set(Jn(Za),.06,a(Za)))}let Mt=["shed","shedFar","shedDot"].map(W=>{let me=R(M(W,E));return me.scale.setScalar(By),me}),ye=L("shed",By),Ie={cut:!1,done:!1};function we(W){let me=Ki-r.run,Q=k(Ki),ae=sn(me)<62?0:sn(me)<150?1:2;Mt.forEach((Ue,Ne)=>{Ue.visible=Q&&Ne===ae,Ue.position.set(Jn(Ki),0,a(Ki))}),ye.visible=Q,ye.position.set(Jn(Ki),.06,a(Ki)),!(!Q||!m())&&(!Ie.cut&&me<11&&me>0&&(Ie.cut=!0,og()),Ie.cut&&!Ie.done&&me>-8&&li()<W*26&&be(1,l(r.run)+r.o+(li()-.5)*3,1.2+li()*2.4,a(r.run+2),1,2.4),!Ie.done&&me<.5&&me>-20&&(Ie.done=!0,$()||(o.wool(!0),o.party(1.5),o.count("woolly")),be(24,l(r.run)+r.o,2,a(r.run),2.6,4.4,-r.speed*.6),er(.75,1)))}let ge=8,D=1.15,P=null,O=0;function oe(W,me){let Q=j()?pe(Ka,26)||xe(Ka):null;if(!Q||!rt.on||sn(Q.at-r.run)>u()){P=null;return}(!P||P.q!==Q)&&(P={q:Q,how:null,wait:0,said:!1,crew:Array.from({length:ge},(Pe,Gt)=>({i:Gt,run:Q.at-11+Gt*3.1,o:-10.6-2.4*z(Gt,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let ae=ce(Q)&&rt.lane&&m()&&!d.has(Q),Ue=Q.at-r.run;ae&&Ue<74&&!P.said&&(P.said=!0,er(.8,.9),er(1.1,.7,.25)),ae&&!P.how&&(!Y()&&Ue<30?de():r.speed<1.2&&Ue<22&&(P.wait+=W,P.wait>3.2&&(P.how="shoo",d.add(Q),th(),o.count("shoo")))),P.how==="leap"&&Ue<-16&&d.add(Q),ae&&(o.mateHead(C),P.top=ns(P.top??9,C.y));let Ne=r.tall?7.6:ir(((P.top??3)+1.3)/.88,5,7.6),Ye=ns(-6.3,r.o-5.2);for(let Pe of P.crew){let Gt=Z(Q)-Jn(Q.at),fn=()=>Jn(Pe.run)+Q.lane*Hn(Pe.run)+Pe.o,pn=a(Pe.run),Un=Pe.o,lt=5.2,mi=0,_n=0,zn=yi/2*.2*(Pe.i%3-1),Rn=0;if(Pe.t>=0){Pe.t+=W/D;let Mn=ns(1,Pe.t);Mn<.62&&(Pe.mid+=ir(r.o-Pe.mid,-8*W,8*W),Pe.to=2*Pe.mid-Pe.from),Pe.o=xg(Pe.from,Pe.to,Mn),Pe.y=Ne*4*Mn*(1-Mn),mi=.75*(.5-Mn),zn=-yi/2,_n=-.1,!Pe.paid&&Mn>.5&&(Pe.paid=!0,Pe.i%2&&o.treat(C.set(fn(),Pe.y,pn),1)),Mn>=1&&(Pe.t=-1,Pe.y=0,Pe.done=!0,Pe.land=0,Gi())}else{if(P.how==="leap"&&!Pe.done){Un=Ye,lt=13;let bi=ae&&Pe.run-r.run<Re()*D*.5+3.6&&Pe.run>r.run-3;bi&&r.o-Pe.o<4.4?Pe.done=Pe.stay=!0:bi&&(Pe.t=0,Pe.from=Pe.o,Pe.mid=r.o,Pe.to=2*r.o-Pe.o,ul(),er(.9+Pe.i*.07,.6),o.count("leaps"))}else P.how==="shoo"?(Un=9.2+2*z(Pe.i,2),lt=6):Pe.stay?(Un=ns(Pe.o,Ye-.4),lt=13):Pe.done?(Un=nr(Pe.o,8.4+2*z(Pe.i,2)),lt=3):ae&&Ue<66&&(Un=(Pe.i%3-1)*2.7+.8*z(Pe.i,3));let Mn=ir((Un-Pe.o)*6,-lt,lt);Pe.o+=Mn*W,Rn=ns(1,sn(Mn)/2),Rn>.2?zn=Mn>0?-yi/2:yi/2:Pe.done?zn=-yi/2+1.2*z(Pe.i,4):zn=yi+.5*jt(Pe.i*2),Pe.y=sn(jt(me*11+Pe.i))*.42*Rn,mi=.1*jt(me*11+Pe.i)*Rn,Pe.land=(Pe.land??9)+W,Pe.land<.5&&(_n=.22*ha(-Pe.land*8)*qi(Pe.land*24))}{let Mn=Pe.run-r.run,bi=Pe.o-r.o;if(Q.lane===rt.lane&&Mn>-r.reach[1]-.6&&Mn<r.reach[0]+.8&&Pe.y<(P.top??3)+.5&&sn(bi)<1.95){let Cs=(bi<0?-1.95:1.95)-bi;Pe.o+=Cs,Pe.t>=0&&(Pe.from+=Cs,Pe.to+=Cs,Pe.mid+=Cs)}}Pe.yaw+=aa(jt(zn-Pe.yaw),qi(zn-Pe.yaw))*ca(12,W),ke(fn(),Pe.y,pn,Pe.yaw,{pitch:mi,squash:_n,fine:Pe.t>=0||sn(Pe.run-r.run)<9&&P.how==="leap",k:1.12})}}let de=()=>{P.how="leap",tg(),o.party(.9),o.count("whistle")},ze=[0,1].map(()=>{let W=v(),me=v(W),Q=M("rooLegs",_,me),ae=M("rooTail",_,me);M("rooBody",_,me),Q.position.set(0,1.1,.18),ae.position.set(0,.95,.62),W.rotation.order="YXZ";let Ue=M(f,kn(t,.66));return Ue.renderOrder=-3,{g:W,body:me,legs:Q,tail:ae,sh:Ue,q:null}}),$e=.56,ve=[],Ce=()=>{ve=wy.filter(()=>li()<.38).map(W=>({...W,side:li()<.5?-1:1,early:1.75+li()*.75,stops:li()<.4}))};function tt(W,me){let Q=j()?ve.filter(ae=>rt.on&&sn(ae.at-r.run)<u()&&(ae.at>r.run-40||r.back)).sort((ae,Ue)=>sn(ae.at-r.run)-sn(Ue.at-r.run)).slice(0,2):[];for(let ae of ze)if(!Q.includes(ae.q)){let Ue=Q.find(Ne=>!ze.some(Ye=>Ye.q===Ne));ae.q=null,Ue&&Object.assign(ae,{q:Ue,o:Ue.side*11.4,y:0,k:0,how:null,wait:0,yaw:-Ue.side*.6,hop:0,land:9,calm:0})}for(let ae of ze){if(ae.g.visible=ae.sh.visible=!!ae.q,!ae.q)continue;let Ue=ae.q,Ne=Ue.at-r.run,Ye=Ne/Re(),Pe=ce(Ue)&&m()&&!d.has(Ue)&&(Ue.lane?!!rt.lane:!0),Gt=0,fn=.95,pn=-Ue.side*.6+.3*jt(me*.7);Pe&&!ae.how&&Ye<Ue.early&&Ne>3&&(ae.how="go",gs()),Pe&&ae.how==="go"&&Ue.stops&&!ae.stopped&&sn(ae.o)<1.4&&ae.hop===0&&Ne>2&&(ae.stopped=!0,ae.how="stare"),ae.how==="stare"&&(ae.wait+=W,(ae.wait>1.5||Ne<-4)&&(ae.how="go")),ae.how&&(ae.calm-=W,Ne<-10&&d.add(Ue)),ae.how==="go"?Gt=6.4:ae.how==="away"?(Gt=8.6,fn=1.7):ae.how==="over"&&(Gt=9.5,fn=4.2);let Un=ae.dir||-Ue.side,lt=ae.o*Un>13.5;if(Gt&&!lt){let co=ae.how==="over"?.95:ae.how==="away"?.72:$e;ae.hop+=W/co,ae.o+=Un*Gt*W,ae.y=fn*4*ae.hop*(1-ae.hop),pn=Un>0?-yi/2:yi/2,ae.hop>=1&&(ae.hop=0,ae.y=0,ae.land=0,sn(Ne)<40&&ul(),ae.how!=="go"&&(ae.how="away"))}else ae.hop>0?(ae.hop=ns(1,ae.hop+W/$e),ae.y=fn*4*ae.hop*(1-ae.hop),ae.hop>=1&&(ae.hop=0,ae.land=0)):(ae.y=0,ae.how==="stare"?pn=yi:lt&&(pn=Un>0?-2.4:2.4));let mi=ae.o-r.o;Pe&&ae.how&&ae.how!=="away"&&ae.how!=="over"&&!r.tall&&ae.y<2&&Ne>.5&&Ne<4.4&&sn(mi)<1.95?(d.add(Ue),ae.how="over",ae.hop=.02,ae.dir=mi<0?-1:1,o.bump(),o.spill(),gr(.4),o.count("roo")):Pe&&ae.how&&Ne<.4&&(d.add(Ue),o.count("rooPast")),ae.land+=W,ae.yaw+=aa(jt(pn-ae.yaw),qi(pn-ae.yaw))*ca(10,W);let _n=ae.hop,zn=_n>0?jt(_n*yi):0,Rn=.16*ha(-ae.land*7)*qi(ae.land*22),Mn=Z(Ue)+ae.o,bi=a(Ue.at);ae.g.position.set(Mn,ae.y,bi),ae.g.rotation.y=ae.yaw,ae.g.scale.set(1+Rn*.5,1-Rn,1+Rn*.5),ae.body.rotation.x=-.42*zn+.03*jt(me*1.7),ae.legs.rotation.x=_n>0?(_n<.6?-1*jt(_n/.6*yi*.5):xg(-1,.45,(_n-.6)/.4))+.42*zn:0,ae.tail.rotation.x=_n>0?-.45*zn+.42*zn:0;let Cs=ae.y/wn[1]*.7;ae.sh.position.set(Mn-wn[0]*Cs,.06,bi-wn[2]*Cs),ae.sh.scale.set(2.9+ae.y*.2,1,2.9+ae.y*.2)}}let At=()=>rt.lane||1,K=[],Le=["bale","baleFar"].map(W=>{let me=Nt(e[W]);return me.computeBoundingBox(),K.push(me.boundingBox.max.y),y(me,E,3)}),Ge=[0,1,2].map(W=>({k:W*.37,n:W,land:9})),nt=!1;function pt(W,me){let Q=k(Ao)&&rt.on,ae=Ao-r.run,Ue=sn(ae)>60?1:0;Le.forEach((Ne,Ye)=>{Ne.visible=Q&&Ye===Ue}),Q&&(Ge.forEach((Ne,Ye)=>{let Pe=Ao+(Ye-1)*3.9,Gt=At()*(Hn(Pe)+8.5),fn=Jn(Pe)+Gt,pn=a(Pe),Un=2.6+.7*z(Ne.n,2);Ne.k+=W/(.92+.1*Un),Ne.land+=W,Ne.k>=1&&(Ne.k-=1,Ne.n++,Ne.land=0,sn(ae)<26&&!Ye&&gs());let lt=ha(-Ne.land*7),mi=K[0]*(1-.26*lt*qi(Ne.land*16))-.06+Un*4*Ne.k*(1-Ne.k),_n=Ne.n%2?la*ua((Ne.k-.12)/.76):0,zn=At()*.9+.7*jt(Ne.n*2.1+Ye),Rn=.95;F(Le[Ue],Ye,fn,0,pn,1.05*(1+.1*lt),1-.26*lt*qi(Ne.land*16),1.05*(1+.1*lt),0,.5+Ye*.4);let Mn=_n+.1*jt(Ne.k*la),bi=Rn*jt(Mn);ke(fn-bi*jt(zn),mi+Rn-Rn*qi(Mn),pn-bi*qi(zn),zn,{pitch:Mn,squash:Ne.land<.4?.22*lt*qi(Ne.land*22):0,k:1}),F(et,Ke++,fn,.05,pn,3.1,1,3.1)}),Le[Ue].instanceMatrix.needsUpdate=!0,!nt&&m()&&ae<3&&(nt=!0,o.treat(C.set(Z({at:Ao,lane:rt.lane})+At()*8,4.5,a(Ao)),2),o.party(1.1),er(1.15,.8),gr(.3),o.count("bales")))}let st=v(),Dt=["cow","cowFar","cowDot"].map(W=>M(W,_,st)),Xe=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([W,me,Q],ae)=>["balloons","bunchFar"].map(Ue=>{let Ne=M(Ue,_,st);return Ne.position.set(W,2.2,me-.5),Ne.scale.setScalar(1.75),Ne.rotation.y=Q,Ne.i=ae,Ne.far=Ue==="bunchFar",Ne})),Zt=0;st.rotation.order="YXZ";function St(W){let me=mc-r.run;if(!(st.visible=k(mc)&&rt.on&&!!rt.lane))return;let ae=Jn(mc)+rt.lane*Hn(mc)-7.4-ir(me,-40,110)*.1+.9*jt(W*.37),Ue=5.6+.6*jt(W*.8),Ne=a(mc),Ye=sn(me)<26?0:sn(me)<80?1:2;Dt.forEach((Pe,Gt)=>{Pe.visible=Gt===Ye}),st.position.set(ae,Ue,Ne),st.rotation.set(.1*jt(W*.9),-1.15+.25*jt(W*.31),.13*jt(W*.7));for(let Pe of Xe)Pe.visible=Pe.far===sn(me)>34,Pe.rotation.z=.06*jt(W*1.3+Pe.i*2)-.08*jt(W*.7);F(et,Ke++,ae-wn[0]*4,.05,Ne-wn[2]*4,4.6,1,4.6),m()&&me<48&&Zt<1&&(Zt=1,Rc(.85,.8)),m()&&me<5&&Zt<2&&(Zt=2,Rc(1.2,.9),o.treat(C.set(ae,Ue+.6,Ne),3),o.party(1.1),o.count("daisy"))}let Be=v(),ie=["","Far"],He=ie.map(W=>M("tractor"+W,_,Be)),Te=v(Be),qe=ie.map(W=>M("cart"+W,_,Te)),Je=v(Be),xt=ie.map(W=>M("farmer"+W,_,Je)),Et=1.28;Be.rotation.order="YXZ",Te.position.set(0,0,Et);for(let W of qe)W.position.z=-Et;Je.position.set(0,.98,.62);let Pt=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([W,me,Q,ae])=>{let Ue=M("wheel",_,Be);return Ue.position.set(W,me,Q),Ue.scale.setScalar(ae),Ue.k=ae,Ue}).concat([-.9,.9].map(W=>{let me=M("wheel",_,Te);return me.position.set(W,.46,2.45-Et),me.scale.setScalar(.88),me.k=.88,me})),Ut={run:Qo.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function Ot(W,me){let Q=Ut,ae=Q.run-r.run;if(!(Be.visible=k(Q.run)&&rt.on&&!!rt.lane))return;let Ne=m()&&r.stage==="go"&&ae<34&&ae>-6&&Q.run<Qo.to-.3,Ye=Ne?ir(r.speed+(9.5-ae)*.9,ae>14?3.5:0,19):0;Ye=ns(Ye,(Qo.to-Q.run)*1.3),Q.v+=(Ye-Q.v)*ca(Ye>Q.v?2.2:4,W),Q.run+=nr(0,Q.v)*W,Q.rear+=W;let Pe=_n=>Jn(_n)+rt.lane*(Hn(_n)+Qo.off+.35*jt(_n*.16)),Gt=Pe(Q.run),fn=aa(-(Pe(Q.run+1.5)-Pe(Q.run-1.5)),3),pn=ns(1,Q.v/9),Un=Q.rear<1.3?.42*jt(ns(1,Q.rear/1.3)*yi):0,lt=sn(ae)<34?0:1,mi=sn(jt(me*13))*.05*pn+(Q.v<1&&sn(ae)<30?.12*sn(jt(me*6)):0);Be.position.set(Gt,.8*(1-qi(Un))+.03*pn*jt(me*29)-.02,a(Q.run)),Be.rotation.set(Un,fn,.03*pn*jt(me*11)),Te.rotation.x=-Un+.02*pn*jt(me*9),Te.rotation.y=.5*(aa(-(Pe(Q.run-1.4)-Pe(Q.run-4.4)),3)-fn),Je.position.y=.98+mi,Je.rotation.y=Q.v<1&&sn(ae)<30?.3*jt(me*1.4):0;for(let _n of[He,qe,xt])_n.forEach((zn,Rn)=>{zn.visible=Rn===lt});Q.roll-=Q.v*W;for(let _n of Pt)_n.visible=!lt,_n.rotation.x=Q.roll/(.52*_n.k);for(let[_n,zn]of[[0,4],[2.5,3.2]])F(et,Ke++,Gt-wn[0]*.6+jt(fn)*_n,.05,a(Q.run)-wn[2]*.6+qi(fn)*_n,zn,1,zn*1.1);Q.v>1&&sn(ae)<45&&(Q.beat+=W*(5+Q.v*.35),Q.beat>=1&&(Q.beat-=1,Q.n=(Q.n||0)+1,Zm(Q.n),Q.n%4===0&&o.puffs(C.set(Gt,0,a(Q.run)+1),1))),Ne&&(!Q.met&&ae<20&&(Q.met=!0,ip(),er(1.1,.7,.5),o.count("tractor")),Q.met&&!Y()&&Q.rear>9&&Q.run>(Qo.from+Qo.to)/2&&!Q.tooted&&Kt(),(Q.next-=W)<0&&ae<15&&Q.left>0&&Q.v>3&&(Q.left--,Q.next=.95,o.treat(C.set(Gt+jt(fn)*2.4,1.7,a(Q.run)+2.4),1),Tc(),o.count("spill2")))}let Kt=()=>{Ut.tooted=!0,Ut.rear=0,ip(),er(1.3,.8,.4),o.party(1.2),o.treat(C.set(l(Ut.run),2.6,a(Ut.run)),2),o.count("wheelie")},It=()=>ze.find(W=>W.q&&ce(W.q)&&m()&&!d.has(W.q)&&(W.how==="go"||W.how==="stare")&&W.q.at-r.run>3&&(W.q.at-r.run)/Re()<1.9&&sn(W.o)<6),an=v(),dn=["bigBody","bigBodyFar"].map(W=>M(W,p,an)),gt=v(an),Nn=[M("bigHead",p,gt),M("bigEyes",_,gt),M("bigLids",p,gt),M("bigHeadFar",p,gt)],Yn=M("bigTail",p,an),ui=L("bigBody");gt.position.set(-10.8,14.6,1.6),Yn.position.set(9,14,0),gt.rotation.order="YXZ";let Sn={shake:9,said:!1,tickle:!1};function qn(W,me){let Q=Ti.at-r.run,ae=rt.on&&k(Ti.at);if(an.visible=ui.visible=ae,!ae)return;let Ue=Z(Ti),Ne=a(Ti.at),Ye=ce(Ti)&&rt.lane&&m()&&!d.has(Ti),Pe=ua((26-sn(Q))/14)*(rt.lane===1?1:0);Sn.shake+=W;let Gt=ha(-Sn.shake*1.4)*jt(Sn.shake*17);an.position.set(Ue,0,Ne),an.rotation.z=.022*Gt,an.scale.set(1,1+.008*jt(me*1.2)+.02*Gt,1),ui.position.set(Ue,.06,Ne),dn.forEach((Rn,Mn)=>{Rn.visible=sn(Q)>95==!!Mn}),Nn[0].visible=sn(Q)<=95,Nn[3].visible=!Nn[0].visible,Ye&&Q<62&&!Sn.said&&(Sn.said=!0,er(.42,1)),o.mateHead(C);let fn=C.x-(Ue-10.8),pn=C.y-14.6,Un=C.z-(Ne+1.6),lt=ir(aa(fn,sn(Un)+6),-.85,1),mi=ir(-aa(pn,gg(fn,Un)),-.2,.62),_n=ca(3.5,W);gt.rotation.y+=((Q>-4?lt:.2)-gt.rotation.y)*_n,gt.rotation.x+=((Q>-4?mi*xg(.5,1,Pe):0)-gt.rotation.x)*_n,gt.rotation.z=.05*jt(me*1.1)+.05*Gt;let zn=jt(me*.8)>.985||Sn.shake<.9;if(Nn[1].visible=!zn,Nn[2].visible=zn,Yn.rotation.z=(.1+.32*ha(-Sn.shake*.6))*jt(me*(Sn.shake<4?11:3)),Ye&&Q<.4){d.add(Ti);let Rn=Sn.tickle||!Y();Sn.shake=Rn?0:2,Rn?(o.treat(C.set(l(r.run)+r.o,6.6,a(r.run)-1),4),o.party(1.6),gr(),er(.5,1,.35),be(14,l(r.run)+r.o,6.6,a(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(er(.42,.8),o.count("under"))}}let jn=14.6,tn=15,hi=8.75,S=.42,N=6.4,G=M("swing",h),q=M("bigRotor",h),te=M("dish",h),Me=L("swing"),Ve=M(f,kn(t,.7));q.rotation.order="YXZ",Ve.renderOrder=-3;let Fe=[55,115,180,245,305],le=y(s.coin,b,Fe.length),se={q:null,a:0,t:-1,got:0};function ut(W,me){let Q=j()?pe(jo,60)||xe(jo):null,ae=!!Q&&rt.on&&sn(Q.at-r.run)<u();for(let Rn of[G,q,te,Me,Ve,le])Rn.visible=ae;if(!ae){se.q=null,r.fly=null;return}se.q!==Q&&(se={q:Q,a:rt.lane?0:1,t:-1,got:0});let Ue=Z(Q),Ne=a(Q.at),Ye=hr(Q.at,Q.lane*Hn(Q.at)),Pe=Q.at-r.run,Gt=ct(Q),fn=null;if(se.t>=0){let Rn=se.a;se.t+=W;let Mn=ns(1,se.t/N);for(se.a=la*(Mn-.85*jt(la*Mn)/la),Rn<.35&&se.a>=.35&&cl(),Rn<yi&&se.a>=yi&&(Io(),o.party(1.6));se.got<Fe.length&&se.a>Fe[se.got]*yi/180;){let bi=Fe[se.got++]*yi/180;o.treat(C.set(Ue,Ye+tn-(jn-4.6)*qi(bi),Ne-(jn-4.6)*jt(bi)),1)}Mn>=1&&(se.t=-1,se.a=0,se.done=!0,d.add(Q),Gi(),o.count("ride"))}else Gt?(se.a+=(.035*jt(me*1.4)*ua((sn(Pe)-9)/6)-se.a)*ca(2.5,W),Pe<.14&&Pe>-2&&sn(se.a)<.05&&(se.t=0,ll(),o.party(1.2))):rt.lane!==Q.lane?se.a=(se.a+W*.45)%la:(Pe<-5.5||Pe>9||!se.done)&&(se.a+=(yi-se.a)*ca(1.8,W));let pn=se.a,Un=Ue,lt=Ye+tn-jn*qi(pn),mi=Ne-jn*jt(pn);G.position.set(Ue-hi,Ye,Ne),G.rotation.y=yi/2,q.position.set(Ue-hi+6,Ye+tn,Ne),q.rotation.set(0,yi/2,yi+pn),te.position.set(Un,lt,mi);let _n=Math.min(1.16,(nr(...r.reach)-.1)/2.5);te.scale.set(_n,1,_n),te.rotation.set(.04*jt(me*2.3),pn,.05*jt(me*1.7)*(se.t>=0?1:.3)),Me.position.set(Ue-hi,.06,Ne);let zn=lt-Ye-.4;Ve.position.set(Un-wn[0]*zn*.35,.07,mi-wn[2]*zn*.35),Ve.scale.set(7.2+zn*.05,1,7.2+zn*.05),le.visible=!d.has(Q)&&rt.lane===Q.lane&&!$(),Fe.forEach((Rn,Mn)=>{let bi=Rn*yi/180,Cs=Mn<se.got;F(le,Mn,Ue,Ye+tn-(jn-4.6)*qi(bi),Ne-(jn-4.6)*jt(bi),Cs?0:1.1,void 0,void 0,0,me*2+Mn)}),le.instanceMatrix.needsUpdate=!0,ce(Q)&&rt.lane&&(se.t>=0||se.done||Gt)&&sn(Pe)<6&&(fn={y:se.t>=0?jn*(1-qi(pn))+S:S*ua((4.9-sn(Pe))/1.3),z:se.t>=0?-jn*jt(pn):0,on:se.t>=0}),r.fly=fn}let ct=W=>ce(W)&&!!rt.lane&&m()&&!$()&&!d.has(W)&&r.stage==="go",_e=v(),yt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([W,me,Q])=>{let ae=M("curl",ot({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),_e);return ae.position.set(W,me,0),ae.scale.setScalar(Q),ae}),rn=M(f,kn(t,.7));rn.renderOrder=-3,rn.position.y=.07;let Yt=M(s.hatBush,_),Vt={t:9},zt=null,at=0;function En(W,me){if(Yt.visible=Vt.t<2,Yt.visible){let Ye=Vt.t+=W,Pe=ns(1,Ye/1.7);Yt.position.set(Vt.x+Vt.s*4.5*Pe,Vt.y+5.5*Ye-2.2*Ye*Ye,Vt.z+(4+9*Ye)*Ye),Yt.rotation.set(Ye*5,Ye*7,Ye*3),Yt.scale.setScalar(ns(1,(2-Ye)*4))}let Q=o.sky().wind||0,ae=j()&&rt.on&&rt.lane?pe(Fm,24):null,Ue=ae&&sn(ae.at-r.run)<100?zt&&zt.q===ae?zt:zt={q:ae,big:0,n:0,how:null,held:!1,lock:null,t:0}:zt=null,Ne=Q*(.42+.2*jt(me*1.3)+.12*jt(me*3.1))-.05*jt(me*.9);if(_e.visible=rn.visible=!1,Ue){let Ye=(ae.at-r.run)/Re();if(m()&&!Ue.how&&!d.has(ae)){if(Ye<3.6&&Ue.n<1&&(Ue.n=1,Ue.big=.55,lp(.5,2.6)),Ye<1.6&&Ue.n===1&&(Ue.n=2,Ue.big=1.7,Ue.t=0,Ue.lock=ir(r.o+r.vo*.15,-6,6),lp(1,2)),Ue.n===2&&Ye<.02){d.add(ae),o.mateHead(C);let Gt=sn(r.o-Ue.lock)<2.9;o.woolly()&&(o.wool(!1),be(46,l(r.run)+r.o,2,a(r.run),3.2,4.6,9),Tc(),o.count("fleeced")),Ue.how=$()?"pass":Ue.held?"held":Gt?"blown":"miss",Ue.how==="held"?(o.treat(C.setY(C.y+.8),3),o.party(1.2),gr(),o.count("held")):Ue.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),io(),r.hat&&(Yt.geometry=s[r.hat],Object.assign(Vt,{t:0,x:C.x,y:C.y,z:C.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else Ue.how||(Ue.n=0,Ue.big=0);if(Ue.n===2){Ue.t+=W,Ue.big=1.7*ha(-nr(0,Ue.t-1.7)*2.2),Ue.t<2.2&&li()<W*14&&be(1,l(r.run+20+li()*20)+(li()-.5)*22,1+li()*4,a(r.run+24+li()*14),1,1.2,26+li()*10);let Gt=Ue.how?Ue.d0=(Ue.d0??0)-W*34:Ye*(Re()+22);_e.visible=rn.visible=Gt>-22&&Gt<60;let fn=r.run+Gt,pn=ns(1,Ue.t*5);_e.position.set(l(fn)+Ue.lock,1.75+.15*jt(me*17),a(fn)),_e.scale.setScalar(1.3*pn),yt.forEach((Un,lt)=>{Un.rotation.z=-me*(9+lt*2)+lt}),rn.position.x=_e.position.x,rn.position.z=_e.position.z,rn.scale.set(5*pn,1,3.4*pn),li()<W*20&&be(1,_e.position.x,1.6,_e.position.z,3,2,18)}Ne=nr(Ne,Ue.big*(1+.12*jt(me*11)))}at+=(Ne-at)*ca(Ne>at?5:2.2,W),Rt.uHeave.value.set(0,0,0,at),o.mills(ir(nr(Q*.7,at*.8),0,1.4)),Ac(j()?ir(Q*.6+(Ue?Ue.big*.35:0),0,1):0)}let Qt=null;function ri(){let W=Ey.find(me=>r.run>me+2&&r.run<me+7);W&&W!==Qt&&rt.lane===-1&&m()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(Qt=W,o.hop(4.4),gs(),o.party(.7),o.count("hop"))}function ei(){if(!m()||r.stage!=="go"||!Y())return null;if(P&&!P.how&&ce(P.q)&&rt.lane&&!d.has(P.q)){let W=P.q.at-r.run;if(W<44&&W>8)return{kind:"whistle"}}if(Ut.met&&!Ut.tooted&&Ut.v>3&&sn(Ut.run-r.run)<16)return{kind:"toot"};if(It())return{kind:"horn"};if(!Sn.tickle&&ce(Ti)&&rt.lane&&!d.has(Ti)){let W=(Ti.at-r.run)/Re();if(W<1.9&&W>.1)return{kind:"tickle",tb:W}}return zt&&!zt.how&&!zt.held&&zt.n>0&&!$()&&!d.has(zt.q)?{kind:"hold"}:null}function Xi(){let W=ei();if(!W)return!1;if(o.count("fed"),W.kind==="whistle")de();else if(W.kind==="toot")th(),Kt();else if(W.kind==="horn"){let me=It();d.add(me.q),me.how="over",me.hop=nr(me.hop,.02),me.dir=me.o-r.o<0?-1:1,th(),o.party(1),o.treat(C.set(Z(me.q)+me.o,2.4,a(me.q.at)),2),o.count("toot")}else W.kind==="tickle"?(Sn.tickle=!0,o.leap(nr(.1,W.tb))):(zt.held=!0,na());return W.kind}let Ai=()=>se.t>=0,Vn={on:!1,p:nh(),l:nh()};return{root:x,meal:ei,press:Xi,step(W,me){De.fill(0),Ke=0,vt(me),we(W),oe(W,me),tt(W,me),pt(W,me),St(me),Ot(W,me),qn(W,me),ut(W,me),En(W,me),ri(),Ze(W,me),Ee(W),We.forEach((Q,ae)=>{Q.count=De[ae],Q.visible=De[ae]>0,Q.instanceMatrix.needsUpdate=!0}),et.count=Ke,et.visible=Ke>0,et.instanceMatrix.needsUpdate=!0},fresh(){x.visible=r.place===3,P=zt=Qt=null,Ce();for(let W of ze)W.q=null;nt=!1,Zt=0,Ut={run:Qo.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},Sn={shake:9,said:!1,tickle:!1},se={q:null,a:0,t:-1,got:0},Ie={cut:!1,done:!1},Vt.t=9,Yt.visible=!1,at=0,r.fly=null,o.wool(!1);for(let W of ue)W.t=9;r.place===3?Rt.uHeave.value.set(0,0,0,0):Ac(0)},shift(W){for(let me of ue)me.z+=W;Vt.z+=W},five:0,get holding(){return!!zt&&zt.held&&!zt.how},get tied(){return Ai()||!!se.q&&ct(se.q)&&sn(se.q.at-r.run)<9},speed(W){if(Ai())return 0;let me=Q=>{let ae=Q-r.run;ae>-2&&(W=ns(W,nr(ae*1.5,ae<.12?0:.8)))};if(se.q&&ct(se.q)&&me(sn(se.a)<.12||se.q.at-r.run<6?se.q.at:se.q.at-9),P&&ce(P.q)&&rt.lane&&m()){let Q=P.q.at-r.run;!P.how&&!d.has(P.q)&&Q<60?me(P.q.at-17):P.how==="leap"&&Q<20&&Q>-14?W=ns(W,7.2):P.how==="shoo"&&Q>4&&P.crew.some(ae=>ae.o<5)&&(W=ns(W,1.5))}return W},edge(W,me,Q){if(Q(Pr,2,5.4),Q(Ki,8,3.3),me===rt.lane&&(Q(Ao,7,5.4),Q(Ut.run,4,5)),rt.lane===1&&Q(Ti.at,8,3.8),rt.lane===-1)for(let ae of jo)me<0&&Q(ae.at,5,4.4);return W},inner(W,me){let Q=Hn(me);return rt.lane&&W===-rt.lane&&Q>.8?ir(Q-7,1.4,8.8):8.8},drift(W){return se.q&&ct(se.q)&&se.q.at-r.run<24?0:r.run>Ki-20&&r.run<Ki+10?ir(W,-2.6,2.6):W},wander(W){return W*.8},gaze(W){let me=P&&P.how==="leap"&&P.q.at+12>r.run||j()&&rt.lane===1&&!r.back&&r.run>Ti.at-75&&r.run<Ti.at-6;return O+=((me?1:0)-O)*ca(2,W),O},headroom(){let W=(me,Q,ae)=>me-r.run<Q&&me-r.run>-ae;return W(Ki,24,10)||W(Pr,14,3)||rt.lane&&(W(Ti.at,20,12)&&Ti.lane===rt.lane||Ka.some(me=>me.lane===rt.lane&&W(me.at,44,14)))?0:1},low(){return ua((r.run-Ki+12)/8)*ua((Ki+24-r.run)/8)},busy(W,me){return sn(W-Ki)<16||[Ti,...Ka,...Fm].some(Q=>Q.lane===me&&W>Q.at-46&&W<Q.at+18)||ve.some(Q=>(Q.lane||0)===me&&W>Q.at-24&&W<Q.at+8)},tight(W,me){return sn(W-Ki)<11||sn(W-Pr)<3||[Ti,...jo].some(Q=>Q.lane===me&&sn(W-Q.at)<11)||Ka.some(Q=>Q.lane===me&&W>Q.at-18&&W<Q.at+17)},camera(W,me){if(!Ai()&&!(Vn.on&&se.done&&se.q.at-r.run>-3))return Vn.on=!1,!1;Vn.on=!0;let Q=r.fly||{y:0,z:0},ae=Z(se.q),Ue=a(se.q.at);return W.set(ae+18.5,5.4+.62*Q.y,Ue+15.5+.35*Q.z),me.set(ae-1.5,2.6+.8*Q.y,Ue-1+.7*Q.z),!0},showAll(W){for(let me of x.children)me.visible=W;for(let me of w)me.frustumCulled=!W;if(W){x.visible=!0;for(let me of[...We,et,fe,le])me.count=1}},test:{roos:ze,get leaps(){return ve},set leaps(W){ve=W},get mob(){return P},get huge(){return Sn},get wheel(){return se},get blow(){return zt},get shorn(){return Ie},get air(){return at}}}}var ni=nn*2+Ks,pl=[{at:Wa,side:-1},{at:Wa+nn,side:1}],da=[{at:Ns,sharks:1},{at:Ns+nn,sharks:2}],fp=[{at:Ko},{at:Ko+nn}],Ic=n=>n.place===3?pc.filter(e=>!e.lane||e.lane===rt.lane):fp,ml=n=>n.place?[]:da,Vy=ni-8.5,hp=1.7,Wy=1,CE=8.5,ih=2.5,Gy=5,{min:Fr,max:Si,abs:vi,sin:Jt,cos:fa,exp:Yy,atan2:IE,asin:PE,floor:sh,PI:Fi,random:ks,sign:LE}=Math,Oi=(n,e,t)=>n<e?e:n>t?t:n,Lo=(n,e,t)=>n+(e-n)*t,lo=(n,e)=>1-Yy(-n*e),zs=n=>(n=Oi(n,0,1),n*n*(3-2*n)),Ri=(n=0,e=0,t=0)=>new he(n,e,t),qy=[[pl[0],{...pl[0],at:Wa-nn}],[da[0],{...da[0],at:Ns-nn}]],Xy=(n,e,t)=>n<e&&n>-t,dl=()=>Rt.uMist.value?$o+12:290;function $y({scene:n,M:e,geo:t,bigShadow:i,greenShadow:s,wildShadow:r,farmShadow:o,blob:l,G:a,ptr:u,camera:g,act:m}){let d=(S,N,G)=>{let q=new dt(t[S]||(t[S]=Nt(e[S])),N);return q.frustumCulled=!1,G.add(q),q},x=(S,N=1,G=lc,q=i,te=2)=>{let Me=G[S]*N,Ve=new di(Me*2,Me*2,6,6),Fe=Object.keys(G).indexOf(S),le=Ve.attributes.uv;Ve.rotateX(-Fi/2);for(let ut=0;ut<le.count;ut++)le.setXY(ut,(Fe%4+le.getX(ut))/4,(te-1-sh(Fe/4)+le.getY(ut))/te);let se=new dt(Ve,kn(q,.66));return se.position.y=.06,se.renderOrder=-4,se.frustumCulled=!1,n.add(se),se},_=(S,N)=>a.back?S.findLast(G=>G.at<a.run+N):S.find(G=>a.run<G.at+N),E=S=>vi(S.at-a.run)<dl(),p=()=>a.f>0&&!(a.turn>0),h=new Set,b=S=>on(a.s+S-a.run),M=S=>-(a.s+S-a.run),w=S=>S.lane&&rt.on?Va(S.at,S.lane):b(S.at),R=()=>a.place===3?It:Kt,v=ot({lump:.5,freq:.2,round:!0}),f=ot({lump:.4,freq:.6,round:!0}),y=(S,N,G,q,te,Me,Ve)=>{let Fe=new mt,le=new mt,se=[Ri(),Ri(),Ri(),Ri()];n.add(Fe),d(S,v,Fe),d(N,ot({lump:.5,freq:.2,round:!0,neck:se}),Fe),le.rotation.order="YXZ",le.scale.setScalar(Me),Fe.add(le),d(G,f,le);let ut=d(q,f,le),ct=d("hatBush",f,le);return ut.position.set(...te),ct.visible=!1,{root:Fe,head:le,jaw:ut,snack:ct,bend:se,shades:Ve}},T=x("snapPot",1,Tu,s,4),I=[y("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[x("dinoLeft"),x("dinoRight")]),y("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[T,T])],L=new di(1,1);L.rotateX(-Fi/2);let V=new dt(L,kn(l,.85));V.renderOrder=-3,V.frustumCulled=!1,n.add(V);let U=Ri(),X=Ri(),B=Ri(),H=Ri(),C=Ri(),Y=null,z=ot({lump:.45,freq:.3,round:!0,stiff:!0}),F=[["signDino",lc,i,2],["signBee",Tu,s,4],["signCroc",Ba,r,4]].map(([S,N,G,q])=>{let te=d(S,z,n);return te.geometry.boundingSphere.radius+=18,[te,x(S,1,N,G,q)]}),Z=()=>F.forEach((S,N)=>{let G=N===a.place&&vi(Us-a.run)<dl();for(let q of S)q.visible=G,G&&(q.position.x=b(Us),q.position.z=M(Us))});function ce(S,N){if(a.place>1){for(let Ne of I){Ne.root.visible=!1;for(let Ye of Ne.shades)Ye.visible=!1}V.visible=!1,Y=null;return}let G=a.place===1,q=I[a.place],te=q.root,Me=q.head,{jaw:Ve,snack:Fe,bend:le}=q,se=I[1-a.place];se.root.visible=!1;for(let Ne of se.shades)Ne.visible=!1;let ut=a.mode==="title",ct=ut?qy[0].find(Ne=>Xy(Ne.at-a.run,80,dl())):_(pl,34);te.visible=!!ct&&E(ct);let _e=!ut&&!a.tall&&p()&&!(ct&&h.has(ct));if(q.shades.forEach((Ne,Ye)=>{Ne.visible=te.visible&&(G||(ct.side<0?Ye===0:Ye===1))}),V.visible=te.visible,!te.visible){Y=null;return}let yt=ct.side,rn=b(ct.at)+yt*10.6,Yt=M(ct.at+2.6),Vt=b(ct.at);(!Y||Y.d!==ct)&&(Y={d:ct,t:99,how:null,lock:null},U.set(Vt+yt*6.5,7.2,M(ct.at-1)),Fe.visible=!1),te.position.set(rn,G?0:.06*Jt(N*1.7),Yt),te.rotation.y=$x[yt>0?0:1],q.shades.forEach(Ne=>{Ne.position.x=rn,Ne.position.z=Yt});let zt=(ct.at+1.3-a.run)/Si(a.speed,4);m.mateHead(C);let at=3,En=G?.16+.14*Si(0,Jt(N*2.2)):.08+.05*Jt(N*2),Qt=G?.1*Jt(N*1.6):0;if(X.set(Vt+yt*(6.2+.7*Jt(N*.9)),7.1+.35*Jt(N*1.3),M(ct.at-1)),B.copy(C),!ut&&a.bot.up&&zt<.45&&zt>-.5&&!Y.high&&(Y.high=!0,m.five(yt),m.treat(U,3),m.party(1.2),m.count("high5")),!ut&&a.tall){let Ne=zs((26-(ct.at-a.run))/14)*zs((a.run-ct.at+24)/6+1);zt<2.6&&!Y.said&&(Y.said=!0,(G?na:Ju)()),B.set(b(a.run+3)+a.o,4,M(a.run+3)),X.lerp(H.set(Vt+yt*Si(4.4,yt*a.o+2.6),4.9+.25*Jt(N*5),M(ct.at-1)),Ne),at=4.5,En+=.3*Ne*vi(Jt(N*6)),Qt=.12*Ne*Jt(N*7)}else if(!_e&&!Y.how)Y.lock=null,Y.said=!1,!ut&&vi(ct.at-a.run)<30&&(En+=.12*Si(0,Jt(N*5)),Qt+=.1*Jt(N*3));else if(!Y.how){let Ne=Ye=>yt*Oi(yt*Ye,0,4.5);if(zt<2.7&&zt>.72)Y.said||(Y.said=!0,(G?na:Ju)()),X.set(Vt+Ne(a.o)+yt*.5,5.3+.2*Jt(N*6),M(ct.at-.6)),at=4.5,En=.35+.15*Jt(N*7);else if(zt<=.72){Y.lock===null&&(Y.lock=Ne(a.o+a.vo*.12),Y.rear=0),Y.rear+=S,En=.85;let Ye=vi(a.o-Y.lock),Pe=G&&a.hat?Ye<2.9?"hat":"miss":Ye<1.3?"hit":Ye<2.9&&a.hat?"hat":"miss";zt>.42?(X.set(Vt+Y.lock+yt*.8,6.4,M(ct.at-.2)),at=9):(at=13,zt>.14||Pe==="miss"?X.set(Vt+Y.lock,Pe==="miss"?1.9:4.6,M(ct.at)-.5):(X.copy(C),X.x+=yt*.5,X.y+=Pe==="hat"?1.75:2,X.z-=.7),B.set(X.x,X.y-3,X.z+1.2)),Pe==="hat"&&zt<.26&&U.lerp(H.copy(C).add(j[a.place]),zs(1-zt/.26)),zt<.09&&Pe==="hat"&&(En=.1),zt<=0&&$(ct,Pe)}}if(Y.how){Y.t+=S;let Ne=Y.t;if(Y.how==="hat"&&Ne<2.3){X.set(Vt+yt*Lo(1.5,3.2,zs(Ne)),Lo(4.2,5.4,zs(Ne*1.4)),M(Fr(ct.at+5.5,a.run+1.5+Ne*1.6))),at=6,B.copy(g.position),En=Ne<.35?.1:.25+.25*Jt(Ne*20),Qt=.12*Jt(Ne*10);let Ye=Ne<1.6?1-sh(Si(0,Ne-.4)/.32)*.16:Si(0,1-(Ne-1.6)*5);Fe.visible=Ye>.02,Fe.scale.setScalar(Si(Ye,.01));let Pe=-1.15+.2*Jt(Ne*20),Gt=.8*Ye;Fe.position.set(0,-.2-Gt*fa(Pe),-1.75-.35*Ye-Gt*Jt(Pe)),Fe.rotation.set(Pe,0,0)}else if(Y.how==="fed"&&Ne<3.6){let Ye=Ne-Y.wait;X.set(Vt+yt*4.2,5.1+(Ye>0?.25*Jt(Ye*9):0),M(ct.at+.4)),at=7,B.copy(Ye<0&&gt?gt.p:C),En=Ye<0?.95:Ye<.18?.06:Ye<2?.22+.24*Jt(Ye*20):.16,Qt=Ye>2?.22*Jt(Ye*10):.06*Jt(Ye*10),Ye>=0&&!Y.ate&&(Y.ate=!0,m.treat(U,3),m.party(1.2));let Pe=Ye<0?0:1-sh(Si(0,Ye-.25)/.36)*.24;Fe.visible=Pe>.05,Fe.scale.setScalar(Si(Pe,.01)*1.05),Fe.position.set(0,-.14,-1.42),Fe.rotation.set(.1,0,.1*Jt(Ye*20))}else Y.how==="miss"&&Ne<1.2?(X.set(Vt+Y.lock+yt*.4*zs(Ne*2),Ne<.45?1.8:3.4,M(ct.at)-.5),at=8,B.set(X.x,Ne<.45?-1.5:1.5,X.z+2),Qt=Ne>.45?.5*Jt(Ne*24):0,En=.05+(Ne>.45?.2:0)):Y.how==="hit"&&Ne<1.2?(X.set(Vt+yt*3,5.6,M(ct.at+2)),at=7,En=.2+.2*vi(Jt(Ne*14))):Fe.visible=!1}U.lerp(X,lo(at,S)),U.y=Si(U.y,.7),te.updateMatrixWorld(),H.copy(U),te.worldToLocal(H),Me.position.copy(H);let ri=H.x,ei=H.y,Xi=H.z;H.copy(B),te.worldToLocal(H),H.x-=ri,H.y-=ei,H.z-=Xi,H.normalize();let Ai=Oi(IE(-H.x,-H.z),-1.5,1.5)*.8,Vn=Oi(PE(Oi(H.y,-1,1)),-1.2,.4),W=lo(10,S);Me.rotation.y+=(Ai+Qt-Me.rotation.y)*W,Me.rotation.x+=(Vn-Me.rotation.x)*W,Me.rotation.z=Qt*.6,Ve.rotation.x+=(-En-Ve.rotation.x)*lo(22,S),le[0].set(0,G?2.7:3.55,G?0:.1),le[3].set(ri,ei,Xi);let me=Me.rotation.y,Q=Me.rotation.x;le[2].set(ri+Jt(me)*2.2*fa(Q),ei+Si(.5,-Jt(Q)*2.4+.5),Xi+fa(me)*2.2*fa(Q)),G?le[1].set(ri*.05+.35*Jt(N*1.3),7.2,Xi*.05):le[1].set(ri*.12,Si(6.6,Lo(6.6,ei+.6,.35)),-2.9);let ae=U.y/wn[1]*.6,Ue=Oi(3.8-U.y*.2,1.8,3.6);V.position.set(U.x-wn[0]*ae,.07,U.z-wn[2]*ae),V.scale.set(Ue,1,Ue)}let j=[Ri(0,1.75,-.7),Ri(0,1.75,-.7)];function $(S,N){h.add(S),Y.how=N,Y.t=0,ep(),N==="hat"?(I[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,m.slow(2.6,1.9),tp(),m.count("hat")):N==="hit"?(m.hop(5),a.shock=1.2,m.slow(6,.7),m.spill(),m.count("hit")):(m.puffs(H.set(b(S.at)+Y.lock,.3,M(S.at)),9),Gi(),m.count("miss"))}let pe=-3.4,xe=ot({lump:.6,freq:.5,round:!0}),Re=ot({lump:.5,freq:.35,round:!0}),k=[0,1].map(()=>{let S=new mt;d("shark",Re,S),n.add(S);let N=d("foam",xe,n);return S.rotation.order="YXZ",{g:S,f:N,o:4,dir:1,y:pe,vy:0,v:0,turn:-Fi/2,pitch:0,froth:0,duck:null,duckT:0}}),re=2.25,fe=1.75,ue=.02,be=-.16,Ee=null,We=new Set;function et(S,N){if(a.place){for(let le of k)le.g.visible&&(le.g.visible=le.f.visible=!1,le.y=pe,le.vy=le.froth=le.pitch=0,le.duck=null);return!1}let G=a.mode==="title",q=G?qy[1].find(le=>Xy(le.at-a.run,100,170)):_(da,26),te=da.indexOf(q),Me=q&&vi(q.at-a.run)<100,Ve=q&&h.has(q)?q.side||1:0,Fe=!1;if(k.forEach((le,se)=>{if(le.g.visible=!!Me&&se<q.sharks,le.f.visible=le.g.visible,!le.g.visible){le.y=pe,le.vy=le.froth=le.pitch=0,le.duck=null;return}let ut=q.sharks>1?se?1.7:-5.6:-5.2,ct=q.sharks>1?se?5.6:-1.7:5.2,_e=(q.at-a.run)*a.f,yt=Ee&&Ee.k===le,rn=Lo(ut,ct,.5+.5*Jt(N*.8+se*2.2)),Yt=3.4;_e<-3&&(rn=Oi(rn,ut,ct)),Ve?(rn=Ve*(q.sharks>1&&Ve>0==(se===0)?5.2:7.9),Yt=7.5):!G&&_e<40&&_e>-1&&(a.mode==="collect"?rn=a.plan.cut===te&&se===0?Oi(a.o,ut,ct):q.sharks>1?se?ct:ut:a.dodge>0?ut+1:ct-1:(rn=Oi(a.o,ut,ct),Yt=q.sharks>1?2:2.4));let Vt=Oi((rn-le.o)*3,-Yt,Yt);le.v+=(Vt-le.v)*lo(5,S),yt||(le.o+=le.v*S),vi(le.v)>.7&&(le.dir=LE(le.v)),!G&&!le.duck&&!(Ve&&vi(le.o-a.o)>2.7)&&_e>-2&&(_e<9||(_e-2.6)/Si(a.speed,4)<1.15)?(le.duck=q,le.duckT=0):le.duck&&(le.duck!==q||_e<-12||Ve&&vi(le.o-a.o)>3.2)&&(le.duck=null);let zt=q.at,at=0,En=le.y;if(yt){let Vn=Ee.t;at=zs((Vn-.12)/.6)*(1-zs((Vn-1.6)/.55)),le.y=Lo(pe,be+.05*Jt(Vn*21),at),le.vy=0,zt=a.run+ue,le.dir=1,le.turn=-Fi/2,le.v=0,le.o=a.o-.2+.45*at*Jt(Vn*10.5)}else{let Vn=le.duckT;le.duck&&(le.duckT+=S);let W=le.duck?Vn<.18?-.6:pe:Ve?-1+.8*vi(Jt(N*5+se*1.4)):-1.45+.65*Jt(N*3.2+se*2.6);le.vy+=((W-le.y)*42-13*le.vy)*S,le.y+=le.vy*S}let Qt=-2.75,ri=b(zt)+le.o;(En-Qt)*(le.y-Qt)<0&&m.drops(H.set(ri,.2,M(zt)),9,2.4),le.pitch+=(Oi((le.y-En)/Si(S,.001)*.1,-.55,.4)+at*(.07+.045*Jt(Ee?Ee.t*10.5+1.2:0))-le.pitch)*lo(9,S);let ei=le.dir>0?-Fi/2:Fi/2;le.turn+=Oi((ei-le.turn)*6,-4.5,4.5)*S,le.g.position.set(ri,le.y,M(zt)),le.g.rotation.set(le.pitch,le.turn+(yt?0:.12*Jt(N*7+se)),yt?0:.08*Jt(N*3.1));let Xi=yt?at>.1?1:0:le.duck?le.duckT<.3?1.15:_e>4.5?.55:0:1;le.froth+=(Xi-le.froth)*lo(yt?7:9,S);let Ai=le.froth;if(le.f.visible=Ai>.02,le.f.position.set(ri,.06,M(zt)),le.f.rotation.y=le.turn,le.f.scale.set(Ai*(1+.08*Jt(N*9)),Ai*(1+.25*Jt(N*7+se)),Ai*(1+.05*Jt(N*8+1))),le.drip=(le.drip||0)-S,le.drip<0&&le.y>-2.2&&(le.drip=.07,m.drops(H.set(ri+(ks()-.5)*1.4,.15,M(zt)+(ks()-.5)*.5),1,1.6,!0)),!G&&!Ee&&!We.has(te)&&p()&&a.run>=q.at-.25&&se===q.sharks-1){We.add(te);let Vn=!Ve&&a.run<q.at+3&&k.slice(0,q.sharks).find(W=>vi(W.o-a.o)<1.65);Vn&&!a.tall&&!a.whole?(Ee={k:Vn,t:0},np(),m.slow(1.3,2.4),a.shock=2.6,m.count("cut")):m.count("swim")}}),q&&vi(q.at-a.run)<10&&(Fe=!0),Ee){let le=Ee.t;Ee.t+=S;let se=Ee.t;for(let ut of[.65,1.1,1.55])le<ut&&se>=ut&&np();le<.7&&se>=.7&&m.spill(),le<re&&se>=re&&al(),a.gap=se<re?fe*zs((se-.02)/.3)+.03*Jt(se*40):fe*(1-zs((se-re)/.16))-.14*Jt(Oi((se-re-.16)/.3,0,1)*Fi),le<re+.16&&se>=re+.16&&(m.hop(3.6),m.drops(H.set(b(a.run)+a.o,.3,M(a.run)),14,4)),se>re+.6&&(Ee=null,a.gap=0)}return Fe}let De=new mt;n.add(De);let Ke=ot({lump:.45,freq:.4,round:!0}),ke=["stall","stallFar"].map(S=>{let N=d(S,Ke,De);return N.scale.setScalar(Wy),N});for(let S of tl)t[S+"Far"]=Nt(e[S+"Far"]);let Ae=x("stall",Wy),je=1.382,Ze=-.16,Tt=new WeakMap,Lt=["hatBush","hatCow"],c=(S,N)=>{if(Tt.has(S))return Tt.get(S);let G=S.attributes.position,q=fa(Ze),te=Jt(Ze),Me=9,Ve=-9,Fe=0;for(let se of new Set(S.index.array)){let ut=G.getX(se),ct=G.getY(se),_e=G.getZ(se);if(Ve=Si(Ve,ct),Fe=Si(Fe,vi(ut),vi(_e)),!(N&&Math.hypot(ut,_e)<.62))for(let yt of[Fi-.2,Fi,Fi+.2])Me=Fr(Me,ct*q-(_e*fa(yt)-ut*Jt(yt))*te)}let le={low:Me,wide:Fe,mid:(Me+Ve)/2,up:Oi(.98-(Ve-Me),.05,.3)};return Tt.set(S,le),le},qt=new WeakMap,vt=S=>{let N=t[S];if(S!=="hatPirate")return N;if(qt.has(N))return qt.get(N);let G=N.attributes.position,q=N.attributes.col,te=N.index.array,Me=le=>G.getY(le)<.53&&q.getX(le)<.32&&q.getY(le)<.32,Ve=[];for(let le=0;le<te.length;le+=3)Me(te[le])&&Me(te[le+1])&&Me(te[le+2])||Ve.push(te[le],te[le+1],te[le+2]);let Fe=N.clone();return Fe.setIndex(Ve),qt.set(N,Fe),Fe},Mt=tl.slice(0,3).map((S,N)=>{let G=d(S,f,De);G.renderOrder=2;let q=new dt(L,kn(l,.62));return q.renderOrder=1,q.frustumCulled=!1,De.add(q),{n:S,m:G,dark:q,up:0,x:(N-1)*1.42}}),ye=null,Ie=null,we=()=>{let S=Mt.map(G=>G.n),N=tl.filter(G=>!S.includes(G)&&G!==a.hat);Mt.forEach(G=>{G.n=N.splice(sh(ks()*N.length),1)[0]})},ge=d("hatBush",f,n);ge.visible=!1;function D(S,N){let G=_(Ic(a),30);if(G!==Ie&&(Ie=G,G&&we()),De.visible=Ae.visible=a.mode!=="title"&&!!G&&E(G),!De.visible)return;De.position.set(w(G)+CE,0,M(G.at)),Ae.position.x=De.position.x,Ae.position.z=De.position.z;let q=vi(G.at-a.run)>60;ke.forEach((Me,Ve)=>{Me.visible=q===!!Ve}),a.stage==="go"&&a.lost&&!ye&&p()&&G.at+1-a.run<.4&&G.at+1-a.run>-3&&(ye={q:G,t:0,pick:1,done:-1},a.stage="shop",document.body.classList.add("shop"),m.price(Fr(Gy,ht.coins)));let te=ye&&ye.done<0;if(ye&&(ye.t+=S),te&&u.seen){let Me=P();Me>=0&&(ye.pick=Me)}if(Mt.forEach((Me,Ve)=>{let Fe=te&&ye.pick===Ve;Me.up+=((Fe?1:0)-Me.up)*lo(12,S);let le=c(Me.m.geometry=vt(Me.n),Lt.includes(Me.n));Me.low=je-le.low,Me.mid=le.mid;let se=le.wide*2.5*(1-.35*Me.up);Me.dark.position.set(Me.x+.05,je+.01,.1),Me.dark.scale.set(se,1,se*.9),Me.dark.visible=Me.m.visible=!(ye&&ye.done>=0&&ye.pick===Ve),q&&(Me.m.geometry=t[Me.n+"Far"]),Me.m.position.set(Me.x,Me.low+Me.up*le.up*(1+.45*vi(Jt(N*5))),.12+Me.up*.4),Me.m.rotation.set(Ze,Fi+Lo(.2*Jt(N+Ve),.55*Jt(N*3),Me.up),0)}),ye&&ye.done>=0){let Me=ye.done;ye.done+=S;let Ve=Oi((ye.done-.35)/.7,0,1);m.mateHead(C,!0);let Fe=Mt[ye.pick];Ve<1?(ge.visible=!0,H.set(De.position.x+Fe.x,1.3,De.position.z+.12).lerp(C,zs(Ve)),H.y+=Jt(Ve*Fi)*2.6,ge.position.copy(H),ge.rotation.set(0,Fi+zs(Ve)*Fi*5,0)):(ge.visible=!1,a.hat||(a.hat=Fe.n,a.lost=!1,m.party(1.4),Sc(6))),ye.done>1.9&&(ye=null,a.stage="go",document.body.classList.remove("shop"))}}let P=()=>{let S=-1,N=.34;return Mt.forEach((G,q)=>{G.m.getWorldPosition(H),H.y+=(G.mid||.6)+cc(H.x,H.z,g.position),H.project(g);let te=Math.hypot((H.x-u.x)*g.aspect,H.y-u.y);te<N&&(N=te,S=q)}),S},O=new mt,oe=new mt;n.add(O),O.scale.setScalar(hp),O.add(oe),oe.position.set(0,1.4,-1);let de=d("chestBase",ot({lump:.45,freq:.5,round:!0}),O);de.geometry.computeBoundingBox();let ze=de.geometry.boundingBox.max.x*hp,$e=de.geometry.boundingBox.max.z*hp;d("chestLid",ot({lump:.45,freq:.5,round:!0}),oe);let ve=x("chest",hp),Ce=["#46a04a","#7dbb3c","#2f8a6b"],tt=[["flowerPink","flowerPurple","flowerBlue"].map(S=>Nt(e[S])),Ce.map(S=>Nt(js(e.jungleLeaf,"jungle",S))),[0,1,2].map(()=>Nt(e.lamb)),[0,1,2].map(()=>Nt(e.cog))],At=9,K=9,Le=tt[0].map(S=>{let N=new Ni(S,ot({lump:.4,freq:.8,glow:.05}),K);return N.frustumCulled=!1,n.add(N),N}),Ge=new Ni(L,kn(l,.78),K*3);Ge.renderOrder=-3,Ge.frustumCulled=!1,n.add(Ge);let nt=[-1.35,-1.35,0,-1.48],pt=[e.flowerPink,e.jungleLeaf,null,e.cog].map((S,N)=>S&&Array.from({length:9},(G,q)=>{let te=fa(nt[N]*q/8),Me=Jt(nt[N]*q/8),Ve=0;for(let Fe=0;Fe<S.n;Fe++)Ve=Si(Ve,Math.hypot(S.pos[Fe*3],S.pos[Fe*3+1])*te+S.pos[Fe*3+2]*Me);return Ve})),st=S=>{let N=Oi(S,0,1)*8,G=Fr(7,sh(N));return Lo(pt[a.place][G],pt[a.place][G+1],N-G)},Dt=[],Xe=S=>{let N=.7*S.k;return Si(...[[0,0],[N,0],[-N,0],[0,N],[0,-N]].map(([G,q])=>m.under(ni-S.z-q,b(ni)+S.x+G)))},Zt=(S,N)=>{if(a.place!==2)return 0;let G=Si(vi(S)/5.4,N/2.9);return pg*(1-zs((G-.82)/.26))},St=9,Be={t:0,lid:0,vl:0,hopT:9},ie=new vn,He=new $n,Te=new Ji,qe=Ri();function Je(S,N){for(let G=0;G<S;G++)Dt.push({yaw:Fi+(ks()-.5)*2.4,x:(ks()-.5)*2.6,y:2.4+a.high,z:(ks()-.5)*1.2,vx:(ks()-.5)*8,vy:N+ks()*4.5,vz:(ks()-.35)*6,r:ks()*6,w:(ks()-.5)*9,k:(.55+ks()*.45)*(a.place===2?1.5:1),t:0});for(;Dt.length>K*3;)Dt.shift()}function xt(S,N){let G=a.mode!=="title"&&ni-a.run<dl();O.visible=ve.visible=G;for(let se of[...Le,Ge])se.visible=G&&Dt.length>0;if(!G)return;a.stage==="gone"&&m.travel();let q=b(ni),te=M(ni);Be.t+=S,Be.hopT+=S,St+=S,a.chestT=Be.t;let Me=a.place===2;a.stage==="go"&&a.run>=Vy-.4&&(a.stage="chest",Be.t=0,document.body.classList.add("chest"),Io());let Ve=0,Fe=0,le=0;if(a.stage==="chest"){let se=Be.t%1.5;Fe=se<.5?.45*Jt(se/.5*Fi):0,le=se<.5?.05*Jt(se*38):0,Ve=se<.5?.12*Jt(se/.5*Fi):0}if(a.stage==="open"&&(Ve=1.95,Be.t>(Me?3.3:Be.show||1.5)&&(a.stage="end",Be.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),m.ended())),a.stage==="end"&&(Ve=1.95),a.stage==="leap"&&(Ve=Be.t>ih+.05?0:1.95,Be.t>ih*.6&&!Be.stuck&&(Be.stuck=!0,al(),m.party(.9)),Be.t>ih+.05&&!Be.shut&&(Be.shut=!0,Be.hopT=0,Gi(),Io(),Je(Me?3:12,5)),Be.t>ih+1.4)){a.stage="gone";return}Be.hopT<.45&&(Fe=.7*Jt(Be.hopT/.45*Fi),le=.07*Jt(Be.hopT*40)),Be.vl+=((Ve-Be.lid)*160-Be.vl*13)*S,Be.lid=Si(0,Be.lid+Be.vl*S),oe.rotation.x=-Be.lid,O.position.set(q,Fe+a.high,te),O.rotation.z=le,ve.position.set(q,.06+a.high,te),ve.scale.setScalar(Me?.62:1),Dt.forEach(se=>{se.t+=S,se.bed=Me?0:Xe(se);let ut=se.low=Me?Zt(se.x,se.z):se.bed+st(1)*se.k;se.y<ut&&!se.vy&&(se.y=ut),Me&&se.y<=ut+.01&&se.vy<=0&&ks()<S*.55&&(se.vy=3.4,se.turn=(ks()-.5)*2),se.turn&&(se.yaw+=se.turn*S*2,se.y<=ut&&(se.turn=0)),(se.y>ut||se.vy>0)&&(se.vy-=12*S,se.x+=se.vx*S,se.y+=se.vy*S,se.z+=se.vz*S,se.r+=se.w*S,se.y<ut&&(se.y=ut,se.vy=se.vy<-3?-se.vy*.35:0,se.vx*=.5,se.vz*=.5,se.vy||(se.vx=se.vz=0)))}),Dt.forEach((se,ut)=>{if(se.vy>0)return;let ct=.8*se.k,_e=lo(7,S);for(let Yt=0;Yt<ut;Yt++){let Vt=Dt[Yt];if(Vt.vy>0)continue;let zt=se.x-Vt.x,at=se.z-Vt.z,En=ct+.8*Vt.k,Qt=Math.hypot(zt,at)||.01;if(Qt>=En)continue;let ri=(En-Qt)/Qt*.5*_e;zt=(zt||.01)*ri,at*=ri,se.x+=zt,se.z+=at,Vt.x-=zt,Vt.z-=at}let yt=ze+ct-vi(se.x),rn=$e+ct-vi(se.z);if(yt>0&&rn>0&&(yt<rn?se.x+=(se.x<0?-yt:yt)*_e*1.6:se.z+=(se.z<0?-rn:rn)*_e*1.6),Me&&a.stage!=="leap"){let Yt=se.x-a.o,Vt=se.z-(ni-a.run),zt=1.3+ct-vi(Yt),at=3+ct-vi(Vt);zt>0&&at>0&&(se.x+=(Yt<0?-zt:zt)*_e*1.6)}}),Le.forEach((se,ut)=>{for(let ct=0;ct<K;ct++){let _e=Dt[ct*3+ut];if(!_e)ie.makeScale(0,0,0);else{let Yt=Me?_e.landed=_e.landed||_e.y<Zt(_e.x,_e.z)+.02:_e.vy<=0&&_e.y<_e.low+.9*_e.k?1:0;_e.flat=(_e.flat||0)+(Yt-(_e.flat||0))*lo(8,S),ie.compose(H.set(q+_e.x,Me?_e.y:Si(_e.y,_e.bed+st(_e.flat)*_e.k),te+_e.z),Me?He.setFromEuler(Te.set(Jt(_e.r)*.9*(1-_e.flat),_e.yaw,fa(_e.r)*.9*(1-_e.flat))):He.setFromEuler(Te.set(nt[a.place]*_e.flat,0,_e.r)),qe.setScalar(_e.k*Fr(1,_e.t*6)))}se.setMatrixAt(ct,ie);let yt=_e&&!Me?Oi(1-(H.y-_e.bed-.3)/3,0,1):0,rn=yt*(_e?_e.k*(2.4+1.9*yt):0);ie.makeScale(rn,1,rn),yt&&ie.setPosition(q+_e.x-.14*_e.k,_e.bed+.03,te+_e.z+.06),Ge.setMatrixAt(ct*3+ut,ie)}se.instanceMatrix.needsUpdate=!0}),Ge.instanceMatrix.needsUpdate=!0}let Et=[[Ri(4.4,8.4,24),Ri(0,3.5,-4)],[Ri(7.4,7,8.5),Ri(3.9,5.7,-18)],[Ri(7.6,8.4,30),Ri(-.6,4.3,-2)]],Pt={on:!1,p:Ri(),l:Ri()},Ut=0,Ot=Fy({scene:n,M:e,blob:l,G:a,act:m,X:b,Z:M,seen:dl,camera:g,next:_,onward:p,met:h}),Kt=zy({scene:n,M:e,blob:l,sheet:r,geo:t,G:a,act:m,X:b,Z:M,seen:dl,camera:g,next:_,onward:p,met:h}),It=Hy({scene:n,M:e,blob:l,sheet:o,geo:t,G:a,act:m,X:b,Z:M,seen:dl,camera:g,onward:p,met:h}),an={snag:d("snag",f,n),fish:d("fish",f,n),flower:d("flowerPink",f,n)},dn=3.2;for(let S in an)an[S].visible=!1;let gt=null,Nn=0,Yn=null,ui=Ri(),Sn=Ri(),qn=()=>{if(a.place>1||!p()||a.stage!=="go"||a.mode!=="collect"||a.tall||Ee||gt)return null;let S=Si(a.speed,4),N=Y&&!Y.how&&!h.has(Y.d)&&I[a.place].root.visible?Y.d:null,G=N?(N.at+1.3-a.run)/S:9;if(G<dn&&G>.1)return{food:"snag",long:Fr(.55,Si(.12,G*.7)),who:N};if(a.place){let Me=Ot.hungry(dn);return Me?{food:"flower",long:.5,who:Me}:null}let q=da.find(Me=>a.run<Me.at),te=q?(q.at-a.run)/S:9;return q&&!h.has(q)&&te<dn+.4&&te>.35?{food:"fish",long:.75,who:q}:null};function jn(){if(a.place>1)return R().press();let S=qn();return S?(m.hand(ui),gt={...S,t:0,from:ui.clone(),p:ui.clone(),done:!1},h.add(S.who),ju(),m.count("fed"),S.food==="snag"?(Y.how="fed",Y.t=0,Y.ate=!1,Y.wait=S.long,I[a.place].snack.geometry=t.snag):S.food==="flower"?Ot.feed(S.long):S.who.side=a.o>0?-1:1,!0):!1}function tn(S,N){let G=qn();Nn+=((G?1:0)-Nn)*lo(14,S),a.hold=!!G,a.five=a.place>1?R().five:0,a.brace=a.place>1&&R().holding,G&&(Yn=G.food);for(let Ve in an)an[Ve].visible=!1;if(m.hand(ui),Yn&&Nn>.03&&!gt){let Ve=an[Yn];Ve.visible=!0,Ve.scale.setScalar(.72*Nn),Ve.position.set(ui.x,ui.y+(Yn==="flower"?.5:Yn==="fish"?.42:.22)*Nn+.06*Jt(N*9),ui.z),Ve.rotation.set(Yn==="fish"?1.2:0,Yn==="fish"?0:.3,(Yn==="fish"?.35:.16)*Jt(N*(Yn==="fish"?24:9)))}if(!gt)return;let q=an[gt.food],te=I[a.place].head;gt.t+=S;let Me=Fr(1,gt.t/gt.long);gt.food==="snag"?(X.set(0,-.14,-1.42),te.updateWorldMatrix(!0,!1),te.localToWorld(X)):gt.food==="flower"?Ot.mouth(X):X.set(b(gt.who.at)+gt.who.side*7,.1,M(gt.who.at)),gt.done||(Sn.copy(gt.p),gt.p.lerpVectors(gt.from,X,Me),gt.p.y+=Jt(Me*Fi)*(gt.food==="fish"?3:1.5),q.visible=!0,q.scale.setScalar(Lo(.72,1.05,Me)),q.position.copy(gt.p),q.rotation.set(gt.t*9,gt.food==="fish"?Fi/2*-gt.who.side:0,0)),Me>=1&&!gt.done&&(gt.done=!0,gt.food==="snag"?(ep(),Qu()):gt.food==="fish"?(wc(),Qu(),m.drops(X,16,4),m.treat(H.copy(X).setY(1),3),m.party(1.2)):(Qu(),m.treat(X,3),m.party(1.2))),gt.done&&gt.food==="flower"&&Ot.root.visible&&gt.t<5?(q.visible=!0,q.scale.setScalar(1),q.position.copy(X),q.position.y-=.35,q.rotation.set(.5,0,.3*Jt(N*6))):gt.done&&(gt=null)}function hi(S){if(a.stage==="shop"&&ye&&ye.done<0&&ye.t>.5){if(S){let G=P();if(G<0)return!0;ye.pick=G}let N=Fr(Gy,ht.coins);return ye.done=0,ge.geometry=t[Mt[ye.pick].n],m.pay(N,H.set(De.position.x,2.4,De.position.z)),Zu(N),m.price(0),!0}return a.stage==="chest"&&Be.t>.4?(a.stage="open",Be.t=0,Be.vl=6,ll(),Io(),a.place===3?Be.show=m.reveal():no(),Je(a.place===2?At:K*3,6),m.burst(H.set(b(ni),2.6+a.high,M(ni)),26,6),a.place!==3&&m.party(2),!0):(a.stage==="open"&&(St=0),a.stage!=="go")}return{press:hi,skipShop(){ye&&ye.done<0&&(ye=null,a.stage="go",document.body.classList.remove("shop"),m.price(0))},pick(S){ye&&ye.done<0&&(u.seen=!1,ye.pick=Oi(ye.pick+S,0,2),Co())},fresh(){Le.forEach((S,N)=>{S.geometry=tt[a.place][N]}),a.high=a.place===2?pg:0,Ot.root.visible=a.place===1,Ot.fresh(),Kt.fresh(),It.fresh(),h.clear(),gt=null,Nn=0,Yn=null,a.hold=!1;for(let S in an)an[S].visible=!1;Y=null,Ee=null,We.clear(),ye=Ie=null,ge.visible=I[0].snack.visible=I[1].snack.visible=!1,Dt.length=0,Be={t:0,lid:0,vl:0,hopT:9};for(let S of k)S.o=4,S.y=pe,S.v=S.vy=S.froth=S.pitch=0,S.duck=null;a.gap=0},speed(S){if(a.stage!=="go")return 0;if(a.f<0)return S;let N=G=>{let q=G-a.run;q>-3&&(S=Fr(S,Si(q*1.5,.8)))};if(a.place===3&&(S=It.speed(S)),a.lost)for(let G of Ic(a))a.run<G.at+1.5&&N(G.at+1.2);return a.run>ni-60&&N(Vy+.2),S},edge(S,N=a.run){let G=8.8,q=(te,Me,Ve)=>{let Fe=vi(te-N)-Me;Fe<28&&(G=Fr(G,Lo(Ve,8.8,zs(Oi(Fe/28,0,1)))))};for(let te of Ic(a))S>0&&q(te.at,5,5);if(a.place===3)return It.edge(G,S,q),Fr(G,It.inner(S,N));if(a.place<2)for(let te of pl)te.side===S&&q(te.at,9,7.2);for(let te of ml(a))q(te.at,9,7.2);return G},drift(S){if(a.f<0)return S;if(a.run>ni-45)return 0;if(a.lost){for(let N of Ic(a))if(vi(N.at-6-a.run)<16)return 3.3}return a.place===3?It.drift(a.mode==="collect"?It.wander(S):S):a.mode!=="collect"?S:a.place>1?Kt.drift(S):(pl.forEach(N=>{N.at-a.run<36&&a.run<N.at+3&&(S=-N.side*2)}),a.place?Ot.drift(S):(da.forEach((N,G)=>{let q=N.at-a.run;q<40&&q>-4&&(q>38&&(a.dodge=k[0].o>0?-1:1),S=a.plan.cut===G?k[0].o:N.sharks>1?0:3.3*a.dodge)}),S))},get lookAtStall(){return!!ye},get friend(){return a.f>0&&a.place<2&&I[a.place].root.visible&&U.z<M(a.run-6)?U:null},get cutting(){return!!Ee},get tied(){return a.place===3&&It.tied},coinAt(S){if(a.place===3)return 0;if(a.place>1)return Kt.coinAt(S);let N=pl.find(q=>S>q.at-30&&S<q.at+10);if(N)return-N.side*3.3;if(!a.place)return 0;let G=wo.find(q=>S>q.at-26&&S<q.at+9);return G?G.dir*4.4:0},get hungry(){return!!(a.place>1?R().meal():qn())},feed:jn,shift(S){U.z+=S,Ot.shift(S),Kt.shift(S),It.shift(S),gt&&(gt.from.z+=S,gt.p.z+=S)},busy(S,N){return a.place===3?It.busy(S,N):(a.place>1?[...Ya,...$a,...Bu]:[...pl,...a.place?qa:da]).some(G=>S>G.at-42&&S<G.at+14)},step(S,N){Ut=S,tn(S,N),Z(),ce(S,N),a.place===1&&Ot.step(S,N),a.place===2&&Kt.step(S,N),a.place===3&&It.step(S,N);let G=et(S,N);return D(S,N),xt(S,N),G},leap(){return a.stage==="leap"?Oi(Be.t/ih,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&Be.t>.4&&St>.7},poke(){St=0},dive(){this.choosing&&(a.stage="leap",Be.t=0,m.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),cl())},camera(S,N){if(ye)return S.set(w(ye.q)+5.9,3.1,M(ye.q.at)+7.6),N.set(w(ye.q)+6.5,1.95,M(ye.q.at)),!0;if(Ee&&Ee.t<re+.15)return S.set(b(a.run)+a.o+8.2,4.2,M(a.run)+6.2),N.set(b(a.run)+a.o-.3,1.2,M(a.run)+.2),!0;if(a.place===3&&It.camera(S,N))return!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place===2){let G=b(ni),q=M(ni),te=a.stage==="end"?Et[2]:a.stage==="open"&&Be.t>.75&&Be.t<2.85?Et[1]:Et[0],Me=Pt.on?1-Yy(-3.4*Ut):1;return Pt.on=!0,Pt.p.lerp(te[0],Me),Pt.l.lerp(te[1],Me),S.set(G,0,q).add(Pt.p),N.set(G,0,q).add(Pt.l),!0}if(Pt.on=!1,a.stage!=="go"&&a.stage!=="shop"){let G=b(ni),q=M(ni);return a.stage==="end"?(S.set(G+11.6,6,q+20.6),N.set(G-1.3,1.5,q+3.4)):(S.set(G+9.6,5,q+16.2),N.set(G-1.2,2.3,q+3)),!0}return!1},hint(S){return a.stage==="chest"&&Be.t>1?(S.set(b(ni)+.4,1.2+a.high,M(ni)+1.6),!0):ye&&ye.done<0&&ye.t>2.5&&!u.seen?(Mt[ye.pick].m.getWorldPosition(S),S.y+=.4,!0):!1},showAll(S){for(let[N]of F)N.frustumCulled=!S;Ot.showAll(S),Kt.showAll(S),It.showAll(S),S&&(Ot.root.visible=!0);for(let N of[V,...I.flatMap(G=>[G.root,G.snack,...G.shades]),...k.flatMap(G=>[G.g,G.f]),De,Ae,ge,...Object.values(an),O,ve,...Le,Ge,...F.flat()])N.visible=S;S&&Dt.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:S=>a.place===3?It.gaze(S):0,tight:(S,N)=>a.place===3&&It.tight(S,N)||a.place<3&&vi(S-Us)<3,headroom:()=>a.mode==="title"?1:a.place===3?It.headroom():Us-a.run<15&&Us-a.run>-3?0:1,low:()=>a.place===3&&a.mode!=="title"?It.low():0,test:{sharks:k,critters:Ot,wild:Kt,flock:It,met:h,FOOD:an,hp:U,SIP:j,BEASTS:I,get toss(){return gt},get bite(){return Y},get shop(){return ye},get chest(){return Be},petals:Dt,hats:Mt}}}var{sin:is,cos:DE,max:gl,min:Jy,abs:yg,exp:Zy,PI:rh}=Math,Sg=(n,e,t)=>n<e?e:n>t?t:n,Mi=(n,e,t)=>n+(e-n)*t,dp=(n,e)=>1-Zy(-n*e),NE=n=>(n=Sg(n,0,1),n*n*(3-2*n)),vg=n=>(n=Sg(n,0,1)-1,1+2.4*n*n*n+1.4*n*n),Pc=.53,pp=3.4,_g=.72,pa=-.3,bg=.88,mp=[0,1.36,2.66],gp=.78;function Ky(n,e,t,i,s){let r=new mt,o=new mt,l=[...Zr];r.visible=!1,r.add(o);let a=(f,y,T)=>{let I=new dt(f,y);return I.frustumCulled=!1,T.add(I),I},u=f=>{let y=new mt;return f.add(y),y},g={},m=(f,y,T,I=i)=>{let[L,V]=g[f]||(g[f]=vc(n,e,f,y));return a(L,t.mats[y==="teal"?0:1],T),a(V,I,T),T},d=m("botCab","teal",u(o)),x=m("botNose","teal",u(o)),_=a(n.get("botHips"),i,o),E=m("botHead","teal",u(o),s);E.rotation.order="YXZ";let p=[-1,1].map(f=>{let y=m("botArm","teal",u(o),s),T=u(y);a(g.botFore?g.botFore[0]:(g.botFore=vc(n,e,"botFore","tray"))[0],t.mats[1],T);let I=g.botCuff||(g.botCuff=vc(n,e,"botFore","teal",g.botFore[1]));return a(I[0],t.mats[0],T),a(I[1],s,T),T.position.y=-1.02,{g:y,fore:T,s:f,x:0,z:.2,b:.5}}),h=[-1,1].map((f,y)=>{let T=u(r),I=m(y?"botLegR":"botLegL","tray",u(T)),L=m("botBoot","teal",u(T)),V=[y,y+2].map(U=>({m:a(n.get("wheel"),s,T),from:Dd[U],z:U<2?-.6:.6}));return{g:T,tray:I,boot:L,wheels:V,s:f,x:0,z:0}}),b=a(n.get("key"),s,o),M=0,w=0,R=0,v=0;return{root:r,torso:o,head:E,seat:l,key:b,land(f){w=Jy(1,f)},step(f,y,{k:T,speed:I,steer:L=0,lean:V=0,up:U=0,party:X=!1,five:B=0,face:H=0,look:C=0,spin:Y=0,roll:z=0,still:F=!1}){let Z=(De,Ke)=>NE((T-De)/(Ke-De)),ce=vg(Z(.08,.66)),j=Z(.1,.6),$=Z(.3,.66),pe=vg((T-.48)/.34),xe=vg((T-.7)/.3),Re=Jy(1,I/9)*Z(.8,1),k=Math.floor(M*2);M+=f*(I>.5?.55+.35*Re:0);let re=is(M*2*rh)*Re,fe=U>.5&&T>.8?1:0;w*=Zy(-5*f),v+=(fe-v)*dp(12,f);let ue=w*DE(w*9)*.16;r.scale.set(Mi(1,bg,ce)*(1+ue*.4),Mi(1,bg,ce)*(1-ue),Mi(1,bg,ce)*(1+ue*.4)),R+=(H-R)*dp(5,f),r.rotation.set(0,R,0),r.position.x=.24*re*Z(.8,1);let be=F?.05*yg(is(y*5.2))+(X?.22*yg(is(y*7)):0):.1*yg(re),Ee=Mi(Pc,pp,ce);o.position.set(0,Ee+(be-.16*Z(0,.1)*(1-Z(.1,.3)))*(T<1?T:1),pa),o.rotation.set((.1*Re-.16*v)*Z(.7,1),-.16*re,(-V*1.4-.1*re+(F?(X?.1:.03)*is(y*(X?7:2.1)):0))*Z(.6,1),"YXZ"),d.position.set(0,-Pc,-pa),x.position.set(0,-Pc,-pa+.95*Z(.34,.74)),_.scale.setScalar(gl(.01,$)),E.position.set(0,Mi(.9,1.77,xe),-.34),E.scale.setScalar(gl(.01,xe)),E.rotation.set(-.1*Re+.05*is(y*2.3)+.12*v,Sg(C-L*1.2,-1,1),.07*is(y*1.7)+.1*re),p.forEach(De=>{let Ke=De.s*re,ke=.75*Ke,Ae=.3+.12*Re,je=.75+.35*Ke;v>.5?(ke=-.2,Ae=2.35+.18*is(y*17+De.s),je=.25):B===De.s?(ke=.55,Ae=1.75+.1*is(y*9),je=.35):X?(ke=.2,Ae=De.s>0?2.45+.35*is(y*9):1.5+.35*is(y*7),je=De.s>0?.35+.3*is(y*9):.9):F&&(ke=.08*is(y*2.1),Ae=.28+.05*is(y*2.1+De.s),je=.45);let Ze=dp(11,f);De.x+=(ke-De.x)*Ze,De.z+=(Ae-De.z)*Ze,De.b+=(je-De.b)*Ze,De.g.position.set(De.s*Mi(.5,1.42,pe),Mi(.9,1.47,pe),Mi(0,-.25,pe)),De.g.scale.setScalar(gl(.01,pe)),De.g.rotation.set(De.x,0,De.s*De.z*Z(.5,.95)),De.fore.rotation.set(De.b,0,0)}),h.forEach(De=>{let Ke=gl(0,-De.s*re),ke=gl(0,De.s*re),Ae=v*De.s,je=-.42*Ke+.16*ke,Ze=.26*Ke;v>.01&&(je=Mi(je,.75*Ae,v),Ze=Mi(Ze,.1,v)),F&&X&&(je=0,Ze=.1*gl(0,De.s*is(y*7)));let Tt=dp(fe?10:16,f),Lt=Z(.7,1);De.x+=(je-De.x)*Tt,De.z+=(Ze-De.z)*Tt,De.g.position.set(De.s*_g,Ee,pa),De.g.rotation.set(De.x*Lt,-De.s*.3*Ke*Lt,De.s*De.z*Lt),De.tray.position.set(-De.s*Mi(_g,.6,j),Mi(-Pc,.1,j),Mi(-pa,-1.05,j)),De.tray.rotation.x=rh/2*j,De.tray.scale.z=Mi(1,.77,j),De.boot.position.set(0,-pp,-.05),De.boot.scale.setScalar(gl(.01,$)),$<1&&(De.boot.position.y=Mi(-Ee+.5,-pp,$)),De.wheels.forEach(c=>{let qt=Z(.12,.6);c.m.position.set(Mi(c.from[0]-De.s*_g,0,qt),Mi(c.from[1]-Ee,.52-pp,qt)+.5*is(qt*rh),Mi(c.from[2]-pa,c.z-.05,qt)),c.m.rotation.x=z})});let We=Z(.2,.62);b.position.set(0,Mi(mp[1]-Pc,.7,We)+.6*is(We*rh),Mi(mp[2]-pa,.52,We)),b.rotation.z=Y,b.scale.setScalar(Mi(gp,1.15,We));let et=Z(.18,.78);return l[0]=Mi(Zr[0],-1.42,et),l[1]=Mi(Zr[1]-Pc,1.84,et)+1.3*is(et*rh),l[2]=Mi(Zr[2]-pa,-.25,et),Re>.2&&!fe&&Math.floor(M*2)!==k}}}var{sin:ys,cos:oh,exp:UE,max:yp,min:sv,abs:vp,hypot:rv,floor:FE,PI:ov}=Math,Mg={surf:[.62,2.29,-.55,0],duck:[0,1.52,-1.9,0],teddy:[0,1.29,-2.8,0],horns:[0,1.62,-2.9,0],cat:[-.3,2.32,-.55,0],sunnies:[0,1.86,-1.4,0],flowers:[0,0,0,1],dog:[.5,1.07,1.72,1],flag:[-1,2.44,.14,1],balloons:[-1.08,1.5,2.5,1],pinwheel:[.96,2.44,.14,1],rocketL:[-1.36,1.18,1.18,1],rocketR:[1.36,1.18,1.18,1]},xp=Object.keys(Mg),av=(n,e)=>{let t=new Map,i=[],s=[],r=[],o=[];for(let l=0;l<n.idx.length;l+=3){let a=[n.idx[l],n.idx[l+1],n.idx[l+2]];if(a.every(u=>e(n.pos[u*3],n.pos[u*3+1],n.pos[u*3+2])))for(let u of a){let g=t.get(u);g===void 0&&(g=i.length/3,t.set(u,g),i.push(...n.pos.slice(u*3,u*3+3)),s.push(...n.nrm.slice(u*4,u*4+4)),r.push(...n.col.slice(u*4,u*4+4))),o.push(g)}}return{pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}};function ma(n,e,t,i=1e9){let{pos:s,idx:r}=n,[o,l,a]=e,[u,g,m]=t,d=i,x=-1;for(let R=0;R<r.length;R+=3){let v=r[R]*3,f=r[R+1]*3,y=r[R+2]*3,T=s[f]-s[v],I=s[f+1]-s[v+1],L=s[f+2]-s[v+2],V=s[y]-s[v],U=s[y+1]-s[v+1],X=s[y+2]-s[v+2],B=g*X-m*U,H=m*V-u*X,C=u*U-g*V,Y=T*B+I*H+L*C;if(vp(Y)<1e-12)continue;let z=o-s[v],F=l-s[v+1],Z=a-s[v+2],ce=(z*B+F*H+Z*C)/Y;if(ce<0||ce>1)continue;let j=F*L-Z*I,$=Z*T-z*L,pe=z*I-F*T,xe=(u*j+g*$+m*pe)/Y;if(xe<0||ce+xe>1)continue;let Re=(V*j+U*$+X*pe)/Y;Re>1e-4&&Re<d&&(d=Re,x=R)}if(x<0)return null;let[_,E,p]=[r[x]*3,r[x+1]*3,r[x+2]*3],h=[0,1,2].map(R=>s[E+R]-s[_+R]),b=[0,1,2].map(R=>s[p+R]-s[_+R]),M=[h[1]*b[2]-h[2]*b[1],h[2]*b[0]-h[0]*b[2],h[0]*b[1]-h[1]*b[0]],w=rv(...M)||1;return{p:[o+u*d,l+g*d,a+m*d],n:M.map(R=>R/w),d}}var lv=(n,e)=>{let t=0,i=0;for(let{m}of n)t+=m.pos.length/3,i+=m.idx.length;let s=new Float32Array(t*3),r=new Int8Array(t*4),o=new Uint8Array(t*4),l=new Uint16Array(i),a=new he,u=0,g=0;for(let{m,at:d,q:x,size:_}of n){let E=m.pos.length/3;for(let p=0;p<E;p++)a.fromArray(m.pos,p*3).multiplyScalar(_).applyQuaternion(x).add(d).toArray(s,(u+p)*3),a.set(m.nrm[p*4],m.nrm[p*4+1],m.nrm[p*4+2]).applyQuaternion(x),r[(u+p)*4]=a.x,r[(u+p)*4+1]=a.y,r[(u+p)*4+2]=a.z,r[(u+p)*4+3]=m.nrm[p*4+3];o.set(m.col,u*4);for(let p=0;p<m.idx.length;p++)l[g+p]=m.idx[p]+u;u+=E,g+=m.idx.length}return e({pos:s,nrm:r,col:o,idx:l})},jy=null,Qy=new he(0,0,1),ev=new he(0,1,0);function OE(n,e,t){jy||=[-.72,-.24,.24].map(r=>{let o=av(n.toyGarland,(a,u,g)=>vp(a-r)<.235&&g>2.62),l=o.pos.slice();for(let a=0;a<l.length;a+=3)l[a]-=r,l[a+1]-=1.33+.05*ys((r+.72)/.48*2),l[a+2]-=2.745;return{...o,pos:l}});let i=[],s=(r,o)=>{let l=ma(e,r,o);if(!l)return;let a=i.length,u=new he(...l.n);u.dot(new he(...o))>0&&u.negate(),i.push({m:jy[a%3],at:new he(...l.p),q:new $n().setFromUnitVectors(Qy,u).multiply(new $n().setFromAxisAngle(Qy,a*1.3)),size:t.size||1})};(t.side||[]).forEach((r,o)=>{for(let l of[-1,1])s([l*4,t.y+(t.wave??.05)*ys(o*2.2+l),r],[-l,0,0])});for(let[r,o]of t.back||[])s([r,o,6],[0,0,-1]);for(let[r,o]of t.top||[])s([r,6,o],[0,-1,0]);return lv(i,Nt)}function _p(n,e,{low:t=.9,n:i=42,keep:s=[],size:r=1}){let{pos:o,idx:l}=e,a=[],u=0,g=7,m=()=>(g=g*16807%2147483647)/2147483647,d=[],x=new he,_=new he,E=new he,p=new he,h=new he,b=new he;for(let M=0;M<l.length;M+=3)p.fromArray(o,l[M]*3),h.fromArray(o,l[M+1]*3),b.fromArray(o,l[M+2]*3),u+=_.subVectors(h,p).cross(E.subVectors(b,p)).length(),a.push(u);for(let M=0;M<i*9&&d.length<i;M++){let w=m()*u,R=0,v=a.length-1;for(;R<v;){let L=R+v>>1;a[L]<w?R=L+1:v=L}let f=R*3;p.fromArray(o,l[f]*3),h.fromArray(o,l[f+1]*3),b.fromArray(o,l[f+2]*3);let y=m(),T=m();y+T>1&&(y=1-y,T=1-T),_.subVectors(h,p),E.subVectors(b,p);let I=_.clone().cross(E).normalize();x.copy(p).addScaledVector(_,y).addScaledVector(E,T),!(x.y<t||I.y<-.25||s.some(([L,V,U,X=.62])=>rv(x.x-L,(x.y-V)*.5,x.z-U)<X)||d.some(L=>L.at.distanceToSquared(x)<.2*r*r))&&(ma(e,[x.x+I.x*.02,x.y+I.y*.02,x.z+I.z*.02],[I.x,I.y,I.z],2.4)||d.push({m:n.woolTuft,at:x.clone(),q:new $n().setFromUnitVectors(ev,I).multiply(new $n().setFromAxisAngle(ev,m()*6)),size:r*(.62+m()*.42)}))}return lv(d,Nt)}var kE=[.62,2.39,-.455],tv=[-.595,.595],nv=new Ji(0,0,0,"YXZ"),iv=new $n;function zE(n,[e,t,i]){let s=i.size||1,r=i.turn||0,o=i.side||0,l=i.tip||0,a=[],u=[],g=new he,m=(f,y,T)=>iv.setFromEuler(nv.set(f,y,T,"YXZ")),d=(f,y)=>{let T;if(o){let I=i.y-y*oh(l)-f*ys(l),L=t+f*oh(l)-y*ys(l),V=ma(n,[o*9,I,L],[-o,0,0]);T=V&&V.p[0]*o>0?[V.p[0],I,L]:null}else{let I=e+ys(r)*f+oh(r)*y,L=t+oh(r)*f-ys(r)*y,V=ma(n,[I,9,L],[0,-1,0]);T=V?[I,V.p[1],L]:null}return T&&{l:f,a:y,q:T,up:o?T[0]*o:T[1]}};for(let f of tv)for(let y of[-.24,0,.24])for(let T of[-.1,0,.1]){let I=d((f+T)*s,y*s);I&&a.push(I)}for(let f=-1.44;f<1.46;f+=.12)for(let y of[-.18,0,.18]){let T=d(f*s,y*s*(vp(f)>1.1?.5:1)),I=(f+.095)/1.6;T&&u.push({q:T.q,u:(.155-(I<0?.17:.06)*I*I)*s})}let x=f=>yp(-9,...a.filter(f).map(y=>y.up)),_=x(f=>f.l<0),E=x(f=>f.l>0),p=tv[1]*2*s,h=!i.flat&&_>-9&&E>-9?(_-E)/p:0,b=o&&!i.flat&&a.length?(x(f=>f.a<-.1*s)-x(f=>f.a>.1*s))/(.48*s):0;o?m(l,-Math.atan(h)*o,o*(-ov/2+BE(Math.atan(b),.6))):m(Math.atan(h),r,0);let M=nv.clone(),w=new he(0,1,0).applyQuaternion(iv),R=new he(e,o?i.y:0,t),v=-1e9;for(let{q:f,u:y=0}of[...a,...u])v=yp(v,g.set(...f).sub(R).dot(w)-y);return R.addScaledVector(w,v-.025+(i.out||0)),{at:[R.x,R.y,R.z],tip:M.x,turn:M.y,roll:M.z,size:s}}var BE=(n,e)=>yp(-e,sv(e,n));function cv(n,e,t){let i=ot({lump:.4,freq:.7,round:!0}),s={},r=(y,T,I)=>{let L=new dt(y,i);return I&&L.position.set(...I),L.frustumCulled=!1,T.add(L),L},o=(y,T,I)=>r(n.get(y),T,I);for(let y of xp){let T=new mt,I=new mt;T.rotation.order="YXZ",T.add(I),I.visible=!1,s[y]={seat:T,g:I,t:9}}let l=(y,T,I)=>r(I||n.get(y),s[T].g,Mg[T].slice(0,3).map(L=>-L)),a=[l("toySurf","surf"),r(n.get("toyBoard"),s.surf.g,kE.map(y=>-y))];l("toyDuck","duck"),l("toyTeddy","teddy"),l("toyHorns","horns"),l("toyPuss","cat"),l("toySunnies","sunnies");let u=l("toyGarland","flowers"),g=u.geometry,m=s.dog.g,d=o("pup",m),x=o("pupHead",m,[0,.78,-.06]),_=o("pupTail",m,[0,.2,.33]),E=s.flag.g,p=s.balloons.g;o("toyFlag",E),o("balloons",p);let h=s.pinwheel.g;o("pinStick",h);let b=o("pinWheel",h,[0,.9,.07]),M=["rocketL","rocketR"].map((y,T)=>(l("",y,Nt(av(e.toyRockets,I=>T?I>0:I<0))),o("flame",s[y].g,[0,0,.92]))),w=y=>y==="rockets"?[s.rocketL,s.rocketR]:[s[y]],R=new Map,v=y=>{let T=y.c.toys,I={};for(let L of xp){if(L==="flowers"){I[L]=y.id==="ute"?{to:t[1],at:[0,0,0],geo:g}:T.flowers?{to:y.seatFor(T.flowers.on,1),at:[0,0,0],geo:OE(e,y.surface(T.flowers.on),T.flowers)}:null;continue}let V=y.id==="ute"?Mg[L]:L==="rocketL"&&T.rockets?[T.rockets[0]&&-T.rockets[0],...T.rockets.slice(1)]:L==="rocketR"?T.rockets:T[L];if(!V){I[L]=null;continue}let[U,X,B,H={}]=V;if(y.id==="ute"){I[L]={to:t[H],at:[U,X,B],turn:L==="dog"?-.25:0};continue}if(L==="surf"&&typeof B=="object"){I[L]={to:y.seatFor(B.on,X),...zE(y.surface(B.on),V)};continue}if(U===null){let C=L==="rocketL"?-1:1,Y=ma(y.surface(H.on),[C*6,X,B],[-C,0,0]);U=Y?Y.p[0]-C*.02:C}if(X===null){let C=ma(y.surface(H.on),[U,9,B],[0,-1,0]);X=C?C.p[1]:1}I[L]={to:y.seatFor(H.on,B),at:[U,X,B],...H}}return R.set(y,I),I},f=null;return{all:s,fit(y){if(f===y)return;f=y;let T=R.get(y)||v(y);a.forEach((I,L)=>{I.visible=y.id==="ute"==!L});for(let I of xp){let{seat:L}=s[I],V=T[I];if(!V){L.removeFromParent();continue}V.to.add(L),L.position.set(...V.at),L.rotation.set(V.tip||0,V.turn||0,V.roll||0),L.scale.setScalar(V.size||1),V.geo&&(u.geometry=V.geo)}},show(y){for(let{id:T}of Qs)for(let I of w(T))I.g.visible=y.includes(T)},pop(y){for(let T of w(y))T.g.visible=!0,T.t=0},step(y,T,I,L,V){let U=sv(1,I/9),X=.2+.8*U;for(let B of xp){let H=s[B];H.t>1.2||(H.t+=y,H.g.scale.setScalar(H.t>1.2?1:yp(.01,1-UE(-H.t*6)*oh(H.t*15))))}m.visible&&(x.rotation.set(.1*ys(T*2.3),V*.8,.1*ys(T*1.3)),_.rotation.z=.7*ys(T*13),d.rotation.z=-L*.25,m.position.y=.03*vp(ys(T*9))*U),E.visible&&E.rotation.set(.1*X+.05*ys(T*7),.35*ys(T*6)*X,.07*ys(T*5)-L*.4),p.visible&&p.rotation.set(.32*X+.08*ys(T*2.7),0,.12*ys(T*2.1)-L*.6+.12),h.visible&&(b.rotation.z-=y*(1.2+I*1.1)),s.rocketL.g.visible&&M.forEach((B,H)=>{B.scale.set(1,1,.45+.75*U+.18*ys(T*31+H*2)),B.rotation.z=FE(T*12+H)*1.3%(ov*2)})}}}var{sin:_i,cos:Eg,max:Sp,min:Tg,abs:HE,exp:VE,floor:Ag,PI:vs}=Math,ga=(n,e)=>1-VE(-n*e),Lc=(n,e,t)=>n+(e-n)*t,Rg=(n,e,t)=>n<e?e:n>t?t:n,bp=n=>(n=Rg(n,0,1),n*n*(3-2*n)),WE=n=>"car"+n[0].toUpperCase()+n.slice(1);function GE(n,e,t){let{pos:i,nrm:s,col:r,idx:o}=n,l=[],a=[],u=[],g=[],m=new Map,d=E=>(i[E*3+2]-e)*t,x=E=>{let p=m.get(E);if(p===void 0){p=l.length/3,m.set(E,p),l.push(i[E*3],i[E*3+1],i[E*3+2]);for(let h=0;h<4;h++)a.push(s[E*4+h]),u.push(r[E*4+h])}return p},_=(E,p)=>{let h=E<p?`${E},${p}`:`${p},${E}`,b=m.get(h);if(b===void 0){let M=d(E)/(d(E)-d(p));b=l.length/3,m.set(h,b);for(let w=0;w<3;w++)l.push(Lc(i[E*3+w],i[p*3+w],M));for(let w=0;w<4;w++)a.push(Math.round(Lc(s[E*4+w],s[p*4+w],M))),u.push(Math.round(Lc(r[E*4+w],r[p*4+w],M)))}return b};for(let E=0;E<o.length;E+=3){let p=[o[E],o[E+1],o[E+2]],h=[];for(let b=0;b<3;b++){let M=p[b],w=p[(b+1)%3];d(M)>=0&&h.push(x(M)),d(M)>=0!=d(w)>=0&&h.push(_(M,w))}for(let b=2;b<h.length;b++)g.push(h[0],h[b-1],h[b])}return Nt({pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(u),idx:l.length/3>65535?new Uint32Array(g):new Uint16Array(g)})}function fv({kit:n,M:e,ute:t,scene:i,fetchFile:s}){let r=ot({lump:.45,freq:.36,round:!0}),o=ot({lump:.4,freq:.7,round:!0}),l={},a={},u=(E,p,h=o,b)=>{let M=new dt(n.get(E,b),h);return M.frustumCulled=!1,p.add(M),M},g=(E,p)=>{let h=new mt;return p&&h.position.set(...p),E.add(h),h},m=new di(2,2,5,5);m.rotateX(-vs/2);{let E=m.attributes.uv;for(let p=0;p<E.count;p++)E.setY(p,1-E.getY(p))}let d=new dt(m,kn(null,.66));d.renderOrder=-3,d.material.depthTest=!1,d.frustumCulled=!1,d.visible=!1,d.position.y=.055,i.add(d);function x(E,p){let h=gc(E),b=WE(E),M=g(t);M.visible=!1;let w=(h.cut===void 0?[0]:[0,1]).map(()=>{let H=g(M);return{g:H,shell:g(H)}}),R=w[w.length-1],v=H=>h.cut===void 0||H<h.cut?w[0]:R,f=h.walks||h.float!==void 0?g(w[0].shell):w[0].shell,y=u(b,f,r),T=(h.wheels||[]).map(([H,C,Y,z,F,Z,ce])=>{let j=v(C),$=g(j.g,[H,Y,C]),pe=u(F,$,o,ce?{hub:h.rims||null}:void 0),xe=Y/(F==="wheel"?.52:.5);return pe.scale.set(xe*z,xe,xe),{hub:$,w:pe,x:H,y:Y,z:C,r:Y,up:0,steers:Z}}),I=null,L={id:E,c:h,root:M,halves:w,wheels:T,body:f,mate:h.mate,driver:h.driver,mateIn:h.walks||h.float!==void 0?f:v(h.mate[2]).shell,driverIn:h.walks||h.float!==void 0?f:v(h.driver[2]).shell,shadow:p,move:()=>!1,fleece:null,head:null,perch:null,front:0,back:0,seatFor:(H,C)=>H==="head"?L.head:h.walks||h.float!==void 0?f:v(C).shell,surface:H=>e[H==="head"?b+"Head":b],part(H){if(!(h.cut===void 0||H===!y.visible)&&(y.visible=!H,H&&!I&&(I=[-1,1].map((C,Y)=>{let z=w[Y].shell,F=new dt(GE(e[b],h.cut,C),r),Z=u(b+"Cut",z,o);return F.frustumCulled=!1,z.add(F),Z.position.z=h.cut+C*.059,[F,Z]})),I))for(let C of I)for(let Y of C)Y.visible=H}};hv[E]&&(L.move=hv[E]({car:L,c:h,own:b,add:u,group:g,fine:o,skin:r,kit:n,body:f,root:M}));let{pos:V}=e[b],[U,X,B]=h.perch;L.perch=[U,X??(ma(e[b],[U,9,B],[0,-1,0])||{p:[0,1.4]}).p[1],B];for(let H=2;H<V.length;H+=3)L.front=Sp(L.front,-V[H]),L.back=Sp(L.back,V[H]);return L.fleece=new dt(_p(e,e[b],{low:.95,keep:[h.mate,[h.driver[0],h.driver[1]+.6,h.driver[2]]]}),o),L.fleece.frustumCulled=!1,L.fleece.visible=!1,f.add(L.fleece),L}function _(E){return l[E]?Promise.resolve(l[E]):a[E]||=s(`rides/${E}.bin`).then(p=>{for(let[b,M]of Object.entries(uc(p)))e[b]||(e[b]=M);let h=new Ys(new Uint8Array(p,p.byteLength-65536,65536),256,256,sc);return h.magFilter=wi,h.minFilter=cr,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,l[E]=x(E,h)}).catch(p=>{throw delete a[E],p})}return{load:_,made:l,shade:d,dress(E){d.material.uniforms.map.value=E.shadow,d.scale.set(E.c.shade,1,E.c.shade)}}}var wg=({hip:n,front:e,wide:t,back:i,neck:s,tail:r,beat:o,stride:l=.5,brisk:a=1})=>({own:u,add:g,group:m,body:d,car:x})=>{let _=[[-t,e],[t,e],[-t,i],[t,i]].map(([R,v])=>{let f=m(x.halves[0].shell,[R,n,v]);return g(u+"Leg",f),f}),E=m(d,s),p=m(d,r);g(u+"Head",E),g(u+"Tail",p),E.rotation.order="YXZ",x.head=E;let h=0,b=0,M=0,w=0;return(R,v,f)=>{let y=f.brace?0:Tg(1,f.speed/9),T=f.speed>.4&&!f.brace?(1.1+y*1.9)*a:0,I=Ag(h*2),L=f.up>.4&&!f.brace,V=f.fun>0?_i((1.6-f.fun)/1.6*vs):0;h+=T*R,_.forEach((B,H)=>{let C=(h+o[H])*2*vs,Y=f.brace?(H<2?.13:-.13)+.035*_i(v*2.3+H%2*vs):L?H<2?Lc(.8,1.4,f.dive):-.8:V&&H<2&&w?1.1*V+.25*_i(v*14+H*3):T?_i(C)*(.14+l*y):0;B.rotation.x+=(Y-B.rotation.x)*ga(L?9:30,R),B.position.y=n+(L||!T?0:Sp(0,Eg(C))*.16*y)});let U=T?HE(_i(h*2*vs+.6)):0;w=a>1?1:0,d.position.y=U*.12*y+.02*_i(v*2.1)+.3*V*w,d.rotation.set((T?.03*y*_i(h*4*vs):0)+.2*V*w,0,f.brace?.035*_i(v*2.3):.022*y*_i(h*2*vs));let X=.5*_i(v*.7)*Sp(0,_i(v*.23));return b+=((f.look!==null?Rg(f.look,-.8,.8):-f.steer*1.1+X)*(1-f.dive)-b)*ga(4,R),M+=((f.shock?.35:.05*_i(v*1.5)+.07*_i(h*4*vs+1)*y+.42*V*(1-w))-.5*f.dive-M)*ga(9,R),E.rotation.set(M,b,.04*_i(v*1.9)),p.rotation.set(-.35*y-.1*_i(v*2.3),0,.42*_i(v*3.1)*(.5+.5*_i(v*.9))),!!T&&!L&&Ag(h*2)!==I}},qE=[.46,1.46,-.72],XE=[0,1.78,-1.62],YE=[0,-1.42,0],uv=[[.62,.02,.02],[-.1,.36,.3],[-.34,1.72,1.7]],$E=n=>{let e=Rg(n,-1,1),t=e<0?0:1,i=e<0?e+1:e;return uv[t].map((s,r)=>Lc(s,uv[t+1][r],i))},hv={cow:wg({hip:1.16,front:-.66,wide:.38,back:.98,neck:[0,1.66,-.86],tail:[0,1.8,1.36],beat:[0,.5,.55,.05]}),unicorn:wg({hip:1.28,front:-.62,wide:.29,back:.84,neck:[0,1.72,-.72],tail:[0,1.82,1.22],beat:[0,.5,.55,.05],stride:.62,brisk:1.12}),camel:wg({hip:1.36,front:-.66,wide:.3,back:.88,neck:[0,1.74,-.92],tail:[0,1.8,1.18],beat:[0,.5,.08,.58],stride:.46,brisk:.86}),hover({own:n,add:e,group:t,body:i}){let s=[-.6,.6].map(o=>{let l=t(i,[o,1.52,2]);return e(n+"Fan",l),l}),r=0;return(o,l,a)=>(r+=o*(9+a.speed*1.6+(a.fun>0?14:0)),s.forEach((u,g)=>{u.rotation.z=g?r:-r}),!1)},ship({add:n,group:e,body:t}){let i=[-.92,.92].map(s=>{let r=e(t,[s,.7,1.9]);return n("flame",r).scale.setScalar(1.35),r});return(s,r,o)=>{let l=Tg(1,o.speed/9)+(o.fun>0?.8:0);return i.forEach((a,u)=>{a.scale.set(1,1,.45+.75*l+.18*_i(r*31+u*2)),a.rotation.z=Ag(r*12+u)*1.3%(vs*2)}),!1}},digger({c:n,own:e,add:t,group:i,fine:s,root:r,car:o}){let l=i(o.halves[0].shell,qE),a=i(l,XE),u=i(a,YE);t(e+"Boom",l),t(e+"Dipper",a),t(e+"Bucket",u);let g=0,m=0,d=0,x=0,_=0,E=0;o.arm=l,o.bucket=u;let p=26,h=1.32,b=.345,M=2*vs*b+4*h,w=t(e+"Pad",r).geometry;r.children.pop();let R=[0,1].map(f=>{let y=new Ni(w,s,p*2);return y.frustumCulled=!1,y.instanceMatrix.setUsage(ka),o.halves[f].g.add(y),y}),v=new lr;return(f,y,T)=>{E+=T.speed*f;let I=Tg(1,T.speed/9),L=T.dive,V=T.fun>0?1-T.fun/1.6:0,U=V?bp(V/.26)*(1-bp((V-.56)/.4)):0,X=V?bp((V-.28)/.3)*(1-bp((V-.86)/.14)):0,B=ga(9,f),H=T.party&&!V?.5+.5*_i(y*6):T.lift||0;g+=(H-g)*ga(5.5,f),m+=((T.swing||0)-m)*ga(5,f);let[C,Y,z]=$E(Lc(g,-1,U)*(1-L));d+=(C+.03*_i(y*1.3)+.02*I*_i(y*9)+.3*L-d)*ga(14,f),x+=(Y+.04*_i(y*1.3+1)+.5*L-x)*ga(14,f),_+=(z+.04*_i(y*1.7)+.95*X-_)*B,l.rotation.set(-d,-T.steer*.35-.42*m,0),a.rotation.x=x,u.rotation.x=-_;let F=[0,0];for(let Z=0;Z<p*2;Z++){let ce=(Z%p/p*M-E)%M;ce<0&&(ce+=M);let j,$,pe;if(ce<2*h)j=2*b,$=h-ce,pe=0;else if(ce<2*h+vs*b){let Re=(ce-2*h)/b;j=b+b*Eg(Re),$=-h-b*_i(Re),pe=Re}else if(ce<4*h+vs*b)j=0,$=-h+ce-2*h-vs*b,pe=vs;else{let Re=(ce-4*h-vs*b)/b;j=b-b*Eg(Re),$=h+b*_i(Re),pe=vs+Re}let xe=$<n.cut?0:1;v.position.set(Z<p?-.82:.82,j+.075,$),v.rotation.set(pe,0,0),v.updateMatrix(),R[xe].setMatrixAt(F[xe]++,v.matrix)}return R.forEach((Z,ce)=>{Z.count=F[ce],Z.instanceMatrix.needsUpdate=!0}),!1}}};var{sin:ss,cos:dv,max:pv,min:JE,abs:mv,exp:ZE,PI:xl}=Math,ah=(n=0,e=0,t=0)=>new he(n,e,t),lh=(n,e)=>1-ZE(-n*e),ch=(n,e,t)=>n+(e-n)*t,Cg=.55,uh={mate:[0,2.76,.86],driver:[0,2.66,-.22]},KE=[[-1,-.9],[1,-.9],[-1,2],[1,2]],jE=[0,.5,.55,.05];function gv(n){let e=new mt,t=new mt,i=new mt,s=new mt,r=[ah(),ah(),ah(),ah()],o=ot({lump:.5,freq:.2,round:!0}),l=ot({lump:.4,freq:.6,round:!0}),a=(h,b,M)=>{let w=new dt(n.get(h),b);return w.frustumCulled=!1,M.add(w),w};e.add(t,s),t.scale.setScalar(Cg),t.add(i),a("rideBody",o,i),a("dinoNeck",ot({lump:.5,freq:.2,round:!0,neck:r}),i);let u=new mt;u.rotation.order="YXZ",i.add(u),a("dinoHead",l,u);let g=a("dinoJaw",l,u);g.position.y=-.08;let m=KE.map(([h,b])=>{let M=new mt;return M.position.set(h,3,b),a("rideLeg",o,M),t.add(M),M}),d=a("saddle",ot({lump:.4,freq:.5,round:!0}),s),x=ah(0,8.3,-4.9),_=0,E=0,p=0;return e.visible=!1,{root:e,deck:s,head:u,hide(h){let b=h.rideBody,M=h.saddle,w=b.pos.length/3;return{pos:new Float32Array([...b.pos.map(R=>R*Cg),...M.pos]),idx:new Uint32Array([...b.idx,...[...M.idx].map(R=>R+w)])}},colour(h){d.geometry=n.get("saddle",{blanket:h})},step(h,b,{speed:M,steer:w,up:R,brace:v,shock:f,party:y,look:T,dive:I=0,low:L=!1}){let V=v?0:JE(1,M/9),U=M>.4&&!v?.9+V*1.75:0,X=Math.floor(_*2);_+=U*h;let B=.12+.46*V,H=R>.4&&!v;m.forEach((ce,j)=>{let $=(_+jE[j])*2*xl,pe=v?(j<2?.1:-.1)+.03*ss(b*2.3+j%2*xl):H?j<2?ch(.75,1.5,I):-.75:U?ss($)*B:0;ce.rotation.x+=(pe-ce.rotation.x)*lh(H?9:30,h),ce.position.y=3+(H||!U?0:pv(0,dv($))*.42*V)});let C=U?mv(ss(_*2*xl+.6)):0,Y=C*.34*V+.05*ss(b*2.1);i.position.y=Y,i.rotation.set(U?.035*V*ss(_*4*xl):0,0,.03*V*ss(_*2*xl)),s.position.y=Y*Cg,s.rotation.set(i.rotation.x*.8,0,i.rotation.z*.8);let z=.55*ss(b*.7)*pv(0,ss(b*.23)),F=T!==null?T:-w*1.5+z;p+=(F-p)*lh(4,h),x.x+=(-ss(p)*2.6-x.x)*lh(5,h),x.y+=((f?9:(L?6.6:8.3)+.35*ss(_*4*xl)*V+.15*ss(b*1.4))-x.y)*lh(8,h),x.z=ch(L?-5.3:-4.9,-4.2,mv(ss(p))),I&&(x.x*=1-I,x.y=ch(x.y,3.7,I),x.z=ch(x.z,-7.2,I),p*=1-I),u.position.copy(x);let Z=f?.35:-.12+.1*ss(_*4*xl+1)*V;return u.rotation.set(Z,p*.9,.06*ss(b*1.9)),E+=((f||y?.55+.2*ss(b*14):.1+.05*ss(b*2.4))-E)*lh(14,h),g.rotation.x=-E,r[0].set(0,3.55,.1),r[3].copy(x),r[2].set(x.x+ss(p)*1.9,x.y+.7*(1-I),x.z+dv(p)*2.2),r[1].set(x.x*.12,ch(L?5.9:6.6,3.7,I),-2.7),U&&!H&&Math.floor(_*2)!==X}}}var{sin:Kn,cos:ya,max:ji,min:Do,abs:ki,exp:yv,sign:Dc,hypot:Ig,atan2:Nc,random:Pg,floor:xv,PI:xr}=Math,hh=(n=0,e=0,t=0)=>new he(n,e,t),rs=(n,e,t)=>n<e?e:n>t?t:n,Bs=(n,e)=>1-yv(-n*e),wp=(n,e,t)=>n+(e-n)*t,yl=n=>(n=rs(n,0,1),n*n*(3-2*n)),xa={hip:[.27,.6,.04],arm:[.36,1.02,-.2],tail:[0,.72,.3],neck:[0,1.22,-.06],jaw:[0,.2,-.14]},Mp=1.12;function QE(n){let e=ot({lump:.4,freq:.6,round:!0}),t=new mt,i=new mt,s=(v,f)=>{let y=new mt;return y.position.set(...v),f.add(y),y},r=(v,f,y)=>{let T=new dt(n.get(v),e);return T.frustumCulled=!1,y&&(T.scale.x=-1),f.add(T),T};t.scale.setScalar(Mp),t.add(i),r("babyBody",i);let o=s(xa.tail,i),l=s(xa.neck,i),a=s(xa.jaw,l);r("babyTail",o),r("babyHead",l),r("babyJaw",a);let u=r("babyLids",l);o.rotation.order=l.rotation.order="YXZ";let g=r("eggTop",l);g.scale.setScalar(.66),g.position.set(.04,.34,.1),g.rotation.set(-.12,.4,-.1);let m=(v,[f,y,T],I)=>[-1,1].map(L=>{let V=s([L*f,y,T],I);return r(v,V,L<0),V}),d=m("babyLeg",xa.hip,t),x=m("babyArm",xa.arm,i),_=0,E=0,p=0,h=2,b=0,M=0,w=0,R=hh();return{root:t,head:l,cap:g,mouth:R,skin:e,land(v=1){p=v},step(v,f,{speed:y,up:T,rise:I=0,trick:L=0,kind:V=0,swim:U=0,want:X=0,look:B=[0,0],glad:H=!1,steer:C=0}){let Y=Do(1,y/7),z=T>.12&&!U,F=U?2:y>.4?1.7+Y*2:0,Z=xv(_*2);_+=F*v;let ce=_*2*xr,j=1-Y;p*=yv(-6*v);let $=p*ya(p*9)*.22+(z?-rs(I*.02,-.1,.12):0)-.02*Kn(f*2.6)*j,pe=z||U?0:ki(Kn(ce))*.13*Y+(H?ki(Kn(f*8))*.2:0);t.scale.set(Mp*(1+$*.55),Mp*(1-$),Mp*(1+$*.55)),i.position.y=pe;let xe=z?-.1:-.2*Y;return i.rotation.set(wp(xe,.5,U),0,.07*Kn(ce)*Y-C*.16+(H?.1*Kn(f*8):0)),d.forEach((Re,k)=>{let re=ce+k*xr,fe=U?Kn(re)*.7+.5:z?k?.7:-.5:F?Kn(re)*.95*Y:0;Re.rotation.x+=(fe-Re.rotation.x)*Bs(z?12:40,v),Re.position.y=xa.hip[1]+(z||U||!F?pe*.8:ji(0,ya(re))*.2*Y),Re.position.z=xa.hip[2]+(z?0:.03)}),x.forEach((Re,k)=>{let re=k?1:-1,fe=H?2.5+.35*Kn(f*13+k):z?1.9:0,ue=fe||(U?1+.7*Kn(ce+k*xr):.35+.45*Kn(ce+k*xr)*Y+.08*Kn(f*2.2+k));Re.rotation.x+=(ue-Re.rotation.x)*Bs(16,v),Re.rotation.z+=((fe?re*.55:re*.22)-Re.rotation.z)*Bs(12,v)}),w+=(H?9:2.6+5*Y)*v,o.rotation.set(-.1+(z?-.35:0)+.1*Kn(ce*2)*Y,(.22+.16*Y+(H?.3:0))*Kn(w)+C*.35,0),b+=(rs(B[0],-1.1,1.1)-b)*Bs(7,v),M+=(rs(B[1],-.5,.6)-M)*Bs(7,v),l.position.y=xa.neck[1]+pe*.12,l.rotation.set(-i.rotation.x*.85+M+.06*Kn(ce*2+.8)*Y+(H?.16:0),b-C*.2,.09*Kn(f*1.7)*j-i.rotation.z*.7),E+=(ji(X,H?.55:.07+.05*Kn(f*2.4))-E)*Bs(22,v),a.rotation.x=-E,(h-=v)<0&&(h=1.6+Pg()*3.2),u.visible=h<.12,i.updateWorldMatrix(!0,!0),R.set(0,.22,-.62).applyMatrix4(l.matrixWorld),!z&&!U&&!!F&&xv(_*2)!==Z}}}function vv(n,{G:e,ute:t,scene:i,shade:s,camera:r,coins:o,coinX:l,coinS:a,ours:u,ahead:g,roadX:m,roadSlope:d,gap:x,fork:_,act:E,sound:p,level:h,rivers:b,FOLLOW:M,END:w}){let R=QE(n),{root:v}=R,f=(k,re=i)=>{let fe=new dt(n.get(k),R.skin);return fe.frustumCulled=!1,fe.visible=!1,re.add(fe),fe},y=new mt,T=new mt;i.add(y),y.add(T),T.add(v),y.visible=!1;let I=f("eggWhole"),L=[f("eggTop"),f("eggBottom")].map(k=>({m:k,t:9,v:hh(),r:hh()})),V=hh(),U=hh(),X=12,B=1.5,H=12,C={on:!1,player:!1,idle:99,x:0,y:0,press:0,run:6,o:-3,vs:0,vo:0,h:0,vh:0,yaw:0,kind:0,air:0,long:.85,twist:0,eat:0,hatch:-1,capT:0,swim:0,wet:!1,happy:0,side:-1,target:null,leapt:null,squeak:0,ride:0,mouth:R.mouth,root:y,tot:R,egg:I,fresh(k,re){Object.assign(C,{on:k,idle:C.player?0:99,vs:0,vo:0,h:re?13:0,vh:re?-1:0,yaw:0,twist:0,eat:0,swim:0,wet:!1,happy:re?1.6:0,side:-1,run:e.run+5.5,o:e.mode==="title"?0:-3.2,target:null,leapt:null,ride:0,hatch:k&&!re&&e.mode!=="title"?0:-1,press:0,air:re?.01:0,long:1.2,kind:0}),R.cap.visible=C.hatch>=0,C.capT=0;for(let fe of L)fe.t=9;I.visible=!1,y.visible=k&&C.hatch<0,s.visible=!1},join(){C.on||e.stage!=="go"||(C.fresh(!0,!1),C.side=e.o>0?-1:1,C.run=e.run+7*e.f,C.o=rs(e.o+C.side*3.4,-6,6),C.hatch=-.55,p.whee())},takes(k,re,fe,ue){if(!C.on||C.hatch>=0||C.leapt||e.stage!=="go")return!1;let be=re-y.position.x,Ee=fe-(e.s+C.run-e.run);return k.kind==="loon"?ki(be)<1.9&&ki(Ee)<1.9&&C.h>.35&&k.low:k.kind!=="high"&&ki(be)<1.5&&ki(Ee)<1.5&&C.h<ue+.6},ate(){C.eat=.22,C.happy=ji(C.happy,0),p.nibble()},hop(k=1){if(C.on){if(C.hatch>=0){C.hatch=ji(C.hatch,.9);return}C.squeak<=0&&(p.squeak(C.kind),C.squeak=.16),C.h<.05||C.swim>.5?(C.vh=7.4*k,C.h=ji(C.h,.01),C.air=.001,C.long=2*C.vh/17,C.kind=(C.kind+1)%4,C.swim>.5&&E.drops(V.copy(y.position).setY(.2),9,2.6),C.capT>1.5&&R.cap.visible&&$()):C.twist<=0&&(C.twist=.5),C.eat=ji(C.eat,.2)}},step(k,re){if(!C.on)return;let fe=e.mode!=="title",ue=e.back?-1:1,be=(C.run-e.run)*e.f,Ee=C.o-e.o;for(C.squeak-=k,C.idle+=k,(ki(C.x)>.25||ki(C.y)>.25||C.press)&&(C.idle=0);C.press>0;)C.press--,C.hop();for(let oe of L)pe(oe,k);if((C.hatch>=0||C.hatch<-.01&&C.hatch>-.9)&&(xe(k,re,be),C.hatch>=0||I.visible))return;let We=C.player&&C.idle<H,et=e.stage==="chest"||e.stage==="open"||e.stage==="end",De=h().cutting,Ke=e.stage==="shop",ke=0,Ae=0,je=e.stage!=="go"||De;if(We&&fe&&!et&&!De?(ke=C.x*ue,Ae=-C.y*ue*e.f):fe&&!je&&([ke,Ae]=Y(be)),!fe){z(k,re,0,e.speed);return}if(C.leapt||e.stage==="leap"||e.stage==="gone"){Re(k,re);return}if(et||De||Ke){let oe=et?j:Ke?[9.5,5.4]:[8.4,-2.6],de=oe[1]+(We&&et?C.x*.8:0),ze=de-C.o,$e=oe[0]-be,ve=Ig(ze,$e),Ce=Do(7,ve*4);C.vs+=((ve>.05?$e/ve*Ce*e.f:0)-C.vs)*Bs(10,k),C.vo+=((ve>.05?ze/ve*Ce:0)-C.vo)*Bs(10,k),C.run+=C.vs*k,C.o+=C.vo*k,z(k,re,C.vo,C.vs);return}let Ze=e.f*e.speed*(e.turn>0?ya(e.spin)*e.f:1),Tt=Do(X,(w-3.4-e.run)*e.f>0&&e.f>0?ji(B,w-3.6-e.run):X),Lt=e.tall,c=Lt?13:7.6,qt=Ze+Ae*7*e.f,vt=ke*8.4,Mt=be,ye=rs(Mt,B,Tt)-Mt;ye&&(qt=Ze+e.f*rs(ye*5,-14,16)+(Dc(ye)===Dc(Ae)?Ae*3*e.f:0));let Ie=ji(3.4,r.aspect*.4245*(ji(Mt,0)+8.6)-1.5),we=M*e.o,ge=ji(-Do(7,h().edge(-1,C.run)+.4),e.peek>.3?-9:we-Ie),D=Do(Do(7,h().edge(1,C.run)+.4),e.peek>.3?9:we+Ie),P=Lt?2.5:2.1,O=Mt<c&&Mt>-e.reach[1]-.8;if(O&&ki(Ee)<P){let oe=ki(ke)>.3?Dc(ke):Ee?Dc(Ee):C.side;(oe>0?D-e.o<P+.1:e.o-ge<P+.1)&&(oe=-oe),oe*Ee<0&&Mt<e.reach[0]+.8?(qt=Ze+e.f*9,vt=-oe*ji(0,1.9-ki(Ee))*6):vt=oe*ji(ki(vt),6.5+(e.vo*oe>0?ki(e.vo):0))}C.o<ge?vt=ji(vt,Do(9,(ge-C.o)*5)):C.o>D?vt=Do(vt,ji(-9,(D-C.o)*5)):vt=rs(vt,(ge-C.o)*6,(D-C.o)*6),O&&ki(Ee)<P&&(C.o<=ge+.2||C.o>=D-.2)&&(qt=Ze+e.f*9),C.vs+=(qt-C.vs)*Bs(9,k),C.vo+=(vt-C.vo)*Bs(11,k),C.run+=C.vs*k,C.o+=C.vo*k,ki(Ee)>1&&(C.side=Dc(Ee));{let oe=(C.run-e.run)*e.f,de=C.o-e.o;if(oe>-e.reach[1]&&oe<e.reach[0]&&ki(de)<1.65)if(C.o>D-.3&&de>0||C.o<ge+.3&&de<0)C.run+=e.f*(e.reach[0]-oe)*Bs(12,k);else{let ze=Dc(de||C.side)*1.65-de;C.o+=ki(ze)<.5?ze:ze*Bs(16,k)}}z(k,re,C.vo,C.vs)},showAll(k){y.visible=I.visible=s.visible=R.cap.visible=k;for(let re of L)re.m.visible=k}},Y=k=>{let re=null,fe=1e9;for(let Ee of o){if(Ee.gone||Ee.fly>=0||Ee.pay>=0||Ee.drop<1||!u(Ee)||Ee.kind==="high"||Ee.kind==="loon"&&!Ee.low)continue;let We=g(Ee)-k;if(We<-.5||We>26)continue;let et=We+(Ee.baby?0:9)+ki(Ee.o-C.o)*.7;et<fe&&(fe=et,re=Ee)}re&&re.kind==="loon"&&g(re)-k<2.6&&C.h<.05&&ki(re.o-C.o)<1.6?C.hop():C.h<.05&&e.time>(C.again||0)&&(C.again&&C.hop(.85),C.again=e.time+5+Pg()*6);let ue=re?re.o:e.o+C.side*3.4,be=5.2+1.6*Kn(e.time*.6);return[rs((ue-C.o)*.7,-.85,.85),rs((be-k)*.4,-.8,.8)*1]};function z(k,re,fe,ue){let be=e.s+C.run-e.run,Ee=e.mode!=="title",We=Ee&&b(e).some(ge=>ki(C.run-ge.at)<4.6),et=e.stage!=="go"&&Ee;Ee||(C.run=e.run+ce[0],C.o=ce[1]),We!==C.wet&&(C.wet=We,p.splash(),E.drops(V.copy(y.position).setY(.2),12,3));let De=We&&C.h<.3?1:0;if(C.swim+=(De-C.swim)*Bs(10,k),We&&(C.drip=(C.drip||0)-k)<0&&(C.drip=.06,E.drops(V.set(y.position.x+(Pg()-.5)*.9,.12,y.position.z+.4),1,1.4,!0)),(C.h>0||C.vh>0)&&(C.vh-=17*k,C.h+=C.vh*k,C.air+=k,C.h<=0)){let ge=-C.vh;C.h=C.vh=0,C.air=0,R.land(Do(1,ge/7)),We?(E.drops(V.copy(y.position).setY(.2),10,2.8),p.splash()):(p.pat(),E.puffs(V.copy(y.position),3))}let Ke=m(be)+C.o,ke=d(be),Ae=Ig(ue,fe),je=Ee&&(e.party>0||C.happy>0||C.ride>.9)&&C.h<.05;C.happy-=k,C.eat-=k,C.twist=ji(0,C.twist-k),R.cap.visible&&(C.capT+=k);let Ze=Ee?Ae>1.2?Nc(-(ke*ue+fe),ue):et||e.speed<.5?Nc(-(r.position.x-Ke),-(r.position.z+be)):C.yaw:.12*Kn(re*.8);C.yaw+=Nc(Kn(Ze-C.yaw),ya(Ze-C.yaw))*Bs(Ae>1.2?12:6,k);let Tt=C.air>0?rs(C.air/C.long,0,1):0,Lt=C.kind===1&&Tt?-2*xr*yl((Tt-.1)/.8):0,c=(C.kind===2&&Tt?2*xr*yl((Tt-.05)/.85):0)+(C.twist>0?2*xr*yl(1-C.twist/.5):0);y.position.set(Ke,C.h-.72*C.swim+.07*C.swim*Kn(re*5),-be),y.rotation.set(0,C.yaw+c,0),T.position.y=.95*(1-ya(Lt)),T.position.z=-.95*Kn(Lt),T.rotation.x=Lt,y.visible=!0;let qt=e.fly&&e.fly.on?1:0;if(C.ride+=rs(qt-C.ride,-k/.5,k/.35),C.ride>0){U.set(...e.perch).applyMatrix4(t.matrixWorld);let ge=yl(C.ride);y.position.lerp(U,ge),y.position.y+=1.6*Kn(ge*xr),C.h=0}let vt=null,Mt=9;if(Ee&&!et)for(let ge of o){if(ge.gone||ge.fly>=0||!u(ge)||ge.kind==="high")continue;let D=Ig(a(ge)-be,ge.o-C.o);D<Mt&&(a(ge)-be)*e.f>-.5&&(Mt=D,vt=ge)}let ye=.5*Kn(re*.9)*ji(0,Kn(re*.31)),Ie=0;if(vt){U.set(l(vt)-Ke,0,be-a(vt));let ge=Nc(-U.x,-U.z)-C.yaw;ye=Nc(Kn(ge),ya(ge)),Ie=vt.kind==="loon"?.35:0}Ee||(ye=-.75+.2*Kn(re*.7),Ie=.05),R.step(k,re,{speed:Ae,up:C.h,rise:C.vh,swim:C.swim,want:C.eat>0?.62:vt&&Mt<4?.5:0,look:[ye,Ie],glad:je,steer:rs(fe/9,-1,1)*e.f})&&Ee&&p.patter(C.foot=!C.foot);let we=ji(0,C.h);s.visible=C.swim<.4&&C.ride<.3,s.position.set(Ke+F*we,.056,-be+Z*we),s.rotation.y=C.yaw,s.scale.setScalar(rs(1-we*.1,.6,1))}let F=0,Z=0;C.light=k=>{F=-k[0]*.6,Z=-k[2]*.6};let ce=[5.3,-.5],j=[4.6,3.9];function $(){R.cap.visible=!1;let k=L[0];R.cap.getWorldPosition(k.m.position),Object.assign(k,{t:0,k:.74}),k.v.set(C.side*2.4,5.5,-e.speed*e.f*.9),k.r.set(5,2,-4),k.m.rotation.set(0,0,0),k.m.visible=!0}function pe(k,re){if(k.t>2.4){k.m.visible=!1;return}k.t+=re,k.v.y-=15*re,k.m.position.addScaledVector(k.v,re),k.m.position.y<.1&&k.v.y<0&&(k.m.position.y=.1,k.v.set(k.v.x*.6,-k.v.y*.4,k.v.z*.55),k.r.multiplyScalar(.5)),k.m.rotation.x+=k.r.x*re,k.m.rotation.y+=k.r.y*re,k.m.rotation.z+=k.r.z*re,k.m.scale.setScalar(k.k*rs((2.4-k.t)*2.5,.001,1))}function xe(k,re,fe){let ue=C.hatch;C.hatch+=k;let be=C.hatch,Ee=1.12,We=e.speed*e.f;C.run+=(We+rs(5.5-fe,-3,3)*e.f)*k;let et=e.s+C.run-e.run,De=m(et)+C.o,Ke=be<0?40*be*be:0,ke=be>0&&be<.3?.7*Kn(be/.3*xr):0;ue<0&&be>=0&&(p.thud(),E.puffs(V.set(De,0,-et),5)),C.roll=(C.roll||0)-We*k/.9;let Ae=be>.35?.22*Kn(be*38):0;I.visible=!0,I.scale.setScalar(Ee),I.rotation.set(0,d(et)*-1,Ae);let je=.8*Ee;if(I.rotation.x=be<1?C.roll%(2*xr):0,I.position.set(De,Ke+ke+je-je*ya(I.rotation.x),-et-je*Kn(I.rotation.x)),y.visible=!1,s.visible=be>-.1,s.position.set(De,.056,-et),s.scale.setScalar(.72),s.rotation.y=0,be>1.25){I.visible=!1,C.hatch=-1,C.idle=C.player?0:99,C.vs=We,C.happy=1.2,C.vh=7.4,C.h=.1,C.air=.001,C.long=.87,C.kind=0,C.yaw=d(et)*-1;let Ze=L[1];Ze.m.position.set(De,.2,-et),Object.assign(Ze,{t:0,k:Ee}),Ze.v.set(-C.side*1.6,3.2,-We*.7),Ze.r.set(-3,1,3),Ze.m.rotation.set(0,0,0),Ze.m.visible=!0,R.cap.visible=!0,C.capT=0,p.crack(),p.squeak(0),E.burst(V.set(De,1.2,-et),12,5),E.count("hatch")}}function Re(k,re){C.leapt||(C.leapt={t:0,o:C.o,run:C.run});let fe=C.leapt,ue=fe.t;fe.t+=k;let be=rs((fe.t-.05)/.85,0,1);if(ue||p.squeak(2),be>=1){y.visible=s.visible=!1;return}let Ee=wp(fe.run,w-.1,yl(be)),We=wp(fe.o,0,yl(be));C.run=Ee,C.o=We;let et=e.s+Ee-e.run;C.h=0;let De=be<.55?(e.high+4.6)*Kn(be/.55*xr/2):wp(e.high+4.6,e.high+.4,((be-.55)/.45)**2);y.position.set(m(et)+We,De,-et),y.rotation.set(0,Nc(-(0-fe.o),ji(.5,w-fe.run)),0),T.rotation.x=-2*xr*yl((be-.15)/.7),T.position.set(0,.95*(1-ya(T.rotation.x)),-.95*Kn(T.rotation.x)),s.visible=!1,R.step(k,re,{speed:0,up:2,rise:2,want:.6})}return C}var e3=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],vl=(n,e)=>{let t=String(e);n.dataset.n!==t&&(n.dataset.n=t,n.setAttribute("aria-label",t),n.setAttribute("role","img"),n.replaceChildren(...[...t].map(i=>{let s=document.createElement("i"),r=e3[i];return s.className="digit",s.style.backgroundPosition=`${i*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var os=n=>document.getElementById(n),{sin:as,cos:Ep,PI:_l,min:Tp,max:_v,exp:Sv,abs:bv}=Math,Lg=(n,e)=>1-Sv(-n*e),Ap=["hat","hair","top","legs"],t3={hat:Os,hair:xc,top:Qa,legs:yc};function Mv({kit:n,near:e,blob:t,shadowMap:i,ute:s,paint:r,toys:o,onDone:l,onCoins:a,worn:u}){let g=new Pa,m=new es(17,16/9,1,200),d=os("builder"),x=new dt(new di(2,2),new Pi({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:Rt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));x.renderOrder=-10,x.frustumCulled=!1,g.add(x);let _=ot({lump:.4,freq:.7,round:!0}),E=Yu(e,_),p=new dt(n.get("stand"),ot({lump:.4,freq:.4,round:!0}));g.add(E.root,p);let h=new di(1,1);h.rotateX(-_l/2);let b=new dt(h,kn(t,.8));b.position.y=.012,b.renderOrder=-4,p.renderOrder=-8,g.add(b);let M=new ru(3.7,40);M.rotateX(-_l/2);{let fe=M.attributes.position,ue=_o.ute;for(let be=0;be<fe.count;be++)M.attributes.uv.setXY(be,(fe.getX(be)/ue+1)/8,1-(fe.getZ(be)/ue+1)/8)}let w=new dt(M,kn(i,.8));w.renderOrder=-4,g.add(w);let R=new he(0,-1,0),v=new he,f=new $n,y=new he,T={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},I=(fe,ue)=>{let be=document.createElement("div");be.innerHTML=fe;let Ee=be.firstElementChild;return ue.appendChild(Ee),Ee},L=Ap.flatMap((fe,ue)=>[-1,1].map(be=>{let Ee=I(`<button class="arr r${ue} ${be<0?"l":""}" aria-label="${be<0?"previous":"next"} ${fe}"><img src="${d.dataset.arrow}" alt=""></button>`,d);return Ee.onclick=()=>pe(fe,be),Ee}));Ap.forEach((fe,ue)=>{let be=I(`<img class="what r${ue}" src="${d.dataset[fe]}" alt="">`,d);be.onclick=()=>pe(fe,1)});let V=Array.from({length:12},(fe,ue)=>{let be=I('<button class="tile"><i></i><span></span></button>',os("shelf"));return be.onclick=()=>Re(ue),be}),X=["skin","tint","dye"].map(fe=>{let ue=os("pot-"+fe);return ue.onclick=()=>k(fe),ue}).map(fe=>{let ue=fe.querySelector("canvas"),be=ue.getContext("2d"),Ee=new Image,We="#fff",et=()=>{if(!Ee.naturalWidth)return;let[De,Ke]=[ue.width,ue.height];be.globalCompositeOperation="source-over",be.clearRect(0,0,De,Ke),be.drawImage(Ee,0,0,De,Ke),be.globalCompositeOperation="multiply",be.fillStyle=We,be.fillRect(0,0,De,Ke),be.globalCompositeOperation="destination-in",be.drawImage(Ee,0,0,De,Ke)};return Ee.onload=et,Ee.src=ue.dataset.pot,De=>{De!==We&&(We=De,et())}}),B=[0,1,2].map(fe=>{let ue=os("who"+fe);return ue.onclick=()=>{T.who!==fe&&(F(),ce(fe),mr())},ue});os("done").onclick=()=>{F(),Z(),l()},os("buy").onclick=re,os("tabpaint").onclick=()=>H(!1),os("tabtoys").onclick=()=>H(!0);let H=fe=>{T.box!==fe&&(F(),T.box=fe,T.back=!1,mr(),j())},C=fe=>!fe.price||ht.owned.includes(fe.id),Y=fe=>bc.find(ue=>ue.id===fe&&!C(ue)),z=()=>T.who===2?Lr.find(fe=>fe.id===T.ute&&!C(fe)):T.look&&["hat","top","legs"].map(fe=>Y(T.look[fe])).find(Boolean);function F(){if(T.who===2)z()&&(T.ute=ht.ute),ht.ute=T.ute,r.set(T.ute);else if(T.look){for(let fe of["hat","top","legs"])Y(T.look[fe])&&(T.look[fe]=T.before[fe]);ht.looks[T.who]=T.look}}let Z=()=>il();function ce(fe){T.who=fe,T.ute=ht.ute,T.back=!1,fe<2?(T.look={...ht.looks[fe]},T.before={...T.look},E.wear(T.look)):T.look=null,E.root.visible=fe<2,s.visible=fe===2,T.pop=0,d.classList.toggle("car",fe===2),B.forEach((ue,be)=>ue.classList.toggle("on",be===fe)),j()}function j(){let fe=T.who===2?Lr:bc,ue=z(),be=T.who===2&&T.box;if(os("tabpaint").classList.toggle("on",!T.box),os("tabtoys").classList.toggle("on",T.box),V.forEach((Ee,We)=>{if(Ee.classList.toggle("toy",be),Ee.classList.toggle("shut",be&&!ht.won.includes(Qs[We].id)),be){let{id:ke}=Qs[We],Ae=ht.won.includes(ke),je=Ae?We:12;Ee.firstChild.style.backgroundPosition=`${je%7*100/6}% ${Math.floor(je/7)*100}%, center`,Ee.classList.toggle("on",Ae&&u().includes(ke)),Ee.lastChild.textContent="",delete Ee.lastChild.dataset.n,Ee.setAttribute("aria-label",Ae?ke:"a present still to win");return}let et=fe[We],De=We+(T.who===2?12:0),Ke=T.who===2?T.ute===et.id:Ap.every(ke=>ke==="hair"||T.look[ke]===et.wear[ke]);Ee.firstChild.style.backgroundPosition=`${De%6*20}% ${Math.floor(De/6)*100/3}%`,Ee.classList.toggle("on",Ke),C(et)?(Ee.lastChild.textContent="",delete Ee.lastChild.dataset.n):vl(Ee.lastChild,et.price),Ee.setAttribute("aria-label",et.id)}),T.look){let Ee=Qa[T.look.top],We=ur[Object.keys(Ee.dye)[0]];[_c[T.look.skin],ja[T.look.tint],el[T.look.dye]||We].forEach((et,De)=>X[De](et))}os("buy").style.display=ue?"":"none",ue&&(vl(os("cost2"),ue.price),os("buy").classList.toggle("poor",ht.coins<ue.price)),vl(os("jar"),ht.coins),os("heap2").style.transform=`translateY(${(100-96*Tp(1,ht.coins/nl)**.9).toFixed(1)}%)`}let $=()=>{T.look?E.wear(T.look):r.set(T.ute),T.pop=0,j()};function pe(fe,ue){{let be=Object.keys(t3[fe]).filter(We=>!Y(We)),Ee=be.indexOf(T.look[fe]);T.look[fe]=be[(Ee+ue+be.length)%be.length]}T.air=fe==="hair"?4:0,Co(),$()}let xe=["dog","flag","balloons","pinwheel","rockets","flowers"];function Re(fe){if(T.who===2&&T.box){let{id:ue}=Qs[fe];if(!ht.won.includes(ue)){Gi();let Ee=V[fe];Ee.classList.remove("no"),Ee.offsetWidth,Ee.classList.add("no");return}let be=u().indexOf(ue);for(let Ee of new Set([ht.toys,u()])){let We=Ee.indexOf(ue);be<0&&We<0?Ee.push(ue):be>=0&&We>=0&&Ee.splice(We,1)}o.show(u()),T.back=xe.includes(ue),be<0?(o.pop(ue),gs()):Co(),il(),T.pop=0,j();return}if(T.who===2){let ue=Lr[fe];if(T.ute===ue.id&&!C(ue))return re();T.ute=ue.id}else{let ue=bc[fe];if(!C(ue)&&Ap.every(be=>be==="hair"||T.look[be]===ue.wear[be]))return re();Object.assign(T.look,ue.wear,{dye:fe?0:T.look.dye})}T.air=0,al(),$()}function k(fe){let ue={skin:_c,tint:ja,dye:el}[fe].length;T.air=fe==="tint"?4:0,fe==="tint"&&T.look.hair==="bald"?T.look.hair="short":T.look[fe]=(T.look[fe]+1)%ue,al(),$()}function re(){let fe=z();if(!fe)return;let ue=be=>{be.classList.remove("no"),be.offsetWidth,be.classList.add("no")};if(ht.coins<fe.price){io(),ue(os("buy")),ue(os("jar").parentNode);return}ht.coins-=fe.price,ht.owned.push(fe.id),a(),Zu(Tp(8,fe.price)),no(),T.party=2.2,T.pop=0,F(),il(),j()}return{S:T,scene:g,camera:m,redress(){T.look&&E.wear(T.look)},open(fe=0){T.on=!0,T.t=0,T.air=T.up=0,T.home=s.parent,g.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let ue of s.children)ue.position.z=0,ue.rotation.x=0;document.body.classList.add("build"),ce(fe)},close(){T.on=!1,T.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(fe){T.t+=fe,T.pop+=fe,T.party=_v(0,T.party-fe);let ue=T.t,be=T.who===2,Ee=innerHeight,We=Tp(Ee/100,innerWidth/178),et=be?8.4:3.3,De=be?28.7:11.3;Rt.uTime.value=ue;let Ke=T.pop<.55?as(T.pop/.55*_l):0,ke=T.pop<.9?.1*as(T.pop*16)*Sv(-T.pop*4):0;if(be)s.position.y=.22*Ke+(T.party>0?.2*bv(as(ue*9)):0),s.scale.set(1-ke*.3,1+ke*.7,1-ke*.3),T.turn+=((T.back?1.75:0)-T.turn)*Lg(3.5,fe),o.step(fe,ue,3,0,.6*as(ue*.8));else{let ye=Tp(1,T.pop/.75),Ie=(1-(1-ye)*(1-ye))*_l*2,we=T.party>0;E.root.rotation.y=_l+.35+.42*as(ue*.6)+(T.pop<.75?Ie:0),E.root.position.y=.24*Ke+(we?.18*bv(as(ue*9)):0),E.root.scale.set(1-ke*.5,1+ke,1-ke*.5),E.head.rotation.set(0,.1*as(ue*.9),.05*as(ue*1.7)),E.legs.rotation.y=0,E.sway(ue,3+4*Ke),T.air=_v(0,T.air-fe),T.up+=((T.air>0?1:0)-T.up)*Lg(T.air>0?9:12,fe),!T.air&&T.up<.02&&(T.up=0),E.air(T.up,ue),E.arms.forEach((ge,D)=>{let P=D?1:-1;we||T.pop<.5?v.set(P*(.6+.2*as(ue*16)),1,.1):D&&ue%9<1.6?v.set(.7+.3*as(ue*9),1,-.15):v.set(P*.62,-.8+.05*as(ue*2.2),-.05),f.setFromUnitVectors(R,v.normalize()),ge.quaternion.slerp(f,Lg(12,fe))})}let Ae=be?3.75:.86;p.scale.set(Ae,be?1.6:1,Ae),b.scale.set(1.35,1,1.35),b.position.y=.014,b.visible=!be,w.visible=be,w.position.set(-wn[0]*s.position.y*.6,.03,-wn[2]*s.position.y*.6);let je=be?_l+.8+T.turn+(.55-.1*T.turn)*as(ue*.45):.35,Ze=43.5/100*et,Tt=be?.3:.12,Lt=Ep(je),c=be?as(je):-as(je),qt=be?-as(je):as(je),vt=Ep(je),Mt=be?1.75:1.3;m.aspect=innerWidth/Ee,m.fov=2*Math.atan(et/2*(Ee/(100*We))/De)*180/_l,m.near=De*.7,m.far=De*1.5,m.updateProjectionMatrix(),x.material.uniforms.a.value=m.aspect,y.set(Lt*Ze,Mt,c*Ze),m.position.set(y.x+qt*De*Ep(Tt),Mt+as(Tt)*De,y.z+vt*De*Ep(Tt)),m.lookAt(y)}}}var{min:EC,max:n3,sin:fh,cos:wv,random:No}=Math,i3=n=>n<0?0:n>1?1:n,Rp=n=>(n=i3(n),n*n*(3-2*n)),_s=(...n)=>new he(...n),Ev={uSunC:_s(.56,.52,.54),uSkyC:_s(.46,.48,.58),uGndC:_s(.36,.25,.22),uRimC:_s(.34,.33,.42),uFogC:So("#ad948f")},Dg={uSunC:_s(.5,.46,.45),uSkyC:_s(.6,.59,.62),uGndC:_s(.46,.39,.36),uRimC:_s(.4,.38,.4),uFogC:So("#dccdbb")},s3={uSunC:_s(.88,.88,.92),uSkyC:_s(.56,.62,.76),uGndC:_s(.46,.5,.6),uRimC:_s(.7,.76,.95),uFogC:So("#e3e8ef")},Tv=ps[0].light,r3=Dg.uFogC,Av=40;function Uc(n,e,t,i="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=Nt(n),o=new hu;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let l=new Float32Array(e*4),a=11;for(let g=0;g<l.length;g++)a=a*16807%2147483647,l[g]=g%4===3?((g-3)/4+.5)/e:a/2147483647;o.setAttribute("seed",new Da(l,4));let u=new dt(o,new Pi({uniforms:{uTime:Rt.uTime,uL:Rt.uL,uSunC:Rt.uSunC,uSkyC:Rt.uSkyC,uGndC:Rt.uGndC,uFogC:Rt.uFogC,uDent:Rt.uDent,uBend:Rt.uBend,uHeave:Rt.uHeave,uHills:Rt.uHills,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${Od}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${Av}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${i}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return u.frustumCulled=!1,u.visible=!1,u}function Rv({scene:n,M:e,world:t,camera:i}){let s=(j,$,pe,xe)=>`float big = fract(seed.x * 53.0); vec2 q = ${j===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${j}.0 - cameraPosition.x, ${j}.0) - ${j/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${$}.0 - uTime * (14.0 + 5.0 * big), ${$}.0);
    float k = smoothstep(${pe}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${xe}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=Uc(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Uc(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),l=Uc(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${Av}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=(j,$,pe)=>`float big = fract(seed.x * 53.0); vec2 q = ${j===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${j}.0 - cameraPosition.x, ${j}.0) - ${j/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${j===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${$}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${pe}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y, q.y + 0.6 * cos(a * 0.8)) + p * k;`,u=new ou(.5).attributes.position,g={n:u.count,pos:u.array,nrm:Int8Array.from({length:u.count*4},(j,$)=>$%4===3?127:u.array[($>>2)*3+$%4]*254),col:new Uint8Array(u.count*4).fill(255),idx:Uint16Array.from({length:u.count},(j,$)=>$)},m=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],d=[Uc(e.crumbFar,240,a(40,"2.0, 5.0","1.0"),...m),Uc(g,420,a(120,"28.0, 40.0","1.2"),...m)],x=Uc(e.jungleLeafDot,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),_=new mt,E=ot({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),p=[],h=7,b=()=>(h=h*16807%2147483647)/2147483647;for(let[j,$,pe,xe]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let Re=-1.75+b()*.1;Re<1.75;Re+=xe*(.85+.3*b())){let k=j+b()*14,re=$+(b()-.5)*5;p.push({m:e[b()<.5?"cloud1Far":"cloud2Far"],x:fh(Re)*k,y:re,z:-wv(Re)*k,s:pe*(.85+.4*b()),r:-Re+(b()-.5)*.5,tint:.8+b()*.2})}let M=new dt(Nt(xi(p)),E);M.frustumCulled=!1;let w={uDown:{value:0}},R=["bolt1","bolt2"].map(j=>new dt(Nt(e[j]),new Pi({uniforms:w,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),v=[r,o,l],f=new mt;f.add(...R),f.visible=!1,_.add(M,f),_.visible=!1,n.add(...v,...d,x,_);for(let j of[...d,x])j.renderOrder=8;for(let j of R)j.frustumCulled=!1;R.forEach(j=>{j.renderOrder=-8.4}),M.renderOrder=-8.3,l.renderOrder=-2,r.renderOrder=o.renderOrder=8;let y=12,T=6,I=ot({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),L=new Ni(Nt(e.cloud1Far),I,y);L.frustumCulled=!1,L.visible=!1,n.add(L);let V=new vn,U=_s(),X=_s(),B=new $n,H=_s(0,1,0),C=(j,$)=>{let pe=fh(j*127.1+$*311.7)*43758.5;return pe-Math.floor(pe)},Y=j=>{let $=Math.floor(-i.position.z/T)-1;for(let pe=0;pe<y;pe++){let xe=$+pe,Re=(xe%80+80)%80,k=xe%2?1:-1,re=xe*T,fe=k*(11+9*C(Re,1))+1.8*fh(j*.16+Re),ue=.22+.13*C(Re,2);L.setMatrixAt(pe,V.compose(U.set(on(re)+fe,ue*3.1+.2*fh(j*.3+Re*2)+vm(on(re)+fe,-re,i.position),-re),B.setFromAxisAngle(H,C(Re,3)*6.28),X.set(ue*1.15,ue*1.45,ue*1.5)))}L.instanceMatrix.needsUpdate=!0},z=_s(),F={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},Z=(j,$,pe,xe=0)=>{for(let re in Ev)Rt[re].value.lerpVectors(Tv[re],Ev[re],j),xe&&Rt[re].value.lerp(Dg[re],xe),F.snow&&Rt[re].value.lerp(s3[re],F.snow);Rt.uMist.value=xe,Rt.uSkyC.value.addScalar($*.3),Rt.uSunC.value.addScalar($*.16),Rt.uStorm.value=j,Rt.uFlash.value=$,Rt.uShade.value=(1-.55*j)*(1-.45*xe),Rt.uWet.value=pe,E.uniforms.uGlow.value=.03+.22*$;let Re=1-.3*pe;t.ground.uniforms.uTint.value.set(Re,Re*.99,1-.24*pe);let k=1-.5*j;t.clouds.uniforms.uTint.value.set(k,k,k*1.04)},ce=j=>{F.kind=j,F.mist=j==="fog"?1:0,F.wet=j==="rain"||j==="storm"?1:0,F.cloud=F.wet?j==="storm"?1:.78:0,F.snow=j==="snow"?1:0,F.wind=j==="wind"?1:0,Rt.uSnow.value=F.snow,Rt.uSky.value=F.snow&&ps[F.place].snow||ps[F.place].sky,t.snowy(F.snow>0),F.next=3,F.flash=9,F.boom=0,t.rainy(F.wet>0),t.foggy(F.mist>0)};return{S:F,plan(j){if(!j)return ce("sun");let $=k=>ht[k]>0?(ht[k]--,!1):!0,pe=$("dry"),xe=$("mist");F.place===3&&$("snow")?(ht.snow=Ly(),ce("snow")):xe?(ht.mist=Bm(),ce("fog")):pe?(ht.dry=No()<.5?4:5,ce(No()<.55?"rain":"storm")):F.place===3&&No()<.22?ce("wind"):ce("sun"),to()},go(j){F.place=j,Tv=ps[j].light,Dg.uFogC=ps[j].mist||r3,Rt.uSky.value=ps[j].sky},force:ce,clear(){let j=F.snow;F.snow=0,Z(0,0,0),F.snow=j,Mc(0)},step(j){if(F.flash+=j,F.kind==="storm"&&(F.next-=j)<=0){F.next=8+No()*7,F.flash=0,F.boom=.9+No()*.9,i.getWorldDirection(z);let k=Math.atan2(z.x,-z.z)+(No()-.5)*.75,re=36,fe=176,ue=re*(1.15+No()*.3),be=No()<.5;f.position.set(fh(k)*fe,-.075*fe,-wv(k)*fe),f.rotation.y=-k,f.scale.set(No()<.5?-ue:ue,re+.075*fe-1,ue),R.forEach((Ee,We)=>{Ee.visible=We===0===be})}F.boom>0&&(F.boom-=j)<=0&&Vm(.9);let $=F.flash,pe=$<.12?Rp($/.12):Math.exp(-($-.12)*4.2);w.uDown.value=Rp($/.13)*($<.5?1.1:n3(0,1.1*(1-Rp(($-.5)/.3)))),Z(Rp(F.cloud),$<2?pe:0,F.wet,F.mist),L.visible=F.mist>0,F.mist&&Y(Rt.uTime.value);let xe=F.wet>0,Re=F.kind==="storm"?1:xe?.7:0;for(let k of v)k.visible=xe,k.material.uniforms.uRain.value=Re;Mc(Re);for(let k of d)k.visible=F.snow>0;x.visible=F.wind>0,_.visible=xe,xe&&_.position.set(i.position.x,0,i.position.z),f.visible=$<1.6},get wet(){return F.wet},get slip(){return F.wet||F.snow*.6},showAll(j){for(let $ of[...v,...d,x,L,_,f,...R])$.visible=j}}}var Cv=[.36,.15,.27],kt=n=>document.getElementById(n),Cp=n=>window.ASSETS&&window.ASSETS[n]||`${n}?v=${29}`,{min:ci,max:Dn,abs:Wt,sin:Ht,cos:ls,exp:Ml,atan2:bl,floor:yr,PI:pi,hypot:Sl,random:ii}=Math,An=(n,e,t)=>n<e?e:n>t?t:n,Cn=(n,e,t)=>n+(e-n)*t,Rs=(n,e)=>1-Ml(-n*e),Hs=(n=0,e=0,t=0)=>new he(n,e,t);window.addEventListener("error",n=>{kt("stats").textContent=`problem: ${n.message} \xB7 v${29}`});window.addEventListener("unhandledrejection",n=>{kt("stats").textContent=`problem: ${n.reason&&n.reason.message||n.reason} \xB7 v${29}`});async function o3(){let n=kt("view"),e;try{e=new Id({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{kt("loading").classList.add("no"),kt("stats").textContent=`no 3D \xB7 v${29} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Ia,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new Pa,i=new es(46,16/9,.5,700);Rt.uTex.value=ty(),Rt.uDent.value=ny(),Rt.uBend.value=ym;let s=A=>new Promise((J,ee)=>new cu().load(Cp(A),J,void 0,()=>ee(new Error(A)))),r=async A=>{if(window.ASSETS)return uc(Uint8Array.from(atob(window.ASSETS[A].split(",")[1]),ee=>ee.charCodeAt(0)).buffer);let J=await fetch(Cp(A));if(!J.ok)throw new Error(`${A} ${J.status}`);return uc(await J.arrayBuffer())},[o,l,a,u,g,m,d,x,_]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),s("shadows.png"),s("shadows2.png"),s("shadows3.png"),s("shadows4.png"),s("shadows5.png")]),E=async A=>{if(window.ASSETS){if(!window.ASSETS[A])throw new Error(A);return Uint8Array.from(atob(window.ASSETS[A].split(",")[1]),ee=>ee.charCodeAt(0)).buffer}let J=await fetch(Cp(A));if(!J.ok)throw new Error(`${A} ${J.status}`);return J.arrayBuffer()},p={...o,...l,...a,...u},h={};for(let A of["coin","coinFar","puff","loon"])h[A]=Nt(p[A]);let b=zm(p);for(let A of tl)h[A]=b.get(A);let M=[dy(t,p,g),vy(t,p,d),Sy(t,p,x),Ay(t,p,_)],w=M[0];t.onBeforeRender=(A,J,ee)=>{var Se;return(Se=w.focus)==null?void 0:Se.call(w,ee)},t.add(oy());let R=Rv({scene:t,M:p,camera:i,world:{get ground(){return w.ground},get clouds(){return w.clouds},rainy:A=>w.rainy(A),foggy:A=>w.foggy(A),snowy:A=>{w.snowy&&w.snowy(A)}}}),v=ot({lump:.45,freq:.36,round:!0}),f=ot({lump:.4,freq:.7,round:!0}),y=new mt;y.name="ute",t.add(y);let T=Cy(b,p),I=Iy();I.set(ht.ute);let L=[["panels","front"],["tray","back"]].map((A,J)=>{let ee=new mt,Se=new mt;return Se.add(new dt(T[A[0]],I.mats[J]),new dt(T[A[1]],v)),ee.add(Se),y.add(ee),{g:ee,shell:Se}}),V=L[1].shell,U=Dd.map(([A,J,ee],Se)=>{let Oe=new mt,it=new dt(b.get("wheel"),f);return Oe.position.set(A,J,ee),Oe.add(it),L[Se<2?0:1].g.add(Oe),{hub:Oe,w:it,x:A,y:J,z:ee,up:0}}),X={y:0,pitch:0,roll:0},B=(A,J,ee)=>{let Se=0;for(let Oe of[-.24,0,.24,ee])for(let it of[-.11,.11])Se=Dn(Se,w.under.at(Oe-J,A+it-on(Oe-J))-(Wt(Oe)===.24?.05:0));return Se},H=[[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]].map(([A,J])=>({x:A,y:0,z:J,up:0})),C=(A,J,ee,Se,Oe)=>{let it=Ke.wheels.length?Ke.wheels:H,bt=ls(ee),ft=Ht(ee),_t=c.speed*.045*(ls(c.spin)<0?-1:1);for(let oi of it){let Ws=Se*B(A+oi.x*bt+oi.z*ft,J-oi.x*ft+oi.z*bt,_t);oi.up+=(Ws-oi.up)*Rs(Ws>oi.up?30:12,Oe)}let Ft=0,xn=0,zi=0,$t=0,Bn=0,$i=0;for(let oi of it)Ft+=oi.up/it.length,xn+=oi.z/it.length,zi+=oi.x*oi.up,$t+=oi.x*oi.x;for(let oi of it)Bn+=(oi.z-xn)*oi.up,$i+=(oi.z-xn)**2;let sr=$t?zi/$t:0,_r=Bn/$i,kc=Ft-xn*_r;if(X.y=kc,X.roll=.6*sr,X.pitch=-.6*_r,Ke.wheels.length)for(let oi of it)oi.hub.position.y=oi.y+An(oi.up-kc-.6*(sr*oi.x+_r*oi.z),-.14,.14)},Y=null,z=!1,F={get:(A,J)=>(z&&Y?Y:b).get(A,J)},Z=Yu(F,f),{root:ce,chest:j,head:$,arms:pe}=Z;ce.position.set(...Zr),V.add(ce);let xe=[.74,.7,.72],Re=ot({lump:.4,freq:.7,round:!0,tint:xe}),k=Yu(b,Re,{seated:!0}),re=cv(b,p,[L[0].shell,V]),fe=gv(b);y.add(fe.root);let ue=fv({kit:b,M:p,ute:y,scene:t,fetchFile:E}),be={id:"ute",c:gc("ute"),halves:L,wheels:U,mate:Zr,driver:[.44,.85,-.5],mateIn:V,driverIn:L[0].shell,small:.82,dim:!0,front:2.8,back:2.8,perch:[0,1.42,-1.75],fleece:null},Ee={id:"dino",c:gc("dino"),halves:[],wheels:[],mate:uh.mate,driver:uh.driver,mateIn:fe.deck,driverIn:fe.deck,small:1,dim:!1,front:3,back:3,perch:[0,3,1.6],fleece:null,head:fe.head,seatFor:A=>A==="head"?fe.head:fe.deck,surface:A=>A==="head"?p.dinoHead:Ee.hide||=fe.hide(p)};Ee.fleece=new dt(_p(p,fe.hide(p),{low:1.5,n:60,size:1.35,keep:[uh.mate,uh.driver,[0,2.7,.3,1]]}),f),Ee.fleece.frustumCulled=Ee.fleece.visible=!1,fe.deck.add(Ee.fleece);let We=A=>A==="dino"?Promise.resolve(Ee):A==="ute"?Promise.resolve(be):ue.load(A),et=A=>A==="dino"?Ee:ue.made[A]||be,De,Ke=be,ke=Zr,Ae=!1,je=()=>c.mode==="title"?ht.toys:c.toys,Ze=()=>{},Tt=A=>{Ze(),Ke.fleece&&(Ke.fleece.visible=!1),Ke=A,c.car=A.id,c.whole=A.c.cut===void 0,c.reach=[A.front+.6,A.back+.4],c.perch=A.perch,re.fit(A),Ae=A!==be;let J=A.c,ee=A.dim??J.dim;L.forEach(Se=>{Se.g.visible=!Ae}),fe.root.visible=A===Ee;for(let Se in ue.made)ue.made[Se].root.visible=ue.made[Se]===A;A.shadow&&ue.dress(A),ke=A.mate,A.mateIn.add(ce),A.driverIn.add(k.root),ce.position.set(...ke),k.root.position.set(...A.driver),k.root.scale.setScalar(A.small??J.small),Re.uniforms.uTint.value.set(...ee?xe:[1,1,1]),k.open=!ee,k.astride(J.legs?J.legs:null),k.look&&k.wear(k.look)},Lt=()=>c.place===3?Pr:Us,c={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:ms(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0};Tt(be);let qt=A=>{if(A=A&&!!Y,A!==z){z=A;for(let J of tl)h[J]=F.get(J);h.mine=Jd(F,ht.looks[0]),Z.wear(ht.looks[0]),De=void 0}},vt=()=>{h.mine=Jd(F,ht.looks[0]),Z.wear(ht.looks[0]),k.wear(ht.looks[1]),k.arms.forEach((J,ee)=>{let Se=ee?1:-1;J.quaternion.setFromUnitVectors(Hs(0,-1,0),Hs(-Se*.06,-.16,-1).normalize())}),I.set(ht.ute),re.show(je());let A=Lr.find(J=>J.id===ht.ute);fe.colour([1,3,5].map(J=>parseInt((A.id==="rainbow"?"#f07db0":A.c).slice(J,J+2),16))),De=void 0};vt();let Mt=(()=>{let A=new di(_o.ute*2,_o.ute*2,5,5);A.rotateX(-pi/2);let J=A.attributes.uv;for(let Se=0;Se<J.count;Se++)J.setXY(Se,J.getX(Se)/4,.75+J.getY(Se)/4);let ee=new dt(A,kn(g,.66));return ee.position.y=.055,ee.renderOrder=-3,ee.material.depthTest=!1,ee.frustumCulled=!1,t.add(ee),ee})(),[ye,Ie,we]=["ride","robot","baby"].map(A=>{let J=lc[A],ee=new di(J*2,J*2,5,5),Se=Object.keys(lc).indexOf(A),Oe=ee.attributes.uv;ee.rotateX(-pi/2);for(let bt=0;bt<Oe.count;bt++)Oe.setXY(bt,(Se%4+Oe.getX(bt))/4,(1-yr(Se/4)+Oe.getY(bt))/2);let it=new dt(ee,kn(m,.66));return it.position.y=.055,it.renderOrder=-3,it.material.depthTest=!1,it.frustumCulled=!1,it.visible=!1,t.add(it),it}),ge=new dt(Nt(p.woolly),f);ge.visible=!1,ge.t=9,L[0].shell.add(ge),be.fleece=ge;let D=new dt(b.get("gift"),f);D.visible=!1,y.add(D);let P=Ky(b,p,I,v,f),O={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};y.add(P.root),c.bot=O,Object.defineProperty(c,"tall",{get:()=>Ke===Ee||O.k>.5});let oe=new dt(b.get("key"),f);oe.position.set(...mp),oe.scale.setScalar(gp),oe.visible=!1,V.add(oe);let de=new dt(oe.geometry,f);de.visible=!1,de.frustumCulled=!1,t.add(de);let ze=A=>{if(A!==O.up&&(O.up=A,P.root.visible=A,L.forEach(J=>{J.g.visible=!A}),(A?P.torso:V).add(ce),(A?P.torso:L[0].shell).add(k.root),ke=A?P.seat:Zr,ce.position.set(...ke),k.root.position.set(.44,A?.32:.85,A?-.2:-.5),!A)){re.show(je());for(let J of je())re.pop(J)}};Ze=()=>{O.k=O.to=O.dash=O.face=0,O.show=-1,de.visible=!1,ze(!1)};for(let A of[y])A.traverse(J=>{J.frustumCulled=!1});let $e=14,ve=48,Ce=56,tt=40,At=56,K=(A,J,ee)=>{let Se=new Ni(A,J,ee);return Se.frustumCulled=!1,Se.instanceMatrix.setUsage(ka),t.add(Se),Se},Le=K(h.coin,ot({lump:.5,freq:.62,glow:.07}),ve),Ge=K(h.coinFar,Le.material,ve),nt=ot({lump:.4,freq:.4,round:!0}),pt=[null,[150,104,214],[84,156,226]].map(A=>K(A?b.get("loon",{pink:A}):h.loon,nt,6)),st=K(h.puff,ot({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),Ce),Dt=K(Nt(p.crumb),ot({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),tt),Xe=(()=>{let J=new Uint8Array(4096);for(let Se=0;Se<1024;Se++){let Oe=Sl(Se%32-15.5,yr(Se/32)-15.5)/15.5;J[Se*4]=255*An(1-Oe,0,1)**1.3*1,J[Se*4+3]=255}let ee=new Ys(J,32,32);return ee.magFilter=ee.minFilter=wi,ee.needsUpdate=!0,ee})(),Zt=new di(1,1);Zt.rotateX(-pi/2);let St=K(Zt,kn(Xe,.7),ve);St.position.y=.07,St.renderOrder=-3,St.material.depthTest=!1;let Be=K(Nt(p.crumb),ot({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),At),ie=[],He=[],Te=[],qe=[];for(let A=0;A<At;A++)qe.push({t:9,life:1});for(let A=0;A<Ce;A++)He.push({t:9,life:1});for(let A=0;A<tt;A++)Te.push({t:9,life:1});c.hat=h.mine?"mine":null;let Je={x:0,y:0,seen:!1},xt={l:0,r:0},Et=A=>Object.assign(A,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,by:0,gone:!!A.extra}),Pt=A=>c.s+A.run-c.run,Ut=A=>(A.lane?Va(A.run,A.lane):on(Pt(A)))+A.o,Ot=A=>!A.lane||!rt.lane||A.lane===rt.lane,Kt=A=>(A.run-c.run)*c.f,It=A=>!A.low&&(A.kind==="high"||A.kind==="loon");function an(){ie.length=0;for(let it=0;it<$e;it++)ie.push(Et({extra:!0,i:it,run:0,o:0,y:1.35}));if(c.mode==="title")return;let A=0,J=ke[1]+3.5,ee=(it,bt,ft,_t)=>ie.push(Et({i:ie.length,run:it,o:bt,y:ft,kind:_t,lane:A})),Se=(it,bt=it)=>!en.tight(it,A)&&!en.tight(bt,A)&&!ml(c).some(ft=>it<ft.at+13&&bt>ft.at-13)&&!(c.place===3?pc.filter(ft=>!ft.lane||ft.lane===A):fp).some(ft=>it<ft.at+8&&bt>ft.at-8),Oe=(it,bt)=>en.coinAt(it)||3.4*Ht(bt*.95)+.9*Ht(bt*2.3);for(let[it,bt,ft]of c.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,ni-26]]:[[0,34,ni-26]]){A=it;for(let _t=bt,Ft=0,xn=0;_t<ft;Ft++){if(!Se(_t)){_t+=3,Ft--;continue}if(c.mode!=="collect"){if(Ke.bucket&&Ft%4===2&&!en.busy(_t,A)&&Se(_t,_t+6)){let Bn=.6*Oe(_t,Ft);[-.15,.15,-.15].forEach(($i,sr)=>ee(_t+sr*2.2,Bn,4.35+$i,"high")),_t+=4.4+15;continue}ee(_t,Oe(_t,Ft),1.35,"road"),_t+=17;continue}let zi="ccaccl"[xn%6],$t=!en.busy(_t,A)&&Se(_t,_t+6);xn++,zi==="a"&&$t?([-.2,.15,-.2].forEach((Bn,$i)=>ee(_t+$i*2.7,.25*($i-1),J+Bn,"high")),_t+=5.4+14):zi==="l"&&$t?(ee(_t,.3*Ht(Ft),J+1.15,"loon"),_t+=15):(ee(_t,(Ft%2?1:-1)*(3.3+2.9*Wt(Ht(Ft*1.7))),1.9+1.7*Wt(Ht(Ft*2.9+1)),"side"),_t+=13)}}S.on&&dn(0)}function dn(A){for(let[J,ee,Se]of c.place===3?[[0,30,200],[-1,262,940],[1,262,940],[0,1036,ni-30]]:[[0,30,ni-30]])for(let Oe=ee,it=0;Oe<Se;Oe+=15,it++){if(Oe<A||en.tight(Oe,J)||en.coinAt(Oe)||ml(c).some(Ft=>Wt(Oe-Ft.at)<13)||(c.place===3?pc.filter(Ft=>!Ft.lane||Ft.lane===J):fp).some(Ft=>Wt(Oe-Ft.at)<10)||Wt(Oe-Lt())<8||c.place===3&&Wt(Oe-Ao)<14)continue;let bt=it%2?1:-1,ft=4.5+1.3*Wt(Ht(it*1.9)),_t=(Ft,xn,zi,$t)=>ie.push(Et({i:ie.length,run:Ft,o:xn,y:zi,kind:$t,lane:J,baby:!0,low:$t==="loon"}));it%3===1?_t(Oe,bt*ft,3,"loon"):it%3===2?(_t(Oe,bt*(ft-.4),1.15,"road"),_t(Oe+2.4,bt*ft,1.15,"road")):_t(Oe,bt*ft,1.15,"road")}}let gt=ii()<.5?1:-1;function Nn(A){let J=c.place===3;if(rt.on=J&&c.mode!=="title",rt.shift=c.run-c.s,Rt.uHills.value.set(J?rt.on?2:1:0,rt.shift),!rt.on){rt.m=rt.lane=0;return}let ee=Hn(c.run),Se=rt.m*ee+c.o,Oe=c.mode!=="collect";if(c.run<Ud-14)rt.lane=0;else if(c.run>=Ud&&c.run<1020&&(!rt.lane||Oe&&c.run<Ud+10&&Se*rt.lane<-.5)){let bt=rt.lane;rt.lane=Oe&&Wt(Se)>.6?Math.sign(Se):bt||c.plan.lane,bt||(gt=-rt.lane)}let it=rt.m+An(rt.lane-rt.m,-A/.6,A/.6);c.o-=(it-rt.m)*ee,S.o-=(it-rt.m)*Hn(S.run),rt.m=it}function Yn(A){c.place=A,Ir(A),w=M[A],M.forEach(ee=>{ee.root.visible=ee===w}),R.go(A),Rt.uDusk.value.set(...ps[A].dusk||Cv),st.material.uniforms.uTint.value.set(...ps[A].dust);for(let ee of[Mt,ye,Ie,we,St])ee.material.depthTest=A===3;let J=document.documentElement.classList;M.forEach((ee,Se)=>J.toggle("in"+Se,Se===A))}function ui(A,J=!1){let{hat:ee,lost:Se}=c,Oe=J&&c.place<M.length-1;J&&(ht.place=Oe?c.place+1:0,ht.found=Dn(ht.found,ht.place),to()),Yn(ht.place),c.paused=!1,c.mode=A,c.stage="go",document.body.className=A;let it=A!=="title",bt=et(ht.car);bt!==Ke&&Tt(bt),Ze(),O.wind=1,O.dash=O.quake=O.think=0,c.gift&&(c.gift=null,D.visible=!1),kt("prize").className="",kt("counter").classList.remove("full"),Ai(),Oe||(c.toys=[...ht.toys]),re.show(je()),Object.assign(c,{s:it?0:20,run:it?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,brace:!1,chestT:0,target:null,hat:h.mine?"mine":null,lost:!1,view:it?1:0,speed:it?2:8,tally:{},plan:{hat:ii()<.6?0:1,cut:ii()<.4?0:1,bee:yr(ii()*3),grub:yr(ii()*3),lane:gt},fly:null}),Oe&&Object.assign(c,{hat:ee,lost:Se}),J&&(Object.assign(c,{y:10.5,vy:-1,party:1.6}),Jm()),rt.m=rt.lane=0,Nn(0),c.camYaw=ms(c.s),it&&c.next?R.force(c.next):R.plan(it),R.S.snow&&st.material.uniforms.uTint.value.set(.86,.9,.98),it&&(c.next=null,Xi());for(let ft of[He,Te,qe])for(let _t of ft)_t.t=9;en&&en.fresh(),tn.price(0),_e.t=-1,_e.long=yt,it||(S.player=!1,Mn=!1),S.fresh(A==="both"||(it?Mn:lt.on),J),jn(Oe?c.count:0,!0),an(),vr.fresh(),Je.x=0,Je.seen=!1,le=null,y.visible=!0}let Sn=(A,J,ee)=>{A.style.transform=`translateY(${(100-96*ci(1,J/ee)**.9).toFixed(1)}%)`},qn=A=>{ht.coins=An(ht.coins+A,0,nl),to(),Sn(kt("heap2"),ht.coins,nl)},jn=(A,J)=>{c.count=A,c.gift&&c.gift.t<1.3&&(A=$u),vl(kt("count"),A),Sn(kt("heap"),A,$u);let ee=kt("counter");ee.classList.remove("bump"),ee.offsetWidth,A&&!J&&ee.classList.add("bump")},tn={under(A,J){let ee=c.s+A-c.run;return w.under.at(ee,J-on(ee))},travel(){W(()=>ui(c.mode,!0),!0)},mateHead(A,J){$.updateWorldMatrix(!0,!1),A.set(0,J?0:.3,0).applyMatrix4($.matrixWorld)},leap(A){_e.t=0,_e.got=!0,_e.kind=0,_e.long=An(A+yt/2,yt,1.9),ul(),tn.count("jump")},hang(A){_e.t>=0&&(_e.long=Dn(_e.long,_e.t+A+yt/2))},bump(){c.bump=14,c.speed=0,c.vy=3.4,c.y=Dn(c.y,.01),c.nose=.1,c.shock=.9,gs()},slow(A,J){c.slowV=A,c.slowT=J},hop(A){c.vy=A,c.y=Dn(c.y,.01)},party(A){c.party=A},count(A){c.tally[A]=(c.tally[A]||0)+1},price(A){kt("price").style.display=A?"":"none",vl(kt("cost"),A)},spill(){let A=ci(5,c.count);if(!A){io();return}let J=0;tn.mateHead(va);for(let ee of N(A))Object.assign(Et(ee),{gone:!1,run:c.run+14+J*5,o:An(c.o*.5+(J%2?1:-1)*(.6+ii()*2.4),-4,4),y:1.35,drop:0,wait:J*.05,from:va.clone()}),J++;jn(c.count-J),qn(-J),io(),Wm(J)},pay(A,J){let ee=0;tn.mateHead(va);for(let Se of N(A))Object.assign(Et(Se),{gone:!1,pay:0,wait:ee*.11,from:va.clone(),to:J.clone()}),ee++;jn(Dn(0,c.count-A)),qn(-A)},treat(A,J,ee=0){let Se=0;for(let Oe of N(J))Object.assign(Et(Oe),{by:ee,gone:!1,run:c.run,fly:0,dur:.45+Se*.16,from:Hs(A.x+(Se-(J-1)/2)*.5,A.y+.3*(Se%2),A.z)}),Se++},puffs(A,J){for(let ee of He){if(!J)break;if(ee.t<ee.life)continue;J--;let Se=ii()*6.283;Object.assign(ee,{t:0,life:.7+ii()*.4,x:A.x+ls(Se)*.4,y:.25,z:A.z+Ht(Se)*.4,vx:ls(Se)*3,vy:.8+ii(),vz:Ht(Se)*3,size:.45+ii()*.4,r:ii()*6})}},drops(A,J,ee,Se){for(let Oe of qe){if(!J)break;if(Oe.t<Oe.life)continue;J--;let it=ii()*6.283,bt=.4+ii()*.6;Object.assign(Oe,{t:0,life:Se?.45:.8,x:A.x,y:A.y,z:A.z,vx:ls(it)*ee*bt,vz:Ht(it)*ee*bt,vy:(Se?1.6:3)+ii()*ee,size:(Se?.1:.16)+ii()*.14})}},wool(A){ge.t=A?0:9,Ke.fleece&&(Ke.fleece.visible=A)},woolly:()=>!!Ke.fleece&&Ke.fleece.visible,sky:()=>R.S,mills:A=>{w.windy&&w.windy(A)},reveal(){return O.show=0,ht.robot||(ht.robot=1,to()),Ae?4.4:Hv},fold(){O.show=-1,O.face=0,Oc=0,c.party=0,de.visible=!1,O.up&&yh(.45)},five(A){O.five=A,O.fiveT=1.1,eh()},burst:(...A)=>Ve(...A),hand:A=>A.copy(mh),ended(){let A=kt("won");A.innerHTML="",c.toys.forEach(J=>{let ee=Qs.findIndex(Oe=>Oe.id===J),Se=document.createElement("i");Se.style.backgroundPosition=`${ee%7*100/6}% ${yr(ee/7)*100}%`,A.appendChild(Se)}),kt("end").classList.toggle("loot",c.toys.length>0)}},hi=.5,S=vv(b,{G:c,ute:y,scene:t,shade:we,camera:i,coins:ie,coinX:Ut,coinS:Pt,ours:Ot,ahead:Kt,roadX:on,roadSlope:ms,gap:Hn,fork:rt,act:tn,sound:Po,level:()=>en,rivers:ml,FOLLOW:hi,END:ni});S.light(wn);let N=A=>{let J=ie.filter(ee=>ee.extra&&ee.fly<0&&ee.pay<0&&ee.drop>=1);return[...J.filter(ee=>ee.gone),...J.filter(ee=>!ee.gone&&Kt(ee)<-14)].slice(0,A)};function G(A,J,ee=0){if(A.gone||A.fly>=0||A.drop<1)return;let Se=Pt(A);if(It(A)&&tn.count("high"),A.kind==="loon"){A.gone=!0,mn.set(Ut(A),A.y,-Se),Ve(mn,16,5),Tc(),tn.treat(mn.setY(A.y-(ee?.4:1.2)),2,ee),tn.count("pop"),ee&&(S.happy=.8);return}if(A.fly=0,A.dur=0,A.from=Hs(Ut(A),A.y,-Se),A.by=ee,ee){tn.count("baby");return}c.grab=.45,c.target=A,J||Co()}function q(){let A=Qs.map(it=>it.id),J=A.filter(it=>!c.toys.includes(it)),ee=J.filter(it=>!ht.won.includes(it)),Se=ee.length&&ii()<.6?ee:J.length?J:A,Oe=Se[yr(ii()*Se.length)];ht.won.includes(Oe)||ht.won.push(Oe),c.toys.includes(Oe)||c.toys.push(Oe),c.gift={id:Oe,t:0},jn(Dn(0,c.count-$u),!0),to(),Ym(),kt("counter").classList.add("full")}function te(A,J){let ee=c.gift;if(!ee)return;let Se=ee.t;ee.t+=A;let Oe=ee.t,it=ke[1]+2.65,bt=ft=>Se<ft&&Oe>=ft;if(bt(1.3)&&(kt("counter").classList.remove("full"),jn(c.count,!0),tn.party(3.2)),D.visible=Oe>1&&Oe<2.5,D.visible){let ft=ci(1,(Oe-1)/.45),_t=Dn(0,Oe-1.45),Ft=.22*Ml(-_t*6)*ls(_t*24)*(Oe>1.45?1:0),xn=Oe>2.25?1+(Oe-2.25)*1.6:1;D.position.set(0,Cn(it+7,it,ft*ft),.6),D.scale.set(xn*(1+Ft*.6),xn*(1-Ft),xn*(1+Ft*.6)),D.rotation.set(0,.5,Oe>1.6?.13*Ht((Oe-1.6)*34)*ci(1,(Oe-1.6)*2):0)}if(bt(1.45)&&Gi(),bt(2.5)){D.getWorldPosition(va),tn.burst(va.clone(),40,8),Ku(),no(),re.show(je()),re.pop(ee.id);let ft=Qs.findIndex(_t=>_t.id===ee.id);kt("prize").firstElementChild.style.backgroundPosition=`${ft%7*100/6}% ${yr(ft/7)*100}%`,kt("prize").className="on"}bt(2.7)&&gs(),Oe>5.4&&(kt("prize").className="",c.gift=null)}function Me(A,J){jn(c.count+1),qn(1),Sc(c.count-1),A.gone=!0,Ve(J,7,3),c.count>=$u&&!c.gift?q():c.count%10===0&&(c.party=2.2,no(),Ve(J,26,6))}function Ve(A,J,ee){for(let Se of Te){if(!J)break;if(Se.t<Se.life)continue;J--;let Oe=ii()*6.283,it=ii();Se.t=0,Se.life=.6+ii()*.5,Se.x=A.x,Se.y=A.y,Se.z=A.z,Se.vx=ls(Oe)*ee*it,Se.vz=Ht(Oe)*ee*it-c.speed*c.f*.8,Se.vy=2+ii()*ee,Se.size=.12+ii()*.14}}let Fe=()=>{let A=null,J=1,ee=Hs(),Se=i.aspect;for(let Oe of ie){if(Oe.gone||Oe.fly>=0||Oe.drop<1||!Ot(Oe))continue;let it=Kt(Oe),bt=Pt(Oe),ft=Ut(Oe);if(it>(R.S.mist?40:62)||it<-9||(ee.set(ft,Oe.y+cc(ft,-bt,i.position),-bt).project(i),ee.z>1||Wt(ee.x)>1.1))continue;let _t=Sl(i.position.x-ft,i.position.z+bt),Ft=.6/(_t*.4245),xn=Sl((ee.x-Je.x)*Se,ee.y-Je.y)/Dn(.17,Ft*1.7);xn<J&&(J=xn,A=Oe)}return A},le=null,se="remote",ut=A=>{co()||(se="remote",Je.x=A.clientX/innerWidth*2-1,Je.y=1-A.clientY/innerHeight*2,Je.seen=Je.steer=!0,xt.l=xt.r=0)},ct=window.PointerEvent?"pointer":"mouse";addEventListener(ct+"move",ut,{passive:!0}),addEventListener(ct+"down",A=>{ut(A),Dr(),!(ti.S.on||c.paused||co())&&(A.target.closest&&A.target.closest("button")||en.press(!0)||Yt("pointer"))});let _e={t:-1,kind:3,land:9,got:!1},yt=.9,rn=1.55;function Yt(A){if(!(c.mode==="title"||c.stage!=="go"||c.paused||ti.S.on||c.tapBy!==A&&c.time-c.tapped<.3)){if(c.tapped=c.time,c.tapBy=A,ht.robot&&!Ae&&(c.mode!=="collect"||A==="driver")){if(zg()||A==="driver")return}else if((c.mode!=="collect"||A==="driver")&&(c.fun>0||(c.fun=1.6,cp(Ke.c.voice)),A==="driver"))return;if(c.mode==="both"&&!S.player&&S.press++,en.feed(mh)){c.grab=.35,c.target=null;return}if(A==="pointer"&&c.mode==="collect"){let J=Fe();if(J&&!It(J)){G(J);return}}_e.t<0&&(_e.t=0,_e.got=!1,_e.long=yt,_e.kind=(_e.kind+1)%4,ul(),tn.count("jump"))}}let Vt=1.5,zt=()=>ie.some(A=>!A.gone&&Ot(A)&&A.fly<0&&Kt(A)<-5&&Kt(A)>-170),at=()=>c.mode!=="title"&&c.stage==="go"&&!c.paused&&!(c.turn>0)&&c.y<.2&&c.run<ni-58&&!en.cutting&&!en.tied&&(c.f<0||c.run>14),En=()=>{c.turn>0||(c.asked=1.6,Qt())},Qt=()=>{if(at()){let A=c.f>0;c.asked=0,ri(),c.roam=A&&!zt()?7:0}};function ri(){at()&&(c.turn=Vt,c.from0=c.spin,c.swing=c.o*c.f>0?1:-1,Je.steer=!1,Je.x=0,Km(),tn.count("turn"))}kt("bot").onclick=()=>{Yt("driver"),kt("bot").blur()},kt("turn").onclick=()=>{En(),kt("turn").blur()};let ei="",Xi=()=>{kt("about").textContent=c.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",wind:"windy",snow:"snow"}[c.next]}`:ei};kt("corner").onclick=()=>{if(c.mode!=="title"||Vn)return;let A=[null,"fog","rain","storm",...c.place===3?["wind","snow"]:[]];c.next=A[(A.indexOf(c.next||null)+1)%A.length],Dr(),mr(),Xi()};let Ai=()=>{let A=c.mode!=="title"&&lt.on;kt("tip").className=A?"on":"",c.tip=A?8:0},Vn=!1,W=(A,J)=>{Vn||(Vn=!0,J||(Dr(),mr(),A!=="title"&&me()),kt("wipe").className="on",setTimeout(()=>{typeof A=="function"?A():ui(A),setTimeout(()=>{kt("wipe").className="",Vn=!1},90)},230))},me=()=>{try{if(!document.fullscreenElement){let A=document.documentElement.requestFullscreen();A&&A.catch(()=>{})}}catch{}};kt("drive").onclick=()=>W("drive"),kt("collect").onclick=()=>W("collect"),kt("both").onclick=()=>W("both"),kt("build").onclick=kt("me").onclick=()=>W(()=>ti.open(c.mode==="drive"?1:0)),kt("home").onclick=()=>W("title"),kt("again").onclick=()=>{en.choosing?W(c.mode):en.poke()},kt("next").onclick=()=>{if(!en.choosing||Vn){en.poke();return}mr(),en.dive(),kt("next").blur()},M.forEach((A,J)=>{kt("to"+J).onclick=()=>{J===c.place?(Dr(),gs(),c.party=1.2):W(()=>{ht.place=J,ht.found=Dn(ht.found,J),to(),ui("title")})}}),kt("pads").onclick=()=>{Dr(),mr(),setTimeout(()=>{location.href=`pads.html?v=${29}`},150)};let Q={on:!1},ae=ea.map((A,J)=>{let ee=document.createElement("button"),Se=document.createElement("i");return ee.className="tile",ee.setAttribute("aria-label",A.name),Se.style.backgroundPosition=`${J%5*25}% ${yr(J/5)*50}%, center`,ee.appendChild(Se),ee.onclick=()=>Ye(A.id,ee),kt("garage").insertBefore(ee,kt("shut")),ee}),Ue=()=>{let A=Dn(0,ea.findIndex(J=>J.id===ht.car));ae.forEach((J,ee)=>J.classList.toggle("on",A===ee)),kt("cars").lastElementChild.style.backgroundPosition=`${A%5*25}% ${yr(A/5)*50}%`},Ne=A=>{Q.on=A,document.body.classList.toggle("garage",A),document.activeElement&&document.activeElement.blur(),A&&(fn(),Ue(),Q.all||(Q.all=ea.reduce((J,ee)=>J.then(()=>We(ee.id)).catch(()=>{}),Promise.resolve())))};async function Ye(A,J){if(!(Vn||Q.wait)){Q.wait=!0,Dr(),mr(),cp(gc(A).voice),J.classList.remove("picked"),J.offsetWidth,J.classList.add("picked"),ae.forEach(ee=>ee.classList.toggle("on",ee===J));try{await Promise.all([We(A),new Promise(ee=>{setTimeout(ee,750)})]),ht.car=A,to(),W(()=>{Ne(!1),Ue(),ui("title"),c.party=1.6,c.fun=1.6},!0)}catch{Gi(),Ue()}Q.wait=!1}}kt("cars").onclick=()=>{Dr(),lg(),W(()=>Ne(!0),!0)},kt("shut").onclick=()=>W(()=>Ne(!1)),Ue();let Pe={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Gt=()=>ti.S.on||c.paused||c.mode==="title"||c.stage==="end",fn=()=>{jd(!1,0),Mc(0),Ec(0),Ac(0)},pn=A=>{A===!!c.paused||A&&(Vn||ti.S.on||c.mode==="title"||c.stage==="end")||(c.paused=A,document.body.classList.toggle("paused",A),A?(fn(),xt.l=xt.r=0):(Je.seen=!1,document.activeElement&&document.activeElement.blur()),mr())};kt("onward").onclick=()=>pn(!1),kt("home3").onclick=()=>W("title"),kt("halt").onclick=()=>pn(!0),kt("me3").onclick=kt("me").onclick,addEventListener("keydown",A=>{if(co()){A.preventDefault();return}let J=Pe[A.key];if(A.key==="Enter"&&!Gt()&&!(document.activeElement&&document.activeElement.closest("button"))&&!A.repeat){A.preventDefault(),en.press(!1)||Yt("key");return}if(J){if(J[1]>0&&!Gt()&&!A.repeat&&!(lt.on&&Wt(lt.y)>.3)&&En(),A.preventDefault(),Gt()){se="pad",A.repeat||Un(...J);return}J[0]&&(J[0]<0?xt.l=1:xt.r=1,A.repeat||en.pick(J[0]))}});function Un(A,J){let ee=document.activeElement,Se=[...document.querySelectorAll("button")].filter(Ft=>Ft.offsetWidth&&getComputedStyle(Ft).visibility!=="hidden"),Oe=Ft=>{let xn=Ft.getBoundingClientRect();return[xn.left+xn.width/2,xn.top+xn.height/2]};if(!Se.includes(ee)){(Q.on?ae.find(xn=>xn.classList.contains("on")):ti.S.on?kt("shelf").firstChild:c.paused?kt("onward"):c.stage==="end"?kt("next"):A>0?kt("collect"):kt("drive")).focus({focusVisible:!0});return}let[it,bt]=Oe(ee),ft=null,_t=1e9;for(let Ft of Se){if(Ft===ee)continue;let[xn,zi]=Oe(Ft),$t=(xn-it)*A+(zi-bt)*J,Bn=Wt((xn-it)*J)+Wt((zi-bt)*A);if($t<8||Bn>$t*2.2)continue;let $i=$t*(Bn<(A?ee.offsetHeight:ee.offsetWidth)*.4?.4:1)+Bn*1.8;$i<_t&&(_t=$i,ft=Ft)}ft&&(ft.focus({focusVisible:!0}),Co())}let lt={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,lead:null,gone:0,two:!1,at:-1e9,pull:0},mi=()=>{let A=document.activeElement&&document.activeElement.closest("button");return A&&A.offsetWidth&&getComputedStyle(A).visibility!=="hidden"?A:null},_n=!1,zn=()=>{let A=se==="pad"&&Gt();if(A!==_n&&(_n=A,document.documentElement.classList.toggle("steer",A)),A&&!Vn&&!mi()){let J=Q.on?ae.find(ee=>ee.classList.contains("on")):ti.S.on?kt("shelf").firstChild:c.paused?kt("onward"):c.stage==="end"?kt("next"):kt("drive");J&&J.focus({focusVisible:!0})}};function Rn(A){if(zn(),(lt.wait-=A)>0)return;let J=[],ee=c.mode!=="title"&&!ti.S.on,Se=0,Oe=0,it=!1,bt=!1;try{for(let $t of navigator.getGamepads?navigator.getGamepads():[])if($t&&$t.connected&&$t.axes.length>1&&$t.buttons.length){let Bn=_r=>!!($t.buttons[_r]&&$t.buttons[_r].pressed),$i=(Bn(15)?1:0)-(Bn(14)?1:0)||$t.axes[0],sr=(Bn(13)?1:0)-(Bn(12)?1:0)||$t.axes[1];J.push({q:$t,i:$t.index,x:$i,y:sr,push:Bn(0)||Bn(1)||Bn(2)||Bn(3),back:Bn(8)||Bn(9)||Bn(16)||Bn(17)||Bn(4)&&Bn(5)})}}catch{J.length=0}!!J.length!==lt.on&&(lt.on=!!J.length,document.documentElement.classList.toggle("pad",lt.on),Ai(),c.mode==="title"&&S.fresh(lt.on)),J.length>1!==lt.two&&(lt.two=J.length>1,document.documentElement.classList.toggle("duo",lt.two)),lt.lead!==null&&!J.some($t=>$t.i===lt.lead)?(lt.gone+=A)>15&&(lt.lead=S.pad=null,S.player=!1):lt.gone=0;for(let $t of J){let Bn=$t.push||Wt($t.x)>.5||Wt($t.y)>.5;Bn&&(lt.at=performance.now()),(ee?lt.lead===null&&Bn&&$t.i!==S.pad:$t.push)&&(lt.lead=$t.i)}let ft=null;for(let $t of J){if(ee&&lt.lead!==null&&$t.i!==lt.lead&&(J.length>1||$t.i===S.pad)){ft=ft||$t;continue}Wt($t.x)>Wt(Se)&&(Se=$t.x),Wt($t.y)>Wt(Oe)&&(Oe=$t.y),it=it||$t.push,bt=bt||$t.back}lt.rx=lt.ry=0;for(let $t of J)if($t!==ft&&$t.q.mapping==="standard"){let[,,Bn=0,$i=0]=$t.q.axes;Wt(Bn)>Wt(lt.rx)&&(lt.rx=Bn),Wt($i)>Wt(lt.ry)&&(lt.ry=$i)}if(Cs(ft),!J.length){lt.wait=.5,lt.x=lt.y=0;return}lt.y=Oe;let _t=se==="pad";(it||bt||Wt(Se)>.5||Wt(Oe)>.5)&&(se="pad"),lt.x=Wt(Se)<.15?0:(Se-.15*Math.sign(Se))/.85;let Ft=Wt(Oe)>Wt(Se)&&Wt(Oe)>.6?Math.sign(Oe):0,xn=Ft?0:Se>.6?1:Se<-.6?-1:0,zi=(xn||Ft)&&(xn!==lt.side||Ft!==lt.tilt);if(zi?lt.again=.45:(xn||Ft)&&Gt()&&(lt.again-=A)<=0&&(lt.again=.17,zi=!0),zi&&(Gt()?_t&&mi()&&Un(xn,Ft):xn&&c.stage!=="go"&&en.pick(xn)),lt.side=xn,lt.tilt=Ft,Oe>.5&&Oe>Wt(Se)*.85&&!Gt()){let $t=lt.pull;lt.pull+=A,$t<.13&&lt.pull>=.13&&En()}else Oe<.35&&(lt.pull=0);if(it&&!lt.down)if(Dr(),Gt()){let $t=mi();$t&&_n&&$t.click()}else en.press(!1)||Yt("pad");lt.down=it,bt&&!lt.back&&(Q.on?kt("shut").click():ti.S.on?kt("done").click():c.stage==="end"?W("title"):pn(!c.paused)),lt.back=bt,zn()}let Mn=!1,bi=0;function Cs(A){if(!A){S.x=S.y=0,bi=0;return}let[J,ee]=[0,1].map(bt=>{let ft=bt?A.y:A.x,_t=A.q.axes[bt+2]||0,Ft=Wt(_t)>Wt(ft)?_t:ft;return Wt(Ft)<.18?0:An(Ft*1.15,-1,1)}),Se=0,Oe=0;if(A.q.buttons.forEach((bt,ft)=>{ft>11&&ft<16||bt&&(bt.pressed||bt.value>.4)&&(Se|=1<<ft,bi&1<<ft||(Oe=1))}),bi=Se,c.paused||Vn){S.x=S.y=0;return}if(S.x=J,S.y=ee,!Oe&&Wt(J)<.5&&Wt(ee)<.5)return;Dr(),S.pad=A.i;let it=S.on;!it&&c.stage!=="go"||(S.player=!0,it?S.press=ci(2,S.press+Oe):(Mn=!0,dn(c.run+45),S.join()))}let co=()=>lt.two&&c.mode!=="title"&&!ti.S.on&&performance.now()-lt.at<1500;kt("swap").onclick=()=>{let A=[...navigator.getGamepads()].filter(J=>J&&J.connected&&J.index!==lt.lead);A.length&&(S.pad=lt.lead,lt.lead=A[0].index,S.on&&(S.player=!0)),pn(!1)},addEventListener("keyup",A=>{A.key==="ArrowLeft"&&(xt.l=0),A.key==="ArrowRight"&&(xt.r=0)}),addEventListener("contextmenu",A=>A.preventDefault());let dh=[720,810,900,990,1080],Iv=[24,25,30,48,50,60,72,75,90,100,120,144,165],Ng=+new URLSearchParams(location.search).get("q")||0,ph=!1,vr={size:dh.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,El())},to(A){this.size=A,this.slow=this.sum=this.good=0,this.skip=1,El()},tick(A,J=0){if(!this.t0){this.t0=this.last=A;return}this.gaps.push(A-this.last),this.last=A,this.work+=J,this.n++;let ee=A-this.t0;if(ee<1e3)return;this.fps=this.n*1e3/ee;let Se=this.work/this.n,Oe=this.gaps.sort((ft,_t)=>ft-_t),it=1e3/Oe[yr(Oe.length*.25)],bt=Iv.find(ft=>Wt(ft-it)<ft*.03);this.hz=bt||Math.round(it),this.n=0,this.t0=A,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!Ng&&!ph&&this.judge(this.fps)),kt("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${n.height}p \xB7 screen ${this.hz} \xB7 work ${Se.toFixed(1)} \xB7 v${29}`},judge(A){this.hold--;let J=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let ee=this.trial;if(ee.sum+=A,++ee.n<2)return;this.trial=null,ee.sum/2>ee.before+2.5?(this.need=ci(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=ci(600,this.wait*4),this.to(ee.from))}else A<J*.9?(this.good=0,this.sum+=A,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Dn(0,this.size-(this.size===dh.length-1?2:1))))):(this.slow=this.sum=0,A>J*.95&&++this.good>=this.need&&this.size<dh.length-1&&this.to(this.size+1))}};function El(){let A=innerWidth/innerHeight,J=Math.round(innerHeight*(devicePixelRatio||1)),ee=Ng||ci(ph?1440:dh[vr.size],J);e.setSize(Math.round(ee*A),ee,!1),i.aspect=A,i.fov=A<1.4?62:46,i.updateProjectionMatrix()}addEventListener("resize",El),El(),document.addEventListener("visibilitychange",()=>{Hm(document.hidden),vr.n=0,vr.t0=0,vr.work=0,vr.gaps.length=0,vr.skip=2});let ti=Mv({kit:b,near:{get:(A,J,ee)=>(Y||b).get(A,J,ee)},blob:Xe,shadowMap:g,ute:y,paint:I,toys:re,worn:je,onCoins:()=>qn(0),onDone:()=>W(()=>{let A=ti.S.hatWas,J=ht.looks[0];ti.close(),ph=!1,Vs&&(Vs.dispose(),Vs=null),vr.fresh(),El(),vt();let ee=J.hat+J.dye;((c.mode==="title"||!c.lost)&&(c.hat==="mine"||!c.hat)||ee!==A)&&(c.hat=h.mine?"mine":null,c.lost=!1,en.skipShop()),jn(c.count,!0),Ke!==et(ht.car)&&Tt(et(ht.car)),c.paused&&(Tl(1e-4),fn()),Je.seen=!1,xt.l=xt.r=0,Np=performance.now()})}),Vs=null,Ip=new dt(new di(2,2),new Pi({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));Ip.frustumCulled=!1,ti.paint=()=>{let A=n.width,J=n.height;Vs?(Vs.width!==A||Vs.height!==J)&&Vs.setSize(A,J):(Vs=new Ms(A,J,{samples:4,minFilter:fi,magFilter:fi}),e.properties.get(Vs).__useRenderToTexture=!1),e.setRenderTarget(Vs),e.render(ti.scene,ti.camera),e.setRenderTarget(null),Ip.material.uniforms.map.value=Vs.texture,e.render(Ip,ti.camera)};let Ug=ti.open;ti.open=A=>{ti.S.hatWas=ht.looks[0].hat+ht.looks[0].dye,fn(),R.clear(),Rt.uHeave.value.set(0,0,0,0),Rt.uHills.value.set(0,0),Rt.uDusk.value.set(...Cv),Rt.uSunDir.value.copy(Lu),Ze(),Ae&&Tt(be),ye.visible=Ie.visible=ue.shade.visible=!1,Ug(A),ph=!0,vr.fresh(),El()};let en=$y({scene:t,M:p,geo:h,bigShadow:m,greenShadow:d,wildShadow:x,farmShadow:_,blob:Xe,G:c,ptr:Je,camera:i,act:tn}),Pv=new vn,Lv=new $n,Fg=new $n,Dv=new Ji,va=Hs(),Nv=Hs(),mh=Hs(),Qi=Hs(),Uv=Hs(0,-1,0),Is=Hs(),Og=Hs(),kg=Hs(),mn=Hs(),_a=(A,J,ee,Se,Oe,it,bt,ft,_t=0,Ft=0,xn=0)=>{A.setMatrixAt(J,Pv.compose(va.set(ee,Se,Oe),Lv.setFromEuler(Dv.set(_t,Ft,xn)),Nv.set(it,bt,ft)))},bs=A=>(A=An(A,0,1),A*A*(3-2*A)),Fv=A=>{let J=An((A-.6)/.2,0,1),ee=Ht(J*pi);return{along:bs(A/.46),y:A<.3?5.7*Ht(A/.3*pi/2):A<.6?Cn(5.7,2.3,((A-.3)/.3)**2):A<.8?2.3+.1*Ht(J*38)*ee:Cn(2.3,-5.2,((A-.8)/.2)**2),pitch:A<.14?.5*bs(A/.14):Cn(.5,-pi/2,bs((A-.14)/.38)),roll:.13*Ht(J*32)*ee}},gh=A=>{let J=(ee,Se,Oe)=>A>ee-Se&&A<ee+Oe;return A>ni-62||J(Lt(),24,4)||c.place===3&&(J(Ki,28,14)||jo.some(ee=>ee.lane===rt.lane&&J(ee.at,38,10)))||c.lost&&Ic(c).some(ee=>J(ee.at,34,6))},Fc=()=>!!ht.robot&&!Ae&&!O.up&&O.wind>=1&&c.mode!=="title"&&c.stage==="go"&&!(c.turn>0)&&!en.cutting&&!en.tied&&!c.fly&&c.y<.3&&c.run>6&&[0,15,30,45].every(A=>!gh(c.run+A*c.f));function xh(A=1.25){ze(!0),Object.assign(O,{to:1,k:0,rate:A,wind:0,left:c.mode==="collect"?8:14,clicks:0}),c.stage==="go"&&(c.vy=2.8,c.y=Dn(c.y,.01)),ap(!0),tn.count("robot"),ge.visible&&(tn.wool(!1),tn.puffs(y.position,12)),y.getWorldPosition(mn),tn.burst(mn.setY(mn.y+1.4).clone(),22,6)}let yh=(A=.95)=>{O.to&&(O.to=0,O.rate=A,ap(!1))},Ov=()=>c.place===2?Im.some(A=>{let J=Wt(A-c.s)%nn;return ci(J,nn-J)<17}):c.place===3&&rt.lane===1&&Wt(Ti.at-c.run)<24,Pp=A=>{c.y>.02||(c.vy=Ov()?ci(A,4.6):A,c.y=.01,gs(),tn.count("bound"))};function kv(){P.land(1),O.quake=1,sg(),tn.puffs(mn.set(on(c.s)+c.o,0,-c.s-.5),12);for(let A of ie)!A.gone&&A.fly<0&&A.pay<0&&A.drop>=1&&Ot(A)&&!It(A)&&Kt(A)>-7&&Kt(A)<13&&G(A,!0)}function zg(){return O.up?(O.to&&O.k>.85&&!(c.turn>0)&&Pp(9.4),!0):Fc()?(xh(),ht.robot<2&&(ht.robot=2,to()),!0):(O.wiggle=.5,!1)}function zv(A){if(O.show>=0)Vv(A);else if(O.up){let J=ml(c).find(ee=>(ee.at-c.run)*c.f>-12&&(ee.at-c.run)*c.f<44);if(O.to&&O.k>=1&&(O.left-=A,O.left<=0&&c.y<=0&&!J&&!(c.turn>0)&&yh()),O.to&&(gh(c.run)||c.stage!=="go")&&yh(.8),O.to&&O.k>.9&&c.y<=0&&!(c.turn>0)){let ee=J?(J.at-c.run)*c.f:99;if(ee<12.5&&ee>-9.5){let Se=(ee+12.5)/15.5;ee<9&&(wc(),tn.puffs(mn.set(on(c.s)+c.o,0,-c.s),6)),Pp(Dn(5,8.5*Se)),O.dash=Se,c.speed=Dn(c.speed,15.5),tn.count("river")}else c.place===1&&wo.some(Se=>(Se.at-c.run)*c.f<6.5&&(Se.at-c.run)*c.f>2)&&Pp(9.4)}}else if(ht.robot&&c.mode!=="title"&&!Ae&&c.stage==="go"){if(O.wind<1&&c.speed>1){let J=yr(O.wind*12);O.wind=ci(1,O.wind+A/(c.mode==="collect"?20:9)),yr(O.wind*12)>J&&(O.turnTo=(O.turnTo||0)-pi/3),O.wind>=1&&(Sc(7),oe.getWorldPosition(mn),tn.burst(mn.clone(),8,3))}if(c.mode==="collect"&&(O.think=(O.think||0)-A)<=0){O.think=.4;let J=ml(c)[1],ee=J?J.at-c.run:0;c.f>0&&Fc()&&(ee>44&&ee<58||!(ee>-10&&ee<260)&&[0,12,24,36,48,60,72].every(Se=>!gh(c.run+Se)&&!en.busy(c.run+Se,rt.lane)))&&xh()}}O.up&&(O.k=An(O.k+(O.to?A:-A)/O.rate,0,1),!O.to&&O.k<=0&&ze(!1)),O.fiveT=Dn(0,O.fiveT-A),O.wiggle=Dn(0,O.wiggle-A),oe.visible=!!ht.robot&&!de.visible&&!O.up,O.spin+=((O.turnTo||0)-O.spin)*Rs(14,A),O.up&&O.to&&O.show<0&&(O.turnTo=(O.turnTo||0)+A*2.4),oe.rotation.z=O.spin+.4*O.wiggle*Ht(c.time*40)}function Bv(A,J,ee,Se){if(!O.up)return;let Oe=en.friend,it=0;Oe&&(it=An(bl(-(Oe.x-y.position.x),-(Oe.z-y.position.z)),-1,1)),P.step(A,J,{k:O.k,speed:Se>=0?0:c.speed,steer:c.steer,lean:c.lean,up:ee,party:c.party>0&&(c.stage!=="go"||c.speed<1),five:O.fiveT>0?O.five:0,face:O.face,look:it,spin:O.spin,roll:c.wheel,still:c.speed<.6})&&(O.foot=!O.foot,rg(O.foot))}let ba=2.5,Lp=4.3,Dp=6.3,Hv=9.2;function Vv(A){let J=O.show;O.show+=A;let ee=O.show,Se=_t=>J<_t&&ee>=_t,Oe=ni-c.run,it=on(c.s+Oe),bt=-(c.s+Oe),ft=Kr(it,bt);if(Ae){de.visible=ee>.4&&ee<3.4;let _t=bs((ee-.4)/.9),Ft=bs((ee-1.7)/1);tn.mateHead(mn),de.position.set(Cn(it,mn.x,Ft),Cn(ft+Cn(1.6,5.8,_t),mn.y+2.4,Ft),Cn(bt,mn.z,Ft)),de.rotation.set(0,ee*5,0),de.scale.setScalar(1.5*_t),Se(.45)&&Ku(),Se(3.4)&&(tn.burst(de.position.clone(),40,8),no(),tn.party(3),O.show=-1);return}if(de.visible=ee>.4&&ee<ba,de.visible){let _t=bs((ee-.4)/.8),Ft=bs((ee-1.3)/(ba-1.3)),xn=Ft*Ft;oe.getWorldPosition(mn),de.position.set(Cn(it,mn.x,Ft)+2.6*Ht(Ft*pi),Cn(ft+Cn(1.6,5.4,_t),mn.y,xn)+1.8*Ht(Ft*pi),Cn(bt,mn.z+1.4*Ht(Ft*pi),Ft)),de.rotation.set(0,(1-Ft)*ee*6,0),de.scale.setScalar(Cn(2.1*_t+.01,gp,xn))}Se(.45)&&Ku(),Se(ba)&&(Gi(),mr(),O.turnTo=O.spin=0,c.vy=1.6,c.y=Dn(c.y,.01),oe.getWorldPosition(mn),tn.burst(mn.clone(),14,4));for(let _t=0;_t<6;_t++)Se(ba+.25+_t*.27)&&(ng(_t),O.turnTo-=pi*.72,O.quake=.3+_t*.08);if(ee>ba&&ee<Lp&&!O.up?Oc=.05*((ee-ba)/(Lp-ba)):Oc=0,Se(Lp)&&(xh(1.9),O.turnTo=0),Se(Dp-.4)){let _t=i.position.x-y.position.x,Ft=i.position.z-y.position.z;O.face=bl(-_t,-Ft)+c.yaw}Se(Dp)&&(ig(),O.quake=.5),Se(Dp+.55)&&(tn.party(1e3),no(),y.getWorldPosition(mn),tn.burst(mn.setY(mn.y+5).clone(),40,8))}let Oc=0,Yi={up:0,wait:0,dug:-99,fun:0,at:new he};function Wv(A,J,ee){let Se=0,Oe=0;if(ee)if(Je.seen&&Je.steer!==!1)Se=An((Wt(Je.y)<.1?0:Je.y-.1*Math.sign(Je.y))/.42,-1,1);else{let it=An((-lt.y-.25)/.6,0,1),bt=Wt(lt.ry||0)>.15?-lt.ry:0;Se=Wt(bt)>it?An(bt*1.1,-1,1):it,Oe=Wt(lt.rx||0)>.15?lt.rx:0,!Se&&!Oe&&c.run>4&&c.run<30&&(Se=.9*Ht((c.run-4)/26*2*pi))}else c.mode==="collect"&&(Se=.35*Ht(J*.7));return Se=ci(Se,en.headroom()),Yi.wait-=A,ee&&Wt(Se-Yi.up)>.45&&Yi.wait<0&&(qm(Se>Yi.up),Yi.up=Se,Yi.wait=.45),{lift:Se,swing:Oe}}function Gv(A){Ke.bucket.updateWorldMatrix(!0,!1),Yi.at.set(0,-.36,0).applyMatrix4(Ke.bucket.matrixWorld),A&&(c.scoop=Yi.at);let J=Yi.fun>1.08&&c.fun<=1.08;Yi.fun=c.fun,!(!J||c.stage!=="go"||c.wet)&&(Gm(),tn.puffs(mn.set(Yi.at.x,0,Yi.at.z),6),tn.count("scoop"),Yi.dug>c.run&&(Yi.dug=-99),c.run-Yi.dug>45&&(c.tally.dig||0)<6&&(Yi.dug=c.run,tn.count("dig"),tn.treat(mn.set(Yi.at.x,.3,Yi.at.z),1+(c.tally.dig%3===0)),Io()))}let Bg=(A,J,ee,Se)=>{let Oe=c.scoop;return!!Oe&&Sl(J-Oe.x,(ee-Oe.y)*.9,Se-Oe.z)<(It(A)?1.8:1.3)};function Tl(A){c.time+=A,Rt.uTime.value=c.time,Rn(A),zv(A);let J=c.mode!=="title",ee=c.mode==="drive"||c.mode==="both",Se=en.leap(),Oe=c.mode==="drive"?13:c.mode==="both"?10:c.mode==="collect"?8.5:8;c.slowT=Dn(0,c.slowT-A),c.shock=Dn(0,c.shock-A),c.wet&&!O.up&&(Oe=ci(Oe,8.5)),c.slowT>0&&(Oe=ci(Oe,c.slowV));let it=Oe;J&&(Oe=en.speed(Oe)),O.dash>0&&(O.dash-=A,Oe=Dn(Oe,15.5));let bt=c.turn>0;bt&&(Oe=ci(Oe,4.2)),c.speed+=(Oe-c.speed)*Rs(c.slowT>0||Oe<it?7:1.7,A),Oe===0&&c.speed<.05&&(c.speed=0),c.bump>0&&(c.speed=0,c.bump=c.bump<.6?0:c.bump*Ml(-4.6*A),c.bump||(c.nose=0)),Se>=0&&(c.speed=0);let ft=Se>=0?Fv(Se):null;ft?c.from||(c.from={o:c.o,run:c.run}):c.from=null,ft&&(c.vo=0,c.o=Cn(c.from.o,0,ft.along));let _t=1.2*Ht(c.time*.5),Ft=null;ee&&((xt.l||xt.r)&&c.stage==="go"&&(Je.x=An(Je.x+(xt.r-xt.l)*A*1.4,-.75,.75),Je.seen=Je.steer=!0),lt.x?(Ft=c.f*Math.sign(lt.x)*Math.pow(Wt(lt.x),1.4),_t=c.o+Ft*3,Je.steer=!1):Je.seen&&Je.steer!==!1?_t=c.f*Je.x*i.aspect*.4245*10.5/(1-hi):(_t=lt.on?c.o:0,lt.on&&(Ft=0)),_t=An(_t,-en.edge(-1),en.edge(1)));let xn=_t;J&&(_t=en.drift(_t));let zi=ee&&c.stage==="go"&&_t===xn,$t=Math.sign(c.vo),Bn=J&&zi?R.slip:0,$i=$t&&c.o*$t>en.edge($t)-.6?1:1-.62*Bn,sr;if(zi&&Ft!==null){let ne=An(Ft*6.5,(-en.edge(-1)-c.o)*3,(en.edge(1)-c.o)*3);sr=(ne-c.vo)*(Wt(ne)<Wt(c.vo)?8:5)*$i,c.skid=ne-c.vo}else{let ne=zi?4.4:ee&&c.stage==="go"?6.5:2.4,Xt=(_t-c.o)*ne/2;sr=((zi?An(Xt,-7.5,7.5):Xt)-c.vo)*2*ne*$i,c.skid=An(Xt,-7.5,7.5)-c.vo}let _r=c.f;bt&&(c.turn=Dn(0,c.turn-A),c.spin=c.from0+c.swing*pi*bs(1-c.turn/Vt),_r=ls(c.spin),c.f=_r<0?-1:1,sr=0,c.skid=0,c.vo=-Ht(c.spin)*c.speed,_t=c.o,!c.turn&&Wt(c.spin)>4&&(c.look-=c.spin,c.spin=0)),c.asked>0&&(c.asked-=A,Qt()),c.look+=(c.spin-c.look)*Rs(bt?3.2:4.5,A),c.back=J&&ls(c.look)<0,c.f<0&&!bt&&(c.run<14||!ie.some(ne=>!ne.gone&&Ot(ne)&&Kt(ne)>-3&&Kt(ne)<170)&&!((c.roam-=A)>0))?(c.done1=(c.done1||0)+A)>.35&&(c.done1=0,ri()):c.done1=0,c.drift+=(An(c.skid*c.f*.055,-.26,.26)*Bn-c.drift)*Rs(6,A),c.vo=An(c.vo+sr*A,-11,11),c.stage==="go"||Se>=0?c.o+=c.vo*A:c.vo=0;{let ne=(c.speed*_r-c.bump*c.f)*A;c.s+=ne,c.run+=ne}let kc=c.s>nn?1:c.s<0?-1:0;if(kc){let ne=kc*nn;c.s-=ne,J||(c.run-=ne);for(let Xt of ie)Xt.from&&(Xt.from.z+=ne),Xt.to&&(Xt.to.z+=ne);for(let Xt of[He,Te,qe])for(let On of Xt)On.z+=ne;en.shift(ne)}Nn(A),(c.y>0||c.vy>0)&&(c.vy-=17*A,c.y+=c.vy*A,c.y<=0&&(c.y=0,O.up&&c.vy<-5?(c.vy=0,kv()):c.vy<-2.4?(c.vy*=-.38,c.y=.01,Gi(),Wt(c.o)<Ln&&!c.wet&&tn.puffs(mn.set(on(c.s)+c.o,0,-c.s+1),5)):c.vy=0));let oi=ms(c.s),Ws=on(c.s)+c.o,Or=-c.s,Xv=bl(oi*Dn(c.speed,1)+(bt?0:c.f*c.vo),Dn(c.speed,1));c.yaw+=(Xv-c.yaw)*Rs(16,A),c.steer+=((bt?-.55*c.swing:An(c.f*(_t-c.o)*.16+(ms(c.s+6*c.f)-oi)*1.2,-.55,.55))-c.steer)*Rs(18,A),c.lean+=((bt?.08*c.swing*Ht(pi*c.turn/Vt):An(-sr*c.f*.0016,-.09,.09))-c.lean)*Rs(9,A);let Xg=Wt(c.o)<Ln-.6,Up=Xg?.012:.03,Fn=c.time,cs=ft?null:c.fly,zc=ft?ft.y+c.high*ft.along:c.y+(cs?cs.y+(cs.z?Kr(Ws,Or)-Kr(Ws,Or+cs.z):0):0),vh=ft?Or-ft.along*(ni-1.5-c.from.run):Or+(cs?cs.z:0),_h=ft?Cn(Ws,on(c.s+ni-c.run),ft.along):Ws;y.visible=Se<1,c.whirl=Dn(0,c.whirl-A);let Al=(c.spin-c.yaw-c.drift+4*pi*(c.whirl>0?bs(1-c.whirl/1.5):0))*(ft?1-ft.along:1);C(_h,vh,Al,ft?1-ft.along:cs&&cs.on?0:1,A),y.position.set(_h,zc+X.y,vh),ft?y.rotation.set(ft.pitch,Al,ft.roll,"YXZ"):(c.tilt+=((c.y>.02?c.nose:0)-c.tilt)*Rs(11,A),y.rotation.set(An(c.vy*.02,-.12,.12)+c.tilt+(c.tall||Ke.c.walks?0:X.pitch),Al,c.tall||Ke.c.walks?0:X.roll,"YXZ")),Mt.position.set(_h-wn[0]*zc*.6,.055,vh-wn[2]*zc*.6),Mt.rotation.y=ye.rotation.y=ue.shade.rotation.y=Al-(ls(c.spin)<0?pi:0),ye.position.copy(Mt.position),ue.shade.position.copy(Mt.position),ue.shade.visible=Se<.36&&!!Ke.shadow&&!(cs&&cs.on),Ie.position.copy(Mt.position),Ie.rotation.y=ye.rotation.y+O.face,Ie.visible=Se<.36&&O.k>.4,Ie.scale.setScalar(An(O.k*1.4-.4,.1,1)),Mt.visible=Se<.36&&!Ae&&O.k<=.4&&!(cs&&cs.on),ye.visible=Se<.36&&Ke===Ee,ge.t<1.5&&Ke.fleece&&(ge.t+=A,Ke.fleece.scale.setScalar(Dn(.4,1-Ml(-ge.t*5)*ls(ge.t*16)*.5)));let Fp=ci(1,c.speed/6),Yv=Up*(Ht(Fn*21)+Ht(Fn*33.7))*Fp+.006*Ht(Fn*40)+.012,{c:Sa}=Ke,$v=Sa.walks||Sa.float!==void 0;for(let ne of Ke.halves)$v?(ne.shell.rotation.set(0,0,Sa.bank?0:-c.lean*1.2),ne.shell.position.y=(Sa.float||0)*(1+.35*Ht(Fn*2.3))*(ft?1-ft.along:1)):(ne.shell.rotation.set(Up*.35*Ht(Fn*17)*Fp,0,-c.lean*(Sa.bank?0:1)+Up*.4*Ht(Fn*13.3)*Fp),ne.shell.position.y=Yv+.9*Wt(ne.shell.rotation.z)+1.7*Wt(ne.shell.rotation.x));if(Sa.bank&&(Ke.root.rotation.z=c.lean*Sa.bank*(ft?1-ft.along:1)),Oc)for(let ne of L)ne.shell.rotation.z+=Oc*Ht(Fn*47);if(Ke.halves.length>1){let[ne,Xt]=Ke.halves;ne.g.position.z=-c.gap,Xt.g.position.z=c.gap*.85,ne.g.rotation.x=An(c.gap,-.2,1.3)*.14,Xt.g.rotation.x=-An(c.gap,-.2,1.3)*.12,Ke.part&&Ke.part(c.gap>.01)}if(y.scale.z=c.gap<0?1+c.gap:1,c.wheel-=c.speed*A/.52,Ke.wheels.forEach((ne,Xt)=>{ne.w.rotation.x=c.wheel*.52/(ne.r||.52),ne.hub.rotation.y=(Ae?ne.steers:Xt<2)?-c.steer:0}),c.fun=Dn(0,(c.fun||0)-A),Ae){let ne=en.friend,Xt=null;if(ne){let si=bl(-(ne.x-_h),-(ne.z-vh));Xt=An(bl(Ht(si-Al),ls(si-Al)),-1.25,1.25)}let On={speed:c.speed,steer:c.steer,lean:c.lean,up:zc-(cs?cs.y:0),brace:!!(cs&&cs.on),shock:c.shock>0,party:c.party>0,look:Xt,dive:ft?ft.along:0,low:!J,fun:c.fun,...Ke.bucket?Wv(A,Fn,ee&&c.stage==="go"&&!ft):null};Ke===Ee&&(fe.root.rotation.z=-c.lean*1.2,fe.root.position.y=ft?-.9*ft.along:0),(Ke===Ee?fe.step(A,Fn,On):Ke.move(A,Fn,On))&&J&&(Ke===Ee?Xm:ag)(c.foot=!c.foot),c.scoop=null,Ke.bucket&&J&&!ft&&Gv(ee&&c.stage==="go")}O.up||re.step(A,Fn,c.speed,c.steer,An(-c.face,-1.2,1.2)),Bv(A,Fn,ft?0:zc,Se),te(A,Fn),c.tip>0&&(c.tip-=A)<=0&&(kt("tip").className="");let Rl=c.grab>0&&c.target?c.target:null,Yg=1e9;if(!Rl&&J)for(let ne of ie){let Xt=Kt(ne);!ne.gone&&!ne.low&&Ot(ne)&&ne.fly<0&&ne.pay<0&&ne.drop>=1&&Xt>-2&&Xt<26&&Xt<Yg&&(Yg=Xt,Rl=ne)}c.grab=Dn(0,c.grab-A),c.party=Dn(0,c.party-A),y.updateMatrixWorld();let Cl=.35*Ht(Fn*.6),bh=0,Bc=0,Jv=0;if(Rl){let ne=Pt(Rl);Qi.set(Ut(Rl),Rl.y,-ne),ce.worldToLocal(Qi),Cl=An(bl(Qi.x,-Qi.z+1.5)*1.15,-1.7,1.7),Bc=An(1-(Sl(Qi.x,Qi.z)-3)/14,.25,1),bh=An((Qi.y-1)*.12,0,.5)}c.mode==="title"&&(Cl=Ht(Fn*.7)*.5),en.lookAtStall?(Cl=1.25,bh=.15,Bc=0):(c.stage==="chest"||c.stage==="open"||c.stage==="end")&&(Cl=0,Bc=0),c.party>0&&(Cl=c.party>.5?pi-.35:0),qt(c.stage==="shop"),c.hat!==De&&(De=c.hat,Z.setHat(c.hat?h[c.hat]:null,c.hat==="mine"?(Os[ht.looks[0].hat]||{}).over:Ry(c.hat).over,c.hat==="mine"?(Os[ht.looks[0].hat]||{}).m:c.hat)),Z.sway(Fn,c.speed*.5),k.head.rotation.y=An(-c.steer*.7,-.4,.4),c.face+=(Cl-c.face)*Rs(c.party?7:8,A),j.rotation.y=-c.face,$.rotation.set(-bh*.6,0,.05*Ht(Fn*3)),Z.legs.rotation.y=-c.face*.75;let $g=0,Ma=0;_e.t>=0&&(_e.t+=A,Ma=ci(1,_e.t/_e.long),$g=(rn+.9*(_e.long-yt))*(1-Math.pow(Wt(2*Ma-1),2+2.4*(_e.long-yt))),Ma>=1&&(_e.t=-1,_e.land=0,Gi())),_e.land+=A,(c.party>0||c.stage!=="go")&&(_e.land=9);let Op=_e.t>=0&&_e.kind===1?-2*pi*bs((Ma-.12)/.72):0,Zv=_e.t>=0&&_e.kind===2?2*pi*bs((Ma-.08)/.8):0,Jg=_e.t>=0&&_e.kind===3?Ht(Ma*pi):0,kp=_e.t>=0?-.1*Ht(ci(1,Ma*3)*pi)-.2*Jg:_e.land<.6?.2*Ml(-_e.land*7)*ls(_e.land*22):0;ce.rotation.set(Op,Zv,.35*Jg*Ht(Fn*20)),ce.scale.set(1+kp*.5,1-kp,1+kp*.5),ce.position.x=ke[0],ce.position.z=ke[2]-1*Ht(Op),ce.position.y=ke[1]+$g+1*(1-ls(Op))+(c.party>0&&_e.t<0?Wt(Ht(Fn*9))*.28:0)+(Ae||O.up?0:Dn(0,V.position.y));let Sh=c.grab>0;pe.forEach((ne,Xt)=>{let On=Xt?1:-1,si=Xt===1;Jv=si,c.shock>0?Qi.set(On*(.35+.1*Ht(Fn*30)),1,-.1):_e.t>=0?Qi.set(On*(_e.kind===0?1.1:_e.kind===3?.25:.45),_e.kind===3?.2:1,_e.kind===3?-.9:-.1):c.brace?Qi.set(On*.16,1,.02):c.five===On?Qi.set(On*.95,.85+.12*Ht(Fn*9),-.35):c.hold&&si?Qi.set(.42+.22*Ht(Fn*9),1,-.25):c.party>0?Qi.set(On*(.55+.25*Ht(Fn*16)),1,.1):c.mode==="title"&&si?Qi.set(.75+.35*Ht(Fn*7),1,-.2):si&&(Bc>0||Sh)?Qi.set(.25,Cn(-.1,.75,Sh?1:Bc)+bh,Sh?-1.1:-.75):Qi.set(On*.85,-.75+.08*Ht(Fn*5),.15),Fg.setFromUnitVectors(Uv,Qi.normalize()),ne.quaternion.slerp(Fg,Rs(Sh?26:9,A))}),pe[1].updateWorldMatrix(!0,!1),mh.set(0,-.55,0).applyMatrix4(pe[1].matrixWorld),le=c.mode==="collect"&&Je.seen&&c.stage==="go"?Fe():null;let zp=c.camYaw-c.look,Kv=bt||Wt(c.spin-c.look)>.3,Bp=[0,0,0],rr=0,Zg=0,Kg=0;if(ie.forEach(ne=>{if(ne.gone)return;let Xt=Kt(ne);if(ne.fly<0&&ne.pay<0&&ne.drop>=1&&(Xt>95||Xt<(Kv?-95:-12)))return;let On=Pt(ne),si=Ut(ne),Ps=ne.y+(It(ne)?3.4*bs(O.k):0)+.12*Ht(Fn*2.6+ne.i),Ls=-On,Li=1,Il=.55*Ht(Fn*2.1+ne.i*.8);if(ne.pay>=0){ne.wait-=A,ne.wait<0&&(ne.pay+=A/.55);let Ci=ci(1,ne.pay);si=Cn(ne.from.x,ne.to.x,Ci),Ps=Cn(ne.from.y,ne.to.y,Ci)+Ht(Ci*pi)*1.6,Ls=Cn(ne.from.z,ne.to.z,Ci),Li=ne.pay>0?.75:0,Il=Ci*10,ne.pay>=1&&(ne.pay=-1,ne.gone=!0,Li=0)}else if(ne.drop<1){ne.wait-=A,ne.wait<0&&(ne.drop=ci(1,ne.drop+A/.75));let Ci=ne.drop;si=Cn(ne.from.x,si,Ci),Ls=Cn(ne.from.z,Ls,Ci),Ps=Cn(ne.from.y,ne.y,Ci)+Ht(Ci*pi)*3,Li=ne.wait<0?ci(1,Ci*8):0,Il=Ci*12}else if(ne.fly<0){let Ci=_e.t>=0&&c.stage==="go",Ah=Wt(si-Ws);S.takes(ne,si,On,Ps)?G(ne,!0,1):ne.low||((It(ne)?Ci&&Wt(Xt)<3.2&&Ah<4.2||Bg(ne,si,Ps,Ls):ee&&c.stage==="go"&&Wt(Xt-.6)<2.3&&Ah<2.7+1.3*O.k||Bg(ne,si,Ps,Ls))?G(ne,!0):Ci&&c.mode==="collect"&&!It(ne)&&Ot(ne)&&!_e.got&&Xt>-3&&Xt<10&&(_e.got=!0,G(ne))),ne.big+=((ne===le?1.4:c.mode==="collect"?1.12:1)-ne.big)*Rs(14,A),Li=c.mode==="title"?0:ne.big*An((95-Wt(Xt))/15,0,1)}if(ne.fly>=0){let Ci=ne.by?S.mouth:mh,Ah=ne.from.distanceTo(Ci);ne.dur=ne.dur&&ne.fly>0?ne.dur:ne.by&&!ne.dur?.13:An(Ah*.018,.2,.5),ne.fly+=A/ne.dur;let Hc=ci(1,ne.fly),Rh=Hc*Hc*(3-2*Hc);si=Cn(ne.from.x,Ci.x,Rh),Ps=Cn(ne.from.y,Ci.y+(ne.by?0:.35),Rh)+Ht(Hc*pi)*(ne.by?.3:.8),Ls=Cn(ne.from.z,Ci.z,Rh),Li=Cn(ne.big,.55,Rh),Il=Hc*9,ne.by||(c.grab=Dn(c.grab,.1),c.target=ne),ne.fly>=1&&(ne.fly=-1,ne.dur=0,ne.by&&S.ate(),Me(ne,Ci),Li=0)}Xt<0&&Li>0&&(Li*=An((Sl(i.position.x-si,i.position.y-Ps,i.position.z-Ls)-1.6)/3,0,1));let i1=.22*Ht(ne.i*2.3),s1=1+.045*Ht(ne.i*3.7);if(Li<.01||ne.gone||rr>=ve)return;let s_=rr++,Xp=ne.i%3;ne.kind==="loon"?Bp[Xp]<6&&_a(pt[Xp],Bp[Xp]++,si,Ps,Ls,Li,Li,Li,.05*Ht(Fn*1.7+ne.i),Il*.6-zp,.1*Ht(Fn*1.3+ne.i*2)):ne.fly<0&&Wt(Xt)>24?_a(Ge,Kg++,si,Ps,Ls,Li,Li*s1,Li,0,-zp+Il,i1):_a(Le,Zg++,si,Ps,Ls,Li,Li*s1,Li,0,-zp+Il,i1);let r1=Ps/wn[1];_a(St,s_,si-wn[0]*r1,0,Ls-wn[2]*r1,1.5*Li,1,1.15*Li)}),pt.forEach((ne,Xt)=>{ne.count=Bp[Xt],ne.instanceMatrix.needsUpdate=!0}),St.count=rr,Le.count=Zg,Ge.count=Kg,Ge.instanceMatrix.needsUpdate=Le.instanceMatrix.needsUpdate=St.instanceMatrix.needsUpdate=!0,S.step(A,Fn),c.puffT-=A,c.puffT<=0&&R.wet>.35&&!c.wet&&c.speed>3&&c.y<.1&&Se<0){c.puffT=.11-.07*ci(1,Wt(c.drift)*4),c.side=!c.side;let ne=c.side?1:-1;tn.drops(mn.set(Ws+ne*1,.12,Or+1.7*c.f),1,.9,!0)}if(c.puffT<=0&&Xg&&!c.wet&&c.speed>1&&c.y<.1&&Se<0){c.puffT=(bt?.14:.34)/c.speed,c.side=!c.side;let ne=He.find(Xt=>Xt.t>=Xt.life);if(ne){let Xt=c.side?1:-1,On=ls(c.yaw-c.spin),si=Ht(c.yaw-c.spin),Ps=Xt*.98,Ls=1.75+ii()*.3;Object.assign(ne,{t:0,life:.75+ii()*.5,x:Ws+Ps*On-Ls*si,y:.16,z:Or+Ls*On+Ps*si,vx:Xt*(.9+ii()*1.9)+c.vo*.4,vy:.5+ii()*1,vz:-c.speed*_r*.8,size:.3+ii()*.32,r:ii()*6})}}rr=0,He.forEach(ne=>{if(ne.t+=A,ne.t>=ne.life)return;let Xt=rr++,On=ne.t/ne.life,si=ne.size*ci(1,On*5)*(.45+On*1.5)*ci(1,(1-On)*2.2);ne.vz*=Ml(-1.5*A),ne.vx*=Ml(-1.2*A),ne.x+=ne.vx*A,ne.y+=ne.vy*A,ne.z+=ne.vz*A,_a(st,Xt,ne.x,ne.y,ne.z,si,si*.86,si,ne.r+On*1.5,ne.r,On)}),st.count=rr,st.instanceMatrix.needsUpdate=!0,rr=0,Te.forEach(ne=>{if(ne.t+=A,ne.t>=ne.life)return;let Xt=rr++;ne.vy-=9*A,ne.x+=ne.vx*A,ne.y+=ne.vy*A,ne.z+=ne.vz*A;let On=ne.size*ci(1,(1-ne.t/ne.life)*3);_a(Dt,Xt,ne.x,ne.y,ne.z,On*1.25,On*(.75+Xt%3*.15),On,ne.t*7,ne.t*5,Xt)}),Dt.count=rr,Dt.instanceMatrix.needsUpdate=!0,rr=0,qe.forEach(ne=>{if(ne.t+=A,ne.t>=ne.life||ne.y<0){ne.t=9;return}let Xt=rr++;ne.vy-=12*A,ne.x+=ne.vx*A,ne.y+=ne.vy*A,ne.z+=ne.vz*A;let On=ne.size*ci(1,(1-ne.t/ne.life)*3);_a(Be,Xt,ne.x,ne.y,ne.z,On,On*1.25,On,ne.t*4,0,0)}),Be.count=rr,Be.instanceMatrix.needsUpdate=!0;let Hp=en.step(A,Fn);if(Hp&&!c.wet&&J&&wc(),c.wet=Hp&&!(O.up&&c.y>.6),Hp&&c.speed>1&&(c.sprayT=(c.sprayT||0)-A)<0){c.sprayT=.045,c.side=!c.side;let ne=c.side?1:-1;tn.drops(mn.set(Ws+ne*1.05,.15,Or+(ii()-.4)*3),1,1.8)}let jv=(c.place!==2?1:J?.55:0)*bl(c.f*(on(c.s+16*c.f)-on(c.s)),16);c.camYaw+=(jv-c.camYaw)*Rs(3,A),c.view+=((J?1:0)-c.view)*Rs(2.6,A),Wt(c.view-(J?1:0))<.002&&(c.view=J?1:0);let br=c.view,wa=Dn(Ke.c.tall||0,1.25*bs(O.k)),Qv=Cn(pi+.86+(c.place===2?0:.1*Ht(Fn*.25)),0,br),jg=Cn(10.4+2.6*wa,9.3+2.4*wa+1.1*Dn(0,Ke.back-2.95),br)+Ht(br*pi)*2.5,e_=Cn(2.3+.5*wa,4.7+2.1*wa,br),t_=Cn(1,hi,br),Qg=(c.run-Ti.at)*c.f,n_=J&&c.place===3&&rt.lane===1?bs((Qg+14)/10)*bs((32-Qg)/9):0,e1=on(c.s)+t_*c.o,Vp=c.camYaw-c.look,t1=Vp+Qv;i.position.set(e1-Ht(t1)*jg,e_+.8*Ht(c.look)**2-en.low()*Cn(.7,2,Ke.c.tall||0)-n_*2.1*wa,Or+ls(t1)*jg);let n1=Cn(0,7,br);Is.set(e1+Ht(Vp)*n1,Cn(.1+1.1*wa,1.15+.3*wa,br),Or-ls(Vp)*n1),i.lookAt(Is);let Wp=J&&en.camera(Og,kg);if(c.peek+=((Wp?1:0)-c.peek)*Rs(en.cutting?6:Wp?2.6:3.2,A),!Wp&&c.peek<.003&&(c.peek=0),c.peek>0){let ne=c.peek*c.peek*(3-2*c.peek);i.position.lerp(Og,ne),Is.lerp(kg,ne)}if(c.place===2&&(c.quake=Dn(0,c.quake-A*1.6),i.position.y+=Du(i.position.z)+.1*c.quake*Ht(Fn*38),Is.y+=Du(Is.z)+.55*br*(1-c.peek)),c.place===3){let ne=Kr(Ws,Or),Xt=Kr(i.position.x,i.position.z);i.position.y+=Cn(Dn(Cn(ne,Xt,.45),Xt-1.4),ne,c.peek),Is.y+=Cn(Cn(ne,Kr(Is.x,Is.z),.5),ne,c.peek)+1.1*en.gaze(A)*(1-c.peek)}if(O.up&&c.y>0&&!ft&&(i.position.y+=.5*c.y*(1-c.peek),Is.y+=.62*c.y*(1-c.peek)),O.quake>0&&(O.quake=Dn(0,O.quake-A*2.6),i.position.y+=.16*O.quake*Ht(Fn*40)),br<1){let ne=Is.x-i.position.x,Xt=Is.z-i.position.z,On=Sl(ne,Xt);Is.x+=Xt/On*1.15*(1-br),Is.z-=ne/On*1.15*(1-br)}i.lookAt(Is),i.updateMatrixWorld();let Mh=kt("hint"),wh=J&&en.hint(mn);wh&&(mn.y+=cc(mn.x,mn.z,i.position),mn.project(i),Mh.style.transform=`translate(${((mn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-mn.y)/2*innerHeight).toFixed(1)}px)`),wh!==Mh.on&&(Mh.on=wh,Mh.style.display=wh?"block":"none");let i_=c.mode==="collect",Eh=ee&&ht.robot===1&&Fc()||J&&i_&&c.stage==="go"&&c.f>0&&!bt&&_e.t<0&&(en.hungry||(c.tally.high||0)<5&&ie.some(ne=>!ne.gone&&It(ne)&&ne.fly<0&&Kt(ne)>-1&&Kt(ne)<9&&Ot(ne)&&Wt(Ut(ne)-Ws)<4.2)),Th=kt("tap");Eh&&(tn.mateHead(mn),mn.y+=cc(mn.x,mn.z,i.position),mn.project(i),Th.style.transform=`translate(${((mn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-mn.y)/2*innerHeight).toFixed(1)}px)`),Eh!==Th.on&&(Th.on=Eh,Th.className=Eh?"on":"");let Gp=ee&&Fc();Gp!==O.shown&&(O.shown=Gp,document.body.classList.toggle("botready",Gp));let qp=J&&c.stage==="go"&&c.run<ni-58&&!en.cutting&&!en.tied&&(c.f<0||bt||c.run>14&&zt());qp!==c.able&&(c.able=qp,document.body.classList.toggle("turnable",qp)),w.update(c.s,i.position,Fn,!J,c.back),R.step(A),jd(J&&Se<0&&!!Ke.c.engine&&!O.up,An(Wt(c.vo)/8,0,1),Ke.c.engine)}let qv=function(){this.array=null};for(let A of M)A.root.traverse(J=>{if(J.geometry&&J.geometry.boundingSphere)for(let ee of[...Object.values(J.geometry.attributes),J.geometry.index])ee&&ee.onUpload(qv)});n.addEventListener("webglcontextlost",()=>location.reload()),ht.car!=="ute"&&ht.car!=="dino"&&await ue.load(ht.car).catch(()=>{ht.car="ute"});for(let A of M)A.showAll(!0);Tt(Ee),fe.colour([24,154,148]),D.visible=!0,re.show(Qs.map(A=>A.id)),Tl(.016),L.forEach(A=>{A.g.visible=!0}),ye.visible=ue.shade.visible=Ie.visible=P.root.visible=de.visible=oe.visible=D.visible=ge.visible=!0,S.showAll(!0),en.showAll(!0),R.showAll(!0);for(let A of[Le,Ge,St,...pt,st,Dt,Be])A.count=1;e.compile(t,i),e.render(t,i),Ug(0),ti.step(.016),y.visible=!0,e.compile(ti.scene,ti.camera),ti.paint(),ti.close(),Vs.dispose(),Vs=null,R.showAll(!1),ue.shade.visible=Ie.visible=P.root.visible=de.visible=oe.visible=!1,S.showAll(!1),Tt(et(ht.car)),D.visible=ge.visible=!1,vt(),qn(0),jn(0,!0),Tl(.016);for(let A of M)A.showAll(!1);en.showAll(!1),Yn(ht.place),c.camYaw=ms(c.s),en.fresh(),R.force("sun"),Tl(.016),document.body.className="title",kt("loading").remove();let Np=performance.now(),Hg=0;window.ASSETS||fetch(Cp("people.bin")).then(A=>A.ok?A.arrayBuffer():Promise.reject(A.status)).then(A=>{Y=zm(uc(A)),ti.redress()}).catch(()=>{});function Vg(A){requestAnimationFrame(Vg);let J=An((A-Np)/1e3,.001,.05);Np=A;let ee=performance.now();vr.tick(A,Hg),Q.on?Rn(J):ti.S.on?(Rn(J),ti.step(J),ti.paint()):(c.paused?Rn(J):Tl(J),e.render(t,i)),Hg=performance.now()-ee}requestAnimationFrame(Vg);let Wg=e.getContext(),Gg=Wg.getExtension("WEBGL_debug_renderer_info"),qg=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);ei=`${qg?"Chromium "+qg[1]:"browser ?"} \xB7 ${Gg?Wg.getParameter(Gg.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,Xi(),window.__game={yard:Q,pad:Rn,bot:P,B:O,canStand:Fc,noRoom:gh,standUp:xh,foldUp:yh,robotPress:zg,tailKey:oe,flyKey:de,fork:rt,gap:Hn,mid:Jn,laneX:Va,hillAt:Kr,split:Nn,wool:ge,coinX:Ut,layCoins:an,heave:Du,ute:y,roadX:on,settle:Yn,lands:M,mount:Tt,ride:fe,garage:ue,bring:We,quick:et,get car(){return Ke},pal:S,treats:dn,toys:re,spring:_e,tap:Yt,turnRound:ri,grabCoin:G,coinS:Pt,ahead:Kt,full:q,gift:D,about:Xi,get riding(){return Ae},G:c,coins:ie,renderer:e,stats:vr,ptr:Je,camera:i,step:Tl,scene:t,level:en,go:ui,act:tn,choose:W,stick:lt,builder:ti,saved:ht,dress:vt,buddy:Z,driver:k,weather:R},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(A=>A.json()).then(({version:A})=>{A!==29&&new URLSearchParams(location.search).get("v")!==String(A)&&location.replace(`?v=${A}`)}).catch(()=>{})}o3();})();
