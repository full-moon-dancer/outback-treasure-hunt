/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var Uv=Object.defineProperty;var Fv=(n,e)=>{for(var t in e)Uv(n,t,{get:e[t],enumerable:!0})};var x1=0,l0=1,y1=2;var ou=1,v1=2,Xl=3,ko=0,Zi=1,Br=2,Ra=0,Yl=1,c0=2,u0=3,h0=4,Af=5;var Ca=100,_1=101,b1=102,S1=103,M1=104,au=200,Rf=201,Cf=202,w1=203,f0=204,d0=205,E1=206,T1=207,A1=208,R1=209,C1=210,I1=211,P1=212,L1=213,D1=214,Yh=0,$h=1,Jh=2,kl=3,Zh=4,Kh=5,jh=6,Qh=7,p0=0,N1=1,U1=2,Hr=0,m0=1,g0=2,x0=3,y0=4,v0=5,_0=6,b0=7;var S0=300,mo=301,zo=302,lu=303,cu=304,Do=1e3,Ur=1001,ef=1002,ui=1003,If=1004;var M0=1005;var Si=1006,F1=1007;var sr=1008;var Vs=1009,w0=1010,E0=1011,$l=1012,Pf=1013,Mr=1014,Ws=1015,wr=1016,Lf=1017,Df=1018,Ia=1020,T0=35902,A0=35899,R0=1021,C0=1022,vs=1023,Or=1026,Vr=1027,Jl=1028,Nf=1029,Bo=1030,Uf=1031;var Ff=1033,uu=33776,hu=33777,fu=33778,du=33779,Of=35840,kf=35841,zf=35842,Bf=35843,Hf=36196,Vf=37492,Wf=37496,Gf=37488,qf=37489,pu=37490,Xf=37491,Yf=37808,$f=37809,Jf=37810,Zf=37811,Kf=37812,jf=37813,Qf=37814,ed=37815,td=37816,nd=37817,id=37818,sd=37819,rd=37820,od=37821,ad=36492,ld=36494,cd=36495,ud=36283,hd=36284,mu=36285,fd=36286;var Vc=2300,tf=2301,Gh=2302,n0=2303,i0=2400,s0=2401,r0=2402;var O1=3200;var I0=0,k1=1,go="",zs="srgb",Ma="srgb-linear",Wc="linear",Kn="srgb";var qh=7680;var z1=519,B1=512,H1=513,V1=514,P0=515,W1=516,G1=517,L0=518,D0=519,q1=35044,Pa=35048;var N0="300 es",nr=2e3,Gc=2001;function Ov(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var kv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kv.Float16Array=Float16Array);function zv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function X1(){let n=zl("canvas");return n.style.display="block",n}var Gg={},Bl=null;function U0(...n){let e="THREE."+n.shift();Bl?Bl("log",e,...n):console.log(e,...n)}function Y1(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function hn(...n){n=Y1(n);let e="THREE."+n.shift();if(Bl)Bl("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ln(...n){n=Y1(n);let e="THREE."+n.shift();if(Bl)Bl("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Fr(...n){let e=n.join(" ");e in Gg||(Gg[e]=!0,hn(...n))}function $1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var J1={[Yh]:Yh,[Jh]:jh,[Zh]:Zh,[kl]:Kh,[$h]:$h,[jh]:Jh,[Qh]:Qh,[Kh]:kl},kr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},is=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dp=Math.PI/180,nf=180/Math.PI;function gu(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(is[n&255]+is[n>>8&255]+is[n>>16&255]+is[n>>24&255]+"-"+is[e&255]+is[e>>8&255]+"-"+is[e>>16&15|64]+is[e>>24&255]+"-"+is[t&63|128]+is[t>>8&255]+"-"+is[t>>16&255]+is[t>>24&255]+is[i&255]+is[i>>8&255]+is[i>>16&255]+is[i>>24&255]).toLowerCase()}function Nn(n,e,t){return Math.max(e,Math.min(t,n))}function Bv(n,e){return(n%e+e)%e}function Np(n,e,t){return(1-t)*n+t*e}function dd(n){return Math.pow(2,Math.floor(Math.log2(n)))}function F0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hv(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=F0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Vv(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=F0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var H0=class H0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Nn(this.x,e.x,t.x),this.y=Nn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Nn(this.x,e,t),this.y=Nn(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Nn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};H0.prototype.isVector2=!0;var Mn=H0,jn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let a=i[s+0],u=i[s+1],g=i[s+2],m=i[s+3],p=r[o+0],x=r[o+1],v=r[o+2],w=r[o+3];if(m!==w||a!==p||u!==x||g!==v){let d=a*p+u*x+g*v+m*w;d<0&&(p=-p,x=-x,v=-v,w=-w,d=-d);let h=1-l;if(d<.9995){let b=Math.acos(d),_=Math.sin(b);h=Math.sin(h*b)/_,l=Math.sin(l*b)/_,a=a*h+p*l,u=u*h+x*l,g=g*h+v*l,m=m*h+w*l}else{a=a*h+p*l,u=u*h+x*l,g=g*h+v*l,m=m*h+w*l;let b=1/Math.sqrt(a*a+u*u+g*g+m*m);a*=b,u*=b,g*=b,m*=b}}e[t]=a,e[t+1]=u,e[t+2]=g,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,o){let l=i[s],a=i[s+1],u=i[s+2],g=i[s+3],m=r[o],p=r[o+1],x=r[o+2],v=r[o+3];return e[t]=l*v+g*m+a*x-u*p,e[t+1]=a*v+g*p+u*m-l*x,e[t+2]=u*v+g*x+l*p-a*m,e[t+3]=g*v-l*m-a*p-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,u=l(i/2),g=l(s/2),m=l(r/2),p=a(i/2),x=a(s/2),v=a(r/2);switch(o){case"XYZ":this._x=p*g*m+u*x*v,this._y=u*x*m-p*g*v,this._z=u*g*v+p*x*m,this._w=u*g*m-p*x*v;break;case"YXZ":this._x=p*g*m+u*x*v,this._y=u*x*m-p*g*v,this._z=u*g*v-p*x*m,this._w=u*g*m+p*x*v;break;case"ZXY":this._x=p*g*m-u*x*v,this._y=u*x*m+p*g*v,this._z=u*g*v+p*x*m,this._w=u*g*m-p*x*v;break;case"ZYX":this._x=p*g*m-u*x*v,this._y=u*x*m+p*g*v,this._z=u*g*v-p*x*m,this._w=u*g*m+p*x*v;break;case"YZX":this._x=p*g*m+u*x*v,this._y=u*x*m+p*g*v,this._z=u*g*v-p*x*m,this._w=u*g*m-p*x*v;break;case"XZY":this._x=p*g*m-u*x*v,this._y=u*x*m-p*g*v,this._z=u*g*v+p*x*m,this._w=u*g*m+p*x*v;break;default:hn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],u=t[2],g=t[6],m=t[10],p=i+l+m;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(g-a)*x,this._y=(r-u)*x,this._z=(o-s)*x}else if(i>l&&i>m){let x=2*Math.sqrt(1+i-l-m);this._w=(g-a)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+u)/x}else if(l>m){let x=2*Math.sqrt(1+l-i-m);this._w=(r-u)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(a+g)/x}else{let x=2*Math.sqrt(1+m-i-l);this._w=(o-s)/x,this._x=(r+u)/x,this._y=(a+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,u=t._z,g=t._w;return this._x=i*g+o*l+s*u-r*a,this._y=s*g+o*a+r*l-i*u,this._z=r*g+o*u+i*a-s*l,this._w=o*g-i*l-s*a-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let u=Math.acos(l),g=Math.sin(u);a=Math.sin(a*u)/g,t=Math.sin(t*u)/g,this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V0=class V0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,u=2*(o*s-l*i),g=2*(l*t-r*s),m=2*(r*i-o*t);return this.x=t+a*u+o*m-l*g,this.y=i+a*g+l*u-r*m,this.z=s+a*m+r*g-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Nn(this.x,e.x,t.x),this.y=Nn(this.y,e.y,t.y),this.z=Nn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Nn(this.x,e,t),this.y=Nn(this.y,e,t),this.z=Nn(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-i*a,this.z=i*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Up.copy(this).projectOnVector(e),this.sub(Up)}reflect(e){return this.sub(Up.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Nn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};V0.prototype.isVector3=!0;var fe=V0,Up=new fe,qg=new jn,W0=class W0{constructor(e,t,i,s,r,o,l,a,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,u)}set(e,t,i,s,r,o,l,a,u){let g=this.elements;return g[0]=e,g[1]=s,g[2]=l,g[3]=t,g[4]=r,g[5]=a,g[6]=i,g[7]=o,g[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],a=i[6],u=i[1],g=i[4],m=i[7],p=i[2],x=i[5],v=i[8],w=s[0],d=s[3],h=s[6],b=s[1],_=s[4],S=s[7],T=s[2],y=s[5],f=s[8];return r[0]=o*w+l*b+a*T,r[3]=o*d+l*_+a*y,r[6]=o*h+l*S+a*f,r[1]=u*w+g*b+m*T,r[4]=u*d+g*_+m*y,r[7]=u*h+g*S+m*f,r[2]=p*w+x*b+v*T,r[5]=p*d+x*_+v*y,r[8]=p*h+x*S+v*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],u=e[7],g=e[8];return t*o*g-t*l*u-i*r*g+i*l*a+s*r*u-s*o*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],u=e[7],g=e[8],m=g*o-l*u,p=l*a-g*r,x=u*r-o*a,v=t*m+i*p+s*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/v;return e[0]=m*w,e[1]=(s*u-g*i)*w,e[2]=(l*i-s*o)*w,e[3]=p*w,e[4]=(g*t-s*a)*w,e[5]=(s*r-l*t)*w,e[6]=x*w,e[7]=(i*a-u*t)*w,e[8]=(o*t-i*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){let a=Math.cos(r),u=Math.sin(r);return this.set(i*a,i*u,-i*(a*o+u*l)+o+e,-s*u,s*a,-s*(-u*o+a*l)+l+t,0,0,1),this}scale(e,t){return Fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fp.makeScale(e,t)),this}rotate(e){return Fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fp.makeRotation(-e)),this}translate(e,t){return Fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};W0.prototype.isMatrix3=!0;var gn=W0,Fp=new gn,Xg=new gn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yg=new gn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wv(){let n={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kn&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kn&&(s.r=Ol(s.r),s.g=Ol(s.g),s.b=Ol(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===go?Wc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ma]:{primaries:e,whitePoint:i,transfer:Wc,toXYZ:Xg,fromXYZ:Yg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zs},outputColorSpaceConfig:{drawingBufferColorSpace:zs}},[zs]:{primaries:e,whitePoint:i,transfer:Kn,toXYZ:Xg,fromXYZ:Yg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zs}}}),n}var Dn=Wv();function fo(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ol(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sl,sf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Sl===void 0&&(Sl=zl("canvas")),Sl.width=e.width,Sl.height=e.height;let s=Sl.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Sl}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fo(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fo(t[i]/255)*255):t[i]=fo(t[i]);return{data:t,width:e.width,height:e.height}}else return hn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gv=0,Hl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=gu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Op(s[o].image)):r.push(Op(s[o]))}else r=Op(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Op(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(hn("Texture: Unable to serialize Texture."),{})}var qv=0,kp=new fe,xs=class n extends kr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ur,s=Ur,r=Si,o=sr,l=vs,a=Vs,u=n.DEFAULT_ANISOTROPY,g=go){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=gu(),this.name="",this.source=new Hl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Mn(0,0),this.repeat=new Mn(1,1),this.center=new Mn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kp).x}get height(){return this.source.getSize(kp).y}get depth(){return this.source.getSize(kp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){hn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){hn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==S0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Do:e.x=e.x-Math.floor(e.x);break;case Ur:e.x=e.x<0?0:1;break;case ef:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Do:e.y=e.y-Math.floor(e.y);break;case Ur:e.y=e.y<0?0:1;break;case ef:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xs.DEFAULT_IMAGE=null;xs.DEFAULT_MAPPING=S0;xs.DEFAULT_ANISOTROPY=1;var G0=class G0{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Nn(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,u=a[0],g=a[4],m=a[8],p=a[1],x=a[5],v=a[9],w=a[2],d=a[6],h=a[10];if(Math.abs(g-p)<.01&&Math.abs(m-w)<.01&&Math.abs(v-d)<.01){if(Math.abs(g+p)<.1&&Math.abs(m+w)<.1&&Math.abs(v+d)<.1&&Math.abs(u+x+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(u+1)/2,S=(x+1)/2,T=(h+1)/2,y=(g+p)/4,f=(m+w)/4,M=(v+d)/4;return _>S&&_>T?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=y/i,r=f/i):S>T?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=y/s,r=M/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=f/r,s=M/r),this.set(i,s,r,t),this}let b=Math.sqrt((d-v)*(d-v)+(m-w)*(m-w)+(p-g)*(p-g));return Math.abs(b)<.001&&(b=1),this.x=(d-v)/b,this.y=(m-w)/b,this.z=(p-g)/b,this.w=Math.acos((u+x+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Nn(this.x,e.x,t.x),this.y=Nn(this.y,e.y,t.y),this.z=Nn(this.z,e.z,t.z),this.w=Nn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Nn(this.x,e,t),this.y=Nn(this.y,e,t),this.z=Nn(this.z,e,t),this.w=Nn(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};G0.prototype.isVector4=!0;var ri=G0,rf=class extends kr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ri(0,0,e,t),this.scissorTest=!1,this.viewport=new ri(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xs({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ys=class extends rf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qc=class extends xs{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var of=class extends xs{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tf=class Tf{constructor(e,t,i,s,r,o,l,a,u,g,m,p,x,v,w,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,u,g,m,p,x,v,w,d)}set(e,t,i,s,r,o,l,a,u,g,m,p,x,v,w,d){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=l,h[13]=a,h[2]=u,h[6]=g,h[10]=m,h[14]=p,h[3]=x,h[7]=v,h[11]=w,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tf().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ml.setFromMatrixColumn(e,0).length(),r=1/Ml.setFromMatrixColumn(e,1).length(),o=1/Ml.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(s),u=Math.sin(s),g=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let p=o*g,x=o*m,v=l*g,w=l*m;t[0]=a*g,t[4]=-a*m,t[8]=u,t[1]=x+v*u,t[5]=p-w*u,t[9]=-l*a,t[2]=w-p*u,t[6]=v+x*u,t[10]=o*a}else if(e.order==="YXZ"){let p=a*g,x=a*m,v=u*g,w=u*m;t[0]=p+w*l,t[4]=v*l-x,t[8]=o*u,t[1]=o*m,t[5]=o*g,t[9]=-l,t[2]=x*l-v,t[6]=w+p*l,t[10]=o*a}else if(e.order==="ZXY"){let p=a*g,x=a*m,v=u*g,w=u*m;t[0]=p-w*l,t[4]=-o*m,t[8]=v+x*l,t[1]=x+v*l,t[5]=o*g,t[9]=w-p*l,t[2]=-o*u,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let p=o*g,x=o*m,v=l*g,w=l*m;t[0]=a*g,t[4]=v*u-x,t[8]=p*u+w,t[1]=a*m,t[5]=w*u+p,t[9]=x*u-v,t[2]=-u,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let p=o*a,x=o*u,v=l*a,w=l*u;t[0]=a*g,t[4]=w-p*m,t[8]=v*m+x,t[1]=m,t[5]=o*g,t[9]=-l*g,t[2]=-u*g,t[6]=x*m+v,t[10]=p-w*m}else if(e.order==="XZY"){let p=o*a,x=o*u,v=l*a,w=l*u;t[0]=a*g,t[4]=-m,t[8]=u*g,t[1]=p*m+w,t[5]=o*g,t[9]=x*m-v,t[2]=v*m-x,t[6]=l*g,t[10]=w*m+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xv,e,Yv)}lookAt(e,t,i){let s=this.elements;return Os.subVectors(e,t),Os.lengthSq()===0&&(Os.z=1),Os.normalize(),Co.crossVectors(i,Os),Co.lengthSq()===0&&(Math.abs(i.z)===1?Os.x+=1e-4:Os.z+=1e-4,Os.normalize(),Co.crossVectors(i,Os)),Co.normalize(),yh.crossVectors(Os,Co),s[0]=Co.x,s[4]=yh.x,s[8]=Os.x,s[1]=Co.y,s[5]=yh.y,s[9]=Os.y,s[2]=Co.z,s[6]=yh.z,s[10]=Os.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],a=i[8],u=i[12],g=i[1],m=i[5],p=i[9],x=i[13],v=i[2],w=i[6],d=i[10],h=i[14],b=i[3],_=i[7],S=i[11],T=i[15],y=s[0],f=s[4],M=s[8],R=s[12],I=s[1],N=s[5],q=s[9],U=s[13],V=s[2],z=s[6],H=s[10],A=s[14],G=s[3],B=s[7],D=s[11],Z=s[15];return r[0]=o*y+l*I+a*V+u*G,r[4]=o*f+l*N+a*z+u*B,r[8]=o*M+l*q+a*H+u*D,r[12]=o*R+l*U+a*A+u*Z,r[1]=g*y+m*I+p*V+x*G,r[5]=g*f+m*N+p*z+x*B,r[9]=g*M+m*q+p*H+x*D,r[13]=g*R+m*U+p*A+x*Z,r[2]=v*y+w*I+d*V+h*G,r[6]=v*f+w*N+d*z+h*B,r[10]=v*M+w*q+d*H+h*D,r[14]=v*R+w*U+d*A+h*Z,r[3]=b*y+_*I+S*V+T*G,r[7]=b*f+_*N+S*z+T*B,r[11]=b*M+_*q+S*H+T*D,r[15]=b*R+_*U+S*A+T*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],u=e[13],g=e[2],m=e[6],p=e[10],x=e[14],v=e[3],w=e[7],d=e[11],h=e[15],b=a*x-u*p,_=l*x-u*m,S=l*p-a*m,T=o*x-u*g,y=o*p-a*g,f=o*m-l*g;return t*(w*b-d*_+h*S)-i*(v*b-d*T+h*y)+s*(v*_-w*T+h*f)-r*(v*S-w*y+d*f)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],u=e[6],g=e[10];return t*(o*g-l*u)-i*(r*g-l*a)+s*(r*u-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],u=e[7],g=e[8],m=e[9],p=e[10],x=e[11],v=e[12],w=e[13],d=e[14],h=e[15],b=t*l-i*o,_=t*a-s*o,S=t*u-r*o,T=i*a-s*l,y=i*u-r*l,f=s*u-r*a,M=g*w-m*v,R=g*d-p*v,I=g*h-x*v,N=m*d-p*w,q=m*h-x*w,U=p*h-x*d,V=b*U-_*q+S*N+T*I-y*R+f*M;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/V;return e[0]=(l*U-a*q+u*N)*z,e[1]=(s*q-i*U-r*N)*z,e[2]=(w*f-d*y+h*T)*z,e[3]=(p*y-m*f-x*T)*z,e[4]=(a*I-o*U-u*R)*z,e[5]=(t*U-s*I+r*R)*z,e[6]=(d*S-v*f-h*_)*z,e[7]=(g*f-p*S+x*_)*z,e[8]=(o*q-l*I+u*M)*z,e[9]=(i*I-t*q-r*M)*z,e[10]=(v*y-w*S+h*b)*z,e[11]=(m*S-g*y-x*b)*z,e[12]=(l*R-o*N-a*M)*z,e[13]=(t*N-i*R+s*M)*z,e[14]=(w*_-v*T-d*b)*z,e[15]=(g*T-m*_+p*b)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,a=e.z,u=r*o,g=r*l;return this.set(u*o+i,u*l-s*a,u*a+s*l,0,u*l+s*a,g*l+i,g*a-s*o,0,u*a-s*l,g*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,u=r+r,g=o+o,m=l+l,p=r*u,x=r*g,v=r*m,w=o*g,d=o*m,h=l*m,b=a*u,_=a*g,S=a*m,T=i.x,y=i.y,f=i.z;return s[0]=(1-(w+h))*T,s[1]=(x+S)*T,s[2]=(v-_)*T,s[3]=0,s[4]=(x-S)*y,s[5]=(1-(p+h))*y,s[6]=(d+b)*y,s[7]=0,s[8]=(v+_)*f,s[9]=(d-b)*f,s[10]=(1-(p+w))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ml.set(s[0],s[1],s[2]).length(),l=Ml.set(s[4],s[5],s[6]).length(),a=Ml.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yr.copy(this);let u=1/o,g=1/l,m=1/a;return yr.elements[0]*=u,yr.elements[1]*=u,yr.elements[2]*=u,yr.elements[4]*=g,yr.elements[5]*=g,yr.elements[6]*=g,yr.elements[8]*=m,yr.elements[9]*=m,yr.elements[10]*=m,t.setFromRotationMatrix(yr),i.x=o,i.y=l,i.z=a,this}makePerspective(e,t,i,s,r,o,l=nr,a=!1){let u=this.elements,g=2*r/(t-e),m=2*r/(i-s),p=(t+e)/(t-e),x=(i+s)/(i-s),v,w;if(a)v=r/(o-r),w=o*r/(o-r);else if(l===nr)v=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(l===Gc)v=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=g,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=m,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=w,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=nr,a=!1){let u=this.elements,g=2/(t-e),m=2/(i-s),p=-(t+e)/(t-e),x=-(i+s)/(i-s),v,w;if(a)v=1/(o-r),w=o/(o-r);else if(l===nr)v=-2/(o-r),w=-(o+r)/(o-r);else if(l===Gc)v=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=g,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=m,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=v,u[14]=w,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Tf.prototype.isMatrix4=!0;var wn=Tf,Ml=new fe,yr=new wn,Xv=new fe(0,0,0),Yv=new fe(1,1,1),Co=new fe,yh=new fe,Os=new fe,$g=new wn,Jg=new jn,rs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],u=s[5],g=s[9],m=s[2],p=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Nn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Nn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-g,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-Nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-g,x),this._y=0);break;default:hn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $g.makeRotationFromQuaternion(e),this.setFromRotationMatrix($g,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jg.setFromEuler(this),this.setFromQuaternion(Jg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var Xc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$v=0,Zg=new fe,wl=new jn,ao=new wn,vh=new fe,Fc=new fe,Jv=new fe,Zv=new jn,Kg=new fe(1,0,0),jg=new fe(0,1,0),Qg=new fe(0,0,1),e1={type:"added"},Kv={type:"removed"},El={type:"childadded",child:null},zp={type:"childremoved",child:null},Bp=!0,Hp=!0,ir=class n extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=gu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new fe,t=new rs,i=new jn,s=new fe(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wn},normalMatrix:{value:new gn}}),this.matrix=new wn,this.matrixWorld=new wn,this.matrixAutoUpdate=Bp,this.matrixWorldAutoUpdate=Hp,this.matrixWorldNeedsUpdate=!1,this.layers=new Xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wl.setFromAxisAngle(e,t),this.quaternion.multiply(wl),this}rotateOnWorldAxis(e,t){return wl.setFromAxisAngle(e,t),this.quaternion.premultiply(wl),this}rotateX(e){return this.rotateOnAxis(Kg,e)}rotateY(e){return this.rotateOnAxis(jg,e)}rotateZ(e){return this.rotateOnAxis(Qg,e)}translateOnAxis(e,t){return Zg.copy(e).applyQuaternion(this.quaternion),this.position.add(Zg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kg,e)}translateY(e){return this.translateOnAxis(jg,e)}translateZ(e){return this.translateOnAxis(Qg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ao.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vh.copy(e):vh.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ao.lookAt(Fc,vh,this.up):ao.lookAt(vh,Fc,this.up),this.quaternion.setFromRotationMatrix(ao),s&&(ao.extractRotation(s.matrixWorld),wl.setFromRotationMatrix(ao),this.quaternion.premultiply(wl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ln("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(e1),El.child=e,this.dispatchEvent(El),El.child=null):ln("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kv),zp.child=e,this.dispatchEvent(zp),zp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ao.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ao.multiply(e.parent.matrixWorld)),e.applyMatrix4(ao),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(e1),El.child=e,this.dispatchEvent(El),El.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fc,e,Jv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fc,Zv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let u=0,g=a.length;u<g;u++){let m=a[u];r(e.shapes,m)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,u=this.material.length;a<u;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),u=o(e.textures),g=o(e.images),m=o(e.shapes),p=o(e.skeletons),x=o(e.animations),v=o(e.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),u.length>0&&(i.textures=u),g.length>0&&(i.images=g),m.length>0&&(i.shapes=m),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(l){let a=[];for(let u in l){let g=l[u];delete g.metadata,a.push(g)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hp=e}};ir.DEFAULT_UP=new fe(0,1,0);var _t=class extends ir{constructor(){super(),this.isGroup=!0,this.type="Group"}},jv={type:"move"},Vl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new fe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new fe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new fe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new fe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let w of e.hand.values()){let d=t.getJointPose(w,i),h=this._getHandJoint(u,w);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let g=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],p=g.position.distanceTo(m.position),x=.02,v=.005;u.inputState.pinching&&p>x+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=x-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(jv)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Z1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Vp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Wn=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zs){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Dn.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Dn.workingColorSpace){if(e=Bv(e,1),t=Nn(t,0,1),i=Nn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Vp(o,r,e+1/3),this.g=Vp(o,r,e),this.b=Vp(o,r,e-1/3)}return Dn.colorSpaceToWorking(this,s),this}setStyle(e,t=zs){function i(r){r!==void 0&&parseFloat(r)<1&&hn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:hn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);hn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zs){let i=Z1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):hn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}copyLinearToSRGB(e){return this.r=Ol(e.r),this.g=Ol(e.g),this.b=Ol(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zs){return Dn.workingToColorSpace(ss.copy(this),e),Math.round(Nn(ss.r*255,0,255))*65536+Math.round(Nn(ss.g*255,0,255))*256+Math.round(Nn(ss.b*255,0,255))}getHexString(e=zs){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dn.workingColorSpace){Dn.workingToColorSpace(ss.copy(this),t);let i=ss.r,s=ss.g,r=ss.b,o=Math.max(i,s,r),l=Math.min(i,s,r),a,u,g=(l+o)/2;if(l===o)a=0,u=0;else{let m=o-l;switch(u=g<=.5?m/(o+l):m/(2-o-l),o){case i:a=(s-r)/m+(s<r?6:0);break;case s:a=(r-i)/m+2;break;case r:a=(i-s)/m+4;break}a/=6}return e.h=a,e.s=u,e.l=g,e}getRGB(e,t=Dn.workingColorSpace){return Dn.workingToColorSpace(ss.copy(this),t),e.r=ss.r,e.g=ss.g,e.b=ss.b,e}getStyle(e=zs){Dn.workingToColorSpace(ss.copy(this),e);let t=ss.r,i=ss.g,s=ss.b;return e!==zs?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(ya),vr.s===0&&(vr.h=ya.h),ya.s===0&&(ya.h=vr.h);let i=Np(vr.h,ya.h,t),s=Np(vr.s,ya.s,t),r=Np(vr.l,ya.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ss=new Wn;Wn.NAMES=Z1;var wa=class extends ir{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_r=new fe,lo=new fe,Wp=new fe,co=new fe,Tl=new fe,Al=new fe,t1=new fe,Gp=new fe,qp=new fe,Xp=new fe,Yp=new ri,$p=new ri,Jp=new ri,Yc=class n{constructor(e=new fe,t=new fe,i=new fe){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_r.subVectors(e,t),s.cross(_r);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_r.subVectors(s,t),lo.subVectors(i,t),Wp.subVectors(e,t);let o=_r.dot(_r),l=_r.dot(lo),a=_r.dot(Wp),u=lo.dot(lo),g=lo.dot(Wp),m=o*u-l*l;if(m===0)return r.set(0,0,0),null;let p=1/m,x=(u*a-l*g)*p,v=(o*g-l*a)*p;return r.set(1-x-v,v,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,co)===null?!1:co.x>=0&&co.y>=0&&co.x+co.y<=1}static getInterpolation(e,t,i,s,r,o,l,a){return this.getBarycoord(e,t,i,s,co)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,co.x),a.addScaledVector(o,co.y),a.addScaledVector(l,co.z),a)}static getInterpolatedAttribute(e,t,i,s,r,o){return Yp.setScalar(0),$p.setScalar(0),Jp.setScalar(0),Yp.fromBufferAttribute(e,t),$p.fromBufferAttribute(e,i),Jp.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yp,r.x),o.addScaledVector($p,r.y),o.addScaledVector(Jp,r.z),o}static isFrontFacing(e,t,i,s){return _r.subVectors(i,t),lo.subVectors(e,t),_r.cross(lo).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _r.subVectors(this.c,this.b),lo.subVectors(this.a,this.b),_r.cross(lo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,l;Tl.subVectors(s,i),Al.subVectors(r,i),Gp.subVectors(e,i);let a=Tl.dot(Gp),u=Al.dot(Gp);if(a<=0&&u<=0)return t.copy(i);qp.subVectors(e,s);let g=Tl.dot(qp),m=Al.dot(qp);if(g>=0&&m<=g)return t.copy(s);let p=a*m-g*u;if(p<=0&&a>=0&&g<=0&&a-g>0)return o=a/(a-g),t.copy(i).addScaledVector(Tl,o);Xp.subVectors(e,r);let x=Tl.dot(Xp),v=Al.dot(Xp);if(v>=0&&x<=v)return t.copy(r);let w=x*u-a*v;if(w<=0&&u>=0&&v<=0)return l=u/(u-v),t.copy(i).addScaledVector(Al,l);let d=g*v-x*m;if(d<=0&&m-g>=0&&x-v>=0)return t1.subVectors(r,s),l=(m-g)/(m-g+(x-v)),t.copy(s).addScaledVector(t1,l);let h=1/(d+w+p);return o=w*h,l=p*h,t.copy(i).addScaledVector(Tl,o).addScaledVector(Al,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zr=class{constructor(e=new fe(1/0,1/0,1/0),t=new fe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(br.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(br.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=br.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,br):br.fromBufferAttribute(r,o),br.applyMatrix4(e.matrixWorld),this.expandByPoint(br);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_h.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_h.copy(i.boundingBox)),_h.applyMatrix4(e.matrixWorld),this.union(_h)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,br),br.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Oc),bh.subVectors(this.max,Oc),Rl.subVectors(e.a,Oc),Cl.subVectors(e.b,Oc),Il.subVectors(e.c,Oc),!Zp(Qv,Rl,Cl,Il,bh)))return!1;Io.subVectors(Cl,Rl),Po.subVectors(Il,Cl),va.subVectors(Rl,Il);let t=[0,-Io.z,Io.y,0,-Po.z,Po.y,0,-va.z,va.y,Io.z,0,-Io.x,Po.z,0,-Po.x,va.z,0,-va.x,-Io.y,Io.x,0,-Po.y,Po.x,0,-va.y,va.x,0];return Zp(t,Rl,Cl,Il,bh)?(Sh.crossVectors(Io,Po),t=[Sh.x,Sh.y,Sh.z],Zp(t,Rl,Cl,Il,bh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,br).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(br).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(uo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),uo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),uo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),uo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),uo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),uo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),uo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),uo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(uo),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},uo=[new fe,new fe,new fe,new fe,new fe,new fe,new fe,new fe],br=new fe,_h=new zr,Rl=new fe,Cl=new fe,Il=new fe,Io=new fe,Po=new fe,va=new fe,Oc=new fe,bh=new fe,Sh=new fe,_a=new fe,Qv=[1,0,0,0,1,0,0,0,1];function Zp(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){_a.fromArray(n,r);let l=s.x*Math.abs(_a.x)+s.y*Math.abs(_a.y)+s.z*Math.abs(_a.z),a=e.dot(_a),u=t.dot(_a),g=i.dot(_a);if(Math.max(-Math.max(a,u,g),Math.min(a,u,g))>l)return!1}return!0}var Pi=new fe,Mh=new Mn,e_=0,Xn=class extends kr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=q1,this.updateRanges=[],this.gpuType=Ws,this.version=0,this._normalizationScale=e!==void 0?F0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mh.fromBufferAttribute(this,t),Mh.applyMatrix3(e),this.setXY(t,Mh.x,Mh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pi.fromBufferAttribute(this,t),Pi.applyMatrix3(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pi.fromBufferAttribute(this,t),Pi.applyMatrix4(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pi.fromBufferAttribute(this,t),Pi.applyNormalMatrix(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pi.fromBufferAttribute(this,t),Pi.transformDirection(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hv(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vv(e,this.array)}};var $c=class extends Xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Jc=class extends Xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ti=class extends Xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},t_=new zr,kc=new fe,Kp=new fe,No=class{constructor(e=new fe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):t_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kc.subVectors(e,this.center);let t=kc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(kc,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kc.copy(e.center).add(Kp)),this.expandByPoint(kc.copy(e.center).sub(Kp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},n_=0,tr=new wn,jp=new ir,Pl=new fe,ks=new zr,zc=new zr,Dr=new fe,wh=new fe,Eh=new fe,Mi=class n extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=gu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ov(e)?Jc:$c)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new gn().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tr.makeRotationFromQuaternion(e),this.applyMatrix4(tr),this}rotateX(e){return tr.makeRotationX(e),this.applyMatrix4(tr),this}rotateY(e){return tr.makeRotationY(e),this.applyMatrix4(tr),this}rotateZ(e){return tr.makeRotationZ(e),this.applyMatrix4(tr),this}translate(e,t,i){return tr.makeTranslation(e,t,i),this.applyMatrix4(tr),this}scale(e,t,i){return tr.makeScale(e,t,i),this.applyMatrix4(tr),this}lookAt(e){return jp.lookAt(e),jp.updateMatrix(),this.applyMatrix4(jp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pl).negate(),this.translate(Pl.x,Pl.y,Pl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ti(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&hn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ln("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new fe(-1/0,-1/0,-1/0),new fe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ks.setFromBufferAttribute(r),this.morphTargetsRelative?(wh.addVectors(this.boundingBox.min,ks.min),Eh.addVectors(this.boundingBox.max,ks.max),this.boundingBox.expandByPoint(wh),this.boundingBox.expandByPoint(Eh)):(this.boundingBox.expandByPoint(ks.min),this.boundingBox.expandByPoint(ks.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ln('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new No);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ln("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new fe,1/0);return}if(e){let i=this.boundingSphere.center;if(ks.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];zc.setFromBufferAttribute(l),this.morphTargetsRelative?(wh.addVectors(ks.min,zc.min),Eh.addVectors(ks.max,zc.max),ks.expandByPoint(wh),ks.expandByPoint(Eh)):(ks.expandByPoint(zc.min),ks.expandByPoint(zc.max))}ks.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Dr.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Dr));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let u=0,g=l.count;u<g;u++)Dr.fromBufferAttribute(l,u),a&&(Pl.fromBufferAttribute(e,u),Dr.add(Pl)),s=Math.max(s,i.distanceToSquared(Dr))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ln('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ln("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],a=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)l[R]=new fe,a[R]=new fe;let g=new fe,m=new fe,p=new fe,x=new Mn,v=new Mn,w=new Mn,d=new fe,h=new fe;function b(R,I,N){u[R]=u[I]=u[N]=1,g.fromBufferAttribute(i,R),m.fromBufferAttribute(i,I),p.fromBufferAttribute(i,N),x.fromBufferAttribute(r,R),v.fromBufferAttribute(r,I),w.fromBufferAttribute(r,N),m.sub(g),p.sub(g),v.sub(x),w.sub(x);let q=1/(v.x*w.y-w.x*v.y);isFinite(q)&&(d.copy(m).multiplyScalar(w.y).addScaledVector(p,-v.y).multiplyScalar(q),h.copy(p).multiplyScalar(v.x).addScaledVector(m,-w.x).multiplyScalar(q),l[R].add(d),l[I].add(d),l[N].add(d),a[R].add(h),a[I].add(h),a[N].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,I=_.length;R<I;++R){let N=_[R],q=N.start,U=N.count;for(let V=q,z=Math.min(e.count,q+U);V<z;V+=3)b(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let S=new fe,T=new fe,y=new fe,f=new fe;function M(R){y.fromBufferAttribute(s,R),f.copy(y);let I=l[R];S.copy(I),S.sub(y.multiplyScalar(y.dot(I))).normalize(),S.lengthSq()===0&&(Math.abs(f.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(f,S).normalize()),T.crossVectors(f,I);let q=T.dot(a[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,q)}for(let R=0,I=i.count;R<I;++R)u[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let s=new fe,r=new fe,o=new fe,l=new fe,a=new fe,u=new fe,g=new fe,m=new fe;if(e)for(let p=0,x=e.count;p<x;p+=3){let v=e.getX(p+0),w=e.getX(p+1),d=e.getX(p+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,w),o.fromBufferAttribute(t,d),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),l.fromBufferAttribute(i,v),a.fromBufferAttribute(i,w),u.fromBufferAttribute(i,d),l.add(g),a.add(g),u.add(g),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(w,a.x,a.y,a.z),i.setXYZ(d,u.x,u.y,u.z)}else for(let p=0,x=t.count;p<x;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),i.setXYZ(p+0,g.x,g.y,g.z),i.setXYZ(p+1,g.x,g.y,g.z),i.setXYZ(p+2,g.x,g.y,g.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dr.fromBufferAttribute(e,t),Dr.normalize(),e.setXYZ(t,Dr.x,Dr.y,Dr.z)}toNonIndexed(){function e(l,a){let u=l.array,g=l.itemSize,m=l.normalized,p=new u.constructor(a.length*g),x=0,v=0;for(let w=0,d=a.length;w<d;w++){l.isInterleavedBufferAttribute?x=a[w]*l.data.stride+l.offset:x=a[w]*g;for(let h=0;h<g;h++)p[v++]=u[x++]}return new Xn(p,g,m)}if(this.index===null)return hn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],u=e(a,i);t.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let a=[],u=r[l];for(let g=0,m=u.length;g<m;g++){let p=u[g],x=e(p,i);a.push(x)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let u=o[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let u in a)a[u]!==void 0&&(e[u]=a[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let u=i[a];e.data.attributes[a]=u.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let u=this.morphAttributes[a],g=[];for(let m=0,p=u.length;m<p;m++){let x=u[m];g.push(x.toJSON(e.data))}g.length>0&&(s[a]=g,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let u in s){let g=s[u];this.setAttribute(u,g.clone(t))}let r=e.morphAttributes;for(let u in r){let g=[],m=r[u];for(let p=0,x=m.length;p<x;p++)g.push(m[p].clone(t));this.morphAttributes[u]=g}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,g=o.length;u<g;u++){let m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qp=new fe,i_=new fe,s_=new gn,Sr=class{constructor(e=new fe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Qp.subVectors(i,t).cross(i_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Qp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||s_.getNormalMatrix(e),s=this.coplanarPoint(Qp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},r_=0,Ea=class extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=gu(),this.name="",this.type="Material",this.blending=Yl,this.side=ko,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=f0,this.blendDst=d0,this.blendEquation=Ca,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wn(0,0,0),this.blendAlpha=0,this.depthFunc=kl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=z1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qh,this.stencilZFail=qh,this.stencilZPass=qh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){hn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){hn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Wn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Sr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Mn().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ho=new fe,e0=new fe,Th=new fe,Ah=new fe,af=class{constructor(e=new fe,t=new fe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ho)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ho.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ho.copy(this.origin).addScaledVector(this.direction,t),ho.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){e0.copy(e).add(t).multiplyScalar(.5),Th.copy(t).sub(e).normalize(),Ah.copy(this.origin).sub(e0);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Th),l=Ah.dot(this.direction),a=-Ah.dot(Th),u=Ah.lengthSq(),g=Math.abs(1-o*o),m,p,x,v;if(g>0)if(m=o*a-l,p=o*l-a,v=r*g,m>=0)if(p>=-v)if(p<=v){let w=1/g;m*=w,p*=w,x=m*(m+o*p+2*l)+p*(o*m+p+2*a)+u}else p=r,m=Math.max(0,-(o*p+l)),x=-m*m+p*(p+2*a)+u;else p=-r,m=Math.max(0,-(o*p+l)),x=-m*m+p*(p+2*a)+u;else p<=-v?(m=Math.max(0,-(-o*r+l)),p=m>0?-r:Math.min(Math.max(-r,-a),r),x=-m*m+p*(p+2*a)+u):p<=v?(m=0,p=Math.min(Math.max(-r,-a),r),x=p*(p+2*a)+u):(m=Math.max(0,-(o*r+l)),p=m>0?r:Math.min(Math.max(-r,-a),r),x=-m*m+p*(p+2*a)+u);else p=o>0?-r:r,m=Math.max(0,-(o*p+l)),x=-m*m+p*(p+2*a)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(e0).addScaledVector(Th,p),x}intersectSphere(e,t){if(e.radius<0)return null;ho.subVectors(e.center,this.origin);let i=ho.dot(this.direction),s=ho.dot(ho)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,a,u=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,p=this.origin;return u>=0?(i=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(i=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),g>=0?(r=(e.min.y-p.y)*g,o=(e.max.y-p.y)*g):(r=(e.max.y-p.y)*g,o=(e.min.y-p.y)*g),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(e.min.z-p.z)*m,a=(e.max.z-p.z)*m):(l=(e.max.z-p.z)*m,a=(e.min.z-p.z)*m),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ho)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,l=this.direction,a=l.x,u=l.y,g=l.z,m=e.x-o.x,p=e.y-o.y,x=e.z-o.z,v=t.x-o.x,w=t.y-o.y,d=t.z-o.z,h=i.x-o.x,b=i.y-o.y,_=i.z-o.z,S=Math.abs(a),T=Math.abs(u),y=Math.abs(g),f,M,R,I,N,q,U,V,z,H,A,G;if(S>=T&&S>=y?(R=a,q=m,z=v,G=h,a>=0?(f=u,M=g,I=p,N=x,U=w,V=d,H=b,A=_):(f=g,M=u,I=x,N=p,U=d,V=w,H=_,A=b)):T>=y?(R=u,q=p,z=w,G=b,u>=0?(f=g,M=a,I=x,N=m,U=d,V=v,H=_,A=h):(f=a,M=g,I=m,N=x,U=v,V=d,H=h,A=_)):(R=g,q=x,z=d,G=_,g>=0?(f=a,M=u,I=m,N=p,U=v,V=w,H=h,A=b):(f=u,M=a,I=p,N=m,U=w,V=v,H=b,A=h)),R===0)return null;let B=f/R,D=M/R,Z=1/R,ce=I-B*q,K=N-D*q,X=U-B*z,de=V-D*z,ge=H-B*G,Re=A-D*G,k=ge*de-Re*X,ne=ce*Re-K*ge,ue=X*K-de*ce;if(s){if(k<0||ne<0||ue<0)return null}else if((k<0||ne<0||ue<0)&&(k>0||ne>0||ue>0))return null;let le=k+ne+ue;if(le===0)return null;let ve=Z*(k*q+ne*z+ue*G);return(le>0?ve<0:ve>0)?null:this.at(ve/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lf=class extends Ea{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=p0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},n1=new wn,ba=new af,Rh=new No,i1=new fe,Ch=new fe,Ih=new fe,Ph=new fe,s1=new fe,r1=new fe,o1=new fe,Lh=new Mn,Dh=new Mn,Nh=new Mn,t0=new ri,Uh=new ri,a1=new fe,Fh=new fe,ft=class extends ir{constructor(e=new Mi,t=new lf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){Uh.setScalar(0);for(let u=0,g=o.length;u<g;u++){let m=a[u];m!==0&&(t0.fromBufferAttribute(o[u],t),l?Uh.addScaledVector(t0,m):Uh.addScaledVector(t0.sub(i),m))}i.add(Uh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rh.copy(i.boundingSphere),Rh.applyMatrix4(r),ba.copy(e.ray).recast(e.near),!(Rh.containsPoint(ba.origin)===!1&&(ba.intersectSphere(Rh,i1)===null||ba.origin.distanceToSquared(i1)>(e.far-e.near)**2))&&(n1.copy(r).invert(),ba.copy(e.ray).applyMatrix4(n1),!(i.boundingBox!==null&&ba.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ba)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,u=r.attributes.uv,g=r.attributes.uv1,m=r.attributes.normal,p=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(o))for(let v=0,w=p.length;v<w;v++){let d=p[v],h=o[d.materialIndex],b=Math.max(d.start,x.start),_=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let S=b,T=_;S<T;S+=3){let y=l.getX(S),f=l.getX(S+1),M=l.getX(S+2);s=Oh(this,h,e,i,u,g,m,y,f,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,x.start),w=Math.min(l.count,x.start+x.count);for(let d=v,h=w;d<h;d+=3){let b=l.getX(d),_=l.getX(d+1),S=l.getX(d+2);s=Oh(this,o,e,i,u,g,m,b,_,S),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let v=0,w=p.length;v<w;v++){let d=p[v],h=o[d.materialIndex],b=Math.max(d.start,x.start),_=Math.min(a.count,Math.min(d.start+d.count,x.start+x.count));for(let S=b,T=_;S<T;S+=3){let y=S,f=S+1,M=S+2;s=Oh(this,h,e,i,u,g,m,y,f,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,x.start),w=Math.min(a.count,x.start+x.count);for(let d=v,h=w;d<h;d+=3){let b=d,_=d+1,S=d+2;s=Oh(this,o,e,i,u,g,m,b,_,S),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function o_(n,e,t,i,s,r,o,l){let a;if(e.side===Zi?a=i.intersectTriangle(o,r,s,!0,l):a=i.intersectTriangle(s,r,o,e.side===ko,l),a===null)return null;Fh.copy(l),Fh.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(Fh);return u<t.near||u>t.far?null:{distance:u,point:Fh.clone(),object:n}}function Oh(n,e,t,i,s,r,o,l,a,u){n.getVertexAttribute("position",l,Ch),n.getVertexAttribute("position",a,Ih),n.getVertexAttribute("position",u,Ph);let g=o_(n,e,t,i,Ch,Ih,Ph,a1);if(g){let m=new fe;Yc.getBarycoord(a1,Ch,Ih,Ph,m),s&&(n.getVertexAttribute("uv",l,Lh),n.getVertexAttribute("uv",a,Dh),n.getVertexAttribute("uv",u,Nh),g.uv=new Mn().addScaledVector(Lh,m.x).addScaledVector(Dh,m.y).addScaledVector(Nh,m.z)),r&&(n.getVertexAttribute("uv1",l,Lh),n.getVertexAttribute("uv1",a,Dh),n.getVertexAttribute("uv1",u,Nh),g.uv1=new Mn().addScaledVector(Lh,m.x).addScaledVector(Dh,m.y).addScaledVector(Nh,m.z)),o&&(n.getVertexAttribute("normal",l,s1),n.getVertexAttribute("normal",a,r1),n.getVertexAttribute("normal",u,o1),g.normal=new fe().addScaledVector(s1,m.x).addScaledVector(r1,m.y).addScaledVector(o1,m.z),g.normal.dot(i.direction)>0&&g.normal.multiplyScalar(-1));let p={a:l,b:a,c:u,normal:new fe,materialIndex:0};Yc.getNormal(Ch,Ih,Ph,p.normal),g.face=p,g.barycoord=m}return g}var Bs=class extends xs{constructor(e=null,t=1,i=1,s,r,o,l,a,u=ui,g=ui,m,p){super(null,o,l,a,u,g,s,r,m,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ta=class extends Xn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ll=new wn,l1=new wn,kh=[],c1=new zr,a_=new wn,Bc=new ft,Hc=new No,Fi=class extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ta(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,a_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ll),c1.copy(e.boundingBox).applyMatrix4(Ll),this.boundingBox.union(c1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new No),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ll),Hc.copy(e.boundingSphere).applyMatrix4(Ll),this.boundingSphere.union(Hc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Bc.geometry=this.geometry,Bc.material=this.material,Bc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hc.copy(this.boundingSphere),Hc.applyMatrix4(i),e.ray.intersectsSphere(Hc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ll),l1.multiplyMatrices(i,Ll),Bc.matrixWorld=l1,Bc.raycast(e,kh);for(let o=0,l=kh.length;o<l;o++){let a=kh[o];a.instanceId=r,a.object=this,t.push(a)}kh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(s*this.count),s,this.count,Jl,Ws));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<i.length;u++)o+=i[u];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sa=new No,l_=new Mn(.5,.5),zh=new fe,Aa=class{constructor(e=new Sr,t=new Sr,i=new Sr,s=new Sr,r=new Sr,o=new Sr){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=nr,i=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],u=r[3],g=r[4],m=r[5],p=r[6],x=r[7],v=r[8],w=r[9],d=r[10],h=r[11],b=r[12],_=r[13],S=r[14],T=r[15];if(s[0].setComponents(u-o,x-g,h-v,T-b).normalize(),s[1].setComponents(u+o,x+g,h+v,T+b).normalize(),s[2].setComponents(u+l,x+m,h+w,T+_).normalize(),s[3].setComponents(u-l,x-m,h-w,T-_).normalize(),i)s[4].setComponents(a,p,d,S).normalize(),s[5].setComponents(u-a,x-p,h-d,T-S).normalize();else if(s[4].setComponents(u-a,x-p,h-d,T-S).normalize(),t===nr)s[5].setComponents(u+a,x+p,h+d,T+S).normalize();else if(t===Gc)s[5].setComponents(a,p,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sa)}intersectsSprite(e){Sa.center.set(0,0,0);let t=l_.distanceTo(e.center);return Sa.radius=.7071067811865476+t,Sa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sa)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(zh.x=s.normal.x>0?e.max.x:e.min.x,zh.y=s.normal.y>0?e.max.y:e.min.y,zh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},u1=new wn,cf=class n{constructor(){this.coordinateSystem=nr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];u1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Aa),i[s].setFromProjectionMatrix(u1,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Aa),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Zc=class extends xs{constructor(e=[],t=mo,i,s,r,o,l,a,u,g){super(e,t,i,s,r,o,l,a,u,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var po=class extends xs{constructor(e,t,i=Mr,s,r,o,l=ui,a=ui,u,g=Or,m=1){if(g!==Or&&g!==Vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:m};super(p,s,r,o,l,a,g,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Kc=class extends po{constructor(e,t=Mr,i=mo,s,r,o=ui,l=ui,a,u=Or){let g={width:e,height:e,depth:1},m=[g,g,g,g,g,g];super(e,e,t,i,s,r,o,l,a,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},jc=class extends xs{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wl=class n extends Mi{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],u=[],g=[],m=[],p=0,x=0;v("z","y","x",-1,-1,i,t,e,o,r,0),v("z","y","x",1,-1,i,t,-e,o,r,1),v("x","z","y",1,1,e,i,t,s,o,2),v("x","z","y",1,-1,e,i,-t,s,o,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new Ti(u,3)),this.setAttribute("normal",new Ti(g,3)),this.setAttribute("uv",new Ti(m,2));function v(w,d,h,b,_,S,T,y,f,M,R){let I=S/f,N=T/M,q=S/2,U=T/2,V=y/2,z=f+1,H=M+1,A=0,G=0,B=new fe;for(let D=0;D<H;D++){let Z=D*N-U;for(let ce=0;ce<z;ce++){let K=ce*I-q;B[w]=K*b,B[d]=Z*_,B[h]=V,u.push(B.x,B.y,B.z),B[w]=0,B[d]=0,B[h]=y>0?1:-1,g.push(B.x,B.y,B.z),m.push(ce/f),m.push(1-D/M),A+=1}}for(let D=0;D<M;D++)for(let Z=0;Z<f;Z++){let ce=p+Z+z*D,K=p+Z+z*(D+1),X=p+(Z+1)+z*(D+1),de=p+(Z+1)+z*D;a.push(ce,K,de),a.push(K,X,de),G+=6}l.addGroup(x,G,R),x+=G,p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Qc=class n extends Mi{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],u=new fe,g=new Mn;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let m=0,p=3;m<=t;m++,p+=3){let x=i+m/t*s;u.x=e*Math.cos(x),u.y=e*Math.sin(x),o.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(o[p]/e+1)/2,g.y=(o[p+1]/e+1)/2,a.push(g.x,g.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Ti(o,3)),this.setAttribute("normal",new Ti(l,3)),this.setAttribute("uv",new Ti(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var uf=class n extends Mi{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];l(s),u(i),g(),this.setAttribute("position",new Ti(r,3)),this.setAttribute("normal",new Ti(r.slice(),3)),this.setAttribute("uv",new Ti(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(b){let _=new fe,S=new fe,T=new fe;for(let y=0;y<t.length;y+=3)x(t[y+0],_),x(t[y+1],S),x(t[y+2],T),a(_,S,T,b)}function a(b,_,S,T){let y=T+1,f=[];for(let M=0;M<=y;M++){f[M]=[];let R=b.clone().lerp(S,M/y),I=_.clone().lerp(S,M/y),N=y-M;for(let q=0;q<=N;q++)q===0&&M===y?f[M][q]=R:f[M][q]=R.clone().lerp(I,q/N)}for(let M=0;M<y;M++)for(let R=0;R<2*(y-M)-1;R++){let I=Math.floor(R/2);R%2===0?(p(f[M][I+1]),p(f[M+1][I]),p(f[M][I])):(p(f[M][I+1]),p(f[M+1][I+1]),p(f[M+1][I]))}}function u(b){let _=new fe;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(b),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function g(){let b=new fe;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let S=d(b)/2/Math.PI+.5,T=h(b)/Math.PI+.5;o.push(S,1-T)}v(),m()}function m(){for(let b=0;b<o.length;b+=6){let _=o[b+0],S=o[b+2],T=o[b+4],y=Math.max(_,S,T),f=Math.min(_,S,T);y>.9&&f<.1&&(_<.2&&(o[b+0]+=1),S<.2&&(o[b+2]+=1),T<.2&&(o[b+4]+=1))}}function p(b){r.push(b.x,b.y,b.z)}function x(b,_){let S=b*3;_.x=e[S+0],_.y=e[S+1],_.z=e[S+2]}function v(){let b=new fe,_=new fe,S=new fe,T=new fe,y=new Mn,f=new Mn,M=new Mn;for(let R=0,I=0;R<r.length;R+=9,I+=6){b.set(r[R+0],r[R+1],r[R+2]),_.set(r[R+3],r[R+4],r[R+5]),S.set(r[R+6],r[R+7],r[R+8]),y.set(o[I+0],o[I+1]),f.set(o[I+2],o[I+3]),M.set(o[I+4],o[I+5]),T.copy(b).add(_).add(S).divideScalar(3);let N=d(T);w(y,I+0,b,N),w(f,I+2,_,N),w(M,I+4,S,N)}}function w(b,_,S,T){T<0&&b.x===1&&(o[_]=b.x-1),S.x===0&&S.z===0&&(o[_]=T/2/Math.PI+.5)}function d(b){return Math.atan2(b.z,-b.x)}function h(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var eu=class n extends uf{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var hi=class n extends Mi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(i),a=Math.floor(s),u=l+1,g=a+1,m=e/l,p=t/a,x=[],v=[],w=[],d=[];for(let h=0;h<g;h++){let b=h*p-o;for(let _=0;_<u;_++){let S=_*m-r;v.push(S,-b,0),w.push(0,0,1),d.push(_/l),d.push(1-h/a)}}for(let h=0;h<a;h++)for(let b=0;b<l;b++){let _=b+u*h,S=b+u*(h+1),T=b+1+u*(h+1),y=b+1+u*h;x.push(_,S,y),x.push(S,T,y)}this.setIndex(x),this.setAttribute("position",new Ti(v,3)),this.setAttribute("normal",new Ti(w,3)),this.setAttribute("uv",new Ti(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var tu=class n extends Mi{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(o+l,Math.PI),u=0,g=[],m=new fe,p=new fe,x=[],v=[],w=[],d=[];for(let h=0;h<=i;h++){let b=[],_=h/i,S=o+_*l,T=e*Math.cos(S),y=Math.sqrt(e*e-T*T),f=0;h===0&&o===0?f=.5/t:h===i&&a===Math.PI&&(f=-.5/t);for(let M=0;M<=t;M++){let R=M/t,I=s+R*r;m.x=-y*Math.cos(I),m.y=T,m.z=y*Math.sin(I),v.push(m.x,m.y,m.z),p.copy(m).normalize(),w.push(p.x,p.y,p.z),d.push(R+f,1-_),b.push(u++)}g.push(b)}for(let h=0;h<i;h++)for(let b=0;b<t;b++){let _=g[h][b+1],S=g[h][b],T=g[h+1][b],y=g[h+1][b+1];(h!==0||o>0)&&x.push(_,S,y),(h!==i-1||a<Math.PI)&&x.push(S,T,y)}this.setIndex(x),this.setAttribute("position",new Ti(v,3)),this.setAttribute("normal",new Ti(w,3)),this.setAttribute("uv",new Ti(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function La(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(h1(s))s.isRenderTargetTexture?(hn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(h1(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function os(n){let e={};for(let t=0;t<n.length;t++){let i=La(n[t]);for(let s in i)e[s]=i[s]}return e}function h1(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function c_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function O0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dn.workingColorSpace}var K1={clone:La,merge:os},u_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ai=class extends Ea{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u_,this.fragmentShader=h_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=La(e.uniforms),this.uniformsGroups=c_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Wn().setHex(s.value);break;case"v2":this.uniforms[i].value=new Mn().fromArray(s.value);break;case"v3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ri().fromArray(s.value);break;case"m3":this.uniforms[i].value=new gn().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hf=class extends Ai{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ff=class extends Ea{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},df=class extends Ea{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Bh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Uo=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pf=class extends Uo{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:i0,endingEnd:i0}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case s0:r=e,l=2*t-i;break;case r0:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case s0:o=e,a=2*i-t;break;case r0:o=1,a=i+s[1]-s[0];break;default:o=e-1,a=t}let u=(i-t)*.5,g=this.valueSize;this._weightPrev=u/(t-l),this._weightNext=u/(a-i),this._offsetPrev=r*g,this._offsetNext=o*g}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,u=a-l,g=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,x=this._weightNext,v=(i-t)/(s-t),w=v*v,d=w*v,h=-p*d+2*p*w-p*v,b=(1+p)*d+(-1.5-2*p)*w+(-.5+p)*v+1,_=(-1-x)*d+(1.5+x)*w+.5*v,S=x*d-x*w;for(let T=0;T!==l;++T)r[T]=h*o[g+T]+b*o[u+T]+_*o[a+T]+S*o[m+T];return r}},mf=class extends Uo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,u=a-l,g=(i-t)/(s-t),m=1-g;for(let p=0;p!==l;++p)r[p]=o[u+p]*m+o[a+p]*g;return r}},gf=class extends Uo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xf=class extends Uo{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,u=a-l,g=this.inTangents,m=this.outTangents;if(!g||!m){let v=(i-t)/(s-t),w=1-v;for(let d=0;d!==l;++d)r[d]=o[u+d]*w+o[a+d]*v;return r}let p=l*2,x=e-1;for(let v=0;v!==l;++v){let w=o[u+v],d=o[a+v],h=x*p+v*2,b=m[h],_=m[h+1],S=e*p+v*2,T=g[S],y=g[S+1],f=d_(i,t,b,T,s);r[v]=j1(f,w,_,y,d)}return r}};function j1(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function f_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function d_(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let l=j1(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let a=f_(r,e,t,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Hs=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dl(t,this.TimeBufferType),this.values=Dl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Dl(e.times,Array),values:Dl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Bh(e.settings)&&(i.settings={inTangents:Dl(e.settings.inTangents,Array),outTangents:Dl(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vc:t=this.InterpolantFactoryMethodDiscrete;break;case tf:t=this.InterpolantFactoryMethodLinear;break;case Gh:t=this.InterpolantFactoryMethodSmooth;break;case n0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return hn("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vc;case this.InterpolantFactoryMethodLinear:return tf;case this.InterpolantFactoryMethodSmooth:return Gh;case this.InterpolantFactoryMethodBezier:return n0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Bh(this.settings)&&(f1(this.settings.inTangents,e),f1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Bh(this.settings)&&(d1(this.settings.inTangents,e),d1(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ln("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ln("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){ln("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){ln("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&zv(s))for(let l=0,a=s.length;l!==a;++l){let u=s[l];if(isNaN(u)){ln("KeyframeTrack: Value is not a valid number.",this,l,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Gh,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,u=e[l],g=e[l+1];if(u!==g&&(l!==1||u!==e[0]))if(s)a=!0;else{let m=l*i,p=m-i,x=m+i;for(let v=0;v!==i;++v){let w=t[m+v];if(w!==t[p+v]||w!==t[x+v]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let m=l*i,p=o*i;for(let x=0;x!==i;++x)t[p+x]=t[m+x]}++o}}if(r>0){e[o]=e[r];for(let l=r*i,a=o*i,u=0;u!==i;++u)t[a+u]=t[l+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Bh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function f1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function d1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Hs.prototype.ValueTypeName="";Hs.prototype.TimeBufferType=Float32Array;Hs.prototype.ValueBufferType=Float32Array;Hs.prototype.DefaultInterpolation=tf;var Fo=class extends Hs{constructor(e,t,i){super(e,t,i)}};Fo.prototype.ValueTypeName="bool";Fo.prototype.ValueBufferType=Array;Fo.prototype.DefaultInterpolation=Vc;Fo.prototype.InterpolantFactoryMethodLinear=void 0;Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends Hs{constructor(e,t,i,s){super(e,t,i,s)}};yf.prototype.ValueTypeName="color";var vf=class extends Hs{constructor(e,t,i,s){super(e,t,i,s)}};vf.prototype.ValueTypeName="number";var _f=class extends Uo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-t)/(s-t),u=e*l;for(let g=u+l;u!==g;u+=4)jn.slerpFlat(r,0,o,u-l,o,u,a);return r}},nu=class extends Hs{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new _f(this.times,this.values,this.getValueSize(),e)}};nu.prototype.ValueTypeName="quaternion";nu.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Hs{constructor(e,t,i){super(e,t,i)}};Oo.prototype.ValueTypeName="string";Oo.prototype.ValueBufferType=Array;Oo.prototype.DefaultInterpolation=Vc;Oo.prototype.InterpolantFactoryMethodLinear=void 0;Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var bf=class extends Hs{constructor(e,t,i,s){super(e,t,i,s)}};bf.prototype.ValueTypeName="vector";var Xh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(p1(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!p1(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function p1(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sf=class{constructor(e,t,i){let s=this,r=!1,o=0,l=0,a,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(g){l++,r===!1&&s.onStart!==void 0&&s.onStart(g,o,l),r=!0},this.itemEnd=function(g){o++,s.onProgress!==void 0&&s.onProgress(g,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),a?a(g):g},this.setURLModifier=function(g){return a=g,this},this.addHandler=function(g,m){return u.push(g,m),this},this.removeHandler=function(g){let m=u.indexOf(g);return m!==-1&&u.splice(m,2),this},this.getHandler=function(g){for(let m=0,p=u.length;m<p;m+=2){let x=u[m],v=u[m+1];if(x.global&&(x.lastIndex=0),x.test(g))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Q1=new Sf,Gl=class{constructor(e){this.manager=e!==void 0?e:Q1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nl=new WeakMap,Mf=class extends Gl{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xh.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let m=Nl.get(o);m===void 0&&(m=[],Nl.set(o,m)),m.push({onLoad:t,onError:s})}return o}let l=zl("img");function a(){g(),t&&t(this);let m=Nl.get(this)||[];for(let p=0;p<m.length;p++){let x=m[p];x.onLoad&&x.onLoad(this)}Nl.delete(this),r.manager.itemEnd(e)}function u(m){g(),s&&s(m),Xh.remove(`image:${e}`);let p=Nl.get(this)||[];for(let x=0;x<p.length;x++){let v=p[x];v.onError&&v.onError(m)}Nl.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function g(){l.removeEventListener("load",a,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Xh.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var iu=class extends Gl{constructor(e){super(e)}load(e,t,i,s){let r=new xs,o=new Mf(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var Hh=new fe,Vh=new jn,Nr=new fe,su=class extends ir{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wn,this.projectionMatrix=new wn,this.projectionMatrixInverse=new wn,this.coordinateSystem=nr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hh,Vh,Nr),Nr.x===1&&Nr.y===1&&Nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hh,Vh,Nr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Hh,Vh,Nr),Nr.x===1&&Nr.y===1&&Nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hh,Vh,Nr.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Lo=new fe,m1=new Mn,g1=new Mn,Ji=class extends su{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nf*2*Math.atan(Math.tan(Dp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Lo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lo.x,Lo.y).multiplyScalar(-e/Lo.z),Lo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Lo.x,Lo.y).multiplyScalar(-e/Lo.z)}getViewSize(e,t){return this.getViewBounds(e,m1,g1),t.subVectors(g1,m1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dp*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*i/u,s*=o.width/a,i*=o.height/u}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wf=class extends su{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,l-=g*this.view.offsetY,a=l-g*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ru=class extends Mi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ul=-90,Fl=1,ql=class extends ir{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ji(Ul,Fl,e,t);s.layers=this.layers,this.add(s);let r=new Ji(Ul,Fl,e,t);r.layers=this.layers,this.add(r);let o=new Ji(Ul,Fl,e,t);o.layers=this.layers,this.add(o);let l=new Ji(Ul,Fl,e,t);l.layers=this.layers,this.add(l);let a=new Ji(Ul,Fl,e,t);a.layers=this.layers,this.add(a);let u=new Ji(Ul,Fl,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,a]=t;for(let u of t)this.remove(u);if(e===nr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Gc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,u,g]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(m,p,x),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Ef=class extends Ji{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var k0="\\[\\]\\.:\\/",p_=new RegExp("["+k0+"]","g"),z0="[^"+k0+"]",m_="[^"+k0.replace("\\.","")+"]",g_=/((?:WC+[\/:])*)/.source.replace("WC",z0),x_=/(WCOD+)?/.source.replace("WCOD",m_),y_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",z0),v_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",z0),__=new RegExp("^"+g_+x_+y_+v_+"$"),b_=["material","materials","bones","map"],Wh=["__proto__","constructor","prototype"],o0=class{constructor(e,t,i){let s=i||mi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mi=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p_,"")}static parseTrackName(e){let t=__.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);b_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=i(l.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){hn("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wh.includes(i)||Wh.includes(t.objectIndex)||Wh.includes(s)||Wh.includes(r)){ln("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){ln("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ln("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ln("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===u){u=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ln("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ln("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ln("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){ln("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;ln("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ln("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ln("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ln("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mi.Composite=o0;mi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mi.prototype.GetterByBindingType=[mi.prototype._getValue_direct,mi.prototype._getValue_array,mi.prototype._getValue_arrayElement,mi.prototype._getValue_toArray];mi.prototype.SetterByBindingTypeAndVersioning=[[mi.prototype._setValue_direct,mi.prototype._setValue_direct_setNeedsUpdate,mi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mi.prototype._setValue_array,mi.prototype._setValue_array_setNeedsUpdate,mi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mi.prototype._setValue_arrayElement,mi.prototype._setValue_arrayElement_setNeedsUpdate,mi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mi.prototype._setValue_fromArray,mi.prototype._setValue_fromArray_setNeedsUpdate,mi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zE=new Float32Array(1);var q0=class q0{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};q0.prototype.isMatrix2=!0;var a0=q0;function B0(n,e,t,i){let s=S_(i);switch(t){case R0:return n*e;case Jl:return n*e/s.components*s.byteLength;case Nf:return n*e/s.components*s.byteLength;case Bo:return n*e*2/s.components*s.byteLength;case Uf:return n*e*2/s.components*s.byteLength;case C0:return n*e*3/s.components*s.byteLength;case vs:return n*e*4/s.components*s.byteLength;case Ff:return n*e*4/s.components*s.byteLength;case uu:case hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fu:case du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kf:case Bf:return Math.max(n,16)*Math.max(e,8)/4;case Of:case zf:return Math.max(n,8)*Math.max(e,8)/2;case Hf:case Vf:case Gf:case qf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wf:case pu:case Xf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $f:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Kf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case jf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Qf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ed:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case td:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case nd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case id:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case sd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case rd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case od:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ad:case ld:case cd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ud:case hd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mu:case fd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S_(n){switch(n){case Vs:case w0:return{byteLength:1,components:1};case $l:case E0:case wr:return{byteLength:2,components:1};case Lf:case Df:return{byteLength:2,components:4};case Mr:case Pf:case Ws:return{byteLength:4,components:1};case T0:case A0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?hn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bx(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function w_(n){let e=new WeakMap;function t(a,u){let g=a.array,m=a.usage,p=g.byteLength,x=n.createBuffer();n.bindBuffer(u,x),n.bufferData(u,g,m),a.onUploadCallback();let v;if(g instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)v=n.HALF_FLOAT;else if(g instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(g instanceof Int16Array)v=n.SHORT;else if(g instanceof Uint32Array)v=n.UNSIGNED_INT;else if(g instanceof Int32Array)v=n.INT;else if(g instanceof Int8Array)v=n.BYTE;else if(g instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:v,bytesPerElement:g.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,u,g){let m=u.array,p=u.updateRanges;if(n.bindBuffer(g,a),p.length===0)n.bufferSubData(g,0,m);else{p.sort(s);let x=0;for(let v=1;v<p.length;v++){let w=p[x],d=p[v];d.start<=w.start+w.count+1?w.count=Math.max(w.count,d.start+d.count-w.start):(++x,p[x]=d)}p.length=x+1;for(let v=0,w=p.length;v<w;v++){let d=p[v];n.bufferSubData(g,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(a,u){return a.start-u.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let u=e.get(a);u&&(n.deleteBuffer(u.buffer),e.delete(a))}function l(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=e.get(a);(!m||m.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let g=e.get(a);if(g===void 0)e.set(a,t(a,u));else if(g.version<a.version){if(g.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(g.buffer,a,u),g.version=a.version}}return{get:r,remove:o,update:l}}var E_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T_=`#ifdef USE_ALPHAHASH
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
#endif`,A_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P_=`#ifdef USE_AOMAP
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
#endif`,L_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D_=`#ifdef USE_BATCHING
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
#endif`,N_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k_=`#ifdef USE_IRIDESCENCE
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
#endif`,z_=`#ifdef USE_BUMPMAP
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
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$_=`#define PI 3.141592653589793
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
} // validated`,J_=`vec3 transformedNormal = objectNormal;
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
#endif`,Z_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eb="gl_FragColor = linearToOutputTexel( gl_FragColor );",tb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nb=`#ifdef USE_ENVMAP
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
#endif`,ib=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sb=`#ifdef USE_ENVMAP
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
#endif`,rb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ob=`#ifdef USE_ENVMAP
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
#endif`,ab=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ub=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hb=`#ifdef USE_GRADIENTMAP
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
}`,fb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,db=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gb=`#ifdef USE_ANISOTROPY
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
#endif`,xb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bb=`PhysicalMaterial material;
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
#endif`,Sb=`uniform sampler2D dfgLUT;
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
}`,Mb=`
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
#endif`,wb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ib=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Db=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nb=`#if defined( USE_POINTS_UV )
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
#endif`,Ub=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ob=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kb=`#if defined( USE_MORPHCOLORS )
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
#endif`,zb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bb=`#ifdef USE_MORPHTARGETS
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
#endif`,Hb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yb=`#ifdef USE_NORMALMAP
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
#endif`,$b=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cS=`float getShadowMask() {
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
}`,uS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hS=`#ifdef USE_SKINNING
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
#endif`,fS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dS=`#ifdef USE_SKINNING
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
#endif`,pS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yS=`#ifdef USE_TRANSMISSION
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
#endif`,vS=`#ifdef USE_TRANSMISSION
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
#endif`,_S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,ES=`uniform sampler2D t2D;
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
}`,TS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AS=`uniform float backgroundBlurriness;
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
}`,RS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IS=`#include <common>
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
}`,PS=`#if DEPTH_PACKING == 3200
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
}`,LS=`#define DISTANCE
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
}`,DS=`#define DISTANCE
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
}`,NS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,US=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FS=`uniform float scale;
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
}`,OS=`uniform vec3 diffuse;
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
}`,kS=`#include <common>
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
}`,zS=`uniform vec3 diffuse;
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
}`,BS=`#define LAMBERT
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
}`,HS=`#define LAMBERT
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
}`,VS=`#define MATCAP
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
}`,WS=`#define MATCAP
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
}`,GS=`#define NORMAL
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
}`,qS=`#define NORMAL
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
}`,XS=`#define PHONG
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
}`,YS=`#define PHONG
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
}`,$S=`#define STANDARD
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
}`,JS=`#define STANDARD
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
}`,ZS=`#define TOON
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
}`,KS=`#define TOON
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
}`,jS=`uniform float size;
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
}`,QS=`uniform vec3 diffuse;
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
}`,e2=`#include <common>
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
}`,t2=`uniform vec3 color;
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
}`,n2=`uniform float rotation;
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
}`,i2=`uniform vec3 diffuse;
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
}`,An={alphahash_fragment:E_,alphahash_pars_fragment:T_,alphamap_fragment:A_,alphamap_pars_fragment:R_,alphatest_fragment:C_,alphatest_pars_fragment:I_,aomap_fragment:P_,aomap_pars_fragment:L_,batching_pars_vertex:D_,batching_vertex:N_,begin_vertex:U_,beginnormal_vertex:F_,bsdfs:O_,iridescence_fragment:k_,bumpmap_pars_fragment:z_,clipping_planes_fragment:B_,clipping_planes_pars_fragment:H_,clipping_planes_pars_vertex:V_,clipping_planes_vertex:W_,color_fragment:G_,color_pars_fragment:q_,color_pars_vertex:X_,color_vertex:Y_,common:$_,defaultnormal_vertex:J_,displacementmap_pars_vertex:Z_,displacementmap_vertex:K_,emissivemap_fragment:j_,emissivemap_pars_fragment:Q_,colorspace_fragment:eb,colorspace_pars_fragment:tb,envmap_fragment:nb,envmap_common_pars_fragment:ib,envmap_pars_fragment:sb,envmap_pars_vertex:rb,envmap_physical_pars_fragment:gb,envmap_vertex:ob,fog_vertex:ab,fog_pars_vertex:lb,fog_fragment:cb,fog_pars_fragment:ub,gradientmap_pars_fragment:hb,lightmap_pars_fragment:fb,lights_lambert_fragment:db,lights_lambert_pars_fragment:pb,lights_pars_begin:mb,lights_toon_fragment:xb,lights_toon_pars_fragment:yb,lights_phong_fragment:vb,lights_phong_pars_fragment:_b,lights_physical_fragment:bb,lights_physical_pars_fragment:Sb,lights_fragment_begin:Mb,lights_fragment_maps:wb,lights_fragment_end:Eb,lightprobes_pars_fragment:Tb,logdepthbuf_fragment:Ab,logdepthbuf_pars_fragment:Rb,logdepthbuf_pars_vertex:Cb,logdepthbuf_vertex:Ib,map_fragment:Pb,map_pars_fragment:Lb,map_particle_fragment:Db,map_particle_pars_fragment:Nb,metalnessmap_fragment:Ub,metalnessmap_pars_fragment:Fb,morphinstance_vertex:Ob,morphcolor_vertex:kb,morphnormal_vertex:zb,morphtarget_pars_vertex:Bb,morphtarget_vertex:Hb,normal_fragment_begin:Vb,normal_fragment_maps:Wb,normal_pars_fragment:Gb,normal_pars_vertex:qb,normal_vertex:Xb,normalmap_pars_fragment:Yb,clearcoat_normal_fragment_begin:$b,clearcoat_normal_fragment_maps:Jb,clearcoat_pars_fragment:Zb,iridescence_pars_fragment:Kb,opaque_fragment:jb,packing:Qb,premultiplied_alpha_fragment:eS,project_vertex:tS,dithering_fragment:nS,dithering_pars_fragment:iS,roughnessmap_fragment:sS,roughnessmap_pars_fragment:rS,shadowmap_pars_fragment:oS,shadowmap_pars_vertex:aS,shadowmap_vertex:lS,shadowmask_pars_fragment:cS,skinbase_vertex:uS,skinning_pars_vertex:hS,skinning_vertex:fS,skinnormal_vertex:dS,specularmap_fragment:pS,specularmap_pars_fragment:mS,tonemapping_fragment:gS,tonemapping_pars_fragment:xS,transmission_fragment:yS,transmission_pars_fragment:vS,uv_pars_fragment:_S,uv_pars_vertex:bS,uv_vertex:SS,worldpos_vertex:MS,background_vert:wS,background_frag:ES,backgroundCube_vert:TS,backgroundCube_frag:AS,cube_vert:RS,cube_frag:CS,depth_vert:IS,depth_frag:PS,distance_vert:LS,distance_frag:DS,equirect_vert:NS,equirect_frag:US,linedashed_vert:FS,linedashed_frag:OS,meshbasic_vert:kS,meshbasic_frag:zS,meshlambert_vert:BS,meshlambert_frag:HS,meshmatcap_vert:VS,meshmatcap_frag:WS,meshnormal_vert:GS,meshnormal_frag:qS,meshphong_vert:XS,meshphong_frag:YS,meshphysical_vert:$S,meshphysical_frag:JS,meshtoon_vert:ZS,meshtoon_frag:KS,points_vert:jS,points_frag:QS,shadow_vert:e2,shadow_frag:t2,sprite_vert:n2,sprite_frag:i2},vu=class extends ys{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wl(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:La(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zi,blending:Ra});r.uniforms.tEquirect.value=t;let o=new ft(s,r),l=t.minFilter;return t.minFilter===sr&&(t.minFilter=Si),new ql(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},gd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ql(1,10,null),this._boxMesh=new ft(new Wl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===mo||e.mapping===zo?(this._cubemapMaterial===null&&(this._cubemapMaterial=tx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ex(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ex(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xd(n,e,t){return new vu(n,{minFilter:sr,generateMipmaps:e,type:wr,colorSpace:Ma,depthBuffer:t})}function Kl(n,e,t){return new Ai({name:n,uniforms:e,vertexShader:An.cube_vert,fragmentShader:t,side:Zi,blending:Ra,depthTest:!1,depthWrite:!1})}function ex(n){return Kl(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tx(n){return Kl(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var s2=256,nx=256,r2=512,$0=class{constructor(e){this._cubeMapGenerator=new gd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(dd(6/r),16),s2),l=Math.min(2*o,nx),a=2/l,u=2/o,g=Math.max(Math.sqrt(Math.max(r*r-u*u/3-a*a/6,0)),.25*u);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=xd(o,!1,!1),i.texture.minFilter=Si);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=o2());let p=this._blurMaterial.uniforms;return p.envMap.value=m.texture,p.falloff.value=-.5/(g*g),p.level.value=Math.log2(m.width/l),p.sourceSize.value=l,p.radius.value=o>16?Math.ceil(4*g/a):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===mo||e.mapping===zo?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dd(s),nx),r2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function o2(){return Kl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new Wn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gn},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gn}},envmap:{envMap:{value:null},envMapRotation:{value:new gn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gn},normalScale:{value:new Mn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0},uvTransform:{value:new gn}},sprite:{diffuse:{value:new Wn(16777215)},opacity:{value:1},center:{value:new Mn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gn},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0}}},Gr={basic:{uniforms:os([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:An.meshbasic_vert,fragmentShader:An.meshbasic_frag},lambert:{uniforms:os([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Wn(0)},envMapIntensity:{value:1}}]),vertexShader:An.meshlambert_vert,fragmentShader:An.meshlambert_frag},phong:{uniforms:os([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Wn(0)},specular:{value:new Wn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:An.meshphong_vert,fragmentShader:An.meshphong_frag},standard:{uniforms:os([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Wn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:An.meshphysical_vert,fragmentShader:An.meshphysical_frag},toon:{uniforms:os([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Wn(0)}}]),vertexShader:An.meshtoon_vert,fragmentShader:An.meshtoon_frag},matcap:{uniforms:os([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:An.meshmatcap_vert,fragmentShader:An.meshmatcap_frag},points:{uniforms:os([It.points,It.fog]),vertexShader:An.points_vert,fragmentShader:An.points_frag},dashed:{uniforms:os([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:An.linedashed_vert,fragmentShader:An.linedashed_frag},depth:{uniforms:os([It.common,It.displacementmap]),vertexShader:An.depth_vert,fragmentShader:An.depth_frag},normal:{uniforms:os([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:An.meshnormal_vert,fragmentShader:An.meshnormal_frag},sprite:{uniforms:os([It.sprite,It.fog]),vertexShader:An.sprite_vert,fragmentShader:An.sprite_frag},background:{uniforms:{uvTransform:{value:new gn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:An.background_vert,fragmentShader:An.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gn}},vertexShader:An.backgroundCube_vert,fragmentShader:An.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:An.cube_vert,fragmentShader:An.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:An.equirect_vert,fragmentShader:An.equirect_frag},distance:{uniforms:os([It.common,It.displacementmap,{referencePosition:{value:new fe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:An.distance_vert,fragmentShader:An.distance_frag},shadow:{uniforms:os([It.lights,It.fog,{color:{value:new Wn(0)},opacity:{value:1}}]),vertexShader:An.shadow_vert,fragmentShader:An.shadow_frag}};Gr.physical={uniforms:os([Gr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gn},clearcoatNormalScale:{value:new Mn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gn},sheen:{value:0},sheenColor:{value:new Wn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gn},transmissionSamplerSize:{value:new Mn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gn},attenuationDistance:{value:0},attenuationColor:{value:new Wn(0)},specularColor:{value:new Wn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gn},anisotropyVector:{value:new Mn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gn}}]),vertexShader:An.meshphysical_vert,fragmentShader:An.meshphysical_frag};var pd={r:0,b:0,g:0},a2=new wn,Sx=new gn;Sx.set(-1,0,0,0,1,0,0,0,1);function l2(n,e,t,i,s,r){let o=new Wn(0),l=s===!0?0:1,a,u,g=null,m=0,p=null,x=new WeakMap,v=null;function w(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let f=y.mapping;(f===mo||f===zo||f===lu||f===cu)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=d(T):y=e.get(y)}return y}function d(T){let y=T.background,f=x.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},x.set(T,f));let M=T.backgroundBlurriness;if(f.texture!==y||f.version!==y.pmremVersion||f.blurriness!==M){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;v===null&&(v=new $0(n)),f.renderTarget=v.fromTexture(y,M,f.renderTarget),f.texture!==y&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),y.addEventListener("dispose",f.onTextureDispose),f.texture=y),f.version=y.pmremVersion,f.blurriness=M}return f.renderTarget.texture}function h(T){let y=!1,f=w(T);f===null?_(o,l):f&&f.isColor&&(_(f,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(T,y){let f=w(y);f&&f.isCubeTexture?(u===void 0&&(u=new ft(new Wl(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:La(Gr.backgroundCube.uniforms),vertexShader:Gr.backgroundCube.vertexShader,fragmentShader:Gr.backgroundCube.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=f,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(a2.makeRotationFromEuler(y.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Sx),u.material.toneMapped=Dn.getTransfer(f.colorSpace)!==Kn,(g!==f||m!==f.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,g=f,m=f.version,p=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):f&&f.isTexture&&(a===void 0&&(a=new ft(new hi(2,2),new Ai({name:"BackgroundMaterial",uniforms:La(Gr.background.uniforms),vertexShader:Gr.background.vertexShader,fragmentShader:Gr.background.fragmentShader,side:ko,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=f,a.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,a.material.toneMapped=Dn.getTransfer(f.colorSpace)!==Kn,f.matrixAutoUpdate===!0&&f.updateMatrix(),a.material.uniforms.uvTransform.value.copy(f.matrix),(g!==f||m!==f.version||p!==n.toneMapping)&&(a.material.needsUpdate=!0,g=f,m=f.version,p=n.toneMapping),a.layers.enableAll(),T.unshift(a,a.geometry,a.material,0,0,null))}function _(T,y){T.getRGB(pd,O0(n)),t.buffers.color.setClear(pd.r,pd.g,pd.b,y,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),x=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(T,y=1){o.set(T),l=y,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,_(o,l)},render:h,addToRenderList:b,dispose:S}}function c2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function l(N,q,U,V,z){let H=!1,A=m(N,V,U,q);r!==A&&(r=A,u(r.object)),H=x(N,V,U,z),H&&v(N,V,U,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,S(N,q,U,V),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function a(){return n.createVertexArray()}function u(N){return n.bindVertexArray(N)}function g(N){return n.deleteVertexArray(N)}function m(N,q,U,V){let z=V.wireframe===!0,H=i[q.id];H===void 0&&(H={},i[q.id]=H);let A=N.isInstancedMesh===!0?N.id:0,G=H[A];G===void 0&&(G={},H[A]=G);let B=G[U.id];B===void 0&&(B={},G[U.id]=B);let D=B[z];return D===void 0&&(D=p(a()),B[z]=D),D}function p(N){let q=[],U=[],V=[];for(let z=0;z<t;z++)q[z]=0,U[z]=0,V[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:U,attributeDivisors:V,object:N,attributes:{},index:null}}function x(N,q,U,V){let z=r.attributes,H=q.attributes,A=0,G=U.getAttributes();for(let B in G)if(G[B].location>=0){let Z=z[B],ce=H[B];if(ce===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(ce=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(ce=N.instanceColor)),Z===void 0||Z.attribute!==ce||ce&&Z.data!==ce.data)return!0;A++}return r.attributesNum!==A||r.index!==V}function v(N,q,U,V){let z={},H=q.attributes,A=0,G=U.getAttributes();for(let B in G)if(G[B].location>=0){let Z=H[B];Z===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor));let ce={};ce.attribute=Z,Z&&Z.data&&(ce.data=Z.data),z[B]=ce,A++}r.attributes=z,r.attributesNum=A,r.index=V}function w(){let N=r.newAttributes;for(let q=0,U=N.length;q<U;q++)N[q]=0}function d(N){h(N,0)}function h(N,q){let U=r.newAttributes,V=r.enabledAttributes,z=r.attributeDivisors;U[N]=1,V[N]===0&&(n.enableVertexAttribArray(N),V[N]=1),z[N]!==q&&(n.vertexAttribDivisor(N,q),z[N]=q)}function b(){let N=r.newAttributes,q=r.enabledAttributes;for(let U=0,V=q.length;U<V;U++)q[U]!==N[U]&&(n.disableVertexAttribArray(U),q[U]=0)}function _(N,q,U,V,z,H,A){A===!0?n.vertexAttribIPointer(N,q,U,z,H):n.vertexAttribPointer(N,q,U,V,z,H)}function S(N,q,U,V){w();let z=V.attributes,H=U.getAttributes(),A=q.defaultAttributeValues;for(let G in H){let B=H[G];if(B.location>=0){let D=z[G];if(D===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(D=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(D=N.instanceColor)),D!==void 0){let Z=D.normalized,ce=D.itemSize,K=e.get(D);if(K===void 0)continue;let X=K.buffer,de=K.type,ge=K.bytesPerElement,Re=de===n.INT||de===n.UNSIGNED_INT||D.gpuType===Pf;if(D.isInterleavedBufferAttribute){let k=D.data,ne=k.isInterleavedBuffer===!0?k.stride:k.itemSize,ue=D.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let le=0;le<B.locationSize;le++)h(B.location+le,k.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let le=0;le<B.locationSize;le++)d(B.location+le);n.bindBuffer(n.ARRAY_BUFFER,X);for(let le=0;le<B.locationSize;le++)_(B.location+le,ce/B.locationSize,de,Z,ne*ge,(ue+ce/B.locationSize*le)*ge,Re)}else{if(D.isInstancedBufferAttribute){for(let k=0;k<B.locationSize;k++)h(B.location+k,D.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let k=0;k<B.locationSize;k++)d(B.location+k);n.bindBuffer(n.ARRAY_BUFFER,X);for(let k=0;k<B.locationSize;k++)_(B.location+k,ce/B.locationSize,de,Z,ce*ge,ce/B.locationSize*k*ge,Re)}}else if(A!==void 0){let Z=A[G];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(B.location,Z);break;case 3:n.vertexAttrib3fv(B.location,Z);break;case 4:n.vertexAttrib4fv(B.location,Z);break;default:n.vertexAttrib1fv(B.location,Z)}}}}b()}function T(){R();for(let N in i){let q=i[N];for(let U in q){let V=q[U];for(let z in V){let H=V[z];for(let A in H)g(H[A].object),delete H[A];delete V[z]}}delete i[N]}}function y(N){if(i[N.id]===void 0)return;let q=i[N.id];for(let U in q){let V=q[U];for(let z in V){let H=V[z];for(let A in H)g(H[A].object),delete H[A];delete V[z]}}delete i[N.id]}function f(N){for(let q in i){let U=i[q];for(let V in U){let z=U[V];if(z[N.id]===void 0)continue;let H=z[N.id];for(let A in H)g(H[A].object),delete H[A];delete z[N.id]}}}function M(N){for(let q in i){let U=i[q],V=N.isInstancedMesh===!0?N.id:0,z=U[V];if(z!==void 0){for(let H in z){let A=z[H];for(let G in A)g(A[G].object),delete A[G];delete z[H]}delete U[V],Object.keys(U).length===0&&delete i[q]}}}function R(){I(),o=!0,r!==s&&(r=s,u(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:f,initAttributes:w,enableAttribute:d,disableUnusedAttributes:b}}function u2(n,e,t){let i;function s(a){i=a}function r(a,u){n.drawArrays(i,a,u),t.update(u,i,1)}function o(a,u,g){g!==0&&(n.drawArraysInstanced(i,a,u,g),t.update(u,i,g))}function l(a,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,u,0,g);let p=0;for(let x=0;x<g;x++)p+=u[x];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function h2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==vs&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let M=f===wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Vs&&f!==Ws&&!M&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",g=a(u);g!==u&&(hn("WebGLRenderer:",u,"not supported, using",g,"instead."),u=g);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&hn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&hn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:v,maxTextureSize:w,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:S,maxSamples:T,samples:y}}function f2(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Sr,l=new gn,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let x=m.length!==0||p||i!==0||s;return s=p,i=m.length,x},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){t=g(m,p,0)},this.setState=function(m,p,x){let v=m.clippingPlanes,w=m.clipIntersection,d=m.clipShadows,h=n.get(m);if(!s||v===null||v.length===0||r&&!d)r?g(null):u();else{let b=r?0:i,_=b*4,S=h.clippingState||null;a.value=S,S=g(v,p,_,x);for(let T=0;T!==_;++T)S[T]=t[T];h.clippingState=S,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function u(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function g(m,p,x,v){let w=m!==null?m.length:0,d=null;if(w!==0){if(d=a.value,v!==!0||d===null){let h=x+w*4,b=p.matrixWorldInverse;l.getNormalMatrix(b),(d===null||d.length<h)&&(d=new Float32Array(h));for(let _=0,S=x;_!==w;++_,S+=4)o.copy(m[_]).applyMatrix4(b,l),o.normal.toArray(d,S),d[S+3]=o.constant}a.value=d,a.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,d}}var ix=256,d2=3,p2=20,Mx=256,wx=16,m2=3,g2=new fe,x2=new Wn,yd=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:l=g2}=r,a=this._renderer;this._setSize(o);let u=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);let m=a.autoClear,p=a.autoClearColor,x=a.autoClearDepth,v=a.autoClearStencil,w=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,w===null&&(e.background=a.getClearColor(x2));let d=new ql(i,s,g);return d.position.copy(l),d.update(a,e),a.autoClear=m,a.autoClearColor=p,a.autoClearDepth=x,a.autoClearStencil=v,e.background=w,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ix,dd(e))}_fromTexture(e,t){e.mapping===mo||e.mapping===zo?this._setSize(e.image.length===0?ix:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=xd(e,!1,!1),i=Math.log2(e)-d2;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=y2(),this._integrationMaterial=v2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wx);for(let o=0;o<=i;o++){let l=n.lodToRoughness(o,i);if(o>i-m2)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(Mx*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function y2(){return Kl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mx}u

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
	`)}function v2(){return Kl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wx}},`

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
	`)}function _2(){return Kl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p2}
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
	`)}function b2(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,x=!1){return p==null?null:x?o(p):r(p)}function r(p){if(p&&p.isTexture){let x=p.mapping;if(x===lu||x===cu)if(e.has(p)){let v=e.get(p).texture;return l(v,p.mapping)}else{let v=p.image;if(v&&v.height>0){let w=new vu(v.height);return w.fromEquirectangularTexture(n,p),e.set(p,w),p.addEventListener("dispose",u),l(w.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let x=p.mapping,v=x===lu||x===cu,w=x===mo||x===zo;if(v||w){let d=t.get(p),h=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return i===null&&(i=new yd(n)),d=v?i.fromEquirectangular(p,d):i.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),d.texture;if(d!==void 0)return d.texture;{let b=p.image;return v&&b&&b.height>0||w&&b&&a(b)?(i===null&&(i=new yd(n)),d=v?i.fromEquirectangular(p):i.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),p.addEventListener("dispose",g),d.texture):null}}}return p}function l(p,x){return x===lu?p.mapping=mo:x===cu&&(p.mapping=zo),p}function a(p){let x=0,v=6;for(let w=0;w<v;w++)p[w]!==void 0&&x++;return x===v}function u(p){let x=p.target;x.removeEventListener("dispose",u);let v=e.get(x);v!==void 0&&(e.delete(x),v.dispose())}function g(p){let x=p.target;x.removeEventListener("dispose",g);let v=t.get(x);v!==void 0&&(t.delete(x),v.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function S2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Fr("WebGLRenderer: "+i+" extension not supported."),s}}}function M2(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function l(v){a(v.target)}function a(v){v.index!==null&&e.remove(v.index);for(let d in v.attributes)e.remove(v.attributes[d]);v.removeEventListener("dispose",l),delete s[v.id],o.unregister(v);let w=r.get(v);w&&(e.remove(w),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(v,w){return s[w.id]!==void 0||(w.addEventListener("dispose",l),s[w.id]=new WeakRef(w),o.register(w,w.id,w),t.memory.geometries++),w}function g(v){let w=v.attributes;for(let d in w)e.update(w[d],n.ARRAY_BUFFER)}function m(v){let w=v.index,d=v.attributes.position,h=0;if(d===void 0)return;let b=w!==null?w.count:d.count-1,_=d.count>=65535?Jc:$c,S=new _(Math.ceil(b/3)*6,1),T=S.array;if(w!==null){let f=w.array;h=w.version;for(let M=0,R=0;M<b;M+=3){let I=f[M+0],N=f[M+1],q=f[M+2];T[R++]=I,T[R++]=N,T[R++]=N,T[R++]=q,T[R++]=q,T[R++]=I}}else{h=d.version;for(let f=0,M=0;f<b;f+=3){let R=f+0,I=f+1,N=f+2;T[M++]=R,T[M++]=I,T[M++]=I,T[M++]=N,T[M++]=N,T[M++]=R}}S.version=h;let y=r.get(v);y&&e.remove(y),r.set(v,S)}function p(v){let w=r.get(v);if(w){let d=v.index;d!==null&&w.version<d.version&&m(v)}else m(v);return r.get(v)}function x(){for(let v in s){let w=s[v].deref();w!==void 0&&a(w)}}return{get:u,update:g,getWireframeAttribute:p,dispose:x}}function w2(n,e,t){let i;function s(m){i=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function a(m,p){n.drawElements(i,p,r,m*o),t.update(p,i,1)}function u(m,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,m*o,x),t.update(p,i,x))}function g(m,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,m,0,x);let w=0;for(let d=0;d<x;d++)w+=p[d];t.update(w,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=u,this.renderMultiDraw=g}function E2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:ln("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function T2(n,e,t){let i=new WeakMap,s=new ri;function r(o,l,a){let u=o.morphTargetInfluences,g=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=g!==void 0?g.length:0,p=i.get(l);if(p===void 0||p.count!==m){let R=function(){f.dispose(),i.delete(l),l.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let x=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,w=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],h=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],_=0;x===!0&&(_=1),v===!0&&(_=2),w===!0&&(_=3);let S=l.attributes.position.count*_,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let y=new Float32Array(S*T*4*m),f=new qc(y,S,T,m);f.type=Ws,f.needsUpdate=!0;let M=_*4;for(let I=0;I<m;I++){let N=d[I],q=h[I],U=b[I],V=S*T*4*I;for(let z=0;z<N.count;z++){let H=z*M;x===!0&&(s.fromBufferAttribute(N,z),y[V+H+0]=s.x,y[V+H+1]=s.y,y[V+H+2]=s.z,y[V+H+3]=0),v===!0&&(s.fromBufferAttribute(q,z),y[V+H+4]=s.x,y[V+H+5]=s.y,y[V+H+6]=s.z,y[V+H+7]=0),w===!0&&(s.fromBufferAttribute(U,z),y[V+H+8]=s.x,y[V+H+9]=s.y,y[V+H+10]=s.z,y[V+H+11]=U.itemSize===4?s.w:1)}}p={count:m,texture:f,size:new Mn(S,T)},i.set(l,p),l.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let w=0;w<u.length;w++)x+=u[w];let v=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(n,"morphTargetBaseInfluence",v),a.getUniforms().setValue(n,"morphTargetInfluences",u)}a.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function A2(n,e,t,i,s){let r=new WeakMap;function o(u){let g=s.render.frame,m=u.geometry,p=e.get(u,m);if(r.get(p)!==g&&(e.update(p),r.set(p,g)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),r.get(u)!==g&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,g))),u.isSkinnedMesh){let x=u.skeleton;r.get(x)!==g&&(x.update(),r.set(x,g))}return p}function l(){r=new WeakMap}function a(u){let g=u.target;g.removeEventListener("dispose",a),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:l}}var R2={[m0]:"LINEAR_TONE_MAPPING",[g0]:"REINHARD_TONE_MAPPING",[x0]:"CINEON_TONE_MAPPING",[y0]:"ACES_FILMIC_TONE_MAPPING",[_0]:"AGX_TONE_MAPPING",[b0]:"NEUTRAL_TONE_MAPPING",[v0]:"CUSTOM_TONE_MAPPING"};function C2(n,e,t,i,s,r){let o=new ys(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,u=null,g=new Mi;g.setAttribute("position",new Ti([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Ti([0,2,0,0,2,0],2));let m=new hf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ft(g,m),x=new wf(-1,1,1,-1,0,1),v=null,w=null,d=!1,h,b=null,_=[],S=!1,T=performance.now();this.setSize=function(y,f){o.setSize(y,f),l!==null&&l.setSize(y,f),a!==null&&a.setSize(y,f);for(let M=0;M<_.length;M++){let R=_[M];R.setSize&&R.setSize(y,f)}},this.setEffects=function(y){_=y,S=_.length>0&&_[0].isRenderPass===!0;let f=o.width,M=o.height;_.length>0&&l===null&&(l=new ys(f,M,{type:wr,depthBuffer:!1,stencilBuffer:!1}),a=new ys(f,M,{type:wr,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&_.some(I=>I.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&u===null&&(u=new po(f,M),r===!0&&(u.format=Vr,u.type=Ia)),o.dispose(),o.depthTexture=R?u:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let I=0;I<_.length;I++){let N=_[I];N.setSize&&N.setSize(f,M),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(u)}},this.begin=function(y,f){if(d||y.toneMapping===Hr&&_.length===0)return!1;if(b=f,f!==null){let M=f.width,R=f.height;(o.width!==M||o.height!==R)&&this.setSize(M,R)}return S===!1&&y.setRenderTarget(o),h=y.toneMapping,y.toneMapping=Hr,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=h,d=!0;let f=performance.now(),M=(f-T)/1e3;T=f;let R=o,I=l;for(let N=0;N<_.length;N++){let q=_[N];q.enabled!==!1&&(q.render(y,I,R,M),q.needsSwap!==!1&&(R=I,I=I===l?a:l))}if(v!==y.outputColorSpace||w!==y.toneMapping){v=y.outputColorSpace,w=y.toneMapping,m.defines={},Dn.getTransfer(v)===Kn&&(m.defines.SRGB_TRANSFER="");let N=R2[w];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(b),y.render(p,x),b=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),u!==null&&u.dispose(),g.dispose(),m.dispose()}}var Ex=new xs,Tx=new po(1,1),Ax=new Kc(1),Rx=new qc,Cx=new of,Ix=new Zc,sx=[],rx=[],ox=new Float32Array(16),ax=new Float32Array(9),lx=new Float32Array(4);function jl(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=sx[s];if(r===void 0&&(r=new Float32Array(s),sx[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function Oi(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ki(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _d(n,e){let t=rx[e];t===void 0&&(t=new Int32Array(e),rx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function I2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function P2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Oi(t,e))return;n.uniform2fv(this.addr,e),ki(t,e)}}function L2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Oi(t,e))return;n.uniform3fv(this.addr,e),ki(t,e)}}function D2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Oi(t,e))return;n.uniform4fv(this.addr,e),ki(t,e)}}function N2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Oi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ki(t,e)}else{if(Oi(t,i))return;lx.set(i),n.uniformMatrix2fv(this.addr,!1,lx),ki(t,i)}}function U2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Oi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ki(t,e)}else{if(Oi(t,i))return;ax.set(i),n.uniformMatrix3fv(this.addr,!1,ax),ki(t,i)}}function F2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Oi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ki(t,e)}else{if(Oi(t,i))return;ox.set(i),n.uniformMatrix4fv(this.addr,!1,ox),ki(t,i)}}function O2(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function k2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Oi(t,e))return;n.uniform2iv(this.addr,e),ki(t,e)}}function z2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Oi(t,e))return;n.uniform3iv(this.addr,e),ki(t,e)}}function B2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Oi(t,e))return;n.uniform4iv(this.addr,e),ki(t,e)}}function H2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function V2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Oi(t,e))return;n.uniform2uiv(this.addr,e),ki(t,e)}}function W2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Oi(t,e))return;n.uniform3uiv(this.addr,e),ki(t,e)}}function G2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Oi(t,e))return;n.uniform4uiv(this.addr,e),ki(t,e)}}function bd(n){return n.version===0&&(n.compareFunction=D0,n.needsUpdate=!0),n}function q2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=bd(Tx):r=Ex,t.setTexture2D(e||r,s)}function X2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Cx,s)}function Y2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=bd(Ax):r=Ix,t.setTextureCube(e||r,s)}function $2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Rx,s)}function J2(n){switch(n){case 5126:return I2;case 35664:return P2;case 35665:return L2;case 35666:return D2;case 35674:return N2;case 35675:return U2;case 35676:return F2;case 5124:case 35670:return O2;case 35667:case 35671:return k2;case 35668:case 35672:return z2;case 35669:case 35673:return B2;case 5125:return H2;case 36294:return V2;case 36295:return W2;case 36296:return G2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return Y2;case 36289:case 36303:case 36311:case 36292:return $2}}function Z2(n,e){n.uniform1fv(this.addr,e)}function K2(n,e){let t=jl(e,this.size,2);n.uniform2fv(this.addr,t)}function j2(n,e){let t=jl(e,this.size,3);n.uniform3fv(this.addr,t)}function Q2(n,e){let t=jl(e,this.size,4);n.uniform4fv(this.addr,t)}function eM(n,e){let t=jl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function tM(n,e){let t=jl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function nM(n,e){let t=jl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function iM(n,e){n.uniform1iv(this.addr,e)}function sM(n,e){n.uniform2iv(this.addr,e)}function rM(n,e){n.uniform3iv(this.addr,e)}function oM(n,e){n.uniform4iv(this.addr,e)}function aM(n,e){n.uniform1uiv(this.addr,e)}function lM(n,e){n.uniform2uiv(this.addr,e)}function cM(n,e){n.uniform3uiv(this.addr,e)}function uM(n,e){n.uniform4uiv(this.addr,e)}function hM(n,e,t){let i=this.cache,s=e.length,r=_d(t,s);Oi(i,r)||(n.uniform1iv(this.addr,r),ki(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=bd(Tx):o=Ex;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function fM(n,e,t){let i=this.cache,s=e.length,r=_d(t,s);Oi(i,r)||(n.uniform1iv(this.addr,r),ki(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cx,r[o])}function dM(n,e,t){let i=this.cache,s=e.length,r=_d(t,s);Oi(i,r)||(n.uniform1iv(this.addr,r),ki(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=bd(Ax):o=Ix;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function pM(n,e,t){let i=this.cache,s=e.length,r=_d(t,s);Oi(i,r)||(n.uniform1iv(this.addr,r),ki(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Rx,r[o])}function mM(n){switch(n){case 5126:return Z2;case 35664:return K2;case 35665:return j2;case 35666:return Q2;case 35674:return eM;case 35675:return tM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return sM;case 35668:case 35672:return rM;case 35669:case 35673:return oM;case 5125:return aM;case 36294:return lM;case 36295:return cM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return pM}}var J0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=J2(t.type)}},Z0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mM(t.type)}},K0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},X0=/(\w+)(\])?(\[|\.)?/g;function cx(n,e){n.seq.push(e),n.map[e.id]=e}function gM(n,e,t){let i=n.name,s=i.length;for(X0.lastIndex=0;;){let r=X0.exec(i),o=X0.lastIndex,l=r[1],a=r[2]==="]",u=r[3];if(a&&(l=l|0),u===void 0||u==="["&&o+2===s){cx(t,u===void 0?new J0(l,n,e):new Z0(l,n,e));break}else{let m=t.map[l];m===void 0&&(m=new K0(l),cx(t,m)),t=m}}}var Zl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);gM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=i[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function ux(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var xM=37297,yM=0;function vM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var hx=new gn;function _M(n){Dn._getMatrix(hx,Dn.workingColorSpace,n);let e=`mat3( ${hx.elements.map(t=>t.toFixed(4))} )`;switch(Dn.getTransfer(n)){case Wc:return[e,"LinearTransferOETF"];case Kn:return[e,"sRGBTransferOETF"];default:return hn("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+vM(n.getShaderSource(e),l)}else return r}function bM(n,e){let t=_M(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var SM={[m0]:"Linear",[g0]:"Reinhard",[x0]:"Cineon",[y0]:"ACESFilmic",[_0]:"AgX",[b0]:"Neutral",[v0]:"Custom"};function MM(n,e){let t=SM[e];return t===void 0?(hn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var md=new fe;function wM(){Dn.getLuminanceCoefficients(md);let n=md.x.toFixed(4),e=md.y.toFixed(4),t=md.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yu).join(`
`)}function TM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function AM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function yu(n){return n!==""}function dx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function px(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var RM=/^[ \t]*#include +<([\w\d./]+)>/gm;function j0(n){return n.replace(RM,CM)}function CM(n,e){let t=An[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return j0(t)}var IM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mx(n){return n.replace(IM,PM)}function PM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var LM={[ou]:"SHADOWMAP_TYPE_PCF",[Xl]:"SHADOWMAP_TYPE_VSM"};function DM(n){return LM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var NM={[zo]:"ENVMAP_MODE_REFRACTION"};function UM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":NM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var FM={[p0]:"ENVMAP_BLENDING_MULTIPLY",[N1]:"ENVMAP_BLENDING_MIX",[U1]:"ENVMAP_BLENDING_ADD"};function OM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":FM[n.combine]||"ENVMAP_BLENDING_NONE"}function kM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=DM(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=UM(t),m=OM(t),p=EM(t),x=TM(r),v=s.createProgram(),w,d,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(yu).join(`
`),w.length>0&&(w+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(yu).join(`
`),d.length>0&&(d+=`
`)):(w=[gx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yu).join(`
`),d=[gx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hr?"#define TONE_MAPPING":"",t.toneMapping!==Hr?An.tonemapping_pars_fragment:"",t.toneMapping!==Hr?MM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",An.colorspace_pars_fragment,bM("linearToOutputTexel",t.outputColorSpace),wM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yu).join(`
`)),o=j0(o),o=dx(o,t),o=px(o,t),l=j0(l),l=dx(l,t),l=px(l,t),o=mx(o),l=mx(l),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,w=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,d=["#define varying in",t.glslVersion===N0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===N0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=h+w+o,_=h+d+l,S=ux(s,s.VERTEX_SHADER,b),T=ux(s,s.FRAGMENT_SHADER,_);s.attachShader(v,S),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function y(I){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",q=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(T)||"",V=N.trim(),z=q.trim(),H=U.trim(),A=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,S,T);else{let B=fx(s,S,"vertex"),D=fx(s,T,"fragment");ln("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+B+`
`+D)}else V!==""?hn("WebGLProgram: Program Info Log:",V):(z===""||H==="")&&(G=!1);G&&(I.diagnostics={runnable:A,programLog:V,vertexShader:{log:z,prefix:w},fragmentShader:{log:H,prefix:d}})}s.deleteShader(S),s.deleteShader(T),f=new Zl(s,v),M=AM(s,v)}let f;this.getUniforms=function(){return f===void 0&&y(this),f};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,xM)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=T,this}var zM=0,Q0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new em(e),t.set(e,i)),i}},em=class{constructor(e){this.id=zM++,this.code=e,this.usedTimes=0}};function BM(n){return n===Bo||n===pu||n===mu}function HM(n,e,t,i,s,r){let o=new Xc,l=new Q0,a=new Set,u=[],g=new Map,m=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return a.add(f),f===0?"uv":`uv${f}`}function v(f,M,R,I,N,q){let U=I.fog,V=N.geometry,z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?I.environment:null,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,A=e.get(f.envMap||z,H),G=p[f.type],B=i.precision;f.precision!==null&&(B=i.getMaxPrecision(f.precision),B!==f.precision&&hn("WebGLProgram.getParameters:",f.precision,"not supported, using",B,"instead."));let D=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Z=D!==void 0?D.length:0,ce=0;V.morphAttributes.position!==void 0&&(ce=1),V.morphAttributes.normal!==void 0&&(ce=2),V.morphAttributes.color!==void 0&&(ce=3);let K,X,de,ge;if(G){let ht=Gr[G];K=ht.vertexShader,X=ht.fragmentShader}else{K=f.vertexShader,X=f.fragmentShader;let ht=l.getVertexShaderStage(f),ie=l.getFragmentShaderStage(f);l.update(f,ht,ie),de=ht.id,ge=ie.id}let Re=n.getRenderTarget(),k=n.state.buffers.depth.getReversed(),ne=N.isInstancedMesh===!0,ue=N.isBatchedMesh===!0,le=!!f.map,ve=!!f.matcap,_e=!!A,qe=_e&&A.isPMREMTexture===!0,dt=!!f.aoMap,Pe=!!f.lightMap,Je=!!f.bumpMap&&f.wireframe===!1,ze=!!f.normalMap,be=!!f.displacementMap,Ke=!!f.emissiveMap,Qe=!!f.metalnessMap,Lt=!!f.roughnessMap,Nt=f.anisotropy>0,c=f.clearcoat>0,Ht=f.diffuseRoughness>0,We=f.dispersion>0,Ut=f.retroreflectivity>0,re=f.iridescence>0,Me=f.sheen>0,we=f.transmission>0,Se=Nt&&!!f.anisotropyMap,L=c&&!!f.clearcoatMap,C=c&&!!f.clearcoatNormalMap,O=c&&!!f.clearcoatRoughnessMap,he=Ht&&!!f.diffuseRoughnessMap,pe=re&&!!f.iridescenceMap,Le=re&&!!f.iridescenceThicknessMap,nt=Me&&!!f.sheenColorMap,ye=Me&&!!f.sheenRoughnessMap,Ae=!!f.specularMap,ot=!!f.specularColorMap,Mt=!!f.specularIntensityMap,$=we&&!!f.transmissionMap,Ie=we&&!!f.thicknessMap,Ye=!!f.gradientMap,De=!!f.alphaMap,xt=f.alphaTest>0,at=!!f.alphaHash,qt=!!f.extensions,$e=Hr;f.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&($e=n.toneMapping);let jt=qe?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Tt={shaderID:G,shaderType:f.type,shaderName:f.name,vertexShader:K,fragmentShader:X,defines:f.defines,customVertexShaderID:de,customFragmentShaderID:ge,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:B,batching:ue,batchingColor:ue&&N._colorsTexture!==null,instancing:ne,instancingColor:ne&&N.instanceColor!==null,instancingMorph:ne&&N.morphTexture!==null,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Dn.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:le,matcap:ve,envMap:_e,envMapMode:_e&&A.mapping,envMapPMREM:qe,envMapMaxLod:qe?jt.length-1:null,envMapSize:qe?jt[0].width:null,aoMap:dt,lightMap:Pe,bumpMap:Je,normalMap:ze,displacementMap:be,emissiveMap:Ke,normalMapObjectSpace:ze&&f.normalMapType===k1,normalMapTangentSpace:ze&&f.normalMapType===I0,packedNormalMap:ze&&f.normalMapType===I0&&BM(f.normalMap.format),metalnessMap:Qe,roughnessMap:Lt,anisotropy:Nt,anisotropyMap:Se,clearcoat:c,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:O,diffuseRoughness:Ht,diffuseRoughnessMap:he,dispersion:We,retroreflection:Ut,iridescence:re,iridescenceMap:pe,iridescenceThicknessMap:Le,sheen:Me,sheenColorMap:nt,sheenRoughnessMap:ye,specularMap:Ae,specularColorMap:ot,specularIntensityMap:Mt,transmission:we,transmissionMap:$,thicknessMap:Ie,gradientMap:Ye,opaque:f.transparent===!1&&f.blending===Yl&&f.alphaToCoverage===!1,alphaMap:De,alphaTest:xt,alphaHash:at,combine:f.combine,mapUv:le&&x(f.map.channel),aoMapUv:dt&&x(f.aoMap.channel),lightMapUv:Pe&&x(f.lightMap.channel),bumpMapUv:Je&&x(f.bumpMap.channel),normalMapUv:ze&&x(f.normalMap.channel),displacementMapUv:be&&x(f.displacementMap.channel),emissiveMapUv:Ke&&x(f.emissiveMap.channel),metalnessMapUv:Qe&&x(f.metalnessMap.channel),roughnessMapUv:Lt&&x(f.roughnessMap.channel),anisotropyMapUv:Se&&x(f.anisotropyMap.channel),clearcoatMapUv:L&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:C&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&x(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&x(f.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:ye&&x(f.sheenRoughnessMap.channel),specularMapUv:Ae&&x(f.specularMap.channel),specularColorMapUv:ot&&x(f.specularColorMap.channel),specularIntensityMapUv:Mt&&x(f.specularIntensityMap.channel),transmissionMapUv:$&&x(f.transmissionMap.channel),thicknessMapUv:Ie&&x(f.thicknessMap.channel),alphaMapUv:De&&x(f.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ze||Nt),vertexNormals:!!V.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(le||De),fog:!!U,useFog:f.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||V.attributes.normal===void 0&&ze===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:k,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(ht=>ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:le&&f.map.isVideoTexture===!0&&Dn.getTransfer(f.map.colorSpace)===Kn,decodeVideoTextureEmissive:Ke&&f.emissiveMap.isVideoTexture===!0&&Dn.getTransfer(f.emissiveMap.colorSpace)===Kn,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Br,flipSided:f.side===Zi,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:qt&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&f.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Tt.vertexUv1s=a.has(1),Tt.vertexUv2s=a.has(2),Tt.vertexUv3s=a.has(3),a.clear(),Tt}function w(f){let M=[];if(f.shaderID?M.push(f.shaderID):(M.push(f.customVertexShaderID),M.push(f.customFragmentShaderID)),f.defines!==void 0)for(let R in f.defines)M.push(R),M.push(f.defines[R]);return f.isRawShaderMaterial===!1&&(d(M,f),h(M,f)),M.push(f.customProgramCacheKey),M.join()}function d(f,M){f.push(M.precision),f.push(M.outputColorSpace),f.push(M.envMapMode),f.push(M.envMapPMREM),f.push(M.envMapMaxLod),f.push(M.envMapSize),f.push(M.mapUv),f.push(M.alphaMapUv),f.push(M.lightMapUv),f.push(M.aoMapUv),f.push(M.bumpMapUv),f.push(M.normalMapUv),f.push(M.displacementMapUv),f.push(M.emissiveMapUv),f.push(M.metalnessMapUv),f.push(M.roughnessMapUv),f.push(M.anisotropyMapUv),f.push(M.clearcoatMapUv),f.push(M.clearcoatNormalMapUv),f.push(M.clearcoatRoughnessMapUv),f.push(M.diffuseRoughnessMapUv),f.push(M.iridescenceMapUv),f.push(M.iridescenceThicknessMapUv),f.push(M.sheenColorMapUv),f.push(M.sheenRoughnessMapUv),f.push(M.specularMapUv),f.push(M.specularColorMapUv),f.push(M.specularIntensityMapUv),f.push(M.transmissionMapUv),f.push(M.thicknessMapUv),f.push(M.combine),f.push(M.fogExp2),f.push(M.sizeAttenuation),f.push(M.morphTargetsCount),f.push(M.numSunLights),f.push(M.numDirLights),f.push(M.numPointLights),f.push(M.numSpotLights),f.push(M.numSpotLightMaps),f.push(M.numHemiLights),f.push(M.numRectAreaLights),f.push(M.numSunLightShadows),f.push(M.numDirLightShadows),f.push(M.numPointLightShadows),f.push(M.numSpotLightShadows),f.push(M.numSpotLightShadowsWithMaps),f.push(M.numLightProbeGrids),f.push(M.shadowMapType),f.push(M.toneMapping),f.push(M.numClippingPlanes),f.push(M.numClipIntersection),f.push(M.depthPacking)}function h(f,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function b(f){let M=p[f.type],R;if(M){let I=Gr[M];R=K1.clone(I.uniforms)}else R=f.uniforms;return R}function _(f,M){let R=g.get(M);return R!==void 0?++R.usedTimes:(R=new kM(n,M,f,s),u.push(R),g.set(M,R)),R}function S(f){if(--f.usedTimes===0){let M=u.indexOf(f);u[M]=u[u.length-1],u.pop(),g.delete(f.cacheKey),f.destroy()}}function T(f){l.remove(f)}function y(){l.dispose()}return{getParameters:v,getProgramCacheKey:w,getUniforms:b,acquireProgram:_,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:y}}function VM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,a){n.get(o)[l]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function WM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function xx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function l(p,x,v,w,d,h){let b=n[e];return b===void 0?(b={id:p.id,object:p,geometry:x,material:v,materialVariant:o(p),groupOrder:w,renderOrder:p.renderOrder,z:d,group:h},n[e]=b):(b.id=p.id,b.object=p,b.geometry=x,b.material=v,b.materialVariant=o(p),b.groupOrder=w,b.renderOrder=p.renderOrder,b.z=d,b.group=h),e++,b}function a(p,x,v,w,d,h,b){b.reversedDepth===!0&&(d=-d);let _=l(p,x,v,w,d,h);v.transmission>0?i.push(_):v.transparent===!0?s.push(_):t.push(_)}function u(p,x,v,w,d,h){let b=l(p,x,v,w,d,h);v.transmission>0?i.unshift(b):v.transparent===!0?s.unshift(b):t.unshift(b)}function g(p,x){t.length>1&&t.sort(p||WM),i.length>1&&i.sort(x||xx),s.length>1&&s.sort(x||xx)}function m(){for(let p=e,x=n.length;p<x;p++){let v=n[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:u,finish:m,sort:g}}function GM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new yx,n.set(i,[o])):s>=r.length?(o=new yx,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function qM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new fe,color:new Wn};break;case"SpotLight":t={position:new fe,direction:new fe,color:new Wn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new fe,color:new Wn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new fe,skyColor:new Wn,groundColor:new Wn};break;case"RectAreaLight":t={color:new Wn,position:new fe,halfWidth:new fe,halfHeight:new fe};break}return n[e.id]=t,t}}}function XM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mn,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var YM=0;function $M(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function JM(n){let e=new qM,t=XM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new fe,r=new wn,o=new wn;function l(u){let g=0,m=0,p=0,x=0,v=0,w=0,d=0,h=0,b=0,_=0,S=0,T=0,y=0,f=0,M=0,R=0;u.sort($M);for(let N=0,q=u.length;N<q;N++){let U=u[N],V=U.color,z=U.intensity,H=U.distance,A=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Bo?A=U.shadow.map.texture:A=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)g+=V.r*z,m+=V.g*z,p+=V.b*z;else if(U.isSunLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let B=U.shadow,D=t.get(U);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[v]=D,i.sunShadowMap[v]=A;let Z=B.getViewportCount();for(let ce=0;ce<Z;ce++)i.sunShadowMatrix[w+ce]=B.getMatrix(ce),i.sunShadowCascade[w+ce]=B._cascadeData[ce];w+=Z,v++}i.sun[x]=G,x++}else if(U.isDirectionalLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let B=U.shadow,D=t.get(U);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize=B.mapSize,i.directionalShadow[d]=D,i.directionalShadowMap[d]=A,i.directionalShadowMatrix[d]=U.shadow.matrix,T++}i.directional[d]=G,d++}else if(U.isSpotLight){let G=e.get(U);G.position.setFromMatrixPosition(U.matrixWorld),G.color.copy(V).multiplyScalar(z),G.distance=H,G.coneCos=Math.cos(U.angle),G.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),G.decay=U.decay,i.spot[b]=G;let B=U.shadow;if(U.map&&(i.spotLightMap[M]=U.map,M++,B.updateMatrices(U),U.castShadow&&R++),i.spotLightMatrix[b]=B.matrix,U.castShadow){let D=t.get(U);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize=B.mapSize,i.spotShadow[b]=D,i.spotShadowMap[b]=A,f++}b++}else if(U.isRectAreaLight){let G=e.get(U);G.color.copy(V).multiplyScalar(z),G.halfWidth.set(U.width*.5,0,0),G.halfHeight.set(0,U.height*.5,0),i.rectArea[_]=G,_++}else if(U.isPointLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),G.distance=U.distance,G.decay=U.decay,U.castShadow){let B=U.shadow,D=t.get(U);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize=B.mapSize,D.shadowCameraNear=B.camera.near,D.shadowCameraFar=B.camera.far,i.pointShadow[h]=D,i.pointShadowMap[h]=A,i.pointShadowMatrix[h]=U.shadow.matrix,y++}i.point[h]=G,h++}else if(U.isHemisphereLight){let G=e.get(U);G.skyColor.copy(U.color).multiplyScalar(z),G.groundColor.copy(U.groundColor).multiplyScalar(z),i.hemi[S]=G,S++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=m,i.ambient[2]=p;let I=i.hash;(I.sunLength!==x||I.directionalLength!==d||I.pointLength!==h||I.spotLength!==b||I.rectAreaLength!==_||I.hemiLength!==S||I.numSunShadows!==v||I.numDirectionalShadows!==T||I.numPointShadows!==y||I.numSpotShadows!==f||I.numSpotMaps!==M)&&(i.sun.length=x,i.directional.length=d,i.spot.length=b,i.rectArea.length=_,i.point.length=h,i.hemi.length=S,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,I.sunLength=x,I.directionalLength=d,I.pointLength=h,I.spotLength=b,I.rectAreaLength=_,I.hemiLength=S,I.numSunShadows=v,I.numDirectionalShadows=T,I.numPointShadows=y,I.numSpotShadows=f,I.numSpotMaps=M,i.version=YM++)}function a(u,g){let m=0,p=0,x=0,v=0,w=0,d=0,h=g.matrixWorldInverse;for(let b=0,_=u.length;b<_;b++){let S=u[b];if(S.isSunLight){let T=i.sun[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(h),m++}else if(S.isDirectionalLight){let T=i.directional[p];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),p++}else if(S.isSpotLight){let T=i.spot[v];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),v++}else if(S.isRectAreaLight){let T=i.rectArea[w];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(h),o.identity(),r.copy(S.matrixWorld),r.premultiply(h),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),w++}else if(S.isPointLight){let T=i.point[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(h),x++}else if(S.isHemisphereLight){let T=i.hemi[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(h),d++}}}return{setup:l,setupView:a,state:i}}function vx(n){let e=new JM(n),t=[],i=[],s=[];function r(m){g.camera=m,t.length=0,i.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):t.push(m)}function l(m){i.push(m)}function a(){e.setup(t),s.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function u(m){e.setupView(t,m)}let g={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:g,setupLights:a,setupLightsView:u,pushLight:o,pushShadow:l}}function ZM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new vx(n),e.set(s,[l])):r>=o.length?(l=new vx(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var KM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jM=`uniform sampler2D shadow_pass;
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
}`,QM=[new fe(1,0,0),new fe(-1,0,0),new fe(0,1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1)],ew=[new fe(0,-1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1),new fe(0,-1,0),new fe(0,-1,0)],_x=new wn,xu=new fe,Y0=new fe;function tw(n,e,t){let i=new Aa,s=new Mn,r=new Mn,o=new ri,l=new ff,a=new df,u={},g=t.maxTextureSize,m={[ko]:Zi,[Zi]:ko,[Br]:Br},p=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mn},radius:{value:4}},vertexShader:KM,fragmentShader:jM}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let v=new Mi;v.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new ft(v,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ou;let h=this.type;this.render=function(y,f,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||y.length===0)return;this.type===v1&&(hn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ou);let R=n.getRenderTarget(),I=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Ra),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let U=h!==this.type;U&&f.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(z=>z.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,z=y.length;V<z;V++){let H=y[V],A=H.shadow;if(A===void 0){hn("WebGLShadowMap:",H,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let G=A.getFrameExtents();s.multiply(G),r.copy(A.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/G.x),s.x=r.x*G.x,A.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/G.y),s.y=r.y*G.y,A.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(A.camera._reversedDepth=B,A.map===null||U===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Xl){if(H.isPointLight){hn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new ys(s.x,s.y,{format:Bo,type:wr,minFilter:Si,magFilter:Si,generateMipmaps:!1}),A.map.texture.name=H.name+".shadowMap",A.map.depthTexture=new po(s.x,s.y,Ws),A.map.depthTexture.name=H.name+".shadowMapDepth",A.map.depthTexture.format=Or,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=ui,A.map.depthTexture.magFilter=ui}else H.isPointLight?(A.map=new vu(s.x),A.map.depthTexture=new Kc(s.x,Mr)):(A.map=new ys(s.x,s.y),A.map.depthTexture=new po(s.x,s.y,Mr)),A.map.depthTexture.name=H.name+".shadowMap",A.map.depthTexture.format=Or,this.type===ou?(A.map.depthTexture.compareFunction=B?L0:P0,A.map.depthTexture.minFilter=Si,A.map.depthTexture.magFilter=Si):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=ui,A.map.depthTexture.magFilter=ui);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let D=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();H.isPointLight!==!0&&A.updateMatrices(H,M);let Z=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:M.layers;for(let ce=0;ce<D;ce++){let K=A.getCamera(ce);if(H.isPointLight){let X=A.camera,de=A.matrix,ge=H.distance||X.far;ge!==X.far&&(X.far=ge,X.updateProjectionMatrix()),xu.setFromMatrixPosition(H.matrixWorld),X.position.copy(xu),Y0.copy(X.position),Y0.add(QM[ce]),X.up.copy(ew[ce]),X.lookAt(Y0),X.updateMatrixWorld(),de.makeTranslation(-xu.x,-xu.y,-xu.z),_x.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),A._frustum.setFromProjectionMatrix(_x,X.coordinateSystem,X.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)n.setRenderTarget(A.map,ce),n.clear();else{ce===0&&(n.setRenderTarget(A.map),n.clear());let X=A.getViewport(ce);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),q.viewport(o)}i=A.getFrustum(ce),S(f,M,K,H,Z,this.type)}A.isPointLightShadow!==!0&&this.type===Xl&&b(A,M),A.needsUpdate=!1}h=this.type,d.needsUpdate=!1,n.setRenderTarget(R,I,N)};function b(y,f){let M=e.update(w);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,x.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),y.mapPass===null?y.mapPass=new ys(s.x,s.y,{format:Bo,type:wr}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),p.uniforms.shadow_pass.value=y.map.depthTexture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(f,null,M,p,w,null),x.uniforms.shadow_pass.value=y.mapPass.texture,x.uniforms.resolution.value.set(y.map.width,y.map.height),x.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(f,null,M,x,w,null)}function _(y,f,M,R){let I=null,N=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)I=N;else if(I=M.isPointLight===!0?a:l,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let q=I.uuid,U=f.uuid,V=u[q];V===void 0&&(V={},u[q]=V);let z=V[U];z===void 0&&(z=I.clone(),V[U]=z,f.addEventListener("dispose",T)),I=z}if(I.visible=f.visible,I.wireframe=f.wireframe,R===Xl?I.side=f.shadowSide!==null?f.shadowSide:f.side:I.side=f.shadowSide!==null?f.shadowSide:m[f.side],I.alphaMap=f.alphaMap,I.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,I.map=f.map,I.clipShadows=f.clipShadows,I.clippingPlanes=f.clippingPlanes,I.clipIntersection=f.clipIntersection,I.displacementMap=f.displacementMap,I.displacementScale=f.displacementScale,I.displacementBias=f.displacementBias,I.wireframeLinewidth=f.wireframeLinewidth,I.linewidth=f.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let q=n.properties.get(I);q.light=M}return I}function S(y,f,M,R,I,N){if(y.visible===!1)return;if(y.layers.test(I)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===Xl)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let V=e.update(y),z=y.material;if(Array.isArray(z)){let H=V.groups;for(let A=0,G=H.length;A<G;A++){let B=H[A],D=z[B.materialIndex];if(D&&D.visible){let Z=_(y,D,R,N);y.onBeforeShadow(n,y,f,M,V,Z,B),n.renderBufferDirect(M,null,V,Z,y,B),y.onAfterShadow(n,y,f,M,V,Z,B)}}}else if(z.visible){let H=_(y,z,R,N);y.onBeforeShadow(n,y,f,M,V,H,null),n.renderBufferDirect(M,null,V,H,y,null),y.onAfterShadow(n,y,f,M,V,H,null)}}let U=y.children;for(let V=0,z=U.length;V<z;V++)S(U[V],f,M,R,I,N)}function T(y){y.target.removeEventListener("dispose",T);for(let M in u){let R=u[M],I=y.target.uuid;I in R&&(R[I].dispose(),delete R[I])}}}function nw(n,e){function t(){let $=!1,Ie=new ri,Ye=null,De=new ri(0,0,0,0);return{setMask:function(xt){Ye!==xt&&!$&&(n.colorMask(xt,xt,xt,xt),Ye=xt)},setLocked:function(xt){$=xt},setClear:function(xt,at,qt,$e,jt){jt===!0&&(xt*=$e,at*=$e,qt*=$e),Ie.set(xt,at,qt,$e),De.equals(Ie)===!1&&(n.clearColor(xt,at,qt,$e),De.copy(Ie))},reset:function(){$=!1,Ye=null,De.set(-1,0,0,0)}}}function i(){let $=!1,Ie=!1,Ye=null,De=null,xt=null;return{setReversed:function(at){if(Ie!==at){let qt=e.get("EXT_clip_control");at?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),Ie=at;let $e=xt;xt=null,this.setClear($e)}},getReversed:function(){return Ie},setTest:function(at){at?k(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function(at){Ye!==at&&!$&&(n.depthMask(at),Ye=at)},setFunc:function(at){if(Ie&&(at=J1[at]),De!==at){switch(at){case Yh:n.depthFunc(n.NEVER);break;case $h:n.depthFunc(n.ALWAYS);break;case Jh:n.depthFunc(n.LESS);break;case kl:n.depthFunc(n.LEQUAL);break;case Zh:n.depthFunc(n.EQUAL);break;case Kh:n.depthFunc(n.GEQUAL);break;case jh:n.depthFunc(n.GREATER);break;case Qh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=at}},setLocked:function(at){$=at},setClear:function(at){xt!==at&&(xt=at,Ie&&(at=1-at),n.clearDepth(at))},reset:function(){$=!1,Ye=null,De=null,xt=null,Ie=!1}}}function s(){let $=!1,Ie=null,Ye=null,De=null,xt=null,at=null,qt=null,$e=null,jt=null;return{setTest:function(Tt){$||(Tt?k(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(Tt){Ie!==Tt&&!$&&(n.stencilMask(Tt),Ie=Tt)},setFunc:function(Tt,ht,ie){(Ye!==Tt||De!==ht||xt!==ie)&&(n.stencilFunc(Tt,ht,ie),Ye=Tt,De=ht,xt=ie)},setOp:function(Tt,ht,ie){(at!==Tt||qt!==ht||$e!==ie)&&(n.stencilOp(Tt,ht,ie),at=Tt,qt=ht,$e=ie)},setLocked:function(Tt){$=Tt},setClear:function(Tt){jt!==Tt&&(n.clearStencil(Tt),jt=Tt)},reset:function(){$=!1,Ie=null,Ye=null,De=null,xt=null,at=null,qt=null,$e=null,jt=null}}}let r=new t,o=new i,l=new s,a={},u=new WeakMap,g={},m={},p={},x=new WeakMap,v=[],w=null,d=!1,h=null,b=null,_=null,S=null,T=null,y=null,f=null,M=new Wn(0,0,0),R=0,I=!1,N=null,q=null,U=null,V=null,z=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,G=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),A=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),A=G>=2);let D=null,Z={},ce=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),X=new ri().fromArray(ce),de=new ri().fromArray(K);function ge($,Ie,Ye,De){let xt=new Uint8Array(4),at=n.createTexture();n.bindTexture($,at),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<Ye;qt++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Ie,0,n.RGBA,1,1,De,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(Ie+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return at}let Re={};Re[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),k(n.DEPTH_TEST),o.setFunc(kl),ze(!1),be(l0),k(n.CULL_FACE),Pe(Ra);function k($){g[$]!==!0&&(n.enable($),g[$]=!0)}function ne($){g[$]!==!1&&(n.disable($),g[$]=!1)}function ue($,Ie){return $===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===Ie&&p[n.READ_FRAMEBUFFER]===Ie?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Ie),p[n.DRAW_FRAMEBUFFER]=Ie,p[n.READ_FRAMEBUFFER]=Ie,!0):p[$]===Ie?!1:(n.bindFramebuffer($,Ie),p[$]=Ie,!0)}function le($){return $===n.FRAMEBUFFER&&($=n.DRAW_FRAMEBUFFER),p[$]||null}function ve($,Ie){let Ye=v,De=!1;if($){Ye=x.get(Ie),Ye===void 0&&(Ye=[],x.set(Ie,Ye));let xt=$.textures;if(Ye.length!==xt.length||Ye[0]!==n.COLOR_ATTACHMENT0){for(let at=0,qt=xt.length;at<qt;at++)Ye[at]=n.COLOR_ATTACHMENT0+at;Ye.length=xt.length,De=!0}}else Ye[0]!==n.BACK&&(Ye[0]=n.BACK,De=!0);De&&n.drawBuffers(Ye)}function _e($){return w!==$?(n.useProgram($),w=$,!0):!1}let qe={[Ca]:n.FUNC_ADD,[_1]:n.FUNC_SUBTRACT,[b1]:n.FUNC_REVERSE_SUBTRACT};qe[S1]=n.MIN,qe[M1]=n.MAX;let dt={[au]:n.ZERO,[Rf]:n.ONE,[Cf]:n.SRC_COLOR,[f0]:n.SRC_ALPHA,[C1]:n.SRC_ALPHA_SATURATE,[A1]:n.DST_COLOR,[E1]:n.DST_ALPHA,[w1]:n.ONE_MINUS_SRC_COLOR,[d0]:n.ONE_MINUS_SRC_ALPHA,[R1]:n.ONE_MINUS_DST_COLOR,[T1]:n.ONE_MINUS_DST_ALPHA,[I1]:n.CONSTANT_COLOR,[P1]:n.ONE_MINUS_CONSTANT_COLOR,[L1]:n.CONSTANT_ALPHA,[D1]:n.ONE_MINUS_CONSTANT_ALPHA};function Pe($,Ie,Ye,De,xt,at,qt,$e,jt,Tt){if($===Ra){d===!0&&(ne(n.BLEND),d=!1);return}if(d===!1&&(k(n.BLEND),d=!0),$!==Af){if($!==h||Tt!==I){if((b!==Ca||T!==Ca)&&(n.blendEquation(n.FUNC_ADD),b=Ca,T=Ca),Tt)switch($){case Yl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case c0:n.blendFunc(n.ONE,n.ONE);break;case u0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case h0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ln("WebGLState: Invalid blending: ",$);break}else switch($){case Yl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case c0:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case u0:ln("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case h0:ln("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ln("WebGLState: Invalid blending: ",$);break}_=null,S=null,y=null,f=null,M.set(0,0,0),R=0,h=$,I=Tt}return}xt=xt||Ie,at=at||Ye,qt=qt||De,(Ie!==b||xt!==T)&&(n.blendEquationSeparate(qe[Ie],qe[xt]),b=Ie,T=xt),(Ye!==_||De!==S||at!==y||qt!==f)&&(n.blendFuncSeparate(dt[Ye],dt[De],dt[at],dt[qt]),_=Ye,S=De,y=at,f=qt),($e.equals(M)===!1||jt!==R)&&(n.blendColor($e.r,$e.g,$e.b,jt),M.copy($e),R=jt),h=$,I=!1}function Je($,Ie){$.side===Br?ne(n.CULL_FACE):k(n.CULL_FACE);let Ye=$.side===Zi;Ie&&(Ye=!Ye),ze(Ye),$.blending===Yl&&$.transparent===!1?Pe(Ra):Pe($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let De=$.stencilWrite;l.setTest(De),De&&(l.setMask($.stencilWriteMask),l.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),l.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Qe($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze($){N!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),N=$)}function be($){$!==x1?(k(n.CULL_FACE),$!==q&&($===l0?n.cullFace(n.BACK):$===y1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),q=$}function Ke($){$!==U&&(A&&n.lineWidth($),U=$)}function Qe($,Ie,Ye){$?(k(n.POLYGON_OFFSET_FILL),(V!==Ie||z!==Ye)&&(V=Ie,z=Ye,o.getReversed()&&(Ie=-Ie,Ye=-Ye),n.polygonOffset(Ie,Ye))):ne(n.POLYGON_OFFSET_FILL)}function Lt($){$?k(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function Nt($){$===void 0&&($=n.TEXTURE0+H-1),D!==$&&(n.activeTexture($),D=$)}function c($,Ie,Ye){Ye===void 0&&(D===null?Ye=n.TEXTURE0+H-1:Ye=D);let De=Z[Ye];De===void 0&&(De={type:void 0,texture:void 0},Z[Ye]=De),(De.type!==$||De.texture!==Ie)&&(D!==Ye&&(n.activeTexture(Ye),D=Ye),n.bindTexture($,Ie||Re[$]),De.type=$,De.texture=Ie)}function Ht(){let $=Z[D];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function We(){try{n.compressedTexImage2D(...arguments)}catch($){ln("WebGLState:",$)}}function Ut(){try{n.compressedTexImage3D(...arguments)}catch($){ln("WebGLState:",$)}}function re(){try{n.texSubImage2D(...arguments)}catch($){ln("WebGLState:",$)}}function Me(){try{n.texSubImage3D(...arguments)}catch($){ln("WebGLState:",$)}}function we(){try{n.compressedTexSubImage2D(...arguments)}catch($){ln("WebGLState:",$)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch($){ln("WebGLState:",$)}}function L(){try{n.texStorage2D(...arguments)}catch($){ln("WebGLState:",$)}}function C(){try{n.texStorage3D(...arguments)}catch($){ln("WebGLState:",$)}}function O(){try{n.texImage2D(...arguments)}catch($){ln("WebGLState:",$)}}function he(){try{n.texImage3D(...arguments)}catch($){ln("WebGLState:",$)}}function pe($){return m[$]!==void 0?m[$]:n.getParameter($)}function Le($,Ie){m[$]!==Ie&&(n.pixelStorei($,Ie),m[$]=Ie)}function nt($){X.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),X.copy($))}function ye($){de.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),de.copy($))}function Ae($,Ie){let Ye=u.get(Ie);Ye===void 0&&(Ye=new WeakMap,u.set(Ie,Ye));let De=Ye.get($);De===void 0&&(De=n.getUniformBlockIndex(Ie,$.name),n.uniformBlockBinding(Ie,De,De),Ye.set($,De))}function ot($,Ie,Ye){let xt=u.get(Ie).get($);a[xt]!==Ye&&(n.bindBufferBase(n.UNIFORM_BUFFER,xt,Ye),a[xt]=Ye)}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),g={},m={},D=null,Z={},p={},a={},x=new WeakMap,v=[],w=null,d=!1,h=null,b=null,_=null,S=null,T=null,y=null,f=null,M=new Wn(0,0,0),R=0,I=!1,N=null,q=null,U=null,V=null,z=null,X.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:k,disable:ne,bindFramebuffer:ue,getBoundFramebuffer:le,drawBuffers:ve,useProgram:_e,setBlending:Pe,setMaterial:Je,setFlipSided:ze,setCullFace:be,setLineWidth:Ke,setPolygonOffset:Qe,setScissorTest:Lt,activeTexture:Nt,bindTexture:c,unbindTexture:Ht,compressedTexImage2D:We,compressedTexImage3D:Ut,texImage2D:O,texImage3D:he,pixelStorei:Le,getParameter:pe,updateUBOMapping:Ae,uniformBlockBinding:ot,texStorage2D:L,texStorage3D:C,texSubImage2D:re,texSubImage3D:Me,compressedTexSubImage2D:we,compressedTexSubImage3D:Se,scissor:nt,viewport:ye,reset:Mt}}function iw(n,e,t,i,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Mn,g=new WeakMap,m=new Set,p,x=new WeakMap,v=new Set,w=new FinalizationRegistry(L=>v.delete(L)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(L,C){return d?new OffscreenCanvas(L,C):zl("canvas")}function b(L,C,O){let he=1,pe=Se(L);if((pe.width>O||pe.height>O)&&(he=O/Math.max(pe.width,pe.height)),he<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Le=Math.floor(he*pe.width),nt=Math.floor(he*pe.height);p===void 0&&(p=h(Le,nt));let ye=C?h(Le,nt):p;return ye.width=Le,ye.height=nt,ye.getContext("2d").drawImage(L,0,0,Le,nt),hn("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Le+"x"+nt+")."),ye}else return"data"in L&&hn("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),L;return L}function _(L){return L.type===Ws&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){n.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,C,O,he,pe,Le=!1){if(L!==null){if(n[L]!==void 0)return n[L];hn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let nt;he&&(nt=e.get("EXT_texture_norm16"),nt||hn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ye=C;if(C===n.RED&&(O===n.FLOAT&&(ye=n.R32F),O===n.HALF_FLOAT&&(ye=n.R16F),O===n.UNSIGNED_BYTE&&(ye=n.R8),O===n.UNSIGNED_SHORT&&nt&&(ye=nt.R16_EXT),O===n.SHORT&&nt&&(ye=nt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(ye=n.R8UI),O===n.UNSIGNED_SHORT&&(ye=n.R16UI),O===n.UNSIGNED_INT&&(ye=n.R32UI),O===n.BYTE&&(ye=n.R8I),O===n.SHORT&&(ye=n.R16I),O===n.INT&&(ye=n.R32I)),C===n.RG&&(O===n.FLOAT&&(ye=n.RG32F),O===n.HALF_FLOAT&&(ye=n.RG16F),O===n.UNSIGNED_BYTE&&(ye=n.RG8),O===n.UNSIGNED_SHORT&&nt&&(ye=nt.RG16_EXT),O===n.SHORT&&nt&&(ye=nt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(ye=n.RG8UI),O===n.UNSIGNED_SHORT&&(ye=n.RG16UI),O===n.UNSIGNED_INT&&(ye=n.RG32UI),O===n.BYTE&&(ye=n.RG8I),O===n.SHORT&&(ye=n.RG16I),O===n.INT&&(ye=n.RG32I)),C===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(ye=n.RGB8UI),O===n.UNSIGNED_SHORT&&(ye=n.RGB16UI),O===n.UNSIGNED_INT&&(ye=n.RGB32UI),O===n.BYTE&&(ye=n.RGB8I),O===n.SHORT&&(ye=n.RGB16I),O===n.INT&&(ye=n.RGB32I)),C===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(ye=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(ye=n.RGBA16UI),O===n.UNSIGNED_INT&&(ye=n.RGBA32UI),O===n.BYTE&&(ye=n.RGBA8I),O===n.SHORT&&(ye=n.RGBA16I),O===n.INT&&(ye=n.RGBA32I)),C===n.RGB&&(O===n.UNSIGNED_SHORT&&nt&&(ye=nt.RGB16_EXT),O===n.SHORT&&nt&&(ye=nt.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(ye=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(ye=n.R11F_G11F_B10F)),C===n.RGBA){let Ae=Le?Wc:Dn.getTransfer(pe);O===n.FLOAT&&(ye=n.RGBA32F),O===n.HALF_FLOAT&&(ye=n.RGBA16F),O===n.UNSIGNED_BYTE&&(ye=Ae===Kn?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&nt&&(ye=nt.RGBA16_EXT),O===n.SHORT&&nt&&(ye=nt.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(ye=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(ye=n.RGB5_A1)}return(ye===n.R16F||ye===n.R32F||ye===n.RG16F||ye===n.RG32F||ye===n.RGBA16F||ye===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ye}function f(L,C){let O;return L?C===null||C===Mr||C===Ia?O=n.DEPTH24_STENCIL8:C===Ws?O=n.DEPTH32F_STENCIL8:C===$l&&(O=n.DEPTH24_STENCIL8,hn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Mr||C===Ia?O=n.DEPTH_COMPONENT24:C===Ws?O=n.DEPTH_COMPONENT32F:C===$l&&(O=n.DEPTH_COMPONENT16),O}function M(L,C){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==ui&&L.minFilter!==Si?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function R(L){let C=new WeakRef(L);i.get(L).__ref=C,v.add(C),w.register(L,C,C)}function I(L){let C=i.get(L).__ref;C!==void 0&&(v.delete(C),w.unregister(C))}function N(L){U(L.target)}function q(L){V(L.target)}function U(L){L.removeEventListener("dispose",N),I(L),H(L),L.isVideoTexture&&g.delete(L),L.isHTMLTexture&&m.delete(L)}function V(L){L.removeEventListener("dispose",q),I(L),G(L)}function z(){for(let L of v){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?V(C):U(C))}v.clear(),m.clear()}function H(L){let C=i.get(L);if(C.__webglInit===void 0)return;let O=L.source,he=x.get(O);if(he){let pe=he[C.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&A(L),Object.keys(he).length===0&&x.delete(O)}i.remove(L)}function A(L){let C=i.get(L);n.deleteTexture(C.__webglTexture);let O=L.source,he=x.get(O);delete he[C.__cacheKey],o.memory.textures--}function G(L){let C=i.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let O=L.depthTexture;if(O&&O.renderTarget===L&&U(O),L.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(C.__webglFramebuffer[pe]))for(let Le=0;Le<C.__webglFramebuffer[pe].length;Le++)n.deleteFramebuffer(C.__webglFramebuffer[pe][Le]);else n.deleteFramebuffer(C.__webglFramebuffer[pe]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[pe])}else{if(Array.isArray(C.__webglFramebuffer))for(let pe=0;pe<C.__webglFramebuffer.length;pe++)n.deleteFramebuffer(C.__webglFramebuffer[pe]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let pe=0;pe<C.__webglColorRenderbuffer.length;pe++)C.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[pe]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let he=L.textures;for(let pe=0,Le=he.length;pe<Le;pe++){let nt=i.get(he[pe]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(he[pe])}i.remove(L)}let B=0;function D(){B=0}function Z(){return B}function ce(L){B=L}function K(){let L=B;return L>=s.maxTextures&&hn("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,L}function X(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function de(L,C){let O=i.get(L);if(L.isVideoTexture&&Me(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&O.__version!==L.version){let he=L.image;if(he===null)hn("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)hn("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(O,L,C);return}}else L.isExternalTexture&&(O.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+C)}function ge(L,C){let O=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){Pe(O,L,C);return}else L.isExternalTexture&&(O.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+C)}function Re(L,C){let O=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){Pe(O,L,C);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+C)}function k(L,C){let O=i.get(L);if(L.version>0&&O.__version!==L.version){Je(O,L,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+C)}let ne={[Do]:n.REPEAT,[Ur]:n.CLAMP_TO_EDGE,[ef]:n.MIRRORED_REPEAT},ue={[ui]:n.NEAREST,[If]:n.NEAREST_MIPMAP_NEAREST,[M0]:n.NEAREST_MIPMAP_LINEAR,[Si]:n.LINEAR,[F1]:n.LINEAR_MIPMAP_NEAREST,[sr]:n.LINEAR_MIPMAP_LINEAR},le={[B1]:n.NEVER,[D0]:n.ALWAYS,[H1]:n.LESS,[P0]:n.LEQUAL,[V1]:n.EQUAL,[L0]:n.GEQUAL,[W1]:n.GREATER,[G1]:n.NOTEQUAL};function ve(L,C){let O=C.magFilter,he=C.minFilter;if(C.type===Ws&&C.format!==Or&&C.format!==Vr&&e.has("OES_texture_float_linear")===!1&&((O!==ui||he!==ui&&he!==If)&&Fr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=ui,he=he!==ui&&he!==Si&&C.mipmaps.length>0?If:ui),n.texParameteri(L,n.TEXTURE_WRAP_S,ne[C.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ne[C.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ne[C.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ue[O]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ue[he]),C.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,le[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ui||C.minFilter!==M0&&C.minFilter!==sr||C.type===Ws&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function _e(L,C){let O=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",N),R(C));let he=C.source,pe=x.get(he);pe===void 0&&(pe={},x.set(he,pe));let Le=X(C);if(Le!==L.__cacheKey){pe[Le]===void 0&&(pe[Le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),pe[Le].usedTimes++;let nt=pe[L.__cacheKey];nt!==void 0&&(pe[L.__cacheKey].usedTimes--,nt.usedTimes===0&&A(C)),L.__cacheKey=Le,L.__webglTexture=pe[Le].texture}return O}function qe(L,C,O){return Math.floor(Math.floor(L/O)/C)}function dt(L,C,O,he){let Le=L.updateRanges;if(Le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,O,he,C.data);else{Le.sort((Mt,$)=>Mt.start-$.start);let nt=0;for(let Mt=1;Mt<Le.length;Mt++){let $=Le[nt],Ie=Le[Mt],Ye=$.start+$.count,De=qe(Ie.start,C.width,4),xt=qe($.start,C.width,4);Ie.start<=Ye+1&&De===xt&&qe(Ie.start+Ie.count-1,C.width,4)===De?$.count=Math.max($.count,Ie.start+Ie.count-$.start):(++nt,Le[nt]=Ie)}Le.length=nt+1;let ye=t.getParameter(n.UNPACK_ROW_LENGTH),Ae=t.getParameter(n.UNPACK_SKIP_PIXELS),ot=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Mt=0,$=Le.length;Mt<$;Mt++){let Ie=Le[Mt],Ye=Math.floor(Ie.start/4),De=Math.ceil(Ie.count/4),xt=Ye%C.width,at=Math.floor(Ye/C.width),qt=De,$e=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),t.pixelStorei(n.UNPACK_SKIP_ROWS,at),t.texSubImage2D(n.TEXTURE_2D,0,xt,at,qt,$e,O,he,C.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ye),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,ot)}}function Pe(L,C,O){let he=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(he=n.TEXTURE_3D);let pe=_e(L,C),Le=C.source;t.bindTexture(he,L.__webglTexture,n.TEXTURE0+O);let nt=i.get(Le);if(Le.version!==nt.__version||pe===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let $e=Dn.getPrimaries(Dn.workingColorSpace),jt=C.colorSpace===go?null:Dn.getPrimaries(C.colorSpace),Tt=C.colorSpace===go||$e===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let Ae=b(C.image,!1,s.maxTextureSize);Ae=we(C,Ae);let ot=r.convert(C.format,C.colorSpace),Mt=r.convert(C.type),$=y(C.internalFormat,ot,Mt,C.normalized,C.colorSpace,C.isVideoTexture);ve(he,C);let Ie,Ye=C.mipmaps,De=C.isVideoTexture!==!0,xt=nt.__version===void 0||pe===!0,at=Le.dataReady,qt=M(C,Ae);if(C.isDepthTexture)$=f(C.format===Vr,C.type),xt&&(De?t.texStorage2D(n.TEXTURE_2D,1,$,Ae.width,Ae.height):t.texImage2D(n.TEXTURE_2D,0,$,Ae.width,Ae.height,0,ot,Mt,null));else if(C.isDataTexture)if(Ye.length>0){De&&xt&&t.texStorage2D(n.TEXTURE_2D,qt,$,Ye[0].width,Ye[0].height);for(let $e=0,jt=Ye.length;$e<jt;$e++)Ie=Ye[$e],De?at&&t.texSubImage2D(n.TEXTURE_2D,$e,0,0,Ie.width,Ie.height,ot,Mt,Ie.data):t.texImage2D(n.TEXTURE_2D,$e,$,Ie.width,Ie.height,0,ot,Mt,Ie.data);C.generateMipmaps=!1}else De?(xt&&t.texStorage2D(n.TEXTURE_2D,qt,$,Ae.width,Ae.height),at&&dt(C,Ae,ot,Mt)):t.texImage2D(n.TEXTURE_2D,0,$,Ae.width,Ae.height,0,ot,Mt,Ae.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){De&&xt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qt,$,Ye[0].width,Ye[0].height,Ae.depth);for(let $e=0,jt=Ye.length;$e<jt;$e++)if(Ie=Ye[$e],C.format!==vs)if(ot!==null)if(De){if(at)if(C.layerUpdates.size>0){let Tt=B0(Ie.width,Ie.height,C.format,C.type);for(let ht of C.layerUpdates){let ie=Ie.data.subarray(ht*Tt/Ie.data.BYTES_PER_ELEMENT,(ht+1)*Tt/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$e,0,0,ht,Ie.width,Ie.height,1,ot,ie)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$e,0,0,0,Ie.width,Ie.height,Ae.depth,ot,Ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$e,$,Ie.width,Ie.height,Ae.depth,0,Ie.data,0,0);else hn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?at&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$e,0,0,0,Ie.width,Ie.height,Ae.depth,ot,Mt,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$e,$,Ie.width,Ie.height,Ae.depth,0,ot,Mt,Ie.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{De&&xt&&t.texStorage2D(n.TEXTURE_2D,qt,$,Ye[0].width,Ye[0].height);for(let $e=0,jt=Ye.length;$e<jt;$e++)Ie=Ye[$e],C.format!==vs?ot!==null?De?at&&t.compressedTexSubImage2D(n.TEXTURE_2D,$e,0,0,Ie.width,Ie.height,ot,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,$e,$,Ie.width,Ie.height,0,Ie.data):hn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?at&&t.texSubImage2D(n.TEXTURE_2D,$e,0,0,Ie.width,Ie.height,ot,Mt,Ie.data):t.texImage2D(n.TEXTURE_2D,$e,$,Ie.width,Ie.height,0,ot,Mt,Ie.data)}else if(C.isDataArrayTexture)if(De){if(xt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qt,$,Ae.width,Ae.height,Ae.depth),at)if(C.layerUpdates.size>0){let $e=B0(Ae.width,Ae.height,C.format,C.type);for(let jt of C.layerUpdates){let Tt=Ae.data.subarray(jt*$e/Ae.data.BYTES_PER_ELEMENT,(jt+1)*$e/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,Ae.width,Ae.height,1,ot,Mt,Tt)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,ot,Mt,Ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$,Ae.width,Ae.height,Ae.depth,0,ot,Mt,Ae.data);else if(C.isData3DTexture)De?(xt&&t.texStorage3D(n.TEXTURE_3D,qt,$,Ae.width,Ae.height,Ae.depth),at&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,ot,Mt,Ae.data)):t.texImage3D(n.TEXTURE_3D,0,$,Ae.width,Ae.height,Ae.depth,0,ot,Mt,Ae.data);else if(C.isFramebufferTexture){if(xt)if(De)t.texStorage2D(n.TEXTURE_2D,qt,$,Ae.width,Ae.height);else{let $e=Ae.width,jt=Ae.height;for(let Tt=0;Tt<qt;Tt++)t.texImage2D(n.TEXTURE_2D,Tt,$,$e,jt,0,ot,Mt,null),$e>>=1,jt>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let $e=n.canvas;if($e.getAttribute("content")!=="drawable"&&$e.setAttribute("content","drawable"),Ae.hasAttribute("drawable")||Ae.setAttribute("drawable",""),Ae.parentNode!==$e){$e.appendChild(Ae),m.add(C),$e.onpaint=ie=>{let ke=ie.changedElements;for(let xe of m)ke.includes(xe.image)&&(xe.needsUpdate=!0)},$e.requestPaint();return}let jt;try{jt=$e.getElementImageDefaultSize(Ae)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;$e.requestPaint();return}let Tt=Math.ceil(jt.width),ht=Math.ceil(jt.height);if(Tt===0||ht===0)return;(xt||L.__width!==Tt||L.__height!==ht)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Tt,ht,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Tt,L.__height=ht),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Ae,{width:Tt,height:ht}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ye.length>0){if(De&&xt){let $e=Se(Ye[0]);t.texStorage2D(n.TEXTURE_2D,qt,$,$e.width,$e.height)}for(let $e=0,jt=Ye.length;$e<jt;$e++)Ie=Ye[$e],De?at&&t.texSubImage2D(n.TEXTURE_2D,$e,0,0,ot,Mt,Ie):t.texImage2D(n.TEXTURE_2D,$e,$,ot,Mt,Ie);C.generateMipmaps=!1}else if(De){if(xt){let $e=Se(Ae);t.texStorage2D(n.TEXTURE_2D,qt,$,$e.width,$e.height)}at&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,Mt,Ae)}else t.texImage2D(n.TEXTURE_2D,0,$,ot,Mt,Ae);_(C)&&C.mipmapsAutoUpdate===!0&&S(he),nt.__version=Le.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Je(L,C,O){if(C.image.length!==6)return;let he=_e(L,C),pe=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+O);let Le=i.get(pe);if(pe.version!==Le.__version||he===!0){t.activeTexture(n.TEXTURE0+O);let nt=Dn.getPrimaries(Dn.workingColorSpace),ye=C.colorSpace===go?null:Dn.getPrimaries(C.colorSpace),Ae=C.colorSpace===go||nt===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ot=C.isCompressedTexture||C.image[0].isCompressedTexture,Mt=C.image[0]&&C.image[0].isDataTexture,$=[];for(let ht=0;ht<6;ht++)!ot&&!Mt?$[ht]=b(C.image[ht],!0,s.maxCubemapSize):$[ht]=Mt?C.image[ht].image:C.image[ht],$[ht]=we(C,$[ht]);let Ie=$[0],Ye=r.convert(C.format,C.colorSpace),De=r.convert(C.type),xt=y(C.internalFormat,Ye,De,C.normalized,C.colorSpace),at=C.isVideoTexture!==!0,qt=Le.__version===void 0||he===!0,$e=pe.dataReady,jt=M(C,Ie);ve(n.TEXTURE_CUBE_MAP,C);let Tt;if(C.isDepthTexture){if(xt=f(C.format===Vr,C.type),qt)if(at)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,Ie.width,Ie.height);else for(let ht=0;ht<6;ht++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,xt,Ie.width,Ie.height,0,Ye,De,null)}else if(ot){at&&qt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,jt,xt,Ie.width,Ie.height);for(let ht=0;ht<6;ht++){Tt=$[ht].mipmaps;for(let ie=0;ie<Tt.length;ie++){let ke=Tt[ie];C.format!==vs?Ye!==null?at?$e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ie,0,0,ke.width,ke.height,Ye,ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ie,xt,ke.width,ke.height,0,ke.data):hn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?$e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ie,0,0,ke.width,ke.height,Ye,De,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ie,xt,ke.width,ke.height,0,Ye,De,ke.data)}}}else{if(Tt=C.mipmaps,at&&qt){Tt.length>0&&jt++;let ht=Se($[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,jt,xt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(Mt){at?$e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,$[ht].width,$[ht].height,Ye,De,$[ht].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,xt,$[ht].width,$[ht].height,0,Ye,De,$[ht].data);for(let ie=0;ie<Tt.length;ie++){let xe=Tt[ie].image[ht].image;at?$e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ie+1,0,0,xe.width,xe.height,Ye,De,xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ie+1,xt,xe.width,xe.height,0,Ye,De,xe.data)}}else{at?$e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ye,De,$[ht]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,xt,Ye,De,$[ht]);for(let ie=0;ie<Tt.length;ie++){let ke=Tt[ie];at?$e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ie+1,0,0,Ye,De,ke.image[ht]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ie+1,xt,Ye,De,ke.image[ht])}}}_(C)&&C.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Le.__version=pe.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function ze(L,C,O,he,pe,Le){let nt=r.convert(O.format,O.colorSpace),ye=r.convert(O.type),Ae=y(O.internalFormat,nt,ye,O.normalized,O.colorSpace),ot=i.get(C),Mt=i.get(O);if(Mt.__renderTarget=C,!ot.__hasExternalTextures){let $=Math.max(1,C.width>>Le),Ie=Math.max(1,C.height>>Le);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,Le,Ae,$,Ie,C.depth,0,nt,ye,null):t.texImage2D(pe,Le,Ae,$,Ie,0,nt,ye,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),re(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,pe,Mt.__webglTexture,0,Ut(C)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,pe,Mt.__webglTexture,Le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(L,C,O){if(n.bindRenderbuffer(n.RENDERBUFFER,L),C.depthBuffer){let he=C.depthTexture,pe=he&&he.isDepthTexture?he.type:null,Le=f(C.stencilBuffer,pe),nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;re(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(C),Le,C.width,C.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(C),Le,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Le,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,L)}else{let he=C.textures;for(let pe=0;pe<he.length;pe++){let Le=he[pe],nt=r.convert(Le.format,Le.colorSpace),ye=r.convert(Le.type),Ae=y(Le.internalFormat,nt,ye,Le.normalized,Le.colorSpace);re(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(C),Ae,C.width,C.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(C),Ae,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ke(L,C,O){let he=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=i.get(C.depthTexture);pe.__renderTarget=C;let Le=he?C.depthTexture.image[0]:C.depthTexture.image;(!pe.__webglTexture||Le.width!==C.width||Le.height!==C.height)&&(Le.width=C.width,Le.height=C.height,C.depthTexture.needsUpdate=!0),he?k(C.depthTexture,0):de(C.depthTexture,0);let nt=pe.__webglTexture,ye=Ut(C),Ae=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,ot=C.depthTexture.format===Vr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Or)re(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,Ae,nt,0,ye):n.framebufferTexture2D(n.FRAMEBUFFER,ot,Ae,nt,0);else if(C.depthTexture.format===Vr)re(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,Ae,nt,0,ye):n.framebufferTexture2D(n.FRAMEBUFFER,ot,Ae,nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(L){let C=i.get(L),O=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let he=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),he){let pe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,he.removeEventListener("dispose",pe)};he.addEventListener("dispose",pe),C.__depthDisposeCallback=pe}C.__boundDepthTexture=he}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(O)for(let he=0;he<6;he++)Ke(C.__webglFramebuffer[he],L,he);else L.texture.mipmaps.length>0?Ke(C.__webglFramebuffer[0],L,0):Ke(C.__webglFramebuffer,L,0);else if(O){C.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[he]),C.__webglDepthbuffer[he]===void 0)C.__webglDepthbuffer[he]=n.createRenderbuffer(),be(C.__webglDepthbuffer[he],L,!1);else{let pe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=C.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,Le),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Le)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),be(C.__webglDepthbuffer,L,!1);else{let pe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Le),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(L,C,O){let he=i.get(L);C!==void 0&&ze(he.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Qe(L)}function Nt(L){let C=L.texture,O=i.get(L),he=i.get(C);L.addEventListener("dispose",q),R(L);let pe=L.textures,Le=L.isWebGLCubeRenderTarget===!0,nt=pe.length>1;if(nt||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=C.version,o.memory.textures++),Le){O.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(C.mipmaps.length>0){O.__webglFramebuffer[ye]=[];for(let Ae=0;Ae<C.mipmaps.length;Ae++)O.__webglFramebuffer[ye][Ae]=n.createFramebuffer()}else O.__webglFramebuffer[ye]=n.createFramebuffer()}else{if(C.mipmaps.length>0){O.__webglFramebuffer=[];for(let ye=0;ye<C.mipmaps.length;ye++)O.__webglFramebuffer[ye]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(nt)for(let ye=0,Ae=pe.length;ye<Ae;ye++){let ot=i.get(pe[ye]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&re(L)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ye=0;ye<pe.length;ye++){let Ae=pe[ye];O.__webglColorRenderbuffer[ye]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ye]);let ot=r.convert(Ae.format,Ae.colorSpace),Mt=r.convert(Ae.type),$=y(Ae.internalFormat,ot,Mt,Ae.normalized,Ae.colorSpace,L.isXRRenderTarget===!0),Ie=Ut(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,$,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,O.__webglColorRenderbuffer[ye])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),be(O.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Le){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),ve(n.TEXTURE_CUBE_MAP,C);for(let ye=0;ye<6;ye++)if(C.mipmaps.length>0)for(let Ae=0;Ae<C.mipmaps.length;Ae++)ze(O.__webglFramebuffer[ye][Ae],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ae);else ze(O.__webglFramebuffer[ye],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);_(C)?S(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(nt){for(let ye=0,Ae=pe.length;ye<Ae;ye++){let ot=pe[ye],Mt=i.get(ot),$=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&($=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,Mt.__webglTexture),ve($,ot),ze(O.__webglFramebuffer,L,ot,n.COLOR_ATTACHMENT0+ye,$,0),_(ot)&&S($)}t.unbindTexture()}else{let ye=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ye=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,he.__webglTexture),ve(ye,C),C.mipmaps.length>0)for(let Ae=0;Ae<C.mipmaps.length;Ae++)ze(O.__webglFramebuffer[Ae],L,C,n.COLOR_ATTACHMENT0,ye,Ae);else ze(O.__webglFramebuffer,L,C,n.COLOR_ATTACHMENT0,ye,0);_(C)?S(ye):C.mipmaps.length>0&&n.texParameteri(ye,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Qe(L)}function c(L){let C=L.textures;for(let O=0,he=C.length;O<he;O++){let pe=C[O];if(_(pe)&&pe.mipmapsAutoUpdate===!0){let Le=T(L),nt=i.get(pe).__webglTexture;t.bindTexture(Le,nt),S(Le),t.unbindTexture()}}}let Ht=[];function We(L){if(L.samples>0){if(re(L)===!1){let C=L.textures,O=L.width,he=L.height,pe=n.COLOR_BUFFER_BIT,Le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=i.get(L),ye=C.length>1;if(ye)for(let ot=0;ot<C.length;ot++)t.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let ot=0;ot<C.length;ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),ye){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,nt.__webglColorRenderbuffer[ot]);let Mt=i.get(C[ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Mt,0)}n.blitFramebuffer(0,0,O,he,0,0,O,he,pe,n.NEAREST),a===!0&&(Ht.length=0,Ht.push(n.COLOR_ATTACHMENT0+ot),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ht.push(Le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ye)for(let ot=0;ot<C.length;ot++){t.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,nt.__webglColorRenderbuffer[ot]);let Mt=i.get(C[ot]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,Mt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&a){let C=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Ut(L){return Math.min(s.maxSamples,L.samples)}function re(L){let C=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Me(L){let C=o.render.frame;g.get(L)!==C&&(g.set(L,C),L.update())}function we(L,C){let O=L.colorSpace,he=L.format,pe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||O!==Ma&&O!==go&&(Dn.getTransfer(O)===Kn?(he!==vs||pe!==Vs)&&hn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ln("WebGLTextures: Unsupported texture color space:",O)),C}function Se(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=K,this.resetTextureUnits=D,this.getTextureUnits=Z,this.setTextureUnits=ce,this.setTexture2D=de,this.setTexture2DArray=ge,this.setTexture3D=Re,this.setTextureCube=k,this.rebindTextures=Lt,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=c,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=re,this.dispose=z}function sw(n,e){function t(i,s=go){let r,o=Dn.getTransfer(s);if(i===Vs)return n.UNSIGNED_BYTE;if(i===Lf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Df)return n.UNSIGNED_SHORT_5_5_5_1;if(i===T0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===A0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===w0)return n.BYTE;if(i===E0)return n.SHORT;if(i===$l)return n.UNSIGNED_SHORT;if(i===Pf)return n.INT;if(i===Mr)return n.UNSIGNED_INT;if(i===Ws)return n.FLOAT;if(i===wr)return n.HALF_FLOAT;if(i===R0)return n.ALPHA;if(i===C0)return n.RGB;if(i===vs)return n.RGBA;if(i===Or)return n.DEPTH_COMPONENT;if(i===Vr)return n.DEPTH_STENCIL;if(i===Jl)return n.RED;if(i===Nf)return n.RED_INTEGER;if(i===Bo)return n.RG;if(i===Uf)return n.RG_INTEGER;if(i===Ff)return n.RGBA_INTEGER;if(i===uu||i===hu||i===fu||i===du)if(o===Kn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===du)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===du)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Of||i===kf||i===zf||i===Bf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Of)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hf||i===Vf||i===Wf||i===Gf||i===qf||i===pu||i===Xf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hf||i===Vf)return o===Kn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wf)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gf)return r.COMPRESSED_R11_EAC;if(i===qf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===pu)return r.COMPRESSED_RG11_EAC;if(i===Xf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yf||i===$f||i===Jf||i===Zf||i===Kf||i===jf||i===Qf||i===ed||i===td||i===nd||i===id||i===sd||i===rd||i===od)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yf)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$f)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jf)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zf)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kf)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jf)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qf)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ed)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===td)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nd)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===id)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sd)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rd)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===od)return o===Kn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ad||i===ld||i===cd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ad)return o===Kn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ld)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ud||i===hd||i===mu||i===fd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ud)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ia?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var rw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ow=`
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

}`,tm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new jc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ai({vertexShader:rw,fragmentShader:ow,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nm=class extends kr{constructor(e,t){super();let i=this,s=null,r=1,o=null,l="local-floor",a=1,u=null,g=null,m=null,p=null,x=null,v=null,w=typeof XRWebGLBinding<"u",d=new tm,h={},b=t.getContextAttributes(),_=null,S=null,T=[],y=[],f=new Mn,M=null,R=null,I=new Ji;I.viewport=new ri;let N=new Ji;N.viewport=new ri;let q=[I,N],U=new Ef,V=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let de=T[X];return de===void 0&&(de=new Vl,T[X]=de),de.getTargetRaySpace()},this.getControllerGrip=function(X){let de=T[X];return de===void 0&&(de=new Vl,T[X]=de),de.getGripSpace()},this.getHand=function(X){let de=T[X];return de===void 0&&(de=new Vl,T[X]=de),de.getHandSpace()};function H(X){let de=y.indexOf(X.inputSource);if(de===-1)return;let ge=T[de];ge!==void 0&&(ge.update(X.inputSource,X.frame,u||o),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function A(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",G);for(let X=0;X<T.length;X++){let de=y[X];de!==null&&(y[X]=null,T[X].disconnect(de))}V=null,z=null,d.reset();for(let X in h)delete h[X];if(e.setRenderTarget(_),x=null,p=null,m=null,s=null,S=null,K.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(f.width,f.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&hn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,i.isPresenting===!0&&hn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return m===null&&w&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",A),s.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(f),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Re=null,k=null;b.depth&&(k=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=b.stencil?Vr:Or,Re=b.stencil?Ia:Mr);let ne={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};m=this.getBinding(),p=m.createProjectionLayer(ne),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new ys(p.textureWidth,p.textureHeight,{format:vs,type:Vs,depthTexture:new po(p.textureWidth,p.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ge={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new ys(x.framebufferWidth,x.framebufferHeight,{format:vs,type:Vs,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),u=null,o=await s.requestReferenceSpace(l),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function G(X){for(let de=0;de<X.removed.length;de++){let ge=X.removed[de],Re=y.indexOf(ge);Re>=0&&(y[Re]=null,T[Re].disconnect(ge))}for(let de=0;de<X.added.length;de++){let ge=X.added[de],Re=y.indexOf(ge);if(Re===-1){for(let ne=0;ne<T.length;ne++)if(ne>=y.length){y.push(ge),Re=ne;break}else if(y[ne]===null){y[ne]=ge,Re=ne;break}if(Re===-1)break}let k=T[Re];k&&k.connect(ge)}}function B(X,de){de===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(de.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let de=X.near,ge=X.far;d.texture!==null&&(d.depthNear>0&&(de=d.depthNear),d.depthFar>0&&(ge=d.depthFar)),U.near=N.near=I.near=de,U.far=N.far=I.far=ge,(V!==U.near||z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,z=U.far),U.layers.mask=X.layers.mask|6,I.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let Re=X.parent,k=U.cameras;B(U,Re);for(let ne=0;ne<k.length;ne++)B(k[ne],Re);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),D(X,U,Re)};function D(X,de,ge){ge===null?X.matrix.copy(de.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(de.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(de.projectionMatrix),X.projectionMatrixInverse.copy(de.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=nf*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&x===null))return a},this.setFoveation=function(X){a=X,p!==null&&(p.fixedFoveation=X),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=X)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(X){return h[X]};let Z=null;function ce(X,de){if(g=de.getViewerPose(u||o),v=de,g!==null){let ge=g.views;x!==null&&(e.setRenderTargetFramebuffer(S,x.framebuffer),e.setRenderTarget(S));let Re=!1;ge.length!==U.cameras.length&&(U.cameras.length=0,Re=!0);for(let le=0;le<ge.length;le++){let ve=ge[le],_e=null;if(x!==null)_e=x.getViewport(ve);else{let dt=m.getViewSubImage(p,ve);_e=dt.viewport,le===0&&(e.setRenderTargetTextures(S,dt.colorTexture,dt.depthStencilTexture),e.setRenderTarget(S))}let qe=q[le];qe===void 0&&(qe=new Ji,qe.layers.enable(le),qe.viewport=new ri,q[le]=qe),qe.matrix.fromArray(ve.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(ve.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(_e.x,_e.y,_e.width,_e.height),le===0&&(U.matrix.copy(qe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Re===!0&&U.cameras.push(qe)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){m=i.getBinding();let le=m.getDepthInformation(ge[0]);le&&le.isValid&&le.texture&&d.init(le,s.renderState)}if(k&&k.includes("camera-access")&&w){e.state.unbindTexture(),m=i.getBinding();for(let le=0;le<ge.length;le++){let ve=ge[le].camera;if(ve){let _e=h[ve];_e||(_e=new jc,h[ve]=_e);let qe=m.getCameraImage(ve);_e.sourceTexture=qe}}}}for(let ge=0;ge<T.length;ge++){let Re=y[ge],k=T[ge];Re!==null&&k!==void 0&&k.update(Re,de,u||o)}Z&&Z(X,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),v=null}let K=new bx;K.setAnimationLoop(ce),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}},aw=new wn,Px=new gn;Px.set(-1,0,0,0,1,0,0,0,1);function lw(n,e){function t(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function i(d,h){h.color.getRGB(d.fogColor.value,O0(n)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function s(d,h,b,_,S){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(d,h):h.isMeshLambertMaterial?(r(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(d,h),m(d,h)):h.isMeshPhongMaterial?(r(d,h),g(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(d,h),p(d,h),h.isMeshPhysicalMaterial&&x(d,h,S)):h.isMeshMatcapMaterial?(r(d,h),v(d,h)):h.isMeshDepthMaterial?r(d,h):h.isMeshDistanceMaterial?(r(d,h),w(d,h)):h.isMeshNormalMaterial?r(d,h):h.isLineBasicMaterial?(o(d,h),h.isLineDashedMaterial&&l(d,h)):h.isPointsMaterial?a(d,h,b,_):h.isSpriteMaterial?u(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,t(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===Zi&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,t(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===Zi&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,t(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,t(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let b=e.get(h),_=b.envMap,S=b.envMapRotation;_&&(d.envMap.value=_,d.envMapRotation.value.setFromMatrix4(aw.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Px),d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,d.aoMapTransform))}function o(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform))}function l(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function a(d,h,b,_){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*b,d.scale.value=_*.5,h.map&&(d.map.value=h.map,t(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function u(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function g(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function m(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function p(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function x(d,h,b){d.ior.value=h.ior,h.diffuseRoughness>0&&(d.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Zi&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.retroreflectivity>0&&(d.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,h){h.matcap&&(d.matcap.value=h.matcap)}function w(d,h){let b=e.get(h).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function cw(n,e,t,i){let s={},r={};function o(b,_){let S=_.program;i.uniformBlockBinding(b,S,s[b.id])}function l(b,_){let S=s[b.id];S===void 0&&(v(b),S=a(b),s[b.id]=S,b.addEventListener("dispose",d));let T=_.program;i.updateUBOMapping(b,T);let y=e.render.frame;r[b.id]!==y&&(u(b),r[b.id]=y)}function a(b){let _=n.createBuffer(),S=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function u(b){let _=s[b.id],S=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let y=0,f=S.length;y<f;y++){let M=S[y];if(Array.isArray(M))for(let R=0,I=M.length;R<I;R++)g(M[R],y,R,T);else g(M,y,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(b,_,S,T){if(p(b,_,S,T)===!0){let y=b.__offset,f=b.value;if(Array.isArray(f)){let M=0;for(let R=0;R<f.length;R++){let I=f[R],N=w(I,!0);m(I,b.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(f,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,b.__data)}}function m(b,_,S){typeof b=="number"||typeof b=="boolean"?_[S]=b:b.isMatrix3?(_[S]=b.elements[0],_[S+1]=b.elements[1],_[S+2]=b.elements[2],_[S+3]=0,_[S+4]=b.elements[3],_[S+5]=b.elements[4],_[S+6]=b.elements[5],_[S+7]=0,_[S+8]=b.elements[6],_[S+9]=b.elements[7],_[S+10]=b.elements[8],_[S+11]=0):ArrayBuffer.isView(b)?_.set(b.subarray(0,_.length-S),S):b.toArray(_,S)}function p(b,_,S,T){let y=b.value,f=_+"_"+S;if(Array.isArray(y)){T[f]===void 0&&(T[f]=[]);let M=T[f],R=!1;for(let I=0;I<y.length;I++)x(y[I],M,I)===!0&&(R=!0);return R}return x(y,T,f)}function x(b,_,S){if(_[S]===void 0)return typeof b=="number"||typeof b=="boolean"?_[S]=b:ArrayBuffer.isView(b)?_[S]=b.slice():_[S]=b.clone(),!0;{let T=_[S];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return _[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function v(b){let _=b.uniforms,S=0,T=16;for(let f=0,M=_.length;f<M;f++){let R=Array.isArray(_[f])?_[f]:[_[f]];for(let I=0,N=R.length;I<N;I++){let q=R[I],U=Array.isArray(q.value)?q.value:[q.value],V=Array.isArray(_[f])||Array.isArray(q.value),z=S;for(let A=0,G=U.length;A<G;A++){let B=U[A],D=w(B,V),Z=S%T,ce=Z%D.boundary,K=Z+ce;S+=ce,K!==0&&T-K<D.storage&&(S+=T-K),A===0&&(z=S),S+=D.storage}let H=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new H((S-z)/Float32Array.BYTES_PER_ELEMENT),q.__offset=z}}let y=S%T;return y>0&&(S+=T-y),b.__size=S,b.__cache={},this}function w(b,_){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?hn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):hn("WebGLRenderer: Unsupported uniform value type.",b),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(b){let _=b.target;_.removeEventListener("dispose",d),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function h(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:l,dispose:h}}var uw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wr=null;function hw(){return Wr===null&&(Wr=new Bs(uw,16,16,Bo,wr),Wr.name="DFG_LUT",Wr.minFilter=Si,Wr.magFilter=Si,Wr.wrapS=Ur,Wr.wrapT=Ur,Wr.generateMipmaps=!1,Wr.needsUpdate=!0),Wr}var vd=class{constructor(e={}){let{canvas:t=X1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:u=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:x=Vs}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;let w=x,d=new Set([Ff,Uf,Nf]),h=new Set([Vs,Mr,$l,Ia,Lf,Df]),b=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,f=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,q=null,U=null,V=null,z=null;this._outputColorSpace=zs;let H=0,A=0,G=null,B=-1,D=null,Z=new ri,ce=new ri,K=null,X=new Wn(0),de=0,ge=t.width,Re=t.height,k=1,ne=null,ue=null,le=new ri(0,0,ge,Re),ve=new ri(0,0,ge,Re),_e=!1,qe=new Aa,dt=new cf,Pe=!1,Je=!1,ze=new wn,be=new fe,Ke=new ri,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Nt(){return G===null?k:1}let c=i;function Ht(P,F){return t.getContext(P,F)}let We,Ut,re,Me,we,Se,L,C,O,he,pe,Le,nt,ye,Ae,ot,Mt,$,Ie,Ye,De,xt,at;try{let P={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:u,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",jt,!1),t.addEventListener("webglcontextrestored",Tt,!1),t.addEventListener("webglcontextcreationerror",ht,!1),c===null){let F="webgl2";if(c=Ht(F,P),c===null)throw Ht(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(P){throw t.removeEventListener("webglcontextlost",jt,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",ht,!1),ln("WebGLRenderer: "+P.message),P}function qt(){We=new S2(c),We.init(),De=new sw(c,We),Ut=new h2(c,We,e,De),re=new nw(c,We),Ut.reversedDepthBuffer&&p&&re.buffers.depth.setReversed(!0),U=c.createFramebuffer(),V=c.createFramebuffer(),z=c.createFramebuffer(),Me=new E2(c),we=new VM,Se=new iw(c,We,re,we,Ut,De,Me),L=new b2(I),C=new w_(c),xt=new c2(c,C),O=new M2(c,C,Me,xt),he=new A2(c,O,C,xt,Me),$=new T2(c,Ut,Se),Ae=new f2(we),pe=new HM(I,L,We,Ut,xt,Ae),Le=new lw(I,we),nt=new GM,ye=new ZM(We),Mt=new l2(I,L,re,he,v,a),ot=new tw(I,he,Ut),at=new cw(c,Me,Ut,re),Ie=new u2(c,We,Me),Ye=new w2(c,We,Me),Me.programs=pe.programs,I.capabilities=Ut,I.extensions=We,I.properties=we,I.renderLists=nt,I.shadowMap=ot,I.state=re,I.info=Me}w!==Vs&&(R=new C2(w,t.width,t.height,l,s,r));let $e=new nm(I,c);this.xr=$e,this.getContext=function(){return c},this.getContextAttributes=function(){return c.getContextAttributes()},this.forceContextLoss=function(){let P=We.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=We.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P===void 0||P===k||(k=P,this.setSize(ge,Re,!1))},this.getSize=function(P){return P.set(ge,Re)},this.setSize=function(P,F,Y=!0){if($e.isPresenting){hn("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=P,Re=F,t.width=Math.floor(P*k),t.height=Math.floor(F*k),Y===!0&&(t.style.width=P+"px",t.style.height=F+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,P,F)},this.getDrawingBufferSize=function(P){return P.set(ge*k,Re*k).floor()},this.setDrawingBufferSize=function(P,F,Y){ge=P,Re=F,k=Y,t.width=Math.floor(P*Y),t.height=Math.floor(F*Y),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,P,F)},this.setEffects=function(P){if(w===Vs){ln("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let F=0;F<P.length;F++)if(P[F].isOutputPass===!0){hn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Z)},this.getViewport=function(P){return P.copy(le)},this.setViewport=function(P,F,Y,oe){P.isVector4?le.set(P.x,P.y,P.z,P.w):le.set(P,F,Y,oe),re.viewport(Z.copy(le).multiplyScalar(Nt()).round())},this.getScissor=function(P){return P.copy(ve)},this.setScissor=function(P,F,Y,oe){P.isVector4?ve.set(P.x,P.y,P.z,P.w):ve.set(P,F,Y,oe),re.scissor(ce.copy(ve).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(P){re.setScissorTest(_e=P)},this.setOpaqueSort=function(P){ne=P},this.setTransparentSort=function(P){ue=P},this.getClearColor=function(P){return P.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(P=!0,F=!0,Y=!0){let oe=0;if(P){let se=!1;if(G!==null){let He=G.texture.format;se=d.has(He)}if(se){let He=G.texture.type,je=h.has(He),tt=Mt.getClearColor(),ct=Mt.getClearAlpha(),Fe=tt.r,bt=tt.g,zt=tt.b;je?(b[0]=Fe,b[1]=bt,b[2]=zt,b[3]=ct,c.clearBufferuiv(c.COLOR,0,b)):(_[0]=Fe,_[1]=bt,_[2]=zt,_[3]=ct,c.clearBufferiv(c.COLOR,0,_))}else oe|=c.COLOR_BUFFER_BIT}F&&(oe|=c.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(oe|=c.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&c.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),q=P},this.dispose=function(){t.removeEventListener("webglcontextlost",jt,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",ht,!1),R!==null&&R.dispose(),Mt.dispose(),nt.dispose(),ye.dispose(),Se.dispose(),we.dispose(),L.dispose(),he.dispose(),O.dispose(),xt.dispose(),at.dispose(),pe.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",At),$e.removeEventListener("sessionend",st),Dt.stop()};function jt(P){P.preventDefault(),U0("WebGLRenderer: Context Lost."),N=!0}function Tt(){U0("WebGLRenderer: Context Restored."),N=!1;let P=Me.autoReset,F=ot.enabled,Y=ot.autoUpdate,oe=ot.needsUpdate,se=ot.type;qt(),Me.autoReset=P,ot.enabled=F,ot.autoUpdate=Y,ot.needsUpdate=oe,ot.type=se}function ht(P){ln("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ie(P){let F=P.target;F.removeEventListener("dispose",ie),ke(F)}function ke(P){xe(P),we.remove(P)}function xe(P){let F=we.get(P).programs;F!==void 0&&(F.forEach(function(Y){pe.releaseProgram(Y)}),(P.isShaderMaterial||P.isNodeMaterial)&&pe.releaseShaderCache(P))}this.renderBufferDirect=function(P,F,Y,oe,se,He){F===null&&(F=Qe);let je=se.isMesh&&se.matrixWorld.determinantAffine()<0,tt=Be(P,F,Y,oe,se);re.setMaterial(oe,je);let ct=Y.index,Fe=1;if(oe.wireframe===!0){if(ct=O.getWireframeAttribute(Y),ct===void 0)return;Fe=2}let bt=Y.drawRange,zt=Y.attributes.position,Oe=bt.start*Fe,Gt=(bt.start+bt.count)*Fe;He!==null&&(Oe=Math.max(Oe,He.start*Fe),Gt=Math.min(Gt,(He.start+He.count)*Fe)),ct!==null?(Oe=Math.max(Oe,0),Gt=Math.min(Gt,ct.count)):zt!=null&&(Oe=Math.max(Oe,0),Gt=Math.min(Gt,zt.count));let pn=Gt-Oe;if(pn<0||pn===1/0)return;xt.setup(se,oe,tt,Y,ct);let fn,un=Ie;if(ct!==null&&(fn=C.get(ct),un=Ye,un.setIndex(fn)),se.isMesh)oe.wireframe===!0?(re.setLineWidth(oe.wireframeLinewidth*Nt()),un.setMode(c.LINES)):un.setMode(c.TRIANGLES);else if(se.isLine){let yn=oe.linewidth;yn===void 0&&(yn=1),re.setLineWidth(yn*Nt()),se.isLineSegments?un.setMode(c.LINES):se.isLineLoop?un.setMode(c.LINE_LOOP):un.setMode(c.LINE_STRIP)}else se.isPoints?un.setMode(c.POINTS):se.isSprite&&un.setMode(c.TRIANGLES);if(se.isBatchedMesh)if(We.get("WEBGL_multi_draw"))un.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let yn=se._multiDrawStarts,vt=se._multiDrawCounts,ii=se._multiDrawCount,bn=ct?C.get(ct).bytesPerElement:1,Xi=we.get(oe).currentProgram.getUniforms();for(let di=0;di<ii;di++)Xi.setValue(c,"_gl_DrawID",di),un.render(yn[di]/bn,vt[di])}else if(se.isInstancedMesh)un.renderInstances(Oe,pn,se.count);else if(Y.isInstancedBufferGeometry){let yn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,vt=Math.min(Y.instanceCount,yn);un.renderInstances(Oe,pn,vt)}else un.render(Oe,pn)};function Ge(P,F,Y,oe){q!==null&&P.isNodeMaterial&&q.setObject(oe,P),Pe===!0&&Ae.setState(P,Y,!1),P.transparent===!0&&P.side===Br&&P.forceSinglePass===!1?(P.side=Zi,P.needsUpdate=!0,Zn(P,F,oe),P.side=ko,P.needsUpdate=!0,Zn(P,F,oe),P.side=Br):Zn(P,F,oe)}this.compile=function(P,F,Y=null){Y===null&&(Y=P),q!==null&&q.renderStart(P,F,Y),y=ye.get(Y),y.init(F),M.push(y),Y.traverseVisible(function(se){se.isLight&&se.layers.test(F.layers)&&(y.pushLight(se),se.castShadow&&y.pushShadow(se))}),P!==Y&&P.traverseVisible(function(se){se.isLight&&se.layers.test(F.layers)&&(y.pushLight(se),se.castShadow&&y.pushShadow(se))}),y.setupLights(),q!==null&&q.updateLights(y.state.lightsArray),Je=this.localClippingEnabled,Pe=Ae.init(this.clippingPlanes,Je),Pe===!0&&Ae.setGlobalState(this.clippingPlanes,F),q!==null&&ot.render(y.state.shadowsArray,Y,F);let oe=new Set;return P.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let He=se.material;if(He)if(Array.isArray(He))for(let je=0;je<He.length;je++){let tt=He[je];Ge(tt,Y,F,se),oe.add(tt)}else Ge(He,Y,F,se),oe.add(He)}),y=M.pop(),q!==null&&q.renderEnd(),oe},this.compileAsync=function(P,F,Y=null){let oe=this.compile(P,F,Y);return new Promise(se=>{function He(){if(oe.forEach(function(je){let ct=we.get(je).currentProgram;(ct===void 0||ct.isReady())&&oe.delete(je)}),oe.size===0){se(P);return}setTimeout(He,10)}We.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let Xe=null;function gt(P){Xe&&Xe(P)}function At(){Dt.stop()}function st(){Dt.start()}let Dt=new bx;Dt.setAnimationLoop(gt),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(P){Xe=P,$e.setAnimationLoop(P),P===null?Dt.stop():Dt.start()},$e.addEventListener("sessionstart",At),$e.addEventListener("sessionend",st),this.render=function(P,F){if(F!==void 0&&F.isCamera!==!0){ln("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;q!==null&&q.renderStart(P,F);let Y=$e.enabled===!0&&$e.isPresenting===!0,oe=R!==null&&(G===null||Y)&&R.begin(I,G);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera(F),F=$e.getCamera()),P.isScene===!0&&P.onBeforeRender(I,P,F,G),y=ye.get(P,M.length),y.init(F),y.state.textureUnits=Se.getTextureUnits(),M.push(y),ze.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?dt.setFromArrayCamera(F):qe.setFromProjectionMatrix(ze,nr,F.reversedDepth),Je=this.localClippingEnabled,Pe=Ae.init(this.clippingPlanes,Je),T=nt.get(P,f.length),T.init(),f.push(T),this.info.render.frame++,$e.enabled===!0&&$e.isPresenting===!0){let je=I.xr.getDepthSensingMesh();je!==null&&Ft(je,F,-1/0,I.sortObjects)}Ft(P,F,0,I.sortObjects),T.finish(),q!==null&&q.updateLights(y.state.lightsArray),I.sortObjects===!0&&T.sort(ne,ue),Lt=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,Lt&&Mt.addToRenderList(T,P),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&Ae.beginShadows();let se=y.state.shadowsArray;if(ot.render(se,P,F),Pe===!0&&Ae.endShadows(),(oe&&R.hasRenderPass())===!1){let je=T.opaque,tt=T.transmissive;if(y.setupLights(),F.isArrayCamera){let ct=F.cameras;if(tt.length>0)for(let Fe=0,bt=ct.length;Fe<bt;Fe++){let zt=ct[Fe];Qt(je,tt,P,zt)}Lt&&Mt.render(P);for(let Fe=0,bt=ct.length;Fe<bt;Fe++){let zt=ct[Fe];Yt(T,P,zt,zt.viewport)}}else tt.length>0&&Qt(je,tt,P,F),Lt&&Mt.render(P),Yt(T,P,F)}G!==null&&A===0&&(Se.updateMultisampleRenderTarget(G),Se.updateRenderTargetMipmap(G)),oe&&R.end(I),P.isScene===!0&&P.onAfterRender(I,P,F),xt.resetDefaultState(),B=-1,D=null,M.pop(),M.length>0?(y=M[M.length-1],Se.setTextureUnits(y.state.textureUnits),Pe===!0&&Ae.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,q!==null&&q.renderEnd()};function Ft(P,F,Y,oe){if(P.visible===!1)return;if(P.layers.test(F.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(F);else if(P.isLight)y.pushLight(P),P.castShadow&&y.pushShadow(P);else if(P.isSprite){let je=F.isArrayCamera?dt:qe;if(!P.frustumCulled||P.intersectsFrustum(je)){oe&&Ke.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ze);let tt=he.update(P),ct=P.material;ct.visible&&T.push(P,tt,ct,Y,Ke.z,null,F)}}else if(P.isMesh||P.isLine||P.isPoints){let je=F.isArrayCamera?dt:qe;if(!P.frustumCulled||P.intersectsFrustum(je)){let tt=he.update(P),ct=P.material;if(oe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ke.copy(P.boundingSphere.center)):(tt.boundingSphere===null&&tt.computeBoundingSphere(),Ke.copy(tt.boundingSphere.center)),Ke.applyMatrix4(P.matrixWorld).applyMatrix4(ze)),Array.isArray(ct)){let Fe=tt.groups;for(let bt=0,zt=Fe.length;bt<zt;bt++){let Oe=Fe[bt],Gt=ct[Oe.materialIndex];Gt&&Gt.visible&&T.push(P,tt,Gt,Y,Ke.z,Oe,F)}}else ct.visible&&T.push(P,tt,ct,Y,Ke.z,null,F)}}}let He=P.children;for(let je=0,tt=He.length;je<tt;je++)Ft(He[je],F,Y,oe)}function Yt(P,F,Y,oe){let{opaque:se,transmissive:He,transparent:je}=P;y.setupLightsView(Y),Pe===!0&&Ae.setGlobalState(I.clippingPlanes,Y),oe&&re.viewport(Z.copy(oe)),se.length>0&&En(se,F,Y),He.length>0&&En(He,F,Y),je.length>0&&En(je,F,Y),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Qt(P,F,Y,oe){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[oe.id]===void 0){let Oe=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[oe.id]=new ys(1,1,{generateMipmaps:!0,type:Oe?wr:Vs,minFilter:sr,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dn.workingColorSpace})}let He=y.state.transmissionRenderTarget[oe.id],je=oe.viewport||Z;He.setSize(je.z*I.transmissionResolutionScale,je.w*I.transmissionResolutionScale);let tt=I.getRenderTarget(),ct=I.getActiveCubeFace(),Fe=I.getActiveMipmapLevel();I.setRenderTarget(He),I.getClearColor(X),de=I.getClearAlpha(),de<1&&I.setClearColor(16777215,.5),I.clear(),Lt&&Mt.render(Y);let bt=I.toneMapping;I.toneMapping=Hr;let zt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),y.setupLightsView(oe),Pe===!0&&Ae.setGlobalState(I.clippingPlanes,oe),En(P,Y,oe),Se.updateMultisampleRenderTarget(He),Se.updateRenderTargetMipmap(He),We.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Gt=0,pn=F.length;Gt<pn;Gt++){let fn=F[Gt],{object:un,geometry:yn,material:vt,group:ii}=fn;if(vt.side===Br&&un.layers.test(oe.layers)){let bn=vt.side;vt.side=Zi,vt.needsUpdate=!0,Qn(un,Y,oe,yn,vt,ii),vt.side=bn,vt.needsUpdate=!0,Oe=!0}}Oe===!0&&(Se.updateMultisampleRenderTarget(He),Se.updateRenderTargetMipmap(He))}I.setRenderTarget(tt,ct,Fe),I.setClearColor(X,de),zt!==void 0&&(oe.viewport=zt),I.toneMapping=bt}function En(P,F,Y){let oe=F.isScene===!0?F.overrideMaterial:null;for(let se=0,He=P.length;se<He;se++){let je=P[se],{object:tt,geometry:ct,group:Fe}=je,bt=je.material;bt.allowOverride===!0&&oe!==null&&(bt=oe),tt.layers.test(Y.layers)&&Qn(tt,F,Y,ct,bt,Fe)}}function Qn(P,F,Y,oe,se,He){q!==null&&se.isNodeMaterial&&q.setObject(P,se),P.onBeforeRender(I,F,Y,oe,se,He),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),se.onBeforeRender(I,F,Y,oe,P,He),se.transparent===!0&&se.side===Br&&se.forceSinglePass===!1?(se.side=Zi,se.needsUpdate=!0,I.renderBufferDirect(Y,F,oe,se,P,He),se.side=ko,se.needsUpdate=!0,I.renderBufferDirect(Y,F,oe,se,P,He),se.side=Br):I.renderBufferDirect(Y,F,oe,se,P,He),P.onAfterRender(I,F,Y,oe,se,He)}function Ln(P){let F=0;for(let Y of P)Y.texture!==null&&F++;return F}function Zn(P,F,Y){F.isScene!==!0&&(F=Qe);let oe=we.get(P),se=y.state.lights,He=y.state.shadowsArray,je=se.state.version,tt=pe.getParameters(P,se.state,He,F,Y,y.state.lightProbeGridArray),ct=pe.getProgramCacheKey(tt),Fe=oe.programs;oe.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?F.environment:null,oe.fog=F.fog;let bt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;oe.envMap=L.get(P.envMap||oe.environment,bt),oe.envMapRotation=oe.environment!==null&&P.envMap===null?F.environmentRotation:P.envMapRotation,Fe===void 0&&(P.addEventListener("dispose",ie),Fe=new Map,oe.programs=Fe,oe.programVariants=new Map);let zt=Fe.get(ct);if(zt!==void 0){if(oe.currentProgram===zt&&oe.lightsStateVersion===je)return Ee(P,tt),zt}else tt.uniforms=pe.getUniforms(P),q!==null&&P.isNodeMaterial&&q.build(P,Y,tt),P.onBeforeCompile(tt,I),zt=pe.acquireProgram(tt,ct),Fe.set(ct,zt),oe.uniforms=tt.uniforms;let Oe=oe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Oe.clippingPlanes=Ae.uniform),Ee(P,tt),oe.needsLights=et(P),oe.lightsStateVersion=je,oe.needsLights&&(Oe.ambientLightColor.value=se.state.ambient,Oe.sunLights.value=se.state.sun,Oe.sunLightShadows.value=se.state.sunShadow,Oe.directionalLights.value=se.state.directional,Oe.directionalLightShadows.value=se.state.directionalShadow,Oe.spotLights.value=se.state.spot,Oe.spotLightShadows.value=se.state.spotShadow,Oe.rectAreaLights.value=se.state.rectArea,Oe.ltc_1.value=se.state.rectAreaLTC1,Oe.ltc_2.value=se.state.rectAreaLTC2,Oe.pointLights.value=se.state.point,Oe.pointLightShadows.value=se.state.pointShadow,Oe.hemisphereLights.value=se.state.hemi,Oe.sunShadowMatrix.value=se.state.sunShadowMatrix,Oe.sunShadowCascade.value=se.state.sunShadowCascade,Oe.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Oe.spotLightMatrix.value=se.state.spotLightMatrix,Oe.spotLightMap.value=se.state.spotLightMap,Oe.pointShadowMatrix.value=se.state.pointShadowMatrix),oe.numLightProbeGrids=Ln(y.state.lightProbeGridArray),oe.currentProgram=zt,oe.uniformsList=null,zt}function Q(P,F,Y,oe,se){let He=we.get(P),je=He.currentProgram.id+","+oe+","+se,tt=He.programVariants.get(je);return tt===void 0?(tt=Zn(P,F,Y),He.programVariants.set(je,tt)):(He.currentProgram=tt,He.uniformsList=null,He.outputColorSpace=oe,He.toneMapping=se),tt}function Ce(P){if(P.uniformsList===null){let F=P.currentProgram.getUniforms();P.uniformsList=Zl.seqWithValue(F.seq,P.uniforms)}return P.uniformsList}function Ee(P,F){let Y=we.get(P);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Be(P,F,Y,oe,se){F.isScene!==!0&&(F=Qe),Se.resetTextureUnits();let He=F.fog,je=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?F.environment:null,tt=G===null?I.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Dn.workingColorSpace,ct=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,Fe=L.get(oe.envMap||je,ct),bt=oe.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,zt=!!Y.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Oe=!!Y.morphAttributes.position,Gt=!!Y.morphAttributes.normal,pn=!!Y.morphAttributes.color,fn=Hr;oe.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(fn=I.toneMapping);let un=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yn=un!==void 0?un.length:0,vt=we.get(oe),ii=y.state.lights;if(Pe===!0&&(Je===!0||P!==D)){let ae=P===D&&oe.id===B;Ae.setState(oe,P,ae)}let bn=!1,Xi=!1;oe.version===vt.__version?vt.needsLights&&vt.lightsStateVersion!==ii.state.version||se.isBatchedMesh&&vt.batching===!1||!se.isBatchedMesh&&vt.batching===!0||se.isBatchedMesh&&vt.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&vt.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&vt.instancing===!1||!se.isInstancedMesh&&vt.instancing===!0||se.isSkinnedMesh&&vt.skinning===!1||!se.isSkinnedMesh&&vt.skinning===!0||se.isInstancedMesh&&vt.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&vt.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&vt.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&vt.instancingMorph===!1&&se.morphTexture!==null||vt.envMap!==Fe||oe.fog===!0&&vt.fog!==He||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==Ae.numPlanes||vt.numIntersection!==Ae.numIntersection)||vt.vertexAlphas!==bt||vt.vertexTangents!==zt||vt.morphTargets!==Oe||vt.morphNormals!==Gt||vt.morphColors!==pn||vt.morphTargetsCount!==yn||vt.numLightProbeGrids!==Ln(y.state.lightProbeGridArray)?bn=!0:(vt.outputColorSpace!==tt||vt.toneMapping!==fn)&&(Xi=!0):(bn=!0,vt.__version=oe.version);let di=vt.currentProgram;(bn===!0||Xi===!0)&&(di=Xi===!0?Q(oe,F,se,tt,fn):Zn(oe,F,se),q&&oe.isNodeMaterial&&q.onUpdateProgram(oe,di,vt));let Ms=!1,Jt=!1,sn=!1,W=di.getUniforms(),me=vt.uniforms;if(re.useProgram(di.program)&&(Ms=!0,Jt=!0,sn=!0),oe.id!==B&&(B=oe.id,Jt=!0),Ms||D!==P){re.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),W.setValue(c,"projectionMatrix",P.projectionMatrix),W.setValue(c,"viewMatrix",P.matrixWorldInverse);let Ne=W.map.cameraPosition;Ne!==void 0&&Ne.setValue(c,be.setFromMatrixPosition(P.matrixWorld)),Ut.logarithmicDepthBuffer&&W.setValue(c,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&W.setValue(c,"isOrthographic",P.isOrthographicCamera===!0),D!==P&&(D=P,Jt=!0,sn=!0)}if(vt.needsLights&&(ii.state.sunShadowMap.length>0&&W.setValue(c,"sunShadowMap",ii.state.sunShadowMap,Se),ii.state.directionalShadowMap.length>0&&W.setValue(c,"directionalShadowMap",ii.state.directionalShadowMap,Se),ii.state.spotShadowMap.length>0&&W.setValue(c,"spotShadowMap",ii.state.spotShadowMap,Se),ii.state.pointShadowMap.length>0&&W.setValue(c,"pointShadowMap",ii.state.pointShadowMap,Se)),se.isSkinnedMesh){W.setOptional(c,se,"bindMatrix"),W.setOptional(c,se,"bindMatrixInverse");let ae=se.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),W.setValue(c,"boneTexture",ae.boneTexture,Se))}se.isBatchedMesh&&(W.setOptional(c,se,"batchingTexture"),W.setValue(c,"batchingTexture",se._matricesTexture,Se),W.setOptional(c,se,"batchingIdTexture"),W.setValue(c,"batchingIdTexture",se._indirectTexture,Se),W.setOptional(c,se,"batchingColorTexture"),se._colorsTexture!==null&&W.setValue(c,"batchingColorTexture",se._colorsTexture,Se));let j=Y.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&$.update(se,Y,di),(Jt||vt.receiveShadow!==se.receiveShadow)&&(vt.receiveShadow=se.receiveShadow,W.setValue(c,"receiveShadow",se.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&F.environment!==null&&(me.envMapIntensity.value=F.environmentIntensity),me.dfgLUT!==void 0&&(me.dfgLUT.value=hw()),Jt){if(W.setValue(c,"toneMappingExposure",I.toneMappingExposure),vt.needsLights&&Ze(me,sn),He&&oe.fog===!0&&Le.refreshFogUniforms(me,He),Le.refreshMaterialUniforms(me,oe,k,Re,y.state.transmissionRenderTarget[P.id]),vt.needsLights&&vt.numLightProbeGrids>0){let ae=S,Ne=0;for(let rt of y.state.lightProbeGridArray)rt.texture!==null&&(ae.textures[Ne]=rt.texture,ae.min[Ne]=rt.boundingBox.min,ae.max[Ne]=rt.boundingBox.max,ae.resolution[Ne]=rt.resolution,ae.intensity[Ne]=rt.intensity,Ne++);for(let rt in ae)ae[rt].length=Ne;me.probesSH.value=ae.textures,me.probesMin.value=ae.min,me.probesMax.value=ae.max,me.probesResolution.value=ae.resolution,me.probesIntensity.value=ae.intensity}Zl.upload(c,Ce(vt),me,Se)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Zl.upload(c,Ce(vt),me,Se),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&W.setValue(c,"center",se.center),W.setValue(c,"modelViewMatrix",se.modelViewMatrix),W.setValue(c,"normalMatrix",se.normalMatrix),W.setValue(c,"modelMatrix",se.matrixWorld),oe.uniformsGroups!==void 0){let ae=oe.uniformsGroups;for(let Ne=0,rt=ae.length;Ne<rt;Ne++){let Ue=ae[Ne];at.update(Ue,di),at.bind(Ue,di)}}return di}function Ze(P,F){P.ambientLightColor.needsUpdate=F,P.sunLights.needsUpdate=F,P.sunLightShadows.needsUpdate=F,P.directionalLights.needsUpdate=F,P.directionalLightShadows.needsUpdate=F,P.pointLights.needsUpdate=F,P.pointLightShadows.needsUpdate=F,P.spotLights.needsUpdate=F,P.spotLightShadows.needsUpdate=F,P.rectAreaLights.needsUpdate=F,P.hemisphereLights.needsUpdate=F}function et(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(P,F,Y){let oe=we.get(P);oe.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),we.get(P.texture).__webglTexture=F,we.get(P.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:Y,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,F){let Y=we.get(P);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(P,F=0,Y=0){G=P,H=F,A=Y;let oe=null,se=!1,He=!1;if(P){let tt=we.get(P);if(tt.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(c.FRAMEBUFFER,tt.__webglFramebuffer),Z.copy(P.viewport),ce.copy(P.scissor),K=P.scissorTest,re.viewport(Z),re.scissor(ce),re.setScissorTest(K),B=-1;return}else if(tt.__webglFramebuffer===void 0)Se.setupRenderTarget(P);else if(tt.__hasExternalTextures)Se.rebindTextures(P,we.get(P.texture).__webglTexture,we.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let bt=P.depthTexture;if(tt.__boundDepthTexture!==bt){if(bt!==null&&we.has(bt)&&(P.width!==bt.image.width||P.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(P)}}let ct=P.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(He=!0);let Fe=we.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Fe[F])?oe=Fe[F][Y]:oe=Fe[F],se=!0):P.samples>0&&Se.useMultisampledRTT(P)===!1?oe=we.get(P).__webglMultisampledFramebuffer:Array.isArray(Fe)?oe=Fe[Y]:oe=Fe,Z.copy(P.viewport),ce.copy(P.scissor),K=P.scissorTest}else Z.copy(le).multiplyScalar(k).round(),ce.copy(ve).multiplyScalar(k).round(),K=_e;if(Y!==0&&(oe=U),re.bindFramebuffer(c.FRAMEBUFFER,oe)&&re.drawBuffers(P,oe),re.viewport(Z),re.scissor(ce),re.setScissorTest(K),se){let tt=we.get(P.texture);c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+F,tt.__webglTexture,Y)}else if(He){let tt=F;for(let ct=0;ct<P.textures.length;ct++){let Fe=we.get(P.textures[ct]);c.framebufferTextureLayer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+ct,Fe.__webglTexture,Y,tt)}}else if(P!==null&&Y!==0){let tt=we.get(P.texture);c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,tt.__webglTexture,Y)}B=-1};function Ot(P){let F=we.get(P);return(F.__readFormat!==P.format||F.__readType!==P.type)&&(F.__readFormat=P.format,F.__readType=P.type,F.__formatReadable=Ut.textureFormatReadable(P.format),F.__typeReadable=Ut.textureTypeReadable(P.type)),F}this.readRenderTargetPixels=function(P,F,Y,oe,se,He,je,tt=0){if(!(P&&P.isWebGLRenderTarget)){ln("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=we.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&je!==void 0&&(ct=ct[je]),Array.isArray(ct)&&(ct=ct[0]),ct){let Fe=re.getBoundFramebuffer(c.READ_FRAMEBUFFER);re.bindFramebuffer(c.READ_FRAMEBUFFER,ct);try{let bt=P.textures[tt],zt=bt.format,Oe=bt.type;P.textures.length>1&&c.readBuffer(c.COLOR_ATTACHMENT0+tt);let Gt=Ot(bt);if(Gt.__formatReadable===!1){ln("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){ln("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=P.width-oe&&Y>=0&&Y<=P.height-se&&c.readPixels(F,Y,oe,se,De.convert(zt),De.convert(Oe),He)}finally{re.bindFramebuffer(c.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(P,F,Y,oe,se,He,je,tt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=we.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&je!==void 0&&(ct=ct[je]),Array.isArray(ct)&&(ct=ct[0]),ct)if(F>=0&&F<=P.width-oe&&Y>=0&&Y<=P.height-se){let Fe=re.getBoundFramebuffer(c.READ_FRAMEBUFFER);re.bindFramebuffer(c.READ_FRAMEBUFFER,ct);let bt=P.textures[tt],zt=bt.format,Oe=bt.type;P.textures.length>1&&c.readBuffer(c.COLOR_ATTACHMENT0+tt);let Gt=Ot(bt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=c.createBuffer();c.bindBuffer(c.PIXEL_PACK_BUFFER,pn),c.bufferData(c.PIXEL_PACK_BUFFER,He.byteLength,c.STREAM_READ),c.readPixels(F,Y,oe,se,De.convert(zt),De.convert(Oe),0),c.bindBuffer(c.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(c.READ_FRAMEBUFFER,Fe);let fn=c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0);return c.flush(),await $1(c,fn,4),c.bindBuffer(c.PIXEL_PACK_BUFFER,pn),c.getBufferSubData(c.PIXEL_PACK_BUFFER,0,He),c.bindBuffer(c.PIXEL_PACK_BUFFER,null),c.deleteBuffer(pn),c.deleteSync(fn),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,F=null,Y=0){let oe=Math.pow(2,-Y),se=Math.floor(P.image.width*oe),He=Math.floor(P.image.height*oe),je=F!==null?F.x:0,tt=F!==null?F.y:0;Se.setTexture2D(P,0),re.activeTexture(c.TEXTURE0),c.copyTexSubImage2D(c.TEXTURE_2D,Y,0,0,je,tt,se,He),re.unbindTexture()},this.copyTextureToTexture=function(P,F,Y=null,oe=null,se=0,He=0){let je,tt,ct,Fe,bt,zt,Oe,Gt,pn,fn=P.isCompressedTexture?P.mipmaps[He]:P.image;if(Y!==null)je=Y.max.x-Y.min.x,tt=Y.max.y-Y.min.y,ct=Y.isBox3?Y.max.z-Y.min.z:1,Fe=Y.min.x,bt=Y.min.y,zt=Y.isBox3?Y.min.z:0;else{let W=Math.pow(2,-se);je=Math.floor(P.width*W),tt=Math.floor(P.height*W),P.isDataArrayTexture?ct=fn.depth:P.isData3DTexture?ct=Math.floor(fn.depth*W):ct=1,Fe=0,bt=0,zt=0}oe!==null?(Oe=oe.x,Gt=oe.y,pn=oe.z):(Oe=0,Gt=0,pn=0);let un=De.convert(F.format),yn=De.convert(F.type),vt;F.isData3DTexture?(Se.setTexture3D(F,0),vt=c.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Se.setTexture2DArray(F,0),vt=c.TEXTURE_2D_ARRAY):(Se.setTexture2D(F,0),vt=c.TEXTURE_2D),re.activeTexture(c.TEXTURE0),re.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,F.flipY),re.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),re.pixelStorei(c.UNPACK_ALIGNMENT,F.unpackAlignment);let ii=re.getParameter(c.UNPACK_ROW_LENGTH),bn=re.getParameter(c.UNPACK_IMAGE_HEIGHT),Xi=re.getParameter(c.UNPACK_SKIP_PIXELS),di=re.getParameter(c.UNPACK_SKIP_ROWS),Ms=re.getParameter(c.UNPACK_SKIP_IMAGES);re.pixelStorei(c.UNPACK_ROW_LENGTH,fn.width),re.pixelStorei(c.UNPACK_IMAGE_HEIGHT,fn.height),re.pixelStorei(c.UNPACK_SKIP_PIXELS,Fe),re.pixelStorei(c.UNPACK_SKIP_ROWS,bt),re.pixelStorei(c.UNPACK_SKIP_IMAGES,zt);let Jt=P.isDataArrayTexture||P.isData3DTexture,sn=F.isDataArrayTexture||F.isData3DTexture;if(P.isDepthTexture){let W=we.get(P),me=we.get(F),j=we.get(W.__renderTarget),ae=we.get(me.__renderTarget);re.bindFramebuffer(c.READ_FRAMEBUFFER,j.__webglFramebuffer),re.bindFramebuffer(c.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let Ne=0;Ne<ct;Ne++)Jt&&(c.framebufferTextureLayer(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,we.get(P).__webglTexture,se,zt+Ne),c.framebufferTextureLayer(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0,we.get(F).__webglTexture,He,pn+Ne)),c.blitFramebuffer(Fe,bt,Fe+je,bt+tt,Oe,Gt,Oe+je,Gt+tt,c.DEPTH_BUFFER_BIT,c.NEAREST);re.bindFramebuffer(c.READ_FRAMEBUFFER,null),re.bindFramebuffer(c.DRAW_FRAMEBUFFER,null)}else if(se!==0||P.isRenderTargetTexture||we.has(P)){let W=we.get(P),me=we.get(F);re.bindFramebuffer(c.READ_FRAMEBUFFER,V),re.bindFramebuffer(c.DRAW_FRAMEBUFFER,z);for(let j=0;j<ct;j++)Jt?c.framebufferTextureLayer(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,W.__webglTexture,se,zt+j):c.framebufferTexture2D(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,W.__webglTexture,se),sn?c.framebufferTextureLayer(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0,me.__webglTexture,He,pn+j):c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,me.__webglTexture,He),se!==0?c.blitFramebuffer(Fe,bt,Fe+je,bt+tt,Oe,Gt,Oe+je,Gt+tt,c.COLOR_BUFFER_BIT,c.NEAREST):sn?c.copyTexSubImage3D(vt,He,Oe,Gt,pn+j,Fe,bt,je,tt):c.copyTexSubImage2D(vt,He,Oe,Gt,Fe,bt,je,tt);re.bindFramebuffer(c.READ_FRAMEBUFFER,null),re.bindFramebuffer(c.DRAW_FRAMEBUFFER,null)}else sn?P.isDataTexture||P.isData3DTexture?c.texSubImage3D(vt,He,Oe,Gt,pn,je,tt,ct,un,yn,fn.data):F.isCompressedArrayTexture?c.compressedTexSubImage3D(vt,He,Oe,Gt,pn,fn.width,fn.height,ct,un,fn.data):c.texSubImage3D(vt,He,Oe,Gt,pn,je,tt,ct,un,yn,fn):P.isDataTexture?c.texSubImage2D(c.TEXTURE_2D,He,Oe,Gt,je,tt,un,yn,fn.data):P.isCompressedTexture?c.compressedTexSubImage2D(c.TEXTURE_2D,He,Oe,Gt,fn.width,fn.height,un,fn.data):c.texSubImage2D(c.TEXTURE_2D,He,Oe,Gt,je,tt,un,yn,fn);re.pixelStorei(c.UNPACK_ROW_LENGTH,ii),re.pixelStorei(c.UNPACK_IMAGE_HEIGHT,bn),re.pixelStorei(c.UNPACK_SKIP_PIXELS,Xi),re.pixelStorei(c.UNPACK_SKIP_ROWS,di),re.pixelStorei(c.UNPACK_SKIP_IMAGES,Ms),He===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&c.generateMipmap(vt),re.unbindTexture()},this.initRenderTarget=function(P){we.get(P).__webglFramebuffer===void 0&&Se.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Se.setTextureCube(P,0):P.isData3DTexture?Se.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Se.setTexture2DArray(P,0):Se.setTexture2D(P,0),re.unbindTexture()},this.resetState=function(){H=0,A=0,G=null,re.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dn._getUnpackColorSpace()}};var Rn=[.6101936608636911,.7086119932610606,.3543059966305303],Sd=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],qr=[-.42,1.06,1.3],xo={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},Ql={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5,baby:2.6,signDino:17},_u={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5,signBee:17},Da={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5,signCroc:17},Na={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},Lx=[2.073639537722758,-2.073639537722758],Dx={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},rr={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#fbd02a",wattleLeaf:"#7ea25a",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c",wagonBody:"#dfc08c",wagonRoof:"#f6f1e6",swag:"#5f7f4a",jerry:"#d8402c",taxiBody:"#f8c51f",taxiSign:"#ff9d2e",limoBody:"#f7f3ee",limoRoof:"#ece5da",busTop:"#f7f4ec",busBlue:"#2f7fd0",busGold:"#f9c32b",signRed:"#dd3127",farmRed:"#d92f22",dumpYellow:"#f2a713",dumpDark:"#c47f0c",ore:"#b8482a",oreLight:"#cf6238",digOrange:"#f0781c",digDark:"#4a4453",postRed:"#dc2c22",crate:"#3b8fd8",crateDark:"#2c74b8",whip:"#ff8a1e",hoverRed:"#e23222",hoverYellow:"#fccb22",skirting:"#3a3548",hull:"#6fa8dc",hullPale:"#dfe9f2",shipRed:"#e8402e",starGold:"#ffd23c",hideWhite:"#f8f3e8",hideBlack:"#36303a",cowPink:"#f0a79a",horsey:"#fbf7f2",horseyShade:"#eadff0",maneBlue:"#7cc4ee",manePurple:"#b48be6",manePink:"#f79cc8",maneGold:"#ffd76a",hornGold:"#f8bf2c",camelTan:"#d49a5a",camelLight:"#e8bd84",camelTuft:"#a56a36",rugBlue:"#3a7fc4",rugRed:"#cf3b2c",rugCream:"#f4e2bf",lash:"#4a3226"};var{sin:Md,cos:Nx,abs:fw,PI:Mu}=Math,yo=(n,e,t)=>{let i=t<=n?0:t>=e?1:(t-n)/(e-n);return i*i*(3-2*i)},dw=480,Ho=2*Mu/dw,Es=[[8,1,.9],[2.6,3,2.2]],Ux=34,bu=[180,330],Su=[870,1020],wd=204;var Fx=5.6,Hn=n=>n<=bu[0]||n>=Su[1]?0:Ux*(yo(bu[0],bu[1],n)-yo(Su[0],Su[1],n)),Yn=n=>Es[0][0]*Md(Es[0][1]*Ho*n+Es[0][2])+Es[1][0]*Md(Es[1][1]*Ho*n+Es[1][2]),Ua=(n,e)=>Yn(n)+e*Hn(n),pt={on:!1,shift:0,m:0,lane:0};function or(n,e){let t=pt.on&&n>330&&n<870,i=pt.on?Hn(n):0,s=fw(e)-i,r=0;if(t&&(r=yo(0,.9,.5+.5*Nx((n-375)/90*2*Mu))*Fx*(1-yo(-22,-3,e))*(1-yo(34,106,s))+(.5-.5*Nx((n-330)/60*2*Mu))*.9*yo(3,22,e)*(1-yo(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=yo(15,58,s)*(1-yo(62,104,s))*(5.2+3.1*Md(n*Ho*3+o)+1.5*Md(n*Ho*7+o*2.3))}return r}var Xr=(n,e)=>{let t=pt.shift-e;return or(t,n-Yn(t))},as=n=>{let e=n.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},Ox=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${as(Es[0][0])} * sin(${as(Es[0][1]*Ho)} * s + ${as(Es[0][2])}) + ${as(Es[1][0])} * sin(${as(Es[1][1]*Ho)} * s + ${as(Es[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${as(Ux)} * (smoothstep(${as(bu[0])}, ${as(bu[1])}, run) - smoothstep(${as(Su[0])}, ${as(Su[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${as(2*Mu/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${as(2*Mu/60)});
  return inside * (big * ${as(Fx)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${as(Ho*3)} + side) + 1.5 * sin(run * ${as(Ho*7)} + side * 2.3));
}
`;var vo=n=>{let e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255);return new fe(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var wu=new fe(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),pw="#f2b067",dn=(...n)=>new fe(...n),ls=[{sky:[dn(.957,.694,.396),dn(.892,.7,.462),dn(.725,.69,.625),dn(.44,.655,.735),dn(.285,.615,.755),dn(1,.885,.63)],light:{uSunC:dn(1.12,.9,.66),uSkyC:dn(.4,.42,.56),uGndC:dn(.46,.24,.16),uRimC:dn(1,.55,.22),uFogC:vo(pw)},dust:[.8,.29,.12]},{sky:[dn(.985,.8,.765),dn(.955,.795,.8),dn(.825,.79,.86),dn(.555,.745,.9),dn(.36,.665,.88),dn(1,.945,.84)],light:{uSunC:dn(1.1,.97,.8),uSkyC:dn(.44,.47,.6),uGndC:dn(.3,.34,.17),uRimC:dn(.95,.66,.46),uFogC:vo("#f3cbbd")},dust:[.5,.25,.12]},{sky:[dn(.975,.62,.66),dn(.83,.525,.73),dn(.56,.415,.76),dn(.34,.335,.69),dn(.185,.215,.53),dn(.9,.7,.86)],light:{uSunC:dn(1,.93,.98),uSkyC:dn(.46,.46,.76),uGndC:dn(.27,.27,.34),uRimC:dn(.85,.66,1),uFogC:vo("#c08fc4")},mist:vo("#d3bfdb"),dust:[.42,.21,.17]},{sky:[dn(.975,.93,.815),dn(.9,.915,.87),dn(.745,.865,.92),dn(.455,.725,.925),dn(.255,.59,.88),dn(1,.965,.84)],light:{uSunC:dn(1.13,1.02,.82),uSkyC:dn(.43,.5,.62),uGndC:dn(.31,.36,.18),uRimC:dn(.95,.8,.54),uFogC:vo("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[dn(.93,.925,.945),dn(.89,.905,.94),dn(.825,.865,.93),dn(.69,.775,.89),dn(.56,.675,.84),dn(.985,.96,.945)]}],Ct={uL:{value:new fe(...Rn)},uSunDir:{value:wu.clone()},uSunC:{value:ls[0].light.uSunC.clone()},uSkyC:{value:ls[0].light.uSkyC.clone()},uGndC:{value:ls[0].light.uGndC.clone()},uRimC:{value:ls[0].light.uRimC.clone()},uFogC:{value:ls[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new ri},uHills:{value:new Mn},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:dn(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:ls[0].sky}};function kx(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],i=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,i[a]=s/2147483647;let r=(a,u,g)=>i[a*57+u*911+g*1733+a*u%13*71&4095],o=new Float32Array(256*256*4);for(let[a,u]of t)for(let g=0;g<256;g++){let m=g/256*a,p=Math.floor(m),x=(p+1)%a,v=m-p;v=v*v*(3-2*v);for(let w=0;w<256;w++){let d=w/256*a,h=Math.floor(d),b=(h+1)%a,_=d-h;_=_*_*(3-2*_);for(let S=0;S<4;S++){let T=r(h,p,S+a),y=r(b,p,S+a),f=r(h,x,S+a),M=r(b,x,S+a),R=T+(y-T)*_;o[(g*256+w)*4+S]+=u*(R+(f+(M-f)*_-R)*v)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let l=new Bs(e,256,256,vs);return l.wrapS=l.wrapT=Do,l.magFilter=Si,l.minFilter=sr,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var im=n=>n<0?0:n>1?1:n*n*(3-2*n);function zx(){let t=new Float32Array(262144),i=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,l=(w,d,h)=>{let b=Float32Array.from({length:d*d},o);for(let _=0;_<512;_++){let S=_/512*d,T=S|0,y=(T+1)%d,f=S-T;f=f*f*(3-2*f);for(let M=0;M<512;M++){let R=M/512*d,I=R|0,N=(I+1)%d,q=R-I;q=q*q*(3-2*q);let U=b[T*d+I],V=b[T*d+N],z=b[y*d+I],H=b[y*d+N],A=U+(V-U)*q;w[_*512+M]+=h*(A+(z+(H-z)*q-A)*f-.5)}}};l(i,5,.75),l(i,13,.45),l(t,7,9),l(t,19,2.2);let a=Array.from({length:6},()=>o()*9);for(let w=0;w<120;w++){let d=o()*6.283,h=Math.cos(d),b=Math.sin(d),_=w%9===2,S=_?48+o()*30:24+o()*30,T=_?19+o()*9:S*(.6+o()*.3),y=Math.floor(o()*512),f=Math.floor(o()*512),M=2.3+o()*2.4,R=(o()-.5)*2.6,I=o()*9,N=w%11===3,q=Math.ceil(S*1.35),U=t[f*512+y];for(let V=-q;V<=q;V++)for(let z=-q;z<=q;z++){let H=(z*h+V*b)/S,A=(V*h-z*b)/T,G=1+.1*Math.sin(Math.atan2(A,H)*2+I)+.06*Math.sin(Math.atan2(A,H)*3+I*2),B=Math.sqrt(H*H+A*A)/G;if(B>1.34)continue;let D=(f+V&511)*512+(y+z&511),Z=im((1.12-B)/.62)*.82,ce=Math.exp(-(B-1.06)*(B-1.06)*26);t[D]+=(U-M*(1-B*B*.8)+R*H-t[D])*Z+.42*ce,N&&B<.7&&(t[D]+=.17*im((.7-B)/.4)*Math.sin(V*1.15+5*Math.exp(-z*z/160)+Math.sin(z*.2+a[w%6])*1.4)*im(.5+.7*Math.sin(z*.31+I)+.6*Math.sin(V*.23+I*2)))}}for(let w=0;w<16;w++){let d=o()*512,h=o()*512,b=o()*6.283,_=(o()-.5)*.12,S=7+o()*16;for(let T=0;T<S;T++){b+=_,d+=Math.cos(b),h+=Math.sin(b);let y=Math.sin((T+.5)/S*Math.PI);for(let f=-4;f<=4;f++)for(let M=-4;M<=4;M++){let R=Math.round(d)+M-d,I=Math.round(h)+f-h,N=R*R+I*I;t[(Math.round(h)+f&511)*512+(Math.round(d)+M&511)]-=.16*y*Math.exp(-N/2.6)}}}l(t,59,.4),l(t,101,.16);let u=w=>w/(1+Math.abs(w)*1.7),g=w=>Math.max(0,Math.min(255,Math.round(w*255)));for(let w=0;w<512;w++)for(let d=0;d<512;d++){let h=w*512+d,b=t[w*512+(d+1&511)]-t[w*512+(d-1&511)],_=t[(w+1&511)*512+d]-t[(w-1&511)*512+d];s[h*4]=g(.5+u(b*.44)),s[h*4+1]=g(.5+u(_*.44)),s[h*4+2]=g(.55+t[h]*.045),s[h*4+3]=g(.5+i[h])}let m=new Bs(s,512,512,vs);m.wrapS=m.wrapT=Do,m.magFilter=Si,m.minFilter=sr,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0;let p=512/4,x=new Uint8Array(p*p*4);for(let w=0;w<p;w++)for(let d=0;d<p;d++)for(let h=0;h<4;h++){let b=0;for(let _=-2;_<6;_++)for(let S=-2;S<6;S++)b+=s[((w*4+_&511)*512+(d*4+S&511))*4+h];x[(w*p+d)*4+h]=Math.round(b/64)}let v=new Bs(x,p,p,vs);return v.wrapS=v.wrapT=Do,v.magFilter=v.minFilter=Si,v.needsUpdate=!0,Ct.uSoft.value=v,m}var Bx=25,sm=36e-5,mw=(n,e,t)=>sm*Math.max(0,Math.hypot(n-t.x,e-t.z)-Bx)**2,Fa=44,Hx=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${Fa}.0, d)); }`,Vx=12*Math.PI/480,Eu=n=>{let e=Ct.uHeave.value;return e.x*(.5-.5*Math.cos(n*Vx+e.y))},rm=(n,e,t)=>Eu(e)+(Ct.uHills.value.x?Xr(n,e):0)-Ct.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(n-t.x)-14))**2,ec=(n,e,t)=>rm(n,e,t)-mw(n,e,t),Ed=`uniform float uBend; uniform vec4 uHeave; ${Ox}
#ifdef HIGH
attribute float high;
#endif
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${Bx}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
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
  w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${Vx.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,gw=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${Hx}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${Ed}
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
}`,xw=`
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
}`;function lt({tint:n=[1,1,1],lump:e=.5,freq:t=.62,glow:i=0,ground:s=!1,water:r=!1,neck:o=null,paint:l=!1,round:a=l,backdrop:u=!1,up:g=!1,haze:m=.3,tracks:p=!1,foam:x=!1,melt:v=!1,baked:w=!1,stiff:d=!1,snowy:h=!1,high:b=!1}={}){let _=new Ai({vertexShader:gw,fragmentShader:xw,defines:{},uniforms:{...Ct,uTint:{value:new fe(...n)},uLump:{value:e},uFreq:{value:t},uGlow:{value:i},uHaze:{value:m}}});return(s||r)&&(_.defines.GROUND=1),r&&(_.defines.WATER=1),o&&(_.defines.NECK=1,_.uniforms.uP={value:o}),l&&(_.defines.PAINT=1,_.uniforms.uKind={value:0}),a&&(_.defines.ROUND=1),u&&(_.defines.BACKDROP=1),g&&(_.defines.UP=1),p&&(_.defines.TRACKS=1),x&&(_.defines.FOAM=1),w&&(_.defines.BAKED=1),d&&(_.defines.STIFF=1),h&&(_.defines.SNOWY=1),b&&(_.defines.HIGH=1),v&&(_.defines.MELT=1,_.uniforms.uMelt={value:1}),_}function Vn(n,e=.62,t=!1){return new Ai({defines:t?{BAKED:1,STIFF:1}:{},blending:Af,blendSrc:au,blendDst:Cf,blendSrcAlpha:au,blendDstAlpha:Rf,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:n},k:{value:e},uShade:Ct.uShade,uDusk:Ct.uDusk,uBend:Ct.uBend,uHeave:Ct.uHeave,uHills:Ct.uHills,uMist:Ct.uMist},vertexShader:`varying vec3 vT; ${Ed} ${Hx}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Wx(){let n=new ft(new tu(1,48,20,0,Math.PI*2,0,Math.PI*.6),new Ai({side:Zi,depthWrite:!1,uniforms:{uSoft:Ct.uSoft,uSunDir:Ct.uSunDir,uFogC:Ct.uFogC,uStorm:Ct.uStorm,uFlash:Ct.uFlash,uMist:Ct.uMist,uSky:Ct.uSky,uMoon:Ct.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-10,n}function tc(n){let e=new Uint32Array(n,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,s={};for(let r in t){if(r==="_spots")continue;let o=t[r],l=new Int16Array(n,i+o.p,o.n*4),a=new Float32Array(o.n*3),u=o.s/32767;for(let g=0;g<o.n;g++)a[g*3]=l[g*4]*u,a[g*3+1]=l[g*4+1]*u,a[g*3+2]=l[g*4+2]*u;s[r]={n:o.n,pos:a,nrm:new Int8Array(n,i+o.r,o.n*4),col:new Uint8Array(n,i+o.c,o.n*4),idx:new Uint16Array(n,i+o.i,o.t)}}return s}function Pt(n){let e=new Mi;return e.setAttribute("position",new Xn(n.pos,3)),e.setAttribute("nrm",new Xn(n.nrm,4,!0)),e.setAttribute("col",new Xn(n.col,4,!0)),n.high&&e.setAttribute("high",new Xn(n.high,1,!0)),e.setIndex(new Xn(n.idx,1)),e.computeBoundingSphere(),e}function oi(n){let e=0,t=0;for(let o of n)e+=o.m.n,t+=o.m.idx.length;let i={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)};n.some(o=>o.foot!==void 0)&&(i.high=new Uint16Array(e));let s=0,r=0;for(let{m:o,x:l=0,y:a=0,z:u=0,s:g=1,r:m=0,tint:p=1,foot:x=0}of n){let v=Math.cos(m)*g,w=Math.sin(m)*g,d=Math.cos(m),h=Math.sin(m);for(let b=0;b<o.n;b++){let _=s+b,S=o.pos[b*3],T=o.pos[b*3+2],y=o.nrm[b*4],f=o.nrm[b*4+2];i.pos[_*3]=S*v+T*w+l,i.pos[_*3+1]=o.pos[b*3+1]*g+a,i.pos[_*3+2]=T*v-S*w+u,i.high&&(i.high[_]=Math.max(0,Math.min(1,(i.pos[_*3+1]-x)/16))*65535),i.nrm[_*4]=y*d+f*h,i.nrm[_*4+1]=o.nrm[b*4+1],i.nrm[_*4+2]=f*d-y*h,i.nrm[_*4+3]=o.nrm[b*4+3];for(let M=0;M<3;M++)i.col[_*4+M]=Math.min(255,o.col[b*4+M]*p);i.col[_*4+3]=o.col[b*4+3]}for(let b=0;b<o.idx.length;b++)i.idx[r+b]=o.idx[b]+s;s+=o.n,r+=o.idx.length}return i}var rn=480,Et=60,Un=4.7,Ts=450,qx=8,Oa=205,Go=275,Gs=160,ar=62,Gx=(n,e)=>(n=(n%rn+rn)%rn,Math.abs(n-Ts)<17||Math.abs(n-ar)<5&&Math.abs(e)<17||Math.abs(n-Oa)<17&&Math.abs(e)<24||Math.abs(n-Go)<14&&e>2&&e<15||Math.abs(n-Gs)<14&&Math.abs(e)<9),_o=Math.PI*2/rn,Xx=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],Es],[Vo,Wo]=Xx[0],Er=n=>{[Vo,Wo]=Xx[n]},cn=n=>Vo[0]*Math.sin(Vo[1]*_o*n+Vo[2])+Wo[0]*Math.sin(Wo[1]*_o*n+Wo[2])+(pt.m?pt.m*Hn(n+pt.shift):0),cs=n=>Vo[0]*Vo[1]*_o*Math.cos(Vo[1]*_o*n+Vo[2])+Wo[0]*Wo[1]*_o*Math.cos(Wo[1]*_o*n+Wo[2])+(pt.m?pt.m*(Hn(n+pt.shift+.5)-Hn(n+pt.shift-.5)):0),zi=n=>()=>(n=n*16807%2147483647,n/2147483647),nc=(n,e)=>.22*Math.sin(_o*17*n+e)+.14*Math.sin(_o*41*n+e*2.3)+.075*Math.sin(_o*97*n+e*5.1),In=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),cm=In("#ff9d5c"),Yx=In("#c45f40"),yw=In("#ad4f36"),vw=In("#db7a50"),_w=[cm,Yx,yw,vw],um=([n,e,t,i])=>[[-Un-.16,0,.15,n,1],[-Un-.03,.02,1.1,n,1],[-Un,.05,1.5,i,1],[-Un+.14,.13,.55,i,1],[-Un+.36,.15,-.1,e,1],[-Un+.68,.07,-.32,e,1],[-Un+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[Un-1.15,0,.04,e,2],[Un-.68,.07,.32,e,2],[Un-.36,.15,.1,e,2],[Un-.14,.13,-.55,i,2],[Un,.05,-1.5,i,2],[Un+.03,.02,-1.1,n,2],[Un+.16,0,-.15,n,2]];function Tu(n,e,t=_w,i=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(x=>[-x,0,0,r]),...um(t),...s.slice().reverse().map(x=>[x,0,0,r])],l=(e+1)*o.length,a=new Float32Array(l*3),u=new Int8Array(l*4),g=new Uint8Array(l*4),m=[],p=0;for(let x=0;x<=e;x++)for(let v=0;v<o.length;v++,p++){let w=n*Et+x/e*Et,[d,h,b,_,S,T=0]=o[v],y=i?Math.min(1,Math.max(0,(Math.abs((w%rn+rn)%rn-Ts)-9.6)/3)):1,f=h*y,M=b*y;a.set([cn(w)+d+(S?nc(w,S):0),f,-x/e*Et],p*3);let R=Math.hypot(M,1);if(u.set([-M/R*127,127/R,0,127-32*T],p*4),g.set([_[0],_[1],_[2],255],p*4),x<e&&v<o.length-1){let I=p,N=p+o.length;m.push(I,I+1,N,N,I+1,N+1)}}return{n:l,pos:a,nrm:u,col:g,idx:new Uint16Array(m)}}function Au(){let i=rn/.25,s=new Uint8Array(93*i),r=(o,l)=>l<-46||l>46?0:s[(o%i+i)%i*93+l+46];return{press(o,l){let a=o.attributes.position.array,u=o.index.array;for(let g=0;g<u.length;g+=3){let m=u[g]*3,p=u[g+1]*3,x=u[g+2]*3,v=a[m+1],w=a[p+1],d=a[x+1];if(Math.max(v,w,d)<.012)continue;let h=a[m],b=a[p],_=a[x],S=-a[m+2],T=-a[p+2],y=-a[x+2],f=(T-y)*(h-_)+(_-b)*(S-y);if(!(Math.abs(f)<1e-9))for(let M=Math.ceil(Math.min(S,T,y)/.25);M<=Math.max(S,T,y)/.25;M++){let R=M*.25,I=cn(l*Et+R);for(let N=Math.max(-46,Math.ceil((Math.min(h,b,_)-I)/.25));N<=Math.min(46,(Math.max(h,b,_)-I)/.25);N++){let q=I+N*.25,U=((T-y)*(q-_)+(_-b)*(R-y))/f,V=((y-S)*(q-_)+(h-_)*(R-y))/f;if(U<-.001||V<-.001||U+V>1.001)continue;let z=Math.round((U*v+V*w+(1-U-V)*d)*500),H=((M+l*Et/.25)%i+i)%i*93+N+46;z>s[H]&&(s[H]=Math.min(255,z))}}}},at(o,l){let a=o/.25,u=l/.25,g=Math.floor(a),m=Math.floor(u),p=a-g,x=u-m;return((r(g,m)*(1-x)+r(g,m+1)*x)*(1-p)+(r(g+1,m)*(1-x)+r(g+1,m+1)*x)*p)/500}}}var om=n=>Ts+6*Math.sin(n*.03)*Math.min(1,Math.abs(n)/14),am=n=>qx+1.4*Math.sin(n*.06+1)*Math.min(1,Math.abs(n)/10);function bw(n){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,Un+.01,Un,3,1.5],t=[...e.map(d=>-d),0,...e.slice().reverse()],i=In("#c98350"),s=In("#9c4a30"),r=In("#3f9fd8"),o=In("#2f86c6"),l=om,a=am,u=[],g=[],m=[],p=[],x=(d,h,b,_,S)=>{let T=Math.abs(h)<Un+.1&&Math.abs(h)>Un-.1;u.push(cn(d)+h+(T?nc(d,h<0?1:2):0),b,-(d-420));let y=Math.hypot(1,_);g.push(0,127/y,_/y*127,127),m.push(...S,255)},v=d=>{let h=u.length/3;d.forEach((b,_)=>t.forEach((S,T)=>{if(b(S),_&&T){let y=h+_*t.length+T,f=y-t.length,M=u[y*3+2]<u[f*3+2];p.push(...M?[f-1,f,y-1,f,y,y-1]:[f-1,y-1,f,f,y-1,y])}}))},w=d=>Math.abs(d)<=Un;if(n)v([-1,-.6,0,.6,1].map(d=>h=>x(l(h)+d*(a(h)-.1),h,.075,0,Math.abs(d)===1?r:o)));else for(let d of[-1,1])v([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([h,b,_],S)=>T=>x(l(T)+d*(a(T)+h),T,b<0?b:b*(w(T)?.45:1),_*d*(w(T)?.5:1),w(T)?S>2?s:Yx:S>2?i:cm)));return{n:u.length/3,pos:new Float32Array(u),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(p)}}function lm(n,e,t,i,s,r){let o=(t+1)*i,l={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(i-1)*6)},a=In(s),u=In(r),g=(m,p)=>{let x=Math.min(1,Math.max(0,m/t)),v=n(x),w=n(Math.min(1,x+.01)),d=n(Math.max(0,x-.01)),h=w[0]-d[0],b=w[1]-d[1],_=Math.hypot(h,b)||1,S=-.25+p/(i-1)*(Math.PI+.5),T=e(x,S);return[v[0]-b/_*Math.cos(S)*T,Math.sin(S)*T*.82,v[1]+h/_*Math.cos(S)*T]};for(let m=0,p=0,x=0;m<=t;m++)for(let v=0;v<i;v++,p++){let w=g(m,v),d=g(Math.max(0,m-.3),v),h=g(Math.min(t,m+.3),v),b=g(m,v-.3),_=g(m,v+.3),S=h.map((R,I)=>R-d[I]),T=_.map((R,I)=>R-b[I]),y=[S[1]*T[2]-S[2]*T[1],S[2]*T[0]-S[0]*T[2],S[0]*T[1]-S[1]*T[0]],f=Math.hypot(...y)||1;y=y.map(R=>R/f),y[1]<0&&v>0&&v<i-1&&(y=y.map(R=>-R));let M=Math.min(1,Math.max(0,1.15-w[1]/(e(.5,1.5)*.6)));l.pos.set(w,p*3),l.nrm.set([y[0]*127,y[1]*127,y[2]*127,127-M*45],p*4),l.col.set([...a.map((R,I)=>R+(u[I]-R)*M),255-M*105],p*4),m&&v&&(l.idx.set([p-i-1,p-1,p-i,p-i,p-1,p],x),x+=6)}return l}function Sw(){let n=zi(77),e=[];for(let t=0;t<4;t++)for(let i=-64+n()*5;i<64;i+=6.4+n()*3.6){let s=om(i)+((t-1.5)/1.9+(n()-.5)*.12)*(am(i)-.6),r=1.5+n()*1.5,o=n()*9,l=(n()-.5)*.22,a=.2+n()*.1,u=Math.abs(i)<36,g=m=>.3*Math.sin((m*2-1)*2.4+o);for(let m of[0,1]){let p=r*(m?.78:1),x=m?-.3-a*.5:0;e.push({m:lm(v=>[-Math.cos(v*Math.PI)*p+x*.7,g(.5-.5*Math.cos(v*Math.PI))+x],(v,w)=>a*(m?1.05:1)*Math.sqrt(Math.sin(v*Math.PI))*(1-.25*Math.cos(v*Math.PI)**2)*(1+.13*Math.sin(v*9+o)+.08*Math.sin(v*17+w*2+o))+.004,u?11:7,u?6:5,m?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:cn(s)+i,y:.075,z:-(s-420),r:l})}}for(let t of[-1,1])e.push({m:lm(i=>{let s=-66+i*132,r=om(s)+t*(am(s)+.04+.07*Math.sin(s*1.7+t));return[cn(r)+s,-(r-420)]},(i,s)=>{let r=-66+i*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return oi(e)}function Mw(){let n=[];for(let e of[-1,1])for(let t of[-1,1]){let i=qx+.35,s=15,r=lm(o=>{let l=Ts+t*ww(i,s,o);return[cn(l)+e*(Un-.3)+nc(l,e<0?1:2),-(l-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;n.push({m:r,y:-.13})}return n}var ww=(n,e,t)=>n+(e-n)*t;function Yr(n,e,t,i=e){let s=zi(n*7919+13),r=[2,3,5].map(v=>[v,s()*6.283,.13/Math.sqrt(v)*(.6+.8*s())]),o=18,l=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],a=[],u=[],g=[],m=[];l.forEach(([v,w,d],h)=>{for(let b=0;b<=o;b++){let _=b/o*Math.PI*2,S=v*r.reduce((y,[f,M,R])=>y+R*Math.sin(f*_+M),1),T=Math.hypot(1,d);if(a.push(Math.cos(_)*S,w*t,Math.sin(_)*S*.8),u.push(Math.cos(_)*d/T*127,127/T,Math.sin(_)*d/T*127,127),g.push(...h<2?i:e,h?255:190),h&&b<o){let y=h*(o+1)+b,f=y-o-1;m.push(f,y,f+1,f+1,y,y+1)}}});let p=a.length/3,x=(l.length-1)*(o+1);a.push(0,t*.92,0),u.push(0,127,0,127),g.push(...e,255);for(let v=0;v<o;v++)m.push(x+v,p,x+v+1);return{n:p+1,pos:new Float32Array(a),nrm:new Int8Array(u),col:new Uint8Array(g),idx:new Uint16Array(m)}}function hm(n,e,t=xo,i=1){if(i>1)return Ew(n,e,t,i);let s=n.length,r=new Float32Array(s*12),o=new Float32Array(s*8),l=new Uint16Array(s*6);n.forEach(({name:u,x:g,z:m,s:p},x)=>{let v=t[u]*p,w=e.indexOf(u),d=w%4/4,h=1-(w>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([b,_],S)=>{r.set([g+b*v,.02,m+_*v],(x*4+S)*3),o.set([d+(b+1)/8,h-(_+1)/8],(x*4+S)*2)}),l.set([0,2,1,0,3,2].map(b=>b+x*4),x*6)});let a=new Mi;return a.setAttribute("position",new Xn(r,3)),a.setAttribute("uv",new Xn(o,2)),a.setIndex(new Xn(l,1)),a.computeBoundingSphere(),a}function Ew(n,e,t,i){let s=[],r=[],o=[];for(let{name:a,x:u,z:g,s:m}of n){let p=t[a]*m,x=e.indexOf(a),v=s.length/3,w=p>4?i:1;for(let d=0;d<=w;d++)for(let h=0;h<=w;h++){let b=h/w*2-1,_=d/w*2-1;if(s.push(u+b*p,.02,g+_*p),r.push(x%4/4+(b+1)/8,1-(x>>2)/4-(_+1)/8),h<w&&d<w){let S=v+d*(w+1)+h,T=S+w+1;o.push(S,T,S+1,S+1,T,T+1)}}}let l=new Mi;return l.setAttribute("position",new Xn(new Float32Array(s),3)),l.setAttribute("uv",new Xn(new Float32Array(r),2)),l.setIndex(s.length/3>65535?new Xn(new Uint32Array(o),1):new Xn(new Uint16Array(o),1)),l.computeBoundingSphere(),l}function ka(n,e){let i=[],s=[],r=[],o=[],l=[30,50,70,90,110,130,155,190,240,320];l.forEach((u,g)=>{for(let m=0;m<=40;m++){let p=m/40*Math.PI*2;if(i.push(Math.sin(p)*u,-.3,-Math.cos(p)*u),s.push(0,127,0,127),r.push(...n,255),g<l.length-1&&m<40){let x=g*41+m,v=x+40+1;o.push(x,x+1,v,v,x+1,v+1)}}});let a=new ft(Pt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return a.frustumCulled=!1,a.renderOrder=-8,a}function $x(n,e,t){let i=Au(),s={ground:lt({ground:!0,lump:.5}),floor:lt({ground:!0,tracks:!0,lump:.5}),dunes:lt({round:!0,lump:.55,freq:.085}),stuff:lt({lump:.5,freq:.24}),back:lt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:lt({foam:!0,round:!0,lump:.6,freq:.3}),shade:Vn(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new _t;n.add(r);let o=lt({water:!0,lump:.5}),l=lt({ground:!0,lump:.4}),a=Object.keys(xo),u=[],g=[],m=null,p=In("#3f97cc"),x=In("#7cc3e6");for(let y=0;y<rn/Et;y++){let f=zi(1e3+y*77),M=[],R=[],I=[],N=[],q=[],U=zi(500+y*131),V=(Z,ce,K,X,de,ge,Re=.25)=>{for(let k=0;k<12;k++){let ne=f()*Et,ue=y*Et+ne,le=ce*(K+(X-K)*Math.pow(f(),1.4)),ve=de+(ge-de)*f(),_e=cn(ue)+le,qe=-ne,dt=(Z.startsWith("gum")?5.5:1.6)*ve;if(!(Gx(ue,le)||Math.abs(le)-Math.abs(cs(ue))*2<K-.5||M.some(Pe=>Math.hypot(Pe.x-_e,Pe.z-qe)<dt+Pe.room))){M.push({n:Z,x:_e,z:qe,s:ve,r:(f()-.5)*Re*2,tint:.94+f()*.1,room:dt*.6}),xo[Z]&&R.push({name:Z,x:_e,z:qe,s:ve});return}}},z=()=>f()<.5?-1:1,H=Z=>Z[Math.floor(f()*Z.length)];for(let Z of[-1,1])if(U()<.75){let ce=U()*Et,K=y*Et+ce,X=Z*(34+U()*22),de=.8+U()*.6;if(Math.abs((K%rn+rn)%rn-Ts)<32)continue;let ge=cn(K)+X;M.push({x:ge,z:-ce,room:11*de}),N.push({x:ge,z:-ce,s:de,r:(U()-.5)*.9}),R.push({name:"dune",x:ge,z:-ce,s:de})}for(let Z=0;Z<13;Z++){let ce=U()*Et,K=y*Et+ce,X=1.6+U()*U()*5,de=U()<.5?-1:1,ge=de*(Un+3.6+X*1.3+U()*34);if(Math.abs((K%rn+rn)%rn-Ts)<14+X*1.3||Math.abs(ge)-Math.abs(cs(K))*X<Un+X*1.3)continue;let Re=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(U()*4)];I.push({m:Yr(y*20+Z,Re,.15/X),x:cn(K)+ge,z:-ce,s:X,r:U()*6})}for(let Z=0;Z<5;Z++){let ce=(Z+.2+U()*.6)*Et/5,K=y*Et+ce,X=.7+U()*.9,de=(U()-.5)*2*(Z%2?9:3.6);Gx(K,de)||(q.push({m:Yr(y*9+Z+700,p,.06/X,x),x:cn(K)+de,z:-ce,s:X,r:U()*6,y:.012}),g.push({s:K,o:de,r:X}))}for(let Z=0;Z<6;Z++)V(H(["gum1","gum2","gum3"]),Z%2?1:-1,12,52,.85,1.2);for(let Z=0;Z<13;Z++)V("spinifex",z(),11,34,.8,1.45,3);for(let Z=0;Z<4;Z++)V(H(["rock1","rock2"]),Z%2?1:-1,12.8,28,.7,1.7);V("mound",z(),13,26,.9,1.3);for(let Z=0;Z<26;Z++){let ce=f()*Et,K=y*Et+ce,X=z(),de=X*(Un+.5+f()*f()*6.5),ge=.12+f()*.24,Re=f()<.5?[205,98,62]:[240,188,138];Math.abs(K-Ts)<13||M.push({n:"crumb",c:Re,x:cn(K)+de,y:ge*.25,z:-ce,s:ge,r:f()*6,room:0})}let A=new _t,G=["","Far"].map(Z=>{let ce=new _t,K=new ft(Pt(oi([{m:Tu(y,Z?24:60)},...I,...y===Math.floor(Ts/Et)?Mw():[]])),s.floor);if(K.renderOrder=-7,Z||i.press(K.geometry,y),ce.add(K,new ft(Pt(oi(M.filter(X=>X.n).map(({n:X,c:de,...ge})=>{let Re=e[X+Z];return{...ge,m:de?{...Re,col:Re.col.map((k,ne)=>(ne&3)===3?k:de[ne&3])}:Re}}))),s.stuff)),N.length){let X=new ft(Pt(oi(N.map(de=>({...de,m:e["dune"+Z]})))),s.dunes);X.renderOrder=-1,ce.add(X)}return A.add(ce),ce}),B=new ft(hm(R,a),s.shade);if(B.renderOrder=-4,A.add(B),y===Math.floor(Ts/Et)&&(m=new ft(Pt(Sw()),s.foam),m.frustumCulled=!1,A.add(m)),y===Math.floor(Ts/Et))for(let Z of[!1,!0]){let ce=new ft(Pt(bw(Z)),Z?o:s.ground);ce.renderOrder=Z?-5:-6,A.add(ce)}let D=new ft(Pt(oi(q)),l);D.renderOrder=-5,D.visible=!1,A.add(D),r.add(A),u.push({g:A,detail:G,pool:D})}let v=zi(5),w=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([y,f,M])=>w.push({m:e["hill"+f],x:Math.sin(y)*265,z:-Math.cos(y)*265,y:5,s:M,r:-y}));let d=new _t;for(let y of w){let f=new ft(Pt(oi([y])),s.back);f.renderOrder=-9,d.add(f)}let h=[];for(let y=0;y<11;y++){let f=y/11*6.283+v()*.3-.2,M=(y%3?30:48)+v()*20;h.push({m:e[y%2?"cloud1":"cloud2"],x:Math.sin(f)*270,y:M,z:-Math.cos(f)*270,s:1.5+v()*1,r:-f})}let b=new ft(Pt(oi(h)),lt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));b.frustumCulled=!1;let _=ka(cm,s.ground),S=!1,T=!1;return b.renderOrder=-9,r.add(d,b,_),{root:r,ground:s.ground,clouds:b.material,pools:g,under:i,foggy(y){T=y,d.visible=b.visible=!y},rainy(y){for(let f of u)f.pool.visible=S||y},update(y,f,M,R=!1,I=!1){let N=R?380:130,q=R?-240:-Et-40,U=R?-360:-Et-18;for(let z=0;z<u.length;z++){let H=I?y-(z+1)*Et:z*Et-y;H-=Math.floor((H+N)/rn)*rn;let A=u[z],G=H>62||H<q;A.g.position.z=I?H+Et-y:-(y+H),A.g.visible=S||(T?H<Fa+8&&H>U:H<300&&H>U),A.detail[0].visible=S||!G,A.detail[1].visible=S||G}let V=m.parent.position.z-f.z;m.visible=S||(R||I?V>-62&&V<220:V>-220&&V<62),d.position.set(f.x*.85,0,f.z),_.position.set(f.x,0,f.z),b.position.copy(d.position),b.rotation.y=M*.002},showAll(y){S=y,y&&(d.visible=b.visible=!0);for(let f of u)f.pool.visible=y;for(let f of u)f.g.traverse(M=>{M.frustumCulled=!y})}}}var{sin:Ru,cos:Cu,abs:_s,min:jx,max:Tw,floor:Td,PI:fm,hypot:Jx}=Math,Aw=(n,e,t)=>Tw(e,jx(t,n)),Qx=In("#8cc04c"),Rw=[Qx,In("#a86d47"),In("#93593a"),In("#c18a5c")],ey=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],za=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],bo=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],ic=(n,e)=>{let t=_s(((n-e)%rn+rn)%rn);return Math.min(t,rn-t)},Zx=(n,e)=>ic(n,ar)<5&&_s(e)<13||ic(n,Oa)<17&&_s(e)<24||ic(n,Go)<14&&e>2&&e<15||ic(n,Gs)<14&&_s(e)<9||bo.some(t=>ic(n,t.at)<5&&_s(e)<19)||za.some(t=>ic(n,t.at)<7&&_s(e)<14),qs=(n,e,t)=>{let i=In(rr[e]),s=In(t),r=n.col.slice();for(let o=0;o<r.length;o+=4)_s(r[o]-i[0])+_s(r[o+1]-i[1])+_s(r[o+2]-i[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...n,col:r}},Cw="#f37fb4",Iw="#a67be2",Pw="#5ea9ee",Lw=24,Dw={bloom:["petal",Cw,Iw,Pw,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},Kx=(n,e)=>({...n,col:n.col.map((t,i)=>(i&3)===3?t:e[i&3])});function dm(n,{k:e,under:t,mats:i,models:s,kinds:r,shadows:o,blue:l,items:a,dark:u,pads:g,humps:m=[],wet:p,ground:x,cut:v}){let w=new _t,d=["","Far","Dot"].map(S=>{let T=S&&"Far",y=new _t,f=new ft(Pt(oi([{m:x(S?24:60)},...typeof g=="function"?g(S):g])),i.floor);if(f.renderOrder=-7,S||t.press(f.geometry,e),y.add(f),m.length){let M=new ft(Pt(oi(m.map(R=>({...R,m:Kx(s["dune"+T],ey[1])})))),i.dunes);M.renderOrder=-1,y.add(M)}return w.add(y),y}),h=[0,1].map(S=>["","Far","Dot"].map(T=>{let y=new ft(Pt(oi(a.filter(f=>f.n&&-f.z>=Et/2==!!S).map(({n:f,c:M,v:R,away:I,...N})=>({...N,m:M?Kx(s[f+(T&&"Far")],M):r[f+(T||(I?"Far":""))][R]})))),i.stuff);return w.add(y),y})),b=new ft(hm(u,Object.keys(o),o,v),i.shade);b.renderOrder=-4,w.add(b);let _=new ft(Pt(oi(p)),l);return _.renderOrder=-5,_.visible=!1,w.add(_),n.add(w),{g:w,detail:d,halves:h,pool:_}}function ty(n,e,t){Er(1);let i=Au(),s=new _t;n.add(s);let r={ground:lt({ground:!0,lump:.5}),floor:lt({ground:!0,tracks:!0,lump:.5}),dunes:lt({round:!0,lump:.55,freq:.085}),stuff:lt({lump:.5,freq:.24}),back:lt({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:Vn(t,.6),melt:[0,1,2,3].map(()=>lt({lump:.5,freq:.24,melt:!0}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=lt({ground:!0,lump:.4}),l=[],a=[],u=In("#3f97cc"),g=In("#7cc3e6"),m={};for(let S of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let T of["","Far","Dot"]){let y=Dw[S];m[S+T]=y?y.slice(1).map(f=>qs(e[S+T],y[0],f)):[e[S+T]]}for(let S=0;S<rn/Et;S++){let T=zi(3100+S*91),y=zi(900+S*137),f=[],M=[],R=[],I=[],N=[],q=()=>T()<.5?-1:1,U=(z,H,A,G,B,D,Z,ce)=>{for(let K=0;K<14;K++){let X=T()*Et,de=S*Et+X,ge=H*(A+(G-A)*Math.pow(T(),1.35)),Re=B+(D-B)*T(),k=cn(de)+ge,ne=-X,ue=Z*Re;if(!(Zx(de,ge)||_s(ge)-_s(cs(de))*2<A-.5||f.some(le=>Jx(le.x-k,le.z-ne)<ue+le.room))){f.push({n:z,away:_s(ge)>Lw,v:Td(T()*m[z].length),x:k,z:ne,s:Re,r:ce===void 0?T()*6.28:(T()-.5)*ce+(T()<.3?fm:0),tint:.95+T()*.08,room:ue*.6}),M.push({name:z,x:k,z:ne,s:Re});return}}};if(S===5){let z=S*Et+26,H=-23,A=cn(z)+H;f.push({n:"can",v:0,x:A,z:-26,s:1.5,r:.5,tint:1,room:8}),M.push({name:"can",x:A,z:-26,s:1.5})}for(let z of[-1,1])if(y()<.8){let H=y()*Et,A=S*Et+H,G=z*(36+y()*22),B=.8+y()*.6,D=cn(A)+G;if(f.some(Z=>Jx(Z.x-D,Z.z+H)<18))continue;I.push({x:D,z:-H,s:B,r:(y()-.5)*.9,tint:.97+y()*.06}),f.push({x:D,z:-H,room:10*B})}for(let z=0;z<13;z++){let H=y()*Et,A=S*Et+H,G=1.6+y()*y()*5,B=(y()<.5?-1:1)*(Un+3.6+G*1.3+y()*34);_s(B)-_s(cs(A))*G<Un+G*1.3||R.push({m:Yr(S*20+z+400,ey[Td(y()*4)],.15/G),x:cn(A)+B,z:-H,s:G,r:y()*6})}for(let z=0;z<5;z++){let H=(z+.2+y()*.6)*Et/5,A=S*Et+H,G=.7+y()*.9,B=(y()-.5)*2*(z%2?9:3.6);Zx(A,B)||(N.push({m:Yr(S*9+z+900,u,.06/G,g),x:cn(A)+B,z:-H,s:G,r:y()*6,y:.012}),a.push({s:A,o:B,r:G}))}let V=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let z=0;z<14;z++)U(V[(z*3+S)%8],z%2?1:-1,z<9?12:24,z<9?24:56,.88,1.2,z<9?2.9:3.6,1);for(let z=0;z<2;z++)U("toadstool",z%2?1:-1,13.5,30,.6,1.25,3);for(let z=0;z<8;z++)U("tuft",q(),12.2,38,.8,1.4,1.5);for(let z=0;z<5;z++)U("clover",q(),11.5,24,.75,1.25,1.4,1.4);S%2&&U("ladybird",q(),12,15.5,1.1,1.5,1.4);for(let z=0;z<16;z++){let H=T()*Et,A=S*Et+H,G=q()*(Un+.5+T()*T()*5.5),B=.14+T()*.26;f.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][Td(T()*3)],x:cn(A)+G,y:B*.25,z:-H,s:B,r:T()*6,room:0})}l.push(dm(s,{k:S,under:i,mats:r,models:e,kinds:m,shadows:_u,blue:o,items:f,dark:M,pads:R,humps:I,wet:N,ground:z=>Tu(S,z,Rw,!1)}))}Er(0);let p=zi(8),x=new _t,v=18,w=2*fm,d=(S,T,y)=>{let f=[],M=[],R=[],I=[];for(let U=0;U<=4;U++){let V=S+(T-S)*U/4;[[y-2,.2],[y-1.4,0],[y+1.4,0],[y+2,-.6]].forEach(([z,H],A)=>{if(f.push(Ru(V)*268,z,-Cu(V)*268),M.push(-Ru(V)*120,-H*127,Cu(V)*120,90),R.push(248,239,225,A?235:190),U&&A){let G=U*4+A,B=G-4;I.push(B-1,G-1,B,B,G-1,G)}})}return{n:f.length/3,pos:new Float32Array(f),nrm:new Int8Array(M),col:new Uint8Array(R),idx:new Uint16Array(I)}};for(let S=0;S<v;S++){let T=w/v,y=-T/2,f=T/2,M=[{m:d(y,f,13)},{m:d(y,f,27)}];for(let I=0;I<6;I++){let N=y+(I+.5)/6*(f-y);M.push({m:e.picket,x:Ru(N)*266,z:-Cu(N)*266,y:-4+p()*1.2,s:1.95+p()*.1,r:-N+(p()-.5)*.06})}for(let I=0;I<2;I++){let N=y+(I+.5)/2*(f-y),q=238+I%2*11,U=1.85+p()*.45;M.push({m:e.hedge,x:Ru(N)*q,z:-Cu(N)*q,y:1+p()*2,s:U,r:-N+(p()<.5?fm:0)+(p()-.5)*.12,tint:.92+p()*.1})}let R=new ft(Pt(oi(M)),r.back);R.renderOrder=-9,R.rotation.y=-(S+.5)*T,x.add(R)}let h=[];for(let S=0;S<11;S++){let T=S/11*6.283+p()*.3,y=(S%3?36:54)+p()*20;h.push({m:e[S%2?"cloud1":"cloud2"],x:Ru(T)*275,y,z:-Cu(T)*275,s:1.5+p()*1,r:-T})}let b=new ft(Pt(oi(h)),lt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));b.frustumCulled=!1,b.renderOrder=-8.9;let _=ka(Qx,r.ground);return s.add(x,b,_),Iu({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:b,plain:_})}function Iu({root:n,under:e,mats:t,chunks:i,pools:s,back:r,clouds:o,plain:l,at:a=null,aside:u=null,sky:g=null,lod:[m,p,x,v,w]=[54,150,330,-240,-370]}){let d=!1,h=!1,b=.35,_=[null,null];return{chunks:i,root:n,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(S){h=S,r.visible=o.visible=!S,g&&S&&(g.visible=!1)},rainy(S){for(let T of i)T.pool.visible=d||S;g&&(g.visible=d||!S)},update(S,T,y,f=!1,M=!1){let R=f?380:130,I=f?v:-Et-40,N=f?w:-Et-18;for(let q=0;q<i.length;q++){let U=i[q],V=M?S-(q+1)*Et:q*Et-S;V-=Td((V+R)/rn)*rn,a&&(V=a(U,S,M,V));let z=V>140||V<I-60?2:V>50||V<I?1:0;U.g.position.z=M?V+Et-S:-(S+V),U.g.visible=d||(h?V<Fa+8&&V>N:V<x&&V>N),U.detail.forEach((H,A)=>{H.visible=d||A===z}),U.halves.forEach((H,A)=>{let G=V+(M?1-(A&1):A&1)*Et/2,B=u?u(U,A):0,D=G>p-B||G<I-60?2:G>m-B||G<I?1:0,Z=G>N+Et/2;if(D!==H.use){let K=jx(D,H.use);H.melt=null,G>0&&_s(D-H.use)===1&&(_[K]&&(_[K].melt=null),_[K]=H,H.melt={p:K,t:y}),H.use=D}let ce=H.melt?(y-H.melt.t)/b:1;if((d||!(ce>=0&&ce<1))&&(H.melt=null),H.forEach((K,X)=>{K.visible=d||X===D&&Z,d||(K.material=X>1&&t.dots||t.stuff)}),H.melt){let K=H.melt.p,X=Aw(D===K?ce:1-ce,.01,.99);[0,1].forEach(de=>{let ge=H[K+de];ge.visible=Z,ge.material=t.melt[K*2+de],ge.material.uniforms.uMelt.value=de?-X:X})}})}r.position.set(T.x*.85,0,T.z),l.position.x=T.x,l.position.z=T.z,o.position.copy(r.position),o.rotation.y=y*.002,g&&g.position.copy(r.position)},showAll(S){d=S,S&&i[0].halves[0].forEach((T,y)=>{T.material=t.melt[y]}),S&&(r.visible=o.visible=!0),g&&S&&(g.visible=!0);for(let T of i)T.pool.visible=S;for(let T of[...i.map(y=>y.g),r])T.traverse(y=>{y.frustumCulled=!S})}}}var{sin:us,cos:qo,abs:Xo,max:Nw,floor:Ad,PI:mm,hypot:ny}=Math,Uw=In("#4d8a5c"),Fw=[Uw,In("#b0705f"),In("#965a50"),In("#c98b74")],Ow=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(In),kw=[75,62,52,44,37,31,25,20,15,10.5],Ba=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],Lu=[{at:205},{at:685}],Ha=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],gm=13.8,xm=[84,104,146,228,318,408,432],Pu=(n,e)=>{let t=Xo(((n-e)%rn+rn)%rn);return Math.min(t,rn-t)},zw=Gs+gm+3,pm=(n,e)=>Pu(n,ar)<6&&Xo(e)<14||Pu(n,Go)<14&&e>2&&e<15||Pu(n,zw)<25&&Xo(e)<14||Ba.some(t=>Pu(n,t.at)<6&&Xo(e)<20)||Ha.some(t=>Pu(n,t.at)<7&&e*t.side>0&&Xo(e)<26),Bw={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function Hw(n,e,t,i){let s=zi(n*6151+7),r=[2,3].map(v=>[v,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],l=[],a=[],u=[],g=[],m=e.map(v=>v*.86);o.forEach(([v,w,d],h)=>{for(let b=0;b<=t;b++){let _=b/t*mm*2,S=v*(1+.05*qo(6*_)+r.reduce((y,[f,M,R])=>y+R*us(f*_+M),0)),T=ny(1,d);if(l.push(qo(_)*S,w*i,us(_)*S*.87),a.push(qo(_)*d/T*127,127/T,us(_)*d/T*127,127),u.push(...h||t<10?e:m,h||t<10?255:170),h&&b<t){let y=h*(t+1)+b,f=y-t-1;g.push(f,y,f+1,f+1,y,y+1)}}});let p=l.length/3,x=(o.length-1)*(t+1);l.push(0,i*1.25,0),a.push(0,127,0,127),u.push(...e,255);for(let v=0;v<t;v++)g.push(x+v,p,x+v+1);return{n:p+1,pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(u),idx:new Uint16Array(g)}}function iy(n,e,t){Er(2);let i=Au(),s=new _t;n.add(s);let r={ground:lt({ground:!0,lump:.5}),floor:lt({ground:!0,tracks:!0,lump:.5}),dunes:lt({round:!0,lump:.55,freq:.085}),stuff:lt({lump:.5,freq:.24}),back:lt({backdrop:!0,round:!0,lump:.6,freq:.02,haze:.26}),shade:Vn(t,.6),melt:[0,1,2,3].map(()=>lt({lump:.5,freq:.24,melt:!0}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=lt({ground:!0,lump:.4}),l=[],a=[],u=In("#3f7fcc"),g=In("#86a8ea"),m={};for(let _ of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let S of["","Far","Dot"]){let T=Bw[_];m[_+S]=T?T.slice(1).map(y=>qs(e[_+S],T[0],y)):[e[_+S]]}for(let _ of["","Far","Dot"])m["garland"+_]=m["garland"+_].map(S=>{let T=S.nrm.slice();for(let y=3;y<T.length;y+=4)T[y]=-Nw(1,T[y]);return{...S,nrm:T}});for(let _=0;_<rn/Et;_++){let S=zi(5200+_*97),T=zi(1700+_*149),y=[],f=[],M=[],R=()=>S()<.5?-1:1,I=(z,H,A,G,B,D,Z,ce)=>{for(let K=0;K<14;K++){let X=S()*Et,de=_*Et+X,ge=H*(A+(G-A)*Math.pow(S(),1.3)),Re=B+(D-B)*S(),k=cn(de)+ge,ne=-X,ue=Z*Re;if(!(pm(de,ge)||Xo(ge)-Xo(cs(de))*2<A-.5||y.some(le=>ny(le.x-k,le.z-ne)<ue+le.room))){y.push({n:z,away:Xo(ge)>24,v:Ad(S()*m[z].length),x:k,z:ne,s:Re,r:ce===void 0?S()*6.28:(S()-.5)*ce,tint:.95+S()*.08,room:ue*.6}),f.push({name:z,x:k,z:ne,s:Re});return}}};for(let z of[-1,1])for(let H=0;H<12;H++){let A=(H+.5+(z>0?.25:-.1))*5,G=_*Et+A,B=z*(11.6+.25*us(H*2.1+_)),D=.98+.26*us(H*1.9+_*2+z);pm(G,B)||(y.push({n:"scute",v:0,x:cn(G)+B,z:-A,s:D,r:-Math.atan(cs(G))+.1*us(H*3.3),tint:.96+.06*us(H*2.7),room:.7}),f.push({name:"scute",x:cn(G)+B,z:-A,s:D}))}let N=z=>{let H=[],A=z==="Dot"?3:z?4:5,G=z==="Dot"?5:z?6:12;for(let B=0;B<18;B++)for(let D of[-1,1])for(let Z=0;Z<A;Z++){let ce=zi(_*5e3+B*40+Z*2+(D>0?1:0)+3),K=(B+.25+Z%2*.5)*Et/18,X=_*Et+K,de=1.72+.2*ce(),ge=D*(7.5+Z*3.15+.2*ce());H.push({m:Hw(B*31+Z*7+_,Ow[Ad(ce()*5)],G,.17/de),x:cn(X)+ge,z:-K,s:de,r:(ce()-.5)*.3})}return H};for(let z=0;z<5;z++){let H=(z+.2+T()*.6)*Et/5,A=_*Et+H,G=.7+T()*.9,B=(T()-.5)*2*3.6;pm(A,B)||(M.push({m:Yr(_*9+z+1100,u,.06/G,g),x:cn(A)+B,z:-H,s:G,r:T()*6,y:.012}),a.push({s:A,o:B,r:G}))}let q=(z,H,A,G,B,D=0,Z=!0)=>{let ce=cn(H)+A,K=-(H-_*Et);y.push({n:z,away:!1,v:0,x:ce,z:K,s:G,r:B-Math.atan(cs(H)),tint:.95+S()*.08,room:D}),Z&&f.push({name:z,x:ce,z:K,s:G})},U=xm.filter(z=>Ad(z/Et)===_);for(let z of U){q("garland",z,0,1,0,0,!1);for(let H of[-1,1])q("fig",z,H*(15.4+.4*us(z)),1.12+.08*us(z*H),H+z,2.6)}for(let z of[-1,1])for(let H=0;H<7;H++){let A=_*Et+(H+.5)*Et/7;q("thicket",A,z*(21.8+.9*us(H*2.4+_+z)),1.04+.16*us(H*1.7+_*3+z),-z*mm/2+.12*us(H*3.1),0)}let V=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let z=0;z<12-U.length*2;z++)I(V[(z*2+_)%7],z%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let z=0;z<4;z++)I(["fig","fanpalm","fig"][z%3],z%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let z=0;z<6;z++)I("bigleaf",z%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let z=0;z<4;z++)I("hibiscus",z%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let z=0;z<8;z++)I("fern",R(),13,18.5,.8,1.35,1.1);for(let z=0;z<14;z++){let H=S()*Et,A=_*Et+H,G=R()*(Un+.4+S()*S()*4.5),B=.14+S()*.22;y.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][Ad(S()*3)],x:cn(A)+G,y:B*.25,z:-H,s:B,r:S()*6,room:0})}l.push(dm(s,{k:_,under:i,mats:r,models:e,kinds:m,shadows:Da,blue:o,items:y,dark:f,pads:N,wet:M,cut:4,ground:z=>Tu(_,z,Fw,!1,kw)}))}Er(0);let p=zi(15),x=new _t;for(let _=0;_<12;_++){let S=_/12*2*mm+p()*.2-.3,T=.85+p()*.4,y=new ft(Pt(e["ridge"+(1+_%2)]),r.back);y.position.set(us(S)*262,-3,-qo(S)*262),y.rotation.y=-S,y.scale.setScalar(T),y.renderOrder=-9,x.add(y)}let v=[],w=[];for(let _=0;_<9;_++){let S=_/9*6.283+p()*.3,T=(_%3?34:56)+p()*18;v.push({m:e[_%2?"cloud1":"cloud2"],x:us(S)*285,y:T,z:-qo(S)*285,s:1.2+p()*.8,r:-S,tint:1})}for(let _ of v)_.m={..._.m,col:_.m.col.map((S,T)=>S*[.93,.7,.9,1][T&3])};for(let _=0;_<64;_++){let S=_*2.39996,T=.055+.62*Math.pow(p(),1.5),y=330;w.push({m:e.star,x:us(S)*qo(T)*y,y:us(T)*y,z:-qo(S)*qo(T)*y,s:1.5+p()*1.7,r:-S})}let d=new ft(Pt(oi(v)),lt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));d.frustumCulled=!1,d.renderOrder=-8.9;let h=new ft(Pt(oi(w)),lt({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));h.frustumCulled=!1,h.renderOrder=-9.6;let b=ka(In("#3f7d63"),r.ground);return b.position.y=-2.4,s.add(x,d,h,b),Iu({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:d,plain:b,sky:h,lod:[32,98,262,-70,-262]})}var{sin:$r,cos:sc,abs:Bi,min:Id,max:Ld,floor:lr,ceil:ry,PI:Vw,hypot:_m}=Math,So=2*Vw,Du=(n,e,t)=>n+(e-n)*t,Jr=44,Ki=122,Wa=232,Ri={at:570,lane:1},rc=[{at:412,lane:1},{at:846,lane:1}],Yo=[{at:465,lane:-1},{at:825,lane:-1}],Mm=[{at:555,lane:-1},{at:655,lane:1}],oc=[{at:76},{at:735,lane:-1},{at:748,lane:1}],oy=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],Mo=300,ac=698,$o={from:886,to:1030,off:7.6},ay=[375,645],Dd=In("#83b84a"),Ww=[Dd,In("#b3835a"),In("#9a6c48"),In("#c99c6e")],bm=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(In),sy=[112,96,80,66,54,44,35,27,20,14,8.5],Nu=Un+.16,Rd=7,Va=um(Ww),Sm=n=>{if(n<=Va[0][0]||n>=Va[Va.length-1][0])return[0,0,Dd,0];let e=1;for(;Va[e][0]<n;)e++;let t=Va[e-1],i=Va[e],s=(n-t[0])/(i[0]-t[0]);return[Du(t[1],i[1],s),Du(t[2],i[2],s),t[3].map((r,o)=>Du(r,i[3][o],s)),Du(t[5]||0,i[5]||0,s)]},Gw=(n,e)=>{let t=.5+.3*$r(n*So/480*9+e*.055)+.26*$r(n*So/480*23-e*.09+1)+.14*$r(e*.21+n*So/480*5),i=Ld(0,Id(3.999,t*4)),s=lr(i);return bm[s].map((r,o)=>Du(r,bm[s+1][o],i-s))};function qw(n,e){let i=[],s=[],r=[],o=[],l=[],a=[];for(let m of e?[-1,1]:[0]){let p=[...m<=0?sy.map(d=>({out:-d})):[],...m>0?Array.from({length:Rd},(d,h)=>({f:1-h/Rd})):[],...Va.map(d=>({p:d})),...m<0?Array.from({length:Rd},(d,h)=>({f:(h+1)/Rd})):[],...m>=0?sy.slice().reverse().map(d=>({out:d})):[]],x=p.length,v=i.length/3;for(let d=0;d<=40;d++){let h=n+d/40*Et,b=e?Hn(h):0,_=Yn(h),S=Yn(h+.5);for(let T of p){let y,f=0,M=0,R=null,I=0;if(T.out)y=m*b+T.out;else if(T.p){let[A,,,,G]=T.p,B=A+(G?nc(h,G):0);y=m*b+B,[,f,M,R,,I=0]=T.p,m&&y*m<0&&(y=0,[f,M,R,I]=Sm(-m*b))}else{let A=Id(Nu+T.f*Ld(0,b-Nu),b);y=m*(b-A),b<=Nu&&([f,M,R,I]=Sm(-m*b))}let N=or(h,y),q=_+y,U=(or(h,y+.5)-N)*2,V=(or(h+.5,q-S)-N)*2,z=M+U,H=_m(z,1,V);(!R||R===Dd)&&(R=Gw(h,y)),i.push(q,N+f,-(h-n)),s.push(-z/H*127,127/H,V/H*127,127-32*I),r.push(R[0],R[1],R[2],255)}}let w=(d,h)=>{for(let b=40-h;b>=0;b-=h)for(let _=0;_<x-1;_++){let S=v+b*x+_,T=S+h*x;d.push(S,S+1,T,T,S+1,T+1)}};w(o,1),w(l,2),w(a,4)}let u=Pt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),g=m=>{let p=new Mi;for(let x of["position","nrm","col"])p.setAttribute(x,u.attributes[x]);return p.setIndex(new Xn(new Uint16Array(m),1)),p.boundingSphere=u.boundingSphere,p};return[u,g(l),g(a)]}var ym=({m:n,x:e,z:t,s:i=1,r:s=0,tint:r},o)=>{let l=sc(s)*i,a=$r(s)*i,u=new Float32Array(n.n*3),g=n.nrm.slice(),m=sc(s),p=$r(s);for(let x=0;x<n.n;x++){let v=n.pos[x*3],w=n.pos[x*3+2],d=v*l+w*a+e,h=w*l-v*a+t,b=o-h;u[x*3]=d,u[x*3+1]=n.pos[x*3+1]*i+or(b,d-Yn(b)),u[x*3+2]=h;let _=n.nrm[x*4],S=n.nrm[x*4+2];g[x*4]=_*m+S*p,g[x*4+2]=S*m-_*p}return{m:{...n,pos:u,nrm:g},tint:r}},ly=Object.keys(Na),Xw=ry(ly.length/4);function Yw(n,e){let t=[],i=[],s=[];for(let{name:o,x:l,z:a,s:u}of n){let g=Na[o]*u,m=ly.indexOf(o),p=Ld(1,ry(g*2/3.6)),x=t.length/3;for(let v=0;v<=p;v++)for(let w=0;w<=p;w++){let d=w/p*2-1,h=v/p*2-1,b=l+d*g,_=a+h*g,S=e-_;if(t.push(b,.04+or(S,b-Yn(S)),_),i.push((m%4+(d+1)/2)/4,1-(lr(m/4)+(h+1)/2)/Xw),w<p&&v<p){let T=x+v*(p+1)+w,y=T+p+1;s.push(T,y,T+1,T+1,y,y+1)}}}let r=new Mi;return r.setAttribute("position",new Xn(new Float32Array(t),3)),r.setAttribute("uv",new Xn(new Float32Array(i),2)),r.setIndex(new Xn(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var Cd=(n,e,t)=>t-(n.lane||0)*Hn(e),Pd=(n,e)=>Bi(n-Jr)<5&&Bi(e)<10.5||oc.some(t=>{let i=Cd(t,n,e);return Bi(n-t.at)<14&&i>2&&i<15.5})||Bi(n-Ki)<13&&Bi(e)<13||Bi(n-Wa)<7&&Bi(e)<9||rc.some(t=>Bi(n-t.at)<21&&Bi(Cd(t,n,e))<15)||Bi(n-Ri.at)<15&&Bi(Cd(Ri,n,e))<18||Yo.some(t=>{let i=Cd(t,n,e);return Bi(n-t.at)<20&&i>-14&&i<7.5})||Bi(n-(rn*2+Gs))<15&&Bi(e)<11,vm={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function cy(n,e,t){Er(3);let i=new _t;n.add(i);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},l={ground:lt({ground:!0,lump:.5,...r}),floor:lt({ground:!0,tracks:!0,lump:.5,...r}),stuff:lt({...o,high:!0}),stiff:lt({...o,stiff:!0}),back:lt({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:Vn(t,.6,!0),melt:[0,1,2,3].map(B=>lt({...o,high:B<3,stiff:B>2,melt:!0}))};l.dots=l.stiff,l.floor.uniforms.uTint=l.ground.uniforms.uTint;let a=lt({ground:!0,lump:.4,...r}),u=[],g=[],m=In("#3f97cc"),p=In("#7cc3e6"),x={},v=[],w=(B,D)=>e[B+D]||e[B+"Far"]||e[B];for(let B of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let D of["","Far","Dot",...vm[B]?["Low"]:[]]){let Z=vm[B],ce=w(B,D);x[B+D]=Z?Z.slice(1).map(K=>qs(ce,Z[0],K)):[ce]}let d=["turbine","homestead","rock1","bale","fence"],h=[...Array.from({length:rn/Et},(B,D)=>({k:D,base:D*Et,split:!1})),...Array.from({length:14},(B,D)=>({k:D%8,base:180+D*Et,split:!0}))];for(let{k:B,base:D,split:Z}of h){pt.on=Z;let ce=D+(Z?7e3:0),K=zi(5100+ce*13),X=zi(2300+ce*7),de=[],ge=[],Re=[],k=[],ne=[],ue=Z?[-1,1]:[0],le=(re,Me)=>{let we=Z?Hn(re):0;return Id(Bi(Me+we),Bi(Me-we))},ve=(re,Me)=>Pd(re,Me)||!Z&&Pd(re+rn*2,Me),_e=(re,Me,we,Se,L,C=0,O=0,he={})=>{let pe=Yn(Me)+we,Le=-(Me-D);return de.push({n:re,v:O,x:pe,z:Le,s:Se,r:L,tint:.95+K()*.08,room:C,away:le(Me,we)>21,...he}),Na[re]&&ge.push({name:re,x:pe,z:Le,s:Se}),de[de.length-1]},qe=(re,Me,we)=>{for(let Se=0;Se<12;Se++){let L=D+K()*Et,C=ue[lr(K()*ue.length)],O=Z?Hn(L):0,he=re+(Me-re)*Math.pow(K(),1.25),pe=C?K()<.42?-C:C:K()<.5?-1:1,Le=C*O+pe*he;if(le(L,Le)<re-.1||ve(L,Le))continue;let nt=Yn(L)+Le,ye=-(L-D);if(!de.some(Ae=>_m(Ae.x-nt,Ae.z-ye)<we+Ae.room))return{run:L,u:Le,e:le(L,Le)}}return null};for(let re of ue)for(let Me of[-1,1])for(let we=0;we<10;we++){let Se=D+(we+.5)*6,L=O=>Yn(O)+re*(Z?Hn(O):0)+Me*12.3,C=L(Se)-Yn(Se);le(Se,C)<12||ve(Se,C)||de.push({n:"fence",v:0,x:L(Se),z:-(Se-D),s:1,r:Math.atan2(1,(L(Se+3)-L(Se-3))/6),tint:.94+K()*.1,room:1.4,away:!1,drape:!0})}let dt=Z?[...D>=300&&D<840?[[-1,27+6*K(),1.15]]:[],[B%2?1:-1,56+6*K(),1.5]]:[[B%2?1:-1,55+7*K(),1.5],...B%3===1?[[B%2?-1:1,60,1.35]]:[]];for(let[re,Me,we]of dt){let Se=D+12+K()*36,L=re*((Z?Hn(Se):0)+Me);if(ve(Se,L))continue;let C=-re*.25+(K()-.5)*.5,O=_e("turbine",Se,L,we,C,5*we);O.away=Me>40,v.push({c:u.length,x:O.x,y:or(Se,L)+15*we,z:O.z,s:we,yaw:C,turn:K()*So,pace:.8+K()*.4})}if(D===600&&Z){_e("homestead",622,2,1.5,.4,13);for(let[re,Me]of[[606,-6],[602,4],[640,9],[643,-2]])_e("pine",re,Me,1+.2*K(),K()*6,2.4)}!Z&&B===5&&_e("homestead",D+30,-33,1.4,.5,13);for(let re=0;re<5;re++){let Me=qe(16,52,3.4);Me&&_e("gum"+(1+lr(K()*3)),Me.run,Me.u,.95+K()*.45,(K()-.5)*1.2,2.4)}if(X()<.7){let re=qe(24,46,5);if(re)for(let Me=-2;Me<=2;Me++){let we=re.run+Me*4.4,Se=re.u+Me*1.1;we>D&&we<D+Et&&le(we,Se)>17&&!ve(we,Se)&&_e("pine",we,Se,.85+K()*.3,K()*6,1.8)}}for(let re=0;re<4;re++){let Me=qe(15.5,40,3.2);if(!Me)continue;let we=3+lr(K()*4);for(let Se=0;Se<we;Se++){let L=Se*2.4+re,C=1.5+.9*Se**.7,O=Me.run+C*sc(L),he=Me.u+C*$r(L);O<D+.5||O>D+Et-.5||le(O,he)<14||ve(O,he)||_e(["graze","sheep","graze","doze"][lr(K()*4)],O,he,.95+K()*.25,K()*So,.6)}}if(Z?B%2===0||B===5:B%3!==2){let re=qe(18,34,5);if(re)for(let Me=0,we=2+lr(X()*3);Me<we;Me++){let Se=Me*2.1+X(),L=Me?3.4+X():0,C=re.run+L*sc(Se),O=re.u+L*$r(Se);C<D+2||C>D+Et-2||le(C,O)<15.5||ve(C,O)||_e(Me%2?"cowGraze":"cow",C,O,1+X()*.15,X()*So,1.8,0,{away:!0})}}if(X()<.6){let re=qe(15.5,30,3);if(re)for(let Me=0;Me<3;Me++)_e("bale",re.run+Me*2.3,re.u+.5*$r(Me*2),1,.3+Me*.2,1.1)}let Pe=(re,Me,we,Se,L,C,O,he)=>{for(let pe=0;pe<L;pe++){let Le=we+(K()+K()-1)*O,nt=Se+(K()+K()-1)*C,ye=le(Le,nt);Le<D+.3||Le>D+Et-.3||ye<9.7||Bi(ye-12.3)<.75||ve(Le,nt)||_e(re,Le,nt,.62+K()*.5,K()*So,he,Me,{away:ye>21?2:ye>14?1:0})}};for(let re of ue)for(let Me of[-1,1])for(let we=0;we<(Z?3:4);we++){let Se=D+(we+.2+.6*K())*Et/(Z?3:4),L=K()<.62?"posy":"spike";Pe(L,lr(K()*x[L].length),Se,re*(Z?Hn(Se):0)+Me*10.6,5,1,5.5,0)}for(let re=0;re<(Z?9:7);re++){let Me=qe(16,46,1.4),we=K()<.7?"posy":"spike";Me&&Pe(we,lr(K()*x[we].length),Me.run,Me.u,8,3.6,3.6,0)}for(let re=0;re<2;re++){let Me=qe(14.5,34,2);Me&&_e("rock1",Me.run,Me.u,1+K(),K()*6,1)}for(let re of ue)for(let Me=0;Me<12;Me++){let we=D+K()*Et,Se=re*(Z?Hn(we):0)+(K()<.5?-1:1)*(Un+.5+K()*K()*4),L=.13+K()*.2;le(we,Se)<Un+.4||de.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][lr(K()*3)],x:Yn(we)+Se,y:L*.25,z:-(we-D),s:L,r:K()*6,room:0})}if(Z?B%3===1:B%4===1){let re=qe(10.2,11,1.2)||qe(14,17,1.2);if(re){let Me=Yn(re.run)+re.u,we=Z?Math.sign(re.u)||1:0,Se=re.u-we*(Z?Hn(re.run):0);ne.push({m:e.snowman,x:Me,y:or(re.run,re.u),z:-(re.run-D),s:1.05,r:-Math.sign(Se)*.5}),de.push({x:Me,z:-(re.run-D),room:2})}}for(let re=0;re<16;re++){let Me=D+X()*Et,we=1.8+X()*X()*5,Se=ue[lr(X()*ue.length)],L=Se*(Z?Hn(Me):0)+(X()<.5?-1:1)*(11+we+X()*38);le(Me,L)<10+we||Me-D<we||D+Et-Me<we||k.push(ym({m:Yr(ce+re+40,bm[lr(X()*5)],.14/we),x:Yn(Me)+L,z:-(Me-D),s:we,r:X()*6},D))}for(let re of ue)for(let Me=0;Me<4;Me++){let we=D+(Me+.2+X()*.6)*Et/4,Se=.7+X()*.8,L=(X()-.5)*6.8,C=re*(Z?Hn(we):0)+L;ve(we,C)||Z&&Hn(we)<9||Re.push(ym({m:Yr(ce+Me+900+re*9,m,.06/Se,p),x:Yn(we)+C,z:-(we-D),s:Se,r:X()*6},D))}let Je=new _t,ze=qw(D,Z).map(re=>{let Me=new ft(re,l.floor);return Me.renderOrder=-7,Me}),be=k.length?Pt(oi(k)):null,Ke=({x:re,z:Me,y:we=0})=>we+or(D-Me,re-Yn(D-Me))-.03,Qe=({n:re,c:Me,v:we,away:Se,room:L,drape:C,...O},he)=>{let pe=Me?{...w(re,he&&"Far"),col:w(re,he&&"Far").col.map((Le,nt)=>(nt&3)===3?Le:Me[nt&3])}:x[re+(he||(Se?vm[re]&&Se<2?"Low":"Far":""))][we];return C?ym({...O,m:pe},D):{...O,m:pe,y:Ke(O),foot:Ke(O)-(O.y||0)+.03}},Lt=["","Far","Dot"].map((re,Me)=>{let we=new _t,Se=de.filter(L=>d.includes(L.n)).map(L=>Qe(L,re));if(we.add(ze[Me]),we.children[0].renderOrder=-7,be){let L=new ft(be,l.floor);L.renderOrder=-6.8,we.add(L)}return Se.length&&we.add(new ft(Pt(oi(Se)),l.stiff)),Je.add(we),we}),Nt=re=>re.x<Yn(D-re.z),c=(Z?[0,1,2,3]:[0,1]).map(re=>{let Me=de.filter(we=>we.n&&!d.includes(we.n)&&-we.z>=Et/2==!!(re&1)&&(!Z||Nt(we)===re<2));return["","Far","Dot"].map(we=>{let Se=new ft(Pt(oi(Me.filter(L=>we!=="Dot"||L.n!=="crumb").map(L=>Qe(L,we)))),l.stuff);return Je.add(Se),Se})}),Ht=new ft(Yw(ge,D),l.shade);Ht.renderOrder=-4,Je.add(Ht);let We=new ft(Pt(oi(Re)),a);We.renderOrder=-5,We.visible=!1,Je.add(We);let Ut=ne.length?new ft(Pt(oi(ne)),l.stiff):null;Ut&&(Ut.visible=!1,Je.add(Ut)),i.add(Je),u.push({g:Je,detail:Lt,halves:c,pool:We,snow:Ut,run:Z?D:void 0,base:D})}Er(0),pt.on=!1;let b=[["rotor",6],["rotorFar",26]].map(([B,D])=>{let Z=new Fi(Pt(e[B]),lt({lump:.5,freq:.24,baked:!0,stiff:!0}),D);return Z.frustumCulled=!1,i.add(Z),Z}),_=new wn,S=new wn,T=new wn,y=new fe,f=zi(27),M=new _t;for(let B=0;B<11;B++){let D=B/11*So+f()*.2-.2,Z=1.55+f()*.5,ce=new ft(Pt(e[B%2?"down1":"down2"]),l.back);ce.position.set($r(D)*268,-6,-sc(D)*268),ce.rotation.y=-D,ce.scale.setScalar(Z),ce.renderOrder=-9,M.add(ce)}let R=[];for(let B=0;B<12;B++){let D=B/12*So+f()*.3,Z=(B%3?40:62)+f()*22;R.push({m:e[B%2?"cloud1":"cloud2"],x:$r(D)*285,y:Z,z:-sc(D)*285,s:1.4+f()*1.1,r:-D})}let I=new ft(Pt(oi(R)),lt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));I.frustumCulled=!1,I.renderOrder=-8.9;let N=ka(Dd,l.ground);i.add(M,I,N);let V=Iu({root:i,under:{at(B,D){let Z=0,ce=0,K=B;if(pt.on){K=B+pt.shift,ce=Hn(K);let de=pt.m*ce+D;Z=de<0?-1:1,D=de-Z*ce,ce<Nu&&D*Z<-ce&&(D=-Z*ce)}let X=Bi(D);return X>Nu+.5?0:Sm(X>3.4?D-nc(K,D<0?1:2):D)[0]}},mats:l,chunks:u,pools:g,back:M,clouds:I,plain:N,at:(B,D,Z,ce)=>{if(!pt.on)return B.run===void 0?ce:999;let K=D+pt.shift,X=de=>Z?K-de-Et:de-K;if(B.run!==void 0)return X(B.run);for(let de of[-1,0,2,3]){let ge=B.base+de*rn;if(ge>=180&&ge<1020)continue;let Re=X(ge);if(Re>-150&&Re<345)return Re}return 999},aside:(B,D)=>B.run===void 0||D<2==pt.m<0?0:1.4*Hn(B.run+(D&1?45:15)),lod:[30,96,318,-70,-330]}),z=0,H=.7,A=!1,G=!1;return{...V,windy(B){H=.7+2.1*B},snowy(B){A=B;for(let D of u)D.snow&&(D.snow.visible=G||B)},update(B,D,Z,ce,K){V.update(B,D,Z,ce,K);let X=[0,0],de=Id(.1,Ld(0,Z-z));z=Z;for(let ge of u)if(ge.g.visible){let Re=Bi(ge.g.position.z-Et/2+B);for(let k of ge.detail)k.children[0].renderOrder=-7-Re*4e-4,k.children[1]&&k.children[1].renderOrder<-6&&(k.children[1].renderOrder=-6.8-Re*4e-4)}for(let ge of v){ge.turn-=de*H*ge.pace;let Re=u[ge.c];if(!Re.g.visible)continue;let k=ge.z+Re.g.position.z,ne=_m(ge.x-D.x,k-D.z)>62?1:0,ue=b[ne];X[ne]>=(ne?26:6)||(_.makeTranslation(ge.x,ge.y,k).multiply(S.makeRotationY(ge.yaw)).multiply(T.makeRotationZ(ge.turn)).scale(y.setScalar(ge.s)),_.multiply(T.makeTranslation(0,0,2.6)),ue.setMatrixAt(X[ne]++,_))}b.forEach((ge,Re)=>{ge.count=G?1:X[Re],ge.instanceMatrix.needsUpdate=!0})},showAll(B){G=B,V.showAll(B);for(let D of b)D.count=1,D.visible=!0;for(let D of u)D.snow&&(D.snow.visible=B||A)}}}var{PI:Nd}=Math,Uu=(n,e,t,i,s=1,r="wheelRoad",o)=>[[-n,e,i,s,r,1,o],[n,e,i,s,r,1,o],[-n,t,i,s,r,0,o],[n,t,i,s,r,0,o]],Jo=[{id:"ute",name:"The ute",cut:0,engine:"ute",voice:"toot"},{id:"wagon",name:"A four-wheel drive",mate:[-.34,2.36,.95],driver:[.44,.72,-.42],small:.8,dim:!0,wheels:Uu(.92,-1.62,1.42,.52,1,"wheel"),cut:.02,shade:5.4,tall:.55,engine:"ute",voice:"toot",perch:[0,null,-2.1],toys:{surf:[.46,null,.45,{long:1.2}],duck:[0,null,-1.95],teddy:[0,1.12,-2.94],horns:[0,1.52,-2.86],cat:[-.3,null,-.36],sunnies:[0,1.74,-1.3,{tip:.12}],dog:[-.4,null,1.72],flag:[-.84,2.48,-.58],pinwheel:[.84,2.48,-.58],balloons:[-.84,2.48,2.08],rockets:[1.3,1.15,0],flowers:{y:1.3,side:[-.72,-.05,.62,1.3,1.98],back:[[.44,1.3],[.74,1.3],[-.74,1.3]],size:.85}}},{id:"taxi",name:"A taxi",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:Uu(.88,-1.62,1.52,.46),cut:.28,shade:5,tall:0,engine:"car",voice:"beep",perch:[0,null,-1.9],toys:{surf:[.6,2.16,.55,{tip:.2}],duck:[-.45,null,-1.9],teddy:[0,.98,-2.7],horns:[0,1.1,-2.48],cat:[.46,null,-1.85],sunnies:[0,1.55,-.98,{tip:.15}],dog:[.42,null,2.22],flag:[-.78,1.93,-.18],pinwheel:[.86,1.06,2.4],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1,side:[-.74,-.08,.58],top:[[-.55,2.44],[-.1,2.46],[.35,2.44]],size:.8}}},{id:"limo",name:"A limousine",mate:[-.36,1.3,1.45],driver:[.42,.42,-.92],small:.8,dim:!0,wheels:Uu(.88,-2.52,2.42,.46),cut:.3,shade:6.2,tall:.25,engine:"car",voice:"posh",perch:[0,null,-2.6],toys:{surf:[.5,null,.72,{long:1}],duck:[0,null,-2.72],teddy:[0,.98,-3.58],horns:[0,1.12,-3.34],cat:[-.36,null,-.42],sunnies:[0,1.55,-1.88,{tip:.15}],dog:[.42,null,3.04],flag:[-.78,1.93,-1.08],pinwheel:[.78,1.93,-1.08],balloons:[-.88,1.06,3.22],rockets:[1.28,.74,-.05],flowers:{y:.98,side:[-1.5,-.75,0,.75,1.5],top:[[-.55,3.3],[-.1,3.32],[.35,3.3]],size:.8}}},{id:"bus",name:"A school bus",mate:[-.3,2.5,.55],driver:[.5,.98,-1.95],small:.8,dim:!0,wheels:Uu(.9,-1.85,1.85,.5),cut:.1,shade:6,tall:.75,engine:"bus",voice:"bus",perch:[0,null,-1.9],toys:{surf:[.46,null,.28,{long:1.2}],duck:[.36,null,-2.18],teddy:[0,.78,-3.18],horns:[0,1.36,-3.12],cat:[-.46,null,-1.36],sunnies:[0,1.8,-3.12,{size:1.05}],dog:[.4,null,2.42],flag:[-.92,2.54,-.6],pinwheel:[.92,2.54,-.6],balloons:[-.92,2.54,1.9],rockets:[1.36,.92,0],flowers:{y:1.06,side:[-.9,-.3,.3,.9,2.76],back:[[.02,1.14],[.44,1.14]],size:.9}}},{id:"bike",name:"A motorbike",mate:[0,1.12,.98],driver:[0,1,-.02],small:.92,legs:"ride",wheels:[[0,-1.42,.52,1,"wheelBike",1],[0,1.18,.52,1,"wheelBike",0]],cut:.52,shade:4.2,tall:0,engine:"bike",voice:"meep",bank:4.5,perch:[0,null,-1.5],toys:{surf:[.62,.98,.1,{roll:-1.5,size:.8}],duck:[0,1.32,-.8,{size:.5}],teddy:[0,1.36,1.47,{turn:Nd,size:.7}],horns:[0,1.44,-1.16,{size:.5}],cat:[-.45,1.58,.98,{size:.6}],sunnies:[0,1.28,-1.32,{size:.42}],dog:[0,1.16,-1.62,{size:.6}],flag:[.42,1.55,1.42],pinwheel:[-.56,1.4,-.68,{size:.7}],balloons:[-.42,1.55,.58],rockets:[.52,.8,.8,{size:.7}],flowers:{y:1.34,wave:0,side:[.75,1.23],back:[[-.27,1.34],[.27,1.34]],size:.75}}},{id:"tractor",name:"A tractor",mate:[-.36,.98,2.26],driver:[0,1.18,.52],small:.9,legs:"sit",wheels:[[-.72,-1.72,.52,.9,"wheel",1,"cream"],[.72,-1.72,.52,.9,"wheel",1,"cream"],[-.98,.62,.98,1.35,"wheel",0,"cream"],[.98,.62,.98,1.35,"wheel",0,"cream"]],cut:-.3,shade:5.2,tall:.2,engine:"tractor",voice:"putt",perch:[0,null,-1.5],toys:{surf:[.6,2.36,1.86,{tip:Nd/2,size:.85}],duck:[0,null,-1.88,{size:.9}],teddy:[0,1.06,-2.44,{size:.8}],horns:[0,1.62,-2.2,{size:.8}],cat:[-.08,null,-.86,{size:.85}],sunnies:[0,1.44,-2.42,{size:.72}],dog:[.42,null,2.42],flag:[.54,2.74,1.12],pinwheel:[-.54,2.74,1.12],balloons:[-.9,1.22,2.82],rockets:[.7,1.34,-.95,{size:.9}],flowers:{y:1.2,wave:0,side:[1.9,2.3,2.7],back:[[-.6,.92],[0,.92],[.6,.92]],size:.8}}},{id:"dumper",name:"A dump truck",mate:[-.38,2.1,1.1],driver:[.62,1.52,-1.35],small:.82,dim:!0,wheels:Uu(.94,-1.45,1.35,.8,1.35,"wheel","dumpYellow"),cut:-.55,shade:5.6,tall:.6,rims:[242,167,19],engine:"truck",voice:"airhorn",perch:[-.44,null,-1.6],toys:{surf:[.62,null,.8,{long:1}],duck:[.6,2.9,-1.36,{size:.9}],teddy:[0,1.1,-2.56],horns:[0,1.52,-2.36],cat:[-.46,null,-1.55],sunnies:[.6,2.42,-2.04,{size:.55}],dog:[-.36,null,2.02],flag:[1.16,2.68,-.7],pinwheel:[-1.16,2.68,-.7],balloons:[-1.16,2.66,2.4],rockets:[1.44,1.88,.7],flowers:{y:2.4,side:[-.22,.42,1.08,1.72],size:.95}}},{id:"digger",name:"An excavator",mate:[.4,1.86,1.05],driver:[-.5,1.02,-.42],small:.8,dim:!0,wheels:[],cut:.3,shade:5.6,tall:.45,engine:"truck",voice:"backing",perch:[-.5,null,-.6],toys:{surf:[0,2.09,1.5,{turn:Nd/2}],duck:[.44,null,-.12,{size:.65}],teddy:[-.5,1.24,-1.28,{size:.75}],horns:[-.5,2.5,-1,{size:.6}],cat:[-.5,null,-.62,{size:.9}],sunnies:[-.5,1.92,-1.2,{size:.46}],dog:[-.48,null,.68,{size:.9}],flag:[.92,2.04,.5],pinwheel:[-.92,2.04,.5],balloons:[-.92,2.04,1.55],rockets:[1.28,1.04,.9],flowers:{y:1.38,side:[.55,1,1.45],back:[[-.66,1.52],[-.16,1.62],[.8,1.56]],size:.95}}},{id:"hover",name:"A hovercraft",mate:[-.4,.82,.55],driver:[.42,.88,-.34],small:.9,legs:"sit",wheels:[],shade:5,tall:0,engine:"fan",voice:"whoosh",float:.1,slip:.35,bank:-.6,perch:[-.3,null,-1.5],toys:{surf:[-1.14,1.04,-.5],duck:[-.32,null,-1.5,{size:.7}],teddy:[0,.98,-2.46],horns:[0,1.08,-2.34],cat:[.48,null,.8],sunnies:[0,1.04,-2.46,{size:.8}],dog:[-.42,null,-.4],flag:[.98,.98,1.5],pinwheel:[.98,.98,-1.5],balloons:[-.98,.98,1.5],rockets:[1.46,.95,.4],flowers:{y:.86,wave:0,side:[-1.8,-.85,.2,1.3],back:[[-.5,.86],[0,.86],[.5,.86]],size:.9}}},{id:"ship",name:"A space ship",mate:[0,1.48,1.1],driver:[0,.92,-.55],small:.9,wheels:[],shade:5.2,tall:.3,engine:"ship",voice:"zap",float:.42,bank:2.2,perch:[0,null,-1.5],toys:{surf:[0,null,1.98,{turn:Nd/2}],duck:[-.92,null,.95,{size:.7}],teddy:[0,.95,-2.4,{size:.75}],horns:[0,1.3,-1.72,{size:.6}],cat:[0,null,-1.46,{size:.8}],sunnies:[0,1.1,-2.14,{size:.42}],dog:[0,null,.22,{size:.85}],flag:[.56,1.84,1.7],pinwheel:[.56,1.84,.66],balloons:[-.56,1.84,1.7],rockets:[1.52,.55,.9,{size:.8}],flowers:{y:.7,wave:0,side:[.55,1,1.45],back:[[0,1.24],[-.34,.95],[.34,.95],[0,.66]],size:.85}}},{id:"cow",name:"A cow",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"moo",walks:!0,perch:[0,null,1.1],toys:{surf:[.88,1.5,.25,{roll:-1.35,size:.8}],duck:[0,null,-1.44,{on:"head",size:.36}],teddy:[0,1.18,-1.12,{size:.8}],horns:[0,null,-.66,{on:"head",size:.6}],cat:[0,null,-.96,{on:"head",size:.5}],sunnies:[0,.76,-1.2,{on:"head",size:.44}],dog:[0,null,1.1,{size:.75}],flag:[.46,null,1,{size:.9}],pinwheel:[.42,null,-.66,{size:.8}],balloons:[-.46,null,1],rockets:[.98,1.3,.45,{size:.8}],flowers:{y:1.52,side:[-.62,.02,.46,.9],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"unicorn",name:"A unicorn",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"neigh",walks:!0,perch:[0,null,1],toys:{surf:[.8,1.52,.25,{roll:-1.35,size:.8}],duck:[0,null,-1.02,{on:"head",size:.34}],teddy:[0,1.22,-1.06,{size:.75}],horns:[0,1.3,-.52,{on:"head",size:.5}],cat:[0,null,-.34,{on:"head",size:.5}],sunnies:[0,1.04,-.78,{on:"head",size:.44}],dog:[0,null,1.04,{size:.7}],flag:[.4,null,.94,{size:.9}],pinwheel:[.36,null,-.6,{size:.8}],balloons:[-.4,null,.94],rockets:[.88,1.34,.4,{size:.8}],flowers:{y:1.56,side:[-.52,.08,.5,.9],back:[[-.25,1.5],[.25,1.5]],size:.8}}},{id:"camel",name:"A camel",mate:[0,2.12,1.02],driver:[0,1.8,-.72],small:.9,legs:"ride",wheels:[],shade:5,tall:.45,voice:"grumble",walks:!0,perch:[0,null,.2],toys:{surf:[.86,1.62,.2,{roll:-1.4,size:.8}],duck:[0,null,-1.56,{on:"head",size:.34}],teddy:[0,1.32,-1.14,{size:.7}],horns:[0,2.36,-1.04,{size:.55}],cat:[0,null,-1.04,{on:"head",size:.5}],sunnies:[0,1.17,-1.4,{on:"head",size:.38}],dog:[0,null,.16,{size:.8}],flag:[.42,2,1.36],pinwheel:[.42,1.98,-.92,{size:.8}],balloons:[-.42,2,1.36],rockets:[.98,1.36,.3,{size:.8}],flowers:{y:1.68,side:[-.7,-.05,.56,1.02],size:.85}}},{id:"dino",name:"A dinosaur",voice:"rumble",tall:1,walks:!0,toys:{surf:[.86,null,.5,{roll:-1.1}],duck:[0,null,-1.5,{on:"head",size:.7}],teddy:[0,2.35,-1.15],horns:[0,.8,-.35,{on:"head",size:.95}],cat:[0,null,-.45,{on:"head",size:.95}],sunnies:[0,.42,-.95,{on:"head",size:.95}],dog:[0,null,1.98],flag:[.62,null,1.5],pinwheel:[-.62,null,1.5],balloons:[-.3,null,2.5],rockets:[1.42,2.1,.7],flowers:{y:2.35,side:[-.4,.2,.8,1.4],back:[],size:1}}}],lc=n=>Jo.find(e=>e.id===n)||Jo[0];var fc=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],Ga=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],Xa=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],As={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},dc=Object.values(As).filter(n=>n.m).map(n=>n.m),uy=n=>Object.values(As).find(e=>e.m===n)||{},cc={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},qa={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},uc={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},pc=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(n=>({...n,wear:n.wear||{hat:n.id,top:n.id,legs:n.id}})),Em=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],cr=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),wm=n=>n[0]<<16|n[1]<<8|n[2],$w=(n,e)=>cr(n).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function Tm(n){for(let p in n)if(p.startsWith("hat")){let x=n[p];if(!x.lit){x.lit=!0;for(let v=3;v<x.col.length;v+=4)x.col[v]=Math.max(x.col[v],118),x.nrm[v]=Math.sign(x.nrm[v]||1)*Math.max(Math.abs(x.nrm[v]),34)}}let e={},t=new Map,i=p=>e[p]||(e[p]=Pt(n[p])),s={},r=56,o=.76,l=p=>Math.floor((p/o+1)*r/2),a=p=>{if(s[p])return s[p];let{pos:x,idx:v}=n[p],w=s[p]=new Float32Array(r*r).fill(9);for(let d=0;d<v.length;d+=3){let[h,b,_]=[v[d]*3,v[d+1]*3,v[d+2]*3],S=(y,f)=>Math.hypot(x[y]-x[f],x[y+2]-x[f+2]),T=Math.min(24,Math.ceil(Math.max(S(h,b),S(b,_),S(_,h))/(o/r)));for(let y=0;y<=T;y++)for(let f=0;f<=T-y;f++){let M=y/T,R=f/T,I=1-M-R,N=l(x[h]*I+x[b]*M+x[_]*R),q=l(x[h+2]*I+x[b+2]*M+x[_+2]*R);N>=0&&q>=0&&N<r&&q<r&&(w[q*r+N]=Math.min(w[q*r+N],x[h+1]*I+x[b+1]*M+x[_+1]*R))}}return w},u={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},g=(p,x)=>{let v=`${p}<${x}`;if(e[v])return e[v];let w=n[p.slice(0,-3)],d=w.pos.slice(),[h,b,_]=u[x],S=p==="hairBunHat"?1:p==="hairMohawkHat"?.56:b;for(let T=0;T<d.length;T+=3){let y=d[T+1],f=Math.hypot(d[T],d[T+2]);if(!(y<=h))if(f<S){let M=Math.min(1,_/f);d[T]*=M,d[T+2]*=M,d[T+1]=Math.min(y,h+.05)}else d[T+1]=h+.09*Math.tanh((y-h)/.09)}return e[v]=Pt({...w,pos:d})},m=(p,x)=>{if(u[x])return g(p,x);let v=`${p}<${x}`;if(e[v])return e[v];let w=a(x),d=n[p].pos.slice();for(let h=0;h<d.length;h+=3){let b=l(d[h]*1.015),_=l(d[h+2]*1.015);if(b<0||_<0||b>=r||_>=r)continue;let S=9;for(let T=-1;T<2;T++)for(let y=-1;y<2;y++)b+T>=0&&_+y>=0&&b+T<r&&_+y<r&&(S=Math.min(S,w[(_+y)*r+b+T]));d[h+1]=Math.min(d[h+1],S-.012)}return e[v]=Pt({...n[p],pos:d})};return{get(p,x,v){let w=x?Object.keys(x):[];if(!w.length)return i(p);let d=p+JSON.stringify(x)+(v||""),h=t.get(d);if(h)return h;let b=v?m(p,v):i(p),_=new Map(w.map(T=>[wm(cr(rr[T])),x[T]])),S=new Uint8Array(n[u[v]?p.slice(0,-3):p].col);for(let T=0;T<S.length;T+=4){let y=_.get(S[T]<<16|S[T+1]<<8|S[T+2]);y&&(S[T]=y[0],S[T+1]=y[1],S[T+2]=y[2])}return h=new Mi,h.setAttribute("position",b.attributes.position),h.setAttribute("nrm",b.attributes.nrm),h.setAttribute("col",new Xn(S,4,!0)),h.setIndex(b.index),h.boundingSphere=b.boundingSphere,t.set(d,h),h}}}var Fu=(n,e)=>{let t={};for(let i in n.paint||{})t[i]=cr(rr[n.paint[i]]);if(e)for(let i in n.dye||{})t[i]=$w(e,n.dye[i]);return t},Ud=(n,e)=>{let t=As[e.hat];return t&&t.m?n.get(t.m,Fu(t,Xa[e.dye])):null},Jw=(n,e,t)=>{let i=Fu(n,e),s=(...o)=>{for(let l of o)if(i[l])return i[l]},r=s("navy","dino","skirt","robe")||cr(rr[n.m==="legsPaws"?"dino":n.m==="legsSkirt"?"skirt":n.m==="legsRobe"?"robe":"navy"]);return{navy:r,cuff:n.bare?t:r,boot:s("boot")||(n.m==="legsPaws"?r:cr(rr[n.m==="legsSkirt"?"shoe":"boot"]))}};function Ou(n,e,{seated:t=!1}={}){let i=new _t,s=new _t,r=new _t,o=new _t,l=h=>{let b=new ft(n.get("face"),e);return b.frustumCulled=!1,h.add(b),b},a=l(i);i.add(s);let u=l(s);s.add(r,o),r.position.y=.98;let g=l(r),m=l(r),p=l(r),x=l(o),v=[-1,1].map(h=>{let b=l(s);return b.position.set(h*.27,.9,0),b});a.visible=!t,m.scale.set(1.015,1,1.015);let w=null,d={astride(h){w=h,a.visible=!t||!!h},root:i,chest:s,head:r,legs:a,arms:v,back:o,hat:p,look:null,kind:null,wear(h,b){d.look=h;let _=qa[h.top]||qa.tee,S=uc[h.legs]||uc.pants,T=Xa[h.dye],y=Fu(_,T),f=cr(fc[h.skin]);u.geometry=n.get(_.m,y),a.geometry=w?n.get(w==="sit"?"legsSit":"legsRide",Jw(S,T,f)):n.get(S.m,S.bare?{...Fu(S,T),skin:f}:Fu(S,T));let[M,R]=_.arm,I=N=>y[N]||cr(rr[N]);v.forEach(N=>{N.geometry=n.get("arm",{shirt:I(M),skin:R?I(R):f})}),g.geometry=n.get("face",{skin:f,cheek:f.map((N,q)=>Math.round(N*[.98,.76,.83][q]))}),d.kind=_.back||null,x.visible=!!_.back&&!t,x.visible&&(x.geometry=n.get("back"+_.back[0].toUpperCase()+_.back.slice(1),_.back==="cape"?{}:y),o.position.set(...Dx[_.back])),d.setHat(b?null:Ud(n,h),(As[h.hat]||{}).over,(As[h.hat]||{}).m)},air(h,b){if(!p.visible)return;let _=h>.02;if(p.position.y=.66*h+(_?.025*Math.sin(b*3)*h:0),p.rotation.set(.1*h,0,.1*h*Math.sin(b*2.1)),_===d.up)return;d.up=_;let S=cc[d.look.hair],T=_?null:(As[d.look.hat]||{}).over;m.visible=!!S&&T!=="all",m.visible&&(m.geometry=n.get(T==="top"?S+"Hat":S,{hair:cr(Ga[d.look.tint])},T==="top"&&As[d.look.hat].m))},setHat(h,b,_){d.up=!1,p.visible=!!h,h&&(p.geometry=h);let S=cc[d.look.hair],T=h?b:null;if(m.visible=!!S&&T!=="all",m.visible&&(m.geometry=n.get(T==="top"?S+"Hat":S,{hair:cr(Ga[d.look.tint])},T==="top"&&_)),t&&h&&d.open)p.scale.y=1,p.position.y=0;else if(t&&h){let y=h.boundingBox||(h.computeBoundingBox(),h.boundingBox),f=y.max.y>.76?.31/(y.max.y-.45):1;p.scale.y=f,p.position.y=.45*(1-f)}},sway(h,b){x.visible&&(d.kind==="cape"?o.rotation.set(-.02-b*.022-.05*Math.sin(h*9),0,.03*Math.sin(h*5)):d.kind!=="pack"?o.rotation.set(.05*Math.sin(h*7),.28*Math.sin(h*5),0):o.rotation.set(0,0,0))}};return d}var Xs=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(n=>({id:n})),Ya=100,ku=20,Tr=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function hc(n,e,t,i,s=n.get(t)){let r=wm(cr(rr[i])),o=e[t].col,l=[],a=[],u=s.index.array;for(let g=0;g<u.length;g+=3){let m=u[g]*4;(wm([o[m],o[m+1],o[m+2]])===r?l:a).push(u[g],u[g+1],u[g+2])}return[l,a].map(g=>{let m=new Mi;for(let p of["position","nrm","col"])m.setAttribute(p,s.attributes[p]);return m.setIndex(g),m})}function hy(n,e){let[t,i]=hc(n,e,"uteFront","teal"),[s,r]=hc(n,e,"uteBack","tray");return{panels:t,front:i,tray:s,back:r}}function fy(){let n=["teal","tray"].map(t=>{let i=lt({lump:.45,freq:.36,paint:!0});return i.userData.own=cr(rr[t]).map(s=>s/255),i}),e=t=>{let i=Tr.find(r=>r.id===t)||Tr[0],s=cr(i.c).map(r=>r/255);n.forEach((r,o)=>{let l=o===1&&!i.kind,a=l?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((u,g)=>(u/r.userData.own[g])**2)),r.uniforms.uKind.value=l?0:i.kind||0})};return e("teal"),{mats:n,set:e}}var dy="outback-treasure-hunt",py=()=>4+Math.floor(Math.random()*3),Am=()=>11+Math.floor(Math.random()*2),mt={coins:0,owned:[],looks:Em.map(n=>({...n})),ute:"teal",dry:4,mist:Am(),snow:3,car:"ute",won:[],toys:[],bare:1,found:0,place:0,robot:0},wo=(n,e)=>Number.isInteger(n)&&n>=0&&n<e?n:0,Zw=(n,e)=>{n=n&&typeof n=="object"?n:{};let t=(i,s)=>Object.prototype.hasOwnProperty.call(s,n[i])?n[i]:e[i];return{hat:t("hat",As),hair:t("hair",cc),top:t("top",qa),legs:t("legs",uc),skin:wo(n.skin,fc.length),tint:wo(n.tint,Ga.length),dye:n.dye===void 0?e.dye:wo(n.dye,Xa.length)}};try{let n=JSON.parse(localStorage.getItem(dy));if(n&&typeof n=="object"){mt.coins=Number.isInteger(n.coins)&&n.coins>=0?Math.min(n.coins,Ya):0;let e=[...pc,...Tr].filter(i=>i.price).map(i=>i.id);mt.owned=Array.isArray(n.owned)?e.filter(i=>n.owned.includes(i)):[],mt.found=wo(n.found,4),mt.place=wo(n.place,mt.found+1),mt.robot=wo(n.robot,3),n.dry!==void 0&&(mt.dry=wo(n.dry,6)),Number.isInteger(n.mist)&&(mt.mist=wo(n.mist,13)),Number.isInteger(n.snow)&&(mt.snow=wo(n.snow,7)),Jo.some(i=>i.id===n.car)&&(mt.car=n.car);let t=i=>Array.isArray(i)?Xs.map(s=>s.id).filter(s=>i.includes(s)):[];mt.won=t(n.won),mt.toys=n.bare===1?t(n.toys).filter(i=>mt.won.includes(i)):[],mt.looks=Em.map((i,s)=>Zw(Array.isArray(n.looks)?n.looks[s]:null,i)),Tr.some(i=>i.id===n.ute&&(!i.price||mt.owned.includes(i.id)))&&(mt.ute=n.ute)}}catch{}var Fd=0,$a=()=>{clearTimeout(Fd),Fd=0;try{localStorage.setItem(dy,JSON.stringify(mt))}catch{}},Zr=()=>{Fd||(Fd=setTimeout($a,1500))};addEventListener("pagehide",$a);document.addEventListener("visibilitychange",()=>{document.hidden&&$a()});var To={};Fv(To,{ah:()=>Om,baa:()=>Ys,beep:()=>Vm,boing:()=>hs,buzz:()=>yc,chomp:()=>Bd,choo:()=>km,chug:()=>Um,clap:()=>Gu,click:()=>hr,clop:()=>Xm,cow:()=>bc,crack:()=>eE,creak:()=>Qa,ding:()=>mc,drop:()=>Nm,drum:()=>Lm,giggle:()=>fr,gulp:()=>Ko,gust:()=>$d,hooray:()=>Kr,hop:()=>nl,horn:()=>qu,moo:()=>zu,motor:()=>kd,munch:()=>Hd,nibble:()=>Qw,oops:()=>jr,pat:()=>tE,patter:()=>nE,pay:()=>Bu,pop:()=>vc,present:()=>Hu,rain:()=>gc,ratchet:()=>Hm,saw:()=>Vd,scatter:()=>Im,shears:()=>qm,shutter:()=>Ym,skate:()=>Gm,skid:()=>Fm,sleep:()=>Rm,snore:()=>Gd,sparkle:()=>el,splash:()=>xc,squeak:()=>jw,squelch:()=>ja,step:()=>Pm,stomp:()=>Wm,stretch:()=>zm,swipe:()=>Eo,swoosh:()=>qd,thud:()=>Hi,thunder:()=>Cm,toot:()=>Wd,toss:()=>Vu,unfold:()=>Yd,voice:()=>Jd,wake:()=>Ar,whee:()=>tl,whistle:()=>Bm,wind:()=>_c,wink:()=>Xd,yum:()=>Wu,zoom:()=>Dm});var Vt,ur,Ka;function Ar(){if(Vt){Vt.state==="suspended"&&Vt.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Vt=new n,ur=Vt.createGain(),ur.gain.value=.5,ur.connect(Vt.destination);let e=Vt.createOscillator(),t=Vt.createOscillator(),i=Vt.createBiquadFilter(),s=Vt.createGain(),r=Vt.createOscillator(),o=Vt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,i.type="lowpass",i.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(i),t.connect(i),i.connect(s),s.connect(ur),e.start(),t.start(),r.start(),Ka={o1:e,o2:t,g:s,putt:r,pg:o,f:i}}var my={ute:[50,16,260,12,.075,.025],car:[62,20,230,19,.06,.012],bus:[38,9,210,9,.09,.03],truck:[33,8,240,8,.095,.034],tractor:[44,7,330,6.2,.08,.052],bike:[74,40,420,21,.055,.026],fan:[118,26,520,33,.04,.016],ship:[146,60,620,5,.03,.012]};function kd(n,e,t="ute"){if(!Vt)return;let i=Vt.currentTime,[s,r,o,l,a,u]=my[t]||my.ute;Ka.g.gain.setTargetAtTime(n?a:0,i,.2),Ka.pg.gain.setTargetAtTime(n?u:0,i,.2),Ka.f.frequency.setTargetAtTime(o,i,.2),Ka.o1.frequency.setTargetAtTime(s+e*r,i,.12),Ka.o2.frequency.setTargetAtTime((s+e*r)*2,i,.12),Ka.putt.frequency.setTargetAtTime(l*(1+e*.42),i,.12)}function it(n,e,t,i,s="sine",r=1){if(!Vt)return;let o=Vt.currentTime+e,l=Vt.createOscillator(),a=Vt.createGain();l.type=s,l.frequency.setValueAtTime(n,o),r!==1&&l.frequency.exponentialRampToValueAtTime(n*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(i,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(a),a.connect(ur),l.start(o),l.stop(o+t+.02)}var Kw=[523,587,659,784,880,1047,1175,1319,1568,1760],mc=n=>{let e=Kw[n%10];it(e,0,.12,.3,"triangle"),it(e*1.5,.07,.35,.28,"triangle"),it(e*3,.07,.25,.06)},Eo=()=>it(260,0,.12,.16,"sine",2.2),Hi=()=>it(150,0,.12,.2,"sine",.6),hr=()=>{it(420,0,.09,.3,"triangle",1.5),it(840,.06,.16,.2,"triangle")},Kr=()=>[523,659,784,1047,784,1047,1319].forEach((n,e)=>{it(n,.18+e*.1,e===6?.6:.16,.24,"triangle"),it(n/2,.18+e*.1,.16,.12,"square")}),Rm=n=>{Vt&&(n?Vt.suspend():Vt.resume())},Od,Ja,zd=()=>{if(!Od){Od=Vt.createBuffer(1,Vt.sampleRate,Vt.sampleRate);let e=Od.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let n=Vt.createBufferSource();return n.buffer=Od,n.loop=!0,n};function gc(n){if(!Vt||!Ja&&n<.01)return;if(!Ja){let i=zd(),s=Vt.createBiquadFilter(),r=Vt.createBiquadFilter(),o=Vt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,i.connect(r),r.connect(s),s.connect(o),o.connect(ur),i.start(),Ja={g:o,v:0}}if(Math.abs(n-Ja.v)<.02&&(n>0||Ja.v===0))return;Ja.v=n;let e=Ja.g.gain,t=Vt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(n*.055,t,.4),n>0&&e.setTargetAtTime(n*.016,t+4,2.5)}function Cm(n=1){if(!Vt)return;let e=Vt.currentTime,t=zd(),i=Vt.createBiquadFilter(),s=Vt.createGain();t.playbackRate.value=.5,i.type="lowpass",i.frequency.setValueAtTime(260,e),i.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*n),e+r)),t.connect(i),i.connect(s),s.connect(ur),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Cn(n,e,t,i,s,r=1){if(!Vt)return;let o=Vt.currentTime+n,l=zd(),a=Vt.createBiquadFilter(),u=Vt.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(s,o+e),u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(t,o+.015),u.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(a),a.connect(u),u.connect(ur),l.start(o,Math.random()*.5),l.stop(o+e+.02)}var xc=()=>{Cn(0,.7,.5,1800,500,.7),Cn(.08,.5,.25,3500,1200,.8)},zu=()=>{it(150,0,.55,.3,"sawtooth",.7),it(226,.02,.5,.14,"triangle",.7)},Bd=()=>{Cn(0,.12,.7,900,300,2),it(120,0,.14,.4,"triangle",.5),Cn(.14,.08,.4,700,300,2)},Hd=()=>{for(let n=0;n<4;n++)Cn(.45+n*.32,.12,.35,650,350,2)},Vd=()=>{for(let n=0;n<6;n++)Cn(n*.07,.07,.35,n%2?2600:1700,n%2?1800:2600,5)},ja=()=>{Cn(0,.25,.4,400,1500,3),it(180,.02,.2,.35,"sine",2.6),it(520,.2,.12,.25,"triangle",1.5)},jr=()=>{it(440,0,.16,.22,"triangle",.8),it(330,.15,.3,.22,"triangle",.7)},Im=n=>{for(let e=0;e<n;e++)it(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},Bu=n=>{for(let e=0;e<n;e++)it(1100-e*60,e*.11,.12,.2,"triangle");it(1320,n*.11+.05,.4,.25,"triangle"),it(1980,n*.11+.05,.35,.12)},Qa=()=>{it(190,0,.6,.12,"sawtooth",1.7),Cn(0,.5,.12,500,900,6)},el=()=>[1047,1319,1568,2093,2637,3136].forEach((n,e)=>it(n,.35+e*.07,.5,.13)),tl=()=>{it(300,0,1.1,.25,"triangle",4),it(303,0,1.1,.15,"sine",4)},Pm=n=>{it(n?74:86,0,.13,.42,"sine",.55),Cn(0,.06,.1,420,200,1)},Lm=()=>{for(let n=0;n<11;n++)it(170+n*9,n*.085,.07,.1+n*.018,"triangle",.7)},Hu=()=>{Cn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((n,e)=>it(n,.04+e*.055,.5,.15,"triangle"))},Zo;function yc(n){if(!(!Vt||!Zo&&n<.02)){if(!Zo){let e=Vt.createOscillator(),t=Vt.createOscillator(),i=Vt.createGain(),s=Vt.createBiquadFilter(),r=Vt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,i.gain.value=9,t.connect(i),i.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(ur),e.start(),t.start(),Zo={o:e,g:r,v:0}}Math.abs(n-Zo.v)<.015&&(n>0||Zo.v===0)||(Zo.v=n,Zo.g.gain.setTargetAtTime(n*.075,Vt.currentTime,.08),Zo.o.frequency.setTargetAtTime(118+n*52,Vt.currentTime,.1))}}var Dm=()=>{it(190,0,.5,.16,"sawtooth",1.9),it(196,.02,.5,.12,"triangle",1.9)},fr=()=>[620,740,660,800,700,900].forEach((n,e)=>it(n,.18+e*.075,.09,.14,"triangle",1.25)),Ko=()=>{it(120,0,.4,.26,"sawtooth",1.8),it(300,.3,.22,.2,"triangle",.6),it(180,.46,.25,.22,"triangle",1.7)},Nm=()=>it(900,0,.75,.2,"triangle",.3),Um=n=>{it(n%2?74:66,0,.09,.2,"square",.7),Cn(0,.05,.1,500,260,1.5)},Wd=()=>{it(440,0,.12,.2,"square"),it(554,0,.12,.14,"square"),it(440,.18,.28,.2,"square"),it(554,.18,.28,.14,"square")},nl=()=>it(330,0,.22,.24,"triangle",2.1),vc=()=>{Cn(0,.07,.6,1600,500,1),it(700,0,.09,.3,"triangle",.4)},Vu=()=>{it(380,0,.35,.2,"sine",1.9),Cn(0,.2,.12,900,2200,1)},Wu=()=>{Hd(),it(294,.5,.28,.22,"triangle",1.25),it(392,.85,.5,.24,"triangle",.85)},Fm=()=>{Cn(0,.9,.35,1500,420,1.6),it(250,0,.6,.12,"sawtooth",.6)},hs=()=>{it(210,0,.32,.3,"triangle",2.4),it(330,.16,.22,.2,"sine",1.7)},Gd=(n,e)=>{if(n){Cn(0,2.5,.2*e,130,240,2.5);for(let t=0;t<12;t++)it(50+t*1.2,.15+t*.17,.15,.15*e,"sawtooth",.85)}else Cn(0,1.7,.14*e,640,230,1.2),it(420,.1,1.2,.025*e,"sine",.6)},Om=n=>{Cn(0,.5+.1*n,.1+.07*n,380+90*n,800+260*n,2.2),it(130+26*n,0,.45+.1*n,.07+.035*n,"sawtooth",1.45)},km=()=>{Cn(0,.1,.45,2600,3800,1.5),Cn(.1,1.5,.75,1500,210,.7),it(210,.1,.55,.3,"sawtooth",.4),it(105,.12,.7,.3,"triangle",.45)},qd=n=>Cn(0,.45,.34*n,300,1500,1.1),Gu=()=>{Cn(0,.07,.7,1500,900,.9),it(520,.05,.12,.2,"triangle",1.6)},zm=()=>{it(150,0,.7,.13,"sawtooth",1.9),it(230,.55,.3,.16,"triangle",1.5)},Xd=()=>{it(880,0,.12,.2,"triangle",1.3),it(1320,.11,.4,.22,"triangle")};function Ys(n=1,e=1,t=0){if(!Vt)return;let i=Vt.currentTime+t,s=.5+.35/n*.5,r=Vt.createOscillator(),o=Vt.createBiquadFilter(),l=Vt.createGain(),a=Vt.createOscillator(),u=Vt.createGain(),g=Vt.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*n,i),r.frequency.linearRampToValueAtTime(385*n,i+.09),r.frequency.linearRampToValueAtTime(290*n,i+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(n),a.frequency.value=8.5*Math.sqrt(n),u.gain.value=.42,g.gain.value=.58,a.connect(u),u.connect(g.gain),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(.42*e,i+.05),l.gain.setValueAtTime(.42*e,i+s*.6),l.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o),o.connect(g),g.connect(l),l.connect(ur),r.start(i),a.start(i),r.stop(i+s+.03),a.stop(i+s+.03)}var Bm=()=>{it(1500,0,.16,.2,"sine",1.5),it(2250,.17,.12,.16,"sine",.72),it(1500,.32,.34,.22,"sine",1.75)},Hm=(n=0)=>{Cn(0,.05,.5,2600,1300,3),it(300+n*34,0,.09,.26,"triangle",.8),it(620+n*60,.05,.08,.12,"square",.9)},Yd=n=>{(n?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,i)=>{it(t,i*.13,.15,.16,"square",n?1.25:.8),it(t/2,i*.13,.16,.24,"triangle",n?1.3:.75),Cn(i*.13,.08,.35,n?500+i*260:1800-i*220,n?1400+i*300:700,2)})},Vm=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([n,e],t)=>it(n,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),Wm=()=>{it(92,0,.32,.6,"sine",.45),Cn(0,.16,.4,420,120,1)},Gm=n=>Cn(0,.34,.13,n?900:1050,n?1700:1500,1.2),qu=()=>{for(let n of[0,.24])it(392,n,.17,.14,"square"),it(494,n,.17,.12,"square")},qm=()=>{for(let n=0;n<9;n++)Cn(n*.1,.05,.2,3200,5200,4),Cn(n*.1+.05,.04,.16,5200,3e3,4)},$d=(n,e)=>{Cn(0,e,.34*n,260,900,1.4),Cn(e*.3,e,.26*n,700,240,1.2)},Za;function _c(n){if(!(!Vt||!Za&&n<.01)){if(!Za){let e=zd(),t=Vt.createBiquadFilter(),i=Vt.createGain(),s=Vt.createOscillator(),r=Vt.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),i.gain.value=0,e.connect(t),t.connect(i),i.connect(ur),e.start(),s.start(),Za={g:i,v:0}}Math.abs(n-Za.v)<.03&&(n>0||Za.v===0)||(Za.v=n,Za.g.gain.setTargetAtTime(n*.1,Vt.currentTime,.4))}}function bc(n=1,e=1){if(!Vt)return;let t=Vt.currentTime,i=1.25,s=Vt.createOscillator(),r=Vt.createBiquadFilter(),o=Vt.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*n,t),s.frequency.linearRampToValueAtTime(172*n,t+.35),s.frequency.linearRampToValueAtTime(140*n,t+i),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+i*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(r),r.connect(o),o.connect(ur),s.start(t),s.stop(t+i+.05)}var jw=(n=0)=>{let e=[620,760,560,880][n%4];it(e,0,.11,.17,"triangle",1.7),it(e*1.55,.09,.16,.15,"triangle",n%4===2?1.35:.72),it(e*.5,0,.13,.08,"sawtooth",1.5)},Qw=()=>{it(300,0,.09,.2,"sine",1.9),it(190,.08,.1,.2,"sine",.6)},eE=()=>{Cn(0,.05,.6,2600,1500,3),Cn(.07,.05,.5,3e3,1700,3),Cn(.13,.16,.6,2200,700,1.4)},tE=()=>{it(210,0,.09,.2,"sine",.6)},nE=n=>{it(n?250:285,0,.045,.05,"sine",.6)},Xm=n=>{it(n?330:392,0,.05,.16,"triangle",.6),Cn(0,.035,.12,900,500,2)},gy={toot(){for(let n of[0,.22])it(349,n,.16,.15,"square"),it(440,n,.16,.11,"square")},beep(){for(let n of[0,.13,.26])it(587,n,.08,.13,"square"),it(740,n,.08,.1,"square")},posh(){[784,988,1175,1568].forEach((n,e)=>{it(n,e*.15,.9,.16,"triangle"),it(n*2.76,e*.15,.5,.03),it(n/2,e*.15,.5,.08)})},bus(){Cn(0,.55,.34,5200,2400,.8);for(let n of[233,294])it(n,.34,.42,.14,"square")},meep(){for(let n of[0,.15])it(880,n,.09,.12,"square"),it(1109,n,.09,.06,"square")},putt(){for(let n=0;n<7;n++)it(88,n*.1,.08,.34,"sawtooth",.6),Cn(n*.1,.05,.22,700,200,1);it(262,.72,.3,.14,"square"),it(330,.72,.3,.1,"square")},airhorn(){for(let n of[139,175,208])it(n,0,.32,.15,"sawtooth"),it(n,.36,.7,.15,"sawtooth")},backing(){for(let n of[0,.42,.84])it(1245,n,.22,.09,"square");Cn(0,1.1,.1,240,520,2)},whoosh(){Cn(0,1.1,.42,300,2100,.9),it(120,0,.9,.12,"sawtooth",2.1)},zap(){it(220,0,.55,.13,"sawtooth",5.2),it(1760,.16,.5,.1,"triangle",.28),[1319,1568,2093,2637].forEach((n,e)=>it(n,.5+e*.07,.16,.09,"triangle"))},moo(){bc(.95,1.1)},neigh(){for(let n=0;n<9;n++)it(980-n*62+n%2*90,n*.075,.1,.11,"sawtooth",.86);Cn(.62,.35,.2,900,420,1.2),[1568,1976,2349,3136].forEach((n,e)=>it(n,.25+e*.09,.3,.06,"triangle"))},grumble(){for(let n=0;n<13;n++)it(96+26*Math.sin(n*.55),n*.075,.085,.24,"sawtooth",n%2?.8:1.15);it(210,.2,.7,.1,"triangle",.55)},rumble(){zu()}},Jd=n=>(gy[n]||gy.toot)(),Ym=()=>{for(let n=0;n<9;n++)Cn(n*.055,.05,.2,1500+n*130,700,2.2),it(150+n*14,n*.055,.04,.09,"square");it(420,.52,.12,.14,"triangle",1.5)};var{min:iE,max:$s,abs:Qr,sin:$n,cos:$m,exp:Zm,floor:xy,atan2:sE,PI:fs}=Math,eo=(n,e,t)=>n<e?e:n>t?t:n,Sc=(n,e,t)=>n+(e-n)*t,Jm=(n,e)=>1-Zm(-n*e),jo=n=>(n=eo(n,0,1),n*n*(3-2*n)),il=(n=0,e=0,t=0)=>new fe(n,e,t);function yy({scene:n,M:e,blob:t,G:i,act:s,X:r,Z:o,seen:l,camera:a,next:u,onward:g,met:m}){let p=new _t;n.add(p);let x=lt({lump:.55,freq:.45,round:!0}),v=lt({lump:.4,freq:.6,round:!0}),w=(ze,be,Ke)=>{let Qe=new ft(ze,be);return Qe.frustumCulled=!1,Ke.add(Qe),Qe},d=new hi(1,1);d.rotateX(-fs/2);let h=ze=>{let be=w(d,Vn(t,ze),p);return be.renderOrder=-3,be.position.y=.07,be},b=1.3,_=4.5,S=new _t;S.rotation.order="YXZ",S.scale.setScalar(b),p.add(S),w(Pt(e.beeBody),x,S);let T=Pt(e.beeWing),y=[0,1].map(ze=>{let be=w(T,v,S);return be.position.set(ze?-.42:.42,.74,0),be}),f=h(.95),M=il(),R=il(),I=il(),N=il(),q=il(),U=null;function V(ze,be){let Ke=i.mode==="title",Qe=Ke?za[0]:u(za,30);if(S.visible=f.visible=!!Qe&&(Ke||Qr(Qe.at-i.run)<l()),!S.visible)return U=null,0;(!U||U.b!==Qe)&&(U={b:Qe,lock:null,how:null,t:0,said:!1},M.set(r(Qe.at)+Qe.side*7,5,o(Qe.at+1))),I.copy(M);let Lt=Qe.side,Nt=Qe.at-i.run,c=(Nt-_)/$s(i.speed,4),Ht=3.5,We=fs,Ut=0,re=0;if(Ke)N.set(.64+.03*$n(be*.7),.36+.05*$n(be*1.9),.5).unproject(a).sub(a.position).normalize().multiplyScalar(17).add(a.position),N.distanceTo(M)>8&&M.copy(N),Ht=7,We=sE(M.x-a.position.x,M.z-a.position.z)+.35*$n(be*.8),Ut=.14*$n(be*2.6);else if(U.how){let he=U.t+=ze;if(U.how==="fed"&&he<2.6){let pe=he-U.wait,Le=$s(i.run+9,Qe.at-14);N.set(r(Le)+Lt*3.2+(pe>0?1.7*$n(pe*5.2):0),4.4+(pe>0?1.4*(1-$m(pe*5.2)):0),o(Le)),Ht=pe>0?9:6,Ut=pe>0?.4*$n(pe*11):0}else if(U.how==="hit"&&he<1.9){let pe=jo(he/.7),Le=i.run+_+.2+8.3*pe;N.set(r(Le)+Sc(U.lock,i.o*.4+3.4*$n(he*4.4),pe),2+2.8*jo(he/.45)+.6*pe*$n(he*8),o(Le+1.5*pe*$m(he*4.4))),Ht=60,Ut=.55*$n(he*4.4+1.5)}else if(U.how==="miss"&&he<.8){let pe=U.lock-i.o;N.set(r(Qe.at)+U.lock+(pe<0?-1:1)*$s(0,2.75-Qr(pe)),1.15,o(Qe.at)),Ht=14,We=fs+he*9,Ut=.4*$n(he*20)}else N.set(r($s(Qe.at,i.run+16))+Lt*26,15,o($s(Qe.at,i.run+16))),Ht=1.7,We=Lt>0?-fs/2:fs/2}else if(i.tall||!g()||m.has(Qe)){U.lock=null,U.said=!1;let he=jo((26-Nt)/14);N.set(r(Qe.at)+Lt*Sc(6.6,4.6,he)+.6*$n(be*3),5+.5*he+.4*$n(be*2.3),o(Qe.at+1)),Ut=.3*he*$n(be*7)}else if(c>2.5)N.set(r(Qe.at)+Lt*(6.4+.9*$n(be*.9)),5+.45*$n(be*2),o(Qe.at+1));else if(c>.95){U.said||(U.said=!0,Dm());let he=jo((2.5-c)/.9);N.set(r(Qe.at)+Sc(Lt*6.4,i.o*.7+Lt*1.6,he),5.2+1.7*he+.25*$n(be*9),o(Qe.at+1)),Ht=5,Ut=.28*he*$n(be*13),re=-.25*he}else{U.lock===null&&(U.lock=eo(i.o+i.vo*.12,-6.5,6.5),q.copy(M),q.z-=o(Qe.at));let he=eo((.95-c)/.95,0,1),pe=he*he*(2.2-1.2*he);if(N.set(Sc(q.x,r(Qe.at)+U.lock,jo(he*1.15)),Sc(q.y,2,pe),o(Qe.at)+Sc(q.z,0,he)),Ht=60,re=-.75*$n(iE(1,he*1.2)*fs),Nt<_+.1){let Le=Qr(i.o-U.lock)<2.3?"hit":"miss";m.add(Qe),U.how=Le,U.t=0,Le==="hit"?(s.spill(),s.hop(3),i.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(N.set(r(Qe.at)+U.lock,.3,o(Qe.at)),7),Hi(),s.count("beemiss")),N.copy(M)}}M.lerp(N,Jm(Ht,ze));let Me=eo((M.x-I.x)/$s(ze,.001)*.05,-.6,.6);S.position.copy(M);let we=(We-S.rotation.y)%(2*fs);we>fs&&(we-=2*fs),we<-fs&&(we+=2*fs);let Se=Jm(8,ze);S.rotation.y+=we*Se,S.rotation.z+=(Ut+Me-S.rotation.z)*Se,S.rotation.x+=(re-S.rotation.x)*Se;let L=.3+.62*$n(be*47);y[0].rotation.z=L,y[1].rotation.z=fs-L;let C=M.y/Rn[1],O=eo(4.4-M.y*.3,1.6,3.8);return f.position.x=M.x-Rn[0]*C*.5,f.position.z=M.z-Rn[2]*C*.5,f.scale.set(O,1,O),Ke?0:eo(1.15-Qr(Nt)/34,0,1)*(U.lock!==null&&!U.how?1.4:1)}let z=8,H=1.16,A=1.12,G=new _t;p.add(G);let B=["#f58cc2","#a67be2","#5ea9ee"].map(ze=>Pt(qs(e.grubSeg,"grub",ze))),D=w(Pt(qs(e.grubHead,"grub","#f58cc2")),v,G),Z=(ze,be,Ke)=>{let Qe=new Fi(ze,be,Ke);return Qe.frustumCulled=!1,G.add(Qe),Qe};D.rotation.order="YXZ";let ce=B.map(ze=>Z(ze,v,3)),K=Z(d,Vn(t,.8),z+1),X=Array.from({length:z+1},(ze,be)=>({row:be?ce[be%3]:null,at:xy((be-1)/3),sq:0,v:0,x:0,y:0})),de=new wn,ge=new jn,Re=il(),k=il(0,1,0);K.renderOrder=-3,ce.forEach((ze,be)=>{ze.count=X.filter(Ke=>Ke.row===ze).length});let ne=null,ue=.7;function le(ze,be){let Ke=i.mode==="title",Qe=Ke?null:u(bo,24);if(G.visible=!!Qe&&Qr(Qe.at-i.run)<l(),!G.visible){ne=null;return}if(!ne||ne.g!==Qe){ne={g:Qe,o:-8.5,over:null,t:0,shy:0,f:i.f};for(let O of X)O.sq=O.v=0}let Lt=Qe.dir,Nt=(i.run-Qe.at)*i.f,c=-Nt/$s(i.speed,4);ne.f!==i.f&&!(i.turn>0)&&(ne.f=i.f,Qr(Nt)>5&&(ne.over=null,ne.t=0));let Ht=bo.indexOf(Qe),We=0;i.f<0?We=Nt>8||ne.o>ue+.4?1.6:0:Nt<-9?We=eo((ue-ne.o)/$s(c-.7,.15),0,2.4):Nt>8&&(We=1.6),ne.o+=We*ze,ne.over===null&&Nt>-4.6&&(ne.over=!i.tall&&Lt*i.o<ne.o+2&&Lt*i.o>ne.o-11,ne.over||s.count("dodge")),ne.over&&ne.t===0?Nt<-2.2?(i.y=$s(i.y,.75*jo((Nt+4.6)/2.4)),i.vy=0,i.nose=.42):(ne.t=.001,i.y=$s(i.y,.75),i.vy=6.6,i.nose=0,s.party(1.1),hs(),fr(),s.count("bounce")):ne.t>0&&(ne.t+=ze);let Ut=ne.over===!1&&Nt>-8&&Nt<5?$s(0,ne.o+2.1-Lt*i.o):0;ne.shy+=(Ut-ne.shy)*Jm(14,ze);let re=be*5.2,Me=eo(We,0,1),we=ne.t>0?Zm(-ne.t*1.6):0,Se=o(Qe.at),L=r(Qe.at);X.forEach((O,he)=>{let pe=ne.o-ne.shy*Zm(-he*.5)-(he?1.36+(he-1)*H:0)-.1*$n(re-he*.8)*Me,Le=L+Lt*pe,nt=ne.over&&Nt>-3.4&&Nt<2.8&&Qr(Lt*pe-i.o)<1.7?.42*jo((Nt+3.4)/1.6):0;O.v+=((nt-O.sq)*260-O.v*11)*ze,O.sq+=O.v*ze;let ye=eo(O.sq,-.25,.5),Ae=Se+.45*$n(he*.75+.6)*(he?1:0),ot=.16*$s(0,$n(re-he*.8))*Me+we*.3*Qr($n(ne.t*13-he*.7));O.x=Le,O.y=ot,Re.set(A*(1+ye*.55),A*(1-ye),A*(1+ye*.55)),O.row?O.row.setMatrixAt(O.at,de.compose(R.set(Le,ot,Ae),ge.setFromAxisAngle(k,-Lt*fs/2),Re)):(D.position.set(Le,ot,Ae),D.scale.copy(Re)),K.setMatrixAt(he,de.compose(R.set(Le-.35,.07,Ae-.2),ge.identity(),Re.set(he?2.5:2.9,1,he?2.4:2.8)))});for(let O of[...ce,K])O.instanceMatrix.needsUpdate=!0;let C=jo((Nt+24)/12)*(Nt<6?1:0);D.rotation.y=-Lt*fs/2*(1-C)+-Lt*fs*.92*C,D.rotation.x=.1*$n(be*2.3)*Me,D.rotation.z=we*.25*$n(ne.t*12),!(!i.tall||Nt<-3||Nt>3||ne.t)&&(ne.t=.001,fr())}let ve=58,_e=["#f58cc2","#5ea9ee","#ffb04a"].map(ze=>Pt(qs(e.flutter,"flutter",ze))),qe=Pt(e.flutterBody),dt=[0,1,2].map(ze=>{let be=new _t,Ke=[0,1].map(()=>w(_e[ze%3],v,be));return w(qe,v,be),be.rotation.order="YXZ",p.add(be),Ke[0].position.x=.05,Ke[1].position.x=-.05,{g:be,w:Ke,shade:h(.6)}}),Pe=(ze,be)=>{let Ke=$n(ze*91.7+be*47.3)*9301.7;return Ke-xy(Ke)};function Je(ze,be){let Ke=i.mode==="title"||i.back?130:8,Qe=Math.ceil((i.s-Ke)/ve),Lt=Ct.uWet.value>0;dt.forEach((Nt,c)=>{let Ht=Qe+((c-Qe)%3+3)%3,We=(Ht%11+11)%11,Ut=Ht*ve;if(Nt.g.visible=Nt.shade.visible=!Lt&&Qr(Ut-i.s)<l(),!Nt.g.visible)return;let re=be*.7+We*2,Me=Ht%2?1:-1,we=cn(Ut)+Me*(8.6+1.2*Pe(We,1))+1.7*$n(re),Se=3.4+1.6*Pe(We,2)+.7*$n(re*2.1)+.12*$n(be*15+c),L=-Ut+1.7*$m(re*.8),C=.95*Qr($n(be*8.5+c*1.3))+.12;Nt.g.position.set(we,Se,L),Nt.g.rotation.set(.5,re*.6+We,.2*$n(re)),Nt.g.scale.setScalar(1.15),Nt.w[0].rotation.z=C,Nt.w[1].rotation.z=fs-C,Nt.shade.position.set(we-Rn[0]*Se*.6,.07,L-Rn[2]*Se*.6),Nt.shade.scale.set(1.5,1,1.5)})}return{root:p,step(ze,be){let Ke=V(ze,be);le(ze,be),Je(ze,be),yc(Ke)},fresh(){U=ne=null,yc(0)},hungry(ze){let be=U&&!U.how&&!m.has(U.b)&&S.visible?U.b:null,Ke=be?(be.at-i.run-_)/$s(i.speed,4):9;return Ke<ze&&Ke>.12?be:null},feed(ze){U.how="fed",U.t=0,U.wait=ze},mouth(ze){return ze.set(M.x,M.y-.5,M.z)},shift(ze){M.z+=ze},drift(ze){return bo.forEach((be,Ke)=>{let Qe=be.at-i.run;Qe<34&&Qe>-5&&(ze=i.plan.grub===Ke?eo(ze,-1,0)*be.dir:be.dir*5.6)}),za.forEach(be=>{let Ke=be.at-i.run;Ke<24&&Ke>-3&&(ze=0)}),ze},showAll(ze){for(let be of p.children)be.visible=ze},test:{get fly(){return U},get walk(){return ne},bee:S,parts:X,p:M}}}var{min:sl,max:bs,abs:Rs,sin:Gn,cos:to,exp:jm,floor:Km,atan2:vy,PI:Qo,random:Li,hypot:_y}=Math,Zd=rn*2+Gs,no=(n,e,t)=>n<e?e:n>t?t:n,ea=(n,e,t)=>n+(e-n)*t,Rr=(n,e)=>1-jm(-n*e),Cr=n=>(n=no(n,0,1),n*n*(3-2*n)),ta=(n=0,e=0,t=0)=>new fe(n,e,t),Qm=2.1;function by({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:u,camera:g,next:m,onward:p,met:x}){let v=new _t;n.add(v);let w=lt({lump:.42,freq:.55,round:!0}),d=lt({lump:.5,freq:.13,round:!0}),h=(ie,ke,xe)=>{let Ge=new ft(typeof ie=="string"?Pt(e[ie]):ie,ke);return Ge.frustumCulled=!1,xe.add(Ge),Ge},b=new hi(1,1);b.rotateX(-Qo/2);let _=(ie,ke,xe,Ge=v)=>{let Xe=new Fi(ie,ke,xe);return Xe.frustumCulled=!1,Ge.add(Xe),Xe},S=ie=>{let ke=Da[ie],xe=12,Ge=new hi(ke*2,ke*2,xe,xe),Xe=Object.keys(Da).indexOf(ie),gt=Ge.attributes.uv;Ge.rotateX(-Qo/2);for(let st=0;st<gt.count;st++)gt.setXY(st,(Xe%4+gt.getX(st))/4,(3-Km(Xe/4)+gt.getY(st))/4);let At=h(Ge,Vn(i,.6),v);return At.position.y=.06,At.renderOrder=-4,At},T=new wn,y=new jn,f=new rs,M=ta(),R=ta(),I=ta(),N=()=>r.mode==="collect",q=(ie,ke)=>{let xe=Gn(ie*91.7+ke*47.3)*9301.7;return xe-Km(xe)},U=(ie,ke,xe,Ge,Xe,gt,At=0,st=0,Dt=0)=>ie.setMatrixAt(ke,T.compose(R.set(xe,Ge,Xe),y.setFromEuler(f.set(At,st,Dt)),M.set(gt,gt,gt))),V=44,z=["#46a04a","#7dc84c"].map(ie=>_(Pt(qs(e.jungleLeafFar,"jungle",ie)),w,V/2)),H=Array.from({length:V},()=>({t:9,life:1}));function A(ie,ke,xe,Ge,Xe,gt,At=0){for(let st of H){if(!ie)break;if(st.t<st.life)continue;ie--;let Dt=Li()*6.283;Object.assign(st,{t:0,life:1.1+Li()*.8,x:ke+(Li()-.5)*Xe,y:xe+(Li()-.5)*Xe*.6,z:Ge+(Li()-.5)*2,vx:to(Dt)*gt,vy:gt*(.3+Li()*.7),vz:Gn(Dt)*gt+At,r:Li()*6,w:(Li()-.5)*12,k:.32+Li()*.3,fall:At?1.5:7})}}function G(ie){let ke=[0,0];H.forEach((xe,Ge)=>{if(xe.t+=ie,xe.t>=xe.life)return;xe.vy-=xe.fall*ie,xe.vx*=jm(-.8*ie),xe.x+=xe.vx*ie,xe.y=bs(.1,xe.y+xe.vy*ie),xe.z+=xe.vz*ie,xe.r+=xe.w*ie;let Xe=Ge%2;U(z[Xe],ke[Xe]++,xe.x,xe.y,xe.z,xe.k*sl(1,xe.t*8,(xe.life-xe.t)*4),xe.r,xe.r*.7,xe.r*.4)}),z.forEach((xe,Ge)=>{xe.count=ke[Ge],xe.visible=ke[Ge]>0,xe.instanceMatrix.needsUpdate=!0})}let B={p:0,swell:0,wind:0},D=null;function Z(ie){let ke=B.p%1;B.p+=ie/6.8;let xe=B.p%1,Ge=xe<.42?Cr(xe/.42):1-Cr((xe-.5)/.42),Xe=Zd-r.run,gt=r.mode==="title"?.35:Cr((170-Xe)/95),At=r.mode==="title"?.35:.35+.65*Cr((190-Xe)/150);!(D&&D.big>0)&&re.wake<.2&&(xe<ke&&Gd(!0,At),ke<.5&&xe>=.5&&Gd(!1,At));let st=D?D.big:0;B.swell+=(st-B.swell)*Rr(st>B.swell?3:9,ie),B.wind+=((D?D.wind:0)-B.wind)*Rr(D&&D.wind>0?14:3,ie),Ct.uHeave.value.set((.75+1.75*Ge)*(1-.8*gt)+1.5*B.swell,0,.0028,B.wind*(1+.13*Gn(Ct.uTime.value*11)))}let ce=1.12,K=-1.7,X=(ie,ke)=>{let xe=new _t,Ge=new _t;v.add(xe),xe.scale.setScalar(ie),xe.add(Ge),h(Pt(ke?ke(e.walker):e.walker),w,Ge);let Xe=new _t;Xe.position.set(0,2.9,.93),Ge.add(Xe);let gt=h("walkerEyes",w,Xe),At=h("walkerLids",w,Xe),st=[-.5,.5].map(Ft=>{let Yt=h("walkerLeg",w,xe);return Yt.position.x=Ft,Yt}),Dt=[-1,1].map(Ft=>{let Yt=h(Pt(ke?ke(e.walkerArm):e.walkerArm),w,Ge);return Yt.position.set(Ft*.82,2.95,.15),Yt.rotation.y=Ft<0?Qo:0,Yt});return{g:xe,body:Ge,eyes:gt,lids:At,legs:st,arms:Dt,size:ie,shade:S("walker"),up:0,vu:0,eye:0,raise:[0,0]}},de=ie=>{let ke=ie.col.slice();for(let xe=0;xe<ke.length;xe+=4){let[Ge,Xe,gt]=[ke[xe],ke[xe+1],ke[xe+2]];if(Xe>Ge*1.15&&Xe>110){let At=no((Ge-40)/75,0,1);ke[xe]=ea(214,255,At),ke[xe+1]=ea(96,146,At),ke[xe+2]=ea(190,214,At)}}return{...ie,col:ke}},ge=X(ce,null),Re=X(.52,de),k=null,ne=new _t,ue=lt({lump:.5,freq:.62,glow:.1});v.add(ne),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([ie,ke,xe],Ge)=>{let Xe=h(s.coin,ue,ne);Xe.position.set(ie,ke,xe),Xe.rotation.z=[0,.35,-.35][Ge]});let le=0;function ve(ie,ke,xe,Ge,Xe,gt,At,st,Dt,Ft,Yt){ie.vu+=(((st?1:0)-ie.up)*150-ie.vu*11)*Dt,ie.up+=ie.vu*Dt,ie.eye+=((st?1:0)-ie.eye)*Rr(11,Dt);let Qt=no(ie.vu*.035,-.12,.12),En=Gn(Ft*.9+ie.size*9)>.988;ie.g.position.set(ke,Ge,xe),ie.g.rotation.y=Xe,ie.body.position.y=ie.up+.1*Rs(Gn(At))*gt,ie.body.rotation.z=.09*Gn(At)*gt+.02*Gn(Ft*1.1),ie.body.scale.set(1-Qt*.5,1+Qt,1-Qt*.5),ie.eyes.visible=ie.eye>.15&&!En,ie.eyes.scale.set(1,bs(.12,ie.eye),1),ie.lids.visible=!ie.eyes.visible,ie.legs.forEach((Qn,Ln)=>{let Zn=At+Ln*Qo;Qn.position.y=ie.up+bs(0,to(Zn))*.22*gt,Qn.rotation.x=Gn(Zn)*.55*gt,Qn.visible=ie.up>.05}),ie.arms.forEach((Qn,Ln)=>{let Zn=Yt&&Yt[0]===(Ln?1:-1)?Yt[1]:0;ie.raise[Ln]+=(Zn-ie.raise[Ln])*Rr(12,Dt),Qn.rotation.z=-1.25+.25*Gn(At+Ln*Qo)*gt+ie.raise[Ln]}),ie.shade.position.set(ke,.06,xe),ie.shade.scale.setScalar(ie.size*(1-sl(.5,Ge*.08)))}function _e(ie,ke){let xe=r.mode==="title"?null:m(Ba,26),Ge=!!xe&&Rs(xe.at-r.run)<u();for(let Ot of[ge,Re])Ot.g.visible=Ot.shade.visible=Ge;if(!Ge){k=null,le=0,ne.visible=!1;return}if(!k||k.g!==xe){k={g:xe,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let Ot of[ge,Re])Ot.up=Ot.vu=Ot.eye=0}let Xe=xe.dir,gt=(r.run-xe.at)*r.f,At=-gt/bs(r.speed,4),st=gt>-54||k.said;st&&!k.said&&(k.said=!0,zm()),k.f!==r.f&&!(r.turn>0)&&(k.f=r.f,Rs(gt)>7&&(k.how=null,k.five=!1));let Dt=0;k.how==="bump"?Dt=no((k.aside-k.o)*9,-15,15):ge.up>.8&&(Dt=r.f<0||gt>6?k.o<12.5?2.4:0:gt<-6.5?no((K-k.o)/bs(At-.6,.15),0,3.6):0),k.o+=Dt*ie,k.stride+=(2+sl(9,Rs(Dt))*2.2)*ie*(Rs(Dt)>.05?1:0);let Ft=Xe*r.o,Yt=Ft>k.o+2.3||Ft<k.o-5.6,Qt=p()&&!r.tall&&(!x.has(xe)||k.five);k.calm=bs(0,(k.calm||0)-ie),!k.how&&gt>-5&&(k.how="pass",Yt&&Qt&&!k.five&&o.count("dodge")),!N()&&k.how==="pass"&&Yt&&Qt&&!k.five&&gt<-1&&(k.five=!0,x.add(xe)),st&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([Ot,P,F])=>{let Y=Ft-(k.o+Ot),oe=-3.6-P*r.f-(r.tall?.6:0),se=Y<0?-1:1;if(!(Rs(Y)>=F||k.y>2||gt<oe||gt>2.4)){if(gt>-1.6){r.o+=Xe*se*(F-Rs(Y))*Rr(16,ie),r.vo*Xe*se<0&&(r.vo=0);return}k.calm>0||(k.calm=.7,k.how="bump",k.five=!1,k.aside=r.f<0?bs(k.o,Ft+8):sl(k.o-2,Ft-4.6),k.vy=7.5,ge.vu-=7,Re.vu-=7,o.bump(),A(16,l(xe.at)+Xe*k.o,4.6,a(xe.at)+1.5*r.f,4,4),x.has(xe)||o.spill(),x.add(xe),fr(),o.count("bump"))}}),(k.vy||k.y>0)&&(k.vy-=25*ie,k.y+=k.vy*ie,k.y<=0&&(k.y=k.vy=0,ge.vu-=5,Re.vu-=5,Hi())),k.five&&!k.done&&gt>-.8&&(k.done=!0,o.hand(I),A(9,I.x,I.y,I.z,.8,3.4),Gu(),o.treat(ne.position,3),o.party(1.1),o.count("five"),ge.vu+=6,Re.vu+=7);let En=no(Rs(Dt),0,1),Qn=Cr((gt+26)/16)*(gt<5?1:0),Ln=Xe*ea(.95,.12,Qn)*(En||Qn?1:.3),Zn=st&&ge.up>.6&&gt<1.6&&!r.tall&&p()&&k.how!=="bump",Q=Zn?[Xe,k.five&&gt>-3.4?.36:1.15+.12*Gn(ke*8)]:gt>0&&gt<14?[Xe,1.7+.35*Gn(ke*9)]:null,Ce=l(xe.at)+Xe*k.o,Ee=a(xe.at);ve(ge,Ce,Ee,k.y,Ln,En,k.stride,st,ie,ke,Q);let Be=Zn&&!k.done&&(k.five||!x.has(xe));if(le+=((Be?1:0)-le)*Rr(Be?9:30,ie),ne.visible=le>.03,ne.visible){let Ot=ge.arms[Xe>0?1:0];Ot.updateWorldMatrix(!0,!1),Ot.localToWorld(ne.position.set(2,1.25,0)),ne.position.y+=.35,ne.position.z+=.65,ne.rotation.set(0,.5*Gn(ke*2.2),.05*Gn(ke*3)),ne.scale.setScalar(1.5*le)}let Ze=k.o-3.5,et=k.o>-10.9?En:0;ve(Re,l(xe.at)+Xe*Ze,Ee+1.1,k.y*.8+.22*Rs(Gn(k.stride*1.9))*et,Ln,et,k.stride*1.9,st&&gt>-48,ie,ke+1,gt>-20&&gt<14?[Xe,1.6+.4*Gn(ke*11)]:null)}let qe=[ta(),ta(),ta(),ta()],dt=new _t;v.add(dt),h("crocTail",lt({lump:.5,freq:.3,round:!0,neck:qe}),dt);let Pe=9,Je=_(b,Vn(t,.62),Pe);Je.renderOrder=-3;let ze=17.5,be=null,Ke=ta();function Qe(ie,ke){let xe=r.mode==="title"?null:m(Ha,26),Ge=!!xe&&Rs(xe.at-r.run)<u();if(dt.visible=Je.visible=Ge,!Ge){be=null;return}(!be||be.q!==xe)&&(be={q:xe,how:null,phi:1.1,h:1.2,jump:!1,n:0});let Xe=xe.side,gt=(r.run-xe.at)*r.f,At=-gt/bs(r.speed,4),st=p()&&!be.how&&!x.has(xe),Dt=.55,Ft=17.8;be.jump&&st&&o.hang(At);let Yt=(be.how?-1:1)*(1.1+.1*Gn(ke*1.3)),Qt=1.1+.45*Gn(ke*1.9),En=4,Qn=3.2,Ln=Xe*r.o>-1.7;if(st&&At<3.6&&At>Dt){let Ee=(3.6-At)*2.75;Yt=1-.42*(.5-.5*to(Ee)),Qt=5+.5*Gn(Ee),Qn=6.4,En=7;let Be=Km(Ee/Qo);Be>be.n&&(be.n=Be,Be%2&&qd(.5))}else if((st||be.how)&&At<=Dt&&At>-Dt){be.sung||(be.sung=!0,qd(1));let Ee=(Dt-At)/(2*Dt);Yt=ea(1,-1,Cr(Ee)),Qt=ea(4.4,r.tall?.9:N()&&(Ln||be.jump)?2.75:1.35,Cr(Ee*2.6)),Qn=4.6,En=40}st&&r.tall&&At<.36&&(be.leap||(be.leap=!0,o.hop(6.6))),st&&At<.03&&(x.add(xe),r.tall?be.how="over":be.jump?(be.how="over",o.mateHead(I),o.treat(I.setY(I.y-1),3),o.party(1.2),o.count("over")):Ln?(be.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,hs(),tl(),o.count("swish")):(be.how="miss",o.count("missed")));let Zn=Rr(En,ie);be.phi+=(Yt-be.phi)*Zn,be.h+=(Qt-be.h)*Zn,be.arch=(be.arch??Qn)+(Qn-(be.arch??Qn))*Rr(En,ie);let Q=be.phi,Ce=.1*Gn(ke*2.1);dt.position.set(l(xe.at)+Xe*ze,0,a(xe.at)),dt.rotation.y=Xe*Qo/2,qe[0].set(0,-.2,0),qe[1].set(Xe*Gn(Q*.35)*Ft*.3,be.arch,-to(Q*.35)*Ft*.3),qe[2].set(Xe*Gn(Q*.75+Ce)*Ft*.72,be.arch*.75+be.h*.4,-to(Q*.75+Ce)*Ft*.72),qe[3].set(Xe*Gn(Q)*Ft,be.h,-to(Q)*Ft);for(let Ee=0;Ee<Pe;Ee++){let Be=(Ee+.5)/Pe,Ze=1-Be;Ke.set(0,0,0).addScaledVector(qe[0],Ze*Ze*Ze).addScaledVector(qe[1],3*Ze*Ze*Be).addScaledVector(qe[2],3*Ze*Be*Be).addScaledVector(qe[3],Be*Be*Be);let et=dt.position.x+Xe*Ke.z,Ot=dt.position.z-Xe*Ke.x,P=Ke.y/Rn[1],F=ea(4.2,2,Be)*(1+Ke.y*.05);Je.setMatrixAt(Ee,T.compose(R.set(et-Rn[0]*P*.6,.075,Ot-Rn[2]*P*.6),y.identity(),M.set(F,1,F)))}Je.instanceMatrix.needsUpdate=!0}let Lt=new _t;v.add(Lt);let Nt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([ie,ke,xe])=>{let Ge=h("curl",lt({lump:.4,freq:.6,round:!0,glow:.16}),Lt);return Ge.position.set(ie,ke,0),Ge.scale.setScalar(xe),Ge}),c=h(b,Vn(t,.7),v);c.renderOrder=-3,c.position.y=.07;let Ht=h(s.hatBush,w,v),We={t:9};function Ut(ie,ke){let xe=r.mode==="title"?null:m(Lu,24);if(Ht.visible=We.t<2,Ht.visible){let Ft=We.t+=ie,Yt=sl(1,Ft/1.7);Ht.position.set(We.x+We.s*4.5*Yt,We.y+5.5*Ft-2.2*Ft*Ft,We.z+(4+9*Ft)*Ft),Ht.rotation.set(Ft*5,Ft*7,Ft*3),Ht.scale.setScalar(sl(1,(2-Ft)*4))}if(!xe||Rs(xe.at-r.run)>110){D=null,Lt.visible=c.visible=!1;return}(!D||D.q!==xe)&&(D={q:xe,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let Ge=D,Xe=(xe.at-r.run)/bs(r.speed,4);if(p()&&!Ge.how&&!x.has(xe)){for(let[Ft,Yt,Qt]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])Xe<Yt&&Ge.n<Ft&&(Ge.n=Ft,Ge.big=Qt,Ge.wind=-.35*Ft,Om(Ft));Xe<1.55&&Ge.n===3&&(Ge.n=4,Ge.big=0,Ge.wind=1.5,Ge.t=0,r.quake=1,km(),ye.wake=3,Ge.lock=no(r.o+r.vo*.15,-6,6)),Ge.n<4&&Ge.n>1&&Li()<ie*9*Ge.n&&A(1,l(r.run+8)+(Li()-.5)*22,2+Li()*4,a(r.run+4+Li()*16),1,.6,-13),Ge.n===4&&Xe<.02&&(Ge.how=r.tall?"pass":Rs(r.o-Ge.lock)>2.7?"miss":Ge.held?"held":"blown",x.add(xe),Ge.how==="held"?(o.mateHead(I),o.treat(I.setY(I.y+.8),3),o.party(1.2),fr(),o.count("held")):Ge.how==="blown"?(o.mateHead(I),r.shock=1.4,o.slow(5,.9),A(8,I.x,I.y,I.z,2,3),jr(),r.hat?(Ht.geometry=s[r.hat],Object.assign(We,{t:0,x:I.x,y:I.y,z:I.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!Ge.how&&Ge.n<4&&(Ge.n=0,Ge.big=Ge.wind=0);if(Ge.n===4&&(Ge.t+=ie,Ge.wind=1.5*jm(-bs(0,Ge.t-.9)*2.4),Ge.t<1.5)){for(let Ft=0;Ft<2;Ft++)if(Li()<.55){let Yt=34+Li()*14;A(1,l(r.run+Yt)+(Li()-.5)*26,1+Li()*5,a(r.run+Yt),1,1.2,30+Li()*10)}}let At=Ge.n===4?Ge.how?Ge.t0=(Ge.t0??0)-ie*34:Xe*(bs(r.speed,4)+24):99;if(Lt.visible=c.visible=Ge.n===4&&At>-22&&At<60&&Ge.lock!==null,!Lt.visible)return;let st=r.run+At,Dt=sl(1,Ge.t*5);Lt.position.set(l(st)+Ge.lock,1.75+.15*Gn(ke*17),a(st)),Lt.scale.setScalar(1.25*Dt),Nt.forEach((Ft,Yt)=>{Ft.rotation.z=-ke*(9+Yt*2)+Yt}),c.position.x=Lt.position.x,c.position.z=Lt.position.z,c.scale.set(5*Dt,1,3.4*Dt),Li()<ie*26&&A(1,Lt.position.x,1.6,Lt.position.z,3,2,20)}let re={wake:0,look:[0,0],lids:[.42,.42]},Me=new _t;v.add(Me);let we=h("crocFace",d,Me),Se=h("crocFaceFar",d,Me),L=S("crocFace"),C=.46,O=lt({lump:.18,freq:.3,round:!0,glow:.06}),he=[-5.1,5.1].map(ie=>{let ke=new _t;ke.position.set(ie,6.7,-4.6),Me.add(ke);let xe=h("crocEye",O,ke),Ge=h("crocLid",d,ke);return xe.rotation.order="YXZ",{g:ke,ball:xe,lid:Ge,open:0,v:0}}),pe=_(Pt(e.zed),lt({lump:.4,freq:.6,round:!0,glow:.22}),3);function Le(ie,ke){let xe=Zd-r.run,Ge=r.mode!=="title"&&xe<u();if(Me.visible=L.visible=pe.visible=Ge,!Ge){re.wake=0;return}let Xe=l(Zd),gt=a(Zd)-gm,At=r.chestT||0,st=r.stage;we.visible=xe<90,Se.visible=!we.visible,Me.position.set(Xe,0,gt),L.position.set(Xe,.06,gt),Me.scale.set(1,1+.018*Gn(B.p*2*Qo-.6),1);let Dt=0,Ft=0;if(st==="go")Dt=xe<46&&xe>27?.34:0;else if(st==="chest")Dt=At>2&&At%4>2.9?.3:0;else if(st==="open")Dt=At<.8?0:1,At>2.05&&At<2.4&&(Dt=0),At>.8&&At<.8+ie*1.5&&Qa(),At>2.05&&At<2.05+ie*1.5&&Xd();else if(st==="end"){let Qt=(At+.6)%5;Dt=Qt>4.4&&Qt<4.7?0:.85,Qt>4.4&&Qt-ie<=4.4&&Xd()}else st==="leap"&&(Dt=At<2.7?1:0,Ft=At<2.6?1:0);let Yt=st==="open"?At>.7:st==="end"||st==="leap"&&At<2.7;re.wake+=((Yt?1:0)-re.wake)*Rr(5,ie),st==="open"&&At>.6&&!re.told&&(re.told=!0,ye.wake=6),st==="go"&&(re.told=!1),I.set(l(r.run)+r.o,1.6,a(r.run)),he.forEach((Qt,En)=>{let Qn=En?Dt:Ft;Qt.v+=((Qn-Qt.open)*190-Qt.v*22)*ie,Qt.open+=Qt.v*ie,Qt.lid.rotation.x=ea(C,-.72,no(Qt.open,0,1.1));let Ln=I.x-(Xe+Qt.g.position.x),Zn=I.y-6.7,Q=I.z-(gt-4.6),Ce=no(vy(Ln,Q),-.45,.45),Ee=no(-vy(Zn,_y(Ln,Q)),-.2,.26),Be=Rr(6,ie);Qt.ball.rotation.y+=(Ce-Qt.ball.rotation.y)*Be,Qt.ball.rotation.x+=(Ee-Qt.ball.rotation.x)*Be});for(let Qt=0;Qt<3;Qt++){let En=(ke/5.4+Qt/3)%1,Qn=Cr(En*5)*Cr((1-En)*4)*(1-re.wake)*(.8+1.7*En);U(pe,Qt,Xe+8.6+3.2*En+.7*Gn(En*9+Qt),9.4+9*En,gt-3+2*En,Qn,0,.25*Gn(ke+Qt),.22*Gn(ke*1.4+Qt*2))}pe.instanceMatrix.needsUpdate=!0}let nt=lt({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),ye={wake:0,next:9,flick:0},Ae=new _t;v.add(Ae);let ot=["moonCat","moonShut","moonOpen","moonTail"].map(ie=>{let ke=h(ie,nt,Ae);return ke.renderOrder=-9.5,ke}),[,Mt,$,Ie]=ot;Ie.position.set(2.7,-4,-.6);let Ye=[.05,.088,4.9],De=[-1.925,.034,3.3];Ae.rotation.order="YXZ";function xt(ie,ke){Ae.visible=Ct.uStorm.value<.3&&!Ct.uMist.value,Ct.uMoon.value=Ae.visible?1:0;let[xe,Ge,Xe]=r.mode==="title"?De:Ye;I.set(Gn(xe)*to(Ge),Gn(Ge),-to(xe)*to(Ge)),Ct.uSunDir.value.copy(I),Ae.position.copy(g.position).addScaledVector(I,300),Ae.rotation.set(Ge,-xe,0),Ae.scale.setScalar(Xe),ye.wake=bs(0,ye.wake-ie),(ye.next-=ie)<0&&(ye.next=13+Li()*10,ye.wake=bs(ye.wake,1.8));let gt=ye.wake>0;ye.flick+=((gt?1:0)-ye.flick)*Rr(4,ie),$.visible=gt,Mt.visible=!gt,Ie.rotation.z=.16*ye.flick*Gn(ke*2.6)}let at=24,qt=3.4,$e=_(Pt(e.crumbFar),lt({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),at);function jt(ie){if($e.visible=Ct.uWet.value===0,!$e.visible)return;let ke=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/qt);for(let xe=0;xe<at;xe++){let Ge=ke+((xe-ke)%at+at)%at,Xe=(Ge%141+141)%141,gt=Ge*qt,At=ie*(.5+.3*q(Xe,3))+Xe,st=cn(gt)+(Xe%2?1:-1)*(6.4+5*q(Xe,1))+1.3*Gn(At),Dt=Cr((Rs(gt-r.s)<72?72-Rs(gt-r.s):0)/14)*Cr((_y(st-g.position.x,-gt-g.position.z)-4)/4);U($e,xe,st,1.2+2.6*q(Xe,2)+.6*Gn(At*1.7),-gt+1.2*to(At*.9),(.2+.09*Gn(ie*2.2+Xe*2))*Dt)}$e.instanceMatrix.needsUpdate=!0}function Tt(){if(!p()||r.stage!=="go"||!N()||r.tall)return null;let ie=bs(r.speed,4);if(be&&!be.how&&!be.jump&&!x.has(be.q)&&dt.visible){let ke=(be.q.at-r.run)/ie;if(ke<1.7&&ke>.08&&be.q.side*r.o>-2.4)return{kind:"jump",tb:ke}}if(D&&!D.how&&!D.held&&!x.has(D.q)&&D.n>2)return{kind:"hold"};if(k&&!k.how&&!k.five&&!x.has(k.g)){let ke=r.run-k.g.at,xe=-ke/ie;if(xe<2.2&&xe>.1&&k.g.dir*r.o>k.o+2.3)return{kind:"five"}}return null}function ht(){let ie=Tt();return ie?(o.count("fed"),ie.kind==="jump"?(be.jump=!0,o.leap(bs(0,ie.tb-.45)),"jump"):ie.kind==="hold"?(D.held=!0,Ko(),"hold"):(k.five=!0,x.add(k.g),Vu(),"five")):!1}return{root:v,step(ie,ke){Z(ie),_e(ie,ke),Qe(ie,ke),Ut(ie,ke),Le(ie,ke),xt(ie,ke),jt(ke),G(ie)},fresh(){k=be=D=null,We.t=9,Ht.visible=!1;for(let ie of H)ie.t=9;for(let ie of he)ie.open=ie.v=0;re.wake=0,ye.wake=0,B.swell=B.wind=0,v.visible=r.place===2,r.place!==2&&(Ct.uHeave.value.set(0,0,0,0),Ct.uSunDir.value.copy(wu),Ct.uMoon.value=0)},shift(ie){for(let ke of H)ke.z+=ie;We.z+=ie},meal:Tt,press:ht,get five(){let ie=Tt();return ie&&ie.kind==="five"||k&&k.five&&r.run-k.g.at<.8?-k.g.dir:0},get holding(){return!!D&&D.held&&!D.how},drift(ie){return Ba.forEach(ke=>{let xe=ke.at-r.run;xe<36&&xe>-5&&(ie=ke.dir*1.5)}),Ha.forEach(ke=>{let xe=ke.at-r.run;xe<32&&xe>-4&&(ie=ke.side*1.2)}),Lu.forEach(ke=>{let xe=ke.at-r.run;xe<30&&xe>-4&&(ie=0)}),ie},coinAt(ie){let ke=Ba.find(Ge=>ie>Ge.at-28&&ie<Ge.at+10);if(ke)return ke.dir*3.6;let xe=Ha.find(Ge=>ie>Ge.at-28&&ie<Ge.at+9);return xe?-xe.side*3.6:0},showAll(ie){for(let ke of v.children)ke.visible=ie;ie&&(v.visible=$.visible=Mt.visible=!0)},test:{get walk(){return k},get lash(){return be},get blow(){return D},face:re,moon:ye,mum:ge,kid:Re,tail:dt,head:Me,eyes:he,cat:Ae,lungs:B,leaves:H,puff:Lt,hat:Ht}}}var{min:Cs,max:Js,abs:an,sin:en,cos:Vi,exp:oa,floor:eg,atan2:na,PI:gi,random:ai,hypot:tg}=Math,ia=2*gi,rE=rn*2+Gs,Ir=(n,e,t)=>n<e?e:n>t?t:n,ng=(n,e,t)=>n+(e-n)*t,sa=(n,e)=>1-oa(-n*e),ra=n=>(n=Ir(n,0,1),n*n*(3-2*n)),Xu=(n=0,e=0,t=0)=>new fe(n,e,t),Sy=1.12;function My({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:u,camera:g,onward:m,met:p}){let x=new _t;n.add(x),x.visible=!1;let v=lt({lump:.42,freq:.55,round:!0}),w=lt({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),d=lt({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),h=lt({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),b=lt({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),_=(W,me,j=x)=>{let ae=new ft(typeof W=="string"?Pt(e[W]):W,me);return ae.frustumCulled=!1,j.add(ae),ae},S=[],T=W=>(W.geometry.boundingSphere.radius+=18,S.push(W),W),y=(W=x)=>{let me=new _t;return W.add(me),me},f=new hi(1,1);f.rotateX(-gi/2);let M=(W,me,j)=>{let ae=new Fi(typeof W=="string"?Pt(e[W]):W,me,j);return ae.frustumCulled=!1,ae.instanceMatrix.setUsage(Pa),x.add(ae),ae},R=Object.keys(Na),I=Math.max(4,Math.ceil(R.length/4)),N=(W,me=1)=>{let j=Na[W]*me,ae=12,Ne=new hi(j*2,j*2,ae,ae),rt=R.indexOf(W),Ue=Ne.attributes.uv;Ne.rotateX(-gi/2);for(let Zt=0;Zt<Ue.count;Zt++)Ue.setXY(Zt,(rt%4+Ue.getX(Zt))/4,(I-1-eg(rt/4)+Ue.getY(Zt))/I);let Wt=_(Ne,Vn(i,.6));return Wt.position.y=.06,Wt.renderOrder=-4,Wt},q=new wn,U=new jn,V=new rs(0,0,0,"YXZ"),z=Xu(),H=Xu(),A=Xu(),G=()=>r.mode==="collect",B=(W,me)=>{let j=en(W*91.7+me*47.3)*9301.7;return j-eg(j)},D=(W,me,j,ae,Ne,rt,Ue=rt,Wt=rt,Zt=0,xn=0,mn=0)=>W.setMatrixAt(me,q.compose(H.set(j,ae,Ne),U.setFromEuler(V.set(Zt,xn,mn)),z.set(rt,Ue,Wt))),Z=W=>W.lane&&pt.on?Ua(W.at,W.lane):l(W.at),ce=W=>!W.lane||W.lane===pt.lane,K=()=>r.mode!=="title",X=()=>r.tall&&r.car!=="dino",de=(W,me)=>{let j=W.filter(ce);return r.back?j.findLast(ae=>ae.at<r.run+me):j.find(ae=>r.run<ae.at+me)},ge=W=>W.reduce((me,j)=>!me||an(j.at-r.run)<an(me.at-r.run)?j:me,null),Re=()=>Js(r.speed,4),k=W=>K()&&an(W-r.run)<u(),ne=60,ue=M("woolTuft",v,ne),le=Array.from({length:ne},()=>({t:9,life:1}));function ve(W,me,j,ae,Ne,rt,Ue=0){for(let Wt of le){if(!W)break;if(Wt.t<Wt.life)continue;W--;let Zt=ai()*ia;Object.assign(Wt,{t:0,life:1.3+ai()*1,x:me+(ai()-.5)*Ne,y:j+(ai()-.5)*Ne*.5,z:ae+(ai()-.5)*Ne,vx:Vi(Zt)*rt,vy:rt*(.3+ai()*.7),vz:en(Zt)*rt+Ue,r:ai()*6,w:(ai()-.5)*7,k:.5+ai()*.55})}}function _e(W){let me=0;for(let j of le)j.t+=W,!(j.t>=j.life)&&(j.vy-=5*W,j.vx*=oa(-.9*W),j.x+=j.vx*W,j.y=Js(.15,j.y+j.vy*W),j.z+=j.vz*W,j.r+=j.w*W,D(ue,me++,j.x,j.y,j.z,j.k*Cs(1,j.t*8,(j.life-j.t)*4,Js(0,tg(j.x-g.position.x,j.z-g.position.z)-1.5)/4),void 0,void 0,j.r,j.r*.7,j.r*.4));ue.count=me,ue.visible=me>0,ue.instanceMatrix.needsUpdate=!0}let qe=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([W,me])=>M(W,v,me)),dt=M(f,Vn(t,.62),60),Pe=[0,0,0,0],Je=0;dt.renderOrder=-3;let ze=(W,me,j,ae,{pitch:Ne=0,k:rt=1,squash:Ue=0,fine:Wt=!1,top:Zt=0}={})=>{let xn=tg(W-g.position.x,j-g.position.z),mn=Wt?0:xn<36?1:xn<105?2:3,zn=qe[mn];if(Pe[mn]<zn.instanceMatrix.count&&D(zn,Pe[mn]++,W,me,j,rt*(1+Ue*.5),rt*(1-Ue),rt*(1+Ue*.5),Ne,ae),Zt||Je>=60||xn>170)return;let St=Js(0,me)/Rn[1]*.7,pi=(2.5+me*.12)*rt;D(dt,Je++,W-Rn[0]*St,.05,j-Rn[2]*St,pi,1,pi)},be=19,Ke={said:0,next:0,moo:8};function Qe(W,me){Ke.next-=W,Ke.moo-=W,Ke.moo<0&&K()&&(Ke.moo=14+ai()*14,bc(.9+ai()*.25,.35+ai()*.3));let j=K()?r.run:r.s,ae=K()&&!r.back?24:150,Ne=Math.ceil((j-(r.back?280:ae))/be),rt=eg((j+(r.back?24:K()?285:60))/be);for(let Ue=Ne;Ue<=rt&&Ue<Ne+24;Ue++){let Wt=Ue*be+6*B(Ue,1),Zt=pt.on?Hn(Wt):0,xn=Zt?Ue%2?1:-1:0,mn=xn&&Zt<26?xn:B(Ue,2)<.5?-1:1,zn=xn*Zt+mn*(10.3+.7*B(Ue,3));if(B(Ue,5)<.22||Pd(Wt,zn)||K()&&Wt>rE-20)continue;let St=Yn(Wt)+zn,pi=K()?a(Wt):-Wt,vn=Wt-j,qn=an(vn)<24&&(!xn||xn===pt.lane||!pt.lane),_n=qn?ra((24-an(vn))/8):0,yi=me*8.5+Ue*2,Yi=an(en(yi))*_n*.95,ro=na(-(l(r.run)+r.o-St),-(-r.s-pi)),oo=B(Ue,4)*ia;ze(St,Yi,pi,oo+na(en(ro-oo),Vi(ro-oo))*_n,{k:1.08,pitch:.16*Vi(yi)*_n,squash:.1*_n*(an(en(yi))<.25?1:-.4)}),qn&&Ke.said!==Ue&&Ke.next<0&&vn<16&&K()&&(Ke.said=Ue,Ke.next=6+ai()*6,Ys(.9+.35*B(Ue,6),.5))}}let Lt=T(_("welcome",w)),Nt=N("welcome"),c=T(_("signpost",w)),Ht=N("signpost",1.25);c.scale.setScalar(1.25);function We(W){if(Lt.visible=Nt.visible=k(Jr),Lt.visible){let me=Yn(Jr),j=a(Jr),ae=ra((26-an(Jr-r.run))/10);Lt.position.set(me,0,j),Nt.position.set(me,.06,j),[[-4.6,.5],[5.2,-.4]].forEach(([Ne,rt],Ue)=>{let Wt=W*8+Ue*1.7;ze(me+Ne,11.46+an(en(Wt))*.6*ae,j,gi+rt,{k:.95,pitch:.12*Vi(Wt)*ae,top:1})})}c.visible=Ht.visible=k(Wa),c.visible&&(c.position.set(Yn(Wa),0,a(Wa)),Ht.position.set(Yn(Wa),.06,a(Wa)))}let Ut=["shed","shedFar","shedDot"].map(W=>{let me=T(_(W,w));return me.scale.setScalar(Sy),me}),re=N("shed",Sy),Me={cut:!1,done:!1};function we(W){let me=Ki-r.run,j=k(Ki),ae=an(me)<62?0:an(me)<150?1:2;Ut.forEach((Ne,rt)=>{Ne.visible=j&&rt===ae,Ne.position.set(Yn(Ki),0,a(Ki))}),re.visible=j,re.position.set(Yn(Ki),.06,a(Ki)),!(!j||!m())&&(!Me.cut&&me<11&&me>0&&(Me.cut=!0,qm()),Me.cut&&!Me.done&&me>-8&&ai()<W*26&&ve(1,l(r.run)+r.o+(ai()-.5)*3,1.2+ai()*2.4,a(r.run+2),1,2.4),!Me.done&&me<.5&&me>-20&&(Me.done=!0,X()||(o.wool(!0),o.party(1.5),o.count("woolly")),ve(24,l(r.run)+r.o,2,a(r.run),2.6,4.4,-r.speed*.6),Ys(.75,1)))}let Se=8,L=1.15,C=null,O=0;function he(W,me){let j=K()?de(rc,26)||ge(rc):null;if(!j||!pt.on||an(j.at-r.run)>u()){C=null;return}(!C||C.q!==j)&&(C={q:j,how:null,wait:0,said:!1,crew:Array.from({length:Se},(Ue,Wt)=>({i:Wt,run:j.at-11+Wt*3.1,o:-10.6-2.4*B(Wt,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let ae=ce(j)&&pt.lane&&m()&&!p.has(j),Ne=j.at-r.run;ae&&Ne<74&&!C.said&&(C.said=!0,Ys(.8,.9),Ys(1.1,.7,.25)),ae&&!C.how&&(!G()&&Ne<30?pe():r.speed<1.2&&Ne<22&&(C.wait+=W,C.wait>3.2&&(C.how="shoo",p.add(j),qu(),o.count("shoo")))),C.how==="leap"&&Ne<-16&&p.add(j);let rt=r.tall?7.6:5;for(let Ue of C.crew){let Wt=Z(j)-Yn(j.at),Zt=()=>Yn(Ue.run)+j.lane*Hn(Ue.run)+Ue.o,xn=a(Ue.run),mn=Ue.o,zn=5.2,St=0,pi=0,vn=gi/2*.2*(Ue.i%3-1),qn=0;if(Ue.t>=0){Ue.t+=W/L;let _n=Cs(1,Ue.t);Ue.o=ng(Ue.from,Ue.to,_n),Ue.y=rt*4*_n*(1-_n),St=.75*(.5-_n),vn=-gi/2,pi=-.1,!Ue.paid&&_n>.5&&(Ue.paid=!0,Ue.i%2&&o.treat(A.set(Zt(),Ue.y,xn),1)),_n>=1&&(Ue.t=-1,Ue.y=0,Ue.done=!0,Ue.land=0,Hi())}else{C.how==="leap"&&!Ue.done?(mn=-6.3,zn=13,ae&&Ue.run-r.run<Re()*L*.5+3.6&&Ue.run>r.run-3&&(Ue.t=0,Ue.from=Ue.o,Ue.to=2*r.o-Ue.o,nl(),Ys(.9+Ue.i*.07,.6),o.count("leaps"))):C.how==="shoo"?(mn=9.2+2*B(Ue.i,2),zn=6):Ue.done?(mn=Js(Ue.o,8.4+2*B(Ue.i,2)),zn=3):ae&&Ne<66&&(mn=(Ue.i%3-1)*2.7+.8*B(Ue.i,3));let _n=Ir((mn-Ue.o)*6,-zn,zn);Ue.o+=_n*W,qn=Cs(1,an(_n)/2),qn>.2?vn=_n>0?-gi/2:gi/2:Ue.done?vn=-gi/2+1.2*B(Ue.i,4):vn=gi+.5*en(Ue.i*2),Ue.y=an(en(me*11+Ue.i))*.42*qn,St=.1*en(me*11+Ue.i)*qn,Ue.land=(Ue.land??9)+W,Ue.land<.5&&(pi=.22*oa(-Ue.land*8)*Vi(Ue.land*24))}Ue.yaw+=na(en(vn-Ue.yaw),Vi(vn-Ue.yaw))*sa(12,W),ze(Zt(),Ue.y,xn,Ue.yaw,{pitch:St,squash:pi,fine:Ue.t>=0||an(Ue.run-r.run)<9&&C.how==="leap",k:1.12})}}let pe=()=>{C.how="leap",Bm(),o.party(.9),o.count("whistle")},Le=[0,1].map(()=>{let W=y(),me=y(W),j=_("rooLegs",v,me),ae=_("rooTail",v,me);_("rooBody",v,me),j.position.set(0,1.1,.18),ae.position.set(0,.95,.62),W.rotation.order="YXZ";let Ne=_(f,Vn(t,.66));return Ne.renderOrder=-3,{g:W,body:me,legs:j,tail:ae,sh:Ne,q:null}}),nt=.56,ye=[],Ae=()=>{ye=oy.filter(()=>ai()<.38).map(W=>({...W,side:ai()<.5?-1:1,early:1.75+ai()*.75,stops:ai()<.4}))};function ot(W,me){let j=K()?ye.filter(ae=>pt.on&&an(ae.at-r.run)<u()&&(ae.at>r.run-40||r.back)).sort((ae,Ne)=>an(ae.at-r.run)-an(Ne.at-r.run)).slice(0,2):[];for(let ae of Le)if(!j.includes(ae.q)){let Ne=j.find(rt=>!Le.some(Ue=>Ue.q===rt));ae.q=null,Ne&&Object.assign(ae,{q:Ne,o:Ne.side*11.4,y:0,k:0,how:null,wait:0,yaw:-Ne.side*.6,hop:0,land:9,calm:0})}for(let ae of Le){if(ae.g.visible=ae.sh.visible=!!ae.q,!ae.q)continue;let Ne=ae.q,rt=Ne.at-r.run,Ue=rt/Re(),Wt=ce(Ne)&&m()&&!p.has(Ne)&&(Ne.lane?!!pt.lane:!0),Zt=0,xn=.95,mn=-Ne.side*.6+.3*en(me*.7);Wt&&!ae.how&&Ue<Ne.early&&rt>3&&(ae.how="go",hs()),Wt&&ae.how==="go"&&Ne.stops&&!ae.stopped&&an(ae.o)<1.4&&ae.hop===0&&rt>2&&(ae.stopped=!0,ae.how="stare"),ae.how==="stare"&&(ae.wait+=W,(ae.wait>1.5||rt<-4)&&(ae.how="go")),ae.how&&(ae.calm-=W,rt<-10&&p.add(Ne)),ae.how==="go"?Zt=6.4:ae.how==="away"?(Zt=8.6,xn=1.7):ae.how==="over"&&(Zt=9.5,xn=4.2);let zn=ae.dir||-Ne.side,St=ae.o*zn>13.5;if(Zt&&!St){let oo=ae.how==="over"?.95:ae.how==="away"?.72:nt;ae.hop+=W/oo,ae.o+=zn*Zt*W,ae.y=xn*4*ae.hop*(1-ae.hop),mn=zn>0?-gi/2:gi/2,ae.hop>=1&&(ae.hop=0,ae.y=0,ae.land=0,an(rt)<40&&nl(),ae.how!=="go"&&(ae.how="away"))}else ae.hop>0?(ae.hop=Cs(1,ae.hop+W/nt),ae.y=xn*4*ae.hop*(1-ae.hop),ae.hop>=1&&(ae.hop=0,ae.land=0)):(ae.y=0,ae.how==="stare"?mn=gi:St&&(mn=zn>0?-2.4:2.4));let pi=ae.o-r.o;Wt&&ae.how&&ae.how!=="away"&&ae.how!=="over"&&!r.tall&&ae.y<2&&rt>.5&&rt<4.4&&an(pi)<1.95?(p.add(Ne),ae.how="over",ae.hop=.02,ae.dir=pi<0?-1:1,o.bump(),o.spill(),fr(.4),o.count("roo")):Wt&&ae.how&&rt<.4&&(p.add(Ne),o.count("rooPast")),ae.land+=W,ae.yaw+=na(en(mn-ae.yaw),Vi(mn-ae.yaw))*sa(10,W);let vn=ae.hop,qn=vn>0?en(vn*gi):0,_n=.16*oa(-ae.land*7)*Vi(ae.land*22),yi=Z(Ne)+ae.o,Yi=a(Ne.at);ae.g.position.set(yi,ae.y,Yi),ae.g.rotation.y=ae.yaw,ae.g.scale.set(1+_n*.5,1-_n,1+_n*.5),ae.body.rotation.x=-.42*qn+.03*en(me*1.7),ae.legs.rotation.x=vn>0?(vn<.6?-1*en(vn/.6*gi*.5):ng(-1,.45,(vn-.6)/.4))+.42*qn:0,ae.tail.rotation.x=vn>0?-.45*qn+.42*qn:0;let ro=ae.y/Rn[1]*.7;ae.sh.position.set(yi-Rn[0]*ro,.06,Yi-Rn[2]*ro),ae.sh.scale.set(2.9+ae.y*.2,1,2.9+ae.y*.2)}}let Mt=()=>pt.lane||1,$=[],Ie=["bale","baleFar"].map(W=>{let me=Pt(e[W]);return me.computeBoundingBox(),$.push(me.boundingBox.max.y),M(me,w,3)}),Ye=[0,1,2].map(W=>({k:W*.37,n:W,land:9})),De=!1;function xt(W,me){let j=k(Mo)&&pt.on,ae=Mo-r.run,Ne=an(ae)>60?1:0;Ie.forEach((rt,Ue)=>{rt.visible=j&&Ue===Ne}),j&&(Ye.forEach((rt,Ue)=>{let Wt=Mo+(Ue-1)*3.9,Zt=Mt()*(Hn(Wt)+8.5),xn=Yn(Wt)+Zt,mn=a(Wt),zn=2.6+.7*B(rt.n,2);rt.k+=W/(.92+.1*zn),rt.land+=W,rt.k>=1&&(rt.k-=1,rt.n++,rt.land=0,an(ae)<26&&!Ue&&hs());let St=oa(-rt.land*7),pi=$[0]*(1-.26*St*Vi(rt.land*16))-.06+zn*4*rt.k*(1-rt.k),vn=rt.n%2?ia*ra((rt.k-.12)/.76):0,qn=Mt()*.9+.7*en(rt.n*2.1+Ue),_n=.95;D(Ie[Ne],Ue,xn,0,mn,1.05*(1+.1*St),1-.26*St*Vi(rt.land*16),1.05*(1+.1*St),0,.5+Ue*.4);let yi=vn+.1*en(rt.k*ia),Yi=_n*en(yi);ze(xn-Yi*en(qn),pi+_n-_n*Vi(yi),mn-Yi*Vi(qn),qn,{pitch:yi,squash:rt.land<.4?.22*St*Vi(rt.land*22):0,k:1}),D(dt,Je++,xn,.05,mn,3.1,1,3.1)}),Ie[Ne].instanceMatrix.needsUpdate=!0,!De&&m()&&ae<3&&(De=!0,o.treat(A.set(Z({at:Mo,lane:pt.lane})+Mt()*8,4.5,a(Mo)),2),o.party(1.1),Ys(1.15,.8),fr(.3),o.count("bales")))}let at=y(),qt=["cow","cowFar","cowDot"].map(W=>_(W,v,at)),$e=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([W,me,j],ae)=>["balloons","bunchFar"].map(Ne=>{let rt=_(Ne,v,at);return rt.position.set(W,2.2,me-.5),rt.scale.setScalar(1.75),rt.rotation.y=j,rt.i=ae,rt.far=Ne==="bunchFar",rt})),jt=0;at.rotation.order="YXZ";function Tt(W){let me=ac-r.run;if(!(at.visible=k(ac)&&pt.on&&!!pt.lane))return;let ae=Yn(ac)+pt.lane*Hn(ac)-7.4-Ir(me,-40,110)*.1+.9*en(W*.37),Ne=5.6+.6*en(W*.8),rt=a(ac),Ue=an(me)<26?0:an(me)<80?1:2;qt.forEach((Wt,Zt)=>{Wt.visible=Zt===Ue}),at.position.set(ae,Ne,rt),at.rotation.set(.1*en(W*.9),-1.15+.25*en(W*.31),.13*en(W*.7));for(let Wt of $e)Wt.visible=Wt.far===an(me)>34,Wt.rotation.z=.06*en(W*1.3+Wt.i*2)-.08*en(W*.7);D(dt,Je++,ae-Rn[0]*4,.05,rt-Rn[2]*4,4.6,1,4.6),m()&&me<48&&jt<1&&(jt=1,bc(.85,.8)),m()&&me<5&&jt<2&&(jt=2,bc(1.2,.9),o.treat(A.set(ae,Ne+.6,rt),3),o.party(1.1),o.count("daisy"))}let ht=y(),ie=["","Far"],ke=ie.map(W=>_("tractor"+W,v,ht)),xe=y(ht),Ge=ie.map(W=>_("cart"+W,v,xe)),Xe=y(ht),gt=ie.map(W=>_("farmer"+W,v,Xe)),At=1.28;ht.rotation.order="YXZ",xe.position.set(0,0,At);for(let W of Ge)W.position.z=-At;Xe.position.set(0,.98,.62);let st=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([W,me,j,ae])=>{let Ne=_("wheel",v,ht);return Ne.position.set(W,me,j),Ne.scale.setScalar(ae),Ne.k=ae,Ne}).concat([-.9,.9].map(W=>{let me=_("wheel",v,xe);return me.position.set(W,.46,2.45-At),me.scale.setScalar(.88),me.k=.88,me})),Dt={run:$o.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function Ft(W,me){let j=Dt,ae=j.run-r.run;if(!(ht.visible=k(j.run)&&pt.on&&!!pt.lane))return;let rt=m()&&r.stage==="go"&&ae<34&&ae>-6&&j.run<$o.to-.3,Ue=rt?Ir(r.speed+(9.5-ae)*.9,ae>14?3.5:0,19):0;Ue=Cs(Ue,($o.to-j.run)*1.3),j.v+=(Ue-j.v)*sa(Ue>j.v?2.2:4,W),j.run+=Js(0,j.v)*W,j.rear+=W;let Wt=vn=>Yn(vn)+pt.lane*(Hn(vn)+$o.off+.35*en(vn*.16)),Zt=Wt(j.run),xn=na(-(Wt(j.run+1.5)-Wt(j.run-1.5)),3),mn=Cs(1,j.v/9),zn=j.rear<1.3?.42*en(Cs(1,j.rear/1.3)*gi):0,St=an(ae)<34?0:1,pi=an(en(me*13))*.05*mn+(j.v<1&&an(ae)<30?.12*an(en(me*6)):0);ht.position.set(Zt,.8*(1-Vi(zn))+.03*mn*en(me*29)-.02,a(j.run)),ht.rotation.set(zn,xn,.03*mn*en(me*11)),xe.rotation.x=-zn+.02*mn*en(me*9),xe.rotation.y=.5*(na(-(Wt(j.run-1.4)-Wt(j.run-4.4)),3)-xn),Xe.position.y=.98+pi,Xe.rotation.y=j.v<1&&an(ae)<30?.3*en(me*1.4):0;for(let vn of[ke,Ge,gt])vn.forEach((qn,_n)=>{qn.visible=_n===St});j.roll-=j.v*W;for(let vn of st)vn.visible=!St,vn.rotation.x=j.roll/(.52*vn.k);for(let[vn,qn]of[[0,4],[2.5,3.2]])D(dt,Je++,Zt-Rn[0]*.6+en(xn)*vn,.05,a(j.run)-Rn[2]*.6+Vi(xn)*vn,qn,1,qn*1.1);j.v>1&&an(ae)<45&&(j.beat+=W*(5+j.v*.35),j.beat>=1&&(j.beat-=1,j.n=(j.n||0)+1,Um(j.n),j.n%4===0&&o.puffs(A.set(Zt,0,a(j.run)+1),1))),rt&&(!j.met&&ae<20&&(j.met=!0,Wd(),Ys(1.1,.7,.5),o.count("tractor")),j.met&&!G()&&j.rear>9&&j.run>($o.from+$o.to)/2&&!j.tooted&&Yt(),(j.next-=W)<0&&ae<15&&j.left>0&&j.v>3&&(j.left--,j.next=.95,o.treat(A.set(Zt+en(xn)*2.4,1.7,a(j.run)+2.4),1),vc(),o.count("spill2")))}let Yt=()=>{Dt.tooted=!0,Dt.rear=0,Wd(),Ys(1.3,.8,.4),o.party(1.2),o.treat(A.set(l(Dt.run),2.6,a(Dt.run)),2),o.count("wheelie")},Qt=()=>Le.find(W=>W.q&&ce(W.q)&&m()&&!p.has(W.q)&&(W.how==="go"||W.how==="stare")&&W.q.at-r.run>3&&(W.q.at-r.run)/Re()<1.9&&an(W.o)<6),En=y(),Qn=["bigBody","bigBodyFar"].map(W=>_(W,d,En)),Ln=y(En),Zn=[_("bigHead",d,Ln),_("bigEyes",v,Ln),_("bigLids",d,Ln),_("bigHeadFar",d,Ln)],Q=_("bigTail",d,En),Ce=N("bigBody");Ln.position.set(-10.8,14.6,1.6),Q.position.set(9,14,0),Ln.rotation.order="YXZ";let Ee={shake:9,said:!1,tickle:!1};function Be(W,me){let j=Ri.at-r.run,ae=pt.on&&k(Ri.at);if(En.visible=Ce.visible=ae,!ae)return;let Ne=Z(Ri),rt=a(Ri.at),Ue=ce(Ri)&&pt.lane&&m()&&!p.has(Ri),Wt=ra((26-an(j))/14)*(pt.lane===1?1:0);Ee.shake+=W;let Zt=oa(-Ee.shake*1.4)*en(Ee.shake*17);En.position.set(Ne,0,rt),En.rotation.z=.022*Zt,En.scale.set(1,1+.008*en(me*1.2)+.02*Zt,1),Ce.position.set(Ne,.06,rt),Qn.forEach((_n,yi)=>{_n.visible=an(j)>95==!!yi}),Zn[0].visible=an(j)<=95,Zn[3].visible=!Zn[0].visible,Ue&&j<62&&!Ee.said&&(Ee.said=!0,Ys(.42,1)),o.mateHead(A);let xn=A.x-(Ne-10.8),mn=A.y-14.6,zn=A.z-(rt+1.6),St=Ir(na(xn,an(zn)+6),-.85,1),pi=Ir(-na(mn,tg(xn,zn)),-.2,.62),vn=sa(3.5,W);Ln.rotation.y+=((j>-4?St:.2)-Ln.rotation.y)*vn,Ln.rotation.x+=((j>-4?pi*ng(.5,1,Wt):0)-Ln.rotation.x)*vn,Ln.rotation.z=.05*en(me*1.1)+.05*Zt;let qn=en(me*.8)>.985||Ee.shake<.9;if(Zn[1].visible=!qn,Zn[2].visible=qn,Q.rotation.z=(.1+.32*oa(-Ee.shake*.6))*en(me*(Ee.shake<4?11:3)),Ue&&j<.4){p.add(Ri);let _n=Ee.tickle||!G();Ee.shake=_n?0:2,_n?(o.treat(A.set(l(r.run)+r.o,6.6,a(r.run)-1),4),o.party(1.6),fr(),Ys(.5,1,.35),ve(14,l(r.run)+r.o,6.6,a(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(Ys(.42,.8),o.count("under"))}}let Ze=14.6,et=15,Ot=8.75,P=.42,F=6.4,Y=_("swing",h),oe=_("bigRotor",h),se=_("dish",h),He=N("swing"),je=_(f,Vn(t,.7));oe.rotation.order="YXZ",je.renderOrder=-3;let tt=[55,115,180,245,305],ct=M(s.coin,b,tt.length),Fe={q:null,a:0,t:-1,got:0};function bt(W,me){let j=K()?de(Yo,60)||ge(Yo):null,ae=!!j&&pt.on&&an(j.at-r.run)<u();for(let _n of[Y,oe,se,He,je,ct])_n.visible=ae;if(!ae){Fe.q=null,r.fly=null;return}Fe.q!==j&&(Fe={q:j,a:pt.lane?0:1,t:-1,got:0});let Ne=Z(j),rt=a(j.at),Ue=or(j.at,j.lane*Hn(j.at)),Wt=j.at-r.run,Zt=zt(j),xn=null;if(Fe.t>=0){let _n=Fe.a;Fe.t+=W;let yi=Cs(1,Fe.t/F);for(Fe.a=ia*(yi-.85*en(ia*yi)/ia),_n<.35&&Fe.a>=.35&&tl(),_n<gi&&Fe.a>=gi&&(el(),o.party(1.6));Fe.got<tt.length&&Fe.a>tt[Fe.got]*gi/180;){let Yi=tt[Fe.got++]*gi/180;o.treat(A.set(Ne,Ue+et-(Ze-4.6)*Vi(Yi),rt-(Ze-4.6)*en(Yi)),1)}yi>=1&&(Fe.t=-1,Fe.a=0,Fe.done=!0,p.add(j),Hi(),o.count("ride"))}else Zt?(Fe.a+=(.035*en(me*1.4)*ra((an(Wt)-9)/6)-Fe.a)*sa(2.5,W),Wt<.14&&Wt>-2&&an(Fe.a)<.05&&(Fe.t=0,Qa(),o.party(1.2))):pt.lane!==j.lane?Fe.a=(Fe.a+W*.45)%ia:(Wt<-5.5||Wt>9||!Fe.done)&&(Fe.a+=(gi-Fe.a)*sa(1.8,W));let mn=Fe.a,zn=Ne,St=Ue+et-Ze*Vi(mn),pi=rt-Ze*en(mn);Y.position.set(Ne-Ot,Ue,rt),Y.rotation.y=gi/2,oe.position.set(Ne-Ot+6,Ue+et,rt),oe.rotation.set(0,gi/2,gi+mn),se.position.set(zn,St,pi);let vn=Math.min(1.16,(Js(...r.reach)-.1)/2.5);se.scale.set(vn,1,vn),se.rotation.set(.04*en(me*2.3),mn,.05*en(me*1.7)*(Fe.t>=0?1:.3)),He.position.set(Ne-Ot,.06,rt);let qn=St-Ue-.4;je.position.set(zn-Rn[0]*qn*.35,.07,pi-Rn[2]*qn*.35),je.scale.set(7.2+qn*.05,1,7.2+qn*.05),ct.visible=!p.has(j)&&pt.lane===j.lane&&!X(),tt.forEach((_n,yi)=>{let Yi=_n*gi/180,ro=yi<Fe.got;D(ct,yi,Ne,Ue+et-(Ze-4.6)*Vi(Yi),rt-(Ze-4.6)*en(Yi),ro?0:1.1,void 0,void 0,0,me*2+yi)}),ct.instanceMatrix.needsUpdate=!0,ce(j)&&pt.lane&&(Fe.t>=0||Fe.done||Zt)&&an(Wt)<6&&(xn={y:Fe.t>=0?Ze*(1-Vi(mn))+P:P*ra((4.9-an(Wt))/1.3),z:Fe.t>=0?-Ze*en(mn):0,on:Fe.t>=0}),r.fly=xn}let zt=W=>ce(W)&&!!pt.lane&&m()&&!X()&&!p.has(W)&&r.stage==="go",Oe=y(),Gt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([W,me,j])=>{let ae=_("curl",lt({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),Oe);return ae.position.set(W,me,0),ae.scale.setScalar(j),ae}),pn=_(f,Vn(t,.7));pn.renderOrder=-3,pn.position.y=.07;let fn=_(s.hatBush,v),un={t:9},yn=null,vt=0;function ii(W,me){if(fn.visible=un.t<2,fn.visible){let Ue=un.t+=W,Wt=Cs(1,Ue/1.7);fn.position.set(un.x+un.s*4.5*Wt,un.y+5.5*Ue-2.2*Ue*Ue,un.z+(4+9*Ue)*Ue),fn.rotation.set(Ue*5,Ue*7,Ue*3),fn.scale.setScalar(Cs(1,(2-Ue)*4))}let j=o.sky().wind||0,ae=K()&&pt.on&&pt.lane?de(Mm,24):null,Ne=ae&&an(ae.at-r.run)<100?yn&&yn.q===ae?yn:yn={q:ae,big:0,n:0,how:null,held:!1,lock:null,t:0}:yn=null,rt=j*(.42+.2*en(me*1.3)+.12*en(me*3.1))-.05*en(me*.9);if(Oe.visible=pn.visible=!1,Ne){let Ue=(ae.at-r.run)/Re();if(m()&&!Ne.how&&!p.has(ae)){if(Ue<3.6&&Ne.n<1&&(Ne.n=1,Ne.big=.55,$d(.5,2.6)),Ue<1.6&&Ne.n===1&&(Ne.n=2,Ne.big=1.7,Ne.t=0,Ne.lock=Ir(r.o+r.vo*.15,-6,6),$d(1,2)),Ne.n===2&&Ue<.02){p.add(ae),o.mateHead(A);let Zt=an(r.o-Ne.lock)<2.9;o.woolly()&&(o.wool(!1),ve(46,l(r.run)+r.o,2,a(r.run),3.2,4.6,9),vc(),o.count("fleeced")),Ne.how=X()?"pass":Ne.held?"held":Zt?"blown":"miss",Ne.how==="held"?(o.treat(A.setY(A.y+.8),3),o.party(1.2),fr(),o.count("held")):Ne.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),jr(),r.hat&&(fn.geometry=s[r.hat],Object.assign(un,{t:0,x:A.x,y:A.y,z:A.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else Ne.how||(Ne.n=0,Ne.big=0);if(Ne.n===2){Ne.t+=W,Ne.big=1.7*oa(-Js(0,Ne.t-1.7)*2.2),Ne.t<2.2&&ai()<W*14&&ve(1,l(r.run+20+ai()*20)+(ai()-.5)*22,1+ai()*4,a(r.run+24+ai()*14),1,1.2,26+ai()*10);let Zt=Ne.how?Ne.d0=(Ne.d0??0)-W*34:Ue*(Re()+22);Oe.visible=pn.visible=Zt>-22&&Zt<60;let xn=r.run+Zt,mn=Cs(1,Ne.t*5);Oe.position.set(l(xn)+Ne.lock,1.75+.15*en(me*17),a(xn)),Oe.scale.setScalar(1.3*mn),Gt.forEach((zn,St)=>{zn.rotation.z=-me*(9+St*2)+St}),pn.position.x=Oe.position.x,pn.position.z=Oe.position.z,pn.scale.set(5*mn,1,3.4*mn),ai()<W*20&&ve(1,Oe.position.x,1.6,Oe.position.z,3,2,18)}rt=Js(rt,Ne.big*(1+.12*en(me*11)))}vt+=(rt-vt)*sa(rt>vt?5:2.2,W),Ct.uHeave.value.set(0,0,0,vt),o.mills(Ir(Js(j*.7,vt*.8),0,1.4)),_c(K()?Ir(j*.6+(Ne?Ne.big*.35:0),0,1):0)}let bn=null;function Xi(){let W=ay.find(me=>r.run>me+2&&r.run<me+7);W&&W!==bn&&pt.lane===-1&&m()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(bn=W,o.hop(4.4),hs(),o.party(.7),o.count("hop"))}function di(){if(!m()||r.stage!=="go"||!G())return null;if(C&&!C.how&&ce(C.q)&&pt.lane&&!p.has(C.q)){let W=C.q.at-r.run;if(W<44&&W>8)return{kind:"whistle"}}if(Dt.met&&!Dt.tooted&&Dt.v>3&&an(Dt.run-r.run)<16)return{kind:"toot"};if(Qt())return{kind:"horn"};if(!Ee.tickle&&ce(Ri)&&pt.lane&&!p.has(Ri)){let W=(Ri.at-r.run)/Re();if(W<1.9&&W>.1)return{kind:"tickle",tb:W}}return yn&&!yn.how&&!yn.held&&yn.n>0&&!X()&&!p.has(yn.q)?{kind:"hold"}:null}function Ms(){let W=di();if(!W)return!1;if(o.count("fed"),W.kind==="whistle")pe();else if(W.kind==="toot")qu(),Yt();else if(W.kind==="horn"){let me=Qt();p.add(me.q),me.how="over",me.hop=Js(me.hop,.02),me.dir=me.o-r.o<0?-1:1,qu(),o.party(1),o.treat(A.set(Z(me.q)+me.o,2.4,a(me.q.at)),2),o.count("toot")}else W.kind==="tickle"?(Ee.tickle=!0,o.leap(Js(.1,W.tb))):(yn.held=!0,Ko());return W.kind}let Jt=()=>Fe.t>=0,sn={on:!1,p:Xu(),l:Xu()};return{root:x,meal:di,press:Ms,step(W,me){Pe.fill(0),Je=0,We(me),we(W),he(W,me),ot(W,me),xt(W,me),Tt(me),Ft(W,me),Be(W,me),bt(W,me),ii(W,me),Xi(),Qe(W,me),_e(W),qe.forEach((j,ae)=>{j.count=Pe[ae],j.visible=Pe[ae]>0,j.instanceMatrix.needsUpdate=!0}),dt.count=Je,dt.visible=Je>0,dt.instanceMatrix.needsUpdate=!0},fresh(){x.visible=r.place===3,C=yn=bn=null,Ae();for(let W of Le)W.q=null;De=!1,jt=0,Dt={run:$o.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},Ee={shake:9,said:!1,tickle:!1},Fe={q:null,a:0,t:-1,got:0},Me={cut:!1,done:!1},un.t=9,fn.visible=!1,vt=0,r.fly=null,o.wool(!1);for(let W of le)W.t=9;r.place===3?Ct.uHeave.value.set(0,0,0,0):_c(0)},shift(W){for(let me of le)me.z+=W;un.z+=W},five:0,get holding(){return!!yn&&yn.held&&!yn.how},get tied(){return Jt()||!!Fe.q&&zt(Fe.q)&&an(Fe.q.at-r.run)<9},speed(W){if(Jt())return 0;let me=j=>{let ae=j-r.run;ae>-2&&(W=Cs(W,Js(ae*1.5,ae<.12?0:.8)))};if(Fe.q&&zt(Fe.q)&&me(an(Fe.a)<.12||Fe.q.at-r.run<6?Fe.q.at:Fe.q.at-9),C&&ce(C.q)&&pt.lane&&m()){let j=C.q.at-r.run;!C.how&&!p.has(C.q)&&j<60?me(C.q.at-17):C.how==="leap"&&j<20&&j>-14?W=Cs(W,7.2):C.how==="shoo"&&j>4&&C.crew.some(ae=>ae.o<5)&&(W=Cs(W,1.5))}return W},edge(W,me,j){if(j(Jr,2,5.4),j(Ki,8,3.3),me===pt.lane&&(j(Mo,7,5.4),j(Dt.run,4,5)),pt.lane===1&&j(Ri.at,8,3.8),pt.lane===-1)for(let ae of Yo)me<0&&j(ae.at,5,4.4);return W},inner(W,me){let j=Hn(me);return pt.lane&&W===-pt.lane&&j>.8?Ir(j-7,1.4,8.8):8.8},drift(W){return Fe.q&&zt(Fe.q)&&Fe.q.at-r.run<24?0:r.run>Ki-20&&r.run<Ki+10?Ir(W,-2.6,2.6):W},wander(W){return W*.8},gaze(W){let me=C&&C.how==="leap"&&C.q.at+12>r.run||K()&&pt.lane===1&&!r.back&&r.run>Ri.at-75&&r.run<Ri.at-6;return O+=((me?1:0)-O)*sa(2,W),O},low(){return ra((r.run-Ki+12)/8)*ra((Ki+24-r.run)/8)},busy(W,me){return an(W-Ki)<16||[Ri,...rc,...Mm].some(j=>j.lane===me&&W>j.at-46&&W<j.at+18)||ye.some(j=>(j.lane||0)===me&&W>j.at-24&&W<j.at+8)},tight(W,me){return an(W-Ki)<11||an(W-Jr)<3||[Ri,...Yo].some(j=>j.lane===me&&an(W-j.at)<11)||rc.some(j=>j.lane===me&&W>j.at-18&&W<j.at+17)},camera(W,me){if(!Jt()&&!(sn.on&&Fe.done&&Fe.q.at-r.run>-3))return sn.on=!1,!1;sn.on=!0;let j=r.fly||{y:0,z:0},ae=Z(Fe.q),Ne=a(Fe.q.at);return W.set(ae+18.5,5.4+.62*j.y,Ne+15.5+.35*j.z),me.set(ae-1.5,2.6+.8*j.y,Ne-1+.7*j.z),!0},showAll(W){for(let me of x.children)me.visible=W;for(let me of S)me.frustumCulled=!W;if(W){x.visible=!0;for(let me of[...qe,dt,ue,ct])me.count=1}},test:{roos:Le,get leaps(){return ye},set leaps(W){ye=W},get mob(){return C},get huge(){return Ee},get wheel(){return Fe},get blow(){return yn},get shorn(){return Me},get air(){return vt}}}}var li=rn*2+Gs,al=[{at:Oa,side:-1},{at:Oa+rn,side:1}],la=[{at:Ts,sharks:1},{at:Ts+rn,sharks:2}],Qd=[{at:Go},{at:Go+rn}],Mc=n=>n.place===3?oc.filter(e=>!e.lane||e.lane===pt.lane):Qd,ll=n=>n.place?[]:la,wy=li-8.5,Kd=1.7,Ey=1,oE=8.5,Yu=2.5,Ty=5,{min:io,max:Ci,abs:vi,sin:Kt,cos:rl,exp:Cy,atan2:aE,asin:lE,floor:jd,PI:Di,random:Is,sign:cE}=Math,Gi=(n,e,t)=>n<e?e:n>t?t:n,aa=(n,e,t)=>n+(e-n)*t,so=(n,e)=>1-Cy(-n*e),Ps=n=>(n=Gi(n,0,1),n*n*(3-2*n)),wi=(n=0,e=0,t=0)=>new fe(n,e,t),Ay=[[al[0],{...al[0],at:Oa-rn}],[la[0],{...la[0],at:Ts-rn}]],Ry=(n,e,t)=>n<e&&n>-t,ol=()=>Ct.uMist.value?Fa+12:290;function Iy({scene:n,M:e,geo:t,bigShadow:i,greenShadow:s,wildShadow:r,farmShadow:o,blob:l,G:a,ptr:u,camera:g,act:m}){let p=(Q,Ce,Ee)=>{let Be=new ft(t[Q]||(t[Q]=Pt(e[Q])),Ce);return Be.frustumCulled=!1,Ee.add(Be),Be},x=(Q,Ce=1,Ee=Ql,Be=i,Ze=2)=>{let et=Ee[Q]*Ce,Ot=new hi(et*2,et*2,6,6),P=Object.keys(Ee).indexOf(Q),F=Ot.attributes.uv;Ot.rotateX(-Di/2);for(let oe=0;oe<F.count;oe++)F.setXY(oe,(P%4+F.getX(oe))/4,(Ze-1-jd(P/4)+F.getY(oe))/Ze);let Y=new ft(Ot,Vn(Be,.66));return Y.position.y=.06,Y.renderOrder=-4,Y.frustumCulled=!1,n.add(Y),Y},v=(Q,Ce)=>a.back?Q.findLast(Ee=>Ee.at<a.run+Ce):Q.find(Ee=>a.run<Ee.at+Ce),w=Q=>vi(Q.at-a.run)<ol(),d=()=>a.f>0&&!(a.turn>0),h=new Set,b=Q=>cn(a.s+Q-a.run),_=Q=>-(a.s+Q-a.run),S=Q=>Q.lane&&pt.on?Ua(Q.at,Q.lane):b(Q.at),T=()=>a.place===3?Xe:Ge,y=lt({lump:.5,freq:.2,round:!0}),f=lt({lump:.4,freq:.6,round:!0}),M=(Q,Ce,Ee,Be,Ze,et,Ot)=>{let P=new _t,F=new _t,Y=[wi(),wi(),wi(),wi()];n.add(P),p(Q,y,P),p(Ce,lt({lump:.5,freq:.2,round:!0,neck:Y}),P),F.rotation.order="YXZ",F.scale.setScalar(et),P.add(F),p(Ee,f,F);let oe=p(Be,f,F),se=p("hatBush",f,F);return oe.position.set(...Ze),se.visible=!1,{root:P,head:F,jaw:oe,snack:se,bend:Y,shades:Ot}},R=x("snapPot",1,_u,s,4),I=[M("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[x("dinoLeft"),x("dinoRight")]),M("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[R,R])],N=new hi(1,1);N.rotateX(-Di/2);let q=new ft(N,Vn(l,.85));q.renderOrder=-3,q.frustumCulled=!1,n.add(q);let U=wi(),V=wi(),z=wi(),H=wi(),A=wi(),G=null,B=lt({lump:.45,freq:.3,round:!0,stiff:!0}),D=[["signDino",Ql,i,2],["signBee",_u,s,4],["signCroc",Da,r,4]].map(([Q,Ce,Ee,Be])=>{let Ze=p(Q,B,n);return Ze.geometry.boundingSphere.radius+=18,[Ze,x(Q,1,Ce,Ee,Be)]}),Z=()=>D.forEach((Q,Ce)=>{let Ee=Ce===a.place&&vi(ar-a.run)<ol();for(let Be of Q)Be.visible=Ee,Ee&&(Be.position.x=b(ar),Be.position.z=_(ar))});function ce(Q,Ce){if(a.place>1){for(let Jt of I){Jt.root.visible=!1;for(let sn of Jt.shades)sn.visible=!1}q.visible=!1,G=null;return}let Ee=a.place===1,Be=I[a.place],Ze=Be.root,et=Be.head,{jaw:Ot,snack:P,bend:F}=Be,Y=I[1-a.place];Y.root.visible=!1;for(let Jt of Y.shades)Jt.visible=!1;let oe=a.mode==="title",se=oe?Ay[0].find(Jt=>Ry(Jt.at-a.run,80,ol())):v(al,34);Ze.visible=!!se&&w(se);let He=!oe&&!a.tall&&d()&&!(se&&h.has(se));if(Be.shades.forEach((Jt,sn)=>{Jt.visible=Ze.visible&&(Ee||(se.side<0?sn===0:sn===1))}),q.visible=Ze.visible,!Ze.visible){G=null;return}let je=se.side,tt=b(se.at)+je*10.6,ct=_(se.at+2.6),Fe=b(se.at);(!G||G.d!==se)&&(G={d:se,t:99,how:null,lock:null},U.set(Fe+je*6.5,7.2,_(se.at-1)),P.visible=!1),Ze.position.set(tt,Ee?0:.06*Kt(Ce*1.7),ct),Ze.rotation.y=Lx[je>0?0:1],Be.shades.forEach(Jt=>{Jt.position.x=tt,Jt.position.z=ct});let bt=(se.at+1.3-a.run)/Ci(a.speed,4);m.mateHead(A);let zt=3,Oe=Ee?.16+.14*Ci(0,Kt(Ce*2.2)):.08+.05*Kt(Ce*2),Gt=Ee?.1*Kt(Ce*1.6):0;if(V.set(Fe+je*(6.2+.7*Kt(Ce*.9)),7.1+.35*Kt(Ce*1.3),_(se.at-1)),z.copy(A),!oe&&a.bot.up&&bt<.45&&bt>-.5&&!G.high&&(G.high=!0,m.five(je),m.treat(U,3),m.party(1.2),m.count("high5")),!oe&&a.tall){let Jt=Ps((26-(se.at-a.run))/14)*Ps((a.run-se.at+24)/6+1);bt<2.6&&!G.said&&(G.said=!0,(Ee?Ko:zu)()),z.set(b(a.run+3)+a.o,4,_(a.run+3)),V.lerp(H.set(Fe+je*Ci(4.4,je*a.o+2.6),4.9+.25*Kt(Ce*5),_(se.at-1)),Jt),zt=4.5,Oe+=.3*Jt*vi(Kt(Ce*6)),Gt=.12*Jt*Kt(Ce*7)}else if(!He&&!G.how)G.lock=null,G.said=!1,!oe&&vi(se.at-a.run)<30&&(Oe+=.12*Ci(0,Kt(Ce*5)),Gt+=.1*Kt(Ce*3));else if(!G.how){let Jt=sn=>je*Gi(je*sn,0,4.5);if(bt<2.7&&bt>.72)G.said||(G.said=!0,(Ee?Ko:zu)()),V.set(Fe+Jt(a.o)+je*.5,5.3+.2*Kt(Ce*6),_(se.at-.6)),zt=4.5,Oe=.35+.15*Kt(Ce*7);else if(bt<=.72){G.lock===null&&(G.lock=Jt(a.o+a.vo*.12),G.rear=0),G.rear+=Q,Oe=.85;let sn=vi(a.o-G.lock),W=Ee&&a.hat?sn<2.9?"hat":"miss":sn<1.3?"hit":sn<2.9&&a.hat?"hat":"miss";bt>.42?(V.set(Fe+G.lock+je*.8,6.4,_(se.at-.2)),zt=9):(zt=13,bt>.14||W==="miss"?V.set(Fe+G.lock,W==="miss"?1.9:4.6,_(se.at)-.5):(V.copy(A),V.x+=je*.5,V.y+=W==="hat"?1.75:2,V.z-=.7),z.set(V.x,V.y-3,V.z+1.2)),W==="hat"&&bt<.26&&U.lerp(H.copy(A).add(K[a.place]),Ps(1-bt/.26)),bt<.09&&W==="hat"&&(Oe=.1),bt<=0&&X(se,W)}}if(G.how){G.t+=Q;let Jt=G.t;if(G.how==="hat"&&Jt<2.3){V.set(Fe+je*aa(1.5,3.2,Ps(Jt)),aa(4.2,5.4,Ps(Jt*1.4)),_(io(se.at+5.5,a.run+1.5+Jt*1.6))),zt=6,z.copy(g.position),Oe=Jt<.35?.1:.25+.25*Kt(Jt*20),Gt=.12*Kt(Jt*10);let sn=Jt<1.6?1-jd(Ci(0,Jt-.4)/.32)*.16:Ci(0,1-(Jt-1.6)*5);P.visible=sn>.02,P.scale.setScalar(Ci(sn,.01));let W=-1.15+.2*Kt(Jt*20),me=.8*sn;P.position.set(0,-.2-me*rl(W),-1.75-.35*sn-me*Kt(W)),P.rotation.set(W,0,0)}else if(G.how==="fed"&&Jt<3.6){let sn=Jt-G.wait;V.set(Fe+je*4.2,5.1+(sn>0?.25*Kt(sn*9):0),_(se.at+.4)),zt=7,z.copy(sn<0&&st?st.p:A),Oe=sn<0?.95:sn<.18?.06:sn<2?.22+.24*Kt(sn*20):.16,Gt=sn>2?.22*Kt(sn*10):.06*Kt(sn*10),sn>=0&&!G.ate&&(G.ate=!0,m.treat(U,3),m.party(1.2));let W=sn<0?0:1-jd(Ci(0,sn-.25)/.36)*.24;P.visible=W>.05,P.scale.setScalar(Ci(W,.01)*1.05),P.position.set(0,-.14,-1.42),P.rotation.set(.1,0,.1*Kt(sn*20))}else G.how==="miss"&&Jt<1.2?(V.set(Fe+G.lock+je*.4*Ps(Jt*2),Jt<.45?1.8:3.4,_(se.at)-.5),zt=8,z.set(V.x,Jt<.45?-1.5:1.5,V.z+2),Gt=Jt>.45?.5*Kt(Jt*24):0,Oe=.05+(Jt>.45?.2:0)):G.how==="hit"&&Jt<1.2?(V.set(Fe+je*3,5.6,_(se.at+2)),zt=7,Oe=.2+.2*vi(Kt(Jt*14))):P.visible=!1}U.lerp(V,so(zt,Q)),U.y=Ci(U.y,.7),Ze.updateMatrixWorld(),H.copy(U),Ze.worldToLocal(H),et.position.copy(H);let pn=H.x,fn=H.y,un=H.z;H.copy(z),Ze.worldToLocal(H),H.x-=pn,H.y-=fn,H.z-=un,H.normalize();let yn=Gi(aE(-H.x,-H.z),-1.5,1.5)*.8,vt=Gi(lE(Gi(H.y,-1,1)),-1.2,.4),ii=so(10,Q);et.rotation.y+=(yn+Gt-et.rotation.y)*ii,et.rotation.x+=(vt-et.rotation.x)*ii,et.rotation.z=Gt*.6,Ot.rotation.x+=(-Oe-Ot.rotation.x)*so(22,Q),F[0].set(0,Ee?2.7:3.55,Ee?0:.1),F[3].set(pn,fn,un);let bn=et.rotation.y,Xi=et.rotation.x;F[2].set(pn+Kt(bn)*2.2*rl(Xi),fn+Ci(.5,-Kt(Xi)*2.4+.5),un+rl(bn)*2.2*rl(Xi)),Ee?F[1].set(pn*.05+.35*Kt(Ce*1.3),7.2,un*.05):F[1].set(pn*.12,Ci(6.6,aa(6.6,fn+.6,.35)),-2.9);let di=U.y/Rn[1]*.6,Ms=Gi(3.8-U.y*.2,1.8,3.6);q.position.set(U.x-Rn[0]*di,.07,U.z-Rn[2]*di),q.scale.set(Ms,1,Ms)}let K=[wi(0,1.75,-.7),wi(0,1.75,-.7)];function X(Q,Ce){h.add(Q),G.how=Ce,G.t=0,Bd(),Ce==="hat"?(I[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,m.slow(2.6,1.9),Hd(),m.count("hat")):Ce==="hit"?(m.hop(5),a.shock=1.2,m.slow(6,.7),m.spill(),m.count("hit")):(m.puffs(H.set(b(Q.at)+G.lock,.3,_(Q.at)),9),Hi(),m.count("miss"))}let de=-3.4,ge=lt({lump:.6,freq:.5,round:!0}),Re=lt({lump:.5,freq:.35,round:!0}),k=[0,1].map(()=>{let Q=new _t;p("shark",Re,Q),n.add(Q);let Ce=p("foam",ge,n);return Q.rotation.order="YXZ",{g:Q,f:Ce,o:4,dir:1,y:de,vy:0,v:0,turn:-Di/2,pitch:0,froth:0,duck:null,duckT:0}}),ne=2.25,ue=1.75,le=.02,ve=-.16,_e=null,qe=new Set;function dt(Q,Ce){if(a.place){for(let F of k)F.g.visible&&(F.g.visible=F.f.visible=!1,F.y=de,F.vy=F.froth=F.pitch=0,F.duck=null);return!1}let Ee=a.mode==="title",Be=Ee?Ay[1].find(F=>Ry(F.at-a.run,100,170)):v(la,26),Ze=la.indexOf(Be),et=Be&&vi(Be.at-a.run)<100,Ot=Be&&h.has(Be)?Be.side||1:0,P=!1;if(k.forEach((F,Y)=>{if(F.g.visible=!!et&&Y<Be.sharks,F.f.visible=F.g.visible,!F.g.visible){F.y=de,F.vy=F.froth=F.pitch=0,F.duck=null;return}let oe=Be.sharks>1?Y?1.7:-5.6:-5.2,se=Be.sharks>1?Y?5.6:-1.7:5.2,He=(Be.at-a.run)*a.f,je=_e&&_e.k===F,tt=aa(oe,se,.5+.5*Kt(Ce*.8+Y*2.2)),ct=3.4;He<-3&&(tt=Gi(tt,oe,se)),Ot?(tt=Ot*(Be.sharks>1&&Ot>0==(Y===0)?5.2:7.9),ct=7.5):!Ee&&He<40&&He>-1&&(a.mode==="collect"?tt=a.plan.cut===Ze&&Y===0?Gi(a.o,oe,se):Be.sharks>1?Y?se:oe:a.dodge>0?oe+1:se-1:(tt=Gi(a.o,oe,se),ct=Be.sharks>1?2:2.4));let Fe=Gi((tt-F.o)*3,-ct,ct);F.v+=(Fe-F.v)*so(5,Q),je||(F.o+=F.v*Q),vi(F.v)>.7&&(F.dir=cE(F.v)),!Ee&&!F.duck&&!(Ot&&vi(F.o-a.o)>2.7)&&He>-2&&(He<9||(He-2.6)/Ci(a.speed,4)<1.15)?(F.duck=Be,F.duckT=0):F.duck&&(F.duck!==Be||He<-12||Ot&&vi(F.o-a.o)>3.2)&&(F.duck=null);let bt=Be.at,zt=0,Oe=F.y;if(je){let vt=_e.t;zt=Ps((vt-.12)/.6)*(1-Ps((vt-1.6)/.55)),F.y=aa(de,ve+.05*Kt(vt*21),zt),F.vy=0,bt=a.run+le,F.dir=1,F.turn=-Di/2,F.v=0,F.o=a.o-.2+.45*zt*Kt(vt*10.5)}else{let vt=F.duckT;F.duck&&(F.duckT+=Q);let ii=F.duck?vt<.18?-.6:de:Ot?-1+.8*vi(Kt(Ce*5+Y*1.4)):-1.45+.65*Kt(Ce*3.2+Y*2.6);F.vy+=((ii-F.y)*42-13*F.vy)*Q,F.y+=F.vy*Q}let Gt=-2.75,pn=b(bt)+F.o;(Oe-Gt)*(F.y-Gt)<0&&m.drops(H.set(pn,.2,_(bt)),9,2.4),F.pitch+=(Gi((F.y-Oe)/Ci(Q,.001)*.1,-.55,.4)+zt*(.07+.045*Kt(_e?_e.t*10.5+1.2:0))-F.pitch)*so(9,Q);let fn=F.dir>0?-Di/2:Di/2;F.turn+=Gi((fn-F.turn)*6,-4.5,4.5)*Q,F.g.position.set(pn,F.y,_(bt)),F.g.rotation.set(F.pitch,F.turn+(je?0:.12*Kt(Ce*7+Y)),je?0:.08*Kt(Ce*3.1));let un=je?zt>.1?1:0:F.duck?F.duckT<.3?1.15:He>4.5?.55:0:1;F.froth+=(un-F.froth)*so(je?7:9,Q);let yn=F.froth;if(F.f.visible=yn>.02,F.f.position.set(pn,.06,_(bt)),F.f.rotation.y=F.turn,F.f.scale.set(yn*(1+.08*Kt(Ce*9)),yn*(1+.25*Kt(Ce*7+Y)),yn*(1+.05*Kt(Ce*8+1))),F.drip=(F.drip||0)-Q,F.drip<0&&F.y>-2.2&&(F.drip=.07,m.drops(H.set(pn+(Is()-.5)*1.4,.15,_(bt)+(Is()-.5)*.5),1,1.6,!0)),!Ee&&!_e&&!qe.has(Ze)&&d()&&a.run>=Be.at-.25&&Y===Be.sharks-1){qe.add(Ze);let vt=!Ot&&a.run<Be.at+3&&k.slice(0,Be.sharks).find(ii=>vi(ii.o-a.o)<1.65);vt&&!a.tall&&!a.whole?(_e={k:vt,t:0},Vd(),m.slow(1.3,2.4),a.shock=2.6,m.count("cut")):m.count("swim")}}),Be&&vi(Be.at-a.run)<10&&(P=!0),_e){let F=_e.t;_e.t+=Q;let Y=_e.t;for(let oe of[.65,1.1,1.55])F<oe&&Y>=oe&&Vd();F<.7&&Y>=.7&&m.spill(),F<ne&&Y>=ne&&ja(),a.gap=Y<ne?ue*Ps((Y-.02)/.3)+.03*Kt(Y*40):ue*(1-Ps((Y-ne)/.16))-.14*Kt(Gi((Y-ne-.16)/.3,0,1)*Di),F<ne+.16&&Y>=ne+.16&&(m.hop(3.6),m.drops(H.set(b(a.run)+a.o,.3,_(a.run)),14,4)),Y>ne+.6&&(_e=null,a.gap=0)}return P}let Pe=new _t;n.add(Pe),p("stall",lt({lump:.45,freq:.4,round:!0}),Pe).scale.setScalar(Ey);let Je=x("stall",Ey),ze=1.382,be=-.16,Ke=new WeakMap,Qe=["hatBush","hatCow"],Lt=(Q,Ce)=>{if(Ke.has(Q))return Ke.get(Q);let Ee=Q.attributes.position,Be=rl(be),Ze=Kt(be),et=9,Ot=-9,P=0;for(let Y of new Set(Q.index.array)){let oe=Ee.getX(Y),se=Ee.getY(Y),He=Ee.getZ(Y);if(Ot=Ci(Ot,se),P=Ci(P,vi(oe),vi(He)),!(Ce&&Math.hypot(oe,He)<.62))for(let je of[Di-.2,Di,Di+.2])et=io(et,se*Be-(He*rl(je)-oe*Kt(je))*Ze)}let F={low:et,wide:P,mid:(et+Ot)/2,up:Gi(.98-(Ot-et),.05,.3)};return Ke.set(Q,F),F},Nt=new WeakMap,c=Q=>{let Ce=t[Q];if(Q!=="hatPirate")return Ce;if(Nt.has(Ce))return Nt.get(Ce);let Ee=Ce.attributes.position,Be=Ce.attributes.col,Ze=Ce.index.array,et=F=>Ee.getY(F)<.53&&Be.getX(F)<.32&&Be.getY(F)<.32,Ot=[];for(let F=0;F<Ze.length;F+=3)et(Ze[F])&&et(Ze[F+1])&&et(Ze[F+2])||Ot.push(Ze[F],Ze[F+1],Ze[F+2]);let P=Ce.clone();return P.setIndex(Ot),Nt.set(Ce,P),P},Ht=dc.slice(0,3).map((Q,Ce)=>{let Ee=p(Q,f,Pe);Ee.renderOrder=2;let Be=new ft(N,Vn(l,.62));return Be.renderOrder=1,Be.frustumCulled=!1,Pe.add(Be),{n:Q,m:Ee,dark:Be,up:0,x:(Ce-1)*1.42}}),We=null,Ut=null,re=()=>{let Q=Ht.map(Ee=>Ee.n),Ce=dc.filter(Ee=>!Q.includes(Ee)&&Ee!==a.hat);Ht.forEach(Ee=>{Ee.n=Ce.splice(jd(Is()*Ce.length),1)[0]})},Me=p("hatBush",f,n);Me.visible=!1;function we(Q,Ce){let Ee=v(Mc(a),30);if(Ee!==Ut&&(Ut=Ee,Ee&&re()),Pe.visible=Je.visible=a.mode!=="title"&&!!Ee&&w(Ee),!Pe.visible)return;Pe.position.set(S(Ee)+oE,0,_(Ee.at)),Je.position.x=Pe.position.x,Je.position.z=Pe.position.z,a.stage==="go"&&a.lost&&!We&&d()&&Ee.at+1-a.run<.4&&Ee.at+1-a.run>-3&&(We={q:Ee,t:0,pick:1,done:-1},a.stage="shop",document.body.classList.add("shop"),m.price(io(Ty,mt.coins)));let Be=We&&We.done<0;if(We&&(We.t+=Q),Be&&u.seen){let Ze=Se();Ze>=0&&(We.pick=Ze)}if(Ht.forEach((Ze,et)=>{let Ot=Be&&We.pick===et;Ze.up+=((Ot?1:0)-Ze.up)*so(12,Q);let P=Lt(Ze.m.geometry=c(Ze.n),Qe.includes(Ze.n));Ze.low=ze-P.low,Ze.mid=P.mid;let F=P.wide*2.5*(1-.35*Ze.up);Ze.dark.position.set(Ze.x+.05,ze+.01,.1),Ze.dark.scale.set(F,1,F*.9),Ze.dark.visible=Ze.m.visible=!(We&&We.done>=0&&We.pick===et),Ze.m.position.set(Ze.x,Ze.low+Ze.up*P.up*(1+.45*vi(Kt(Ce*5))),.12+Ze.up*.4),Ze.m.rotation.set(be,Di+aa(.2*Kt(Ce+et),.55*Kt(Ce*3),Ze.up),0)}),We&&We.done>=0){let Ze=We.done;We.done+=Q;let et=Gi((We.done-.35)/.7,0,1);m.mateHead(A,!0);let Ot=Ht[We.pick];et<1?(Me.visible=!0,H.set(Pe.position.x+Ot.x,1.3,Pe.position.z+.12).lerp(A,Ps(et)),H.y+=Kt(et*Di)*2.6,Me.position.copy(H),Me.rotation.set(0,Di+Ps(et)*Di*5,0)):(Me.visible=!1,a.hat||(a.hat=Ot.n,a.lost=!1,m.party(1.4),mc(6))),We.done>1.9&&(We=null,a.stage="go",document.body.classList.remove("shop"))}}let Se=()=>{let Q=-1,Ce=.34;return Ht.forEach((Ee,Be)=>{Ee.m.getWorldPosition(H),H.y+=(Ee.mid||.6)+ec(H.x,H.z,g.position),H.project(g);let Ze=Math.hypot((H.x-u.x)*g.aspect,H.y-u.y);Ze<Ce&&(Ce=Ze,Q=Be)}),Q},L=new _t,C=new _t;n.add(L),L.scale.setScalar(Kd),L.add(C),C.position.set(0,1.4,-1);let O=p("chestBase",lt({lump:.45,freq:.5,round:!0}),L);O.geometry.computeBoundingBox();let he=O.geometry.boundingBox.max.x*Kd,pe=O.geometry.boundingBox.max.z*Kd;p("chestLid",lt({lump:.45,freq:.5,round:!0}),C);let Le=x("chest",Kd),nt=["#46a04a","#7dbb3c","#2f8a6b"],ye=[["flowerPink","flowerPurple","flowerBlue"].map(Q=>Pt(e[Q])),nt.map(Q=>Pt(qs(e.jungleLeaf,"jungle",Q))),[0,1,2].map(()=>Pt(e.lamb)),[0,1,2].map(()=>Pt(e.cog))],Ae=9,ot=9,Mt=ye[0].map(Q=>{let Ce=new Fi(Q,lt({lump:.4,freq:.8,glow:.05}),ot);return Ce.frustumCulled=!1,n.add(Ce),Ce}),$=[],Ie=(Q,Ce)=>{if(a.place!==2)return 0;let Ee=Ci(vi(Q)/5.4,Ce/2.9);return Qm*(1-Ps((Ee-.82)/.26))},Ye=9,De={t:0,lid:0,vl:0,hopT:9},xt=new wn,at=new jn,qt=new rs,$e=wi();function jt(Q,Ce){for(let Ee=0;Ee<Q;Ee++)$.push({yaw:Di+(Is()-.5)*2.4,x:(Is()-.5)*2.6,y:2.4+a.high,z:(Is()-.5)*1.2,vx:(Is()-.5)*8,vy:Ce+Is()*4.5,vz:(Is()-.35)*6,r:Is()*6,w:(Is()-.5)*9,k:(.55+Is()*.45)*(a.place===2?1.5:1),t:0});for(;$.length>ot*3;)$.shift()}function Tt(Q,Ce){let Ee=a.mode!=="title"&&li-a.run<ol();if(L.visible=Le.visible=Ee,Mt.forEach(Y=>{Y.visible=Ee&&$.length>0}),!Ee)return;a.stage==="gone"&&m.travel();let Be=b(li),Ze=_(li);De.t+=Q,De.hopT+=Q,Ye+=Q,a.chestT=De.t;let et=a.place===2;a.stage==="go"&&a.run>=wy-.4&&(a.stage="chest",De.t=0,document.body.classList.add("chest"),el());let Ot=0,P=0,F=0;if(a.stage==="chest"){let Y=De.t%1.5;P=Y<.5?.45*Kt(Y/.5*Di):0,F=Y<.5?.05*Kt(Y*38):0,Ot=Y<.5?.12*Kt(Y/.5*Di):0}if(a.stage==="open"&&(Ot=1.95,De.t>(et?3.3:De.show||1.5)&&(a.stage="end",De.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),m.ended())),a.stage==="end"&&(Ot=1.95),a.stage==="leap"&&(Ot=De.t>Yu+.05?0:1.95,De.t>Yu*.6&&!De.stuck&&(De.stuck=!0,ja(),m.party(.9)),De.t>Yu+.05&&!De.shut&&(De.shut=!0,De.hopT=0,Hi(),el(),jt(et?3:12,5)),De.t>Yu+1.4)){a.stage="gone";return}De.hopT<.45&&(P=.7*Kt(De.hopT/.45*Di),F=.07*Kt(De.hopT*40)),De.vl+=((Ot-De.lid)*160-De.vl*13)*Q,De.lid=Ci(0,De.lid+De.vl*Q),C.rotation.x=-De.lid,L.position.set(Be,P+a.high,Ze),L.rotation.z=F,Le.position.set(Be,.06+a.high,Ze),Le.scale.setScalar(et?.62:1),$.forEach(Y=>{Y.t+=Q;let oe=Ie(Y.x,Y.z)+(et?0:.16);et&&Y.y<=oe+.01&&Y.vy<=0&&Is()<Q*.55&&(Y.vy=3.4,Y.turn=(Is()-.5)*2),Y.turn&&(Y.yaw+=Y.turn*Q*2,Y.y<=oe&&(Y.turn=0)),(Y.y>oe||Y.vy>0)&&(Y.vy-=12*Q,Y.x+=Y.vx*Q,Y.y+=Y.vy*Q,Y.z+=Y.vz*Q,Y.r+=Y.w*Q,Y.y<oe&&(Y.y=oe,Y.vy=Y.vy<-3?-Y.vy*.35:0,Y.vx*=.5,Y.vz*=.5,Y.vy||(Y.vx=Y.vz=0)))}),$.forEach((Y,oe)=>{if(Y.vy>0)return;let se=.8*Y.k,He=so(7,Q);for(let ct=0;ct<oe;ct++){let Fe=$[ct];if(Fe.vy>0)continue;let bt=Y.x-Fe.x,zt=Y.z-Fe.z,Oe=se+.8*Fe.k,Gt=Math.hypot(bt,zt)||.01;if(Gt>=Oe)continue;let pn=(Oe-Gt)/Gt*.5*He;bt=(bt||.01)*pn,zt*=pn,Y.x+=bt,Y.z+=zt,Fe.x-=bt,Fe.z-=zt}let je=he+se-vi(Y.x),tt=pe+se-vi(Y.z);if(je>0&&tt>0&&(je<tt?Y.x+=(Y.x<0?-je:je)*He*1.6:Y.z+=(Y.z<0?-tt:tt)*He*1.6),et&&a.stage!=="leap"){let ct=Y.x-a.o,Fe=Y.z-(li-a.run),bt=1.3+se-vi(ct),zt=3+se-vi(Fe);bt>0&&zt>0&&(Y.x+=(ct<0?-bt:bt)*He*1.6)}}),Mt.forEach((Y,oe)=>{for(let se=0;se<ot;se++){let He=$[se*3+oe];if(!He)xt.makeScale(0,0,0);else{let je=et?He.landed=He.landed||He.y<Ie(He.x,He.z)+.02:He.y<=.17?1:0;He.flat=(He.flat||0)+(je-(He.flat||0))*so(8,Q),xt.compose(H.set(Be+He.x,He.y,Ze+He.z),et?at.setFromEuler(qt.set(Kt(He.r)*.9*(1-He.flat),He.yaw,rl(He.r)*.9*(1-He.flat))):at.setFromEuler(qt.set(-1.35*He.flat,0,He.r)),$e.setScalar(He.k*io(1,He.t*6)))}Y.setMatrixAt(se,xt)}Y.instanceMatrix.needsUpdate=!0})}let ht=[[wi(4.4,8.4,24),wi(0,3.5,-4)],[wi(7.4,7,8.5),wi(3.9,5.7,-18)],[wi(7.6,8.4,30),wi(-.6,4.3,-2)]],ie={on:!1,p:wi(),l:wi()},ke=0,xe=yy({scene:n,M:e,blob:l,G:a,act:m,X:b,Z:_,seen:ol,camera:g,next:v,onward:d,met:h}),Ge=by({scene:n,M:e,blob:l,sheet:r,geo:t,G:a,act:m,X:b,Z:_,seen:ol,camera:g,next:v,onward:d,met:h}),Xe=My({scene:n,M:e,blob:l,sheet:o,geo:t,G:a,act:m,X:b,Z:_,seen:ol,camera:g,onward:d,met:h}),gt={snag:p("snag",f,n),fish:p("fish",f,n),flower:p("flowerPink",f,n)},At=3.2;for(let Q in gt)gt[Q].visible=!1;let st=null,Dt=0,Ft=null,Yt=wi(),Qt=wi(),En=()=>{if(a.place>1||!d()||a.stage!=="go"||a.mode!=="collect"||a.tall||_e||st)return null;let Q=Ci(a.speed,4),Ce=G&&!G.how&&!h.has(G.d)&&I[a.place].root.visible?G.d:null,Ee=Ce?(Ce.at+1.3-a.run)/Q:9;if(Ee<At&&Ee>.1)return{food:"snag",long:io(.55,Ci(.12,Ee*.7)),who:Ce};if(a.place){let et=xe.hungry(At);return et?{food:"flower",long:.5,who:et}:null}let Be=la.find(et=>a.run<et.at),Ze=Be?(Be.at-a.run)/Q:9;return Be&&!h.has(Be)&&Ze<At+.4&&Ze>.35?{food:"fish",long:.75,who:Be}:null};function Qn(){if(a.place>1)return T().press();let Q=En();return Q?(m.hand(Yt),st={...Q,t:0,from:Yt.clone(),p:Yt.clone(),done:!1},h.add(Q.who),Vu(),m.count("fed"),Q.food==="snag"?(G.how="fed",G.t=0,G.ate=!1,G.wait=Q.long,I[a.place].snack.geometry=t.snag):Q.food==="flower"?xe.feed(Q.long):Q.who.side=a.o>0?-1:1,!0):!1}function Ln(Q,Ce){let Ee=En();Dt+=((Ee?1:0)-Dt)*so(14,Q),a.hold=!!Ee,a.five=a.place>1?T().five:0,a.brace=a.place>1&&T().holding,Ee&&(Ft=Ee.food);for(let Ot in gt)gt[Ot].visible=!1;if(m.hand(Yt),Ft&&Dt>.03&&!st){let Ot=gt[Ft];Ot.visible=!0,Ot.scale.setScalar(.72*Dt),Ot.position.set(Yt.x,Yt.y+(Ft==="flower"?.5:Ft==="fish"?.42:.22)*Dt+.06*Kt(Ce*9),Yt.z),Ot.rotation.set(Ft==="fish"?1.2:0,Ft==="fish"?0:.3,(Ft==="fish"?.35:.16)*Kt(Ce*(Ft==="fish"?24:9)))}if(!st)return;let Be=gt[st.food],Ze=I[a.place].head;st.t+=Q;let et=io(1,st.t/st.long);st.food==="snag"?(V.set(0,-.14,-1.42),Ze.updateWorldMatrix(!0,!1),Ze.localToWorld(V)):st.food==="flower"?xe.mouth(V):V.set(b(st.who.at)+st.who.side*7,.1,_(st.who.at)),st.done||(Qt.copy(st.p),st.p.lerpVectors(st.from,V,et),st.p.y+=Kt(et*Di)*(st.food==="fish"?3:1.5),Be.visible=!0,Be.scale.setScalar(aa(.72,1.05,et)),Be.position.copy(st.p),Be.rotation.set(st.t*9,st.food==="fish"?Di/2*-st.who.side:0,0)),et>=1&&!st.done&&(st.done=!0,st.food==="snag"?(Bd(),Wu()):st.food==="fish"?(xc(),Wu(),m.drops(V,16,4),m.treat(H.copy(V).setY(1),3),m.party(1.2)):(Wu(),m.treat(V,3),m.party(1.2))),st.done&&st.food==="flower"&&xe.root.visible&&st.t<5?(Be.visible=!0,Be.scale.setScalar(1),Be.position.copy(V),Be.position.y-=.35,Be.rotation.set(.5,0,.3*Kt(Ce*6))):st.done&&(st=null)}function Zn(Q){if(a.stage==="shop"&&We&&We.done<0&&We.t>.5){if(Q){let Ee=Se();if(Ee<0)return!0;We.pick=Ee}let Ce=io(Ty,mt.coins);return We.done=0,Me.geometry=t[Ht[We.pick].n],m.pay(Ce,H.set(Pe.position.x,2.4,Pe.position.z)),Bu(Ce),m.price(0),!0}return a.stage==="chest"&&De.t>.4?(a.stage="open",De.t=0,De.vl=6,Qa(),el(),a.place===3?De.show=m.reveal():Kr(),jt(a.place===2?Ae:ot*3,6),m.burst(H.set(b(li),2.6+a.high,_(li)),26,6),a.place!==3&&m.party(2),!0):(a.stage==="open"&&(Ye=0),a.stage!=="go")}return{press:Zn,skipShop(){We&&We.done<0&&(We=null,a.stage="go",document.body.classList.remove("shop"),m.price(0))},pick(Q){We&&We.done<0&&(u.seen=!1,We.pick=Gi(We.pick+Q,0,2),Eo())},fresh(){Mt.forEach((Q,Ce)=>{Q.geometry=ye[a.place][Ce]}),a.high=a.place===2?Qm:0,xe.root.visible=a.place===1,xe.fresh(),Ge.fresh(),Xe.fresh(),h.clear(),st=null,Dt=0,Ft=null,a.hold=!1;for(let Q in gt)gt[Q].visible=!1;G=null,_e=null,qe.clear(),We=Ut=null,Me.visible=I[0].snack.visible=I[1].snack.visible=!1,$.length=0,De={t:0,lid:0,vl:0,hopT:9};for(let Q of k)Q.o=4,Q.y=de,Q.v=Q.vy=Q.froth=Q.pitch=0,Q.duck=null;a.gap=0},speed(Q){if(a.stage!=="go")return 0;if(a.f<0)return Q;let Ce=Ee=>{let Be=Ee-a.run;Be>-3&&(Q=io(Q,Ci(Be*1.5,.8)))};if(a.place===3&&(Q=Xe.speed(Q)),a.lost)for(let Ee of Mc(a))a.run<Ee.at+1.5&&Ce(Ee.at+1.2);return a.run>li-60&&Ce(wy+.2),Q},edge(Q,Ce=a.run){let Ee=8.8,Be=(Ze,et,Ot)=>{let P=vi(Ze-Ce)-et;P<28&&(Ee=io(Ee,aa(Ot,8.8,Ps(Gi(P/28,0,1)))))};for(let Ze of Mc(a))Q>0&&Be(Ze.at,5,5);if(a.place===3)return Xe.edge(Ee,Q,Be),io(Ee,Xe.inner(Q,Ce));if(a.place<2)for(let Ze of al)Ze.side===Q&&Be(Ze.at,9,7.2);for(let Ze of ll(a))Be(Ze.at,9,7.2);return Ee},drift(Q){if(a.f<0)return Q;if(a.run>li-45)return 0;if(a.lost){for(let Ce of Mc(a))if(vi(Ce.at-6-a.run)<16)return 3.3}return a.place===3?Xe.drift(a.mode==="collect"?Xe.wander(Q):Q):a.mode!=="collect"?Q:a.place>1?Ge.drift(Q):(al.forEach(Ce=>{Ce.at-a.run<36&&a.run<Ce.at+3&&(Q=-Ce.side*2)}),a.place?xe.drift(Q):(la.forEach((Ce,Ee)=>{let Be=Ce.at-a.run;Be<40&&Be>-4&&(Be>38&&(a.dodge=k[0].o>0?-1:1),Q=a.plan.cut===Ee?k[0].o:Ce.sharks>1?0:3.3*a.dodge)}),Q))},get lookAtStall(){return!!We},get friend(){return a.f>0&&a.place<2&&I[a.place].root.visible&&U.z<_(a.run-6)?U:null},get cutting(){return!!_e},get tied(){return a.place===3&&Xe.tied},coinAt(Q){if(a.place===3)return 0;if(a.place>1)return Ge.coinAt(Q);let Ce=al.find(Be=>Q>Be.at-30&&Q<Be.at+10);if(Ce)return-Ce.side*3.3;if(!a.place)return 0;let Ee=bo.find(Be=>Q>Be.at-26&&Q<Be.at+9);return Ee?Ee.dir*4.4:0},get hungry(){return!!(a.place>1?T().meal():En())},feed:Qn,shift(Q){U.z+=Q,xe.shift(Q),Ge.shift(Q),Xe.shift(Q),st&&(st.from.z+=Q,st.p.z+=Q)},busy(Q,Ce){return a.place===3?Xe.busy(Q,Ce):(a.place>1?[...Ba,...Ha,...Lu]:[...al,...a.place?za:la]).some(Ee=>Q>Ee.at-42&&Q<Ee.at+14)},step(Q,Ce){ke=Q,Ln(Q,Ce),Z(),ce(Q,Ce),a.place===1&&xe.step(Q,Ce),a.place===2&&Ge.step(Q,Ce),a.place===3&&Xe.step(Q,Ce);let Ee=dt(Q,Ce);return we(Q,Ce),Tt(Q,Ce),Ee},leap(){return a.stage==="leap"?Gi(De.t/Yu,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&De.t>.4&&Ye>.7},poke(){Ye=0},dive(){this.choosing&&(a.stage="leap",De.t=0,m.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),tl())},camera(Q,Ce){if(We)return Q.set(S(We.q)+5.9,3.1,_(We.q.at)+7.6),Ce.set(S(We.q)+6.5,1.95,_(We.q.at)),!0;if(_e&&_e.t<ne+.15)return Q.set(b(a.run)+a.o+8.2,4.2,_(a.run)+6.2),Ce.set(b(a.run)+a.o-.3,1.2,_(a.run)+.2),!0;if(a.place===3&&Xe.camera(Q,Ce))return!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place===2){let Ee=b(li),Be=_(li),Ze=a.stage==="end"?ht[2]:a.stage==="open"&&De.t>.75&&De.t<2.85?ht[1]:ht[0],et=ie.on?1-Cy(-3.4*ke):1;return ie.on=!0,ie.p.lerp(Ze[0],et),ie.l.lerp(Ze[1],et),Q.set(Ee,0,Be).add(ie.p),Ce.set(Ee,0,Be).add(ie.l),!0}if(ie.on=!1,a.stage!=="go"&&a.stage!=="shop"){let Ee=b(li),Be=_(li);return a.stage==="end"?(Q.set(Ee+11.6,6,Be+20.6),Ce.set(Ee-1.3,1.5,Be+3.4)):(Q.set(Ee+9.6,5,Be+16.2),Ce.set(Ee-1.2,2.3,Be+3)),!0}return!1},hint(Q){return a.stage==="chest"&&De.t>1?(Q.set(b(li)+.4,1.2+a.high,_(li)+1.6),!0):We&&We.done<0&&We.t>2.5&&!u.seen?(Ht[We.pick].m.getWorldPosition(Q),Q.y+=.4,!0):!1},showAll(Q){for(let[Ce]of D)Ce.frustumCulled=!Q;xe.showAll(Q),Ge.showAll(Q),Xe.showAll(Q),Q&&(xe.root.visible=!0);for(let Ce of[q,...I.flatMap(Ee=>[Ee.root,Ee.snack,...Ee.shades]),...k.flatMap(Ee=>[Ee.g,Ee.f]),Pe,Je,Me,...Object.values(gt),L,Le,...Mt,...D.flat()])Ce.visible=Q;Q&&$.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:Q=>a.place===3?Xe.gaze(Q):0,tight:(Q,Ce)=>a.place===3&&Xe.tight(Q,Ce)||a.place<3&&vi(Q-ar)<3,low:()=>a.place===3&&a.mode!=="title"?Xe.low():0,test:{sharks:k,critters:xe,wild:Ge,flock:Xe,met:h,FOOD:gt,hp:U,SIP:K,BEASTS:I,get toss(){return st},get bite(){return G},get shop(){return We},get chest(){return De},petals:$,hats:Ht}}}var{sin:ji,cos:uE,max:cl,min:Py,abs:ig,exp:Ly,PI:$u}=Math,ag=(n,e,t)=>n<e?e:n>t?t:n,_i=(n,e,t)=>n+(e-n)*t,ep=(n,e)=>1-Ly(-n*e),hE=n=>(n=ag(n,0,1),n*n*(3-2*n)),sg=n=>(n=ag(n,0,1)-1,1+2.4*n*n*n+1.4*n*n),wc=.53,tp=3.4,rg=.72,ca=-.3,og=.88,np=[0,1.36,2.66],ip=.78;function Dy(n,e,t,i,s){let r=new _t,o=new _t,l=[...qr];r.visible=!1,r.add(o);let a=(f,M,R)=>{let I=new ft(f,M);return I.frustumCulled=!1,R.add(I),I},u=f=>{let M=new _t;return f.add(M),M},g={},m=(f,M,R,I=i)=>{let[N,q]=g[f]||(g[f]=hc(n,e,f,M));return a(N,t.mats[M==="teal"?0:1],R),a(q,I,R),R},p=m("botCab","teal",u(o)),x=m("botNose","teal",u(o)),v=a(n.get("botHips"),i,o),w=m("botHead","teal",u(o),s);w.rotation.order="YXZ";let d=[-1,1].map(f=>{let M=m("botArm","teal",u(o),s),R=u(M);a(g.botFore?g.botFore[0]:(g.botFore=hc(n,e,"botFore","tray"))[0],t.mats[1],R);let I=g.botCuff||(g.botCuff=hc(n,e,"botFore","teal",g.botFore[1]));return a(I[0],t.mats[0],R),a(I[1],s,R),R.position.y=-1.02,{g:M,fore:R,s:f,x:0,z:.2,b:.5}}),h=[-1,1].map((f,M)=>{let R=u(r),I=m(M?"botLegR":"botLegL","tray",u(R)),N=m("botBoot","teal",u(R)),q=[M,M+2].map(U=>({m:a(n.get("wheel"),s,R),from:Sd[U],z:U<2?-.6:.6}));return{g:R,tray:I,boot:N,wheels:q,s:f,x:0,z:0}}),b=a(n.get("key"),s,o),_=0,S=0,T=0,y=0;return{root:r,torso:o,head:w,seat:l,key:b,land(f){S=Py(1,f)},step(f,M,{k:R,speed:I,steer:N=0,lean:q=0,up:U=0,party:V=!1,five:z=0,face:H=0,look:A=0,spin:G=0,roll:B=0,still:D=!1}){let Z=(Pe,Je)=>hE((R-Pe)/(Je-Pe)),ce=sg(Z(.08,.66)),K=Z(.1,.6),X=Z(.3,.66),de=sg((R-.48)/.34),ge=sg((R-.7)/.3),Re=Py(1,I/9)*Z(.8,1),k=Math.floor(_*2);_+=f*(I>.5?.55+.35*Re:0);let ne=ji(_*2*$u)*Re,ue=U>.5&&R>.8?1:0;S*=Ly(-5*f),y+=(ue-y)*ep(12,f);let le=S*uE(S*9)*.16;r.scale.set(_i(1,og,ce)*(1+le*.4),_i(1,og,ce)*(1-le),_i(1,og,ce)*(1+le*.4)),T+=(H-T)*ep(5,f),r.rotation.set(0,T,0),r.position.x=.24*ne*Z(.8,1);let ve=D?.05*ig(ji(M*5.2))+(V?.22*ig(ji(M*7)):0):.1*ig(ne),_e=_i(wc,tp,ce);o.position.set(0,_e+(ve-.16*Z(0,.1)*(1-Z(.1,.3)))*(R<1?R:1),ca),o.rotation.set((.1*Re-.16*y)*Z(.7,1),-.16*ne,(-q*1.4-.1*ne+(D?(V?.1:.03)*ji(M*(V?7:2.1)):0))*Z(.6,1),"YXZ"),p.position.set(0,-wc,-ca),x.position.set(0,-wc,-ca+.95*Z(.34,.74)),v.scale.setScalar(cl(.01,X)),w.position.set(0,_i(.9,1.77,ge),-.34),w.scale.setScalar(cl(.01,ge)),w.rotation.set(-.1*Re+.05*ji(M*2.3)+.12*y,ag(A-N*1.2,-1,1),.07*ji(M*1.7)+.1*ne),d.forEach(Pe=>{let Je=Pe.s*ne,ze=.75*Je,be=.3+.12*Re,Ke=.75+.35*Je;y>.5?(ze=-.2,be=2.35+.18*ji(M*17+Pe.s),Ke=.25):z===Pe.s?(ze=.55,be=1.75+.1*ji(M*9),Ke=.35):V?(ze=.2,be=Pe.s>0?2.45+.35*ji(M*9):1.5+.35*ji(M*7),Ke=Pe.s>0?.35+.3*ji(M*9):.9):D&&(ze=.08*ji(M*2.1),be=.28+.05*ji(M*2.1+Pe.s),Ke=.45);let Qe=ep(11,f);Pe.x+=(ze-Pe.x)*Qe,Pe.z+=(be-Pe.z)*Qe,Pe.b+=(Ke-Pe.b)*Qe,Pe.g.position.set(Pe.s*_i(.5,1.42,de),_i(.9,1.47,de),_i(0,-.25,de)),Pe.g.scale.setScalar(cl(.01,de)),Pe.g.rotation.set(Pe.x,0,Pe.s*Pe.z*Z(.5,.95)),Pe.fore.rotation.set(Pe.b,0,0)}),h.forEach(Pe=>{let Je=cl(0,-Pe.s*ne),ze=cl(0,Pe.s*ne),be=y*Pe.s,Ke=-.42*Je+.16*ze,Qe=.26*Je;y>.01&&(Ke=_i(Ke,.75*be,y),Qe=_i(Qe,.1,y)),D&&V&&(Ke=0,Qe=.1*cl(0,Pe.s*ji(M*7)));let Lt=ep(ue?10:16,f),Nt=Z(.7,1);Pe.x+=(Ke-Pe.x)*Lt,Pe.z+=(Qe-Pe.z)*Lt,Pe.g.position.set(Pe.s*rg,_e,ca),Pe.g.rotation.set(Pe.x*Nt,-Pe.s*.3*Je*Nt,Pe.s*Pe.z*Nt),Pe.tray.position.set(-Pe.s*_i(rg,.6,K),_i(-wc,.1,K),_i(-ca,-1.05,K)),Pe.tray.rotation.x=$u/2*K,Pe.tray.scale.z=_i(1,.77,K),Pe.boot.position.set(0,-tp,-.05),Pe.boot.scale.setScalar(cl(.01,X)),X<1&&(Pe.boot.position.y=_i(-_e+.5,-tp,X)),Pe.wheels.forEach(c=>{let Ht=Z(.12,.6);c.m.position.set(_i(c.from[0]-Pe.s*rg,0,Ht),_i(c.from[1]-_e,.52-tp,Ht)+.5*ji(Ht*$u),_i(c.from[2]-ca,c.z-.05,Ht)),c.m.rotation.x=B})});let qe=Z(.2,.62);b.position.set(0,_i(np[1]-wc,.7,qe)+.6*ji(qe*$u),_i(np[2]-ca,.52,qe)),b.rotation.z=G,b.scale.setScalar(_i(ip,1.15,qe));let dt=Z(.18,.78);return l[0]=_i(qr[0],-1.42,dt),l[1]=_i(qr[1]-wc,1.84,dt)+1.3*ji(dt*$u),l[2]=_i(qr[2]-ca,-.25,dt),Re>.2&&!ue&&Math.floor(_*2)!==k}}}var{sin:Zs,cos:Ny,exp:fE,max:Uy,min:dE,abs:cg,hypot:zy,floor:pE,PI:mE}=Math,lg={surf:[.62,2.29,-.55,0],duck:[0,1.52,-1.9,0],teddy:[0,1.29,-2.8,0],horns:[0,1.62,-2.9,0],cat:[-.3,2.32,-.55,0],sunnies:[0,1.86,-1.4,0],flowers:[0,0,0,1],dog:[.5,1.07,1.72,1],flag:[-1,2.44,.14,1],balloons:[-1.08,1.5,2.5,1],pinwheel:[.96,2.44,.14,1],rocketL:[-1.36,1.18,1.18,1],rocketR:[1.36,1.18,1.18,1]},sp=Object.keys(lg),By=(n,e)=>{let t=new Map,i=[],s=[],r=[],o=[];for(let l=0;l<n.idx.length;l+=3){let a=[n.idx[l],n.idx[l+1],n.idx[l+2]];if(a.every(u=>e(n.pos[u*3],n.pos[u*3+1],n.pos[u*3+2])))for(let u of a){let g=t.get(u);g===void 0&&(g=i.length/3,t.set(u,g),i.push(...n.pos.slice(u*3,u*3+3)),s.push(...n.nrm.slice(u*4,u*4+4)),r.push(...n.col.slice(u*4,u*4+4))),o.push(g)}}return{pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}};function Ju(n,e,t,i=1e9){let{pos:s,idx:r}=n,[o,l,a]=e,[u,g,m]=t,p=i,x=-1;for(let T=0;T<r.length;T+=3){let y=r[T]*3,f=r[T+1]*3,M=r[T+2]*3,R=s[f]-s[y],I=s[f+1]-s[y+1],N=s[f+2]-s[y+2],q=s[M]-s[y],U=s[M+1]-s[y+1],V=s[M+2]-s[y+2],z=g*V-m*U,H=m*q-u*V,A=u*U-g*q,G=R*z+I*H+N*A;if(cg(G)<1e-12)continue;let B=o-s[y],D=l-s[y+1],Z=a-s[y+2],ce=(B*z+D*H+Z*A)/G;if(ce<0||ce>1)continue;let K=D*N-Z*I,X=Z*R-B*N,de=B*I-D*R,ge=(u*K+g*X+m*de)/G;if(ge<0||ce+ge>1)continue;let Re=(q*K+U*X+V*de)/G;Re>1e-4&&Re<p&&(p=Re,x=T)}if(x<0)return null;let[v,w,d]=[r[x]*3,r[x+1]*3,r[x+2]*3],h=[0,1,2].map(T=>s[w+T]-s[v+T]),b=[0,1,2].map(T=>s[d+T]-s[v+T]),_=[h[1]*b[2]-h[2]*b[1],h[2]*b[0]-h[0]*b[2],h[0]*b[1]-h[1]*b[0]],S=zy(..._)||1;return{p:[o+u*p,l+g*p,a+m*p],n:_.map(T=>T/S),d:p}}var Hy=(n,e)=>{let t=0,i=0;for(let{m}of n)t+=m.pos.length/3,i+=m.idx.length;let s=new Float32Array(t*3),r=new Int8Array(t*4),o=new Uint8Array(t*4),l=new Uint16Array(i),a=new fe,u=0,g=0;for(let{m,at:p,q:x,size:v}of n){let w=m.pos.length/3;for(let d=0;d<w;d++)a.fromArray(m.pos,d*3).multiplyScalar(v).applyQuaternion(x).add(p).toArray(s,(u+d)*3),a.set(m.nrm[d*4],m.nrm[d*4+1],m.nrm[d*4+2]).applyQuaternion(x),r[(u+d)*4]=a.x,r[(u+d)*4+1]=a.y,r[(u+d)*4+2]=a.z,r[(u+d)*4+3]=m.nrm[d*4+3];o.set(m.col,u*4);for(let d=0;d<m.idx.length;d++)l[g+d]=m.idx[d]+u;u+=w,g+=m.idx.length}return e({pos:s,nrm:r,col:o,idx:l})},Fy=null,Oy=new fe(0,0,1),ky=new fe(0,1,0);function gE(n,e,t){Fy||=[-.72,-.24,.24].map(r=>{let o=By(n.toyGarland,(a,u,g)=>cg(a-r)<.235&&g>2.62),l=o.pos.slice();for(let a=0;a<l.length;a+=3)l[a]-=r,l[a+1]-=1.33+.05*Zs((r+.72)/.48*2),l[a+2]-=2.745;return{...o,pos:l}});let i=[],s=(r,o)=>{let l=Ju(e,r,o);if(!l)return;let a=i.length,u=new fe(...l.n);u.dot(new fe(...o))>0&&u.negate(),i.push({m:Fy[a%3],at:new fe(...l.p),q:new jn().setFromUnitVectors(Oy,u).multiply(new jn().setFromAxisAngle(Oy,a*1.3)),size:t.size||1})};(t.side||[]).forEach((r,o)=>{for(let l of[-1,1])s([l*4,t.y+(t.wave??.05)*Zs(o*2.2+l),r],[-l,0,0])});for(let[r,o]of t.back||[])s([r,o,6],[0,0,-1]);for(let[r,o]of t.top||[])s([r,6,o],[0,-1,0]);return Hy(i,Pt)}function rp(n,e,{low:t=.9,n:i=42,keep:s=[],size:r=1}){let{pos:o,idx:l}=e,a=[],u=0,g=7,m=()=>(g=g*16807%2147483647)/2147483647,p=[],x=new fe,v=new fe,w=new fe,d=new fe,h=new fe,b=new fe;for(let _=0;_<l.length;_+=3)d.fromArray(o,l[_]*3),h.fromArray(o,l[_+1]*3),b.fromArray(o,l[_+2]*3),u+=v.subVectors(h,d).cross(w.subVectors(b,d)).length(),a.push(u);for(let _=0;_<i*9&&p.length<i;_++){let S=m()*u,T=0,y=a.length-1;for(;T<y;){let N=T+y>>1;a[N]<S?T=N+1:y=N}let f=T*3;d.fromArray(o,l[f]*3),h.fromArray(o,l[f+1]*3),b.fromArray(o,l[f+2]*3);let M=m(),R=m();M+R>1&&(M=1-M,R=1-R),v.subVectors(h,d),w.subVectors(b,d);let I=v.clone().cross(w).normalize();x.copy(d).addScaledVector(v,M).addScaledVector(w,R),!(x.y<t||I.y<-.25||s.some(([N,q,U,V=.62])=>zy(x.x-N,(x.y-q)*.5,x.z-U)<V)||p.some(N=>N.at.distanceToSquared(x)<.2*r*r))&&(Ju(e,[x.x+I.x*.02,x.y+I.y*.02,x.z+I.z*.02],[I.x,I.y,I.z],2.4)||p.push({m:n.woolTuft,at:x.clone(),q:new jn().setFromUnitVectors(ky,I).multiply(new jn().setFromAxisAngle(ky,m()*6)),size:r*(.62+m()*.42)}))}return Hy(p,Pt)}function Vy(n,e,t){let i=lt({lump:.4,freq:.7,round:!0}),s={},r=(f,M,R)=>{let I=new ft(f,i);return R&&I.position.set(...R),I.frustumCulled=!1,M.add(I),I},o=(f,M,R)=>r(n.get(f),M,R);for(let f of sp){let M=new _t,R=new _t;M.rotation.order="YXZ",M.add(R),R.visible=!1,s[f]={seat:M,g:R,t:9}}let l=(f,M,R)=>r(R||n.get(f),s[M].g,lg[M].slice(0,3).map(I=>-I));l("toySurf","surf"),l("toyDuck","duck"),l("toyTeddy","teddy"),l("toyHorns","horns"),l("toyPuss","cat"),l("toySunnies","sunnies");let a=l("toyGarland","flowers"),u=a.geometry,g=s.dog.g,m=o("pup",g),p=o("pupHead",g,[0,.78,-.06]),x=o("pupTail",g,[0,.2,.33]),v=s.flag.g,w=s.balloons.g;o("toyFlag",v),o("balloons",w);let d=s.pinwheel.g;o("pinStick",d);let h=o("pinWheel",d,[0,.9,.07]),b=["rocketL","rocketR"].map((f,M)=>(l("",f,Pt(By(e.toyRockets,R=>M?R>0:R<0))),o("flame",s[f].g,[0,0,.92]))),_=f=>f==="rockets"?[s.rocketL,s.rocketR]:[s[f]],S=new Map,T=f=>{let M=f.c.toys,R={};for(let I of sp){if(I==="flowers"){R[I]=f.id==="ute"?{to:t[1],at:[0,0,0],geo:u}:M.flowers?{to:f.seatFor(M.flowers.on,1),at:[0,0,0],geo:gE(e,f.surface(M.flowers.on),M.flowers)}:null;continue}let N=f.id==="ute"?lg[I]:I==="rocketL"&&M.rockets?[-M.rockets[0],...M.rockets.slice(1)]:I==="rocketR"?M.rockets:M[I];if(!N){R[I]=null;continue}let[q,U,V,z={}]=N;if(f.id==="ute"){R[I]={to:t[z],at:[q,U,V],turn:I==="dog"?-.25:0};continue}if(U===null){let H=z.long||0;U=Uy(...(H?[-H,0,H]:[0]).map(A=>{let G=Ju(f.surface(z.on),[q+Zs(z.turn||0)*A,9,V+Ny(z.turn||0)*A],[0,-1,0]);return G?G.p[1]:-9})),U<-5&&(U=1)}R[I]={to:f.seatFor(z.on,V),at:[q,U,V],...z}}return S.set(f,R),R},y=null;return{all:s,fit(f){if(y===f)return;y=f;let M=S.get(f)||T(f);for(let R of sp){let{seat:I}=s[R],N=M[R];if(!N){I.removeFromParent();continue}N.to.add(I),I.position.set(...N.at),I.rotation.set(N.tip||0,N.turn||0,N.roll||0),I.scale.setScalar(N.size||1),N.geo&&(a.geometry=N.geo)}},show(f){for(let{id:M}of Xs)for(let R of _(M))R.g.visible=f.includes(M)},pop(f){for(let M of _(f))M.g.visible=!0,M.t=0},step(f,M,R,I,N){let q=dE(1,R/9),U=.2+.8*q;for(let V of sp){let z=s[V];z.t>1.2||(z.t+=f,z.g.scale.setScalar(z.t>1.2?1:Uy(.01,1-fE(-z.t*6)*Ny(z.t*15))))}g.visible&&(p.rotation.set(.1*Zs(M*2.3),N*.8,.1*Zs(M*1.3)),x.rotation.z=.7*Zs(M*13),m.rotation.z=-I*.25,g.position.y=.03*cg(Zs(M*9))*q),v.visible&&v.rotation.set(.1*U+.05*Zs(M*7),.35*Zs(M*6)*U,.07*Zs(M*5)-I*.4),w.visible&&w.rotation.set(.32*U+.08*Zs(M*2.7),0,.12*Zs(M*2.1)-I*.6+.12),d.visible&&(h.rotation.z-=f*(1.2+R*1.1)),s.rocketL.g.visible&&b.forEach((V,z)=>{V.scale.set(1,1,.45+.75*q+.18*Zs(M*31+z*2)),V.rotation.z=pE(M*12+z)*1.3%(mE*2)})}}}var{sin:bi,cos:hg,max:lp,min:fg,abs:xE,exp:yE,floor:dg,PI:ds}=Math,op=(n,e)=>1-yE(-n*e),ap=(n,e,t)=>n+(e-n)*t,vE=(n,e,t)=>n<e?e:n>t?t:n,_E=n=>"car"+n[0].toUpperCase()+n.slice(1);function bE(n,e,t){let{pos:i,nrm:s,col:r,idx:o}=n,l=[],a=[],u=[],g=[],m=new Map,p=w=>(i[w*3+2]-e)*t,x=w=>{let d=m.get(w);if(d===void 0){d=l.length/3,m.set(w,d),l.push(i[w*3],i[w*3+1],i[w*3+2]);for(let h=0;h<4;h++)a.push(s[w*4+h]),u.push(r[w*4+h])}return d},v=(w,d)=>{let h=w<d?`${w},${d}`:`${d},${w}`,b=m.get(h);if(b===void 0){let _=p(w)/(p(w)-p(d));b=l.length/3,m.set(h,b);for(let S=0;S<3;S++)l.push(ap(i[w*3+S],i[d*3+S],_));for(let S=0;S<4;S++)a.push(Math.round(ap(s[w*4+S],s[d*4+S],_))),u.push(Math.round(ap(r[w*4+S],r[d*4+S],_)))}return b};for(let w=0;w<o.length;w+=3){let d=[o[w],o[w+1],o[w+2]],h=[];for(let b=0;b<3;b++){let _=d[b],S=d[(b+1)%3];p(_)>=0&&h.push(x(_)),p(_)>=0!=p(S)>=0&&h.push(v(_,S))}for(let b=2;b<h.length;b++)g.push(h[0],h[b-1],h[b])}return Pt({pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(u),idx:l.length/3>65535?new Uint32Array(g):new Uint16Array(g)})}function Gy({kit:n,M:e,ute:t,scene:i,fetchFile:s}){let r=lt({lump:.45,freq:.36,round:!0}),o=lt({lump:.4,freq:.7,round:!0}),l={},a={},u=(w,d,h=o,b)=>{let _=new ft(n.get(w,b),h);return _.frustumCulled=!1,d.add(_),_},g=(w,d)=>{let h=new _t;return d&&h.position.set(...d),w.add(h),h},m=new hi(2,2,5,5);m.rotateX(-ds/2);{let w=m.attributes.uv;for(let d=0;d<w.count;d++)w.setY(d,1-w.getY(d))}let p=new ft(m,Vn(null,.66));p.renderOrder=-3,p.material.depthTest=!1,p.frustumCulled=!1,p.visible=!1,p.position.y=.055,i.add(p);function x(w,d){let h=lc(w),b=_E(w),_=g(t);_.visible=!1;let S=(h.cut===void 0?[0]:[0,1]).map(()=>{let H=g(_);return{g:H,shell:g(H)}}),T=S[S.length-1],y=H=>h.cut===void 0||H<h.cut?S[0]:T,f=h.walks||h.float!==void 0?g(S[0].shell):S[0].shell,M=u(b,f,r),R=(h.wheels||[]).map(([H,A,G,B,D,Z,ce])=>{let K=y(A),X=g(K.g,[H,G,A]),de=u(D,X,o,ce?{hub:h.rims||null}:void 0),ge=G/(D==="wheel"?.52:.5);return de.scale.set(ge*B,ge,ge),{hub:X,w:de,x:H,y:G,z:A,r:G,up:0,steers:Z}}),I=null,N={id:w,c:h,root:_,halves:S,wheels:R,body:f,mate:h.mate,driver:h.driver,mateIn:h.walks||h.float!==void 0?f:y(h.mate[2]).shell,driverIn:h.walks||h.float!==void 0?f:y(h.driver[2]).shell,shadow:d,move:()=>!1,fleece:null,head:null,perch:null,front:0,back:0,seatFor:(H,A)=>H==="head"?N.head:h.walks||h.float!==void 0?f:y(A).shell,surface:H=>e[H==="head"?b+"Head":b],part(H){if(!(h.cut===void 0||H===!M.visible)&&(M.visible=!H,H&&!I&&(I=[-1,1].map((A,G)=>{let B=S[G].shell,D=new ft(bE(e[b],h.cut,A),r),Z=u(b+"Cut",B,o);return D.frustumCulled=!1,B.add(D),Z.position.z=h.cut+A*.059,[D,Z]})),I))for(let A of I)for(let G of A)G.visible=H}};Wy[w]&&(N.move=Wy[w]({car:N,c:h,own:b,add:u,group:g,fine:o,skin:r,kit:n,body:f,root:_}));let{pos:q}=e[b],[U,V,z]=h.perch;N.perch=[U,V??(Ju(e[b],[U,9,z],[0,-1,0])||{p:[0,1.4]}).p[1],z];for(let H=2;H<q.length;H+=3)N.front=lp(N.front,-q[H]),N.back=lp(N.back,q[H]);return N.fleece=new ft(rp(e,e[b],{low:.95,keep:[h.mate,[h.driver[0],h.driver[1]+.6,h.driver[2]]]}),o),N.fleece.frustumCulled=!1,N.fleece.visible=!1,f.add(N.fleece),N}function v(w){return l[w]?Promise.resolve(l[w]):a[w]||=s(`rides/${w}.bin`).then(d=>{for(let[b,_]of Object.entries(tc(d)))e[b]||(e[b]=_);let h=new Bs(new Uint8Array(d,d.byteLength-65536,65536),256,256,Jl);return h.magFilter=Si,h.minFilter=sr,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,l[w]=x(w,h)}).catch(d=>{throw delete a[w],d})}return{load:v,made:l,shade:p,dress(w){p.material.uniforms.map.value=w.shadow,p.scale.set(w.c.shade,1,w.c.shade)}}}var ug=({hip:n,front:e,wide:t,back:i,neck:s,tail:r,beat:o,stride:l=.5,brisk:a=1})=>({own:u,add:g,group:m,body:p,car:x})=>{let v=[[-t,e],[t,e],[-t,i],[t,i]].map(([T,y])=>{let f=m(x.halves[0].shell,[T,n,y]);return g(u+"Leg",f),f}),w=m(p,s),d=m(p,r);g(u+"Head",w),g(u+"Tail",d),w.rotation.order="YXZ",x.head=w;let h=0,b=0,_=0,S=0;return(T,y,f)=>{let M=fg(1,f.speed/9),R=f.speed>.4?(1.1+M*1.9)*a:0,I=dg(h*2),N=f.up>.4,q=f.fun>0?bi((1.6-f.fun)/1.6*ds):0;h+=R*T,v.forEach((z,H)=>{let A=(h+o[H])*2*ds,G=N?H<2?ap(.8,1.4,f.dive):-.8:q&&H<2&&S?1.1*q+.25*bi(y*14+H*3):R?bi(A)*(.14+l*M):0;z.rotation.x+=(G-z.rotation.x)*op(N?9:30,T),z.position.y=n+(N||!R?0:lp(0,hg(A))*.16*M)});let U=R?xE(bi(h*2*ds+.6)):0;S=a>1?1:0,p.position.y=U*.12*M+.02*bi(y*2.1)+.3*q*S,p.rotation.set((R?.03*M*bi(h*4*ds):0)+.2*q*S,0,.022*M*bi(h*2*ds));let V=.5*bi(y*.7)*lp(0,bi(y*.23));return b+=((f.look!==null?vE(f.look,-.8,.8):-f.steer*1.1+V)*(1-f.dive)-b)*op(4,T),_+=((f.shock?.35:.05*bi(y*1.5)+.07*bi(h*4*ds+1)*M+.42*q*(1-S))-.5*f.dive-_)*op(9,T),w.rotation.set(_,b,.04*bi(y*1.9)),d.rotation.set(-.35*M-.1*bi(y*2.3),0,.42*bi(y*3.1)*(.5+.5*bi(y*.9))),!!R&&!N&&dg(h*2)!==I}},SE=[.46,1.46,-.72],ME=[0,1.78,-1.62],wE=[0,-1.42,0],Wy={cow:ug({hip:1.16,front:-.66,wide:.38,back:.98,neck:[0,1.66,-.86],tail:[0,1.8,1.36],beat:[0,.5,.55,.05]}),unicorn:ug({hip:1.28,front:-.62,wide:.29,back:.84,neck:[0,1.72,-.72],tail:[0,1.82,1.22],beat:[0,.5,.55,.05],stride:.62,brisk:1.12}),camel:ug({hip:1.36,front:-.66,wide:.3,back:.88,neck:[0,1.74,-.92],tail:[0,1.8,1.18],beat:[0,.5,.08,.58],stride:.46,brisk:.86}),hover({own:n,add:e,group:t,body:i}){let s=[-.6,.6].map(o=>{let l=t(i,[o,1.52,2]);return e(n+"Fan",l),l}),r=0;return(o,l,a)=>(r+=o*(9+a.speed*1.6+(a.fun>0?14:0)),s.forEach((u,g)=>{u.rotation.z=g?r:-r}),!1)},ship({add:n,group:e,body:t}){let i=[-.92,.92].map(s=>{let r=e(t,[s,.7,1.9]);return n("flame",r).scale.setScalar(1.35),r});return(s,r,o)=>{let l=fg(1,o.speed/9)+(o.fun>0?.8:0);return i.forEach((a,u)=>{a.scale.set(1,1,.45+.75*l+.18*bi(r*31+u*2)),a.rotation.z=dg(r*12+u)*1.3%(ds*2)}),!1}},digger({c:n,own:e,add:t,group:i,fine:s,root:r,car:o}){let l=i(o.halves[0].shell,SE),a=i(l,ME),u=i(a,wE);t(e+"Boom",l),t(e+"Dipper",a),t(e+"Bucket",u);let g=0,m=0,p=0,x=0,v=26,w=1.32,d=.345,h=2*ds*d+4*w,b=t(e+"Pad",r).geometry;r.children.pop();let _=[0,1].map(T=>{let y=new Fi(b,s,v*2);return y.frustumCulled=!1,y.instanceMatrix.setUsage(Pa),o.halves[T].g.add(y),y}),S=new ir;return(T,y,f)=>{x+=f.speed*T;let M=fg(1,f.speed/9),R=f.fun>0?bi((1.6-f.fun)/1.6*ds):f.party?.5+.5*bi(y*6):0,I=f.dive,N=op(9,T);g+=(-.1+.05*bi(y*1.3)+.03*M*bi(y*9)+.34*R+.3*I-g)*N,m+=(.36+.06*bi(y*1.3+1)-.62*R+.5*I-m)*N,p+=(.3+.05*bi(y*1.7)+1.05*R-p)*N,l.rotation.set(-g,-f.steer*.5,0),a.rotation.x=m,u.rotation.x=-p;let q=[0,0];for(let U=0;U<v*2;U++){let V=(U%v/v*h-x)%h;V<0&&(V+=h);let z,H,A;if(V<2*w)z=2*d,H=w-V,A=0;else if(V<2*w+ds*d){let B=(V-2*w)/d;z=d+d*hg(B),H=-w-d*bi(B),A=B}else if(V<4*w+ds*d)z=0,H=-w+V-2*w-ds*d,A=ds;else{let B=(V-4*w-ds*d)/d;z=d-d*hg(B),H=w+d*bi(B),A=ds+B}let G=H<n.cut?0:1;S.position.set(U<v?-.82:.82,z+.075,H),S.rotation.set(A,0,0),S.updateMatrix(),_[G].setMatrixAt(q[G]++,S.matrix)}return _.forEach((U,V)=>{U.count=q[V],U.instanceMatrix.needsUpdate=!0}),!1}}};var{sin:ps,cos:qy,max:Xy,min:EE,abs:Yy,exp:TE,PI:Ec}=Math,Zu=(n=0,e=0,t=0)=>new fe(n,e,t),Ku=(n,e)=>1-TE(-n*e),ju=(n,e,t)=>n+(e-n)*t,pg=.55,Qu={mate:[0,2.76,.86],driver:[0,2.66,-.22]},AE=[[-1,-.9],[1,-.9],[-1,2],[1,2]],RE=[0,.5,.55,.05];function $y(n){let e=new _t,t=new _t,i=new _t,s=new _t,r=[Zu(),Zu(),Zu(),Zu()],o=lt({lump:.5,freq:.2,round:!0}),l=lt({lump:.4,freq:.6,round:!0}),a=(h,b,_)=>{let S=new ft(n.get(h),b);return S.frustumCulled=!1,_.add(S),S};e.add(t,s),t.scale.setScalar(pg),t.add(i),a("rideBody",o,i),a("dinoNeck",lt({lump:.5,freq:.2,round:!0,neck:r}),i);let u=new _t;u.rotation.order="YXZ",i.add(u),a("dinoHead",l,u);let g=a("dinoJaw",l,u);g.position.y=-.08;let m=AE.map(([h,b])=>{let _=new _t;return _.position.set(h,3,b),a("rideLeg",o,_),t.add(_),_}),p=a("saddle",lt({lump:.4,freq:.5,round:!0}),s),x=Zu(0,8.3,-4.9),v=0,w=0,d=0;return e.visible=!1,{root:e,deck:s,head:u,hide(h){let b=h.rideBody,_=h.saddle,S=b.pos.length/3;return{pos:new Float32Array([...b.pos.map(T=>T*pg),..._.pos]),idx:new Uint32Array([...b.idx,...[..._.idx].map(T=>T+S)])}},colour(h){p.geometry=n.get("saddle",{blanket:h})},step(h,b,{speed:_,steer:S,up:T,shock:y,party:f,look:M,dive:R=0,low:I=!1}){let N=EE(1,_/9),q=_>.4?.9+N*1.75:0,U=Math.floor(v*2);v+=q*h;let V=.12+.46*N,z=T>.4;m.forEach((Z,ce)=>{let K=(v+RE[ce])*2*Ec,X=z?ce<2?ju(.75,1.5,R):-.75:q?ps(K)*V:0;Z.rotation.x+=(X-Z.rotation.x)*Ku(z?9:30,h),Z.position.y=3+(z||!q?0:Xy(0,qy(K))*.42*N)});let H=q?Yy(ps(v*2*Ec+.6)):0,A=H*.34*N+.05*ps(b*2.1);i.position.y=A,i.rotation.set(q?.035*N*ps(v*4*Ec):0,0,.03*N*ps(v*2*Ec)),s.position.y=A*pg,s.rotation.set(i.rotation.x*.8,0,i.rotation.z*.8);let G=.55*ps(b*.7)*Xy(0,ps(b*.23)),B=M!==null?M:-S*1.5+G;d+=(B-d)*Ku(4,h),x.x+=(-ps(d)*2.6-x.x)*Ku(5,h),x.y+=((y?9:(I?6.6:8.3)+.35*ps(v*4*Ec)*N+.15*ps(b*1.4))-x.y)*Ku(8,h),x.z=ju(I?-5.3:-4.9,-4.2,Yy(ps(d))),R&&(x.x*=1-R,x.y=ju(x.y,3.7,R),x.z=ju(x.z,-7.2,R),d*=1-R),u.position.copy(x);let D=y?.35:-.12+.1*ps(v*4*Ec+1)*N;return u.rotation.set(D,d*.9,.06*ps(b*1.9)),w+=((y||f?.55+.2*ps(b*14):.1+.05*ps(b*2.4))-w)*Ku(14,h),g.rotation.x=-w,r[0].set(0,3.55,.1),r[3].copy(x),r[2].set(x.x+ps(d)*1.9,x.y+.7*(1-R),x.z+qy(d)*2.2),r[1].set(x.x*.12,ju(I?5.9:6.6,3.7,R),-2.7),q&&!z&&Math.floor(v*2)!==U}}}var{sin:Jn,cos:ha,max:qi,min:Ao,abs:Ni,exp:Zy,sign:Tc,hypot:mg,atan2:Ac,random:gg,floor:Jy,PI:dr}=Math,eh=(n=0,e=0,t=0)=>new fe(n,e,t),Qi=(n,e,t)=>n<e?e:n>t?t:n,Ls=(n,e)=>1-Zy(-n*e),up=(n,e,t)=>n+(e-n)*t,ul=n=>(n=Qi(n,0,1),n*n*(3-2*n)),ua={hip:[.27,.6,.04],arm:[.36,1.02,-.2],tail:[0,.72,.3],neck:[0,1.22,-.06],jaw:[0,.2,-.14]},cp=1.12;function CE(n){let e=lt({lump:.4,freq:.6,round:!0}),t=new _t,i=new _t,s=(y,f)=>{let M=new _t;return M.position.set(...y),f.add(M),M},r=(y,f,M)=>{let R=new ft(n.get(y),e);return R.frustumCulled=!1,M&&(R.scale.x=-1),f.add(R),R};t.scale.setScalar(cp),t.add(i),r("babyBody",i);let o=s(ua.tail,i),l=s(ua.neck,i),a=s(ua.jaw,l);r("babyTail",o),r("babyHead",l),r("babyJaw",a);let u=r("babyLids",l);o.rotation.order=l.rotation.order="YXZ";let g=r("eggTop",l);g.scale.setScalar(.66),g.position.set(.04,.34,.1),g.rotation.set(-.12,.4,-.1);let m=(y,[f,M,R],I)=>[-1,1].map(N=>{let q=s([N*f,M,R],I);return r(y,q,N<0),q}),p=m("babyLeg",ua.hip,t),x=m("babyArm",ua.arm,i),v=0,w=0,d=0,h=2,b=0,_=0,S=0,T=eh();return{root:t,head:l,cap:g,mouth:T,skin:e,land(y=1){d=y},step(y,f,{speed:M,up:R,rise:I=0,trick:N=0,kind:q=0,swim:U=0,want:V=0,look:z=[0,0],glad:H=!1,steer:A=0}){let G=Ao(1,M/7),B=R>.12&&!U,D=U?2:M>.4?1.7+G*2:0,Z=Jy(v*2);v+=D*y;let ce=v*2*dr,K=1-G;d*=Zy(-6*y);let X=d*ha(d*9)*.22+(B?-Qi(I*.02,-.1,.12):0)-.02*Jn(f*2.6)*K,de=B||U?0:Ni(Jn(ce))*.13*G+(H?Ni(Jn(f*8))*.2:0);t.scale.set(cp*(1+X*.55),cp*(1-X),cp*(1+X*.55)),i.position.y=de;let ge=B?-.1:-.2*G;return i.rotation.set(up(ge,.5,U),0,.07*Jn(ce)*G-A*.16+(H?.1*Jn(f*8):0)),p.forEach((Re,k)=>{let ne=ce+k*dr,ue=U?Jn(ne)*.7+.5:B?k?.7:-.5:D?Jn(ne)*.95*G:0;Re.rotation.x+=(ue-Re.rotation.x)*Ls(B?12:40,y),Re.position.y=ua.hip[1]+(B||U||!D?de*.8:qi(0,ha(ne))*.2*G),Re.position.z=ua.hip[2]+(B?0:.03)}),x.forEach((Re,k)=>{let ne=k?1:-1,ue=H?2.5+.35*Jn(f*13+k):B?1.9:0,le=ue||(U?1+.7*Jn(ce+k*dr):.35+.45*Jn(ce+k*dr)*G+.08*Jn(f*2.2+k));Re.rotation.x+=(le-Re.rotation.x)*Ls(16,y),Re.rotation.z+=((ue?ne*.55:ne*.22)-Re.rotation.z)*Ls(12,y)}),S+=(H?9:2.6+5*G)*y,o.rotation.set(-.1+(B?-.35:0)+.1*Jn(ce*2)*G,(.22+.16*G+(H?.3:0))*Jn(S)+A*.35,0),b+=(Qi(z[0],-1.1,1.1)-b)*Ls(7,y),_+=(Qi(z[1],-.5,.6)-_)*Ls(7,y),l.position.y=ua.neck[1]+de*.12,l.rotation.set(-i.rotation.x*.85+_+.06*Jn(ce*2+.8)*G+(H?.16:0),b-A*.2,.09*Jn(f*1.7)*K-i.rotation.z*.7),w+=(qi(V,H?.55:.07+.05*Jn(f*2.4))-w)*Ls(22,y),a.rotation.x=-w,(h-=y)<0&&(h=1.6+gg()*3.2),u.visible=h<.12,i.updateWorldMatrix(!0,!0),T.set(0,.22,-.62).applyMatrix4(l.matrixWorld),!B&&!U&&!!D&&Jy(v*2)!==Z}}}function Ky(n,{G:e,ute:t,scene:i,shade:s,camera:r,coins:o,coinX:l,coinS:a,ours:u,ahead:g,roadX:m,roadSlope:p,gap:x,fork:v,act:w,sound:d,level:h,rivers:b,FOLLOW:_,END:S}){let T=CE(n),{root:y}=T,f=(k,ne=i)=>{let ue=new ft(n.get(k),T.skin);return ue.frustumCulled=!1,ue.visible=!1,ne.add(ue),ue},M=new _t,R=new _t;i.add(M),M.add(R),R.add(y),M.visible=!1;let I=f("eggWhole"),N=[f("eggTop"),f("eggBottom")].map(k=>({m:k,t:9,v:eh(),r:eh()})),q=eh(),U=eh(),V=12,z=1.5,H=12,A={on:!1,player:!1,idle:99,x:0,y:0,press:0,run:6,o:-3,vs:0,vo:0,h:0,vh:0,yaw:0,kind:0,air:0,long:.85,twist:0,eat:0,hatch:-1,capT:0,swim:0,wet:!1,happy:0,side:-1,target:null,leapt:null,squeak:0,ride:0,mouth:T.mouth,root:M,tot:T,egg:I,fresh(k,ne){Object.assign(A,{on:k,idle:A.player?0:99,vs:0,vo:0,h:ne?13:0,vh:ne?-1:0,yaw:0,twist:0,eat:0,swim:0,wet:!1,happy:ne?1.6:0,side:-1,run:e.run+5.5,o:e.mode==="title"?0:-3.2,target:null,leapt:null,ride:0,hatch:k&&!ne&&e.mode!=="title"?0:-1,press:0,air:ne?.01:0,long:1.2,kind:0}),T.cap.visible=A.hatch>=0,A.capT=0;for(let ue of N)ue.t=9;I.visible=!1,M.visible=k&&A.hatch<0,s.visible=!1},join(){A.on||e.stage!=="go"||(A.fresh(!0,!1),A.side=e.o>0?-1:1,A.run=e.run+7*e.f,A.o=Qi(e.o+A.side*3.4,-6,6),A.hatch=-.55,d.whee())},takes(k,ne,ue,le){if(!A.on||A.hatch>=0||A.leapt||e.stage!=="go")return!1;let ve=ne-M.position.x,_e=ue-(e.s+A.run-e.run);return k.kind==="loon"?Ni(ve)<1.9&&Ni(_e)<1.9&&A.h>.35&&k.low:k.kind!=="high"&&Ni(ve)<1.5&&Ni(_e)<1.5&&A.h<le+.6},ate(){A.eat=.22,A.happy=qi(A.happy,0),d.nibble()},hop(k=1){if(A.on){if(A.hatch>=0){A.hatch=qi(A.hatch,.9);return}A.squeak<=0&&(d.squeak(A.kind),A.squeak=.16),A.h<.05||A.swim>.5?(A.vh=7.4*k,A.h=qi(A.h,.01),A.air=.001,A.long=2*A.vh/17,A.kind=(A.kind+1)%4,A.swim>.5&&w.drops(q.copy(M.position).setY(.2),9,2.6),A.capT>1.5&&T.cap.visible&&X()):A.twist<=0&&(A.twist=.5),A.eat=qi(A.eat,.2)}},step(k,ne){if(!A.on)return;let ue=e.mode!=="title",le=e.back?-1:1,ve=(A.run-e.run)*e.f,_e=A.o-e.o;for(A.squeak-=k,A.idle+=k,(Ni(A.x)>.25||Ni(A.y)>.25||A.press)&&(A.idle=0);A.press>0;)A.press--,A.hop();for(let he of N)de(he,k);if((A.hatch>=0||A.hatch<-.01&&A.hatch>-.9)&&(ge(k,ne,ve),A.hatch>=0||I.visible))return;let qe=A.player&&A.idle<H,dt=e.stage==="chest"||e.stage==="open"||e.stage==="end",Pe=h().cutting,Je=e.stage==="shop",ze=0,be=0,Ke=e.stage!=="go"||Pe;if(qe&&ue&&!dt&&!Pe?(ze=A.x*le,be=-A.y*le*e.f):ue&&!Ke&&([ze,be]=G(ve)),!ue){B(k,ne,0,e.speed);return}if(A.leapt||e.stage==="leap"||e.stage==="gone"){Re(k,ne);return}if(dt||Pe||Je){let he=dt?K:Je?[9.5,5.4]:[8.4,-2.6],pe=he[1]+(qe&&dt?A.x*.8:0),Le=pe-A.o,nt=he[0]-ve,ye=mg(Le,nt),Ae=Ao(7,ye*4);A.vs+=((ye>.05?nt/ye*Ae*e.f:0)-A.vs)*Ls(10,k),A.vo+=((ye>.05?Le/ye*Ae:0)-A.vo)*Ls(10,k),A.run+=A.vs*k,A.o+=A.vo*k,B(k,ne,A.vo,A.vs);return}let Qe=e.f*e.speed*(e.turn>0?ha(e.spin)*e.f:1),Lt=Ao(V,(S-3.4-e.run)*e.f>0&&e.f>0?qi(z,S-3.6-e.run):V),Nt=e.tall,c=Nt?13:7.6,Ht=Qe+be*7*e.f,We=ze*8.4,Ut=ve,re=Qi(Ut,z,Lt)-Ut;re&&(Ht=Qe+e.f*Qi(re*5,-14,16)+(Tc(re)===Tc(be)?be*3*e.f:0));let Me=qi(3.4,r.aspect*.4245*(qi(Ut,0)+8.6)-1.5),we=_*e.o,Se=qi(-Ao(7,h().edge(-1,A.run)+.4),e.peek>.3?-9:we-Me),L=Ao(Ao(7,h().edge(1,A.run)+.4),e.peek>.3?9:we+Me),C=Nt?2.5:2.1,O=Ut<c&&Ut>-e.reach[1]-.8;if(O&&Ni(_e)<C){let he=Ni(ze)>.3?Tc(ze):_e?Tc(_e):A.side;(he>0?L-e.o<C+.1:e.o-Se<C+.1)&&(he=-he),he*_e<0&&Ut<e.reach[0]+.8?(Ht=Qe+e.f*9,We=-he*qi(0,1.9-Ni(_e))*6):We=he*qi(Ni(We),6.5+(e.vo*he>0?Ni(e.vo):0))}A.o<Se?We=qi(We,Ao(9,(Se-A.o)*5)):A.o>L?We=Ao(We,qi(-9,(L-A.o)*5)):We=Qi(We,(Se-A.o)*6,(L-A.o)*6),O&&Ni(_e)<C&&(A.o<=Se+.2||A.o>=L-.2)&&(Ht=Qe+e.f*9),A.vs+=(Ht-A.vs)*Ls(9,k),A.vo+=(We-A.vo)*Ls(11,k),A.run+=A.vs*k,A.o+=A.vo*k,Ni(_e)>1&&(A.side=Tc(_e));{let he=(A.run-e.run)*e.f,pe=A.o-e.o;if(he>-e.reach[1]&&he<e.reach[0]&&Ni(pe)<1.65)if(A.o>L-.3&&pe>0||A.o<Se+.3&&pe<0)A.run+=e.f*(e.reach[0]-he)*Ls(12,k);else{let Le=Tc(pe||A.side)*1.65-pe;A.o+=Ni(Le)<.5?Le:Le*Ls(16,k)}}B(k,ne,A.vo,A.vs)},showAll(k){M.visible=I.visible=s.visible=T.cap.visible=k;for(let ne of N)ne.m.visible=k}},G=k=>{let ne=null,ue=1e9;for(let _e of o){if(_e.gone||_e.fly>=0||_e.pay>=0||_e.drop<1||!u(_e)||_e.kind==="high"||_e.kind==="loon"&&!_e.low)continue;let qe=g(_e)-k;if(qe<-.5||qe>26)continue;let dt=qe+(_e.baby?0:9)+Ni(_e.o-A.o)*.7;dt<ue&&(ue=dt,ne=_e)}ne&&ne.kind==="loon"&&g(ne)-k<2.6&&A.h<.05&&Ni(ne.o-A.o)<1.6?A.hop():A.h<.05&&e.time>(A.again||0)&&(A.again&&A.hop(.85),A.again=e.time+5+gg()*6);let le=ne?ne.o:e.o+A.side*3.4,ve=5.2+1.6*Jn(e.time*.6);return[Qi((le-A.o)*.7,-.85,.85),Qi((ve-k)*.4,-.8,.8)*1]};function B(k,ne,ue,le){let ve=e.s+A.run-e.run,_e=e.mode!=="title",qe=_e&&b(e).some(Se=>Ni(A.run-Se.at)<4.6),dt=e.stage!=="go"&&_e;_e||(A.run=e.run+ce[0],A.o=ce[1]),qe!==A.wet&&(A.wet=qe,d.splash(),w.drops(q.copy(M.position).setY(.2),12,3));let Pe=qe&&A.h<.3?1:0;if(A.swim+=(Pe-A.swim)*Ls(10,k),qe&&(A.drip=(A.drip||0)-k)<0&&(A.drip=.06,w.drops(q.set(M.position.x+(gg()-.5)*.9,.12,M.position.z+.4),1,1.4,!0)),(A.h>0||A.vh>0)&&(A.vh-=17*k,A.h+=A.vh*k,A.air+=k,A.h<=0)){let Se=-A.vh;A.h=A.vh=0,A.air=0,T.land(Ao(1,Se/7)),qe?(w.drops(q.copy(M.position).setY(.2),10,2.8),d.splash()):(d.pat(),w.puffs(q.copy(M.position),3))}let Je=m(ve)+A.o,ze=p(ve),be=mg(le,ue),Ke=_e&&(e.party>0||A.happy>0||A.ride>.9)&&A.h<.05;A.happy-=k,A.eat-=k,A.twist=qi(0,A.twist-k),T.cap.visible&&(A.capT+=k);let Qe=_e?be>1.2?Ac(-(ze*le+ue),le):dt||e.speed<.5?Ac(-(r.position.x-Je),-(r.position.z+ve)):A.yaw:.12*Jn(ne*.8);A.yaw+=Ac(Jn(Qe-A.yaw),ha(Qe-A.yaw))*Ls(be>1.2?12:6,k);let Lt=A.air>0?Qi(A.air/A.long,0,1):0,Nt=A.kind===1&&Lt?-2*dr*ul((Lt-.1)/.8):0,c=(A.kind===2&&Lt?2*dr*ul((Lt-.05)/.85):0)+(A.twist>0?2*dr*ul(1-A.twist/.5):0);M.position.set(Je,A.h-.72*A.swim+.07*A.swim*Jn(ne*5),-ve),M.rotation.set(0,A.yaw+c,0),R.position.y=.95*(1-ha(Nt)),R.position.z=-.95*Jn(Nt),R.rotation.x=Nt,M.visible=!0;let Ht=e.fly&&e.fly.on?1:0;if(A.ride+=Qi(Ht-A.ride,-k/.5,k/.35),A.ride>0){U.set(...e.perch).applyMatrix4(t.matrixWorld);let Se=ul(A.ride);M.position.lerp(U,Se),M.position.y+=1.6*Jn(Se*dr),A.h=0}let We=null,Ut=9;if(_e&&!dt)for(let Se of o){if(Se.gone||Se.fly>=0||!u(Se)||Se.kind==="high")continue;let L=mg(a(Se)-ve,Se.o-A.o);L<Ut&&(a(Se)-ve)*e.f>-.5&&(Ut=L,We=Se)}let re=.5*Jn(ne*.9)*qi(0,Jn(ne*.31)),Me=0;if(We){U.set(l(We)-Je,0,ve-a(We));let Se=Ac(-U.x,-U.z)-A.yaw;re=Ac(Jn(Se),ha(Se)),Me=We.kind==="loon"?.35:0}_e||(re=-.75+.2*Jn(ne*.7),Me=.05),T.step(k,ne,{speed:be,up:A.h,rise:A.vh,swim:A.swim,want:A.eat>0?.62:We&&Ut<4?.5:0,look:[re,Me],glad:Ke,steer:Qi(ue/9,-1,1)*e.f})&&_e&&d.patter(A.foot=!A.foot);let we=qi(0,A.h);s.visible=A.swim<.4&&A.ride<.3,s.position.set(Je+D*we,.056,-ve+Z*we),s.rotation.y=A.yaw,s.scale.setScalar(Qi(1-we*.1,.6,1))}let D=0,Z=0;A.light=k=>{D=-k[0]*.6,Z=-k[2]*.6};let ce=[5.3,-.5],K=[4.6,3.9];function X(){T.cap.visible=!1;let k=N[0];T.cap.getWorldPosition(k.m.position),Object.assign(k,{t:0,k:.74}),k.v.set(A.side*2.4,5.5,-e.speed*e.f*.9),k.r.set(5,2,-4),k.m.rotation.set(0,0,0),k.m.visible=!0}function de(k,ne){if(k.t>2.4){k.m.visible=!1;return}k.t+=ne,k.v.y-=15*ne,k.m.position.addScaledVector(k.v,ne),k.m.position.y<.1&&k.v.y<0&&(k.m.position.y=.1,k.v.set(k.v.x*.6,-k.v.y*.4,k.v.z*.55),k.r.multiplyScalar(.5)),k.m.rotation.x+=k.r.x*ne,k.m.rotation.y+=k.r.y*ne,k.m.rotation.z+=k.r.z*ne,k.m.scale.setScalar(k.k*Qi((2.4-k.t)*2.5,.001,1))}function ge(k,ne,ue){let le=A.hatch;A.hatch+=k;let ve=A.hatch,_e=1.12,qe=e.speed*e.f;A.run+=(qe+Qi(5.5-ue,-3,3)*e.f)*k;let dt=e.s+A.run-e.run,Pe=m(dt)+A.o,Je=ve<0?40*ve*ve:0,ze=ve>0&&ve<.3?.7*Jn(ve/.3*dr):0;le<0&&ve>=0&&(d.thud(),w.puffs(q.set(Pe,0,-dt),5)),A.roll=(A.roll||0)-qe*k/.9;let be=ve>.35?.22*Jn(ve*38):0;I.visible=!0,I.scale.setScalar(_e),I.rotation.set(0,p(dt)*-1,be);let Ke=.8*_e;if(I.rotation.x=ve<1?A.roll%(2*dr):0,I.position.set(Pe,Je+ze+Ke-Ke*ha(I.rotation.x),-dt-Ke*Jn(I.rotation.x)),M.visible=!1,s.visible=ve>-.1,s.position.set(Pe,.056,-dt),s.scale.setScalar(.72),s.rotation.y=0,ve>1.25){I.visible=!1,A.hatch=-1,A.idle=A.player?0:99,A.vs=qe,A.happy=1.2,A.vh=7.4,A.h=.1,A.air=.001,A.long=.87,A.kind=0,A.yaw=p(dt)*-1;let Qe=N[1];Qe.m.position.set(Pe,.2,-dt),Object.assign(Qe,{t:0,k:_e}),Qe.v.set(-A.side*1.6,3.2,-qe*.7),Qe.r.set(-3,1,3),Qe.m.rotation.set(0,0,0),Qe.m.visible=!0,T.cap.visible=!0,A.capT=0,d.crack(),d.squeak(0),w.burst(q.set(Pe,1.2,-dt),12,5),w.count("hatch")}}function Re(k,ne){A.leapt||(A.leapt={t:0,o:A.o,run:A.run});let ue=A.leapt,le=ue.t;ue.t+=k;let ve=Qi((ue.t-.05)/.85,0,1);if(le||d.squeak(2),ve>=1){M.visible=s.visible=!1;return}let _e=up(ue.run,S-.1,ul(ve)),qe=up(ue.o,0,ul(ve));A.run=_e,A.o=qe;let dt=e.s+_e-e.run;A.h=0;let Pe=ve<.55?(e.high+4.6)*Jn(ve/.55*dr/2):up(e.high+4.6,e.high+.4,((ve-.55)/.45)**2);M.position.set(m(dt)+qe,Pe,-dt),M.rotation.set(0,Ac(-(0-ue.o),qi(.5,S-ue.run)),0),R.rotation.x=-2*dr*ul((ve-.15)/.7),R.position.set(0,.95*(1-ha(R.rotation.x)),-.95*Jn(R.rotation.x)),s.visible=!1,T.step(k,ne,{speed:0,up:2,rise:2,want:.6})}return A}var IE=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],hl=(n,e)=>{let t=String(e);n.dataset.n!==t&&(n.dataset.n=t,n.setAttribute("aria-label",t),n.setAttribute("role","img"),n.replaceChildren(...[...t].map(i=>{let s=document.createElement("i"),r=IE[i];return s.className="digit",s.style.backgroundPosition=`${i*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var es=n=>document.getElementById(n),{sin:ts,cos:hp,PI:fl,min:fp,max:jy,exp:ev,abs:Qy}=Math,xg=(n,e)=>1-ev(-n*e),dp=["hat","hair","top","legs"],PE={hat:As,hair:cc,top:qa,legs:uc};function tv({kit:n,near:e,blob:t,shadowMap:i,ute:s,paint:r,toys:o,onDone:l,onCoins:a,worn:u}){let g=new wa,m=new Ji(17,16/9,1,200),p=es("builder"),x=new ft(new hi(2,2),new Ai({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:Ct.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));x.renderOrder=-10,x.frustumCulled=!1,g.add(x);let v=lt({lump:.4,freq:.7,round:!0}),w=Ou(e,v),d=new ft(n.get("stand"),lt({lump:.4,freq:.4,round:!0}));g.add(w.root,d);let h=new hi(1,1);h.rotateX(-fl/2);let b=new ft(h,Vn(t,.8));b.position.y=.012,b.renderOrder=-4,d.renderOrder=-8,g.add(b);let _=new Qc(3.7,40);_.rotateX(-fl/2);{let ue=_.attributes.position,le=xo.ute;for(let ve=0;ve<ue.count;ve++)_.attributes.uv.setXY(ve,(ue.getX(ve)/le+1)/8,1-(ue.getZ(ve)/le+1)/8)}let S=new ft(_,Vn(i,.8));S.renderOrder=-4,g.add(S);let T=new fe(0,-1,0),y=new fe,f=new jn,M=new fe,R={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},I=(ue,le)=>{let ve=document.createElement("div");ve.innerHTML=ue;let _e=ve.firstElementChild;return le.appendChild(_e),_e},N=dp.flatMap((ue,le)=>[-1,1].map(ve=>{let _e=I(`<button class="arr r${le} ${ve<0?"l":""}" aria-label="${ve<0?"previous":"next"} ${ue}"><img src="${p.dataset.arrow}" alt=""></button>`,p);return _e.onclick=()=>de(ue,ve),_e}));dp.forEach((ue,le)=>{let ve=I(`<img class="what r${le}" src="${p.dataset[ue]}" alt="">`,p);ve.onclick=()=>de(ue,1)});let q=Array.from({length:12},(ue,le)=>{let ve=I('<button class="tile"><i></i><span></span></button>',es("shelf"));return ve.onclick=()=>Re(le),ve}),V=["skin","tint","dye"].map(ue=>{let le=es("pot-"+ue);return le.onclick=()=>k(ue),le}).map(ue=>{let le=ue.querySelector("canvas"),ve=le.getContext("2d"),_e=new Image,qe="#fff",dt=()=>{if(!_e.naturalWidth)return;let[Pe,Je]=[le.width,le.height];ve.globalCompositeOperation="source-over",ve.clearRect(0,0,Pe,Je),ve.drawImage(_e,0,0,Pe,Je),ve.globalCompositeOperation="multiply",ve.fillStyle=qe,ve.fillRect(0,0,Pe,Je),ve.globalCompositeOperation="destination-in",ve.drawImage(_e,0,0,Pe,Je)};return _e.onload=dt,_e.src=le.dataset.pot,Pe=>{Pe!==qe&&(qe=Pe,dt())}}),z=[0,1,2].map(ue=>{let le=es("who"+ue);return le.onclick=()=>{R.who!==ue&&(D(),ce(ue),hr())},le});es("done").onclick=()=>{D(),Z(),l()},es("buy").onclick=ne,es("tabpaint").onclick=()=>H(!1),es("tabtoys").onclick=()=>H(!0);let H=ue=>{R.box!==ue&&(D(),R.box=ue,R.back=!1,hr(),K())},A=ue=>!ue.price||mt.owned.includes(ue.id),G=ue=>pc.find(le=>le.id===ue&&!A(le)),B=()=>R.who===2?Tr.find(ue=>ue.id===R.ute&&!A(ue)):R.look&&["hat","top","legs"].map(ue=>G(R.look[ue])).find(Boolean);function D(){if(R.who===2)B()&&(R.ute=mt.ute),mt.ute=R.ute,r.set(R.ute);else if(R.look){for(let ue of["hat","top","legs"])G(R.look[ue])&&(R.look[ue]=R.before[ue]);mt.looks[R.who]=R.look}}let Z=()=>$a();function ce(ue){R.who=ue,R.ute=mt.ute,R.back=!1,ue<2?(R.look={...mt.looks[ue]},R.before={...R.look},w.wear(R.look)):R.look=null,w.root.visible=ue<2,s.visible=ue===2,R.pop=0,p.classList.toggle("car",ue===2),z.forEach((le,ve)=>le.classList.toggle("on",ve===ue)),K()}function K(){let ue=R.who===2?Tr:pc,le=B(),ve=R.who===2&&R.box;if(es("tabpaint").classList.toggle("on",!R.box),es("tabtoys").classList.toggle("on",R.box),q.forEach((_e,qe)=>{if(_e.classList.toggle("toy",ve),_e.classList.toggle("shut",ve&&!mt.won.includes(Xs[qe].id)),ve){let{id:ze}=Xs[qe],be=mt.won.includes(ze),Ke=be?qe:12;_e.firstChild.style.backgroundPosition=`${Ke%7*100/6}% ${Math.floor(Ke/7)*100}%, center`,_e.classList.toggle("on",be&&u().includes(ze)),_e.lastChild.textContent="",delete _e.lastChild.dataset.n,_e.setAttribute("aria-label",be?ze:"a present still to win");return}let dt=ue[qe],Pe=qe+(R.who===2?12:0),Je=R.who===2?R.ute===dt.id:dp.every(ze=>ze==="hair"||R.look[ze]===dt.wear[ze]);_e.firstChild.style.backgroundPosition=`${Pe%6*20}% ${Math.floor(Pe/6)*100/3}%`,_e.classList.toggle("on",Je),A(dt)?(_e.lastChild.textContent="",delete _e.lastChild.dataset.n):hl(_e.lastChild,dt.price),_e.setAttribute("aria-label",dt.id)}),R.look){let _e=qa[R.look.top],qe=rr[Object.keys(_e.dye)[0]];[fc[R.look.skin],Ga[R.look.tint],Xa[R.look.dye]||qe].forEach((dt,Pe)=>V[Pe](dt))}es("buy").style.display=le?"":"none",le&&(hl(es("cost2"),le.price),es("buy").classList.toggle("poor",mt.coins<le.price)),hl(es("jar"),mt.coins),es("heap2").style.transform=`translateY(${(100-96*fp(1,mt.coins/Ya)**.9).toFixed(1)}%)`}let X=()=>{R.look?w.wear(R.look):r.set(R.ute),R.pop=0,K()};function de(ue,le){{let ve=Object.keys(PE[ue]).filter(qe=>!G(qe)),_e=ve.indexOf(R.look[ue]);R.look[ue]=ve[(_e+le+ve.length)%ve.length]}R.air=ue==="hair"?4:0,Eo(),X()}let ge=["dog","flag","balloons","pinwheel","rockets","flowers"];function Re(ue){if(R.who===2&&R.box){let{id:le}=Xs[ue];if(!mt.won.includes(le)){Hi();let _e=q[ue];_e.classList.remove("no"),_e.offsetWidth,_e.classList.add("no");return}let ve=u().indexOf(le);for(let _e of new Set([mt.toys,u()])){let qe=_e.indexOf(le);ve<0&&qe<0?_e.push(le):ve>=0&&qe>=0&&_e.splice(qe,1)}o.show(u()),R.back=ge.includes(le),ve<0?(o.pop(le),hs()):Eo(),$a(),R.pop=0,K();return}if(R.who===2){let le=Tr[ue];if(R.ute===le.id&&!A(le))return ne();R.ute=le.id}else{let le=pc[ue];if(!A(le)&&dp.every(ve=>ve==="hair"||R.look[ve]===le.wear[ve]))return ne();Object.assign(R.look,le.wear,{dye:ue?0:R.look.dye})}R.air=0,ja(),X()}function k(ue){let le={skin:fc,tint:Ga,dye:Xa}[ue].length;R.air=ue==="tint"?4:0,ue==="tint"&&R.look.hair==="bald"?R.look.hair="short":R.look[ue]=(R.look[ue]+1)%le,ja(),X()}function ne(){let ue=B();if(!ue)return;let le=ve=>{ve.classList.remove("no"),ve.offsetWidth,ve.classList.add("no")};if(mt.coins<ue.price){jr(),le(es("buy")),le(es("jar").parentNode);return}mt.coins-=ue.price,mt.owned.push(ue.id),a(),Bu(fp(8,ue.price)),Kr(),R.party=2.2,R.pop=0,D(),$a(),K()}return{S:R,scene:g,camera:m,redress(){R.look&&w.wear(R.look)},open(ue=0){R.on=!0,R.t=0,R.air=R.up=0,R.home=s.parent,g.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let le of s.children)le.position.z=0,le.rotation.x=0;document.body.classList.add("build"),ce(ue)},close(){R.on=!1,R.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(ue){R.t+=ue,R.pop+=ue,R.party=jy(0,R.party-ue);let le=R.t,ve=R.who===2,_e=innerHeight,qe=fp(_e/100,innerWidth/178),dt=ve?8.4:3.3,Pe=ve?28.7:11.3;Ct.uTime.value=le;let Je=R.pop<.55?ts(R.pop/.55*fl):0,ze=R.pop<.9?.1*ts(R.pop*16)*ev(-R.pop*4):0;if(ve)s.position.y=.22*Je+(R.party>0?.2*Qy(ts(le*9)):0),s.scale.set(1-ze*.3,1+ze*.7,1-ze*.3),R.turn+=((R.back?1.75:0)-R.turn)*xg(3.5,ue),o.step(ue,le,3,0,.6*ts(le*.8));else{let re=fp(1,R.pop/.75),Me=(1-(1-re)*(1-re))*fl*2,we=R.party>0;w.root.rotation.y=fl+.35+.42*ts(le*.6)+(R.pop<.75?Me:0),w.root.position.y=.24*Je+(we?.18*Qy(ts(le*9)):0),w.root.scale.set(1-ze*.5,1+ze,1-ze*.5),w.head.rotation.set(0,.1*ts(le*.9),.05*ts(le*1.7)),w.legs.rotation.y=0,w.sway(le,3+4*Je),R.air=jy(0,R.air-ue),R.up+=((R.air>0?1:0)-R.up)*xg(R.air>0?9:12,ue),!R.air&&R.up<.02&&(R.up=0),w.air(R.up,le),w.arms.forEach((Se,L)=>{let C=L?1:-1;we||R.pop<.5?y.set(C*(.6+.2*ts(le*16)),1,.1):L&&le%9<1.6?y.set(.7+.3*ts(le*9),1,-.15):y.set(C*.62,-.8+.05*ts(le*2.2),-.05),f.setFromUnitVectors(T,y.normalize()),Se.quaternion.slerp(f,xg(12,ue))})}let be=ve?3.75:.86;d.scale.set(be,ve?1.6:1,be),b.scale.set(1.35,1,1.35),b.position.y=.014,b.visible=!ve,S.visible=ve,S.position.set(-Rn[0]*s.position.y*.6,.03,-Rn[2]*s.position.y*.6);let Ke=ve?fl+.8+R.turn+(.55-.1*R.turn)*ts(le*.45):.35,Qe=43.5/100*dt,Lt=ve?.3:.12,Nt=hp(Ke),c=ve?ts(Ke):-ts(Ke),Ht=ve?-ts(Ke):ts(Ke),We=hp(Ke),Ut=ve?1.75:1.3;m.aspect=innerWidth/_e,m.fov=2*Math.atan(dt/2*(_e/(100*qe))/Pe)*180/fl,m.near=Pe*.7,m.far=Pe*1.5,m.updateProjectionMatrix(),x.material.uniforms.a.value=m.aspect,M.set(Nt*Qe,Ut,c*Qe),m.position.set(M.x+Ht*Pe*hp(Lt),Ut+ts(Lt)*Pe,M.z+We*Pe*hp(Lt)),m.lookAt(M)}}}var{min:Q5,max:LE,sin:th,cos:nv,random:Ro}=Math,DE=n=>n<0?0:n>1?1:n,pp=n=>(n=DE(n),n*n*(3-2*n)),ms=(...n)=>new fe(...n),iv={uSunC:ms(.56,.52,.54),uSkyC:ms(.46,.48,.58),uGndC:ms(.36,.25,.22),uRimC:ms(.34,.33,.42),uFogC:vo("#ad948f")},yg={uSunC:ms(.5,.46,.45),uSkyC:ms(.6,.59,.62),uGndC:ms(.46,.39,.36),uRimC:ms(.4,.38,.4),uFogC:vo("#dccdbb")},NE={uSunC:ms(.88,.88,.92),uSkyC:ms(.56,.62,.76),uGndC:ms(.46,.5,.6),uRimC:ms(.7,.76,.95),uFogC:vo("#e3e8ef")},sv=ls[0].light,UE=yg.uFogC,rv=40;function Rc(n,e,t,i="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=Pt(n),o=new ru;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let l=new Float32Array(e*4),a=11;for(let g=0;g<l.length;g++)a=a*16807%2147483647,l[g]=g%4===3?((g-3)/4+.5)/e:a/2147483647;o.setAttribute("seed",new Ta(l,4));let u=new ft(o,new Ai({uniforms:{uTime:Ct.uTime,uL:Ct.uL,uSunC:Ct.uSunC,uSkyC:Ct.uSkyC,uGndC:Ct.uGndC,uFogC:Ct.uFogC,uDent:Ct.uDent,uBend:Ct.uBend,uHeave:Ct.uHeave,uHills:Ct.uHills,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${Ed}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${rv}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${i}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return u.frustumCulled=!1,u.visible=!1,u}function ov({scene:n,M:e,world:t,camera:i}){let s=(K,X,de,ge)=>`float big = fract(seed.x * 53.0); vec2 q = ${K===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${K}.0 - cameraPosition.x, ${K}.0) - ${K/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${X}.0 - uTime * (14.0 + 5.0 * big), ${X}.0);
    float k = smoothstep(${de}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${ge}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=Rc(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Rc(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),l=Rc(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${rv}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=(K,X,de)=>`float big = fract(seed.x * 53.0); vec2 q = ${K===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${K}.0 - cameraPosition.x, ${K}.0) - ${K/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${K===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${X}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${de}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y, q.y + 0.6 * cos(a * 0.8)) + p * k;`,u=new eu(.5).attributes.position,g={n:u.count,pos:u.array,nrm:Int8Array.from({length:u.count*4},(K,X)=>X%4===3?127:u.array[(X>>2)*3+X%4]*254),col:new Uint8Array(u.count*4).fill(255),idx:Uint16Array.from({length:u.count},(K,X)=>X)},m=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],p=[Rc(e.crumbFar,240,a(40,"2.0, 5.0","1.0"),...m),Rc(g,420,a(120,"28.0, 40.0","1.2"),...m)],x=Rc(e.jungleLeafFar,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),v=new _t,w=lt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),d=[],h=7,b=()=>(h=h*16807%2147483647)/2147483647;for(let[K,X,de,ge]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let Re=-1.75+b()*.1;Re<1.75;Re+=ge*(.85+.3*b())){let k=K+b()*14,ne=X+(b()-.5)*5;d.push({m:e[b()<.5?"cloud1Far":"cloud2Far"],x:th(Re)*k,y:ne,z:-nv(Re)*k,s:de*(.85+.4*b()),r:-Re+(b()-.5)*.5,tint:.8+b()*.2})}let _=new ft(Pt(oi(d)),w);_.frustumCulled=!1;let S={uDown:{value:0}},T=["bolt1","bolt2"].map(K=>new ft(Pt(e[K]),new Ai({uniforms:S,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),y=[r,o,l],f=new _t;f.add(...T),f.visible=!1,v.add(_,f),v.visible=!1,n.add(...y,...p,x,v);for(let K of[...p,x])K.renderOrder=8;for(let K of T)K.frustumCulled=!1;T.forEach(K=>{K.renderOrder=-8.4}),_.renderOrder=-8.3,l.renderOrder=-2,r.renderOrder=o.renderOrder=8;let M=12,R=6,I=lt({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),N=new Fi(Pt(e.cloud1Far),I,M);N.frustumCulled=!1,N.visible=!1,n.add(N);let q=new wn,U=ms(),V=ms(),z=new jn,H=ms(0,1,0),A=(K,X)=>{let de=th(K*127.1+X*311.7)*43758.5;return de-Math.floor(de)},G=K=>{let X=Math.floor(-i.position.z/R)-1;for(let de=0;de<M;de++){let ge=X+de,Re=(ge%80+80)%80,k=ge%2?1:-1,ne=ge*R,ue=k*(11+9*A(Re,1))+1.8*th(K*.16+Re),le=.22+.13*A(Re,2);N.setMatrixAt(de,q.compose(U.set(cn(ne)+ue,le*3.1+.2*th(K*.3+Re*2)+rm(cn(ne)+ue,-ne,i.position),-ne),z.setFromAxisAngle(H,A(Re,3)*6.28),V.set(le*1.15,le*1.45,le*1.5)))}N.instanceMatrix.needsUpdate=!0},B=ms(),D={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},Z=(K,X,de,ge=0)=>{for(let ne in iv)Ct[ne].value.lerpVectors(sv[ne],iv[ne],K),ge&&Ct[ne].value.lerp(yg[ne],ge),D.snow&&Ct[ne].value.lerp(NE[ne],D.snow);Ct.uMist.value=ge,Ct.uSkyC.value.addScalar(X*.3),Ct.uSunC.value.addScalar(X*.16),Ct.uStorm.value=K,Ct.uFlash.value=X,Ct.uShade.value=(1-.55*K)*(1-.45*ge),Ct.uWet.value=de,w.uniforms.uGlow.value=.03+.22*X;let Re=1-.3*de;t.ground.uniforms.uTint.value.set(Re,Re*.99,1-.24*de);let k=1-.5*K;t.clouds.uniforms.uTint.value.set(k,k,k*1.04)},ce=K=>{D.kind=K,D.mist=K==="fog"?1:0,D.wet=K==="rain"||K==="storm"?1:0,D.cloud=D.wet?K==="storm"?1:.78:0,D.snow=K==="snow"?1:0,D.wind=K==="wind"?1:0,Ct.uSnow.value=D.snow,Ct.uSky.value=D.snow&&ls[D.place].snow||ls[D.place].sky,t.snowy(D.snow>0),D.next=3,D.flash=9,D.boom=0,t.rainy(D.wet>0),t.foggy(D.mist>0)};return{S:D,plan(K){if(!K)return ce("sun");let X=k=>mt[k]>0?(mt[k]--,!1):!0,de=X("dry"),ge=X("mist");D.place===3&&X("snow")?(mt.snow=py(),ce("snow")):ge?(mt.mist=Am(),ce("fog")):de?(mt.dry=Ro()<.5?4:5,ce(Ro()<.55?"rain":"storm")):D.place===3&&Ro()<.22?ce("wind"):ce("sun"),Zr()},go(K){D.place=K,sv=ls[K].light,yg.uFogC=ls[K].mist||UE,Ct.uSky.value=ls[K].sky},force:ce,clear(){let K=D.snow;D.snow=0,Z(0,0,0),D.snow=K,gc(0)},step(K){if(D.flash+=K,D.kind==="storm"&&(D.next-=K)<=0){D.next=8+Ro()*7,D.flash=0,D.boom=.9+Ro()*.9,i.getWorldDirection(B);let k=Math.atan2(B.x,-B.z)+(Ro()-.5)*.75,ne=36,ue=176,le=ne*(1.15+Ro()*.3),ve=Ro()<.5;f.position.set(th(k)*ue,-.075*ue,-nv(k)*ue),f.rotation.y=-k,f.scale.set(Ro()<.5?-le:le,ne+.075*ue-1,le),T.forEach((_e,qe)=>{_e.visible=qe===0===ve})}D.boom>0&&(D.boom-=K)<=0&&Cm(.9);let X=D.flash,de=X<.12?pp(X/.12):Math.exp(-(X-.12)*4.2);S.uDown.value=pp(X/.13)*(X<.5?1.1:LE(0,1.1*(1-pp((X-.5)/.3)))),Z(pp(D.cloud),X<2?de:0,D.wet,D.mist),N.visible=D.mist>0,D.mist&&G(Ct.uTime.value);let ge=D.wet>0,Re=D.kind==="storm"?1:ge?.7:0;for(let k of y)k.visible=ge,k.material.uniforms.uRain.value=Re;gc(Re);for(let k of p)k.visible=D.snow>0;x.visible=D.wind>0,v.visible=ge,ge&&v.position.set(i.position.x,0,i.position.z),f.visible=X<1.6},get wet(){return D.wet},get slip(){return D.wet||D.snow*.6},showAll(K){for(let X of[...y,...p,x,N,v,f,...T])X.visible=K}}}var av=[.36,.15,.27],Bt=n=>document.getElementById(n),mp=n=>window.ASSETS&&window.ASSETS[n]||`${n}?v=${28}`,{min:fi,max:Fn,abs:tn,sin:Xt,cos:ns,exp:pl,atan2:dl,floor:pr,PI:xi,hypot:Cc,random:ni}=Math,kn=(n,e,t)=>n<e?e:n>t?t:n,Pn=(n,e,t)=>n+(e-n)*t,Ss=(n,e)=>1-pl(-n*e),Ds=(n=0,e=0,t=0)=>new fe(n,e,t);window.addEventListener("error",n=>{Bt("stats").textContent=`problem: ${n.message} \xB7 v${28}`});window.addEventListener("unhandledrejection",n=>{Bt("stats").textContent=`problem: ${n.reason&&n.reason.message||n.reason} \xB7 v${28}`});async function FE(){let n=Bt("view"),e;try{e=new vd({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{Bt("loading").classList.add("no"),Bt("stats").textContent=`no 3D \xB7 v${28} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Ma,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new wa,i=new Ji(46,16/9,.5,700);Ct.uTex.value=kx(),Ct.uDent.value=zx(),Ct.uBend.value=sm;let s=E=>new Promise((J,te)=>new iu().load(mp(E),J,void 0,()=>te(new Error(E)))),r=async E=>{if(window.ASSETS)return tc(Uint8Array.from(atob(window.ASSETS[E].split(",")[1]),te=>te.charCodeAt(0)).buffer);let J=await fetch(mp(E));if(!J.ok)throw new Error(`${E} ${J.status}`);return tc(await J.arrayBuffer())},[o,l,a,u,g,m,p,x,v]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),s("shadows.png"),s("shadows2.png"),s("shadows3.png"),s("shadows4.png"),s("shadows5.png")]),w=async E=>{if(window.ASSETS){if(!window.ASSETS[E])throw new Error(E);return Uint8Array.from(atob(window.ASSETS[E].split(",")[1]),te=>te.charCodeAt(0)).buffer}let J=await fetch(mp(E));if(!J.ok)throw new Error(`${E} ${J.status}`);return J.arrayBuffer()},d={...o,...l,...a,...u},h={};for(let E of["coin","coinFar","puff","loon"])h[E]=Pt(d[E]);let b=Tm(d);for(let E of dc)h[E]=b.get(E);let _=[$x(t,d,g),ty(t,d,p),iy(t,d,x),cy(t,d,v)],S=_[0];t.add(Wx());let T=ov({scene:t,M:d,camera:i,world:{get ground(){return S.ground},get clouds(){return S.clouds},rainy:E=>S.rainy(E),foggy:E=>S.foggy(E),snowy:E=>{S.snowy&&S.snowy(E)}}}),y=lt({lump:.45,freq:.36,round:!0}),f=lt({lump:.4,freq:.7,round:!0}),M=new _t;M.name="ute",t.add(M);let R=hy(b,d),I=fy();I.set(mt.ute);let N=[["panels","front"],["tray","back"]].map((E,J)=>{let te=new _t,Te=new _t;return Te.add(new ft(R[E[0]],I.mats[J]),new ft(R[E[1]],y)),te.add(Te),M.add(te),{g:te,shell:Te}}),q=N[1].shell,U=Sd.map(([E,J,te],Te)=>{let Ve=new _t,ut=new ft(b.get("wheel"),f);return Ve.position.set(E,J,te),Ve.add(ut),N[Te<2?0:1].g.add(Ve),{hub:Ve,w:ut,x:E,y:J,z:te,up:0}}),V={y:0,pitch:0,roll:0},z=(E,J,te)=>{let Te=0;for(let Ve of[-.24,0,.24,te])for(let ut of[-.11,.11])Te=Fn(Te,S.under.at(Ve-J,E+ut-cn(Ve-J))-(tn(Ve)===.24?.05:0));return Te},H=[[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]].map(([E,J])=>({x:E,y:0,z:J,up:0})),A=(E,J,te,Te,Ve)=>{let ut=Je.wheels.length?Je.wheels:H,wt=ns(te),yt=Xt(te),Rt=c.speed*.045*(ns(c.spin)<0?-1:1);for(let si of ut){let Fs=Te*z(E+si.x*wt+si.z*yt,J-si.x*yt+si.z*wt,Rt);si.up+=(Fs-si.up)*Ss(Fs>si.up?30:12,Ve)}let kt=0,Sn=0,Ui=0,nn=0,ti=0,Us=0;for(let si of ut)kt+=si.up/ut.length,Sn+=si.z/ut.length,Ui+=si.x*si.up,nn+=si.x*si.x;for(let si of ut)ti+=(si.z-Sn)*si.up,Us+=(si.z-Sn)**2;let Pr=nn?Ui/nn:0,gr=ti/Us,Lc=kt-Sn*gr;if(V.y=Lc,V.roll=.6*Pr,V.pitch=-.6*gr,Je.wheels.length)for(let si of ut)si.hub.position.y=si.y+kn(si.up-Lc-.6*(Pr*si.x+gr*si.z),-.14,.14)},G=null,B=!1,D={get:(E,J)=>(B&&G?G:b).get(E,J)},Z=Ou(D,f),{root:ce,chest:K,head:X,arms:de}=Z;ce.position.set(...qr),q.add(ce);let ge=[.74,.7,.72],Re=lt({lump:.4,freq:.7,round:!0,tint:ge}),k=Ou(b,Re,{seated:!0}),ne=Vy(b,d,[N[0].shell,q]),ue=$y(b);M.add(ue.root);let le=Gy({kit:b,M:d,ute:M,scene:t,fetchFile:w}),ve={id:"ute",c:lc("ute"),halves:N,wheels:U,mate:qr,driver:[.44,.85,-.5],mateIn:q,driverIn:N[0].shell,small:.82,dim:!0,front:2.8,back:2.8,perch:[0,1.42,-1.75],fleece:null},_e={id:"dino",c:lc("dino"),halves:[],wheels:[],mate:Qu.mate,driver:Qu.driver,mateIn:ue.deck,driverIn:ue.deck,small:1,dim:!1,front:3,back:3,perch:[0,3,1.6],fleece:null,head:ue.head,seatFor:E=>E==="head"?ue.head:ue.deck,surface:E=>E==="head"?d.dinoHead:_e.hide||=ue.hide(d)};_e.fleece=new ft(rp(d,ue.hide(d),{low:1.5,n:60,size:1.35,keep:[Qu.mate,Qu.driver,[0,2.7,.3,1]]}),f),_e.fleece.frustumCulled=_e.fleece.visible=!1,ue.deck.add(_e.fleece);let qe=E=>E==="dino"?Promise.resolve(_e):E==="ute"?Promise.resolve(ve):le.load(E),dt=E=>E==="dino"?_e:le.made[E]||ve,Pe,Je=ve,ze=qr,be=!1,Ke=()=>c.mode==="title"?mt.toys:c.toys,Qe=()=>{},Lt=E=>{Qe(),Je.fleece&&(Je.fleece.visible=!1),Je=E,c.car=E.id,c.whole=E.c.cut===void 0,c.reach=[E.front+.6,E.back+.4],c.perch=E.perch,ne.fit(E),be=E!==ve;let J=E.c,te=E.dim??J.dim;N.forEach(Te=>{Te.g.visible=!be}),ue.root.visible=E===_e;for(let Te in le.made)le.made[Te].root.visible=le.made[Te]===E;E.shadow&&le.dress(E),ze=E.mate,E.mateIn.add(ce),E.driverIn.add(k.root),ce.position.set(...ze),k.root.position.set(...E.driver),k.root.scale.setScalar(E.small??J.small),Re.uniforms.uTint.value.set(...te?ge:[1,1,1]),k.open=!te,k.astride(J.legs?J.legs:null),k.look&&k.wear(k.look)},Nt=()=>c.place===3?Jr:ar,c={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:cs(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0};Lt(ve);let Ht=E=>{if(E=E&&!!G,E!==B){B=E;for(let J of dc)h[J]=D.get(J);h.mine=Ud(D,mt.looks[0]),Z.wear(mt.looks[0]),Pe=void 0}},We=()=>{h.mine=Ud(D,mt.looks[0]),Z.wear(mt.looks[0]),k.wear(mt.looks[1]),k.arms.forEach((J,te)=>{let Te=te?1:-1;J.quaternion.setFromUnitVectors(Ds(0,-1,0),Ds(-Te*.06,-.16,-1).normalize())}),I.set(mt.ute),ne.show(Ke());let E=Tr.find(J=>J.id===mt.ute);ue.colour([1,3,5].map(J=>parseInt((E.id==="rainbow"?"#f07db0":E.c).slice(J,J+2),16))),Pe=void 0};We();let Ut=(()=>{let E=new hi(xo.ute*2,xo.ute*2,5,5);E.rotateX(-xi/2);let J=E.attributes.uv;for(let Te=0;Te<J.count;Te++)J.setXY(Te,J.getX(Te)/4,.75+J.getY(Te)/4);let te=new ft(E,Vn(g,.66));return te.position.y=.055,te.renderOrder=-3,te.material.depthTest=!1,te.frustumCulled=!1,t.add(te),te})(),[re,Me,we]=["ride","robot","baby"].map(E=>{let J=Ql[E],te=new hi(J*2,J*2,5,5),Te=Object.keys(Ql).indexOf(E),Ve=te.attributes.uv;te.rotateX(-xi/2);for(let wt=0;wt<Ve.count;wt++)Ve.setXY(wt,(Te%4+Ve.getX(wt))/4,(1-pr(Te/4)+Ve.getY(wt))/2);let ut=new ft(te,Vn(m,.66));return ut.position.y=.055,ut.renderOrder=-3,ut.material.depthTest=!1,ut.frustumCulled=!1,ut.visible=!1,t.add(ut),ut}),Se=new ft(Pt(d.woolly),f);Se.visible=!1,Se.t=9,N[0].shell.add(Se),ve.fleece=Se;let L=new ft(b.get("gift"),f);L.visible=!1,M.add(L);let C=Dy(b,d,I,y,f),O={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};M.add(C.root),c.bot=O,Object.defineProperty(c,"tall",{get:()=>Je===_e||O.k>.5});let he=new ft(b.get("key"),f);he.position.set(...np),he.scale.setScalar(ip),he.visible=!1,q.add(he);let pe=new ft(he.geometry,f);pe.visible=!1,pe.frustumCulled=!1,t.add(pe);let Le=E=>{if(E!==O.up&&(O.up=E,C.root.visible=E,N.forEach(J=>{J.g.visible=!E}),(E?C.torso:q).add(ce),(E?C.torso:N[0].shell).add(k.root),ze=E?C.seat:qr,ce.position.set(...ze),k.root.position.set(.44,E?.32:.85,E?-.2:-.5),!E)){ne.show(Ke());for(let J of Ke())ne.pop(J)}};Qe=()=>{O.k=O.to=O.dash=O.face=0,O.show=-1,pe.visible=!1,Le(!1)};for(let E of[M])E.traverse(J=>{J.frustumCulled=!1});let nt=14,ye=48,Ae=56,ot=40,Mt=56,$=(E,J,te)=>{let Te=new Fi(E,J,te);return Te.frustumCulled=!1,Te.instanceMatrix.setUsage(Pa),t.add(Te),Te},Ie=$(h.coin,lt({lump:.5,freq:.62,glow:.07}),ye),Ye=$(h.coinFar,Ie.material,ye),De=lt({lump:.4,freq:.4,round:!0}),xt=[null,[150,104,214],[84,156,226]].map(E=>$(E?b.get("loon",{pink:E}):h.loon,De,6)),at=$(h.puff,lt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),Ae),qt=$(Pt(d.crumb),lt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),ot),$e=(()=>{let J=new Uint8Array(4096);for(let Te=0;Te<1024;Te++){let Ve=Cc(Te%32-15.5,pr(Te/32)-15.5)/15.5;J[Te*4]=255*kn(1-Ve,0,1)**1.3*1,J[Te*4+3]=255}let te=new Bs(J,32,32);return te.magFilter=te.minFilter=Si,te.needsUpdate=!0,te})(),jt=new hi(1,1);jt.rotateX(-xi/2);let Tt=$(jt,Vn($e,.7),ye);Tt.position.y=.07,Tt.renderOrder=-3,Tt.material.depthTest=!1;let ht=$(Pt(d.crumb),lt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),Mt),ie=[],ke=[],xe=[],Ge=[];for(let E=0;E<Mt;E++)Ge.push({t:9,life:1});for(let E=0;E<Ae;E++)ke.push({t:9,life:1});for(let E=0;E<ot;E++)xe.push({t:9,life:1});c.hat=h.mine?"mine":null;let Xe={x:0,y:0,seen:!1},gt={l:0,r:0},At=E=>Object.assign(E,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,by:0,gone:!!E.extra}),st=E=>c.s+E.run-c.run,Dt=E=>(E.lane?Ua(E.run,E.lane):cn(st(E)))+E.o,Ft=E=>!E.lane||!pt.lane||E.lane===pt.lane,Yt=E=>(E.run-c.run)*c.f,Qt=E=>!E.low&&(E.kind==="high"||E.kind==="loon");function En(){ie.length=0;for(let ut=0;ut<nt;ut++)ie.push(At({extra:!0,i:ut,run:0,o:0,y:1.35}));if(c.mode==="title")return;let E=0,J=ze[1]+3.5,te=(ut,wt,yt,Rt)=>ie.push(At({i:ie.length,run:ut,o:wt,y:yt,kind:Rt,lane:E})),Te=(ut,wt=ut)=>!on.tight(ut,E)&&!on.tight(wt,E)&&!ll(c).some(yt=>ut<yt.at+13&&wt>yt.at-13)&&!(c.place===3?oc.filter(yt=>!yt.lane||yt.lane===E):Qd).some(yt=>ut<yt.at+8&&wt>yt.at-8),Ve=(ut,wt)=>on.coinAt(ut)||3.4*Xt(wt*.95)+.9*Xt(wt*2.3);for(let[ut,wt,yt]of c.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,li-26]]:[[0,34,li-26]]){E=ut;for(let Rt=wt,kt=0,Sn=0;Rt<yt;kt++){if(!Te(Rt)){Rt+=3,kt--;continue}if(c.mode!=="collect"){te(Rt,Ve(Rt,kt),1.35,"road"),Rt+=17;continue}let Ui="ccaccl"[Sn%6],nn=!on.busy(Rt,E)&&Te(Rt,Rt+6);Sn++,Ui==="a"&&nn?([-.2,.15,-.2].forEach((ti,Us)=>te(Rt+Us*2.7,.25*(Us-1),J+ti,"high")),Rt+=5.4+14):Ui==="l"&&nn?(te(Rt,.3*Xt(kt),J+1.15,"loon"),Rt+=15):(te(Rt,(kt%2?1:-1)*(3.3+2.9*tn(Xt(kt*1.7))),1.9+1.7*tn(Xt(kt*2.9+1)),"side"),Rt+=13)}}P.on&&Qn(0)}function Qn(E){for(let[J,te,Te]of c.place===3?[[0,30,200],[-1,262,940],[1,262,940],[0,1036,li-30]]:[[0,30,li-30]])for(let Ve=te,ut=0;Ve<Te;Ve+=15,ut++){if(Ve<E||on.tight(Ve,J)||on.coinAt(Ve)||ll(c).some(kt=>tn(Ve-kt.at)<13)||(c.place===3?oc.filter(kt=>!kt.lane||kt.lane===J):Qd).some(kt=>tn(Ve-kt.at)<10)||tn(Ve-Nt())<8||c.place===3&&tn(Ve-Mo)<14)continue;let wt=ut%2?1:-1,yt=4.5+1.3*tn(Xt(ut*1.9)),Rt=(kt,Sn,Ui,nn)=>ie.push(At({i:ie.length,run:kt,o:Sn,y:Ui,kind:nn,lane:J,baby:!0,low:nn==="loon"}));ut%3===1?Rt(Ve,wt*yt,3,"loon"):ut%3===2?(Rt(Ve,wt*(yt-.4),1.15,"road"),Rt(Ve+2.4,wt*yt,1.15,"road")):Rt(Ve,wt*yt,1.15,"road")}}let Ln=ni()<.5?1:-1;function Zn(E){let J=c.place===3;if(pt.on=J&&c.mode!=="title",pt.shift=c.run-c.s,Ct.uHills.value.set(J?pt.on?2:1:0,pt.shift),!pt.on){pt.m=pt.lane=0;return}let te=Hn(c.run),Te=pt.m*te+c.o,Ve=c.mode!=="collect";if(c.run<wd-14)pt.lane=0;else if(c.run>=wd&&c.run<1020&&(!pt.lane||Ve&&c.run<wd+10&&Te*pt.lane<-.5)){let wt=pt.lane;pt.lane=Ve&&tn(Te)>.6?Math.sign(Te):wt||c.plan.lane,wt||(Ln=-pt.lane)}let ut=pt.m+kn(pt.lane-pt.m,-E/.6,E/.6);c.o-=(ut-pt.m)*te,P.o-=(ut-pt.m)*Hn(P.run),pt.m=ut}function Q(E){c.place=E,Er(E),S=_[E],_.forEach(te=>{te.root.visible=te===S}),T.go(E),Ct.uDusk.value.set(...ls[E].dusk||av),at.material.uniforms.uTint.value.set(...ls[E].dust);for(let te of[Ut,re,Me,we,Tt])te.material.depthTest=E===3;let J=document.documentElement.classList;_.forEach((te,Te)=>J.toggle("in"+Te,Te===E))}function Ce(E,J=!1){let{hat:te,lost:Te}=c,Ve=J&&c.place<_.length-1;J&&(mt.place=Ve?c.place+1:0,mt.found=Fn(mt.found,mt.place),Zr()),Q(mt.place),c.paused=!1,c.mode=E,c.stage="go",document.body.className=E;let ut=E!=="title",wt=dt(mt.car);wt!==Je&&Lt(wt),Qe(),O.wind=1,O.dash=O.quake=O.think=0,c.gift&&(c.gift=null,L.visible=!1),Bt("prize").className="",Bt("counter").classList.remove("full"),Jt(),Ve||(c.toys=[...mt.toys]),ne.show(Ke()),Object.assign(c,{s:ut?0:20,run:ut?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,brace:!1,chestT:0,target:null,hat:h.mine?"mine":null,lost:!1,view:ut?1:0,speed:ut?2:8,tally:{},plan:{hat:ni()<.6?0:1,cut:ni()<.4?0:1,bee:pr(ni()*3),grub:pr(ni()*3),lane:Ln},fly:null}),Ve&&Object.assign(c,{hat:te,lost:Te}),J&&(Object.assign(c,{y:10.5,vy:-1,party:1.6}),Nm()),pt.m=pt.lane=0,Zn(0),c.camYaw=cs(c.s),ut&&c.next?T.force(c.next):T.plan(ut),T.S.snow&&at.material.uniforms.uTint.value.set(.86,.9,.98),ut&&(c.next=null,Ms());for(let yt of[ke,xe,Ge])for(let Rt of yt)Rt.t=9;on&&on.fresh(),et.price(0),Oe.t=-1,Oe.long=Gt,ut||(P.player=!1,yi=!1),P.fresh(E==="both"||(ut?yi:St.on),J),Ze(Ve?c.count:0,!0),En(),mr.fresh(),Xe.x=0,Xe.seen=!1,ct=null,M.visible=!0}let Ee=(E,J,te)=>{E.style.transform=`translateY(${(100-96*fi(1,J/te)**.9).toFixed(1)}%)`},Be=E=>{mt.coins=kn(mt.coins+E,0,Ya),Zr(),Ee(Bt("heap2"),mt.coins,Ya)},Ze=(E,J)=>{c.count=E,c.gift&&c.gift.t<1.3&&(E=ku),hl(Bt("count"),E),Ee(Bt("heap"),E,ku);let te=Bt("counter");te.classList.remove("bump"),te.offsetWidth,E&&!J&&te.classList.add("bump")},et={travel(){W(()=>Ce(c.mode,!0),!0)},mateHead(E,J){X.updateWorldMatrix(!0,!1),E.set(0,J?0:.3,0).applyMatrix4(X.matrixWorld)},leap(E){Oe.t=0,Oe.got=!0,Oe.kind=0,Oe.long=kn(E+Gt/2,Gt,1.9),nl(),et.count("jump")},hang(E){Oe.t>=0&&(Oe.long=Fn(Oe.long,Oe.t+E+Gt/2))},bump(){c.bump=14,c.speed=0,c.vy=3.4,c.y=Fn(c.y,.01),c.nose=.1,c.shock=.9,hs()},slow(E,J){c.slowV=E,c.slowT=J},hop(E){c.vy=E,c.y=Fn(c.y,.01)},party(E){c.party=E},count(E){c.tally[E]=(c.tally[E]||0)+1},price(E){Bt("price").style.display=E?"":"none",hl(Bt("cost"),E)},spill(){let E=fi(5,c.count);if(!E){jr();return}let J=0;et.mateHead(fa);for(let te of F(E))Object.assign(At(te),{gone:!1,run:c.run+14+J*5,o:kn(c.o*.5+(J%2?1:-1)*(.6+ni()*2.4),-4,4),y:1.35,drop:0,wait:J*.05,from:fa.clone()}),J++;Ze(c.count-J),Be(-J),jr(),Im(J)},pay(E,J){let te=0;et.mateHead(fa);for(let Te of F(E))Object.assign(At(Te),{gone:!1,pay:0,wait:te*.11,from:fa.clone(),to:J.clone()}),te++;Ze(Fn(0,c.count-E)),Be(-E)},treat(E,J,te=0){let Te=0;for(let Ve of F(J))Object.assign(At(Ve),{by:te,gone:!1,run:c.run,fly:0,dur:.45+Te*.16,from:Ds(E.x+(Te-(J-1)/2)*.5,E.y+.3*(Te%2),E.z)}),Te++},puffs(E,J){for(let te of ke){if(!J)break;if(te.t<te.life)continue;J--;let Te=ni()*6.283;Object.assign(te,{t:0,life:.7+ni()*.4,x:E.x+ns(Te)*.4,y:.25,z:E.z+Xt(Te)*.4,vx:ns(Te)*3,vy:.8+ni(),vz:Xt(Te)*3,size:.45+ni()*.4,r:ni()*6})}},drops(E,J,te,Te){for(let Ve of Ge){if(!J)break;if(Ve.t<Ve.life)continue;J--;let ut=ni()*6.283,wt=.4+ni()*.6;Object.assign(Ve,{t:0,life:Te?.45:.8,x:E.x,y:E.y,z:E.z,vx:ns(ut)*te*wt,vz:Xt(ut)*te*wt,vy:(Te?1.6:3)+ni()*te,size:(Te?.1:.16)+ni()*.14})}},wool(E){Se.t=E?0:9,Je.fleece&&(Je.fleece.visible=E)},woolly:()=>!!Je.fleece&&Je.fleece.visible,sky:()=>T.S,mills:E=>{S.windy&&S.windy(E)},reveal(){return O.show=0,mt.robot||(mt.robot=1,Zr()),be?4.4:vv},fold(){O.show=-1,O.face=0,Pc=0,c.party=0,pe.visible=!1,O.up&&ah(.45)},five(E){O.five=E,O.fiveT=1.1,Gu()},burst:(...E)=>je(...E),hand:E=>E.copy(sh),ended(){let E=Bt("won");E.innerHTML="",c.toys.forEach(J=>{let te=Xs.findIndex(Ve=>Ve.id===J),Te=document.createElement("i");Te.style.backgroundPosition=`${te%7*100/6}% ${pr(te/7)*100}%`,E.appendChild(Te)}),Bt("end").classList.toggle("loot",c.toys.length>0)}},Ot=.5,P=Ky(b,{G:c,ute:M,scene:t,shade:we,camera:i,coins:ie,coinX:Dt,coinS:st,ours:Ft,ahead:Yt,roadX:cn,roadSlope:cs,gap:Hn,fork:pt,act:et,sound:To,level:()=>on,rivers:ll,FOLLOW:Ot,END:li});P.light(Rn);let F=E=>{let J=ie.filter(te=>te.extra&&te.fly<0&&te.pay<0&&te.drop>=1);return[...J.filter(te=>te.gone),...J.filter(te=>!te.gone&&Yt(te)<-14)].slice(0,E)};function Y(E,J,te=0){if(E.gone||E.fly>=0||E.drop<1)return;let Te=st(E);if(Qt(E)&&et.count("high"),E.kind==="loon"){E.gone=!0,Tn.set(Dt(E),E.y,-Te),je(Tn,16,5),vc(),et.treat(Tn.setY(E.y-(te?.4:1.2)),2,te),et.count("pop"),te&&(P.happy=.8);return}if(E.fly=0,E.dur=0,E.from=Ds(Dt(E),E.y,-Te),E.by=te,te){et.count("baby");return}c.grab=.45,c.target=E,J||Eo()}function oe(){let E=Xs.map(ut=>ut.id),J=E.filter(ut=>!c.toys.includes(ut)),te=J.filter(ut=>!mt.won.includes(ut)),Te=te.length&&ni()<.6?te:J.length?J:E,Ve=Te[pr(ni()*Te.length)];mt.won.includes(Ve)||mt.won.push(Ve),c.toys.includes(Ve)||c.toys.push(Ve),c.gift={id:Ve,t:0},Ze(Fn(0,c.count-ku),!0),Zr(),Lm(),Bt("counter").classList.add("full")}function se(E,J){let te=c.gift;if(!te)return;let Te=te.t;te.t+=E;let Ve=te.t,ut=ze[1]+2.65,wt=yt=>Te<yt&&Ve>=yt;if(wt(1.3)&&(Bt("counter").classList.remove("full"),Ze(c.count,!0),et.party(3.2)),L.visible=Ve>1&&Ve<2.5,L.visible){let yt=fi(1,(Ve-1)/.45),Rt=Fn(0,Ve-1.45),kt=.22*pl(-Rt*6)*ns(Rt*24)*(Ve>1.45?1:0),Sn=Ve>2.25?1+(Ve-2.25)*1.6:1;L.position.set(0,Pn(ut+7,ut,yt*yt),.6),L.scale.set(Sn*(1+kt*.6),Sn*(1-kt),Sn*(1+kt*.6)),L.rotation.set(0,.5,Ve>1.6?.13*Xt((Ve-1.6)*34)*fi(1,(Ve-1.6)*2):0)}if(wt(1.45)&&Hi(),wt(2.5)){L.getWorldPosition(fa),et.burst(fa.clone(),40,8),Hu(),Kr(),ne.show(Ke()),ne.pop(te.id);let yt=Xs.findIndex(Rt=>Rt.id===te.id);Bt("prize").firstElementChild.style.backgroundPosition=`${yt%7*100/6}% ${pr(yt/7)*100}%`,Bt("prize").className="on"}wt(2.7)&&hs(),Ve>5.4&&(Bt("prize").className="",c.gift=null)}function He(E,J){Ze(c.count+1),Be(1),mc(c.count-1),E.gone=!0,je(J,7,3),c.count>=ku&&!c.gift?oe():c.count%10===0&&(c.party=2.2,Kr(),je(J,26,6))}function je(E,J,te){for(let Te of xe){if(!J)break;if(Te.t<Te.life)continue;J--;let Ve=ni()*6.283,ut=ni();Te.t=0,Te.life=.6+ni()*.5,Te.x=E.x,Te.y=E.y,Te.z=E.z,Te.vx=ns(Ve)*te*ut,Te.vz=Xt(Ve)*te*ut-c.speed*c.f*.8,Te.vy=2+ni()*te,Te.size=.12+ni()*.14}}let tt=()=>{let E=null,J=1,te=Ds(),Te=i.aspect;for(let Ve of ie){if(Ve.gone||Ve.fly>=0||Ve.drop<1||!Ft(Ve))continue;let ut=Yt(Ve),wt=st(Ve),yt=Dt(Ve);if(ut>(T.S.mist?40:62)||ut<-9||(te.set(yt,Ve.y+ec(yt,-wt,i.position),-wt).project(i),te.z>1||tn(te.x)>1.1))continue;let Rt=Cc(i.position.x-yt,i.position.z+wt),kt=.6/(Rt*.4245),Sn=Cc((te.x-Xe.x)*Te,te.y-Xe.y)/Fn(.17,kt*1.7);Sn<J&&(J=Sn,E=Ve)}return E},ct=null,Fe="remote",bt=E=>{oo()||(Fe="remote",Xe.x=E.clientX/innerWidth*2-1,Xe.y=1-E.clientY/innerHeight*2,Xe.seen=Xe.steer=!0,gt.l=gt.r=0)},zt=window.PointerEvent?"pointer":"mouse";addEventListener(zt+"move",bt,{passive:!0}),addEventListener(zt+"down",E=>{bt(E),Ar(),!(ei.S.on||c.paused||oo())&&(E.target.closest&&E.target.closest("button")||on.press(!0)||fn("pointer"))});let Oe={t:-1,kind:3,land:9,got:!1},Gt=.9,pn=1.55;function fn(E){if(!(c.mode==="title"||c.stage!=="go"||c.paused||ei.S.on||c.tapBy!==E&&c.time-c.tapped<.3)){if(c.tapped=c.time,c.tapBy=E,mt.robot&&!be&&(c.mode!=="collect"||E==="driver")){if(wg()||E==="driver")return}else if((c.mode!=="collect"||E==="driver")&&(c.fun>0||(c.fun=1.6,Jd(Je.c.voice)),E==="driver"))return;if(c.mode==="both"&&!P.player&&P.press++,on.feed(sh)){c.grab=.35,c.target=null;return}if(E==="pointer"&&c.mode==="collect"){let J=tt();if(J&&!Qt(J)){Y(J);return}}Oe.t<0&&(Oe.t=0,Oe.got=!1,Oe.long=Gt,Oe.kind=(Oe.kind+1)%4,nl(),et.count("jump"))}}let un=1.5,yn=()=>ie.some(E=>!E.gone&&Ft(E)&&E.fly<0&&Yt(E)<-5&&Yt(E)>-170),vt=()=>c.mode!=="title"&&c.stage==="go"&&!c.paused&&!(c.turn>0)&&c.y<.2&&c.run<li-58&&!on.cutting&&!on.tied&&(c.f<0||c.run>14),ii=()=>{c.turn>0||(c.asked=1.6,bn())},bn=()=>{if(vt()){let E=c.f>0;c.asked=0,Xi(),c.roam=E&&!yn()?7:0}};function Xi(){vt()&&(c.turn=un,c.from0=c.spin,c.swing=c.o*c.f>0?1:-1,Xe.steer=!1,Xe.x=0,Fm(),et.count("turn"))}Bt("bot").onclick=()=>{fn("driver"),Bt("bot").blur()},Bt("turn").onclick=()=>{ii(),Bt("turn").blur()};let di="",Ms=()=>{Bt("about").textContent=c.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",wind:"windy",snow:"snow"}[c.next]}`:di};Bt("corner").onclick=()=>{if(c.mode!=="title"||sn)return;let E=[null,"fog","rain","storm",...c.place===3?["wind","snow"]:[]];c.next=E[(E.indexOf(c.next||null)+1)%E.length],Ar(),hr(),Ms()};let Jt=()=>{let E=c.mode!=="title"&&St.on;Bt("tip").className=E?"on":"",c.tip=E?8:0},sn=!1,W=(E,J)=>{sn||(sn=!0,J||(Ar(),hr(),E!=="title"&&me()),Bt("wipe").className="on",setTimeout(()=>{typeof E=="function"?E():Ce(E),setTimeout(()=>{Bt("wipe").className="",sn=!1},90)},230))},me=()=>{try{if(!document.fullscreenElement){let E=document.documentElement.requestFullscreen();E&&E.catch(()=>{})}}catch{}};Bt("drive").onclick=()=>W("drive"),Bt("collect").onclick=()=>W("collect"),Bt("both").onclick=()=>W("both"),Bt("build").onclick=Bt("me").onclick=()=>W(()=>ei.open(c.mode==="drive"?1:0)),Bt("home").onclick=()=>W("title"),Bt("again").onclick=()=>{on.choosing?W(c.mode):on.poke()},Bt("next").onclick=()=>{if(!on.choosing||sn){on.poke();return}hr(),on.dive(),Bt("next").blur()},_.forEach((E,J)=>{Bt("to"+J).onclick=()=>{J===c.place?(Ar(),hs(),c.party=1.2):W(()=>{mt.place=J,mt.found=Fn(mt.found,J),Zr(),Ce("title")})}}),Bt("pads").onclick=()=>{Ar(),hr(),setTimeout(()=>{location.href=`pads.html?v=${28}`},150)};let j={on:!1},ae=Jo.map((E,J)=>{let te=document.createElement("button"),Te=document.createElement("i");return te.className="tile",te.setAttribute("aria-label",E.name),Te.style.backgroundPosition=`${J%5*25}% ${pr(J/5)*50}%, center`,te.appendChild(Te),te.onclick=()=>Ue(E.id,te),Bt("garage").insertBefore(te,Bt("shut")),te}),Ne=()=>{let E=Fn(0,Jo.findIndex(J=>J.id===mt.car));ae.forEach((J,te)=>J.classList.toggle("on",E===te)),Bt("cars").lastElementChild.style.backgroundPosition=`${E%5*25}% ${pr(E/5)*50}%`},rt=E=>{j.on=E,document.body.classList.toggle("garage",E),document.activeElement&&document.activeElement.blur(),E&&(xn(),Ne(),j.all||(j.all=Jo.reduce((J,te)=>J.then(()=>qe(te.id)).catch(()=>{}),Promise.resolve())))};async function Ue(E,J){if(!(sn||j.wait)){j.wait=!0,Ar(),hr(),Jd(lc(E).voice),J.classList.remove("picked"),J.offsetWidth,J.classList.add("picked"),ae.forEach(te=>te.classList.toggle("on",te===J));try{await Promise.all([qe(E),new Promise(te=>{setTimeout(te,750)})]),mt.car=E,Zr(),W(()=>{rt(!1),Ne(),Ce("title"),c.party=1.6,c.fun=1.6},!0)}catch{Hi(),Ne()}j.wait=!1}}Bt("cars").onclick=()=>{Ar(),Ym(),W(()=>rt(!0),!0)},Bt("shut").onclick=()=>W(()=>rt(!1)),Ne();let Wt={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Zt=()=>ei.S.on||c.paused||c.mode==="title"||c.stage==="end",xn=()=>{kd(!1,0),gc(0),yc(0),_c(0)},mn=E=>{E===!!c.paused||E&&(sn||ei.S.on||c.mode==="title"||c.stage==="end")||(c.paused=E,document.body.classList.toggle("paused",E),E?(xn(),gt.l=gt.r=0):(Xe.seen=!1,document.activeElement&&document.activeElement.blur()),hr())};Bt("onward").onclick=()=>mn(!1),Bt("home3").onclick=()=>W("title"),Bt("halt").onclick=()=>mn(!0),Bt("me3").onclick=Bt("me").onclick,addEventListener("keydown",E=>{if(oo()){E.preventDefault();return}let J=Wt[E.key];if(E.key==="Enter"&&!Zt()&&!(document.activeElement&&document.activeElement.closest("button"))&&!E.repeat){E.preventDefault(),on.press(!1)||fn("key");return}if(J){if(J[1]>0&&!Zt()&&!E.repeat&&!(St.on&&tn(St.y)>.3)&&ii(),E.preventDefault(),Zt()){Fe="pad",E.repeat||zn(...J);return}J[0]&&(J[0]<0?gt.l=1:gt.r=1,E.repeat||on.pick(J[0]))}});function zn(E,J){let te=document.activeElement,Te=[...document.querySelectorAll("button")].filter(kt=>kt.offsetWidth&&getComputedStyle(kt).visibility!=="hidden"),Ve=kt=>{let Sn=kt.getBoundingClientRect();return[Sn.left+Sn.width/2,Sn.top+Sn.height/2]};if(!Te.includes(te)){(j.on?ae.find(Sn=>Sn.classList.contains("on")):ei.S.on?Bt("shelf").firstChild:c.paused?Bt("onward"):c.stage==="end"?Bt("next"):E>0?Bt("collect"):Bt("drive")).focus({focusVisible:!0});return}let[ut,wt]=Ve(te),yt=null,Rt=1e9;for(let kt of Te){if(kt===te)continue;let[Sn,Ui]=Ve(kt),nn=(Sn-ut)*E+(Ui-wt)*J,ti=tn((Sn-ut)*J)+tn((Ui-wt)*E);if(nn<8||ti>nn*2.2)continue;let Us=nn*(ti<(E?te.offsetHeight:te.offsetWidth)*.4?.4:1)+ti*1.8;Us<Rt&&(Rt=Us,yt=kt)}yt&&(yt.focus({focusVisible:!0}),Eo())}let St={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,lead:null,gone:0,two:!1,at:-1e9,pull:0},pi=()=>{let E=document.activeElement&&document.activeElement.closest("button");return E&&E.offsetWidth&&getComputedStyle(E).visibility!=="hidden"?E:null},vn=!1,qn=()=>{let E=Fe==="pad"&&Zt();if(E!==vn&&(vn=E,document.documentElement.classList.toggle("steer",E)),E&&!sn&&!pi()){let J=j.on?ae.find(te=>te.classList.contains("on")):ei.S.on?Bt("shelf").firstChild:c.paused?Bt("onward"):c.stage==="end"?Bt("next"):Bt("drive");J&&J.focus({focusVisible:!0})}};function _n(E){if(qn(),(St.wait-=E)>0)return;let J=[],te=c.mode!=="title"&&!ei.S.on,Te=0,Ve=0,ut=!1,wt=!1;try{for(let nn of navigator.getGamepads?navigator.getGamepads():[])if(nn&&nn.connected&&nn.axes.length>1&&nn.buttons.length){let ti=gr=>!!(nn.buttons[gr]&&nn.buttons[gr].pressed),Us=(ti(15)?1:0)-(ti(14)?1:0)||nn.axes[0],Pr=(ti(13)?1:0)-(ti(12)?1:0)||nn.axes[1];J.push({q:nn,i:nn.index,x:Us,y:Pr,push:ti(0)||ti(1)||ti(2)||ti(3),back:ti(8)||ti(9)||ti(16)||ti(17)||ti(4)&&ti(5)})}}catch{J.length=0}!!J.length!==St.on&&(St.on=!!J.length,document.documentElement.classList.toggle("pad",St.on),Jt(),c.mode==="title"&&P.fresh(St.on)),J.length>1!==St.two&&(St.two=J.length>1,document.documentElement.classList.toggle("duo",St.two)),St.lead!==null&&!J.some(nn=>nn.i===St.lead)?(St.gone+=E)>15&&(St.lead=P.pad=null,P.player=!1):St.gone=0;for(let nn of J){let ti=nn.push||tn(nn.x)>.5||tn(nn.y)>.5;ti&&(St.at=performance.now()),(te?St.lead===null&&ti&&nn.i!==P.pad:nn.push)&&(St.lead=nn.i)}let yt=null;for(let nn of J){if(te&&St.lead!==null&&nn.i!==St.lead&&(J.length>1||nn.i===P.pad)){yt=yt||nn;continue}tn(nn.x)>tn(Te)&&(Te=nn.x),tn(nn.y)>tn(Ve)&&(Ve=nn.y),ut=ut||nn.push,wt=wt||nn.back}if(ro(yt),!J.length){St.wait=.5,St.x=St.y=0;return}St.y=Ve;let Rt=Fe==="pad";(ut||wt||tn(Te)>.5||tn(Ve)>.5)&&(Fe="pad"),St.x=tn(Te)<.15?0:(Te-.15*Math.sign(Te))/.85;let kt=tn(Ve)>tn(Te)&&tn(Ve)>.6?Math.sign(Ve):0,Sn=kt?0:Te>.6?1:Te<-.6?-1:0,Ui=(Sn||kt)&&(Sn!==St.side||kt!==St.tilt);if(Ui?St.again=.45:(Sn||kt)&&Zt()&&(St.again-=E)<=0&&(St.again=.17,Ui=!0),Ui&&(Zt()?Rt&&pi()&&zn(Sn,kt):Sn&&c.stage!=="go"&&on.pick(Sn)),St.side=Sn,St.tilt=kt,Ve>.5&&Ve>tn(Te)*.85&&!Zt()){let nn=St.pull;St.pull+=E,nn<.13&&St.pull>=.13&&ii()}else Ve<.35&&(St.pull=0);if(ut&&!St.down)if(Ar(),Zt()){let nn=pi();nn&&vn&&nn.click()}else on.press(!1)||fn("pad");St.down=ut,wt&&!St.back&&(j.on?Bt("shut").click():ei.S.on?Bt("done").click():c.stage==="end"?W("title"):mn(!c.paused)),St.back=wt,qn()}let yi=!1,Yi=0;function ro(E){if(!E){P.x=P.y=0,Yi=0;return}let[J,te]=[0,1].map(wt=>{let yt=wt?E.y:E.x,Rt=E.q.axes[wt+2]||0,kt=tn(Rt)>tn(yt)?Rt:yt;return tn(kt)<.18?0:kn(kt*1.15,-1,1)}),Te=0,Ve=0;if(E.q.buttons.forEach((wt,yt)=>{yt>11&&yt<16||wt&&(wt.pressed||wt.value>.4)&&(Te|=1<<yt,Yi&1<<yt||(Ve=1))}),Yi=Te,c.paused||sn){P.x=P.y=0;return}if(P.x=J,P.y=te,!Ve&&tn(J)<.5&&tn(te)<.5)return;Ar(),P.pad=E.i;let ut=P.on;!ut&&c.stage!=="go"||(P.player=!0,ut?P.press=fi(2,P.press+Ve):(yi=!0,Qn(c.run+45),P.join()))}let oo=()=>St.two&&c.mode!=="title"&&!ei.S.on&&performance.now()-St.at<1500;Bt("swap").onclick=()=>{let E=[...navigator.getGamepads()].filter(J=>J&&J.connected&&J.index!==St.lead);E.length&&(P.pad=St.lead,St.lead=E[0].index,P.on&&(P.player=!0)),mn(!1)},addEventListener("keyup",E=>{E.key==="ArrowLeft"&&(gt.l=0),E.key==="ArrowRight"&&(gt.r=0)}),addEventListener("contextmenu",E=>E.preventDefault());let nh=[720,810,900,1080],lv=[24,25,30,48,50,60,72,75,90,100,120,144,165],vg=+new URLSearchParams(location.search).get("q")||0,ih=!1,mr={size:nh.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,gl())},to(E){this.size=E,this.slow=this.sum=this.good=0,this.skip=1,gl()},tick(E,J=0){if(!this.t0){this.t0=this.last=E;return}this.gaps.push(E-this.last),this.last=E,this.work+=J,this.n++;let te=E-this.t0;if(te<1e3)return;this.fps=this.n*1e3/te;let Te=this.work/this.n,Ve=this.gaps.sort((yt,Rt)=>yt-Rt),ut=1e3/Ve[pr(Ve.length*.25)],wt=lv.find(yt=>tn(yt-ut)<yt*.03);this.hz=wt||Math.round(ut),this.n=0,this.t0=E,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!vg&&!ih&&this.judge(this.fps)),Bt("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${n.height}p \xB7 screen ${this.hz} \xB7 work ${Te.toFixed(1)} \xB7 v${28}`},judge(E){this.hold--;let J=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let te=this.trial;if(te.sum+=E,++te.n<2)return;this.trial=null,te.sum/2>te.before+2.5?(this.need=fi(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=fi(600,this.wait*4),this.to(te.from))}else E<J*.9?(this.good=0,this.sum+=E,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Fn(0,this.size-(this.size===nh.length-1?2:1))))):(this.slow=this.sum=0,E>J*.95&&++this.good>=this.need&&this.size<nh.length-1&&this.to(this.size+1))}};function gl(){let E=innerWidth/innerHeight,J=Math.round(innerHeight*(devicePixelRatio||1)),te=vg||fi(ih?1440:nh[mr.size],J);e.setSize(Math.round(te*E),te,!1),i.aspect=E,i.fov=E<1.4?62:46,i.updateProjectionMatrix()}addEventListener("resize",gl),gl(),document.addEventListener("visibilitychange",()=>{Rm(document.hidden),mr.n=0,mr.t0=0,mr.work=0,mr.gaps.length=0,mr.skip=2});let ei=tv({kit:b,near:{get:(E,J,te)=>(G||b).get(E,J,te)},blob:$e,shadowMap:g,ute:M,paint:I,toys:ne,worn:Ke,onCoins:()=>Be(0),onDone:()=>W(()=>{let E=ei.S.hatWas,J=mt.looks[0];ei.close(),ih=!1,Ns&&(Ns.dispose(),Ns=null),mr.fresh(),gl(),We();let te=J.hat+J.dye;((c.mode==="title"||!c.lost)&&(c.hat==="mine"||!c.hat)||te!==E)&&(c.hat=h.mine?"mine":null,c.lost=!1,on.skipShop()),Ze(c.count,!0),Je!==dt(mt.car)&&Lt(dt(mt.car)),c.paused&&(xl(1e-4),xn()),Xe.seen=!1,gt.l=gt.r=0,_p=performance.now()})}),Ns=null,gp=new ft(new hi(2,2),new Ai({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));gp.frustumCulled=!1,ei.paint=()=>{let E=n.width,J=n.height;Ns?(Ns.width!==E||Ns.height!==J)&&Ns.setSize(E,J):(Ns=new ys(E,J,{samples:4,minFilter:ui,magFilter:ui}),e.properties.get(Ns).__useRenderToTexture=!1),e.setRenderTarget(Ns),e.render(ei.scene,ei.camera),e.setRenderTarget(null),gp.material.uniforms.map.value=Ns.texture,e.render(gp,ei.camera)};let _g=ei.open;ei.open=E=>{ei.S.hatWas=mt.looks[0].hat+mt.looks[0].dye,xn(),T.clear(),Ct.uHeave.value.set(0,0,0,0),Ct.uHills.value.set(0,0),Ct.uDusk.value.set(...av),Ct.uSunDir.value.copy(wu),Qe(),be&&Lt(ve),re.visible=Me.visible=le.shade.visible=!1,_g(E),ih=!0,mr.fresh(),gl()};let on=Iy({scene:t,M:d,geo:h,bigShadow:m,greenShadow:p,wildShadow:x,farmShadow:v,blob:$e,G:c,ptr:Xe,camera:i,act:et}),cv=new wn,uv=new jn,bg=new jn,hv=new rs,fa=Ds(),fv=Ds(),sh=Ds(),$i=Ds(),dv=Ds(0,-1,0),ws=Ds(),Sg=Ds(),Mg=Ds(),Tn=Ds(),da=(E,J,te,Te,Ve,ut,wt,yt,Rt=0,kt=0,Sn=0)=>{E.setMatrixAt(J,cv.compose(fa.set(te,Te,Ve),uv.setFromEuler(hv.set(Rt,kt,Sn)),fv.set(ut,wt,yt)))},gs=E=>(E=kn(E,0,1),E*E*(3-2*E)),pv=E=>{let J=kn((E-.6)/.2,0,1),te=Xt(J*xi);return{along:gs(E/.46),y:E<.3?5.7*Xt(E/.3*xi/2):E<.6?Pn(5.7,2.3,((E-.3)/.3)**2):E<.8?2.3+.1*Xt(J*38)*te:Pn(2.3,-5.2,((E-.8)/.2)**2),pitch:E<.14?.5*gs(E/.14):Pn(.5,-xi/2,gs((E-.14)/.38)),roll:.13*Xt(J*32)*te}},rh=E=>{let J=(te,Te,Ve)=>E>te-Te&&E<te+Ve;return E>li-62||J(Nt(),24,4)||c.place===3&&(J(Ki,28,14)||Yo.some(te=>te.lane===pt.lane&&J(te.at,38,10)))||c.lost&&Mc(c).some(te=>J(te.at,34,6))},Ic=()=>!!mt.robot&&!be&&!O.up&&O.wind>=1&&c.mode!=="title"&&c.stage==="go"&&!(c.turn>0)&&!on.cutting&&!on.tied&&!c.fly&&c.y<.3&&c.run>6&&[0,15,30,45].every(E=>!rh(c.run+E*c.f));function oh(E=1.25){Le(!0),Object.assign(O,{to:1,k:0,rate:E,wind:0,left:c.mode==="collect"?8:14,clicks:0}),c.stage==="go"&&(c.vy=2.8,c.y=Fn(c.y,.01)),Yd(!0),et.count("robot"),Se.visible&&(et.wool(!1),et.puffs(M.position,12)),M.getWorldPosition(Tn),et.burst(Tn.setY(Tn.y+1.4).clone(),22,6)}let ah=(E=.95)=>{O.to&&(O.to=0,O.rate=E,Yd(!1))},mv=()=>c.place===2?xm.some(E=>{let J=tn(E-c.s)%rn;return fi(J,rn-J)<17}):c.place===3&&pt.lane===1&&tn(Ri.at-c.run)<24,xp=E=>{c.y>.02||(c.vy=mv()?fi(E,4.6):E,c.y=.01,hs(),et.count("bound"))};function gv(){C.land(1),O.quake=1,Wm(),et.puffs(Tn.set(cn(c.s)+c.o,0,-c.s-.5),12);for(let E of ie)!E.gone&&E.fly<0&&E.pay<0&&E.drop>=1&&Ft(E)&&!Qt(E)&&Yt(E)>-7&&Yt(E)<13&&Y(E,!0)}function wg(){return O.up?(O.to&&O.k>.85&&!(c.turn>0)&&xp(9.4),!0):Ic()?(oh(),mt.robot<2&&(mt.robot=2,Zr()),!0):(O.wiggle=.5,!1)}function xv(E){if(O.show>=0)_v(E);else if(O.up){let J=ll(c).find(te=>(te.at-c.run)*c.f>-12&&(te.at-c.run)*c.f<44);if(O.to&&O.k>=1&&(O.left-=E,O.left<=0&&c.y<=0&&!J&&!(c.turn>0)&&ah()),O.to&&(rh(c.run)||c.stage!=="go")&&ah(.8),O.to&&O.k>.9&&c.y<=0&&!(c.turn>0)){let te=J?(J.at-c.run)*c.f:99;if(te<12.5&&te>-9.5){let Te=(te+12.5)/15.5;te<9&&(xc(),et.puffs(Tn.set(cn(c.s)+c.o,0,-c.s),6)),xp(Fn(5,8.5*Te)),O.dash=Te,c.speed=Fn(c.speed,15.5),et.count("river")}else c.place===1&&bo.some(Te=>(Te.at-c.run)*c.f<6.5&&(Te.at-c.run)*c.f>2)&&xp(9.4)}}else if(mt.robot&&c.mode!=="title"&&!be&&c.stage==="go"){if(O.wind<1&&c.speed>1){let J=pr(O.wind*12);O.wind=fi(1,O.wind+E/(c.mode==="collect"?20:9)),pr(O.wind*12)>J&&(O.turnTo=(O.turnTo||0)-xi/3),O.wind>=1&&(mc(7),he.getWorldPosition(Tn),et.burst(Tn.clone(),8,3))}if(c.mode==="collect"&&(O.think=(O.think||0)-E)<=0){O.think=.4;let J=ll(c)[1],te=J?J.at-c.run:0;c.f>0&&Ic()&&(te>44&&te<58||!(te>-10&&te<260)&&[0,12,24,36,48,60,72].every(Te=>!rh(c.run+Te)&&!on.busy(c.run+Te,pt.lane)))&&oh()}}O.up&&(O.k=kn(O.k+(O.to?E:-E)/O.rate,0,1),!O.to&&O.k<=0&&Le(!1)),O.fiveT=Fn(0,O.fiveT-E),O.wiggle=Fn(0,O.wiggle-E),he.visible=!!mt.robot&&!pe.visible&&!O.up,O.spin+=((O.turnTo||0)-O.spin)*Ss(14,E),O.up&&O.to&&O.show<0&&(O.turnTo=(O.turnTo||0)+E*2.4),he.rotation.z=O.spin+.4*O.wiggle*Xt(c.time*40)}function yv(E,J,te,Te){if(!O.up)return;let Ve=on.friend,ut=0;Ve&&(ut=kn(dl(-(Ve.x-M.position.x),-(Ve.z-M.position.z)),-1,1)),C.step(E,J,{k:O.k,speed:Te>=0?0:c.speed,steer:c.steer,lean:c.lean,up:te,party:c.party>0&&(c.stage!=="go"||c.speed<1),five:O.fiveT>0?O.five:0,face:O.face,look:ut,spin:O.spin,roll:c.wheel,still:c.speed<.6})&&(O.foot=!O.foot,Gm(O.foot))}let pa=2.5,yp=4.3,vp=6.3,vv=9.2;function _v(E){let J=O.show;O.show+=E;let te=O.show,Te=Rt=>J<Rt&&te>=Rt,Ve=li-c.run,ut=cn(c.s+Ve),wt=-(c.s+Ve),yt=Xr(ut,wt);if(be){pe.visible=te>.4&&te<3.4;let Rt=gs((te-.4)/.9),kt=gs((te-1.7)/1);et.mateHead(Tn),pe.position.set(Pn(ut,Tn.x,kt),Pn(yt+Pn(1.6,5.8,Rt),Tn.y+2.4,kt),Pn(wt,Tn.z,kt)),pe.rotation.set(0,te*5,0),pe.scale.setScalar(1.5*Rt),Te(.45)&&Hu(),Te(3.4)&&(et.burst(pe.position.clone(),40,8),Kr(),et.party(3),O.show=-1);return}if(pe.visible=te>.4&&te<pa,pe.visible){let Rt=gs((te-.4)/.8),kt=gs((te-1.3)/(pa-1.3)),Sn=kt*kt;he.getWorldPosition(Tn),pe.position.set(Pn(ut,Tn.x,kt)+2.6*Xt(kt*xi),Pn(yt+Pn(1.6,5.4,Rt),Tn.y,Sn)+1.8*Xt(kt*xi),Pn(wt,Tn.z+1.4*Xt(kt*xi),kt)),pe.rotation.set(0,(1-kt)*te*6,0),pe.scale.setScalar(Pn(2.1*Rt+.01,ip,Sn))}Te(.45)&&Hu(),Te(pa)&&(Hi(),hr(),O.turnTo=O.spin=0,c.vy=1.6,c.y=Fn(c.y,.01),he.getWorldPosition(Tn),et.burst(Tn.clone(),14,4));for(let Rt=0;Rt<6;Rt++)Te(pa+.25+Rt*.27)&&(Hm(Rt),O.turnTo-=xi*.72,O.quake=.3+Rt*.08);if(te>pa&&te<yp&&!O.up?Pc=.05*((te-pa)/(yp-pa)):Pc=0,Te(yp)&&(oh(1.9),O.turnTo=0),Te(vp-.4)){let Rt=i.position.x-M.position.x,kt=i.position.z-M.position.z;O.face=dl(-Rt,-kt)+c.yaw}Te(vp)&&(Vm(),O.quake=.5),Te(vp+.55)&&(et.party(1e3),Kr(),M.getWorldPosition(Tn),et.burst(Tn.setY(Tn.y+5).clone(),40,8))}let Pc=0;function xl(E){c.time+=E,Ct.uTime.value=c.time,_n(E),xv(E);let J=c.mode!=="title",te=c.mode==="drive"||c.mode==="both",Te=on.leap(),Ve=c.mode==="drive"?13:c.mode==="both"?10:c.mode==="collect"?8.5:8;c.slowT=Fn(0,c.slowT-E),c.shock=Fn(0,c.shock-E),c.wet&&!O.up&&(Ve=fi(Ve,8.5)),c.slowT>0&&(Ve=fi(Ve,c.slowV));let ut=Ve;J&&(Ve=on.speed(Ve)),O.dash>0&&(O.dash-=E,Ve=Fn(Ve,15.5));let wt=c.turn>0;wt&&(Ve=fi(Ve,4.2)),c.speed+=(Ve-c.speed)*Ss(c.slowT>0||Ve<ut?7:1.7,E),Ve===0&&c.speed<.05&&(c.speed=0),c.bump>0&&(c.speed=0,c.bump=c.bump<.6?0:c.bump*pl(-4.6*E),c.bump||(c.nose=0)),Te>=0&&(c.speed=0);let yt=Te>=0?pv(Te):null;yt?c.from||(c.from={o:c.o,run:c.run}):c.from=null,yt&&(c.vo=0,c.o=Pn(c.from.o,0,yt.along));let Rt=1.2*Xt(c.time*.5),kt=null;te&&((gt.l||gt.r)&&c.stage==="go"&&(Xe.x=kn(Xe.x+(gt.r-gt.l)*E*1.4,-.75,.75),Xe.seen=Xe.steer=!0),St.x?(kt=c.f*Math.sign(St.x)*Math.pow(tn(St.x),1.4),Rt=c.o+kt*3,Xe.steer=!1):Xe.seen&&Xe.steer!==!1?Rt=c.f*Xe.x*i.aspect*.4245*10.5/(1-Ot):(Rt=St.on?c.o:0,St.on&&(kt=0)),Rt=kn(Rt,-on.edge(-1),on.edge(1)));let Sn=Rt;J&&(Rt=on.drift(Rt));let Ui=te&&c.stage==="go"&&Rt===Sn,nn=Math.sign(c.vo),ti=J&&Ui?T.slip:0,Us=nn&&c.o*nn>on.edge(nn)-.6?1:1-.62*ti,Pr;if(Ui&&kt!==null){let ee=kn(kt*6.5,(-on.edge(-1)-c.o)*3,(on.edge(1)-c.o)*3);Pr=(ee-c.vo)*(tn(ee)<tn(c.vo)?8:5)*Us,c.skid=ee-c.vo}else{let ee=Ui?4.4:te&&c.stage==="go"?6.5:2.4,$t=(Rt-c.o)*ee/2;Pr=((Ui?kn($t,-7.5,7.5):$t)-c.vo)*2*ee*Us,c.skid=kn($t,-7.5,7.5)-c.vo}let gr=c.f;wt&&(c.turn=Fn(0,c.turn-E),c.spin=c.from0+c.swing*xi*gs(1-c.turn/un),gr=ns(c.spin),c.f=gr<0?-1:1,Pr=0,c.skid=0,c.vo=-Xt(c.spin)*c.speed,Rt=c.o,!c.turn&&tn(c.spin)>4&&(c.look-=c.spin,c.spin=0)),c.asked>0&&(c.asked-=E,bn()),c.look+=(c.spin-c.look)*Ss(wt?3.2:4.5,E),c.back=J&&ns(c.look)<0,c.f<0&&!wt&&(c.run<14||!ie.some(ee=>!ee.gone&&Ft(ee)&&Yt(ee)>-3&&Yt(ee)<170)&&!((c.roam-=E)>0))?(c.done1=(c.done1||0)+E)>.35&&(c.done1=0,Xi()):c.done1=0,c.drift+=(kn(c.skid*c.f*.055,-.26,.26)*ti-c.drift)*Ss(6,E),c.vo=kn(c.vo+Pr*E,-11,11),c.stage==="go"||Te>=0?c.o+=c.vo*E:c.vo=0;{let ee=(c.speed*gr-c.bump*c.f)*E;c.s+=ee,c.run+=ee}let Lc=c.s>rn?1:c.s<0?-1:0;if(Lc){let ee=Lc*rn;c.s-=ee,J||(c.run-=ee);for(let $t of ie)$t.from&&($t.from.z+=ee),$t.to&&($t.to.z+=ee);for(let $t of[ke,xe,Ge])for(let On of $t)On.z+=ee;on.shift(ee)}Zn(E),(c.y>0||c.vy>0)&&(c.vy-=17*E,c.y+=c.vy*E,c.y<=0&&(c.y=0,O.up&&c.vy<-5?(c.vy=0,gv()):c.vy<-2.4?(c.vy*=-.38,c.y=.01,Hi(),tn(c.o)<Un&&!c.wet&&et.puffs(Tn.set(cn(c.s)+c.o,0,-c.s+1),5)):c.vy=0));let si=cs(c.s),Fs=cn(c.s)+c.o,Lr=-c.s,Sv=dl(si*Fn(c.speed,1)+(wt?0:c.f*c.vo),Fn(c.speed,1));c.yaw+=(Sv-c.yaw)*Ss(16,E),c.steer+=((wt?-.55*c.swing:kn(c.f*(Rt-c.o)*.16+(cs(c.s+6*c.f)-si)*1.2,-.55,.55))-c.steer)*Ss(18,E),c.lean+=((wt?.08*c.swing*Xt(xi*c.turn/un):kn(-Pr*c.f*.0016,-.09,.09))-c.lean)*Ss(9,E);let Ig=tn(c.o)<Un-.6,bp=Ig?.012:.03,Bn=c.time,Ks=yt?null:c.fly,Dc=yt?yt.y+c.high*yt.along:c.y+(Ks?Ks.y+(Ks.z?Xr(Fs,Lr)-Xr(Fs,Lr+Ks.z):0):0),lh=yt?Lr-yt.along*(li-1.5-c.from.run):Lr+(Ks?Ks.z:0),ch=yt?Pn(Fs,cn(c.s+li-c.run),yt.along):Fs;M.visible=Te<1,c.whirl=Fn(0,c.whirl-E);let yl=(c.spin-c.yaw-c.drift+4*xi*(c.whirl>0?gs(1-c.whirl/1.5):0))*(yt?1-yt.along:1);A(ch,lh,yl,yt?1-yt.along:Ks&&Ks.on?0:1,E),M.position.set(ch,Dc+V.y,lh),yt?M.rotation.set(yt.pitch,yl,yt.roll,"YXZ"):(c.tilt+=((c.y>.02?c.nose:0)-c.tilt)*Ss(11,E),M.rotation.set(kn(c.vy*.02,-.12,.12)+c.tilt+(c.tall||Je.c.walks?0:V.pitch),yl,c.tall||Je.c.walks?0:V.roll,"YXZ")),Ut.position.set(ch-Rn[0]*Dc*.6,.055,lh-Rn[2]*Dc*.6),Ut.rotation.y=re.rotation.y=le.shade.rotation.y=yl-(ns(c.spin)<0?xi:0),re.position.copy(Ut.position),le.shade.position.copy(Ut.position),le.shade.visible=Te<.36&&!!Je.shadow&&!(Ks&&Ks.on),Me.position.copy(Ut.position),Me.rotation.y=re.rotation.y+O.face,Me.visible=Te<.36&&O.k>.4,Me.scale.setScalar(kn(O.k*1.4-.4,.1,1)),Ut.visible=Te<.36&&!be&&O.k<=.4&&!(Ks&&Ks.on),re.visible=Te<.36&&Je===_e,Se.t<1.5&&Je.fleece&&(Se.t+=E,Je.fleece.scale.setScalar(Fn(.4,1-pl(-Se.t*5)*ns(Se.t*16)*.5)));let Sp=fi(1,c.speed/6),Mv=bp*(Xt(Bn*21)+Xt(Bn*33.7))*Sp+.006*Xt(Bn*40)+.012,{c:ma}=Je,wv=ma.walks||ma.float!==void 0;for(let ee of Je.halves)wv?(ee.shell.rotation.set(0,0,ma.bank?0:-c.lean*1.2),ee.shell.position.y=(ma.float||0)*(1+.35*Xt(Bn*2.3))*(yt?1-yt.along:1)):(ee.shell.rotation.set(bp*.35*Xt(Bn*17)*Sp,0,-c.lean*(ma.bank?0:1)+bp*.4*Xt(Bn*13.3)*Sp),ee.shell.position.y=Mv+.9*tn(ee.shell.rotation.z)+1.7*tn(ee.shell.rotation.x));if(ma.bank&&(Je.root.rotation.z=c.lean*ma.bank*(yt?1-yt.along:1)),Pc)for(let ee of N)ee.shell.rotation.z+=Pc*Xt(Bn*47);if(Je.halves.length>1){let[ee,$t]=Je.halves;ee.g.position.z=-c.gap,$t.g.position.z=c.gap*.85,ee.g.rotation.x=kn(c.gap,-.2,1.3)*.14,$t.g.rotation.x=-kn(c.gap,-.2,1.3)*.12,Je.part&&Je.part(c.gap>.01)}if(M.scale.z=c.gap<0?1+c.gap:1,c.wheel-=c.speed*E/.52,Je.wheels.forEach((ee,$t)=>{ee.w.rotation.x=c.wheel*.52/(ee.r||.52),ee.hub.rotation.y=(be?ee.steers:$t<2)?-c.steer:0}),c.fun=Fn(0,(c.fun||0)-E),be){let ee=on.friend,$t=null;if(ee){let ci=dl(-(ee.x-ch),-(ee.z-lh));$t=kn(dl(Xt(ci-yl),ns(ci-yl)),-1.25,1.25)}let On={speed:c.speed,steer:c.steer,lean:c.lean,up:Dc,shock:c.shock>0,party:c.party>0,look:$t,dive:yt?yt.along:0,low:!J,fun:c.fun};Je===_e&&(ue.root.rotation.z=-c.lean*1.2,ue.root.position.y=yt?-.9*yt.along:0),(Je===_e?ue.step(E,Bn,On):Je.move(E,Bn,On))&&J&&(Je===_e?Pm:Xm)(c.foot=!c.foot)}O.up||ne.step(E,Bn,c.speed,c.steer,kn(-c.face,-1.2,1.2)),yv(E,Bn,yt?0:Dc,Te),se(E,Bn),c.tip>0&&(c.tip-=E)<=0&&(Bt("tip").className="");let vl=c.grab>0&&c.target?c.target:null,Pg=1e9;if(!vl&&J)for(let ee of ie){let $t=Yt(ee);!ee.gone&&!ee.low&&Ft(ee)&&ee.fly<0&&ee.pay<0&&ee.drop>=1&&$t>-2&&$t<26&&$t<Pg&&(Pg=$t,vl=ee)}c.grab=Fn(0,c.grab-E),c.party=Fn(0,c.party-E),M.updateMatrixWorld();let _l=.35*Xt(Bn*.6),uh=0,Nc=0,Ev=0;if(vl){let ee=st(vl);$i.set(Dt(vl),vl.y,-ee),ce.worldToLocal($i),_l=kn(dl($i.x,-$i.z+1.5)*1.15,-1.7,1.7),Nc=kn(1-(Cc($i.x,$i.z)-3)/14,.25,1),uh=kn(($i.y-1)*.12,0,.5)}c.mode==="title"&&(_l=Xt(Bn*.7)*.5),on.lookAtStall?(_l=1.25,uh=.15,Nc=0):(c.stage==="chest"||c.stage==="open"||c.stage==="end")&&(_l=0,Nc=0),c.party>0&&(_l=c.party>.5?xi-.35:0),Ht(c.stage==="shop"),c.hat!==Pe&&(Pe=c.hat,Z.setHat(c.hat?h[c.hat]:null,c.hat==="mine"?(As[mt.looks[0].hat]||{}).over:uy(c.hat).over,c.hat==="mine"?(As[mt.looks[0].hat]||{}).m:c.hat)),Z.sway(Bn,c.speed*.5),k.head.rotation.y=kn(-c.steer*.7,-.4,.4),c.face+=(_l-c.face)*Ss(c.party?7:8,E),K.rotation.y=-c.face,X.rotation.set(-uh*.6,0,.05*Xt(Bn*3)),Z.legs.rotation.y=-c.face*.75;let Lg=0,ga=0;Oe.t>=0&&(Oe.t+=E,ga=fi(1,Oe.t/Oe.long),Lg=(pn+.9*(Oe.long-Gt))*(1-Math.pow(tn(2*ga-1),2+2.4*(Oe.long-Gt))),ga>=1&&(Oe.t=-1,Oe.land=0,Hi())),Oe.land+=E,(c.party>0||c.stage!=="go")&&(Oe.land=9);let Mp=Oe.t>=0&&Oe.kind===1?-2*xi*gs((ga-.12)/.72):0,Tv=Oe.t>=0&&Oe.kind===2?2*xi*gs((ga-.08)/.8):0,Dg=Oe.t>=0&&Oe.kind===3?Xt(ga*xi):0,wp=Oe.t>=0?-.1*Xt(fi(1,ga*3)*xi)-.2*Dg:Oe.land<.6?.2*pl(-Oe.land*7)*ns(Oe.land*22):0;ce.rotation.set(Mp,Tv,.35*Dg*Xt(Bn*20)),ce.scale.set(1+wp*.5,1-wp,1+wp*.5),ce.position.x=ze[0],ce.position.z=ze[2]-1*Xt(Mp),ce.position.y=ze[1]+Lg+1*(1-ns(Mp))+(c.party>0&&Oe.t<0?tn(Xt(Bn*9))*.28:0)+(be||O.up?0:Fn(0,q.position.y));let hh=c.grab>0;de.forEach((ee,$t)=>{let On=$t?1:-1,ci=$t===1;Ev=ci,c.shock>0?$i.set(On*(.35+.1*Xt(Bn*30)),1,-.1):Oe.t>=0?$i.set(On*(Oe.kind===0?1.1:Oe.kind===3?.25:.45),Oe.kind===3?.2:1,Oe.kind===3?-.9:-.1):c.brace?$i.set(On*.16,1,.02):c.five===On?$i.set(On*.95,.85+.12*Xt(Bn*9),-.35):c.hold&&ci?$i.set(.42+.22*Xt(Bn*9),1,-.25):c.party>0?$i.set(On*(.55+.25*Xt(Bn*16)),1,.1):c.mode==="title"&&ci?$i.set(.75+.35*Xt(Bn*7),1,-.2):ci&&(Nc>0||hh)?$i.set(.25,Pn(-.1,.75,hh?1:Nc)+uh,hh?-1.1:-.75):$i.set(On*.85,-.75+.08*Xt(Bn*5),.15),bg.setFromUnitVectors(dv,$i.normalize()),ee.quaternion.slerp(bg,Ss(hh?26:9,E))}),de[1].updateWorldMatrix(!0,!1),sh.set(0,-.55,0).applyMatrix4(de[1].matrixWorld),ct=c.mode==="collect"&&Xe.seen&&c.stage==="go"?tt():null;let Ep=c.camYaw-c.look,Av=wt||tn(c.spin-c.look)>.3,Tp=[0,0,0],js=0,Ng=0,Ug=0;if(ie.forEach(ee=>{if(ee.gone)return;let $t=Yt(ee);if(ee.fly<0&&ee.pay<0&&ee.drop>=1&&($t>95||$t<(Av?-95:-12)))return;let On=st(ee),ci=Dt(ee),Qs=ee.y+(Qt(ee)?3.4*gs(O.k):0)+.12*Xt(Bn*2.6+ee.i),er=-On,Ii=1,bl=.55*Xt(Bn*2.1+ee.i*.8);if(ee.pay>=0){ee.wait-=E,ee.wait<0&&(ee.pay+=E/.55);let Ei=fi(1,ee.pay);ci=Pn(ee.from.x,ee.to.x,Ei),Qs=Pn(ee.from.y,ee.to.y,Ei)+Xt(Ei*xi)*1.6,er=Pn(ee.from.z,ee.to.z,Ei),Ii=ee.pay>0?.75:0,bl=Ei*10,ee.pay>=1&&(ee.pay=-1,ee.gone=!0,Ii=0)}else if(ee.drop<1){ee.wait-=E,ee.wait<0&&(ee.drop=fi(1,ee.drop+E/.75));let Ei=ee.drop;ci=Pn(ee.from.x,ci,Ei),er=Pn(ee.from.z,er,Ei),Qs=Pn(ee.from.y,ee.y,Ei)+Xt(Ei*xi)*3,Ii=ee.wait<0?fi(1,Ei*8):0,bl=Ei*12}else if(ee.fly<0){let Ei=Oe.t>=0&&c.stage==="go",gh=tn(ci-Fs);P.takes(ee,ci,On,Qs)?Y(ee,!0,1):ee.low||((Qt(ee)?Ei&&tn($t)<3.2&&gh<4.2:te&&c.stage==="go"&&tn($t-.6)<2.3&&gh<2.7+1.3*O.k)?Y(ee,!0):Ei&&c.mode==="collect"&&!Qt(ee)&&Ft(ee)&&!Oe.got&&$t>-3&&$t<10&&(Oe.got=!0,Y(ee))),ee.big+=((ee===ct?1.4:c.mode==="collect"?1.12:1)-ee.big)*Ss(14,E),Ii=c.mode==="title"?0:ee.big*kn((95-tn($t))/15,0,1)}if(ee.fly>=0){let Ei=ee.by?P.mouth:sh,gh=ee.from.distanceTo(Ei);ee.dur=ee.dur&&ee.fly>0?ee.dur:ee.by&&!ee.dur?.13:kn(gh*.018,.2,.5),ee.fly+=E/ee.dur;let Uc=fi(1,ee.fly),xh=Uc*Uc*(3-2*Uc);ci=Pn(ee.from.x,Ei.x,xh),Qs=Pn(ee.from.y,Ei.y+(ee.by?0:.35),xh)+Xt(Uc*xi)*(ee.by?.3:.8),er=Pn(ee.from.z,Ei.z,xh),Ii=Pn(ee.big,.55,xh),bl=Uc*9,ee.by||(c.grab=Fn(c.grab,.1),c.target=ee),ee.fly>=1&&(ee.fly=-1,ee.dur=0,ee.by&&P.ate(),He(ee,Ei),Ii=0)}$t<0&&Ii>0&&(Ii*=kn((Cc(i.position.x-ci,i.position.y-Qs,i.position.z-er)-1.6)/3,0,1));let Hg=.22*Xt(ee.i*2.3),Vg=1+.045*Xt(ee.i*3.7);if(Ii<.01||ee.gone||js>=ye)return;let Nv=js++,Lp=ee.i%3;ee.kind==="loon"?Tp[Lp]<6&&da(xt[Lp],Tp[Lp]++,ci,Qs,er,Ii,Ii,Ii,.05*Xt(Bn*1.7+ee.i),bl*.6-Ep,.1*Xt(Bn*1.3+ee.i*2)):ee.fly<0&&tn($t)>24?da(Ye,Ug++,ci,Qs,er,Ii,Ii*Vg,Ii,0,-Ep+bl,Hg):da(Ie,Ng++,ci,Qs,er,Ii,Ii*Vg,Ii,0,-Ep+bl,Hg);let Wg=Qs/Rn[1];da(Tt,Nv,ci-Rn[0]*Wg,0,er-Rn[2]*Wg,1.5*Ii,1,1.15*Ii)}),xt.forEach((ee,$t)=>{ee.count=Tp[$t],ee.instanceMatrix.needsUpdate=!0}),Tt.count=js,Ie.count=Ng,Ye.count=Ug,Ye.instanceMatrix.needsUpdate=Ie.instanceMatrix.needsUpdate=Tt.instanceMatrix.needsUpdate=!0,P.step(E,Bn),c.puffT-=E,c.puffT<=0&&T.wet>.35&&!c.wet&&c.speed>3&&c.y<.1&&Te<0){c.puffT=.11-.07*fi(1,tn(c.drift)*4),c.side=!c.side;let ee=c.side?1:-1;et.drops(Tn.set(Fs+ee*1,.12,Lr+1.7*c.f),1,.9,!0)}if(c.puffT<=0&&Ig&&!c.wet&&c.speed>1&&c.y<.1&&Te<0){c.puffT=(wt?.14:.34)/c.speed,c.side=!c.side;let ee=ke.find($t=>$t.t>=$t.life);if(ee){let $t=c.side?1:-1,On=ns(c.yaw-c.spin),ci=Xt(c.yaw-c.spin),Qs=$t*.98,er=1.75+ni()*.3;Object.assign(ee,{t:0,life:.75+ni()*.5,x:Fs+Qs*On-er*ci,y:.16,z:Lr+er*On+Qs*ci,vx:$t*(.9+ni()*1.9)+c.vo*.4,vy:.5+ni()*1,vz:-c.speed*gr*.8,size:.3+ni()*.32,r:ni()*6})}}js=0,ke.forEach(ee=>{if(ee.t+=E,ee.t>=ee.life)return;let $t=js++,On=ee.t/ee.life,ci=ee.size*fi(1,On*5)*(.45+On*1.5)*fi(1,(1-On)*2.2);ee.vz*=pl(-1.5*E),ee.vx*=pl(-1.2*E),ee.x+=ee.vx*E,ee.y+=ee.vy*E,ee.z+=ee.vz*E,da(at,$t,ee.x,ee.y,ee.z,ci,ci*.86,ci,ee.r+On*1.5,ee.r,On)}),at.count=js,at.instanceMatrix.needsUpdate=!0,js=0,xe.forEach(ee=>{if(ee.t+=E,ee.t>=ee.life)return;let $t=js++;ee.vy-=9*E,ee.x+=ee.vx*E,ee.y+=ee.vy*E,ee.z+=ee.vz*E;let On=ee.size*fi(1,(1-ee.t/ee.life)*3);da(qt,$t,ee.x,ee.y,ee.z,On*1.25,On*(.75+$t%3*.15),On,ee.t*7,ee.t*5,$t)}),qt.count=js,qt.instanceMatrix.needsUpdate=!0,js=0,Ge.forEach(ee=>{if(ee.t+=E,ee.t>=ee.life||ee.y<0){ee.t=9;return}let $t=js++;ee.vy-=12*E,ee.x+=ee.vx*E,ee.y+=ee.vy*E,ee.z+=ee.vz*E;let On=ee.size*fi(1,(1-ee.t/ee.life)*3);da(ht,$t,ee.x,ee.y,ee.z,On,On*1.25,On,ee.t*4,0,0)}),ht.count=js,ht.instanceMatrix.needsUpdate=!0;let Ap=on.step(E,Bn);if(Ap&&!c.wet&&J&&xc(),c.wet=Ap&&!(O.up&&c.y>.6),Ap&&c.speed>1&&(c.sprayT=(c.sprayT||0)-E)<0){c.sprayT=.045,c.side=!c.side;let ee=c.side?1:-1;et.drops(Tn.set(Fs+ee*1.05,.15,Lr+(ni()-.4)*3),1,1.8)}let Rv=(c.place!==2?1:J?.55:0)*dl(c.f*(cn(c.s+16*c.f)-cn(c.s)),16);c.camYaw+=(Rv-c.camYaw)*Ss(3,E),c.view+=((J?1:0)-c.view)*Ss(2.6,E),tn(c.view-(J?1:0))<.002&&(c.view=J?1:0);let xr=c.view,xa=Fn(Je.c.tall||0,1.25*gs(O.k)),Cv=Pn(xi+.86+(c.place===2?0:.1*Xt(Bn*.25)),0,xr),Fg=Pn(10.4+2.6*xa,9.3+2.4*xa+1.1*Fn(0,Je.back-2.95),xr)+Xt(xr*xi)*2.5,Iv=Pn(2.3+.5*xa,4.7+2.1*xa,xr),Pv=Pn(1,Ot,xr),Og=(c.run-Ri.at)*c.f,Lv=J&&c.place===3&&pt.lane===1?gs((Og+14)/10)*gs((32-Og)/9):0,kg=cn(c.s)+Pv*c.o,Rp=c.camYaw-c.look,zg=Rp+Cv;i.position.set(kg-Xt(zg)*Fg,Iv+.8*Xt(c.look)**2-on.low()*Pn(.7,2,Je.c.tall||0)-Lv*2.1*xa,Lr+ns(zg)*Fg);let Bg=Pn(0,7,xr);ws.set(kg+Xt(Rp)*Bg,Pn(.1+1.1*xa,1.15+.3*xa,xr),Lr-ns(Rp)*Bg),i.lookAt(ws);let Cp=J&&on.camera(Sg,Mg);if(c.peek+=((Cp?1:0)-c.peek)*Ss(on.cutting?6:Cp?2.6:3.2,E),!Cp&&c.peek<.003&&(c.peek=0),c.peek>0){let ee=c.peek*c.peek*(3-2*c.peek);i.position.lerp(Sg,ee),ws.lerp(Mg,ee)}if(c.place===2&&(c.quake=Fn(0,c.quake-E*1.6),i.position.y+=Eu(i.position.z)+.1*c.quake*Xt(Bn*38),ws.y+=Eu(ws.z)+.55*xr*(1-c.peek)),c.place===3){let ee=Xr(Fs,Lr),$t=Xr(i.position.x,i.position.z);i.position.y+=Pn(Fn(Pn(ee,$t,.45),$t-1.4),ee,c.peek),ws.y+=Pn(Pn(ee,Xr(ws.x,ws.z),.5),ee,c.peek)+1.1*on.gaze(E)*(1-c.peek)}if(O.up&&c.y>0&&!yt&&(i.position.y+=.5*c.y*(1-c.peek),ws.y+=.62*c.y*(1-c.peek)),O.quake>0&&(O.quake=Fn(0,O.quake-E*2.6),i.position.y+=.16*O.quake*Xt(Bn*40)),xr<1){let ee=ws.x-i.position.x,$t=ws.z-i.position.z,On=Cc(ee,$t);ws.x+=$t/On*1.15*(1-xr),ws.z-=ee/On*1.15*(1-xr)}i.lookAt(ws),i.updateMatrixWorld();let fh=Bt("hint"),dh=J&&on.hint(Tn);dh&&(Tn.y+=ec(Tn.x,Tn.z,i.position),Tn.project(i),fh.style.transform=`translate(${((Tn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Tn.y)/2*innerHeight).toFixed(1)}px)`),dh!==fh.on&&(fh.on=dh,fh.style.display=dh?"block":"none");let Dv=c.mode==="collect",ph=te&&mt.robot===1&&Ic()||J&&Dv&&c.stage==="go"&&c.f>0&&!wt&&Oe.t<0&&(on.hungry||(c.tally.high||0)<5&&ie.some(ee=>!ee.gone&&Qt(ee)&&ee.fly<0&&Yt(ee)>-1&&Yt(ee)<9&&Ft(ee)&&tn(Dt(ee)-Fs)<4.2)),mh=Bt("tap");ph&&(et.mateHead(Tn),Tn.y+=ec(Tn.x,Tn.z,i.position),Tn.project(i),mh.style.transform=`translate(${((Tn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Tn.y)/2*innerHeight).toFixed(1)}px)`),ph!==mh.on&&(mh.on=ph,mh.className=ph?"on":"");let Ip=te&&Ic();Ip!==O.shown&&(O.shown=Ip,document.body.classList.toggle("botready",Ip));let Pp=J&&c.stage==="go"&&c.run<li-58&&!on.cutting&&!on.tied&&(c.f<0||wt||c.run>14&&yn());Pp!==c.able&&(c.able=Pp,document.body.classList.toggle("turnable",Pp)),S.update(c.s,i.position,Bn,!J,c.back),T.step(E),kd(J&&Te<0&&!!Je.c.engine&&!O.up,kn(tn(c.vo)/8,0,1),Je.c.engine)}let bv=function(){this.array=null};for(let E of _)E.root.traverse(J=>{if(J.geometry&&J.geometry.boundingSphere)for(let te of[...Object.values(J.geometry.attributes),J.geometry.index])te&&te.onUpload(bv)});n.addEventListener("webglcontextlost",()=>location.reload()),mt.car!=="ute"&&mt.car!=="dino"&&await le.load(mt.car).catch(()=>{mt.car="ute"});for(let E of _)E.showAll(!0);Lt(_e),ue.colour([24,154,148]),L.visible=!0,ne.show(Xs.map(E=>E.id)),xl(.016),N.forEach(E=>{E.g.visible=!0}),re.visible=le.shade.visible=Me.visible=C.root.visible=pe.visible=he.visible=L.visible=Se.visible=!0,P.showAll(!0),on.showAll(!0),T.showAll(!0);for(let E of[Ie,Ye,Tt,...xt,at,qt,ht])E.count=1;e.compile(t,i),e.render(t,i),_g(0),ei.step(.016),M.visible=!0,e.compile(ei.scene,ei.camera),ei.paint(),ei.close(),Ns.dispose(),Ns=null,T.showAll(!1),le.shade.visible=Me.visible=C.root.visible=pe.visible=he.visible=!1,P.showAll(!1),Lt(dt(mt.car)),L.visible=Se.visible=!1,We(),Be(0),Ze(0,!0),xl(.016);for(let E of _)E.showAll(!1);on.showAll(!1),Q(mt.place),c.camYaw=cs(c.s),on.fresh(),T.force("sun"),xl(.016),document.body.className="title",Bt("loading").remove();let _p=performance.now(),Eg=0;window.ASSETS||fetch(mp("people.bin")).then(E=>E.ok?E.arrayBuffer():Promise.reject(E.status)).then(E=>{G=Tm(tc(E)),ei.redress()}).catch(()=>{});function Tg(E){requestAnimationFrame(Tg);let J=kn((E-_p)/1e3,.001,.05);_p=E;let te=performance.now();mr.tick(E,Eg),j.on?_n(J):ei.S.on?(_n(J),ei.step(J),ei.paint()):c.paused?(_n(J),e.render(t,i)):(xl(J),e.render(t,i)),Eg=performance.now()-te}requestAnimationFrame(Tg);let Ag=e.getContext(),Rg=Ag.getExtension("WEBGL_debug_renderer_info"),Cg=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);di=`${Cg?"Chromium "+Cg[1]:"browser ?"} \xB7 ${Rg?Ag.getParameter(Rg.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,Ms(),window.__game={yard:j,pad:_n,bot:C,B:O,canStand:Ic,noRoom:rh,standUp:oh,foldUp:ah,robotPress:wg,tailKey:he,flyKey:pe,fork:pt,gap:Hn,mid:Yn,laneX:Ua,hillAt:Xr,split:Zn,wool:Se,coinX:Dt,layCoins:En,heave:Eu,ute:M,roadX:cn,settle:Q,lands:_,mount:Lt,ride:ue,garage:le,bring:qe,quick:dt,get car(){return Je},pal:P,treats:Qn,toys:ne,spring:Oe,tap:fn,turnRound:Xi,grabCoin:Y,coinS:st,ahead:Yt,full:oe,gift:L,about:Ms,get riding(){return be},G:c,coins:ie,renderer:e,stats:mr,ptr:Xe,camera:i,step:xl,scene:t,level:on,go:Ce,act:et,choose:W,stick:St,builder:ei,saved:mt,dress:We,buddy:Z,driver:k,weather:T},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(E=>E.json()).then(({version:E})=>{E!==28&&new URLSearchParams(location.search).get("v")!==String(E)&&location.replace(`?v=${E}`)}).catch(()=>{})}FE();})();
