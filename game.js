/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var Op=0,nd=1,Bp=2;var qa=1,kp=2,jo=3,dr=0,li=1,Es=2,Yr=0,ea=1,id=2,sd=3,rd=4,qc=5;var $r=100,zp=101,Hp=102,Vp=103,Gp=104,Ya=200,Yc=201,$c=202,Wp=203,od=204,ad=205,Xp=206,qp=207,Yp=208,$p=209,Zp=210,Jp=211,Kp=212,Qp=213,jp=214,pc=0,mc=1,gc=2,Xo=3,xc=4,_c=5,vc=6,yc=7,ld=0,e0=1,t0=2,Ts=0,cd=1,ud=2,hd=3,dd=4,fd=5,pd=6,md=7;var gd=300,Ys=301,fr=302,$a=303,Za=304,ar=1e3,vs=1001,Mc=1002,In=1003,Zc=1004;var xd=1005;var zn=1006,n0=1007;var As=1008;var Vi=1009,_d=1010,vd=1011,ta=1012,Jc=1013,as=1014,Gi=1015,ls=1016,Kc=1017,Qc=1018,Zr=1020,yd=35902,Md=35899,Sd=1021,bd=1022,yi=1023,Ms=1026,Rs=1027,jc=1028,eu=1029,pr=1030,tu=1031;var nu=1033,Ja=33776,Ka=33777,Qa=33778,ja=33779,iu=35840,su=35841,ru=35842,ou=35843,au=36196,lu=37492,cu=37496,uu=37488,hu=37489,el=37490,du=37491,fu=37808,pu=37809,mu=37810,gu=37811,xu=37812,_u=37813,vu=37814,yu=37815,Mu=37816,Su=37817,bu=37818,wu=37819,Eu=37820,Tu=37821,Au=36492,Ru=36494,Cu=36495,Iu=36283,Pu=36284,tl=36285,Lu=36286;var Ca=2300,Sc=2301,hc=2302,Jh=2303,Kh=2400,Qh=2401,jh=2402;var i0=3200;var wd=0,s0=1,$s="",ki="srgb",Vr="srgb-linear",Ia="linear",Mn="srgb";var dc=7680;var r0=519,o0=512,a0=513,l0=514,Ed=515,c0=516,u0=517,Td=518,Ad=519,h0=35044,Rd=35048;var Cd="300 es",Ki=2e3,Pa=2001;function wg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Eg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Eg.Float16Array=Float16Array);function Tg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function d0(){let i=qo("canvas");return i.style.display="block",i}var up={},Yo=null;function Id(...i){let e="THREE."+i.shift();Yo?Yo("log",e,...i):console.log(e,...i)}function f0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=f0(i);let e="THREE."+i.shift();if(Yo)Yo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ht(...i){i=f0(i);let e="THREE."+i.shift();if(Yo)Yo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ys(...i){let e=i.join(" ");e in up||(up[e]=!0,Wt(...i))}function p0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var m0={[pc]:pc,[gc]:vc,[xc]:xc,[Xo]:_c,[mc]:mc,[vc]:gc,[yc]:yc,[_c]:Xo},Ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ah=Math.PI/180,bc=180/Math.PI;function nl(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]+"-"+hi[e&255]+hi[e>>8&255]+"-"+hi[e>>16&15|64]+hi[e>>24&255]+"-"+hi[t&63|128]+hi[t>>8&255]+"-"+hi[t>>16&255]+hi[t>>24&255]+hi[n&255]+hi[n>>8&255]+hi[n>>16&255]+hi[n>>24&255]).toLowerCase()}function ln(i,e,t){return Math.max(e,Math.min(t,i))}function Ag(i,e){return(i%e+e)%e}function Rh(i,e,t){return(1-t)*i+t*e}function Du(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Pd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Pd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Cg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Pd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fd=class Fd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fd.prototype.isVector2=!0;var cn=Fd,Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],g=n[s+3],d=r[o+0],x=r[o+1],_=r[o+2],S=r[o+3];if(g!==S||l!==d||c!==x||f!==_){let h=l*d+c*x+f*_+g*S;h<0&&(d=-d,x=-x,_=-_,S=-S,h=-h);let u=1-a;if(h<.9995){let v=Math.acos(h),w=Math.sin(v);u=Math.sin(u*v)/w,a=Math.sin(a*v)/w,l=l*u+d*a,c=c*u+x*a,f=f*u+_*a,g=g*u+S*a}else{l=l*u+d*a,c=c*u+x*a,f=f*u+_*a,g=g*u+S*a;let v=1/Math.sqrt(l*l+c*c+f*f+g*g);l*=v,c*=v,f*=v,g*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],g=r[o],d=r[o+1],x=r[o+2],_=r[o+3];return e[t]=a*_+f*g+l*x-c*d,e[t+1]=l*_+f*d+c*g-a*x,e[t+2]=c*_+f*x+a*d-l*g,e[t+3]=f*_-a*g-l*d-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),g=a(r/2),d=l(n/2),x=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*f*g+c*x*_,this._y=c*x*g-d*f*_,this._z=c*f*_+d*x*g,this._w=c*f*g-d*x*_;break;case"YXZ":this._x=d*f*g+c*x*_,this._y=c*x*g-d*f*_,this._z=c*f*_-d*x*g,this._w=c*f*g+d*x*_;break;case"ZXY":this._x=d*f*g-c*x*_,this._y=c*x*g+d*f*_,this._z=c*f*_+d*x*g,this._w=c*f*g-d*x*_;break;case"ZYX":this._x=d*f*g-c*x*_,this._y=c*x*g+d*f*_,this._z=c*f*_-d*x*g,this._w=c*f*g+d*x*_;break;case"YZX":this._x=d*f*g+c*x*_,this._y=c*x*g+d*f*_,this._z=c*f*_-d*x*g,this._w=c*f*g-d*x*_;break;case"XZY":this._x=d*f*g-c*x*_,this._y=c*x*g-d*f*_,this._z=c*f*_+d*x*g,this._w=c*f*g+d*x*_;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],g=t[10],d=n+a+g;if(d>0){let x=.5/Math.sqrt(d+1);this._w=.25/x,this._x=(f-l)*x,this._y=(r-c)*x,this._z=(o-s)*x}else if(n>a&&n>g){let x=2*Math.sqrt(1+n-a-g);this._w=(f-l)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+c)/x}else if(a>g){let x=2*Math.sqrt(1+a-n-g);this._w=(r-c)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(l+f)/x}else{let x=2*Math.sqrt(1+g-n-a);this._w=(o-s)/x,this._x=(r+c)/x,this._y=(l+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Od=class Od{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),f=2*(a*t-r*s),g=2*(r*n-o*t);return this.x=t+l*c+o*g-a*f,this.y=n+l*f+a*c-r*g,this.z=s+l*g+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ch.copy(this).projectOnVector(e),this.sub(Ch)}reflect(e){return this.sub(Ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Od.prototype.isVector3=!0;var ie=Od,Ch=new ie,hp=new Un,Bd=class Bd{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],g=n[7],d=n[2],x=n[5],_=n[8],S=s[0],h=s[3],u=s[6],v=s[1],w=s[4],M=s[7],b=s[2],y=s[5],p=s[8];return r[0]=o*S+a*v+l*b,r[3]=o*h+a*w+l*y,r[6]=o*u+a*M+l*p,r[1]=c*S+f*v+g*b,r[4]=c*h+f*w+g*y,r[7]=c*u+f*M+g*p,r[2]=d*S+x*v+_*b,r[5]=d*h+x*w+_*y,r[8]=d*u+x*M+_*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],g=f*o-a*c,d=a*l-f*r,x=c*r-o*l,_=t*g+n*d+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=g*S,e[1]=(s*c-f*n)*S,e[2]=(a*n-s*o)*S,e[3]=d*S,e[4]=(f*t-s*l)*S,e[5]=(s*r-a*t)*S,e[6]=x*S,e[7]=(n*l-c*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ih.makeScale(e,t)),this}rotate(e){return ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ih.makeRotation(-e)),this}translate(e,t){return ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bd.prototype.isMatrix3=!0;var Xt=Bd,Ih=new Xt,dp=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fp=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ig(){let i={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mn&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mn&&(s.r=Wo(s.r),s.g=Wo(s.g),s.b=Wo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$s?Ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vr]:{primaries:e,whitePoint:n,transfer:Ia,toXYZ:dp,fromXYZ:fp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ki},outputColorSpaceConfig:{drawingBufferColorSpace:ki}},[ki]:{primaries:e,whitePoint:n,transfer:Mn,toXYZ:dp,fromXYZ:fp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ki}}}),i}var an=Ig();function Xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Co,wc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Co===void 0&&(Co=qo("canvas")),Co.width=e.width,Co.height=e.height;let s=Co.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Co}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xs(t[n]/255)*255):t[n]=Xs(t[n]);return{data:t,width:e.width,height:e.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pg=0,$o=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=nl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ph(s[o].image)):r.push(Ph(s[o]))}else r=Ph(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Lg=0,Lh=new ie,_i=class i extends Ss{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vs,s=vs,r=zn,o=As,a=yi,l=Vi,c=i.DEFAULT_ANISOTROPY,f=$s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=nl(),this.name="",this.source=new $o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new cn(0,0),this.repeat=new cn(1,1),this.center=new cn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Wt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Wt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case Mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case Mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=gd;_i.DEFAULT_ANISOTROPY=1;var kd=class kd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ln(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],g=l[8],d=l[1],x=l[5],_=l[9],S=l[2],h=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(g-S)<.01&&Math.abs(_-h)<.01){if(Math.abs(f+d)<.1&&Math.abs(g+S)<.1&&Math.abs(_+h)<.1&&Math.abs(c+x+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(x+1)/2,b=(u+1)/2,y=(f+d)/4,p=(g+S)/4,E=(_+h)/4;return w>M&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=y/n,r=p/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=p/r,s=E/r),this.set(n,s,r,t),this}let v=Math.sqrt((h-_)*(h-_)+(g-S)*(g-S)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(h-_)/v,this.y=(g-S)/v,this.z=(d-f)/v,this.w=Math.acos((c+x+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this.w=ln(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this.w=ln(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kd.prototype.isVector4=!0;var An=kd,Ec=class extends Ss{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new An(0,0,e,t),this.scissorTest=!1,this.viewport=new An(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _i({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $o(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},La=class extends _i{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends _i{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xc=class Xc{constructor(e,t,n,s,r,o,a,l,c,f,g,d,x,_,S,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,f,g,d,x,_,S,h)}set(e,t,n,s,r,o,a,l,c,f,g,d,x,_,S,h){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=g,u[14]=d,u[3]=x,u[7]=_,u[11]=S,u[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Io.setFromMatrixColumn(e,0).length(),r=1/Io.setFromMatrixColumn(e,1).length(),o=1/Io.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let d=o*f,x=o*g,_=a*f,S=a*g;t[0]=l*f,t[4]=-l*g,t[8]=c,t[1]=x+_*c,t[5]=d-S*c,t[9]=-a*l,t[2]=S-d*c,t[6]=_+x*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*f,x=l*g,_=c*f,S=c*g;t[0]=d+S*a,t[4]=_*a-x,t[8]=o*c,t[1]=o*g,t[5]=o*f,t[9]=-a,t[2]=x*a-_,t[6]=S+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*f,x=l*g,_=c*f,S=c*g;t[0]=d-S*a,t[4]=-o*g,t[8]=_+x*a,t[1]=x+_*a,t[5]=o*f,t[9]=S-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*f,x=o*g,_=a*f,S=a*g;t[0]=l*f,t[4]=_*c-x,t[8]=d*c+S,t[1]=l*g,t[5]=S*c+d,t[9]=x*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,x=o*c,_=a*l,S=a*c;t[0]=l*f,t[4]=S-d*g,t[8]=_*g+x,t[1]=g,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=x*g+_,t[10]=d-S*g}else if(e.order==="XZY"){let d=o*l,x=o*c,_=a*l,S=a*c;t[0]=l*f,t[4]=-g,t[8]=c*f,t[1]=d*g+S,t[5]=o*f,t[9]=x*g-_,t[2]=_*g-x,t[6]=a*f,t[10]=S*g+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dg,e,Ng)}lookAt(e,t,n){let s=this.elements;return Oi.subVectors(e,t),Oi.lengthSq()===0&&(Oi.z=1),Oi.normalize(),ir.crossVectors(n,Oi),ir.lengthSq()===0&&(Math.abs(n.z)===1?Oi.x+=1e-4:Oi.z+=1e-4,Oi.normalize(),ir.crossVectors(n,Oi)),ir.normalize(),kl.crossVectors(Oi,ir),s[0]=ir.x,s[4]=kl.x,s[8]=Oi.x,s[1]=ir.y,s[5]=kl.y,s[9]=Oi.y,s[2]=ir.z,s[6]=kl.z,s[10]=Oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],g=n[5],d=n[9],x=n[13],_=n[2],S=n[6],h=n[10],u=n[14],v=n[3],w=n[7],M=n[11],b=n[15],y=s[0],p=s[4],E=s[8],A=s[12],I=s[1],N=s[5],G=s[9],L=s[13],F=s[2],P=s[6],V=s[10],U=s[14],X=s[3],B=s[7],q=s[11],ne=s[15];return r[0]=o*y+a*I+l*F+c*X,r[4]=o*p+a*N+l*P+c*B,r[8]=o*E+a*G+l*V+c*q,r[12]=o*A+a*L+l*U+c*ne,r[1]=f*y+g*I+d*F+x*X,r[5]=f*p+g*N+d*P+x*B,r[9]=f*E+g*G+d*V+x*q,r[13]=f*A+g*L+d*U+x*ne,r[2]=_*y+S*I+h*F+u*X,r[6]=_*p+S*N+h*P+u*B,r[10]=_*E+S*G+h*V+u*q,r[14]=_*A+S*L+h*U+u*ne,r[3]=v*y+w*I+M*F+b*X,r[7]=v*p+w*N+M*P+b*B,r[11]=v*E+w*G+M*V+b*q,r[15]=v*A+w*L+M*U+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],g=e[6],d=e[10],x=e[14],_=e[3],S=e[7],h=e[11],u=e[15],v=l*x-c*d,w=a*x-c*g,M=a*d-l*g,b=o*x-c*f,y=o*d-l*f,p=o*g-a*f;return t*(S*v-h*w+u*M)-n*(_*v-h*b+u*y)+s*(_*w-S*b+u*p)-r*(_*M-S*y+h*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],g=e[9],d=e[10],x=e[11],_=e[12],S=e[13],h=e[14],u=e[15],v=t*a-n*o,w=t*l-s*o,M=t*c-r*o,b=n*l-s*a,y=n*c-r*a,p=s*c-r*l,E=f*S-g*_,A=f*h-d*_,I=f*u-x*_,N=g*h-d*S,G=g*u-x*S,L=d*u-x*h,F=v*L-w*G+M*N+b*I-y*A+p*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/F;return e[0]=(a*L-l*G+c*N)*P,e[1]=(s*G-n*L-r*N)*P,e[2]=(S*p-h*y+u*b)*P,e[3]=(d*y-g*p-x*b)*P,e[4]=(l*I-o*L-c*A)*P,e[5]=(t*L-s*I+r*A)*P,e[6]=(h*M-_*p-u*w)*P,e[7]=(f*p-d*M+x*w)*P,e[8]=(o*G-a*I+c*E)*P,e[9]=(n*I-t*G-r*E)*P,e[10]=(_*y-S*M+u*v)*P,e[11]=(g*M-f*y-x*v)*P,e[12]=(a*A-o*N-l*E)*P,e[13]=(t*N-n*A+s*E)*P,e[14]=(S*w-_*b-h*v)*P,e[15]=(f*b-g*w+d*v)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,g=a+a,d=r*c,x=r*f,_=r*g,S=o*f,h=o*g,u=a*g,v=l*c,w=l*f,M=l*g,b=n.x,y=n.y,p=n.z;return s[0]=(1-(S+u))*b,s[1]=(x+M)*b,s[2]=(_-w)*b,s[3]=0,s[4]=(x-M)*y,s[5]=(1-(d+u))*y,s[6]=(h+v)*y,s[7]=0,s[8]=(_+w)*p,s[9]=(h-v)*p,s[10]=(1-(d+S))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Io.set(s[0],s[1],s[2]).length(),a=Io.set(s[4],s[5],s[6]).length(),l=Io.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ts.copy(this);let c=1/o,f=1/a,g=1/l;return ts.elements[0]*=c,ts.elements[1]*=c,ts.elements[2]*=c,ts.elements[4]*=f,ts.elements[5]*=f,ts.elements[6]*=f,ts.elements[8]*=g,ts.elements[9]*=g,ts.elements[10]*=g,t.setFromRotationMatrix(ts),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Ki,l=!1){let c=this.elements,f=2*r/(t-e),g=2*r/(n-s),d=(t+e)/(t-e),x=(n+s)/(n-s),_,S;if(l)_=r/(o-r),S=o*r/(o-r);else if(a===Ki)_=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Pa)_=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=g,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ki,l=!1){let c=this.elements,f=2/(t-e),g=2/(n-s),d=-(t+e)/(t-e),x=-(n+s)/(n-s),_,S;if(l)_=1/(o-r),S=o/(o-r);else if(a===Ki)_=-2/(o-r),S=-(o+r)/(o-r);else if(a===Pa)_=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=g,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xc.prototype.isMatrix4=!0;var hn=Xc,Io=new ie,ts=new hn,Dg=new ie(0,0,0),Ng=new ie(1,1,1),ir=new ie,kl=new ie,Oi=new ie,pp=new hn,mp=new Un,Ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],g=s[2],d=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ln(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(d,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,x),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mp.setFromEuler(this),this.setFromQuaternion(mp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ug=0,gp=new ie,Po=new Un,zs=new hn,zl=new ie,ba=new ie,Fg=new ie,Og=new Un,xp=new ie(1,0,0),_p=new ie(0,1,0),vp=new ie(0,0,1),yp={type:"added"},Bg={type:"removed"},Lo={type:"childadded",child:null},Dh={type:"childremoved",child:null},Nh=!0,Uh=!0,bs=class i extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=nl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ie,t=new Ti,n=new Un,s=new ie(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new hn},normalMatrix:{value:new Xt}}),this.matrix=new hn,this.matrixWorld=new hn,this.matrixAutoUpdate=Nh,this.matrixWorldAutoUpdate=Uh,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Po.setFromAxisAngle(e,t),this.quaternion.multiply(Po),this}rotateOnWorldAxis(e,t){return Po.setFromAxisAngle(e,t),this.quaternion.premultiply(Po),this}rotateX(e){return this.rotateOnAxis(xp,e)}rotateY(e){return this.rotateOnAxis(_p,e)}rotateZ(e){return this.rotateOnAxis(vp,e)}translateOnAxis(e,t){return gp.copy(e).applyQuaternion(this.quaternion),this.position.add(gp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xp,e)}translateY(e){return this.translateOnAxis(_p,e)}translateZ(e){return this.translateOnAxis(vp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zl.copy(e):zl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zs.lookAt(ba,zl,this.up):zs.lookAt(zl,ba,this.up),this.quaternion.setFromRotationMatrix(zs),s&&(zs.extractRotation(s.matrixWorld),Po.setFromRotationMatrix(zs),this.quaternion.premultiply(Po.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yp),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bg),Dh.child=e,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zs.multiply(e.parent.matrixWorld)),e.applyMatrix4(zs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yp),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,Fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,Og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let g=l[c];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),g=o(e.shapes),d=o(e.skeletons),x=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),g.length>0&&(n.shapes=g),d.length>0&&(n.skeletons=d),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ys('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ys('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ys('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ys('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uh=e}};bs.DEFAULT_UP=new ie(0,1,0);var dt=class extends bs{constructor(){super(),this.isGroup=!0,this.type="Group"}},kg={type:"move"},Zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let h=t.getJointPose(S,n),u=this._getHandJoint(c,S);h!==null&&(u.matrix.fromArray(h.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=h.radius),u.visible=h!==null}let f=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],d=f.position.distanceTo(g.position),x=.02,_=.005;c.inputState.pinching&&d>x+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=x-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},g0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Or={h:0,s:0,l:0};function Fh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ki){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,an.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=an.workingColorSpace){return this.r=e,this.g=t,this.b=n,an.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=an.workingColorSpace){if(e=Ag(e,1),t=ln(t,0,1),n=ln(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Fh(o,r,e+1/3),this.g=Fh(o,r,e),this.b=Fh(o,r,e-1/3)}return an.colorSpaceToWorking(this,s),this}setStyle(e,t=ki){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Wt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Wt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ki){let n=g0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Wt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}copyLinearToSRGB(e){return this.r=Wo(e.r),this.g=Wo(e.g),this.b=Wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ki){return an.workingToColorSpace(di.copy(this),e),Math.round(ln(di.r*255,0,255))*65536+Math.round(ln(di.g*255,0,255))*256+Math.round(ln(di.b*255,0,255))}getHexString(e=ki){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=an.workingColorSpace){an.workingToColorSpace(di.copy(this),t);let n=di.r,s=di.g,r=di.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let g=o-a;switch(c=f<=.5?g/(o+a):g/(2-o-a),o){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=an.workingColorSpace){return an.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=ki){an.workingToColorSpace(di.copy(this),e);let t=di.r,n=di.g,s=di.b;return e!==ki?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(Or),ns.s===0&&(ns.h=Or.h),Or.s===0&&(Or.h=ns.h);let n=Rh(ns.h,Or.h,t),s=Rh(ns.s,Or.s,t),r=Rh(ns.l,Or.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new pn;pn.NAMES=g0;var Gr=class extends bs{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},is=new ie,Hs=new ie,Oh=new ie,Vs=new ie,Do=new ie,No=new ie,Mp=new ie,Bh=new ie,kh=new ie,zh=new ie,Hh=new An,Vh=new An,Gh=new An,Na=class i{constructor(e=new ie,t=new ie,n=new ie){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),is.subVectors(e,t),s.cross(is);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){is.subVectors(s,t),Hs.subVectors(n,t),Oh.subVectors(e,t);let o=is.dot(is),a=is.dot(Hs),l=is.dot(Oh),c=Hs.dot(Hs),f=Hs.dot(Oh),g=o*c-a*a;if(g===0)return r.set(0,0,0),null;let d=1/g,x=(c*l-a*f)*d,_=(o*f-a*l)*d;return r.set(1-x-_,_,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vs)===null?!1:Vs.x>=0&&Vs.y>=0&&Vs.x+Vs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vs.x),l.addScaledVector(o,Vs.y),l.addScaledVector(a,Vs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hh.setScalar(0),Vh.setScalar(0),Gh.setScalar(0),Hh.fromBufferAttribute(e,t),Vh.fromBufferAttribute(e,n),Gh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hh,r.x),o.addScaledVector(Vh,r.y),o.addScaledVector(Gh,r.z),o}static isFrontFacing(e,t,n,s){return is.subVectors(n,t),Hs.subVectors(e,t),is.cross(Hs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return is.subVectors(this.c,this.b),Hs.subVectors(this.a,this.b),is.cross(Hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Do.subVectors(s,n),No.subVectors(r,n),Bh.subVectors(e,n);let l=Do.dot(Bh),c=No.dot(Bh);if(l<=0&&c<=0)return t.copy(n);kh.subVectors(e,s);let f=Do.dot(kh),g=No.dot(kh);if(f>=0&&g<=f)return t.copy(s);let d=l*g-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(Do,o);zh.subVectors(e,r);let x=Do.dot(zh),_=No.dot(zh);if(_>=0&&x<=_)return t.copy(r);let S=x*c-l*_;if(S<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(No,a);let h=f*_-x*g;if(h<=0&&g-f>=0&&x-_>=0)return Mp.subVectors(r,s),a=(g-f)/(g-f+(x-_)),t.copy(s).addScaledVector(Mp,a);let u=1/(h+S+d);return o=S*u,a=d*u,t.copy(n).addScaledVector(Do,o).addScaledVector(No,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ws=class{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ss.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ss.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ss.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ss):ss.fromBufferAttribute(r,o),ss.applyMatrix4(e.matrixWorld),this.expandByPoint(ss);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hl.copy(n.boundingBox)),Hl.applyMatrix4(e.matrixWorld),this.union(Hl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ss),ss.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wa),Vl.subVectors(this.max,wa),Uo.subVectors(e.a,wa),Fo.subVectors(e.b,wa),Oo.subVectors(e.c,wa),!Wh(zg,Uo,Fo,Oo,Vl)))return!1;sr.subVectors(Fo,Uo),rr.subVectors(Oo,Fo),Br.subVectors(Uo,Oo);let t=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-Br.z,Br.y,sr.z,0,-sr.x,rr.z,0,-rr.x,Br.z,0,-Br.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-Br.y,Br.x,0];return Wh(t,Uo,Fo,Oo,Vl)?(Gl.crossVectors(sr,rr),t=[Gl.x,Gl.y,Gl.z],Wh(t,Uo,Fo,Oo,Vl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ss).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ss).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gs=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],ss=new ie,Hl=new ws,Uo=new ie,Fo=new ie,Oo=new ie,sr=new ie,rr=new ie,Br=new ie,wa=new ie,Vl=new ie,Gl=new ie,kr=new ie,zg=[1,0,0,0,1,0,0,0,1];function Wh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){kr.fromArray(i,r);let a=s.x*Math.abs(kr.x)+s.y*Math.abs(kr.y)+s.z*Math.abs(kr.z),l=e.dot(kr),c=t.dot(kr),f=n.dot(kr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var $n=new ie,Wl=new cn,Hg=0,Cn=class extends Ss{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=h0,this.updateRanges=[],this.gpuType=Gi,this.version=0,this._normalizationScale=e!==void 0?Pd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wl.fromBufferAttribute(this,t),Wl.applyMatrix3(e),this.setXY(t,Wl.x,Wl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix3(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cg(e,this.array)}};var Ua=class extends Cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fa=class extends Cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var si=class extends Cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vg=new ws,Ea=new ie,Xh=new ie,lr=class{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ea,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(Xh)),this.expandByPoint(Ea.copy(e.center).sub(Xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gg=0,Ji=new hn,qh=new bs,Bo=new ie,Bi=new ws,Ta=new ws,xs=new ie,Xl=new ie,ql=new ie,ei=class i extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=nl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wg(e)?Fa:Ua)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ji.makeRotationFromQuaternion(e),this.applyMatrix4(Ji),this}rotateX(e){return Ji.makeRotationX(e),this.applyMatrix4(Ji),this}rotateY(e){return Ji.makeRotationY(e),this.applyMatrix4(Ji),this}rotateZ(e){return Ji.makeRotationZ(e),this.applyMatrix4(Ji),this}translate(e,t,n){return Ji.makeTranslation(e,t,n),this.applyMatrix4(Ji),this}scale(e,t,n){return Ji.makeScale(e,t,n),this.applyMatrix4(Ji),this}lookAt(e){return qh.lookAt(e),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bo).negate(),this.translate(Bo.x,Bo.y,Bo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new si(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bi.setFromBufferAttribute(r),this.morphTargetsRelative?(Xl.addVectors(this.boundingBox.min,Bi.min),ql.addVectors(this.boundingBox.max,Bi.max),this.boundingBox.expandByPoint(Xl),this.boundingBox.expandByPoint(ql)):(this.boundingBox.expandByPoint(Bi.min),this.boundingBox.expandByPoint(Bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){let n=this.boundingSphere.center;if(Bi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ta.setFromBufferAttribute(a),this.morphTargetsRelative?(Xl.addVectors(Bi.min,Ta.min),ql.addVectors(Bi.max,Ta.max),Bi.expandByPoint(Xl),Bi.expandByPoint(ql)):(Bi.expandByPoint(Ta.min),Bi.expandByPoint(Ta.max))}Bi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xs.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xs));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)xs.fromBufferAttribute(a,c),l&&(Bo.fromBufferAttribute(e,c),xs.add(Bo)),s=Math.max(s,n.distanceToSquared(xs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new ie,l[A]=new ie;let f=new ie,g=new ie,d=new ie,x=new cn,_=new cn,S=new cn,h=new ie,u=new ie;function v(A,I,N){c[A]=c[I]=c[N]=1,f.fromBufferAttribute(n,A),g.fromBufferAttribute(n,I),d.fromBufferAttribute(n,N),x.fromBufferAttribute(r,A),_.fromBufferAttribute(r,I),S.fromBufferAttribute(r,N),g.sub(f),d.sub(f),_.sub(x),S.sub(x);let G=1/(_.x*S.y-S.x*_.y);isFinite(G)&&(h.copy(g).multiplyScalar(S.y).addScaledVector(d,-_.y).multiplyScalar(G),u.copy(d).multiplyScalar(_.x).addScaledVector(g,-S.x).multiplyScalar(G),a[A].add(h),a[I].add(h),a[N].add(h),l[A].add(u),l[I].add(u),l[N].add(u))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,I=w.length;A<I;++A){let N=w[A],G=N.start,L=N.count;for(let F=G,P=Math.min(e.count,G+L);F<P;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new ie,b=new ie,y=new ie,p=new ie;function E(A){y.fromBufferAttribute(s,A),p.copy(y);let I=a[A];M.copy(I),M.sub(y.multiplyScalar(y.dot(I))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),b.crossVectors(p,I);let G=b.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,G)}for(let A=0,I=n.count;A<I;++A)c[A]&&E(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,x=n.count;d<x;d++)n.setXYZ(d,0,0,0);let s=new ie,r=new ie,o=new ie,a=new ie,l=new ie,c=new ie,f=new ie,g=new ie;if(e)for(let d=0,x=e.count;d<x;d+=3){let _=e.getX(d+0),S=e.getX(d+1),h=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,h),f.subVectors(o,r),g.subVectors(s,r),f.cross(g),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,h),a.add(f),l.add(f),c.add(f),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let d=0,x=t.count;d<x;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),g.subVectors(s,r),f.cross(g),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xs.fromBufferAttribute(e,t),xs.normalize(),e.setXYZ(t,xs.x,xs.y,xs.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,g=a.normalized,d=new c.constructor(l.length*f),x=0,_=0;for(let S=0,h=l.length;S<h;S++){a.isInterleavedBufferAttribute?x=l[S]*a.data.stride+a.offset:x=l[S]*f;for(let u=0;u<f;u++)d[_++]=c[x++]}return new Cn(d,f,g)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,g=c.length;f<g;f++){let d=c[f],x=e(d,n);l.push(x)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let g=0,d=c.length;g<d;g++){let x=c[g];f.push(x.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],g=r[c];for(let d=0,x=g.length;d<x;d++)f.push(g[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let g=o[c];this.addGroup(g.start,g.count,g.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yh=new ie,Wg=new ie,Xg=new Xt,rs=class{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yh.subVectors(n,t).cross(Wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xg.getNormalMatrix(e),s=this.coplanarPoint(Yh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qg=0,Wr=class extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=nl(),this.name="",this.type="Material",this.blending=ea,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=od,this.blendDst=ad,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pn(0,0,0),this.blendAlpha=0,this.depthFunc=Xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dc,this.stencilZFail=dc,this.stencilZPass=dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Wt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Wt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new rs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new cn().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new cn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ws=new ie,$h=new ie,Yl=new ie,$l=new ie,Ac=class{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ws.copy(this.origin).addScaledVector(this.direction,t),Ws.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$h.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),$l.copy(this.origin).sub($h);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yl),a=$l.dot(this.direction),l=-$l.dot(Yl),c=$l.lengthSq(),f=Math.abs(1-o*o),g,d,x,_;if(f>0)if(g=o*l-a,d=o*a-l,_=r*f,g>=0)if(d>=-_)if(d<=_){let S=1/f;g*=S,d*=S,x=g*(g+o*d+2*a)+d*(o*g+d+2*l)+c}else d=r,g=Math.max(0,-(o*d+a)),x=-g*g+d*(d+2*l)+c;else d=-r,g=Math.max(0,-(o*d+a)),x=-g*g+d*(d+2*l)+c;else d<=-_?(g=Math.max(0,-(-o*r+a)),d=g>0?-r:Math.min(Math.max(-r,-l),r),x=-g*g+d*(d+2*l)+c):d<=_?(g=0,d=Math.min(Math.max(-r,-l),r),x=d*(d+2*l)+c):(g=Math.max(0,-(o*r+a)),d=g>0?r:Math.min(Math.max(-r,-l),r),x=-g*g+d*(d+2*l)+c);else d=o>0?-r:r,g=Math.max(0,-(o*d+a)),x=-g*g+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy($h).addScaledVector(Yl,d),x}intersectSphere(e,t){if(e.radius<0)return null;Ws.subVectors(e.center,this.origin);let n=Ws.dot(this.direction),s=Ws.dot(Ws)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),g>=0?(a=(e.min.z-d.z)*g,l=(e.max.z-d.z)*g):(a=(e.max.z-d.z)*g,l=(e.min.z-d.z)*g),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ws)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,g=e.x-o.x,d=e.y-o.y,x=e.z-o.z,_=t.x-o.x,S=t.y-o.y,h=t.z-o.z,u=n.x-o.x,v=n.y-o.y,w=n.z-o.z,M=Math.abs(l),b=Math.abs(c),y=Math.abs(f),p,E,A,I,N,G,L,F,P,V,U,X;if(M>=b&&M>=y?(A=l,G=g,P=_,X=u,l>=0?(p=c,E=f,I=d,N=x,L=S,F=h,V=v,U=w):(p=f,E=c,I=x,N=d,L=h,F=S,V=w,U=v)):b>=y?(A=c,G=d,P=S,X=v,c>=0?(p=f,E=l,I=x,N=g,L=h,F=_,V=w,U=u):(p=l,E=f,I=g,N=x,L=_,F=h,V=u,U=w)):(A=f,G=x,P=h,X=w,f>=0?(p=l,E=c,I=g,N=d,L=_,F=S,V=u,U=v):(p=c,E=l,I=d,N=g,L=S,F=_,V=v,U=u)),A===0)return null;let B=p/A,q=E/A,ne=1/A,he=I-B*G,Te=N-q*G,J=L-B*P,_e=F-q*P,Ee=V-B*X,Ue=U-q*X,ee=Ee*_e-Ue*J,Se=he*Ue-Te*Ee,me=J*Te-_e*he;if(s){if(ee<0||Se<0||me<0)return null}else if((ee<0||Se<0||me<0)&&(ee>0||Se>0||me>0))return null;let ae=ee+Se+me;if(ae===0)return null;let m=ne*(ee*G+Se*P+me*X);return(ae>0?m<0:m>0)?null:this.at(m/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rc=class extends Wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sp=new hn,zr=new Ac,Zl=new lr,bp=new ie,Jl=new ie,Kl=new ie,Ql=new ie,wp=new ie,Ep=new ie,Tp=new ie,jl=new cn,ec=new cn,tc=new cn,Zh=new An,nc=new An,Ap=new ie,ic=new ie,at=class extends bs{constructor(e=new ei,t=new Rc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){nc.setScalar(0);for(let c=0,f=o.length;c<f;c++){let g=l[c];g!==0&&(Zh.fromBufferAttribute(o[c],t),a?nc.addScaledVector(Zh,g):nc.addScaledVector(Zh.sub(n),g))}n.add(nc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zl.copy(n.boundingSphere),Zl.applyMatrix4(r),zr.copy(e.ray).recast(e.near),!(Zl.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Zl,bp)===null||zr.origin.distanceToSquared(bp)>(e.far-e.near)**2))&&(Sp.copy(r).invert(),zr.copy(e.ray).applyMatrix4(Sp),!(n.boundingBox!==null&&zr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,g=r.attributes.normal,d=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,S=d.length;_<S;_++){let h=d[_],u=o[h.materialIndex],v=Math.max(h.start,x.start),w=Math.min(a.count,Math.min(h.start+h.count,x.start+x.count));for(let M=v,b=w;M<b;M+=3){let y=a.getX(M),p=a.getX(M+1),E=a.getX(M+2);s=sc(this,u,e,n,c,f,g,y,p,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),S=Math.min(a.count,x.start+x.count);for(let h=_,u=S;h<u;h+=3){let v=a.getX(h),w=a.getX(h+1),M=a.getX(h+2);s=sc(this,o,e,n,c,f,g,v,w,M),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,S=d.length;_<S;_++){let h=d[_],u=o[h.materialIndex],v=Math.max(h.start,x.start),w=Math.min(l.count,Math.min(h.start+h.count,x.start+x.count));for(let M=v,b=w;M<b;M+=3){let y=M,p=M+1,E=M+2;s=sc(this,u,e,n,c,f,g,y,p,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),S=Math.min(l.count,x.start+x.count);for(let h=_,u=S;h<u;h+=3){let v=h,w=h+1,M=h+2;s=sc(this,o,e,n,c,f,g,v,w,M),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function Yg(i,e,t,n,s,r,o,a){let l;if(e.side===li?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===dr,a),l===null)return null;ic.copy(a),ic.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ic);return c<t.near||c>t.far?null:{distance:c,point:ic.clone(),object:i}}function sc(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Jl),i.getVertexAttribute("position",l,Kl),i.getVertexAttribute("position",c,Ql);let f=Yg(i,e,t,n,Jl,Kl,Ql,Ap);if(f){let g=new ie;Na.getBarycoord(Ap,Jl,Kl,Ql,g),s&&(i.getVertexAttribute("uv",a,jl),i.getVertexAttribute("uv",l,ec),i.getVertexAttribute("uv",c,tc),f.uv=new cn().addScaledVector(jl,g.x).addScaledVector(ec,g.y).addScaledVector(tc,g.z)),r&&(i.getVertexAttribute("uv1",a,jl),i.getVertexAttribute("uv1",l,ec),i.getVertexAttribute("uv1",c,tc),f.uv1=new cn().addScaledVector(jl,g.x).addScaledVector(ec,g.y).addScaledVector(tc,g.z)),o&&(i.getVertexAttribute("normal",a,wp),i.getVertexAttribute("normal",l,Ep),i.getVertexAttribute("normal",c,Tp),f.normal=new ie().addScaledVector(wp,g.x).addScaledVector(Ep,g.y).addScaledVector(Tp,g.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new ie,materialIndex:0};Na.getNormal(Jl,Kl,Ql,d.normal),f.face=d,f.barycoord=g}return f}var os=class extends _i{constructor(e=null,t=1,n=1,s,r,o,a,l,c=In,f=In,g,d){super(null,o,a,l,c,f,s,r,g,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xr=class extends Cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ko=new hn,Rp=new hn,rc=[],Cp=new ws,$g=new hn,Aa=new at,Ra=new lr,zi=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ws),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ko),Cp.copy(e.boundingBox).applyMatrix4(ko),this.boundingBox.union(Cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ko),Ra.copy(e.boundingSphere).applyMatrix4(ko),this.boundingSphere.union(Ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),e.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ko),Rp.multiplyMatrices(n,ko),Aa.matrixWorld=Rp,Aa.raycast(e,rc);for(let o=0,a=rc.length;o<a;o++){let l=rc[o];l.instanceId=r,l.object=this,t.push(l)}rc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(s*this.count),s,this.count,jc,Gi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hr=new lr,Zg=new cn(.5,.5),oc=new ie,qr=class{constructor(e=new rs,t=new rs,n=new rs,s=new rs,r=new rs,o=new rs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ki,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],g=r[5],d=r[6],x=r[7],_=r[8],S=r[9],h=r[10],u=r[11],v=r[12],w=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,x-f,u-_,b-v).normalize(),s[1].setComponents(c+o,x+f,u+_,b+v).normalize(),s[2].setComponents(c+a,x+g,u+S,b+w).normalize(),s[3].setComponents(c-a,x-g,u-S,b-w).normalize(),n)s[4].setComponents(l,d,h,M).normalize(),s[5].setComponents(c-l,x-d,u-h,b-M).normalize();else if(s[4].setComponents(c-l,x-d,u-h,b-M).normalize(),t===Ki)s[5].setComponents(c+l,x+d,u+h,b+M).normalize();else if(t===Pa)s[5].setComponents(l,d,h,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){Hr.center.set(0,0,0);let t=Zg.distanceTo(e.center);return Hr.radius=.7071067811865476+t,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oc.x=s.normal.x>0?e.max.x:e.min.x,oc.y=s.normal.y>0?e.max.y:e.min.y,oc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ip=new hn,Cc=class i{constructor(){this.coordinateSystem=Ki,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ip.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qr),n[s].setFromProjectionMatrix(Ip,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Oa=class extends _i{constructor(e=[],t=Ys,n,s,r,o,a,l,c,f){super(e,t,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var qs=class extends _i{constructor(e,t,n=as,s,r,o,a=In,l=In,c,f=Ms,g=1){if(f!==Ms&&f!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:g};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $o(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ba=class extends qs{constructor(e,t=as,n=Ys,s,r,o=In,a=In,l,c=Ms){let f={width:e,height:e,depth:1},g=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ka=class extends _i{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jo=class i extends ei{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],g=[],d=0,x=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new si(c,3)),this.setAttribute("normal",new si(f,3)),this.setAttribute("uv",new si(g,2));function _(S,h,u,v,w,M,b,y,p,E,A){let I=M/p,N=b/E,G=M/2,L=b/2,F=y/2,P=p+1,V=E+1,U=0,X=0,B=new ie;for(let q=0;q<V;q++){let ne=q*N-L;for(let he=0;he<P;he++){let Te=he*I-G;B[S]=Te*v,B[h]=ne*w,B[u]=F,c.push(B.x,B.y,B.z),B[S]=0,B[h]=0,B[u]=y>0?1:-1,f.push(B.x,B.y,B.z),g.push(he/p),g.push(1-q/E),U+=1}}for(let q=0;q<E;q++)for(let ne=0;ne<p;ne++){let he=d+ne+P*q,Te=d+ne+P*(q+1),J=d+(ne+1)+P*(q+1),_e=d+(ne+1)+P*q;l.push(he,Te,_e),l.push(Te,J,_e),X+=6}a.addGroup(x,X,A),x+=X,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var za=class i extends ei{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new ie,f=new cn;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let g=0,d=3;g<=t;g++,d+=3){let x=n+g/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,l.push(f.x,f.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new si(o,3)),this.setAttribute("normal",new si(a,3)),this.setAttribute("uv",new si(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Hn=class i extends ei{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,g=e/a,d=t/l,x=[],_=[],S=[],h=[];for(let u=0;u<f;u++){let v=u*d-o;for(let w=0;w<c;w++){let M=w*g-r;_.push(M,-v,0),S.push(0,0,1),h.push(w/a),h.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<a;v++){let w=v+c*u,M=v+c*(u+1),b=v+1+c*(u+1),y=v+1+c*u;x.push(w,M,y),x.push(M,b,y)}this.setIndex(x),this.setAttribute("position",new si(_,3)),this.setAttribute("normal",new si(S,3)),this.setAttribute("uv",new si(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ha=class i extends ei{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],g=new ie,d=new ie,x=[],_=[],S=[],h=[];for(let u=0;u<=n;u++){let v=[],w=u/n,M=o+w*a,b=e*Math.cos(M),y=Math.sqrt(e*e-b*b),p=0;u===0&&o===0?p=.5/t:u===n&&l===Math.PI&&(p=-.5/t);for(let E=0;E<=t;E++){let A=E/t,I=s+A*r;g.x=-y*Math.cos(I),g.y=b,g.z=y*Math.sin(I),_.push(g.x,g.y,g.z),d.copy(g).normalize(),S.push(d.x,d.y,d.z),h.push(A+p,1-w),v.push(c++)}f.push(v)}for(let u=0;u<n;u++)for(let v=0;v<t;v++){let w=f[u][v+1],M=f[u][v],b=f[u+1][v],y=f[u+1][v+1];(u!==0||o>0)&&x.push(w,M,y),(u!==n-1||l<Math.PI)&&x.push(M,b,y)}this.setIndex(x),this.setAttribute("position",new si(_,3)),this.setAttribute("normal",new si(S,3)),this.setAttribute("uv",new si(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Jr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Pp(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Pp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fi(i){let e={};for(let t=0;t<i.length;t++){let n=Jr(i[t]);for(let s in n)e[s]=n[s]}return e}function Pp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ld(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:an.workingColorSpace}var x0={clone:Jr,merge:fi},Kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends Wr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kg,this.fragmentShader=Qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=Jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new pn().setHex(s.value);break;case"v2":this.uniforms[n].value=new cn().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v4":this.uniforms[n].value=new An().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new hn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ic=class extends Vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pc=class extends Wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lc=class extends Wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ac(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var cr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dc=class extends cr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:r=e,a=2*t-n;break;case jh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:o=e,l=2*n-t;break;case jh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,g=this._offsetNext,d=this._weightPrev,x=this._weightNext,_=(n-t)/(s-t),S=_*_,h=S*_,u=-d*h+2*d*S-d*_,v=(1+d)*h+(-1.5-2*d)*S+(-.5+d)*_+1,w=(-1-x)*h+(1.5+x)*S+.5*_,M=x*h-x*S;for(let b=0;b!==a;++b)r[b]=u*o[f+b]+v*o[c+b]+w*o[l+b]+M*o[g+b];return r}},Nc=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(n-t)/(s-t),g=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*g+o[l+d]*f;return r}},Uc=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fc=class extends cr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this.inTangents,g=this.outTangents;if(!f||!g){let _=(n-t)/(s-t),S=1-_;for(let h=0;h!==a;++h)r[h]=o[c+h]*S+o[l+h]*_;return r}let d=a*2,x=e-1;for(let _=0;_!==a;++_){let S=o[c+_],h=o[l+_],u=x*d+_*2,v=g[u],w=g[u+1],M=e*d+_*2,b=f[M],y=f[M+1],p=ex(n,t,v,b,s);r[_]=_0(p,S,w,y,h)}return r}};function _0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function jg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ex(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=_0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=jg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Hi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zo(t,this.TimeBufferType),this.values=zo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zo(e.times,Array),values:zo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ac(e.settings)&&(n.settings={inTangents:zo(e.settings.inTangents,Array),outTangents:zo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ca:t=this.InterpolantFactoryMethodDiscrete;break;case Sc:t=this.InterpolantFactoryMethodLinear;break;case hc:t=this.InterpolantFactoryMethodSmooth;break;case Jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return hc;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ac(this.settings)&&(Lp(this.settings.inTangents,e),Lp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ac(this.settings)&&(Dp(this.settings.inTangents,e),Dp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ht("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Tg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(s)l=!0;else{let g=a*n,d=g-n,x=g+n;for(let _=0;_!==n;++_){let S=t[g+_];if(S!==t[d+_]||S!==t[x+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let g=a*n,d=o*n;for(let x=0;x!==n;++x)t[d+x]=t[g+x]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ac(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Dp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hi.prototype.ValueTypeName="";Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=Sc;var ur=class extends Hi{constructor(e,t,n){super(e,t,n)}};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Ca;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}};Oc.prototype.ValueTypeName="color";var Bc=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}};Bc.prototype.ValueTypeName="number";var kc=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let f=c+a;c!==f;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},Va=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends Hi{constructor(e,t,n){super(e,t,n)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Ca;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}};zc.prototype.ValueTypeName="vector";var fc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Np(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Np(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Np(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Hc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,g){return c.push(f,g),this},this.removeHandler=function(f){let g=c.indexOf(f);return g!==-1&&c.splice(g,2),this},this.getHandler=function(f){for(let g=0,d=c.length;g<d;g+=2){let x=c[g],_=c[g+1];if(x.global&&(x.lastIndex=0),x.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},v0=new Hc,Ko=class{constructor(e){this.manager=e!==void 0?e:v0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=new WeakMap,Vc=class extends Ko{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let g=Ho.get(o);g===void 0&&(g=[],Ho.set(o,g)),g.push({onLoad:t,onError:s})}return o}let a=qo("img");function l(){f(),t&&t(this);let g=Ho.get(this)||[];for(let d=0;d<g.length;d++){let x=g[d];x.onLoad&&x.onLoad(this)}Ho.delete(this),r.manager.itemEnd(e)}function c(g){f(),s&&s(g),fc.remove(`image:${e}`);let d=Ho.get(this)||[];for(let x=0;x<d.length;x++){let _=d[x];_.onError&&_.onError(g)}Ho.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fc.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ga=class extends Ko{constructor(e){super(e)}load(e,t,n,s){let r=new _i,o=new Vc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var lc=new ie,cc=new Un,_s=new ie,Wa=class extends bs{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hn,this.projectionMatrix=new hn,this.projectionMatrixInverse=new hn,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lc,cc,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,cc,_s.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(lc,cc,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,cc,_s.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},or=new ie,Up=new cn,Fp=new cn,ai=class extends Wa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ah*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bc*2*Math.atan(Math.tan(Ah*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,Up,Fp),t.subVectors(Fp,Up)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ah*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Gc=class extends Wa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Xa=class extends ei{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Vo=-90,Go=1,Qo=class extends bs{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ai(Vo,Go,e,t);s.layers=this.layers,this.add(s);let r=new ai(Vo,Go,e,t);r.layers=this.layers,this.add(r);let o=new ai(Vo,Go,e,t);o.layers=this.layers,this.add(o);let a=new ai(Vo,Go,e,t);a.layers=this.layers,this.add(a);let l=new ai(Vo,Go,e,t);l.layers=this.layers,this.add(l);let c=new ai(Vo,Go,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,g=e.getRenderTarget(),d=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(g,d,x),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Wc=class extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dd="\\[\\]\\.:\\/",tx=new RegExp("["+Dd+"]","g"),Nd="[^"+Dd+"]",nx="[^"+Dd.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",Nd),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nd),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nd),ax=new RegExp("^"+ix+sx+rx+ox+"$"),lx=["material","materials","bones","map"],uc=["__proto__","constructor","prototype"],ed=class{constructor(e,t,n){let s=n||Pn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(uc.includes(n)||uc.includes(t.objectIndex)||uc.includes(s)||uc.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pn.Composite=ed;Pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pn.prototype.GetterByBindingType=[Pn.prototype._getValue_direct,Pn.prototype._getValue_array,Pn.prototype._getValue_arrayElement,Pn.prototype._getValue_toArray];Pn.prototype.SetterByBindingTypeAndVersioning=[[Pn.prototype._setValue_direct,Pn.prototype._setValue_direct_setNeedsUpdate,Pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pn.prototype._setValue_array,Pn.prototype._setValue_array_setNeedsUpdate,Pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pn.prototype._setValue_arrayElement,Pn.prototype._setValue_arrayElement_setNeedsUpdate,Pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pn.prototype._setValue_fromArray,Pn.prototype._setValue_fromArray_setNeedsUpdate,Pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KM=new Float32Array(1);var zd=class zd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};zd.prototype.isMatrix2=!0;var td=zd;function Ud(i,e,t,n){let s=cx(n);switch(t){case Sd:return i*e;case jc:return i*e/s.components*s.byteLength;case eu:return i*e/s.components*s.byteLength;case pr:return i*e*2/s.components*s.byteLength;case tu:return i*e*2/s.components*s.byteLength;case bd:return i*e*3/s.components*s.byteLength;case yi:return i*e*4/s.components*s.byteLength;case nu:return i*e*4/s.components*s.byteLength;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case su:case ou:return Math.max(i,16)*Math.max(e,8)/4;case iu:case ru:return Math.max(i,8)*Math.max(e,8)/2;case au:case lu:case uu:case hu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cu:case el:case du:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case mu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _u:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Su:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Au:case Ru:case Cu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Iu:case Pu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tl:case Lu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cx(i){switch(i){case Vi:case _d:return{byteLength:1,components:1};case ta:case vd:case ls:return{byteLength:2,components:1};case Kc:case Qc:return{byteLength:2,components:4};case as:case Jc:case Gi:return{byteLength:4,components:1};case yd:case Md:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function H0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hx(i){let e=new WeakMap;function t(l,c){let f=l.array,g=l.usage,d=f.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,f,g),l.onUploadCallback();let _;if(f instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)_=i.HALF_FLOAT;else if(f instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=i.SHORT;else if(f instanceof Uint32Array)_=i.UNSIGNED_INT;else if(f instanceof Int32Array)_=i.INT;else if(f instanceof Int8Array)_=i.BYTE;else if(f instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){let g=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,g);else{d.sort(s);let x=0;for(let _=1;_<d.length;_++){let S=d[x],h=d[_];h.start<=S.start+S.count+1?S.count=Math.max(S.count,h.start+h.count-S.start):(++x,d[x]=h)}d.length=x+1;for(let _=0,S=d.length;_<S;_++){let h=d[_];i.bufferSubData(f,h.start*g.BYTES_PER_ELEMENT,g,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fx=`#ifdef USE_ALPHAHASH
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
#endif`,px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_x=`#ifdef USE_AOMAP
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
#endif`,vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yx=`#ifdef USE_BATCHING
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
#endif`,Mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ex=`#ifdef USE_IRIDESCENCE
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
#endif`,Tx=`#ifdef USE_BUMPMAP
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ux=`#define PI 3.141592653589793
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
} // validated`,Fx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qx=`#ifdef USE_GRADIENTMAP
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
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i_=`#ifdef USE_ANISOTROPY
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
#endif`,s_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l_=`PhysicalMaterial material;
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
#endif`,c_=`uniform sampler2D dfgLUT;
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
}`,u_=`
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,__=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E_=`#if defined( USE_MORPHCOLORS )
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
#endif`,T_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`#ifdef USE_MORPHTARGETS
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
#endif`,R_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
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
#endif`,U_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,j_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,tv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rv=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dv=`uniform sampler2D t2D;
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`uniform float backgroundBlurriness;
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`#include <common>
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
}`,_v=`#if DEPTH_PACKING == 3200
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
}`,vv=`#define DISTANCE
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
}`,yv=`#define DISTANCE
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`uniform float scale;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#define LAMBERT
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define MATCAP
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
}`,Iv=`#define MATCAP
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
}`,Pv=`#define NORMAL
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
}`,Lv=`#define NORMAL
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
}`,Dv=`#define PHONG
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
}`,Nv=`#define PHONG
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
}`,Uv=`#define STANDARD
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
}`,Fv=`#define STANDARD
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
}`,Ov=`#define TOON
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
}`,Bv=`#define TOON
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
}`,kv=`uniform float size;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Vv=`uniform vec3 color;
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
}`,Gv=`uniform float rotation;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,tn={alphahash_fragment:dx,alphahash_pars_fragment:fx,alphamap_fragment:px,alphamap_pars_fragment:mx,alphatest_fragment:gx,alphatest_pars_fragment:xx,aomap_fragment:_x,aomap_pars_fragment:vx,batching_pars_vertex:yx,batching_vertex:Mx,begin_vertex:Sx,beginnormal_vertex:bx,bsdfs:wx,iridescence_fragment:Ex,bumpmap_pars_fragment:Tx,clipping_planes_fragment:Ax,clipping_planes_pars_fragment:Rx,clipping_planes_pars_vertex:Cx,clipping_planes_vertex:Ix,color_fragment:Px,color_pars_fragment:Lx,color_pars_vertex:Dx,color_vertex:Nx,common:Ux,defaultnormal_vertex:Fx,displacementmap_pars_vertex:Ox,displacementmap_vertex:Bx,emissivemap_fragment:kx,emissivemap_pars_fragment:zx,colorspace_fragment:Hx,colorspace_pars_fragment:Vx,envmap_fragment:Gx,envmap_common_pars_fragment:Wx,envmap_pars_fragment:Xx,envmap_pars_vertex:qx,envmap_physical_pars_fragment:i_,envmap_vertex:Yx,fog_vertex:$x,fog_pars_vertex:Zx,fog_fragment:Jx,fog_pars_fragment:Kx,gradientmap_pars_fragment:Qx,lightmap_pars_fragment:jx,lights_lambert_fragment:e_,lights_lambert_pars_fragment:t_,lights_pars_begin:n_,lights_toon_fragment:s_,lights_toon_pars_fragment:r_,lights_phong_fragment:o_,lights_phong_pars_fragment:a_,lights_physical_fragment:l_,lights_physical_pars_fragment:c_,lights_fragment_begin:u_,lights_fragment_maps:h_,lights_fragment_end:d_,lightprobes_pars_fragment:f_,logdepthbuf_fragment:p_,logdepthbuf_pars_fragment:m_,logdepthbuf_pars_vertex:g_,logdepthbuf_vertex:x_,map_fragment:__,map_pars_fragment:v_,map_particle_fragment:y_,map_particle_pars_fragment:M_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:b_,morphinstance_vertex:w_,morphcolor_vertex:E_,morphnormal_vertex:T_,morphtarget_pars_vertex:A_,morphtarget_vertex:R_,normal_fragment_begin:C_,normal_fragment_maps:I_,normal_pars_fragment:P_,normal_pars_vertex:L_,normal_vertex:D_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:U_,clearcoat_normal_fragment_maps:F_,clearcoat_pars_fragment:O_,iridescence_pars_fragment:B_,opaque_fragment:k_,packing:z_,premultiplied_alpha_fragment:H_,project_vertex:V_,dithering_fragment:G_,dithering_pars_fragment:W_,roughnessmap_fragment:X_,roughnessmap_pars_fragment:q_,shadowmap_pars_fragment:Y_,shadowmap_pars_vertex:$_,shadowmap_vertex:Z_,shadowmask_pars_fragment:J_,skinbase_vertex:K_,skinning_pars_vertex:Q_,skinning_vertex:j_,skinnormal_vertex:ev,specularmap_fragment:tv,specularmap_pars_fragment:nv,tonemapping_fragment:iv,tonemapping_pars_fragment:sv,transmission_fragment:rv,transmission_pars_fragment:ov,uv_pars_fragment:av,uv_pars_vertex:lv,uv_vertex:cv,worldpos_vertex:uv,background_vert:hv,background_frag:dv,backgroundCube_vert:fv,backgroundCube_frag:pv,cube_vert:mv,cube_frag:gv,depth_vert:xv,depth_frag:_v,distance_vert:vv,distance_frag:yv,equirect_vert:Mv,equirect_frag:Sv,linedashed_vert:bv,linedashed_frag:wv,meshbasic_vert:Ev,meshbasic_frag:Tv,meshlambert_vert:Av,meshlambert_frag:Rv,meshmatcap_vert:Cv,meshmatcap_frag:Iv,meshnormal_vert:Pv,meshnormal_frag:Lv,meshphong_vert:Dv,meshphong_frag:Nv,meshphysical_vert:Uv,meshphysical_frag:Fv,meshtoon_vert:Ov,meshtoon_frag:Bv,points_vert:kv,points_frag:zv,shadow_vert:Hv,shadow_frag:Vv,sprite_vert:Gv,sprite_frag:Wv},rl=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jo(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:Jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:li,blending:Yr});r.uniforms.tEquirect.value=t;let o=new at(s,r),a=t.minFilter;return t.minFilter===As&&(t.minFilter=zn),new Qo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Fu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qo(1,10,null),this._boxMesh=new at(new Jo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ys||e.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=M0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=y0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=M0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=y0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ou(i,e,t){return new rl(i,{minFilter:As,generateMipmaps:e,type:ls,colorSpace:Vr,depthBuffer:t})}function ia(i,e,t){return new Vn({name:i,uniforms:e,vertexShader:tn.cube_vert,fragmentShader:t,side:li,blending:Yr,depthTest:!1,depthWrite:!1})}function y0(i){return ia(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function M0(i){return ia(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xv=256,S0=256,qv=512,Gd=class{constructor(e){this._cubeMapGenerator=new Fu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Du(6/r),16),Xv),a=Math.min(2*o,S0),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ou(o,!1,!1),n.texture.minFilter=zn);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Yv());let d=this._blurMaterial.uniforms;return d.envMap.value=g.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(g.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ys||e.mapping===fr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Du(s),S0),qv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ou(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Yv(){return ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var it={common:{diffuse:{value:new pn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new cn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new pn(16777215)},opacity:{value:1},center:{value:new cn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Is={basic:{uniforms:fi([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:tn.meshbasic_vert,fragmentShader:tn.meshbasic_frag},lambert:{uniforms:fi([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new pn(0)},envMapIntensity:{value:1}}]),vertexShader:tn.meshlambert_vert,fragmentShader:tn.meshlambert_frag},phong:{uniforms:fi([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new pn(0)},specular:{value:new pn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tn.meshphong_vert,fragmentShader:tn.meshphong_frag},standard:{uniforms:fi([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new pn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag},toon:{uniforms:fi([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new pn(0)}}]),vertexShader:tn.meshtoon_vert,fragmentShader:tn.meshtoon_frag},matcap:{uniforms:fi([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:tn.meshmatcap_vert,fragmentShader:tn.meshmatcap_frag},points:{uniforms:fi([it.points,it.fog]),vertexShader:tn.points_vert,fragmentShader:tn.points_frag},dashed:{uniforms:fi([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tn.linedashed_vert,fragmentShader:tn.linedashed_frag},depth:{uniforms:fi([it.common,it.displacementmap]),vertexShader:tn.depth_vert,fragmentShader:tn.depth_frag},normal:{uniforms:fi([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:tn.meshnormal_vert,fragmentShader:tn.meshnormal_frag},sprite:{uniforms:fi([it.sprite,it.fog]),vertexShader:tn.sprite_vert,fragmentShader:tn.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tn.background_vert,fragmentShader:tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:tn.backgroundCube_vert,fragmentShader:tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tn.cube_vert,fragmentShader:tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tn.equirect_vert,fragmentShader:tn.equirect_frag},distance:{uniforms:fi([it.common,it.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tn.distance_vert,fragmentShader:tn.distance_frag},shadow:{uniforms:fi([it.lights,it.fog,{color:{value:new pn(0)},opacity:{value:1}}]),vertexShader:tn.shadow_vert,fragmentShader:tn.shadow_frag}};Is.physical={uniforms:fi([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new cn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new pn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new cn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new pn(0)},specularColor:{value:new pn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new cn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag};var Nu={r:0,b:0,g:0},$v=new hn,V0=new Xt;V0.set(-1,0,0,0,1,0,0,0,1);function Zv(i,e,t,n,s,r){let o=new pn(0),a=s===!0?0:1,l,c,f=null,g=0,d=null,x=new WeakMap,_=null;function S(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let p=y.mapping;(p===Ys||p===fr||p===$a||p===Za)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=h(b):y=e.get(y)}return y}function h(b){let y=b.background,p=x.get(b);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},x.set(b,p));let E=b.backgroundBlurriness;if(p.texture!==y||p.version!==y.pmremVersion||p.blurriness!==E){let A=y.image;if(!(A&&(y.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;_===null&&(_=new Gd(i)),p.renderTarget=_.fromTexture(y,E,p.renderTarget),p.texture!==y&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),y.addEventListener("dispose",p.onTextureDispose),p.texture=y),p.version=y.pmremVersion,p.blurriness=E}return p.renderTarget.texture}function u(b){let y=!1,p=S(b);p===null?w(o,a):p&&p.isColor&&(w(p,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,y){let p=S(y);p&&p.isCubeTexture?(c===void 0&&(c=new at(new Jo(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Jr(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($v.makeRotationFromEuler(y.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(V0),c.material.toneMapped=an.getTransfer(p.colorSpace)!==Mn,(f!==p||g!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=p,g=p.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new at(new Hn(2,2),new Vn({name:"BackgroundMaterial",uniforms:Jr(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=an.getTransfer(p.colorSpace)!==Mn,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||g!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=p,g=p.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,y){b.getRGB(Nu,Ld(i)),t.buffers.color.setClear(Nu.r,Nu.g,Nu.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),a=y,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,w(o,a)},render:u,addToRenderList:v,dispose:M}}function Jv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(N,G,L,F,P){let V=!1,U=g(N,F,L,G);r!==U&&(r=U,c(r.object)),V=x(N,F,L,P),V&&_(N,F,L,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(N,G,L,F),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function f(N){return i.deleteVertexArray(N)}function g(N,G,L,F){let P=F.wireframe===!0,V=n[G.id];V===void 0&&(V={},n[G.id]=V);let U=N.isInstancedMesh===!0?N.id:0,X=V[U];X===void 0&&(X={},V[U]=X);let B=X[L.id];B===void 0&&(B={},X[L.id]=B);let q=B[P];return q===void 0&&(q=d(l()),B[P]=q),q}function d(N){let G=[],L=[],F=[];for(let P=0;P<t;P++)G[P]=0,L[P]=0,F[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:L,attributeDivisors:F,object:N,attributes:{},index:null}}function x(N,G,L,F){let P=r.attributes,V=G.attributes,U=0,X=L.getAttributes();for(let B in X)if(X[B].location>=0){let ne=P[B],he=V[B];if(he===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(he=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(he=N.instanceColor)),ne===void 0||ne.attribute!==he||he&&ne.data!==he.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function _(N,G,L,F){let P={},V=G.attributes,U=0,X=L.getAttributes();for(let B in X)if(X[B].location>=0){let ne=V[B];ne===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(ne=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(ne=N.instanceColor));let he={};he.attribute=ne,ne&&ne.data&&(he.data=ne.data),P[B]=he,U++}r.attributes=P,r.attributesNum=U,r.index=F}function S(){let N=r.newAttributes;for(let G=0,L=N.length;G<L;G++)N[G]=0}function h(N){u(N,0)}function u(N,G){let L=r.newAttributes,F=r.enabledAttributes,P=r.attributeDivisors;L[N]=1,F[N]===0&&(i.enableVertexAttribArray(N),F[N]=1),P[N]!==G&&(i.vertexAttribDivisor(N,G),P[N]=G)}function v(){let N=r.newAttributes,G=r.enabledAttributes;for(let L=0,F=G.length;L<F;L++)G[L]!==N[L]&&(i.disableVertexAttribArray(L),G[L]=0)}function w(N,G,L,F,P,V,U){U===!0?i.vertexAttribIPointer(N,G,L,P,V):i.vertexAttribPointer(N,G,L,F,P,V)}function M(N,G,L,F){S();let P=F.attributes,V=L.getAttributes(),U=G.defaultAttributeValues;for(let X in V){let B=V[X];if(B.location>=0){let q=P[X];if(q===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){let ne=q.normalized,he=q.itemSize,Te=e.get(q);if(Te===void 0)continue;let J=Te.buffer,_e=Te.type,Ee=Te.bytesPerElement,Ue=_e===i.INT||_e===i.UNSIGNED_INT||q.gpuType===Jc;if(q.isInterleavedBufferAttribute){let ee=q.data,Se=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,me=q.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let ae=0;ae<B.locationSize;ae++)u(B.location+ae,ee.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ae=0;ae<B.locationSize;ae++)h(B.location+ae);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ae=0;ae<B.locationSize;ae++)w(B.location+ae,he/B.locationSize,_e,ne,Se*Ee,(me+he/B.locationSize*ae)*Ee,Ue)}else{if(q.isInstancedBufferAttribute){for(let ee=0;ee<B.locationSize;ee++)u(B.location+ee,q.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ee=0;ee<B.locationSize;ee++)h(B.location+ee);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ee=0;ee<B.locationSize;ee++)w(B.location+ee,he/B.locationSize,_e,ne,he*Ee,he/B.locationSize*ee*Ee,Ue)}}else if(U!==void 0){let ne=U[X];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(B.location,ne);break;case 3:i.vertexAttrib3fv(B.location,ne);break;case 4:i.vertexAttrib4fv(B.location,ne);break;default:i.vertexAttrib1fv(B.location,ne)}}}}v()}function b(){A();for(let N in n){let G=n[N];for(let L in G){let F=G[L];for(let P in F){let V=F[P];for(let U in V)f(V[U].object),delete V[U];delete F[P]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;let G=n[N.id];for(let L in G){let F=G[L];for(let P in F){let V=F[P];for(let U in V)f(V[U].object),delete V[U];delete F[P]}}delete n[N.id]}function p(N){for(let G in n){let L=n[G];for(let F in L){let P=L[F];if(P[N.id]===void 0)continue;let V=P[N.id];for(let U in V)f(V[U].object),delete V[U];delete P[N.id]}}}function E(N){for(let G in n){let L=n[G],F=N.isInstancedMesh===!0?N.id:0,P=L[F];if(P!==void 0){for(let V in P){let U=P[V];for(let X in U)f(U[X].object),delete U[X];delete P[V]}delete L[F],Object.keys(L).length===0&&delete n[G]}}}function A(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:h,disableUnusedAttributes:v}}function Kv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let x=0;x<f;x++)d+=c[x];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==yi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let E=p===ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Vi&&p!==Gi&&!E&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Wt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:b,samples:y}}function jv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new rs,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,d){let x=g.length!==0||d||n!==0||s;return s=d,n=g.length,x},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,d){t=f(g,d,0)},this.setState=function(g,d,x){let _=g.clippingPlanes,S=g.clipIntersection,h=g.clipShadows,u=i.get(g);if(!s||_===null||_.length===0||r&&!h)r?f(null):c();else{let v=r?0:n,w=v*4,M=u.clippingState||null;l.value=M,M=f(_,d,w,x);for(let b=0;b!==w;++b)M[b]=t[b];u.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(g,d,x,_){let S=g!==null?g.length:0,h=null;if(S!==0){if(h=l.value,_!==!0||h===null){let u=x+S*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<u)&&(h=new Float32Array(u));for(let w=0,M=x;w!==S;++w,M+=4)o.copy(g[w]).applyMatrix4(v,a),o.normal.toArray(h,M),h[M+3]=o.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,h}}var b0=256,ey=3,ty=20,G0=256,W0=16,ny=3,iy=new ie,sy=new pn,Bu=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=iy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,d=l.autoClearColor,x=l.autoClearDepth,_=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(sy));let h=new Qo(n,s,f);return h.position.copy(a),h.update(l,e),l.autoClear=g,l.autoClearColor=d,l.autoClearDepth=x,l.autoClearStencil=_,e.background=S,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(b0,Du(e))}_fromTexture(e,t){e.mapping===Ys||e.mapping===fr?this._setSize(e.image.length===0?b0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ou(e,!1,!1),n=Math.log2(e)-ey;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ou(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ry(),this._integrationMaterial=oy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/W0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ny)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(G0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ay());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ry(){return ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${G0}u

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
	`)}function oy(){return ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:W0}},`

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
	`)}function ay(){return ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ty}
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
	`)}function ly(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,x=!1){return d==null?null:x?o(d):r(d)}function r(d){if(d&&d.isTexture){let x=d.mapping;if(x===$a||x===Za)if(e.has(d)){let _=e.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let S=new rl(_.height);return S.fromEquirectangularTexture(i,d),e.set(d,S),d.addEventListener("dispose",c),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let x=d.mapping,_=x===$a||x===Za,S=x===Ys||x===fr;if(_||S){let h=t.get(d),u=h!==void 0?h.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new Bu(i)),h=_?n.fromEquirectangular(d,h):n.fromCubemap(d,h),h.texture.pmremVersion=d.pmremVersion,t.set(d,h),h.texture;if(h!==void 0)return h.texture;{let v=d.image;return _&&v&&v.height>0||S&&v&&l(v)?(n===null&&(n=new Bu(i)),h=_?n.fromEquirectangular(d):n.fromCubemap(d),h.texture.pmremVersion=d.pmremVersion,t.set(d,h),d.addEventListener("dispose",f),h.texture):null}}}return d}function a(d,x){return x===$a?d.mapping=Ys:x===Za&&(d.mapping=fr),d}function l(d){let x=0,_=6;for(let S=0;S<_;S++)d[S]!==void 0&&x++;return x===_}function c(d){let x=d.target;x.removeEventListener("dispose",c);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function f(d){let x=d.target;x.removeEventListener("dispose",f);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function cy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ys("WebGLRenderer: "+n+" extension not supported."),s}}}function uy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let h in _.attributes)e.remove(_.attributes[h]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let S=r.get(_);S&&(e.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function f(_){let S=_.attributes;for(let h in S)e.update(S[h],i.ARRAY_BUFFER)}function g(_){let S=_.index,h=_.attributes.position,u=0;if(h===void 0)return;let v=S!==null?S.count:h.count-1,w=h.count>=65535?Fa:Ua,M=new w(Math.ceil(v/3)*6,1),b=M.array;if(S!==null){let p=S.array;u=S.version;for(let E=0,A=0;E<v;E+=3){let I=p[E+0],N=p[E+1],G=p[E+2];b[A++]=I,b[A++]=N,b[A++]=N,b[A++]=G,b[A++]=G,b[A++]=I}}else{u=h.version;for(let p=0,E=0;p<v;p+=3){let A=p+0,I=p+1,N=p+2;b[E++]=A,b[E++]=I,b[E++]=I,b[E++]=N,b[E++]=N,b[E++]=A}}M.version=u;let y=r.get(_);y&&e.remove(y),r.set(_,M)}function d(_){let S=r.get(_);if(S){let h=_.index;h!==null&&S.version<h.version&&g(_)}else g(_);return r.get(_)}function x(){for(let _ in s){let S=s[_].deref();S!==void 0&&l(S)}}return{get:c,update:f,getWireframeAttribute:d,dispose:x}}function hy(i,e,t){let n;function s(g){n=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function l(g,d){i.drawElements(n,d,r,g*o),t.update(d,n,1)}function c(g,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,g*o,x),t.update(d,n,x))}function f(g,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,g,0,x);let S=0;for(let h=0;h<x;h++)S+=d[h];t.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function dy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fy(i,e,t){let n=new WeakMap,s=new An;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,g=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==g){let A=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let x=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;x===!0&&(w=1),_===!0&&(w=2),S===!0&&(w=3);let M=a.attributes.position.count*w,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*b*4*g),p=new La(y,M,b,g);p.type=Gi,p.needsUpdate=!0;let E=w*4;for(let I=0;I<g;I++){let N=h[I],G=u[I],L=v[I],F=M*b*4*I;for(let P=0;P<N.count;P++){let V=P*E;x===!0&&(s.fromBufferAttribute(N,P),y[F+V+0]=s.x,y[F+V+1]=s.y,y[F+V+2]=s.z,y[F+V+3]=0),_===!0&&(s.fromBufferAttribute(G,P),y[F+V+4]=s.x,y[F+V+5]=s.y,y[F+V+6]=s.z,y[F+V+7]=0),S===!0&&(s.fromBufferAttribute(L,P),y[F+V+8]=s.x,y[F+V+9]=s.y,y[F+V+10]=s.z,y[F+V+11]=L.itemSize===4?s.w:1)}}d={count:g,texture:p,size:new cn(M,b)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let x=0;for(let S=0;S<c.length;S++)x+=c[S];let _=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function py(i,e,t,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,g=c.geometry,d=e.get(c,g);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==f&&(x.update(),r.set(x,f))}return d}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var my={[cd]:"LINEAR_TONE_MAPPING",[ud]:"REINHARD_TONE_MAPPING",[hd]:"CINEON_TONE_MAPPING",[dd]:"ACES_FILMIC_TONE_MAPPING",[pd]:"AGX_TONE_MAPPING",[md]:"NEUTRAL_TONE_MAPPING",[fd]:"CUSTOM_TONE_MAPPING"};function gy(i,e,t,n,s,r){let o=new vi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new ei;f.setAttribute("position",new si([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new si([0,2,0,0,2,0],2));let g=new Ic({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new at(f,g),x=new Gc(-1,1,1,-1,0,1),_=null,S=null,h=!1,u,v=null,w=[],M=!1,b=performance.now();this.setSize=function(y,p){o.setSize(y,p),a!==null&&a.setSize(y,p),l!==null&&l.setSize(y,p);for(let E=0;E<w.length;E++){let A=w[E];A.setSize&&A.setSize(y,p)}},this.setEffects=function(y){w=y,M=w.length>0&&w[0].isRenderPass===!0;let p=o.width,E=o.height;w.length>0&&a===null&&(a=new vi(p,E,{type:ls,depthBuffer:!1,stencilBuffer:!1}),l=new vi(p,E,{type:ls,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&w.some(I=>I.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new qs(p,E),r===!0&&(c.format=Rs,c.type=Zr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let I=0;I<w.length;I++){let N=w[I];N.setSize&&N.setSize(p,E),A&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,p){if(h||y.toneMapping===Ts&&w.length===0)return!1;if(v=p,p!==null){let E=p.width,A=p.height;(o.width!==E||o.height!==A)&&this.setSize(E,A)}return M===!1&&y.setRenderTarget(o),u=y.toneMapping,y.toneMapping=Ts,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=u,h=!0;let p=performance.now(),E=(p-b)/1e3;b=p;let A=o,I=a;for(let N=0;N<w.length;N++){let G=w[N];G.enabled!==!1&&(G.render(y,I,A,E),G.needsSwap!==!1&&(A=I,I=I===a?l:a))}if(_!==y.outputColorSpace||S!==y.toneMapping){_=y.outputColorSpace,S=y.toneMapping,g.defines={},an.getTransfer(_)===Mn&&(g.defines.SRGB_TRANSFER="");let N=my[S];N&&(g.defines[N]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=A.texture,y.setRenderTarget(v),y.render(d,x),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),g.dispose()}}var X0=new _i,q0=new qs(1,1),Y0=new Ba(1),$0=new La,Z0=new Tc,J0=new Oa,w0=[],E0=[],T0=new Float32Array(16),A0=new Float32Array(9),R0=new Float32Array(4);function sa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=w0[s];if(r===void 0&&(r=new Float32Array(s),w0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ti(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ni(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zu(i,e){let t=E0[e];t===void 0&&(t=new Int32Array(e),E0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;i.uniform2fv(this.addr,e),ni(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ti(t,e))return;i.uniform3fv(this.addr,e),ni(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;i.uniform4fv(this.addr,e),ni(t,e)}}function My(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ti(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ni(t,e)}else{if(ti(t,n))return;R0.set(n),i.uniformMatrix2fv(this.addr,!1,R0),ni(t,n)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ti(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ni(t,e)}else{if(ti(t,n))return;A0.set(n),i.uniformMatrix3fv(this.addr,!1,A0),ni(t,n)}}function by(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ti(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ni(t,e)}else{if(ti(t,n))return;T0.set(n),i.uniformMatrix4fv(this.addr,!1,T0),ni(t,n)}}function wy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;i.uniform2iv(this.addr,e),ni(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;i.uniform3iv(this.addr,e),ni(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;i.uniform4iv(this.addr,e),ni(t,e)}}function Ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;i.uniform2uiv(this.addr,e),ni(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;i.uniform3uiv(this.addr,e),ni(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;i.uniform4uiv(this.addr,e),ni(t,e)}}function Hu(i){return i.version===0&&(i.compareFunction=Ad,i.needsUpdate=!0),i}function Ly(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hu(q0):r=X0,t.setTexture2D(e||r,s)}function Dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Z0,s)}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hu(Y0):r=J0,t.setTextureCube(e||r,s)}function Uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$0,s)}function Fy(i){switch(i){case 5126:return xy;case 35664:return _y;case 35665:return vy;case 35666:return yy;case 35674:return My;case 35675:return Sy;case 35676:return by;case 5124:case 35670:return wy;case 35667:case 35671:return Ey;case 35668:case 35672:return Ty;case 35669:case 35673:return Ay;case 5125:return Ry;case 36294:return Cy;case 36295:return Iy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Uy}}function Oy(i,e){i.uniform1fv(this.addr,e)}function By(i,e){let t=sa(e,this.size,2);i.uniform2fv(this.addr,t)}function ky(i,e){let t=sa(e,this.size,3);i.uniform3fv(this.addr,t)}function zy(i,e){let t=sa(e,this.size,4);i.uniform4fv(this.addr,t)}function Hy(i,e){let t=sa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vy(i,e){let t=sa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gy(i,e){let t=sa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wy(i,e){i.uniform1iv(this.addr,e)}function Xy(i,e){i.uniform2iv(this.addr,e)}function qy(i,e){i.uniform3iv(this.addr,e)}function Yy(i,e){i.uniform4iv(this.addr,e)}function $y(i,e){i.uniform1uiv(this.addr,e)}function Zy(i,e){i.uniform2uiv(this.addr,e)}function Jy(i,e){i.uniform3uiv(this.addr,e)}function Ky(i,e){i.uniform4uiv(this.addr,e)}function Qy(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);ti(n,r)||(i.uniform1iv(this.addr,r),ni(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Hu(q0):o=X0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function jy(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);ti(n,r)||(i.uniform1iv(this.addr,r),ni(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Z0,r[o])}function e1(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);ti(n,r)||(i.uniform1iv(this.addr,r),ni(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Hu(Y0):o=J0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function t1(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);ti(n,r)||(i.uniform1iv(this.addr,r),ni(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$0,r[o])}function n1(i){switch(i){case 5126:return Oy;case 35664:return By;case 35665:return ky;case 35666:return zy;case 35674:return Hy;case 35675:return Vy;case 35676:return Gy;case 5124:case 35670:return Wy;case 35667:case 35671:return Xy;case 35668:case 35672:return qy;case 35669:case 35673:return Yy;case 5125:return $y;case 36294:return Zy;case 36295:return Jy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}var Wd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fy(t.type)}},Xd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n1(t.type)}},qd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Hd=/(\w+)(\])?(\[|\.)?/g;function C0(i,e){i.seq.push(e),i.map[e.id]=e}function i1(i,e,t){let n=i.name,s=n.length;for(Hd.lastIndex=0;;){let r=Hd.exec(n),o=Hd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){C0(t,c===void 0?new Wd(a,i,e):new Xd(a,i,e));break}else{let g=t.map[a];g===void 0&&(g=new qd(a),C0(t,g)),t=g}}}var na=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);i1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function I0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var s1=37297,r1=0;function o1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var P0=new Xt;function a1(i){an._getMatrix(P0,an.workingColorSpace,i);let e=`mat3( ${P0.elements.map(t=>t.toFixed(4))} )`;switch(an.getTransfer(i)){case Ia:return[e,"LinearTransferOETF"];case Mn:return[e,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function L0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+o1(i.getShaderSource(e),a)}else return r}function l1(i,e){let t=a1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var c1={[cd]:"Linear",[ud]:"Reinhard",[hd]:"Cineon",[dd]:"ACESFilmic",[pd]:"AgX",[md]:"Neutral",[fd]:"Custom"};function u1(i,e){let t=c1[e];return t===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uu=new ie;function h1(){an.getLuminanceCoefficients(Uu);let i=Uu.x.toFixed(4),e=Uu.y.toFixed(4),t=Uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function f1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function p1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function sl(i){return i!==""}function D0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function N0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var m1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(i){return i.replace(m1,g1)}function g1(i,e){let t=tn[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yd(t)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U0(i){return i.replace(x1,_1)}function _1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function F0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var v1={[qa]:"SHADOWMAP_TYPE_PCF",[jo]:"SHADOWMAP_TYPE_VSM"};function y1(i){return v1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M1={[fr]:"ENVMAP_MODE_REFRACTION"};function S1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":M1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b1={[ld]:"ENVMAP_BLENDING_MULTIPLY",[e0]:"ENVMAP_BLENDING_MIX",[t0]:"ENVMAP_BLENDING_ADD"};function w1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":b1[i.combine]||"ENVMAP_BLENDING_NONE"}function E1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=y1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=S1(t),g=w1(t),d=d1(t),x=f1(r),_=s.createProgram(),S,h,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(sl).join(`
`),S.length>0&&(S+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(sl).join(`
`),h.length>0&&(h+=`
`)):(S=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),h=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ts?"#define TONE_MAPPING":"",t.toneMapping!==Ts?tn.tonemapping_pars_fragment:"",t.toneMapping!==Ts?u1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tn.colorspace_pars_fragment,l1("linearToOutputTexel",t.outputColorSpace),h1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sl).join(`
`)),o=Yd(o),o=D0(o,t),o=N0(o,t),a=Yd(a),a=D0(a,t),a=N0(a,t),o=U0(o),a=U0(a),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,h=["#define varying in",t.glslVersion===Cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let v=u+S+o,w=u+h+a,M=I0(s,s.VERTEX_SHADER,v),b=I0(s,s.FRAGMENT_SHADER,w);s.attachShader(_,M),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function y(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(b)||"",F=N.trim(),P=G.trim(),V=L.trim(),U=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,b);else{let B=L0(s,M,"vertex"),q=L0(s,b,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+B+`
`+q)}else F!==""?Wt("WebGLProgram: Program Info Log:",F):(P===""||V==="")&&(X=!1);X&&(I.diagnostics={runnable:U,programLog:F,vertexShader:{log:P,prefix:S},fragmentShader:{log:V,prefix:h}})}s.deleteShader(M),s.deleteShader(b),p=new na(s,_),E=p1(s,_)}let p;this.getUniforms=function(){return p===void 0&&y(this),p};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,s1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=b,this}var T1=0,$d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zd(e),t.set(e,n)),n}},Zd=class{constructor(e){this.id=T1++,this.code=e,this.usedTimes=0}};function A1(i){return i===pr||i===el||i===tl}function R1(i,e,t,n,s,r){let o=new Da,a=new $d,l=new Set,c=[],f=new Map,g=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,E,A,I,N,G){let L=I.fog,F=N.geometry,P=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?I.environment:null,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,U=e.get(p.envMap||P,V),X=d[p.type],B=n.precision;p.precision!==null&&(B=n.getMaxPrecision(p.precision),B!==p.precision&&Wt("WebGLProgram.getParameters:",p.precision,"not supported, using",B,"instead."));let q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ne=q!==void 0?q.length:0,he=0;F.morphAttributes.position!==void 0&&(he=1),F.morphAttributes.normal!==void 0&&(he=2),F.morphAttributes.color!==void 0&&(he=3);let Te,J,_e,Ee;if(X){let Xe=Is[X];Te=Xe.vertexShader,J=Xe.fragmentShader}else{Te=p.vertexShader,J=p.fragmentShader;let Xe=a.getVertexShaderStage(p),z=a.getFragmentShaderStage(p);a.update(p,Xe,z),_e=Xe.id,Ee=z.id}let Ue=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),Se=N.isInstancedMesh===!0,me=N.isBatchedMesh===!0,ae=!!p.map,m=!!p.matcap,Je=!!U,$e=Je&&U.isPMREMTexture===!0,Nt=!!p.aoMap,yt=!!p.lightMap,Vt=!!p.bumpMap&&p.wireframe===!1,ke=!!p.normalMap,xe=!!p.displacementMap,Pe=!!p.emissiveMap,et=!!p.metalnessMap,Ut=!!p.roughnessMap,ct=p.anisotropy>0,W=p.clearcoat>0,Yt=p.diffuseRoughness>0,gt=p.dispersion>0,Bt=p.retroreflectivity>0,Ae=p.iridescence>0,$t=p.sheen>0,rt=p.transmission>0,ut=ct&&!!p.anisotropyMap,D=W&&!!p.clearcoatMap,R=W&&!!p.clearcoatNormalMap,Y=W&&!!p.clearcoatRoughnessMap,oe=Yt&&!!p.diffuseRoughnessMap,ce=Ae&&!!p.iridescenceMap,Re=Ae&&!!p.iridescenceThicknessMap,Le=$t&&!!p.sheenColorMap,re=$t&&!!p.sheenRoughnessMap,Q=!!p.specularMap,Oe=!!p.specularColorMap,Ye=!!p.specularIntensityMap,O=rt&&!!p.transmissionMap,pe=rt&&!!p.thicknessMap,De=!!p.gradientMap,ze=!!p.alphaMap,We=p.alphaTest>0,He=!!p.alphaHash,ft=!!p.extensions,ge=Ts;p.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ge=i.toneMapping);let St=$e?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Qe={shaderID:X,shaderType:p.type,shaderName:p.name,vertexShader:Te,fragmentShader:J,defines:p.defines,customVertexShaderID:_e,customFragmentShaderID:Ee,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:B,batching:me,batchingColor:me&&N._colorsTexture!==null,instancing:Se,instancingColor:Se&&N.instanceColor!==null,instancingMorph:Se&&N.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:an.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ae,matcap:m,envMap:Je,envMapMode:Je&&U.mapping,envMapPMREM:$e,envMapMaxLod:$e?St.length-1:null,envMapSize:$e?St[0].width:null,aoMap:Nt,lightMap:yt,bumpMap:Vt,normalMap:ke,displacementMap:xe,emissiveMap:Pe,normalMapObjectSpace:ke&&p.normalMapType===s0,normalMapTangentSpace:ke&&p.normalMapType===wd,packedNormalMap:ke&&p.normalMapType===wd&&A1(p.normalMap.format),metalnessMap:et,roughnessMap:Ut,anisotropy:ct,anisotropyMap:ut,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:Y,diffuseRoughness:Yt,diffuseRoughnessMap:oe,dispersion:gt,retroreflection:Bt,iridescence:Ae,iridescenceMap:ce,iridescenceThicknessMap:Re,sheen:$t,sheenColorMap:Le,sheenRoughnessMap:re,specularMap:Q,specularColorMap:Oe,specularIntensityMap:Ye,transmission:rt,transmissionMap:O,thicknessMap:pe,gradientMap:De,opaque:p.transparent===!1&&p.blending===ea&&p.alphaToCoverage===!1,alphaMap:ze,alphaTest:We,alphaHash:He,combine:p.combine,mapUv:ae&&x(p.map.channel),aoMapUv:Nt&&x(p.aoMap.channel),lightMapUv:yt&&x(p.lightMap.channel),bumpMapUv:Vt&&x(p.bumpMap.channel),normalMapUv:ke&&x(p.normalMap.channel),displacementMapUv:xe&&x(p.displacementMap.channel),emissiveMapUv:Pe&&x(p.emissiveMap.channel),metalnessMapUv:et&&x(p.metalnessMap.channel),roughnessMapUv:Ut&&x(p.roughnessMap.channel),anisotropyMapUv:ut&&x(p.anisotropyMap.channel),clearcoatMapUv:D&&x(p.clearcoatMap.channel),clearcoatNormalMapUv:R&&x(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&x(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&x(p.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&x(p.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&x(p.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&x(p.sheenColorMap.channel),sheenRoughnessMapUv:re&&x(p.sheenRoughnessMap.channel),specularMapUv:Q&&x(p.specularMap.channel),specularColorMapUv:Oe&&x(p.specularColorMap.channel),specularIntensityMapUv:Ye&&x(p.specularIntensityMap.channel),transmissionMapUv:O&&x(p.transmissionMap.channel),thicknessMapUv:pe&&x(p.thicknessMap.channel),alphaMapUv:ze&&x(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ke||ct),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(ae||ze),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&ke===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ee,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:he,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:ae&&p.map.isVideoTexture===!0&&an.getTransfer(p.map.colorSpace)===Mn,decodeVideoTextureEmissive:Pe&&p.emissiveMap.isVideoTexture===!0&&an.getTransfer(p.emissiveMap.colorSpace)===Mn,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Es,flipSided:p.side===li,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ft&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&p.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function S(p){let E=[];if(p.shaderID?E.push(p.shaderID):(E.push(p.customVertexShaderID),E.push(p.customFragmentShaderID)),p.defines!==void 0)for(let A in p.defines)E.push(A),E.push(p.defines[A]);return p.isRawShaderMaterial===!1&&(h(E,p),u(E,p)),E.push(p.customProgramCacheKey),E.join()}function h(p,E){p.push(E.precision),p.push(E.outputColorSpace),p.push(E.envMapMode),p.push(E.envMapPMREM),p.push(E.envMapMaxLod),p.push(E.envMapSize),p.push(E.mapUv),p.push(E.alphaMapUv),p.push(E.lightMapUv),p.push(E.aoMapUv),p.push(E.bumpMapUv),p.push(E.normalMapUv),p.push(E.displacementMapUv),p.push(E.emissiveMapUv),p.push(E.metalnessMapUv),p.push(E.roughnessMapUv),p.push(E.anisotropyMapUv),p.push(E.clearcoatMapUv),p.push(E.clearcoatNormalMapUv),p.push(E.clearcoatRoughnessMapUv),p.push(E.diffuseRoughnessMapUv),p.push(E.iridescenceMapUv),p.push(E.iridescenceThicknessMapUv),p.push(E.sheenColorMapUv),p.push(E.sheenRoughnessMapUv),p.push(E.specularMapUv),p.push(E.specularColorMapUv),p.push(E.specularIntensityMapUv),p.push(E.transmissionMapUv),p.push(E.thicknessMapUv),p.push(E.combine),p.push(E.fogExp2),p.push(E.sizeAttenuation),p.push(E.morphTargetsCount),p.push(E.numSunLights),p.push(E.numDirLights),p.push(E.numPointLights),p.push(E.numSpotLights),p.push(E.numSpotLightMaps),p.push(E.numHemiLights),p.push(E.numRectAreaLights),p.push(E.numSunLightShadows),p.push(E.numDirLightShadows),p.push(E.numPointLightShadows),p.push(E.numSpotLightShadows),p.push(E.numSpotLightShadowsWithMaps),p.push(E.numLightProbeGrids),p.push(E.shadowMapType),p.push(E.toneMapping),p.push(E.numClippingPlanes),p.push(E.numClipIntersection),p.push(E.depthPacking)}function u(p,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function v(p){let E=d[p.type],A;if(E){let I=Is[E];A=x0.clone(I.uniforms)}else A=p.uniforms;return A}function w(p,E){let A=f.get(E);return A!==void 0?++A.usedTimes:(A=new E1(i,E,p,s),c.push(A),f.set(E,A)),A}function M(p){if(--p.usedTimes===0){let E=c.indexOf(p);c[E]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function b(p){a.remove(p)}function y(){a.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:y}}function C1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function I1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function O0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function B0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let x=0;return d.isInstancedMesh&&(x+=2),d.isSkinnedMesh&&(x+=1),x}function a(d,x,_,S,h,u){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:x,material:_,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:h,group:u},i[e]=v):(v.id=d.id,v.object=d,v.geometry=x,v.material=_,v.materialVariant=o(d),v.groupOrder=S,v.renderOrder=d.renderOrder,v.z=h,v.group=u),e++,v}function l(d,x,_,S,h,u,v){v.reversedDepth===!0&&(h=-h);let w=a(d,x,_,S,h,u);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):t.push(w)}function c(d,x,_,S,h,u){let v=a(d,x,_,S,h,u);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function f(d,x){t.length>1&&t.sort(d||I1),n.length>1&&n.sort(x||O0),s.length>1&&s.sort(x||O0)}function g(){for(let d=e,x=i.length;d<x;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:f}}function P1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new B0,i.set(n,[o])):s>=r.length?(o=new B0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function L1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ie,color:new pn};break;case"SpotLight":t={position:new ie,direction:new ie,color:new pn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new pn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new pn,groundColor:new pn};break;case"RectAreaLight":t={color:new pn,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return i[e.id]=t,t}}}function D1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var N1=0;function U1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function F1(i){let e=new L1,t=D1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ie,r=new hn,o=new hn;function a(c){let f=0,g=0,d=0,x=0,_=0,S=0,h=0,u=0,v=0,w=0,M=0,b=0,y=0,p=0,E=0,A=0;c.sort(U1);for(let N=0,G=c.length;N<G;N++){let L=c[N],F=L.color,P=L.intensity,V=L.distance,U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===pr?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=F.r*P,g+=F.g*P,d+=F.b*P;else if(L.isSunLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[_]=q,n.sunShadowMap[_]=U;let ne=B.getViewportCount();for(let he=0;he<ne;he++)n.sunShadowMatrix[S+he]=B.getMatrix(he),n.sunShadowCascade[S+he]=B._cascadeData[he];S+=ne,_++}n.sun[x]=X,x++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.directionalShadow[h]=q,n.directionalShadowMap[h]=U,n.directionalShadowMatrix[h]=L.shadow.matrix,b++}n.directional[h]=X,h++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(F).multiplyScalar(P),X.distance=V,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[v]=X;let B=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,B.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[v]=B.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=U,p++}v++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(F).multiplyScalar(P),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=X,w++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,n.pointShadow[u]=q,n.pointShadowMap[u]=U,n.pointShadowMatrix[u]=L.shadow.matrix,y++}n.point[u]=X,u++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(P),X.groundColor.copy(L.groundColor).multiplyScalar(P),n.hemi[M]=X,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=g,n.ambient[2]=d;let I=n.hash;(I.sunLength!==x||I.directionalLength!==h||I.pointLength!==u||I.spotLength!==v||I.rectAreaLength!==w||I.hemiLength!==M||I.numSunShadows!==_||I.numDirectionalShadows!==b||I.numPointShadows!==y||I.numSpotShadows!==p||I.numSpotMaps!==E)&&(n.sun.length=x,n.directional.length=h,n.spot.length=v,n.rectArea.length=w,n.point.length=u,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,I.sunLength=x,I.directionalLength=h,I.pointLength=u,I.spotLength=v,I.rectAreaLength=w,I.hemiLength=M,I.numSunShadows=_,I.numDirectionalShadows=b,I.numPointShadows=y,I.numSpotShadows=p,I.numSpotMaps=E,n.version=N1++)}function l(c,f){let g=0,d=0,x=0,_=0,S=0,h=0,u=f.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let b=n.sun[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(u),g++}else if(M.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),d++}else if(M.isSpotLight){let b=n.spot[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(u),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),_++}else if(M.isRectAreaLight){let b=n.rectArea[S];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(u),o.identity(),r.copy(M.matrixWorld),r.premultiply(u),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),S++}else if(M.isPointLight){let b=n.point[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(u),x++}else if(M.isHemisphereLight){let b=n.hemi[h];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(u),h++}}}return{setup:a,setupView:l,state:n}}function k0(i){let e=new F1(i),t=[],n=[],s=[];function r(g){f.camera=g,t.length=0,n.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):t.push(g)}function a(g){n.push(g)}function l(){e.setup(t),s.sort((g,d)=>g.priority-d.priority||g.id-d.id)}function c(g){e.setupView(t,g)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function O1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new k0(i),e.set(s,[a])):r>=o.length?(a=new k0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k1=`uniform sampler2D shadow_pass;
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
}`,z1=[new ie(1,0,0),new ie(-1,0,0),new ie(0,1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1)],H1=[new ie(0,-1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1),new ie(0,-1,0),new ie(0,-1,0)],z0=new hn,il=new ie,Vd=new ie;function V1(i,e,t){let n=new qr,s=new cn,r=new cn,o=new An,a=new Pc,l=new Lc,c={},f=t.maxTextureSize,g={[dr]:li,[li]:dr,[Es]:Es},d=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new cn},radius:{value:4}},vertexShader:B1,fragmentShader:k1}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let _=new ei;_.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new at(_,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let u=this.type;this.render=function(y,p,E){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||y.length===0)return;this.type===kp&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qa);let A=i.getRenderTarget(),I=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Yr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let L=u!==this.type;L&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(P=>P.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,P=y.length;F<P;F++){let V=y[F],U=V.shadow;if(U===void 0){Wt("WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let X=U.getFrameExtents();s.multiply(X),r.copy(U.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/X.y),s.y=r.y*X.y,U.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=B,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===jo){if(V.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new vi(s.x,s.y,{format:pr,type:ls,minFilter:zn,magFilter:zn,generateMipmaps:!1}),U.map.texture.name=V.name+".shadowMap",U.map.depthTexture=new qs(s.x,s.y,Gi),U.map.depthTexture.name=V.name+".shadowMapDepth",U.map.depthTexture.format=Ms,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=In,U.map.depthTexture.magFilter=In}else V.isPointLight?(U.map=new rl(s.x),U.map.depthTexture=new Ba(s.x,as)):(U.map=new vi(s.x,s.y),U.map.depthTexture=new qs(s.x,s.y,as)),U.map.depthTexture.name=V.name+".shadowMap",U.map.depthTexture.format=Ms,this.type===qa?(U.map.depthTexture.compareFunction=B?Td:Ed,U.map.depthTexture.minFilter=zn,U.map.depthTexture.magFilter=zn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=In,U.map.depthTexture.magFilter=In);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();V.isPointLight!==!0&&U.updateMatrices(V,E);let ne=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:E.layers;for(let he=0;he<q;he++){let Te=U.getCamera(he);if(V.isPointLight){let J=U.camera,_e=U.matrix,Ee=V.distance||J.far;Ee!==J.far&&(J.far=Ee,J.updateProjectionMatrix()),il.setFromMatrixPosition(V.matrixWorld),J.position.copy(il),Vd.copy(J.position),Vd.add(z1[he]),J.up.copy(H1[he]),J.lookAt(Vd),J.updateMatrixWorld(),_e.makeTranslation(-il.x,-il.y,-il.z),z0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(z0,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,he),i.clear();else{he===0&&(i.setRenderTarget(U.map),i.clear());let J=U.getViewport(he);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),G.viewport(o)}n=U.getFrustum(he),M(p,E,Te,V,ne,this.type)}U.isPointLightShadow!==!0&&this.type===jo&&v(U,E),U.needsUpdate=!1}u=this.type,h.needsUpdate=!1,i.setRenderTarget(A,I,N)};function v(y,p){let E=e.update(S);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,x.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),y.mapPass===null?y.mapPass=new vi(s.x,s.y,{format:pr,type:ls}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(p,null,E,d,S,null),x.uniforms.shadow_pass.value=y.mapPass.texture,x.uniforms.resolution.value.set(y.map.width,y.map.height),x.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(p,null,E,x,S,null)}function w(y,p,E,A){let I=null,N=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)I=N;else if(I=E.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let G=I.uuid,L=p.uuid,F=c[G];F===void 0&&(F={},c[G]=F);let P=F[L];P===void 0&&(P=I.clone(),F[L]=P,p.addEventListener("dispose",b)),I=P}if(I.visible=p.visible,I.wireframe=p.wireframe,A===jo?I.side=p.shadowSide!==null?p.shadowSide:p.side:I.side=p.shadowSide!==null?p.shadowSide:g[p.side],I.alphaMap=p.alphaMap,I.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,I.map=p.map,I.clipShadows=p.clipShadows,I.clippingPlanes=p.clippingPlanes,I.clipIntersection=p.clipIntersection,I.displacementMap=p.displacementMap,I.displacementScale=p.displacementScale,I.displacementBias=p.displacementBias,I.wireframeLinewidth=p.wireframeLinewidth,I.linewidth=p.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let G=i.properties.get(I);G.light=E}return I}function M(y,p,E,A,I,N){if(y.visible===!1)return;if(y.layers.test(I)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===jo)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);let F=e.update(y),P=y.material;if(Array.isArray(P)){let V=F.groups;for(let U=0,X=V.length;U<X;U++){let B=V[U],q=P[B.materialIndex];if(q&&q.visible){let ne=w(y,q,A,N);y.onBeforeShadow(i,y,p,E,F,ne,B),i.renderBufferDirect(E,null,F,ne,y,B),y.onAfterShadow(i,y,p,E,F,ne,B)}}}else if(P.visible){let V=w(y,P,A,N);y.onBeforeShadow(i,y,p,E,F,V,null),i.renderBufferDirect(E,null,F,V,y,null),y.onAfterShadow(i,y,p,E,F,V,null)}}let L=y.children;for(let F=0,P=L.length;F<P;F++)M(L[F],p,E,A,I,N)}function b(y){y.target.removeEventListener("dispose",b);for(let E in c){let A=c[E],I=y.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function G1(i,e){function t(){let O=!1,pe=new An,De=null,ze=new An(0,0,0,0);return{setMask:function(We){De!==We&&!O&&(i.colorMask(We,We,We,We),De=We)},setLocked:function(We){O=We},setClear:function(We,He,ft,ge,St){St===!0&&(We*=ge,He*=ge,ft*=ge),pe.set(We,He,ft,ge),ze.equals(pe)===!1&&(i.clearColor(We,He,ft,ge),ze.copy(pe))},reset:function(){O=!1,De=null,ze.set(-1,0,0,0)}}}function n(){let O=!1,pe=!1,De=null,ze=null,We=null;return{setReversed:function(He){if(pe!==He){let ft=e.get("EXT_clip_control");He?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT),pe=He;let ge=We;We=null,this.setClear(ge)}},getReversed:function(){return pe},setTest:function(He){He?ee(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(He){De!==He&&!O&&(i.depthMask(He),De=He)},setFunc:function(He){if(pe&&(He=m0[He]),ze!==He){switch(He){case pc:i.depthFunc(i.NEVER);break;case mc:i.depthFunc(i.ALWAYS);break;case gc:i.depthFunc(i.LESS);break;case Xo:i.depthFunc(i.LEQUAL);break;case xc:i.depthFunc(i.EQUAL);break;case _c:i.depthFunc(i.GEQUAL);break;case vc:i.depthFunc(i.GREATER);break;case yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ze=He}},setLocked:function(He){O=He},setClear:function(He){We!==He&&(We=He,pe&&(He=1-He),i.clearDepth(He))},reset:function(){O=!1,De=null,ze=null,We=null,pe=!1}}}function s(){let O=!1,pe=null,De=null,ze=null,We=null,He=null,ft=null,ge=null,St=null;return{setTest:function(Qe){O||(Qe?ee(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(Qe){pe!==Qe&&!O&&(i.stencilMask(Qe),pe=Qe)},setFunc:function(Qe,Xe,z){(De!==Qe||ze!==Xe||We!==z)&&(i.stencilFunc(Qe,Xe,z),De=Qe,ze=Xe,We=z)},setOp:function(Qe,Xe,z){(He!==Qe||ft!==Xe||ge!==z)&&(i.stencilOp(Qe,Xe,z),He=Qe,ft=Xe,ge=z)},setLocked:function(Qe){O=Qe},setClear:function(Qe){St!==Qe&&(i.clearStencil(Qe),St=Qe)},reset:function(){O=!1,pe=null,De=null,ze=null,We=null,He=null,ft=null,ge=null,St=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,f={},g={},d={},x=new WeakMap,_=[],S=null,h=!1,u=null,v=null,w=null,M=null,b=null,y=null,p=null,E=new pn(0,0,0),A=0,I=!1,N=null,G=null,L=null,F=null,P=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=X>=2);let q=null,ne={},he=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),J=new An().fromArray(he),_e=new An().fromArray(Te);function Ee(O,pe,De,ze){let We=new Uint8Array(4),He=i.createTexture();i.bindTexture(O,He),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<De;ft++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,ze,0,i.RGBA,i.UNSIGNED_BYTE,We):i.texImage2D(pe+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,We);return He}let Ue={};Ue[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(Xo),ke(!1),xe(nd),ee(i.CULL_FACE),yt(Yr);function ee(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function Se(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function me(O,pe){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===pe&&d[i.READ_FRAMEBUFFER]===pe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pe),d[i.DRAW_FRAMEBUFFER]=pe,d[i.READ_FRAMEBUFFER]=pe,!0):d[O]===pe?!1:(i.bindFramebuffer(O,pe),d[O]=pe,!0)}function ae(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function m(O,pe){let De=_,ze=!1;if(O){De=x.get(pe),De===void 0&&(De=[],x.set(pe,De));let We=O.textures;if(De.length!==We.length||De[0]!==i.COLOR_ATTACHMENT0){for(let He=0,ft=We.length;He<ft;He++)De[He]=i.COLOR_ATTACHMENT0+He;De.length=We.length,ze=!0}}else De[0]!==i.BACK&&(De[0]=i.BACK,ze=!0);ze&&i.drawBuffers(De)}function Je(O){return S!==O?(i.useProgram(O),S=O,!0):!1}let $e={[$r]:i.FUNC_ADD,[zp]:i.FUNC_SUBTRACT,[Hp]:i.FUNC_REVERSE_SUBTRACT};$e[Vp]=i.MIN,$e[Gp]=i.MAX;let Nt={[Ya]:i.ZERO,[Yc]:i.ONE,[$c]:i.SRC_COLOR,[od]:i.SRC_ALPHA,[Zp]:i.SRC_ALPHA_SATURATE,[Yp]:i.DST_COLOR,[Xp]:i.DST_ALPHA,[Wp]:i.ONE_MINUS_SRC_COLOR,[ad]:i.ONE_MINUS_SRC_ALPHA,[$p]:i.ONE_MINUS_DST_COLOR,[qp]:i.ONE_MINUS_DST_ALPHA,[Jp]:i.CONSTANT_COLOR,[Kp]:i.ONE_MINUS_CONSTANT_COLOR,[Qp]:i.CONSTANT_ALPHA,[jp]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(O,pe,De,ze,We,He,ft,ge,St,Qe){if(O===Yr){h===!0&&(Se(i.BLEND),h=!1);return}if(h===!1&&(ee(i.BLEND),h=!0),O!==qc){if(O!==u||Qe!==I){if((v!==$r||b!==$r)&&(i.blendEquation(i.FUNC_ADD),v=$r,b=$r),Qe)switch(O){case ea:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case id:i.blendFunc(i.ONE,i.ONE);break;case sd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",O);break}else switch(O){case ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case id:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sd:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rd:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",O);break}w=null,M=null,y=null,p=null,E.set(0,0,0),A=0,u=O,I=Qe}return}We=We||pe,He=He||De,ft=ft||ze,(pe!==v||We!==b)&&(i.blendEquationSeparate($e[pe],$e[We]),v=pe,b=We),(De!==w||ze!==M||He!==y||ft!==p)&&(i.blendFuncSeparate(Nt[De],Nt[ze],Nt[He],Nt[ft]),w=De,M=ze,y=He,p=ft),(ge.equals(E)===!1||St!==A)&&(i.blendColor(ge.r,ge.g,ge.b,St),E.copy(ge),A=St),u=O,I=!1}function Vt(O,pe){O.side===Es?Se(i.CULL_FACE):ee(i.CULL_FACE);let De=O.side===li;pe&&(De=!De),ke(De),O.blending===ea&&O.transparent===!1?yt(Yr):yt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ze=O.stencilWrite;a.setTest(ze),ze&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),et(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(O){N!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),N=O)}function xe(O){O!==Op?(ee(i.CULL_FACE),O!==G&&(O===nd?i.cullFace(i.BACK):O===Bp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),G=O}function Pe(O){O!==L&&(U&&i.lineWidth(O),L=O)}function et(O,pe,De){O?(ee(i.POLYGON_OFFSET_FILL),(F!==pe||P!==De)&&(F=pe,P=De,o.getReversed()&&(pe=-pe,De=-De),i.polygonOffset(pe,De))):Se(i.POLYGON_OFFSET_FILL)}function Ut(O){O?ee(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function ct(O){O===void 0&&(O=i.TEXTURE0+V-1),q!==O&&(i.activeTexture(O),q=O)}function W(O,pe,De){De===void 0&&(q===null?De=i.TEXTURE0+V-1:De=q);let ze=ne[De];ze===void 0&&(ze={type:void 0,texture:void 0},ne[De]=ze),(ze.type!==O||ze.texture!==pe)&&(q!==De&&(i.activeTexture(De),q=De),i.bindTexture(O,pe||Ue[O]),ze.type=O,ze.texture=pe)}function Yt(){let O=ne[q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function $t(){try{i.texSubImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function rt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function ut(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function D(){try{i.texStorage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function R(){try{i.texStorage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function Y(){try{i.texImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function oe(){try{i.texImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function ce(O){return g[O]!==void 0?g[O]:i.getParameter(O)}function Re(O,pe){g[O]!==pe&&(i.pixelStorei(O,pe),g[O]=pe)}function Le(O){J.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),J.copy(O))}function re(O){_e.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),_e.copy(O))}function Q(O,pe){let De=c.get(pe);De===void 0&&(De=new WeakMap,c.set(pe,De));let ze=De.get(O);ze===void 0&&(ze=i.getUniformBlockIndex(pe,O.name),i.uniformBlockBinding(pe,ze,ze),De.set(O,ze))}function Oe(O,pe,De){let We=c.get(pe).get(O);l[We]!==De&&(i.bindBufferBase(i.UNIFORM_BUFFER,We,De),l[We]=De)}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},g={},q=null,ne={},d={},l={},x=new WeakMap,_=[],S=null,h=!1,u=null,v=null,w=null,M=null,b=null,y=null,p=null,E=new pn(0,0,0),A=0,I=!1,N=null,G=null,L=null,F=null,P=null,J.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:Se,bindFramebuffer:me,getBoundFramebuffer:ae,drawBuffers:m,useProgram:Je,setBlending:yt,setMaterial:Vt,setFlipSided:ke,setCullFace:xe,setLineWidth:Pe,setPolygonOffset:et,setScissorTest:Ut,activeTexture:ct,bindTexture:W,unbindTexture:Yt,compressedTexImage2D:gt,compressedTexImage3D:Bt,texImage2D:Y,texImage3D:oe,pixelStorei:Re,getParameter:ce,updateUBOMapping:Q,uniformBlockBinding:Oe,texStorage2D:D,texStorage3D:R,texSubImage2D:Ae,texSubImage3D:$t,compressedTexSubImage2D:rt,compressedTexSubImage3D:ut,scissor:Le,viewport:re,reset:Ye}}function W1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new cn,f=new WeakMap,g=new Set,d,x=new WeakMap,_=new Set,S=new FinalizationRegistry(D=>_.delete(D)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(D,R){return h?new OffscreenCanvas(D,R):qo("canvas")}function v(D,R,Y){let oe=1,ce=ut(D);if((ce.width>Y||ce.height>Y)&&(oe=Y/Math.max(ce.width,ce.height)),oe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Re=Math.floor(oe*ce.width),Le=Math.floor(oe*ce.height);d===void 0&&(d=u(Re,Le));let re=R?u(Re,Le):d;return re.width=Re,re.height=Le,re.getContext("2d").drawImage(D,0,0,Re,Le),Wt("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Re+"x"+Le+")."),re}else return"data"in D&&Wt("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),D;return D}function w(D){return D.type===Gi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,R,Y,oe,ce,Re=!1){if(D!==null){if(i[D]!==void 0)return i[D];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Le;oe&&(Le=e.get("EXT_texture_norm16"),Le||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=R;if(R===i.RED&&(Y===i.FLOAT&&(re=i.R32F),Y===i.HALF_FLOAT&&(re=i.R16F),Y===i.UNSIGNED_BYTE&&(re=i.R8),Y===i.UNSIGNED_SHORT&&Le&&(re=Le.R16_EXT),Y===i.SHORT&&Le&&(re=Le.R16_SNORM_EXT)),R===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(re=i.R8UI),Y===i.UNSIGNED_SHORT&&(re=i.R16UI),Y===i.UNSIGNED_INT&&(re=i.R32UI),Y===i.BYTE&&(re=i.R8I),Y===i.SHORT&&(re=i.R16I),Y===i.INT&&(re=i.R32I)),R===i.RG&&(Y===i.FLOAT&&(re=i.RG32F),Y===i.HALF_FLOAT&&(re=i.RG16F),Y===i.UNSIGNED_BYTE&&(re=i.RG8),Y===i.UNSIGNED_SHORT&&Le&&(re=Le.RG16_EXT),Y===i.SHORT&&Le&&(re=Le.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(re=i.RG8UI),Y===i.UNSIGNED_SHORT&&(re=i.RG16UI),Y===i.UNSIGNED_INT&&(re=i.RG32UI),Y===i.BYTE&&(re=i.RG8I),Y===i.SHORT&&(re=i.RG16I),Y===i.INT&&(re=i.RG32I)),R===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(re=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(re=i.RGB16UI),Y===i.UNSIGNED_INT&&(re=i.RGB32UI),Y===i.BYTE&&(re=i.RGB8I),Y===i.SHORT&&(re=i.RGB16I),Y===i.INT&&(re=i.RGB32I)),R===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),Y===i.UNSIGNED_INT&&(re=i.RGBA32UI),Y===i.BYTE&&(re=i.RGBA8I),Y===i.SHORT&&(re=i.RGBA16I),Y===i.INT&&(re=i.RGBA32I)),R===i.RGB&&(Y===i.UNSIGNED_SHORT&&Le&&(re=Le.RGB16_EXT),Y===i.SHORT&&Le&&(re=Le.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),R===i.RGBA){let Q=Re?Ia:an.getTransfer(ce);Y===i.FLOAT&&(re=i.RGBA32F),Y===i.HALF_FLOAT&&(re=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(re=Q===Mn?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Le&&(re=Le.RGBA16_EXT),Y===i.SHORT&&Le&&(re=Le.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function p(D,R){let Y;return D?R===null||R===as||R===Zr?Y=i.DEPTH24_STENCIL8:R===Gi?Y=i.DEPTH32F_STENCIL8:R===ta&&(Y=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===as||R===Zr?Y=i.DEPTH_COMPONENT24:R===Gi?Y=i.DEPTH_COMPONENT32F:R===ta&&(Y=i.DEPTH_COMPONENT16),Y}function E(D,R){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==In&&D.minFilter!==zn?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function A(D){let R=new WeakRef(D);n.get(D).__ref=R,_.add(R),S.register(D,R,R)}function I(D){let R=n.get(D).__ref;R!==void 0&&(_.delete(R),S.unregister(R))}function N(D){L(D.target)}function G(D){F(D.target)}function L(D){D.removeEventListener("dispose",N),I(D),V(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&g.delete(D)}function F(D){D.removeEventListener("dispose",G),I(D),X(D)}function P(){for(let D of _){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?F(R):L(R))}_.clear(),g.clear()}function V(D){let R=n.get(D);if(R.__webglInit===void 0)return;let Y=D.source,oe=x.get(Y);if(oe){let ce=oe[R.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&U(D),Object.keys(oe).length===0&&x.delete(Y)}n.remove(D)}function U(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let Y=D.source,oe=x.get(Y);delete oe[R.__cacheKey],o.memory.textures--}function X(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Y=D.depthTexture;if(Y&&Y.renderTarget===D&&L(Y),D.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(R.__webglFramebuffer[ce]))for(let Re=0;Re<R.__webglFramebuffer[ce].length;Re++)i.deleteFramebuffer(R.__webglFramebuffer[ce][Re]);else i.deleteFramebuffer(R.__webglFramebuffer[ce]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ce])}else{if(Array.isArray(R.__webglFramebuffer))for(let ce=0;ce<R.__webglFramebuffer.length;ce++)i.deleteFramebuffer(R.__webglFramebuffer[ce]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ce=0;ce<R.__webglColorRenderbuffer.length;ce++)R.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ce]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let oe=D.textures;for(let ce=0,Re=oe.length;ce<Re;ce++){let Le=n.get(oe[ce]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),o.memory.textures--),n.remove(oe[ce])}n.remove(D)}let B=0;function q(){B=0}function ne(){return B}function he(D){B=D}function Te(){let D=B;return D>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,D}function J(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function _e(D,R){let Y=n.get(D);if(D.isVideoTexture&&$t(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let oe=D.image;if(oe===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(Y,D,R);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+R)}function Ee(D,R){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){yt(Y,D,R);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+R)}function Ue(D,R){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){yt(Y,D,R);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+R)}function ee(D,R){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){Vt(Y,D,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+R)}let Se={[ar]:i.REPEAT,[vs]:i.CLAMP_TO_EDGE,[Mc]:i.MIRRORED_REPEAT},me={[In]:i.NEAREST,[Zc]:i.NEAREST_MIPMAP_NEAREST,[xd]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[n0]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},ae={[o0]:i.NEVER,[Ad]:i.ALWAYS,[a0]:i.LESS,[Ed]:i.LEQUAL,[l0]:i.EQUAL,[Td]:i.GEQUAL,[c0]:i.GREATER,[u0]:i.NOTEQUAL};function m(D,R){let Y=R.magFilter,oe=R.minFilter;if(R.type===Gi&&R.format!==Ms&&R.format!==Rs&&e.has("OES_texture_float_linear")===!1&&((Y!==In||oe!==In&&oe!==Zc)&&ys("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=In,oe=oe!==In&&oe!==zn&&R.mipmaps.length>0?Zc:In),i.texParameteri(D,i.TEXTURE_WRAP_S,Se[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Se[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Se[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,me[Y]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,me[oe]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ae[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===In||R.minFilter!==xd&&R.minFilter!==As||R.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Je(D,R){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",N),A(R));let oe=R.source,ce=x.get(oe);ce===void 0&&(ce={},x.set(oe,ce));let Re=J(R);if(Re!==D.__cacheKey){ce[Re]===void 0&&(ce[Re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ce[Re].usedTimes++;let Le=ce[D.__cacheKey];Le!==void 0&&(ce[D.__cacheKey].usedTimes--,Le.usedTimes===0&&U(R)),D.__cacheKey=Re,D.__webglTexture=ce[Re].texture}return Y}function $e(D,R,Y){return Math.floor(Math.floor(D/Y)/R)}function Nt(D,R,Y,oe){let Re=D.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,Y,oe,R.data);else{Re.sort((Ye,O)=>Ye.start-O.start);let Le=0;for(let Ye=1;Ye<Re.length;Ye++){let O=Re[Le],pe=Re[Ye],De=O.start+O.count,ze=$e(pe.start,R.width,4),We=$e(O.start,R.width,4);pe.start<=De+1&&ze===We&&$e(pe.start+pe.count-1,R.width,4)===ze?O.count=Math.max(O.count,pe.start+pe.count-O.start):(++Le,Re[Le]=pe)}Re.length=Le+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),Oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ye=0,O=Re.length;Ye<O;Ye++){let pe=Re[Ye],De=Math.floor(pe.start/4),ze=Math.ceil(pe.count/4),We=De%R.width,He=Math.floor(De/R.width),ft=ze,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,We),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,We,He,ft,ge,Y,oe,R.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function yt(D,R,Y){let oe=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(oe=i.TEXTURE_3D);let ce=Je(D,R),Re=R.source;t.bindTexture(oe,D.__webglTexture,i.TEXTURE0+Y);let Le=n.get(Re);if(Re.version!==Le.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ge=an.getPrimaries(an.workingColorSpace),St=R.colorSpace===$s?null:an.getPrimaries(R.colorSpace),Qe=R.colorSpace===$s||ge===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let Q=v(R.image,!1,s.maxTextureSize);Q=rt(R,Q);let Oe=r.convert(R.format,R.colorSpace),Ye=r.convert(R.type),O=y(R.internalFormat,Oe,Ye,R.normalized,R.colorSpace,R.isVideoTexture);m(oe,R);let pe,De=R.mipmaps,ze=R.isVideoTexture!==!0,We=Le.__version===void 0||ce===!0,He=Re.dataReady,ft=E(R,Q);if(R.isDepthTexture)O=p(R.format===Rs,R.type),We&&(ze?t.texStorage2D(i.TEXTURE_2D,1,O,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,O,Q.width,Q.height,0,Oe,Ye,null));else if(R.isDataTexture)if(De.length>0){ze&&We&&t.texStorage2D(i.TEXTURE_2D,ft,O,De[0].width,De[0].height);for(let ge=0,St=De.length;ge<St;ge++)pe=De[ge],ze?He&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,pe.width,pe.height,Oe,Ye,pe.data):t.texImage2D(i.TEXTURE_2D,ge,O,pe.width,pe.height,0,Oe,Ye,pe.data);R.generateMipmaps=!1}else ze?(We&&t.texStorage2D(i.TEXTURE_2D,ft,O,Q.width,Q.height),He&&Nt(R,Q,Oe,Ye)):t.texImage2D(i.TEXTURE_2D,0,O,Q.width,Q.height,0,Oe,Ye,Q.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ze&&We&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,O,De[0].width,De[0].height,Q.depth);for(let ge=0,St=De.length;ge<St;ge++)if(pe=De[ge],R.format!==yi)if(Oe!==null)if(ze){if(He)if(R.layerUpdates.size>0){let Qe=Ud(pe.width,pe.height,R.format,R.type);for(let Xe of R.layerUpdates){let z=pe.data.subarray(Xe*Qe/pe.data.BYTES_PER_ELEMENT,(Xe+1)*Qe/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Xe,pe.width,pe.height,1,Oe,z)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,pe.width,pe.height,Q.depth,Oe,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,O,pe.width,pe.height,Q.depth,0,pe.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,pe.width,pe.height,Q.depth,Oe,Ye,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,O,pe.width,pe.height,Q.depth,0,Oe,Ye,pe.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{ze&&We&&t.texStorage2D(i.TEXTURE_2D,ft,O,De[0].width,De[0].height);for(let ge=0,St=De.length;ge<St;ge++)pe=De[ge],R.format!==yi?Oe!==null?ze?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,pe.width,pe.height,Oe,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,O,pe.width,pe.height,0,pe.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?He&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,pe.width,pe.height,Oe,Ye,pe.data):t.texImage2D(i.TEXTURE_2D,ge,O,pe.width,pe.height,0,Oe,Ye,pe.data)}else if(R.isDataArrayTexture)if(ze){if(We&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,O,Q.width,Q.height,Q.depth),He)if(R.layerUpdates.size>0){let ge=Ud(Q.width,Q.height,R.format,R.type);for(let St of R.layerUpdates){let Qe=Q.data.subarray(St*ge/Q.data.BYTES_PER_ELEMENT,(St+1)*ge/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,St,Q.width,Q.height,1,Oe,Ye,Qe)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Oe,Ye,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,Q.width,Q.height,Q.depth,0,Oe,Ye,Q.data);else if(R.isData3DTexture)ze?(We&&t.texStorage3D(i.TEXTURE_3D,ft,O,Q.width,Q.height,Q.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Oe,Ye,Q.data)):t.texImage3D(i.TEXTURE_3D,0,O,Q.width,Q.height,Q.depth,0,Oe,Ye,Q.data);else if(R.isFramebufferTexture){if(We)if(ze)t.texStorage2D(i.TEXTURE_2D,ft,O,Q.width,Q.height);else{let ge=Q.width,St=Q.height;for(let Qe=0;Qe<ft;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,O,ge,St,0,Oe,Ye,null),ge>>=1,St>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ge=i.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ge){ge.appendChild(Q),g.add(R),ge.onpaint=z=>{let ve=z.changedElements;for(let se of g)ve.includes(se.image)&&(se.needsUpdate=!0)},ge.requestPaint();return}let St;try{St=ge.getElementImageDefaultSize(Q)}catch(z){if(z.name!=="InvalidStateError")throw z;ge.requestPaint();return}let Qe=Math.ceil(St.width),Xe=Math.ceil(St.height);if(Qe===0||Xe===0)return;(We||D.__width!==Qe||D.__height!==Xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qe,Xe,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Qe,D.__height=Xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Qe,height:Xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(ze&&We){let ge=ut(De[0]);t.texStorage2D(i.TEXTURE_2D,ft,O,ge.width,ge.height)}for(let ge=0,St=De.length;ge<St;ge++)pe=De[ge],ze?He&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Oe,Ye,pe):t.texImage2D(i.TEXTURE_2D,ge,O,Oe,Ye,pe);R.generateMipmaps=!1}else if(ze){if(We){let ge=ut(Q);t.texStorage2D(i.TEXTURE_2D,ft,O,ge.width,ge.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe,Ye,Q)}else t.texImage2D(i.TEXTURE_2D,0,O,Oe,Ye,Q);w(R)&&R.mipmapsAutoUpdate===!0&&M(oe),Le.__version=Re.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Vt(D,R,Y){if(R.image.length!==6)return;let oe=Je(D,R),ce=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Y);let Re=n.get(ce);if(ce.version!==Re.__version||oe===!0){t.activeTexture(i.TEXTURE0+Y);let Le=an.getPrimaries(an.workingColorSpace),re=R.colorSpace===$s?null:an.getPrimaries(R.colorSpace),Q=R.colorSpace===$s||Le===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Oe=R.isCompressedTexture||R.image[0].isCompressedTexture,Ye=R.image[0]&&R.image[0].isDataTexture,O=[];for(let Xe=0;Xe<6;Xe++)!Oe&&!Ye?O[Xe]=v(R.image[Xe],!0,s.maxCubemapSize):O[Xe]=Ye?R.image[Xe].image:R.image[Xe],O[Xe]=rt(R,O[Xe]);let pe=O[0],De=r.convert(R.format,R.colorSpace),ze=r.convert(R.type),We=y(R.internalFormat,De,ze,R.normalized,R.colorSpace),He=R.isVideoTexture!==!0,ft=Re.__version===void 0||oe===!0,ge=ce.dataReady,St=E(R,pe);m(i.TEXTURE_CUBE_MAP,R);let Qe;if(R.isDepthTexture){if(We=p(R.format===Rs,R.type),ft)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,We,pe.width,pe.height);else for(let Xe=0;Xe<6;Xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,We,pe.width,pe.height,0,De,ze,null)}else if(Oe){He&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,St,We,pe.width,pe.height);for(let Xe=0;Xe<6;Xe++){Qe=O[Xe].mipmaps;for(let z=0;z<Qe.length;z++){let ve=Qe[z];R.format!==yi?De!==null?He?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,z,0,0,ve.width,ve.height,De,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,z,We,ve.width,ve.height,0,ve.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,z,0,0,ve.width,ve.height,De,ze,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,z,We,ve.width,ve.height,0,De,ze,ve.data)}}}else{if(Qe=R.mipmaps,He&&ft){Qe.length>0&&St++;let Xe=ut(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,St,We,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(Ye){He?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,O[Xe].width,O[Xe].height,De,ze,O[Xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,We,O[Xe].width,O[Xe].height,0,De,ze,O[Xe].data);for(let z=0;z<Qe.length;z++){let se=Qe[z].image[Xe].image;He?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,z+1,0,0,se.width,se.height,De,ze,se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,z+1,We,se.width,se.height,0,De,ze,se.data)}}else{He?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,De,ze,O[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,We,De,ze,O[Xe]);for(let z=0;z<Qe.length;z++){let ve=Qe[z];He?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,z+1,0,0,De,ze,ve.image[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,z+1,We,De,ze,ve.image[Xe])}}}w(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Re.__version=ce.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ke(D,R,Y,oe,ce,Re){let Le=r.convert(Y.format,Y.colorSpace),re=r.convert(Y.type),Q=y(Y.internalFormat,Le,re,Y.normalized,Y.colorSpace),Oe=n.get(R),Ye=n.get(Y);if(Ye.__renderTarget=R,!Oe.__hasExternalTextures){let O=Math.max(1,R.width>>Re),pe=Math.max(1,R.height>>Re);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Re,Q,O,pe,R.depth,0,Le,re,null):t.texImage2D(ce,Re,Q,O,pe,0,Le,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Ae(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ce,Ye.__webglTexture,0,Bt(R)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ce,Ye.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(D,R,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let oe=R.depthTexture,ce=oe&&oe.isDepthTexture?oe.type:null,Re=p(R.stencilBuffer,ce),Le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(R),Re,R.width,R.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(R),Re,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Re,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,D)}else{let oe=R.textures;for(let ce=0;ce<oe.length;ce++){let Re=oe[ce],Le=r.convert(Re.format,Re.colorSpace),re=r.convert(Re.type),Q=y(Re.internalFormat,Le,re,Re.normalized,Re.colorSpace);Ae(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(R),Q,R.width,R.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(R),Q,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Q,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(D,R,Y){let oe=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(R.depthTexture);ce.__renderTarget=R;let Re=oe?R.depthTexture.image[0]:R.depthTexture.image;(!ce.__webglTexture||Re.width!==R.width||Re.height!==R.height)&&(Re.width=R.width,Re.height=R.height,R.depthTexture.needsUpdate=!0),oe?ee(R.depthTexture,0):_e(R.depthTexture,0);let Le=ce.__webglTexture,re=Bt(R),Q=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Oe=R.depthTexture.format===Rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ms)Ae(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Oe,Q,Le,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Oe,Q,Le,0);else if(R.depthTexture.format===Rs)Ae(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Oe,Q,Le,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Oe,Q,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(D){let R=n.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let oe=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),oe){let ce=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,oe.removeEventListener("dispose",ce)};oe.addEventListener("dispose",ce),R.__depthDisposeCallback=ce}R.__boundDepthTexture=oe}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(Y)for(let oe=0;oe<6;oe++)Pe(R.__webglFramebuffer[oe],D,oe);else D.texture.mipmaps.length>0?Pe(R.__webglFramebuffer[0],D,0):Pe(R.__webglFramebuffer,D,0);else if(Y){R.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[oe]),R.__webglDepthbuffer[oe]===void 0)R.__webglDepthbuffer[oe]=i.createRenderbuffer(),xe(R.__webglDepthbuffer[oe],D,!1);else{let ce=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=R.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Re)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),xe(R.__webglDepthbuffer,D,!1);else{let ce=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(D,R,Y){let oe=n.get(D);R!==void 0&&ke(oe.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&et(D)}function ct(D){let R=D.texture,Y=n.get(D),oe=n.get(R);D.addEventListener("dispose",G),A(D);let ce=D.textures,Re=D.isWebGLCubeRenderTarget===!0,Le=ce.length>1;if(Le||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=R.version,o.memory.textures++),Re){Y.__webglFramebuffer=[];for(let re=0;re<6;re++)if(R.mipmaps.length>0){Y.__webglFramebuffer[re]=[];for(let Q=0;Q<R.mipmaps.length;Q++)Y.__webglFramebuffer[re][Q]=i.createFramebuffer()}else Y.__webglFramebuffer[re]=i.createFramebuffer()}else{if(R.mipmaps.length>0){Y.__webglFramebuffer=[];for(let re=0;re<R.mipmaps.length;re++)Y.__webglFramebuffer[re]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Le)for(let re=0,Q=ce.length;re<Q;re++){let Oe=n.get(ce[re]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Ae(D)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let re=0;re<ce.length;re++){let Q=ce[re];Y.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[re]);let Oe=r.convert(Q.format,Q.colorSpace),Ye=r.convert(Q.type),O=y(Q.internalFormat,Oe,Ye,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),pe=Bt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,O,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Y.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(Y.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),m(i.TEXTURE_CUBE_MAP,R);for(let re=0;re<6;re++)if(R.mipmaps.length>0)for(let Q=0;Q<R.mipmaps.length;Q++)ke(Y.__webglFramebuffer[re][Q],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Q);else ke(Y.__webglFramebuffer[re],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);w(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let re=0,Q=ce.length;re<Q;re++){let Oe=ce[re],Ye=n.get(Oe),O=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(O=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Ye.__webglTexture),m(O,Oe),ke(Y.__webglFramebuffer,D,Oe,i.COLOR_ATTACHMENT0+re,O,0),w(Oe)&&M(O)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(re=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,oe.__webglTexture),m(re,R),R.mipmaps.length>0)for(let Q=0;Q<R.mipmaps.length;Q++)ke(Y.__webglFramebuffer[Q],D,R,i.COLOR_ATTACHMENT0,re,Q);else ke(Y.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,re,0);w(R)?M(re):R.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&et(D)}function W(D){let R=D.textures;for(let Y=0,oe=R.length;Y<oe;Y++){let ce=R[Y];if(w(ce)&&ce.mipmapsAutoUpdate===!0){let Re=b(D),Le=n.get(ce).__webglTexture;t.bindTexture(Re,Le),M(Re),t.unbindTexture()}}}let Yt=[];function gt(D){if(D.samples>0){if(Ae(D)===!1){let R=D.textures,Y=D.width,oe=D.height,ce=i.COLOR_BUFFER_BIT,Re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(D),re=R.length>1;if(re)for(let Oe=0;Oe<R.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Oe=0;Oe<R.length;Oe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Oe]);let Ye=n.get(R[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ye,0)}i.blitFramebuffer(0,0,Y,oe,0,0,Y,oe,ce,i.NEAREST),l===!0&&(Yt.length=0,Yt.push(i.COLOR_ATTACHMENT0+Oe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Yt.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Oe=0;Oe<R.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Oe]);let Ye=n.get(R[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,Ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Bt(D){return Math.min(s.maxSamples,D.samples)}function Ae(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function $t(D){let R=o.render.frame;f.get(D)!==R&&(f.set(D,R),D.update())}function rt(D,R){let Y=D.colorSpace,oe=D.format,ce=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==Vr&&Y!==$s&&(an.getTransfer(Y)===Mn?(oe!==yi||ce!==Vi)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",Y)),R}function ut(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=q,this.getTextureUnits=ne,this.setTextureUnits=he,this.setTexture2D=_e,this.setTexture2DArray=Ee,this.setTexture3D=Ue,this.setTextureCube=ee,this.rebindTextures=Ut,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=Ae,this.dispose=P}function X1(i,e){function t(n,s=$s){let r,o=an.getTransfer(s);if(n===Vi)return i.UNSIGNED_BYTE;if(n===Kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Md)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_d)return i.BYTE;if(n===vd)return i.SHORT;if(n===ta)return i.UNSIGNED_SHORT;if(n===Jc)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===Gi)return i.FLOAT;if(n===ls)return i.HALF_FLOAT;if(n===Sd)return i.ALPHA;if(n===bd)return i.RGB;if(n===yi)return i.RGBA;if(n===Ms)return i.DEPTH_COMPONENT;if(n===Rs)return i.DEPTH_STENCIL;if(n===jc)return i.RED;if(n===eu)return i.RED_INTEGER;if(n===pr)return i.RG;if(n===tu)return i.RG_INTEGER;if(n===nu)return i.RGBA_INTEGER;if(n===Ja||n===Ka||n===Qa||n===ja)if(o===Mn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===iu||n===su||n===ru||n===ou)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===iu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===su)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ru)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ou)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===au||n===lu||n===cu||n===uu||n===hu||n===el||n===du)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===au||n===lu)return o===Mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cu)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uu)return r.COMPRESSED_R11_EAC;if(n===hu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===el)return r.COMPRESSED_RG11_EAC;if(n===du)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fu||n===pu||n===mu||n===gu||n===xu||n===_u||n===vu||n===yu||n===Mu||n===Su||n===bu||n===wu||n===Eu||n===Tu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fu)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pu)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mu)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gu)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xu)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_u)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vu)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yu)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mu)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Su)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bu)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wu)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eu)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tu)return o===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Au||n===Ru||n===Cu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Au)return o===Mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ru)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Iu||n===Pu||n===tl||n===Lu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Iu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y1=`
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

}`,Jd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vn({vertexShader:q1,fragmentShader:Y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kd=class extends Ss{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,g=null,d=null,x=null,_=null,S=typeof XRWebGLBinding<"u",h=new Jd,u={},v=t.getContextAttributes(),w=null,M=null,b=[],y=[],p=new cn,E=null,A=null,I=new ai;I.viewport=new An;let N=new ai;N.viewport=new An;let G=[I,N],L=new Wc,F=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let _e=b[J];return _e===void 0&&(_e=new Zo,b[J]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(J){let _e=b[J];return _e===void 0&&(_e=new Zo,b[J]=_e),_e.getGripSpace()},this.getHand=function(J){let _e=b[J];return _e===void 0&&(_e=new Zo,b[J]=_e),_e.getHandSpace()};function V(J){let _e=y.indexOf(J.inputSource);if(_e===-1)return;let Ee=b[_e];Ee!==void 0&&(Ee.update(J.inputSource,J.frame,c||o),Ee.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let J=0;J<b.length;J++){let _e=y[J];_e!==null&&(y[J]=null,b[J].disconnect(_e))}F=null,P=null,h.reset();for(let J in u)delete u[J];if(e.setRenderTarget(w),x=null,d=null,g=null,s=null,M=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(p.width,p.height,!1),A!==null){let J=A.camera;J.fov=A.fov,J.zoom=A.zoom,J.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:x},this.getBinding=function(){return g===null&&S&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ue=null,ee=null;v.depth&&(ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Rs:Ms,Ue=v.stencil?Zr:as);let Se={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};g=this.getBinding(),d=g.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new vi(d.textureWidth,d.textureHeight,{format:yi,type:Vi,depthTexture:new qs(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),M=new vi(x.framebufferWidth,x.framebufferHeight,{format:yi,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function X(J){for(let _e=0;_e<J.removed.length;_e++){let Ee=J.removed[_e],Ue=y.indexOf(Ee);Ue>=0&&(y[Ue]=null,b[Ue].disconnect(Ee))}for(let _e=0;_e<J.added.length;_e++){let Ee=J.added[_e],Ue=y.indexOf(Ee);if(Ue===-1){for(let Se=0;Se<b.length;Se++)if(Se>=y.length){y.push(Ee),Ue=Se;break}else if(y[Se]===null){y[Se]=Ee,Ue=Se;break}if(Ue===-1)break}let ee=b[Ue];ee&&ee.connect(Ee)}}function B(J,_e){_e===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(_e.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let _e=J.near,Ee=J.far;h.texture!==null&&(h.depthNear>0&&(_e=h.depthNear),h.depthFar>0&&(Ee=h.depthFar)),L.near=N.near=I.near=_e,L.far=N.far=I.far=Ee,(F!==L.near||P!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,P=L.far),L.layers.mask=J.layers.mask|6,I.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Ue=J.parent,ee=L.cameras;B(L,Ue);for(let Se=0;Se<ee.length;Se++)B(ee[Se],Ue);L.projectionMatrix.copy(I.projectionMatrix),L.projectionMatrixInverse.copy(I.projectionMatrixInverse),A===null&&J.isPerspectiveCamera&&(A={camera:J,fov:J.fov,zoom:J.zoom}),q(J,L,Ue)};function q(J,_e,Ee){Ee===null?J.matrix.copy(_e.matrixWorld):(J.matrix.copy(Ee.matrixWorld),J.matrix.invert(),J.matrix.multiply(_e.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(_e.projectionMatrix),J.projectionMatrixInverse.copy(_e.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=bc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&x===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=J)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(L)},this.getCameraTexture=function(J){return u[J]};let ne=null;function he(J,_e){if(f=_e.getViewerPose(c||o),_=_e,f!==null){let Ee=f.views;x!==null&&(e.setRenderTargetFramebuffer(M,x.framebuffer),e.setRenderTarget(M));let Ue=!1;Ee.length!==L.cameras.length&&(L.cameras.length=0,Ue=!0);for(let ae=0;ae<Ee.length;ae++){let m=Ee[ae],Je=null;if(x!==null)Je=x.getViewport(m);else{let Nt=g.getViewSubImage(d,m);Je=Nt.viewport,ae===0&&(e.setRenderTargetTextures(M,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(M))}let $e=G[ae];$e===void 0&&($e=new ai,$e.layers.enable(ae),$e.viewport=new An,G[ae]=$e),$e.matrix.fromArray(m.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(m.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(Je.x,Je.y,Je.width,Je.height),ae===0&&(L.matrix.copy($e.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ue===!0&&L.cameras.push($e)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){g=n.getBinding();let ae=g.getDepthInformation(Ee[0]);ae&&ae.isValid&&ae.texture&&h.init(ae,s.renderState)}if(ee&&ee.includes("camera-access")&&S){e.state.unbindTexture(),g=n.getBinding();for(let ae=0;ae<Ee.length;ae++){let m=Ee[ae].camera;if(m){let Je=u[m];Je||(Je=new ka,u[m]=Je);let $e=g.getCameraImage(m);Je.sourceTexture=$e}}}}for(let Ee=0;Ee<b.length;Ee++){let Ue=y[Ee],ee=b[Ee];Ue!==null&&ee!==void 0&&ee.update(Ue,_e,c||o)}ne&&ne(J,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),_=null}let Te=new H0;Te.setAnimationLoop(he),this.setAnimationLoop=function(J){ne=J},this.dispose=function(){}}},$1=new hn,K0=new Xt;K0.set(-1,0,0,0,1,0,0,0,1);function Z1(i,e){function t(h,u){h.matrixAutoUpdate===!0&&h.updateMatrix(),u.value.copy(h.matrix)}function n(h,u){u.color.getRGB(h.fogColor.value,Ld(i)),u.isFog?(h.fogNear.value=u.near,h.fogFar.value=u.far):u.isFogExp2&&(h.fogDensity.value=u.density)}function s(h,u,v,w,M){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(h,u):u.isMeshLambertMaterial?(r(h,u),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(h,u),g(h,u)):u.isMeshPhongMaterial?(r(h,u),f(h,u),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(h,u),d(h,u),u.isMeshPhysicalMaterial&&x(h,u,M)):u.isMeshMatcapMaterial?(r(h,u),_(h,u)):u.isMeshDepthMaterial?r(h,u):u.isMeshDistanceMaterial?(r(h,u),S(h,u)):u.isMeshNormalMaterial?r(h,u):u.isLineBasicMaterial?(o(h,u),u.isLineDashedMaterial&&a(h,u)):u.isPointsMaterial?l(h,u,v,w):u.isSpriteMaterial?c(h,u):u.isShadowMaterial?(h.color.value.copy(u.color),h.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(h,u){h.opacity.value=u.opacity,u.color&&h.diffuse.value.copy(u.color),u.emissive&&h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.bumpMap&&(h.bumpMap.value=u.bumpMap,t(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===li&&(h.bumpScale.value*=-1)),u.normalMap&&(h.normalMap.value=u.normalMap,t(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===li&&h.normalScale.value.negate()),u.displacementMap&&(h.displacementMap.value=u.displacementMap,t(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias),u.emissiveMap&&(h.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,h.emissiveMapTransform)),u.specularMap&&(h.specularMap.value=u.specularMap,t(u.specularMap,h.specularMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest);let v=e.get(u),w=v.envMap,M=v.envMapRotation;w&&(h.envMap.value=w,h.envMapRotation.value.setFromMatrix4($1.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(K0),h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio),u.lightMap&&(h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,h.lightMapTransform)),u.aoMap&&(h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,h.aoMapTransform))}function o(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform))}function a(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function l(h,u,v,w){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*v,h.scale.value=w*.5,u.map&&(h.map.value=u.map,t(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function c(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function f(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)}function g(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)}function d(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)}function x(h,u,v){h.ior.value=u.ior,u.diffuseRoughness>0&&(h.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===li&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.retroreflectivity>0&&(h.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,h.specularIntensityMapTransform))}function _(h,u){u.matcap&&(h.matcap.value=u.matcap)}function S(h,u){let v=e.get(u).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J1(i,e,t,n){let s={},r={};function o(v,w){let M=w.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,w){let M=s[v.id];M===void 0&&(_(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",h));let b=w.program;n.updateUBOMapping(v,b);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let w=i.createBuffer(),M=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,p=M.length;y<p;y++){let E=M[y];if(Array.isArray(E))for(let A=0,I=E.length;A<I;A++)f(E[A],y,A,b);else f(E,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,w,M,b){if(d(v,w,M,b)===!0){let y=v.__offset,p=v.value;if(Array.isArray(p)){let E=0;for(let A=0;A<p.length;A++){let I=p[A],N=S(I,!0);g(I,v.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else g(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function g(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function d(v,w,M,b){let y=v.value,p=w+"_"+M;if(Array.isArray(y)){b[p]===void 0&&(b[p]=[]);let E=b[p],A=!1;for(let I=0;I<y.length;I++)x(y[I],E,I)===!0&&(A=!0);return A}return x(y,b,p)}function x(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let b=w[M];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function _(v){let w=v.uniforms,M=0,b=16;for(let p=0,E=w.length;p<E;p++){let A=Array.isArray(w[p])?w[p]:[w[p]];for(let I=0,N=A.length;I<N;I++){let G=A[I],L=Array.isArray(G.value)?G.value:[G.value],F=Array.isArray(w[p])||Array.isArray(G.value),P=M;for(let U=0,X=L.length;U<X;U++){let B=L[U],q=S(B,F),ne=M%b,he=ne%q.boundary,Te=ne+he;M+=he,Te!==0&&b-Te<q.storage&&(M+=b-Te),U===0&&(P=M),M+=q.storage}let V=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new V((M-P)/Float32Array.BYTES_PER_ELEMENT),G.__offset=P}}let y=M%b;return y>0&&(M+=b-y),v.__size=M,v.__cache={},this}function S(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function h(v){let w=v.target;w.removeEventListener("dispose",h),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:u}}var K1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cs=null;function Q1(){return Cs===null&&(Cs=new os(K1,16,16,pr,ls),Cs.name="DFG_LUT",Cs.minFilter=zn,Cs.magFilter=zn,Cs.wrapS=vs,Cs.wrapT=vs,Cs.generateMipmaps=!1,Cs.needsUpdate=!0),Cs}var ku=class{constructor(e={}){let{canvas:t=d0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:d=!1,outputBufferType:x=Vi}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let S=x,h=new Set([nu,tu,eu]),u=new Set([Vi,as,ta,Zr,Kc,Qc]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,p=[],E=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,G=null,L=null,F=null,P=null;this._outputColorSpace=ki;let V=0,U=0,X=null,B=-1,q=null,ne=new An,he=new An,Te=null,J=new pn(0),_e=0,Ee=t.width,Ue=t.height,ee=1,Se=null,me=null,ae=new An(0,0,Ee,Ue),m=new An(0,0,Ee,Ue),Je=!1,$e=new qr,Nt=new Cc,yt=!1,Vt=!1,ke=new hn,xe=new ie,Pe=new An,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function ct(){return X===null?ee:1}let W=n;function Yt(C,H){return t.getContext(C,H)}let gt,Bt,Ae,$t,rt,ut,D,R,Y,oe,ce,Re,Le,re,Q,Oe,Ye,O,pe,De,ze,We,He;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",St,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),W===null){let H="webgl2";if(W=Yt(H,C),W===null)throw Yt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(C){throw t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),Ht("WebGLRenderer: "+C.message),C}function ft(){gt=new cy(W),gt.init(),ze=new X1(W,gt),Bt=new Qv(W,gt,e,ze),Ae=new G1(W,gt),Bt.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),L=W.createFramebuffer(),F=W.createFramebuffer(),P=W.createFramebuffer(),$t=new dy(W),rt=new C1,ut=new W1(W,gt,Ae,rt,Bt,ze,$t),D=new ly(I),R=new hx(W),We=new Jv(W,R),Y=new uy(W,R,$t,We),oe=new py(W,Y,R,We,$t),O=new fy(W,Bt,ut),Q=new jv(rt),ce=new R1(I,D,gt,Bt,We,Q),Re=new Z1(I,rt),Le=new P1,re=new O1(gt),Ye=new Zv(I,D,Ae,oe,_,l),Oe=new V1(I,oe,Bt),He=new J1(W,$t,Bt,Ae),pe=new Kv(W,gt,$t),De=new hy(W,gt,$t),$t.programs=ce.programs,I.capabilities=Bt,I.extensions=gt,I.properties=rt,I.renderLists=Le,I.shadowMap=Oe,I.state=Ae,I.info=$t}S!==Vi&&(A=new gy(S,t.width,t.height,a,s,r));let ge=new Kd(I,W);this.xr=ge,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=gt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=gt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(C){C===void 0||C===ee||(ee=C,this.setSize(Ee,Ue,!1))},this.getSize=function(C){return C.set(Ee,Ue)},this.setSize=function(C,H,te=!0){if(ge.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=C,Ue=H,t.width=Math.floor(C*ee),t.height=Math.floor(H*ee),te===!0&&(t.style.width=C+"px",t.style.height=H+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(Ee*ee,Ue*ee).floor()},this.setDrawingBufferSize=function(C,H,te){Ee=C,Ue=H,ee=te,t.width=Math.floor(C*te),t.height=Math.floor(H*te),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(S===Vi){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ne)},this.getViewport=function(C){return C.copy(ae)},this.setViewport=function(C,H,te,$){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,H,te,$),Ae.viewport(ne.copy(ae).multiplyScalar(ct()).round())},this.getScissor=function(C){return C.copy(m)},this.setScissor=function(C,H,te,$){C.isVector4?m.set(C.x,C.y,C.z,C.w):m.set(C,H,te,$),Ae.scissor(he.copy(m).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(C){Ae.setScissorTest(Je=C)},this.setOpaqueSort=function(C){Se=C},this.setTransparentSort=function(C){me=C},this.getClearColor=function(C){return C.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,te=!0){let $=0;if(C){let K=!1;if(X!==null){let Fe=X.texture.format;K=h.has(Fe)}if(K){let Fe=X.texture.type,Ce=u.has(Fe),Be=Ye.getClearColor(),qe=Ye.getClearAlpha(),mt=Be.r,bt=Be.g,Ft=Be.b;Ce?(v[0]=mt,v[1]=bt,v[2]=Ft,v[3]=qe,W.clearBufferuiv(W.COLOR,0,v)):(w[0]=mt,w[1]=bt,w[2]=Ft,w[3]=qe,W.clearBufferiv(W.COLOR,0,w))}else $|=W.COLOR_BUFFER_BIT}H&&($|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&($|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&W.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),G=C},this.dispose=function(){t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),A!==null&&A.dispose(),Ye.dispose(),Le.dispose(),re.dispose(),ut.dispose(),rt.dispose(),D.dispose(),oe.dispose(),Y.dispose(),We.dispose(),He.dispose(),ce.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",ht),ge.removeEventListener("sessionend",Rt),Ve.stop()};function St(C){C.preventDefault(),Id("WebGLRenderer: Context Lost."),N=!0}function Qe(){Id("WebGLRenderer: Context Restored."),N=!1;let C=$t.autoReset,H=Oe.enabled,te=Oe.autoUpdate,$=Oe.needsUpdate,K=Oe.type;ft(),$t.autoReset=C,Oe.enabled=H,Oe.autoUpdate=te,Oe.needsUpdate=$,Oe.type=K}function Xe(C){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function z(C){let H=C.target;H.removeEventListener("dispose",z),ve(H)}function ve(C){se(C),rt.remove(C)}function se(C){let H=rt.get(C).programs;H!==void 0&&(H.forEach(function(te){ce.releaseProgram(te)}),(C.isShaderMaterial||C.isNodeMaterial)&&ce.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,te,$,K,Fe){H===null&&(H=et);let Ce=K.isMesh&&K.matrixWorld.determinantAffine()<0,Be=xt(C,H,te,$,K);Ae.setMaterial($,Ce);let qe=te.index,mt=1;if($.wireframe===!0){if(qe=Y.getWireframeAttribute(te),qe===void 0)return;mt=2}let bt=te.drawRange,Ft=te.attributes.position,ot=bt.start*mt,Zt=(bt.start+bt.count)*mt;Fe!==null&&(ot=Math.max(ot,Fe.start*mt),Zt=Math.min(Zt,(Fe.start+Fe.count)*mt)),qe!==null?(ot=Math.max(ot,0),Zt=Math.min(Zt,qe.count)):Ft!=null&&(ot=Math.max(ot,0),Zt=Math.min(Zt,Ft.count));let _n=Zt-ot;if(_n<0||_n===1/0)return;We.setup(K,$,Be,te,qe);let en,rn=pe;if(qe!==null&&(en=R.get(qe),rn=De,rn.setIndex(en)),K.isMesh)$.wireframe===!0?(Ae.setLineWidth($.wireframeLinewidth*ct()),rn.setMode(W.LINES)):rn.setMode(W.TRIANGLES);else if(K.isLine){let wt=$.linewidth;wt===void 0&&(wt=1),Ae.setLineWidth(wt*ct()),K.isLineSegments?rn.setMode(W.LINES):K.isLineLoop?rn.setMode(W.LINE_LOOP):rn.setMode(W.LINE_STRIP)}else K.isPoints?rn.setMode(W.POINTS):K.isSprite&&rn.setMode(W.TRIANGLES);if(K.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))rn.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let wt=K._multiDrawStarts,we=K._multiDrawCounts,Jt=K._multiDrawCount,sn=qe?R.get(qe).bytesPerElement:1,fs=rt.get($).currentProgram.getUniforms();for(let Lt=0;Lt<Jt;Lt++)fs.setValue(W,"_gl_DrawID",Lt),rn.render(wt[Lt]/sn,we[Lt])}else if(K.isInstancedMesh)rn.renderInstances(ot,_n,K.count);else if(te.isInstancedBufferGeometry){let wt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,we=Math.min(te.instanceCount,wt);rn.renderInstances(ot,_n,we)}else rn.render(ot,_n)};function Ie(C,H,te,$){G!==null&&C.isNodeMaterial&&G.setObject($,C),yt===!0&&Q.setState(C,te,!1),C.transparent===!0&&C.side===Es&&C.forceSinglePass===!1?(C.side=li,C.needsUpdate=!0,lt(C,H,$),C.side=dr,C.needsUpdate=!0,lt(C,H,$),C.side=Es):lt(C,H,$)}this.compile=function(C,H,te=null){te===null&&(te=C),G!==null&&G.renderStart(C,H,te),y=re.get(te),y.init(H),E.push(y),te.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),C!==te&&C.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights(),G!==null&&G.updateLights(y.state.lightsArray),Vt=this.localClippingEnabled,yt=Q.init(this.clippingPlanes,Vt),yt===!0&&Q.setGlobalState(this.clippingPlanes,H),G!==null&&Oe.render(y.state.shadowsArray,te,H);let $=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Fe=K.material;if(Fe)if(Array.isArray(Fe))for(let Ce=0;Ce<Fe.length;Ce++){let Be=Fe[Ce];Ie(Be,te,H,K),$.add(Be)}else Ie(Fe,te,H,K),$.add(Fe)}),y=E.pop(),G!==null&&G.renderEnd(),$},this.compileAsync=function(C,H,te=null){let $=this.compile(C,H,te);return new Promise(K=>{function Fe(){if($.forEach(function(Ce){let qe=rt.get(Ce).currentProgram;(qe===void 0||qe.isReady())&&$.delete(Ce)}),$.size===0){K(C);return}setTimeout(Fe,10)}gt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Ke=null;function st(C){Ke&&Ke(C)}function ht(){Ve.stop()}function Rt(){Ve.start()}let Ve=new H0;Ve.setAnimationLoop(st),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(C){Ke=C,ge.setAnimationLoop(C),C===null?Ve.stop():Ve.start()},ge.addEventListener("sessionstart",ht),ge.addEventListener("sessionend",Rt),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(C,H);let te=ge.enabled===!0&&ge.isPresenting===!0,$=A!==null&&(X===null||te)&&A.begin(I,X);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(H),H=ge.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,H,X),y=re.get(C,E.length),y.init(H),y.state.textureUnits=ut.getTextureUnits(),E.push(y),ke.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Nt.setFromArrayCamera(H):$e.setFromProjectionMatrix(ke,Ki,H.reversedDepth),Vt=this.localClippingEnabled,yt=Q.init(this.clippingPlanes,Vt),b=Le.get(C,p.length),b.init(),p.push(b),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Ce=I.xr.getDepthSensingMesh();Ce!==null&&k(Ce,H,-1/0,I.sortObjects)}k(C,H,0,I.sortObjects),b.finish(),G!==null&&G.updateLights(y.state.lightsArray),I.sortObjects===!0&&b.sort(Se,me),Ut=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Ut&&Ye.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),yt===!0&&Q.beginShadows();let K=y.state.shadowsArray;if(Oe.render(K,C,H),yt===!0&&Q.endShadows(),($&&A.hasRenderPass())===!1){let Ce=b.opaque,Be=b.transmissive;if(y.setupLights(),H.isArrayCamera){let qe=H.cameras;if(Be.length>0)for(let mt=0,bt=qe.length;mt<bt;mt++){let Ft=qe[mt];ue(Ce,Be,C,Ft)}Ut&&Ye.render(C);for(let mt=0,bt=qe.length;mt<bt;mt++){let Ft=qe[mt];le(b,C,Ft,Ft.viewport)}}else Be.length>0&&ue(Ce,Be,C,H),Ut&&Ye.render(C),le(b,C,H)}X!==null&&U===0&&(ut.updateMultisampleRenderTarget(X),ut.updateRenderTargetMipmap(X)),$&&A.end(I),C.isScene===!0&&C.onAfterRender(I,C,H),We.resetDefaultState(),B=-1,q=null,E.pop(),E.length>0?(y=E[E.length-1],ut.setTextureUnits(y.state.textureUnits),yt===!0&&Q.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,p.pop(),p.length>0?b=p[p.length-1]:b=null,G!==null&&G.renderEnd()};function k(C,H,te,$){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){let Ce=H.isArrayCamera?Nt:$e;if(!C.frustumCulled||C.intersectsFrustum(Ce)){$&&Pe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ke);let Be=oe.update(C),qe=C.material;qe.visible&&b.push(C,Be,qe,te,Pe.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let Ce=H.isArrayCamera?Nt:$e;if(!C.frustumCulled||C.intersectsFrustum(Ce)){let Be=oe.update(C),qe=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Pe.copy(C.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Pe.copy(Be.boundingSphere.center)),Pe.applyMatrix4(C.matrixWorld).applyMatrix4(ke)),Array.isArray(qe)){let mt=Be.groups;for(let bt=0,Ft=mt.length;bt<Ft;bt++){let ot=mt[bt],Zt=qe[ot.materialIndex];Zt&&Zt.visible&&b.push(C,Be,Zt,te,Pe.z,ot,H)}}else qe.visible&&b.push(C,Be,qe,te,Pe.z,null,H)}}}let Fe=C.children;for(let Ce=0,Be=Fe.length;Ce<Be;Ce++)k(Fe[Ce],H,te,$)}function le(C,H,te,$){let{opaque:K,transmissive:Fe,transparent:Ce}=C;y.setupLightsView(te),yt===!0&&Q.setGlobalState(I.clippingPlanes,te),$&&Ae.viewport(ne.copy($)),K.length>0&&ye(K,H,te),Fe.length>0&&ye(Fe,H,te),Ce.length>0&&ye(Ce,H,te),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function ue(C,H,te,$){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[$.id]===void 0){let ot=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[$.id]=new vi(1,1,{generateMipmaps:!0,type:ot?ls:Vi,minFilter:As,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:an.workingColorSpace})}let Fe=y.state.transmissionRenderTarget[$.id],Ce=$.viewport||ne;Fe.setSize(Ce.z*I.transmissionResolutionScale,Ce.w*I.transmissionResolutionScale);let Be=I.getRenderTarget(),qe=I.getActiveCubeFace(),mt=I.getActiveMipmapLevel();I.setRenderTarget(Fe),I.getClearColor(J),_e=I.getClearAlpha(),_e<1&&I.setClearColor(16777215,.5),I.clear(),Ut&&Ye.render(te);let bt=I.toneMapping;I.toneMapping=Ts;let Ft=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),y.setupLightsView($),yt===!0&&Q.setGlobalState(I.clippingPlanes,$),ye(C,te,$),ut.updateMultisampleRenderTarget(Fe),ut.updateRenderTargetMipmap(Fe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Zt=0,_n=H.length;Zt<_n;Zt++){let en=H[Zt],{object:rn,geometry:wt,material:we,group:Jt}=en;if(we.side===Es&&rn.layers.test($.layers)){let sn=we.side;we.side=li,we.needsUpdate=!0,Ge(rn,te,$,wt,we,Jt),we.side=sn,we.needsUpdate=!0,ot=!0}}ot===!0&&(ut.updateMultisampleRenderTarget(Fe),ut.updateRenderTargetMipmap(Fe))}I.setRenderTarget(Be,qe,mt),I.setClearColor(J,_e),Ft!==void 0&&($.viewport=Ft),I.toneMapping=bt}function ye(C,H,te){let $=H.isScene===!0?H.overrideMaterial:null;for(let K=0,Fe=C.length;K<Fe;K++){let Ce=C[K],{object:Be,geometry:qe,group:mt}=Ce,bt=Ce.material;bt.allowOverride===!0&&$!==null&&(bt=$),Be.layers.test(te.layers)&&Ge(Be,H,te,qe,bt,mt)}}function Ge(C,H,te,$,K,Fe){G!==null&&K.isNodeMaterial&&G.setObject(C,K),C.onBeforeRender(I,H,te,$,K,Fe),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(I,H,te,$,C,Fe),K.transparent===!0&&K.side===Es&&K.forceSinglePass===!1?(K.side=li,K.needsUpdate=!0,I.renderBufferDirect(te,H,$,K,C,Fe),K.side=dr,K.needsUpdate=!0,I.renderBufferDirect(te,H,$,K,C,Fe),K.side=Es):I.renderBufferDirect(te,H,$,K,C,Fe),C.onAfterRender(I,H,te,$,K,Fe)}function Ze(C){let H=0;for(let te of C)te.texture!==null&&H++;return H}function lt(C,H,te){H.isScene!==!0&&(H=et);let $=rt.get(C),K=y.state.lights,Fe=y.state.shadowsArray,Ce=K.state.version,Be=ce.getParameters(C,K.state,Fe,H,te,y.state.lightProbeGridArray),qe=ce.getProgramCacheKey(Be),mt=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;let bt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=D.get(C.envMap||$.environment,bt),$.envMapRotation=$.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,mt===void 0&&(C.addEventListener("dispose",z),mt=new Map,$.programs=mt,$.programVariants=new Map);let Ft=mt.get(qe);if(Ft!==void 0){if($.currentProgram===Ft&&$.lightsStateVersion===Ce)return be(C,Be),Ft}else Be.uniforms=ce.getUniforms(C),G!==null&&C.isNodeMaterial&&G.build(C,te,Be),C.onBeforeCompile(Be,I),Ft=ce.acquireProgram(Be,qe),mt.set(qe,Ft),$.uniforms=Be.uniforms;let ot=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ot.clippingPlanes=Q.uniform),be(C,Be),$.needsLights=At(C),$.lightsStateVersion=Ce,$.needsLights&&(ot.ambientLightColor.value=K.state.ambient,ot.sunLights.value=K.state.sun,ot.sunLightShadows.value=K.state.sunShadow,ot.directionalLights.value=K.state.directional,ot.directionalLightShadows.value=K.state.directionalShadow,ot.spotLights.value=K.state.spot,ot.spotLightShadows.value=K.state.spotShadow,ot.rectAreaLights.value=K.state.rectArea,ot.ltc_1.value=K.state.rectAreaLTC1,ot.ltc_2.value=K.state.rectAreaLTC2,ot.pointLights.value=K.state.point,ot.pointLightShadows.value=K.state.pointShadow,ot.hemisphereLights.value=K.state.hemi,ot.sunShadowMatrix.value=K.state.sunShadowMatrix,ot.sunShadowCascade.value=K.state.sunShadowCascade,ot.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ot.spotLightMatrix.value=K.state.spotLightMatrix,ot.spotLightMap.value=K.state.spotLightMap,ot.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=Ze(y.state.lightProbeGridArray),$.currentProgram=Ft,$.uniformsList=null,Ft}function Ct(C,H,te,$,K){let Fe=rt.get(C),Ce=Fe.currentProgram.id+","+$+","+K,Be=Fe.programVariants.get(Ce);return Be===void 0?(Be=lt(C,H,te),Fe.programVariants.set(Ce,Be)):(Fe.currentProgram=Be,Fe.uniformsList=null,Fe.outputColorSpace=$,Fe.toneMapping=K),Be}function fe(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=na.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function be(C,H){let te=rt.get(C);te.outputColorSpace=H.outputColorSpace,te.batching=H.batching,te.batchingColor=H.batchingColor,te.instancing=H.instancing,te.instancingColor=H.instancingColor,te.instancingMorph=H.instancingMorph,te.skinning=H.skinning,te.morphTargets=H.morphTargets,te.morphNormals=H.morphNormals,te.morphColors=H.morphColors,te.morphTargetsCount=H.morphTargetsCount,te.numClippingPlanes=H.numClippingPlanes,te.numIntersection=H.numClipIntersection,te.vertexAlphas=H.vertexAlphas,te.vertexTangents=H.vertexTangents,te.toneMapping=H.toneMapping}function xt(C,H,te,$,K){H.isScene!==!0&&(H=et),ut.resetTextureUnits();let Fe=H.fog,Ce=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,Be=X===null?I.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:an.workingColorSpace,qe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,mt=D.get($.envMap||Ce,qe),bt=$.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ft=!!te.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ot=!!te.morphAttributes.position,Zt=!!te.morphAttributes.normal,_n=!!te.morphAttributes.color,en=Ts;$.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(en=I.toneMapping);let rn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,wt=rn!==void 0?rn.length:0,we=rt.get($),Jt=y.state.lights;if(yt===!0&&(Vt===!0||C!==q)){let dn=C===q&&$.id===B;Q.setState($,C,dn)}let sn=!1,fs=!1;$.version===we.__version?we.needsLights&&we.lightsStateVersion!==Jt.state.version||K.isBatchedMesh&&we.batching===!1||!K.isBatchedMesh&&we.batching===!0||K.isBatchedMesh&&we.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&we.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&we.instancing===!1||!K.isInstancedMesh&&we.instancing===!0||K.isSkinnedMesh&&we.skinning===!1||!K.isSkinnedMesh&&we.skinning===!0||K.isInstancedMesh&&we.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&we.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&we.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&we.instancingMorph===!1&&K.morphTexture!==null||we.envMap!==mt||$.fog===!0&&we.fog!==Fe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Q.numPlanes||we.numIntersection!==Q.numIntersection)||we.vertexAlphas!==bt||we.vertexTangents!==Ft||we.morphTargets!==ot||we.morphNormals!==Zt||we.morphColors!==_n||we.morphTargetsCount!==wt||we.numLightProbeGrids!==Ze(y.state.lightProbeGridArray)?sn=!0:(we.outputColorSpace!==Be||we.toneMapping!==en)&&(fs=!0):(sn=!0,we.__version=$.version);let Lt=we.currentProgram;(sn===!0||fs===!0)&&(Lt=fs===!0?Ct($,H,K,Be,en):lt($,H,K),G&&$.isNodeMaterial&&G.onUpdateProgram($,Lt,we));let So=!1,ps=!1,ms=!1,un=Lt.getUniforms(),Rn=we.uniforms;if(Ae.useProgram(Lt.program)&&(So=!0,ps=!0,ms=!0),$.id!==B&&(B=$.id,ps=!0),So||q!==C){Ae.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),un.setValue(W,"projectionMatrix",C.projectionMatrix),un.setValue(W,"viewMatrix",C.matrixWorldInverse);let on=un.map.cameraPosition;on!==void 0&&on.setValue(W,xe.setFromMatrixPosition(C.matrixWorld)),Bt.logarithmicDepthBuffer&&un.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&un.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),q!==C&&(q=C,ps=!0,ms=!0)}if(we.needsLights&&(Jt.state.sunShadowMap.length>0&&un.setValue(W,"sunShadowMap",Jt.state.sunShadowMap,ut),Jt.state.directionalShadowMap.length>0&&un.setValue(W,"directionalShadowMap",Jt.state.directionalShadowMap,ut),Jt.state.spotShadowMap.length>0&&un.setValue(W,"spotShadowMap",Jt.state.spotShadowMap,ut),Jt.state.pointShadowMap.length>0&&un.setValue(W,"pointShadowMap",Jt.state.pointShadowMap,ut)),K.isSkinnedMesh){un.setOptional(W,K,"bindMatrix"),un.setOptional(W,K,"bindMatrixInverse");let dn=K.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),un.setValue(W,"boneTexture",dn.boneTexture,ut))}K.isBatchedMesh&&(un.setOptional(W,K,"batchingTexture"),un.setValue(W,"batchingTexture",K._matricesTexture,ut),un.setOptional(W,K,"batchingIdTexture"),un.setValue(W,"batchingIdTexture",K._indirectTexture,ut),un.setOptional(W,K,"batchingColorTexture"),K._colorsTexture!==null&&un.setValue(W,"batchingColorTexture",K._colorsTexture,ut));let Fi=te.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&O.update(K,te,Lt),(ps||we.receiveShadow!==K.receiveShadow)&&(we.receiveShadow=K.receiveShadow,un.setValue(W,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(Rn.envMapIntensity.value=H.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=Q1()),ps){if(un.setValue(W,"toneMappingExposure",I.toneMappingExposure),we.needsLights&&pt(Rn,ms),Fe&&$.fog===!0&&Re.refreshFogUniforms(Rn,Fe),Re.refreshMaterialUniforms(Rn,$,ee,Ue,y.state.transmissionRenderTarget[C.id]),we.needsLights&&we.numLightProbeGrids>0){let dn=M,on=0;for(let $i of y.state.lightProbeGridArray)$i.texture!==null&&(dn.textures[on]=$i.texture,dn.min[on]=$i.boundingBox.min,dn.max[on]=$i.boundingBox.max,dn.resolution[on]=$i.resolution,dn.intensity[on]=$i.intensity,on++);for(let $i in dn)dn[$i].length=on;Rn.probesSH.value=dn.textures,Rn.probesMin.value=dn.min,Rn.probesMax.value=dn.max,Rn.probesResolution.value=dn.resolution,Rn.probesIntensity.value=dn.intensity}na.upload(W,fe(we),Rn,ut)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(na.upload(W,fe(we),Rn,ut),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&un.setValue(W,"center",K.center),un.setValue(W,"modelViewMatrix",K.modelViewMatrix),un.setValue(W,"normalMatrix",K.normalMatrix),un.setValue(W,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let dn=$.uniformsGroups;for(let on=0,$i=dn.length;on<$i;on++){let ks=dn[on];He.update(ks,Lt),He.bind(ks,Lt)}}return Lt}function pt(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function At(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(C,H,te){let $=rt.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),rt.get(C.texture).__webglTexture=H,rt.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:te,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let te=rt.get(C);te.__webglFramebuffer=H,te.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,te=0){X=C,V=H,U=te;let $=null,K=!1,Fe=!1;if(C){let Be=rt.get(C);if(Be.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(W.FRAMEBUFFER,Be.__webglFramebuffer),ne.copy(C.viewport),he.copy(C.scissor),Te=C.scissorTest,Ae.viewport(ne),Ae.scissor(he),Ae.setScissorTest(Te),B=-1;return}else if(Be.__webglFramebuffer===void 0)ut.setupRenderTarget(C);else if(Be.__hasExternalTextures)ut.rebindTextures(C,rt.get(C.texture).__webglTexture,rt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let bt=C.depthTexture;if(Be.__boundDepthTexture!==bt){if(bt!==null&&rt.has(bt)&&(C.width!==bt.image.width||C.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(C)}}let qe=C.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Fe=!0);let mt=rt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(mt[H])?$=mt[H][te]:$=mt[H],K=!0):C.samples>0&&ut.useMultisampledRTT(C)===!1?$=rt.get(C).__webglMultisampledFramebuffer:Array.isArray(mt)?$=mt[te]:$=mt,ne.copy(C.viewport),he.copy(C.scissor),Te=C.scissorTest}else ne.copy(ae).multiplyScalar(ee).round(),he.copy(m).multiplyScalar(ee).round(),Te=Je;if(te!==0&&($=L),Ae.bindFramebuffer(W.FRAMEBUFFER,$)&&Ae.drawBuffers(C,$),Ae.viewport(ne),Ae.scissor(he),Ae.setScissorTest(Te),K){let Be=rt.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,Be.__webglTexture,te)}else if(Fe){let Be=H;for(let qe=0;qe<C.textures.length;qe++){let mt=rt.get(C.textures[qe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+qe,mt.__webglTexture,te,Be)}}else if(C!==null&&te!==0){let Be=rt.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Be.__webglTexture,te)}B=-1};function _t(C){let H=rt.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=Bt.textureFormatReadable(C.format),H.__typeReadable=Bt.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,te,$,K,Fe,Ce,Be=0){if(!(C&&C.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(qe=qe[Ce]),Array.isArray(qe)&&(qe=qe[0]),qe){let mt=Ae.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,qe);try{let bt=C.textures[Be],Ft=bt.format,ot=bt.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Be);let Zt=_t(bt);if(Zt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-$&&te>=0&&te<=C.height-K&&W.readPixels(H,te,$,K,ze.convert(Ft),ze.convert(ot),Fe)}finally{Ae.bindFramebuffer(W.READ_FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(C,H,te,$,K,Fe,Ce,Be=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(qe=qe[Ce]),Array.isArray(qe)&&(qe=qe[0]),qe)if(H>=0&&H<=C.width-$&&te>=0&&te<=C.height-K){let mt=Ae.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,qe);let bt=C.textures[Be],Ft=bt.format,ot=bt.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Be);let Zt=_t(bt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _n=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,_n),W.bufferData(W.PIXEL_PACK_BUFFER,Fe.byteLength,W.STREAM_READ),W.readPixels(H,te,$,K,ze.convert(Ft),ze.convert(ot),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(W.READ_FRAMEBUFFER,mt);let en=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await p0(W,en,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,_n),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Fe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(_n),W.deleteSync(en),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,te=0){let $=Math.pow(2,-te),K=Math.floor(C.image.width*$),Fe=Math.floor(C.image.height*$),Ce=H!==null?H.x:0,Be=H!==null?H.y:0;ut.setTexture2D(C,0),Ae.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,te,0,0,Ce,Be,K,Fe),Ae.unbindTexture()},this.copyTextureToTexture=function(C,H,te=null,$=null,K=0,Fe=0){let Ce,Be,qe,mt,bt,Ft,ot,Zt,_n,en=C.isCompressedTexture?C.mipmaps[Fe]:C.image;if(te!==null)Ce=te.max.x-te.min.x,Be=te.max.y-te.min.y,qe=te.isBox3?te.max.z-te.min.z:1,mt=te.min.x,bt=te.min.y,Ft=te.isBox3?te.min.z:0;else{let un=Math.pow(2,-K);Ce=Math.floor(C.width*un),Be=Math.floor(C.height*un),C.isDataArrayTexture?qe=en.depth:C.isData3DTexture?qe=Math.floor(en.depth*un):qe=1,mt=0,bt=0,Ft=0}$!==null?(ot=$.x,Zt=$.y,_n=$.z):(ot=0,Zt=0,_n=0);let rn=ze.convert(H.format),wt=ze.convert(H.type),we;H.isData3DTexture?(ut.setTexture3D(H,0),we=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ut.setTexture2DArray(H,0),we=W.TEXTURE_2D_ARRAY):(ut.setTexture2D(H,0),we=W.TEXTURE_2D),Ae.activeTexture(W.TEXTURE0),Ae.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),Ae.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ae.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);let Jt=Ae.getParameter(W.UNPACK_ROW_LENGTH),sn=Ae.getParameter(W.UNPACK_IMAGE_HEIGHT),fs=Ae.getParameter(W.UNPACK_SKIP_PIXELS),Lt=Ae.getParameter(W.UNPACK_SKIP_ROWS),So=Ae.getParameter(W.UNPACK_SKIP_IMAGES);Ae.pixelStorei(W.UNPACK_ROW_LENGTH,en.width),Ae.pixelStorei(W.UNPACK_IMAGE_HEIGHT,en.height),Ae.pixelStorei(W.UNPACK_SKIP_PIXELS,mt),Ae.pixelStorei(W.UNPACK_SKIP_ROWS,bt),Ae.pixelStorei(W.UNPACK_SKIP_IMAGES,Ft);let ps=C.isDataArrayTexture||C.isData3DTexture,ms=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let un=rt.get(C),Rn=rt.get(H),Fi=rt.get(un.__renderTarget),dn=rt.get(Rn.__renderTarget);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,Fi.__webglFramebuffer),Ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let on=0;on<qe;on++)ps&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,rt.get(C).__webglTexture,K,Ft+on),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,rt.get(H).__webglTexture,Fe,_n+on)),W.blitFramebuffer(mt,bt,mt+Ce,bt+Be,ot,Zt,ot+Ce,Zt+Be,W.DEPTH_BUFFER_BIT,W.NEAREST);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||rt.has(C)){let un=rt.get(C),Rn=rt.get(H);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,F),Ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,P);for(let Fi=0;Fi<qe;Fi++)ps?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,un.__webglTexture,K,Ft+Fi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,un.__webglTexture,K),ms?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Rn.__webglTexture,Fe,_n+Fi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Rn.__webglTexture,Fe),K!==0?W.blitFramebuffer(mt,bt,mt+Ce,bt+Be,ot,Zt,ot+Ce,Zt+Be,W.COLOR_BUFFER_BIT,W.NEAREST):ms?W.copyTexSubImage3D(we,Fe,ot,Zt,_n+Fi,mt,bt,Ce,Be):W.copyTexSubImage2D(we,Fe,ot,Zt,mt,bt,Ce,Be);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ms?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(we,Fe,ot,Zt,_n,Ce,Be,qe,rn,wt,en.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(we,Fe,ot,Zt,_n,en.width,en.height,qe,rn,en.data):W.texSubImage3D(we,Fe,ot,Zt,_n,Ce,Be,qe,rn,wt,en):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Fe,ot,Zt,Ce,Be,rn,wt,en.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Fe,ot,Zt,en.width,en.height,rn,en.data):W.texSubImage2D(W.TEXTURE_2D,Fe,ot,Zt,Ce,Be,rn,wt,en);Ae.pixelStorei(W.UNPACK_ROW_LENGTH,Jt),Ae.pixelStorei(W.UNPACK_IMAGE_HEIGHT,sn),Ae.pixelStorei(W.UNPACK_SKIP_PIXELS,fs),Ae.pixelStorei(W.UNPACK_SKIP_ROWS,Lt),Ae.pixelStorei(W.UNPACK_SKIP_IMAGES,So),Fe===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(we),Ae.unbindTexture()},this.initRenderTarget=function(C){rt.get(C).__webglFramebuffer===void 0&&ut.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ut.setTextureCube(C,0):C.isData3DTexture?ut.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ut.setTexture2DArray(C,0):ut.setTexture2D(C,0),Ae.unbindTexture()},this.resetState=function(){V=0,U=0,X=null,Ae.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=an._getDrawingBufferColorSpace(e),t.unpackColorSpace=an._getUnpackColorSpace()}};var Ln=[.6101936608636911,.7086119932610606,.3543059966305303],Q0=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Vu=[-.42,1.06,1.3],Zs={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},ol={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2},Gu={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5},al={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5};var j0=[2.073639537722758,-2.073639537722758],em={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},Ps={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#b87a45",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#74ab3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#ffcd2a",wattleLeaf:"#86a86c",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6"};var Kr=i=>{let e=[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255);return new ie(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var ll=new ie(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),j1="#f2b067",Sn=(...i)=>new ie(...i),Xi=[{sky:[Sn(.957,.694,.396),Sn(.892,.7,.462),Sn(.725,.69,.625),Sn(.44,.655,.735),Sn(.285,.615,.755),Sn(1,.885,.63)],light:{uSunC:Sn(1.12,.9,.66),uSkyC:Sn(.4,.42,.56),uGndC:Sn(.46,.24,.16),uRimC:Sn(1,.55,.22),uFogC:Kr(j1)},dust:[.8,.29,.12]},{sky:[Sn(.985,.8,.765),Sn(.955,.795,.8),Sn(.825,.79,.86),Sn(.555,.745,.9),Sn(.36,.665,.88),Sn(1,.945,.84)],light:{uSunC:Sn(1.1,.97,.8),uSkyC:Sn(.44,.47,.6),uGndC:Sn(.3,.34,.17),uRimC:Sn(.95,.66,.46),uFogC:Kr("#f3cbbd")},dust:[.5,.25,.12]},{sky:[Sn(.975,.62,.66),Sn(.83,.525,.73),Sn(.56,.415,.76),Sn(.34,.335,.69),Sn(.185,.215,.53),Sn(.9,.7,.86)],light:{uSunC:Sn(1,.93,.98),uSkyC:Sn(.46,.46,.76),uGndC:Sn(.27,.27,.34),uRimC:Sn(.85,.66,1),uFogC:Kr("#c08fc4")},mist:Kr("#d3bfdb"),dust:[.42,.21,.17]}],vt={uL:{value:new ie(...Ln)},uSunDir:{value:ll.clone()},uSunC:{value:Xi[0].light.uSunC.clone()},uSkyC:{value:Xi[0].light.uSkyC.clone()},uGndC:{value:Xi[0].light.uGndC.clone()},uRimC:{value:Xi[0].light.uRimC.clone()},uFogC:{value:Xi[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new An},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:Xi[0].sky}};function tm(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let l=0;l<4096;l++)s=s*16807%2147483647,n[l]=s/2147483647;let r=(l,c,f)=>n[l*57+c*911+f*1733+l*c%13*71&4095],o=new Float32Array(256*256*4);for(let[l,c]of t)for(let f=0;f<256;f++){let g=f/256*l,d=Math.floor(g),x=(d+1)%l,_=g-d;_=_*_*(3-2*_);for(let S=0;S<256;S++){let h=S/256*l,u=Math.floor(h),v=(u+1)%l,w=h-u;w=w*w*(3-2*w);for(let M=0;M<4;M++){let b=r(u,d,M+l),y=r(v,d,M+l),p=r(u,x,M+l),E=r(v,x,M+l),A=b+(y-b)*w;o[(f*256+S)*4+M]+=c*(A+(p+(E-p)*w-A)*_)}}}for(let l=0;l<o.length;l++)e[l]=Math.max(0,Math.min(255,o[l]*255));let a=new os(e,256,256,yi);return a.wrapS=a.wrapT=ar,a.magFilter=zn,a.minFilter=As,a.generateMipmaps=!0,a.anisotropy=2,a.needsUpdate=!0,a}var Qd=i=>i<0?0:i>1?1:i*i*(3-2*i);function nm(){let t=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,a=(S,h,u)=>{let v=Float32Array.from({length:h*h},o);for(let w=0;w<512;w++){let M=w/512*h,b=M|0,y=(b+1)%h,p=M-b;p=p*p*(3-2*p);for(let E=0;E<512;E++){let A=E/512*h,I=A|0,N=(I+1)%h,G=A-I;G=G*G*(3-2*G);let L=v[b*h+I],F=v[b*h+N],P=v[y*h+I],V=v[y*h+N],U=L+(F-L)*G;S[w*512+E]+=u*(U+(P+(V-P)*G-U)*p-.5)}}};a(n,5,.75),a(n,13,.45),a(t,7,9),a(t,19,2.2);let l=Array.from({length:6},()=>o()*9);for(let S=0;S<120;S++){let h=o()*6.283,u=Math.cos(h),v=Math.sin(h),w=S%9===2,M=w?48+o()*30:24+o()*30,b=w?19+o()*9:M*(.6+o()*.3),y=Math.floor(o()*512),p=Math.floor(o()*512),E=2.3+o()*2.4,A=(o()-.5)*2.6,I=o()*9,N=S%11===3,G=Math.ceil(M*1.35),L=t[p*512+y];for(let F=-G;F<=G;F++)for(let P=-G;P<=G;P++){let V=(P*u+F*v)/M,U=(F*u-P*v)/b,X=1+.1*Math.sin(Math.atan2(U,V)*2+I)+.06*Math.sin(Math.atan2(U,V)*3+I*2),B=Math.sqrt(V*V+U*U)/X;if(B>1.34)continue;let q=(p+F&511)*512+(y+P&511),ne=Qd((1.12-B)/.62)*.82,he=Math.exp(-(B-1.06)*(B-1.06)*26);t[q]+=(L-E*(1-B*B*.8)+A*V-t[q])*ne+.42*he,N&&B<.7&&(t[q]+=.17*Qd((.7-B)/.4)*Math.sin(F*1.15+5*Math.exp(-P*P/160)+Math.sin(P*.2+l[S%6])*1.4)*Qd(.5+.7*Math.sin(P*.31+I)+.6*Math.sin(F*.23+I*2)))}}for(let S=0;S<16;S++){let h=o()*512,u=o()*512,v=o()*6.283,w=(o()-.5)*.12,M=7+o()*16;for(let b=0;b<M;b++){v+=w,h+=Math.cos(v),u+=Math.sin(v);let y=Math.sin((b+.5)/M*Math.PI);for(let p=-4;p<=4;p++)for(let E=-4;E<=4;E++){let A=Math.round(h)+E-h,I=Math.round(u)+p-u,N=A*A+I*I;t[(Math.round(u)+p&511)*512+(Math.round(h)+E&511)]-=.16*y*Math.exp(-N/2.6)}}}a(t,59,.4),a(t,101,.16);let c=S=>S/(1+Math.abs(S)*1.7),f=S=>Math.max(0,Math.min(255,Math.round(S*255)));for(let S=0;S<512;S++)for(let h=0;h<512;h++){let u=S*512+h,v=t[S*512+(h+1&511)]-t[S*512+(h-1&511)],w=t[(S+1&511)*512+h]-t[(S-1&511)*512+h];s[u*4]=f(.5+c(v*.44)),s[u*4+1]=f(.5+c(w*.44)),s[u*4+2]=f(.55+t[u]*.045),s[u*4+3]=f(.5+n[u])}let g=new os(s,512,512,yi);g.wrapS=g.wrapT=ar,g.magFilter=zn,g.minFilter=As,g.generateMipmaps=!0,g.anisotropy=2,g.needsUpdate=!0;let d=512/4,x=new Uint8Array(d*d*4);for(let S=0;S<d;S++)for(let h=0;h<d;h++)for(let u=0;u<4;u++){let v=0;for(let w=-2;w<6;w++)for(let M=-2;M<6;M++)v+=s[((S*4+w&511)*512+(h*4+M&511))*4+u];x[(S*d+h)*4+u]=Math.round(v/64)}let _=new os(x,d,d,yi);return _.wrapS=_.wrapT=ar,_.magFilter=_.minFilter=zn,_.needsUpdate=!0,vt.uSoft.value=_,g}var im=25,jd=36e-5,eM=(i,e,t)=>jd*Math.max(0,Math.hypot(i-t.x,e-t.z)-im)**2,Qr=44,sm=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${Qr}.0, d)); }`,rm=12*Math.PI/480,cl=i=>{let e=vt.uHeave.value;return e.x*(.5-.5*Math.cos(i*rm+e.y))},ef=(i,e,t)=>cl(e)-vt.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(i-t.x)-14))**2,ra=(i,e,t)=>ef(i,e,t)-eM(i,e,t),Wu=`uniform float uBend; uniform vec4 uHeave; vec3 bend(vec3 w, float hang) { float up = hang > 0.5 ? 8.4 : clamp(w.y - 1.2, 0.0, 9.0); vec2 q = w.xz - cameraPosition.xz; w.z += uHeave.w * 0.11 * (up + hang * 1.5 * max(9.4 - w.y, 0.0)); w.y -= abs(uHeave.w) * up * 0.03; float r = length(q), d = max(r - ${im}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0); w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${rm.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w; } vec3 bend(vec3 w) { return bend(w, 0.0); }`,tM=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${sm}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${Wu}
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
}`,nM=`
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
}`;function tt({tint:i=[1,1,1],lump:e=.5,freq:t=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:a=!1,round:l=a,backdrop:c=!1,up:f=!1,haze:g=.3,tracks:d=!1,foam:x=!1,melt:_=!1}={}){let S=new Vn({vertexShader:tM,fragmentShader:nM,defines:{},uniforms:{...vt,uTint:{value:new ie(...i)},uLump:{value:e},uFreq:{value:t},uGlow:{value:n},uHaze:{value:g}}});return(s||r)&&(S.defines.GROUND=1),r&&(S.defines.WATER=1),o&&(S.defines.NECK=1,S.uniforms.uP={value:o}),a&&(S.defines.PAINT=1,S.uniforms.uKind={value:0}),l&&(S.defines.ROUND=1),c&&(S.defines.BACKDROP=1),f&&(S.defines.UP=1),d&&(S.defines.TRACKS=1),x&&(S.defines.FOAM=1),_&&(S.defines.MELT=1,S.uniforms.uMelt={value:1}),S}function Nn(i,e=.62){return new Vn({blending:qc,blendSrc:Ya,blendDst:$c,blendSrcAlpha:Ya,blendDstAlpha:Yc,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:e},uShade:vt.uShade,uBend:vt.uBend,uHeave:vt.uHeave,uMist:vt.uMist},vertexShader:`varying vec3 vT; ${Wu} ${sm} void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), vec3(0.36, 0.15, 0.27), texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function om(){let i=new at(new Ha(1,48,20,0,Math.PI*2,0,Math.PI*.6),new Vn({side:li,depthWrite:!1,uniforms:{uSoft:vt.uSoft,uSunDir:vt.uSunDir,uFogC:vt.uFogC,uStorm:vt.uStorm,uFlash:vt.uFlash,uMist:vt.uMist,uSky:vt.uSky,uMoon:vt.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function Xu(i){let e=new Uint32Array(i,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n=4+e,s={};for(let r in t){let o=t[r],a=new Int16Array(i,n+o.p,o.n*4),l=new Float32Array(o.n*3),c=o.s/32767;for(let f=0;f<o.n;f++)l[f*3]=a[f*4]*c,l[f*3+1]=a[f*4+1]*c,l[f*3+2]=a[f*4+2]*c;s[r]={n:o.n,pos:l,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function Ot(i){let e=new ei;return e.setAttribute("position",new Cn(i.pos,3)),e.setAttribute("nrm",new Cn(i.nrm,4,!0)),e.setAttribute("col",new Cn(i.col,4,!0)),e.setIndex(new Cn(i.idx,1)),e.computeBoundingSphere(),e}function Zn(i){let e=0,t=0;for(let o of i)e+=o.m.n,t+=o.m.idx.length;let n={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)},s=0,r=0;for(let{m:o,x:a=0,y:l=0,z:c=0,s:f=1,r:g=0,tint:d=1}of i){let x=Math.cos(g)*f,_=Math.sin(g)*f,S=Math.cos(g),h=Math.sin(g);for(let u=0;u<o.n;u++){let v=s+u,w=o.pos[u*3],M=o.pos[u*3+2],b=o.nrm[u*4],y=o.nrm[u*4+2];n.pos[v*3]=w*x+M*_+a,n.pos[v*3+1]=o.pos[u*3+1]*f+l,n.pos[v*3+2]=M*x-w*_+c,n.nrm[v*4]=b*S+y*h,n.nrm[v*4+1]=o.nrm[u*4+1],n.nrm[v*4+2]=y*S-b*h,n.nrm[v*4+3]=o.nrm[u*4+3];for(let p=0;p<3;p++)n.col[v*4+p]=Math.min(255,o.col[u*4+p]*d);n.col[v*4+3]=o.col[u*4+3]}for(let u=0;u<o.idx.length;u++)n.idx[r+u]=o.idx[u]+s;s+=o.n,r+=o.idx.length}return n}var Qt=480,Mt=60,xn=4.7,Ai=450,lm=8,eo=205,xr=275,Ks=160,am=(i,e)=>(i=(i%Qt+Qt)%Qt,Math.abs(i-Ai)<17||Math.abs(i-eo)<17&&Math.abs(e)<24||Math.abs(i-xr)<14&&e>2&&e<15||Math.abs(i-Ks)<14&&Math.abs(e)<9),Js=Math.PI*2/Qt,cm=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]]],[mr,gr]=cm[0],_r=i=>{[mr,gr]=cm[i]},zt=i=>mr[0]*Math.sin(mr[1]*Js*i+mr[2])+gr[0]*Math.sin(gr[1]*Js*i+gr[2]),Si=i=>mr[0]*mr[1]*Js*Math.cos(mr[1]*Js*i+mr[2])+gr[0]*gr[1]*Js*Math.cos(gr[1]*Js*i+gr[2]),Mi=i=>()=>(i=i*16807%2147483647,i/2147483647),rf=(i,e)=>.22*Math.sin(Js*17*i+e)+.14*Math.sin(Js*41*i+e*2.3)+.075*Math.sin(Js*97*i+e*5.1),bn=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),of=bn("#ff9d5c"),um=bn("#c45f40"),iM=bn("#ad4f36"),sM=bn("#db7a50"),rM=[of,um,iM,sM];function ul(i,e,[t,n,s,r]=rM,o=!0,a=[75,52,32,14]){let l=[...a.map(S=>[-S,0,0,t]),[-xn-.16,0,.15,t,1],[-xn-.03,.02,1.1,t,1],[-xn,.05,1.5,r,1],[-xn+.14,.13,.55,r,1],[-xn+.36,.15,-.1,n,1],[-xn+.68,.07,-.32,n,1],[-xn+1.15,0,-.04,n,1],[-1.62,.02,.1,n],[-1.42,.02,-.55,n,0,.3],[-1.28,0,-.2,s,0,1],[-.68,0,.2,s,0,1],[-.54,.02,.55,n,0,.3],[-.34,.02,-.1,n],[.34,.02,.1,n],[.54,.02,-.55,n,0,.3],[.68,0,-.2,s,0,1],[1.28,0,.2,s,0,1],[1.42,.02,.55,n,0,.3],[1.62,.02,-.1,n],[xn-1.15,0,.04,n,2],[xn-.68,.07,.32,n,2],[xn-.36,.15,.1,n,2],[xn-.14,.13,-.55,r,2],[xn,.05,-1.5,r,2],[xn+.03,.02,-1.1,t,2],[xn+.16,0,-.15,t,2],...a.slice().reverse().map(S=>[S,0,0,t])],c=(e+1)*l.length,f=new Float32Array(c*3),g=new Int8Array(c*4),d=new Uint8Array(c*4),x=[],_=0;for(let S=0;S<=e;S++)for(let h=0;h<l.length;h++,_++){let u=i*Mt+S/e*Mt,[v,w,M,b,y,p=0]=l[h],E=o?Math.min(1,Math.max(0,(Math.abs((u%Qt+Qt)%Qt-Ai)-9.6)/3)):1,A=w*E,I=M*E;f.set([zt(u)+v+(y?rf(u,y):0),A,-S/e*Mt],_*3);let N=Math.hypot(I,1);if(g.set([-I/N*127,127/N,0,127-32*p],_*4),d.set([b[0],b[1],b[2],255],_*4),S<e&&h<l.length-1){let G=_,L=_+l.length;x.push(G,G+1,L,L,G+1,L+1)}}return{n:c,pos:f,nrm:g,col:d,idx:new Uint16Array(x)}}function hl(){let n=Qt/.25,s=new Uint8Array(93*n),r=(o,a)=>a<-46||a>46?0:s[(o%n+n)%n*93+a+46];return{press(o,a){let l=o.attributes.position.array,c=o.index.array;for(let f=0;f<c.length;f+=3){let g=c[f]*3,d=c[f+1]*3,x=c[f+2]*3,_=l[g+1],S=l[d+1],h=l[x+1];if(Math.max(_,S,h)<.012)continue;let u=l[g],v=l[d],w=l[x],M=-l[g+2],b=-l[d+2],y=-l[x+2],p=(b-y)*(u-w)+(w-v)*(M-y);if(!(Math.abs(p)<1e-9))for(let E=Math.ceil(Math.min(M,b,y)/.25);E<=Math.max(M,b,y)/.25;E++){let A=E*.25,I=zt(a*Mt+A);for(let N=Math.max(-46,Math.ceil((Math.min(u,v,w)-I)/.25));N<=Math.min(46,(Math.max(u,v,w)-I)/.25);N++){let G=I+N*.25,L=((b-y)*(G-w)+(w-v)*(A-y))/p,F=((y-M)*(G-w)+(u-w)*(A-y))/p;if(L<-.001||F<-.001||L+F>1.001)continue;let P=Math.round((L*_+F*S+(1-L-F)*h)*500),V=((E+a*Mt/.25)%n+n)%n*93+N+46;P>s[V]&&(s[V]=Math.min(255,P))}}}},at(o,a){let l=o/.25,c=a/.25,f=Math.floor(l),g=Math.floor(c),d=l-f,x=c-g;return((r(f,g)*(1-x)+r(f,g+1)*x)*(1-d)+(r(f+1,g)*(1-x)+r(f+1,g+1)*x)*d)/500}}}var tf=i=>Ai+6*Math.sin(i*.03)*Math.min(1,Math.abs(i)/14),nf=i=>lm+1.4*Math.sin(i*.06+1)*Math.min(1,Math.abs(i)/10);function oM(i){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,xn+.01,xn,3,1.5],t=[...e.map(h=>-h),0,...e.slice().reverse()],n=bn("#c98350"),s=bn("#9c4a30"),r=bn("#3f9fd8"),o=bn("#2f86c6"),a=tf,l=nf,c=[],f=[],g=[],d=[],x=(h,u,v,w,M)=>{let b=Math.abs(u)<xn+.1&&Math.abs(u)>xn-.1;c.push(zt(h)+u+(b?rf(h,u<0?1:2):0),v,-(h-420));let y=Math.hypot(1,w);f.push(0,127/y,w/y*127,127),g.push(...M,255)},_=h=>{let u=c.length/3;h.forEach((v,w)=>t.forEach((M,b)=>{if(v(M),w&&b){let y=u+w*t.length+b,p=y-t.length,E=c[y*3+2]<c[p*3+2];d.push(...E?[p-1,p,y-1,p,y,y-1]:[p-1,y-1,p,p,y-1,y])}}))},S=h=>Math.abs(h)<=xn;if(i)_([-1,-.6,0,.6,1].map(h=>u=>x(a(u)+h*(l(u)-.1),u,.075,0,Math.abs(h)===1?r:o)));else for(let h of[-1,1])_([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([u,v,w],M)=>b=>x(a(b)+h*(l(b)+u),b,v<0?v:v*(S(b)?.45:1),w*h*(S(b)?.5:1),S(b)?M>2?s:um:M>2?n:of)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(f),col:new Uint8Array(g),idx:new Uint16Array(d)}}function sf(i,e,t,n,s,r){let o=(t+1)*n,a={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(n-1)*6)},l=bn(s),c=bn(r),f=(g,d)=>{let x=Math.min(1,Math.max(0,g/t)),_=i(x),S=i(Math.min(1,x+.01)),h=i(Math.max(0,x-.01)),u=S[0]-h[0],v=S[1]-h[1],w=Math.hypot(u,v)||1,M=-.25+d/(n-1)*(Math.PI+.5),b=e(x,M);return[_[0]-v/w*Math.cos(M)*b,Math.sin(M)*b*.82,_[1]+u/w*Math.cos(M)*b]};for(let g=0,d=0,x=0;g<=t;g++)for(let _=0;_<n;_++,d++){let S=f(g,_),h=f(Math.max(0,g-.3),_),u=f(Math.min(t,g+.3),_),v=f(g,_-.3),w=f(g,_+.3),M=u.map((A,I)=>A-h[I]),b=w.map((A,I)=>A-v[I]),y=[M[1]*b[2]-M[2]*b[1],M[2]*b[0]-M[0]*b[2],M[0]*b[1]-M[1]*b[0]],p=Math.hypot(...y)||1;y=y.map(A=>A/p),y[1]<0&&_>0&&_<n-1&&(y=y.map(A=>-A));let E=Math.min(1,Math.max(0,1.15-S[1]/(e(.5,1.5)*.6)));a.pos.set(S,d*3),a.nrm.set([y[0]*127,y[1]*127,y[2]*127,127-E*45],d*4),a.col.set([...l.map((A,I)=>A+(c[I]-A)*E),255-E*105],d*4),g&&_&&(a.idx.set([d-n-1,d-1,d-n,d-n,d-1,d],x),x+=6)}return a}function aM(){let i=Mi(77),e=[];for(let t=0;t<4;t++)for(let n=-64+i()*5;n<64;n+=6.4+i()*3.6){let s=tf(n)+((t-1.5)/1.9+(i()-.5)*.12)*(nf(n)-.6),r=1.5+i()*1.5,o=i()*9,a=(i()-.5)*.22,l=.2+i()*.1,c=Math.abs(n)<36,f=g=>.3*Math.sin((g*2-1)*2.4+o);for(let g of[0,1]){let d=r*(g?.78:1),x=g?-.3-l*.5:0;e.push({m:sf(_=>[-Math.cos(_*Math.PI)*d+x*.7,f(.5-.5*Math.cos(_*Math.PI))+x],(_,S)=>l*(g?1.05:1)*Math.sqrt(Math.sin(_*Math.PI))*(1-.25*Math.cos(_*Math.PI)**2)*(1+.13*Math.sin(_*9+o)+.08*Math.sin(_*17+S*2+o))+.004,c?11:7,c?6:5,g?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:zt(s)+n,y:.075,z:-(s-420),r:a})}}for(let t of[-1,1])e.push({m:sf(n=>{let s=-66+n*132,r=tf(s)+t*(nf(s)+.04+.07*Math.sin(s*1.7+t));return[zt(r)+s,-(r-420)]},(n,s)=>{let r=-66+n*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Zn(e)}function lM(){let i=[];for(let e of[-1,1])for(let t of[-1,1]){let n=lm+.35,s=15,r=sf(o=>{let a=Ai+t*cM(n,s,o);return[zt(a)+e*(xn-.3)+rf(a,e<0?1:2),-(a-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;i.push({m:r,y:-.13})}return i}var cM=(i,e,t)=>i+(e-i)*t;function jr(i,e,t,n=e){let s=Mi(i*7919+13),r=[2,3,5].map(_=>[_,s()*6.283,.13/Math.sqrt(_)*(.6+.8*s())]),o=18,a=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],l=[],c=[],f=[],g=[];a.forEach(([_,S,h],u)=>{for(let v=0;v<=o;v++){let w=v/o*Math.PI*2,M=_*r.reduce((y,[p,E,A])=>y+A*Math.sin(p*w+E),1),b=Math.hypot(1,h);if(l.push(Math.cos(w)*M,S*t,Math.sin(w)*M*.8),c.push(Math.cos(w)*h/b*127,127/b,Math.sin(w)*h/b*127,127),f.push(...u<2?n:e,u?255:190),u&&v<o){let y=u*(o+1)+v,p=y-o-1;g.push(p,y,p+1,p+1,y,y+1)}}});let d=l.length/3,x=(a.length-1)*(o+1);l.push(0,t*.92,0),c.push(0,127,0,127),f.push(...e,255);for(let _=0;_<o;_++)g.push(x+_,d,x+_+1);return{n:d+1,pos:new Float32Array(l),nrm:new Int8Array(c),col:new Uint8Array(f),idx:new Uint16Array(g)}}function af(i,e,t=Zs,n=1){if(n>1)return uM(i,e,t,n);let s=i.length,r=new Float32Array(s*12),o=new Float32Array(s*8),a=new Uint16Array(s*6);i.forEach(({name:c,x:f,z:g,s:d},x)=>{let _=t[c]*d,S=e.indexOf(c),h=S%4/4,u=1-(S>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([v,w],M)=>{r.set([f+v*_,.02,g+w*_],(x*4+M)*3),o.set([h+(v+1)/8,u-(w+1)/8],(x*4+M)*2)}),a.set([0,2,1,0,3,2].map(v=>v+x*4),x*6)});let l=new ei;return l.setAttribute("position",new Cn(r,3)),l.setAttribute("uv",new Cn(o,2)),l.setIndex(new Cn(a,1)),l.computeBoundingSphere(),l}function uM(i,e,t,n){let s=[],r=[],o=[];for(let{name:l,x:c,z:f,s:g}of i){let d=t[l]*g,x=e.indexOf(l),_=s.length/3,S=d>4?n:1;for(let h=0;h<=S;h++)for(let u=0;u<=S;u++){let v=u/S*2-1,w=h/S*2-1;if(s.push(c+v*d,.02,f+w*d),r.push(x%4/4+(v+1)/8,1-(x>>2)/4-(w+1)/8),u<S&&h<S){let M=_+h*(S+1)+u,b=M+S+1;o.push(M,b,M+1,M+1,b,b+1)}}}let a=new ei;return a.setAttribute("position",new Cn(new Float32Array(s),3)),a.setAttribute("uv",new Cn(new Float32Array(r),2)),a.setIndex(s.length/3>65535?new Cn(new Uint32Array(o),1):new Cn(new Uint16Array(o),1)),a.computeBoundingSphere(),a}function dl(i,e){let n=[],s=[],r=[],o=[],a=[30,50,70,90,110,130,155,190,240,320];a.forEach((c,f)=>{for(let g=0;g<=40;g++){let d=g/40*Math.PI*2;if(n.push(Math.sin(d)*c,-.3,-Math.cos(d)*c),s.push(0,127,0,127),r.push(...i,255),f<a.length-1&&g<40){let x=f*41+g,_=x+40+1;o.push(x,x+1,_,_,x+1,_+1)}}});let l=new at(Ot({pos:new Float32Array(n),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return l.frustumCulled=!1,l.renderOrder=-8,l}function hm(i,e,t){let n=hl(),s={ground:tt({ground:!0,lump:.5}),floor:tt({ground:!0,tracks:!0,lump:.5}),dunes:tt({round:!0,lump:.55,freq:.085}),stuff:tt({lump:.5,freq:.24}),back:tt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:tt({foam:!0,round:!0,lump:.6,freq:.3}),shade:Nn(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new dt;i.add(r);let o=tt({water:!0,lump:.5}),a=tt({ground:!0,lump:.4}),l=Object.keys(Zs),c=[],f=[],g=null,d=bn("#3f97cc"),x=bn("#7cc3e6");for(let y=0;y<Qt/Mt;y++){let p=Mi(1e3+y*77),E=[],A=[],I=[],N=[],G=[],L=Mi(500+y*131),F=(ne,he,Te,J,_e,Ee,Ue=.25)=>{for(let ee=0;ee<12;ee++){let Se=p()*Mt,me=y*Mt+Se,ae=he*(Te+(J-Te)*Math.pow(p(),1.4)),m=_e+(Ee-_e)*p(),Je=zt(me)+ae,$e=-Se,Nt=(ne.startsWith("gum")?5.5:1.6)*m;if(!(am(me,ae)||Math.abs(ae)-Math.abs(Si(me))*2<Te-.5||E.some(yt=>Math.hypot(yt.x-Je,yt.z-$e)<Nt+yt.room))){E.push({n:ne,x:Je,z:$e,s:m,r:(p()-.5)*Ue*2,tint:.94+p()*.1,room:Nt*.6}),Zs[ne]&&A.push({name:ne,x:Je,z:$e,s:m});return}}},P=()=>p()<.5?-1:1,V=ne=>ne[Math.floor(p()*ne.length)];for(let ne of[-1,1])if(L()<.75){let he=L()*Mt,Te=y*Mt+he,J=ne*(34+L()*22),_e=.8+L()*.6;if(Math.abs((Te%Qt+Qt)%Qt-Ai)<32)continue;let Ee=zt(Te)+J;E.push({x:Ee,z:-he,room:11*_e}),N.push({x:Ee,z:-he,s:_e,r:(L()-.5)*.9}),A.push({name:"dune",x:Ee,z:-he,s:_e})}for(let ne=0;ne<13;ne++){let he=L()*Mt,Te=y*Mt+he,J=1.6+L()*L()*5,_e=L()<.5?-1:1,Ee=_e*(xn+3.6+J*1.3+L()*34);if(Math.abs((Te%Qt+Qt)%Qt-Ai)<14+J*1.3||Math.abs(Ee)-Math.abs(Si(Te))*J<xn+J*1.3)continue;let Ue=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(L()*4)];I.push({m:jr(y*20+ne,Ue,.15/J),x:zt(Te)+Ee,z:-he,s:J,r:L()*6})}for(let ne=0;ne<5;ne++){let he=(ne+.2+L()*.6)*Mt/5,Te=y*Mt+he,J=.7+L()*.9,_e=(L()-.5)*2*(ne%2?9:3.6);am(Te,_e)||(G.push({m:jr(y*9+ne+700,d,.06/J,x),x:zt(Te)+_e,z:-he,s:J,r:L()*6,y:.012}),f.push({s:Te,o:_e,r:J}))}for(let ne=0;ne<6;ne++)F(V(["gum1","gum2","gum3"]),ne%2?1:-1,12,52,.85,1.2);for(let ne=0;ne<13;ne++)F("spinifex",P(),11,34,.8,1.45,3);for(let ne=0;ne<4;ne++)F(V(["rock1","rock2"]),ne%2?1:-1,12.8,28,.7,1.7);F("mound",P(),13,26,.9,1.3);for(let ne=0;ne<26;ne++){let he=p()*Mt,Te=y*Mt+he,J=P(),_e=J*(xn+.5+p()*p()*6.5),Ee=.12+p()*.24,Ue=p()<.5?[205,98,62]:[240,188,138];Math.abs(Te-Ai)<13||E.push({n:"crumb",c:Ue,x:zt(Te)+_e,y:Ee*.25,z:-he,s:Ee,r:p()*6,room:0})}let U=new dt,X=["","Far"].map(ne=>{let he=new dt,Te=new at(Ot(Zn([{m:ul(y,ne?24:60)},...I,...y===Math.floor(Ai/Mt)?lM():[]])),s.floor);if(Te.renderOrder=-7,ne||n.press(Te.geometry,y),he.add(Te,new at(Ot(Zn(E.filter(J=>J.n).map(({n:J,c:_e,...Ee})=>{let Ue=e[J+ne];return{...Ee,m:_e?{...Ue,col:Ue.col.map((ee,Se)=>(Se&3)===3?ee:_e[Se&3])}:Ue}}))),s.stuff)),N.length){let J=new at(Ot(Zn(N.map(_e=>({..._e,m:e["dune"+ne]})))),s.dunes);J.renderOrder=-1,he.add(J)}return U.add(he),he}),B=new at(af(A,l),s.shade);if(B.renderOrder=-4,U.add(B),y===Math.floor(Ai/Mt)&&(g=new at(Ot(aM()),s.foam),g.frustumCulled=!1,U.add(g)),y===Math.floor(Ai/Mt))for(let ne of[!1,!0]){let he=new at(Ot(oM(ne)),ne?o:s.ground);he.renderOrder=ne?-5:-6,U.add(he)}let q=new at(Ot(Zn(G)),a);q.renderOrder=-5,q.visible=!1,U.add(q),r.add(U),c.push({g:U,detail:X,pool:q})}let _=Mi(5),S=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([y,p,E])=>S.push({m:e["hill"+p],x:Math.sin(y)*265,z:-Math.cos(y)*265,y:5,s:E,r:-y}));let h=new dt;for(let y of S){let p=new at(Ot(Zn([y])),s.back);p.renderOrder=-9,h.add(p)}let u=[];for(let y=0;y<11;y++){let p=y/11*6.283+_()*.3-.2,E=(y%3?30:48)+_()*20;u.push({m:e[y%2?"cloud1":"cloud2"],x:Math.sin(p)*270,y:E,z:-Math.cos(p)*270,s:1.5+_()*1,r:-p})}let v=new at(Ot(Zn(u)),tt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));v.frustumCulled=!1;let w=dl(of,s.ground),M=!1,b=!1;return v.renderOrder=-9,r.add(h,v,w),{root:r,ground:s.ground,clouds:v.material,pools:f,under:n,foggy(y){b=y,h.visible=v.visible=!y},rainy(y){for(let p of c)p.pool.visible=M||y},update(y,p,E,A=!1,I=!1){let N=A?380:130,G=A?-240:-Mt-40,L=A?-360:-Mt-18;for(let P=0;P<c.length;P++){let V=I?y-(P+1)*Mt:P*Mt-y;V-=Math.floor((V+N)/Qt)*Qt;let U=c[P],X=V>62||V<G;U.g.position.z=I?V+Mt-y:-(y+V),U.g.visible=M||(b?V<Qr+8&&V>L:V<300&&V>L),U.detail[0].visible=M||!X,U.detail[1].visible=M||X}let F=g.parent.position.z-p.z;g.visible=M||(A||I?F>-62&&F<220:F>-220&&F<62),h.position.set(p.x*.85,0,p.z),w.position.set(p.x,0,p.z),v.position.copy(h.position),v.rotation.y=E*.002},showAll(y){M=y,y&&(h.visible=v.visible=!0);for(let p of c)p.pool.visible=y;for(let p of c)p.g.traverse(E=>{E.frustumCulled=!y})}}}var{sin:fl,cos:pl,abs:Ri,min:mm,max:hM,floor:qu,PI:lf,hypot:dm}=Math,dM=(i,e,t)=>hM(e,mm(t,i)),gm=bn("#8cc04c"),fM=[gm,bn("#a86d47"),bn("#93593a"),bn("#c18a5c")],xm=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],to=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],no=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],ml=(i,e)=>{let t=Ri(((i-e)%Qt+Qt)%Qt);return Math.min(t,Qt-t)},fm=(i,e)=>ml(i,eo)<17&&Ri(e)<24||ml(i,xr)<14&&e>2&&e<15||ml(i,Ks)<14&&Ri(e)<9||no.some(t=>ml(i,t.at)<5&&Ri(e)<19)||to.some(t=>ml(i,t.at)<7&&Ri(e)<14),cs=(i,e,t)=>{let n=bn(Ps[e]),s=bn(t),r=i.col.slice();for(let o=0;o<r.length;o+=4)Ri(r[o]-n[0])+Ri(r[o+1]-n[1])+Ri(r[o+2]-n[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...i,col:r}},pM="#f37fb4",mM="#a67be2",gM="#5ea9ee",xM=24,_M={bloom:["petal",pM,mM,gM,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},pm=(i,e)=>({...i,col:i.col.map((t,n)=>(n&3)===3?t:e[n&3])});function cf(i,{k:e,under:t,mats:n,models:s,kinds:r,shadows:o,blue:a,items:l,dark:c,pads:f,humps:g=[],wet:d,ground:x,cut:_}){let S=new dt,h=["","Far","Dot"].map(M=>{let b=M&&"Far",y=new dt,p=new at(Ot(Zn([{m:x(M?24:60)},...typeof f=="function"?f(M):f])),n.floor);if(p.renderOrder=-7,M||t.press(p.geometry,e),y.add(p),g.length){let E=new at(Ot(Zn(g.map(A=>({...A,m:pm(s["dune"+b],xm[1])})))),n.dunes);E.renderOrder=-1,y.add(E)}return S.add(y),y}),u=[0,1].map(M=>["","Far","Dot"].map(b=>{let y=new at(Ot(Zn(l.filter(p=>p.n&&-p.z>=Mt/2==!!M).map(({n:p,c:E,v:A,away:I,...N})=>({...N,m:E?pm(s[p+(b&&"Far")],E):r[p+(b||(I?"Far":""))][A]})))),n.stuff);return S.add(y),y})),v=new at(af(c,Object.keys(o),o,_),n.shade);v.renderOrder=-4,S.add(v);let w=new at(Ot(Zn(d)),a);return w.renderOrder=-5,w.visible=!1,S.add(w),i.add(S),{g:S,detail:h,halves:u,pool:w}}function _m(i,e,t){_r(1);let n=hl(),s=new dt;i.add(s);let r={ground:tt({ground:!0,lump:.5}),floor:tt({ground:!0,tracks:!0,lump:.5}),dunes:tt({round:!0,lump:.55,freq:.085}),stuff:tt({lump:.5,freq:.24}),back:tt({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:Nn(t,.6),melt:[0,1,2,3].map(()=>tt({lump:.5,freq:.24,melt:!0}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=tt({ground:!0,lump:.4}),a=[],l=[],c=bn("#3f97cc"),f=bn("#7cc3e6"),g={};for(let M of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let b of["","Far","Dot"]){let y=_M[M];g[M+b]=y?y.slice(1).map(p=>cs(e[M+b],y[0],p)):[e[M+b]]}for(let M=0;M<Qt/Mt;M++){let b=Mi(3100+M*91),y=Mi(900+M*137),p=[],E=[],A=[],I=[],N=[],G=()=>b()<.5?-1:1,L=(P,V,U,X,B,q,ne,he)=>{for(let Te=0;Te<14;Te++){let J=b()*Mt,_e=M*Mt+J,Ee=V*(U+(X-U)*Math.pow(b(),1.35)),Ue=B+(q-B)*b(),ee=zt(_e)+Ee,Se=-J,me=ne*Ue;if(!(fm(_e,Ee)||Ri(Ee)-Ri(Si(_e))*2<U-.5||p.some(ae=>dm(ae.x-ee,ae.z-Se)<me+ae.room))){p.push({n:P,away:Ri(Ee)>xM,v:qu(b()*g[P].length),x:ee,z:Se,s:Ue,r:he===void 0?b()*6.28:(b()-.5)*he+(b()<.3?lf:0),tint:.95+b()*.08,room:me*.6}),E.push({name:P,x:ee,z:Se,s:Ue});return}}};if(M===5){let P=M*Mt+26,V=-23,U=zt(P)+V;p.push({n:"can",v:0,x:U,z:-26,s:1.5,r:.5,tint:1,room:8}),E.push({name:"can",x:U,z:-26,s:1.5})}for(let P of[-1,1])if(y()<.8){let V=y()*Mt,U=M*Mt+V,X=P*(36+y()*22),B=.8+y()*.6,q=zt(U)+X;if(p.some(ne=>dm(ne.x-q,ne.z+V)<18))continue;I.push({x:q,z:-V,s:B,r:(y()-.5)*.9,tint:.97+y()*.06}),p.push({x:q,z:-V,room:10*B})}for(let P=0;P<13;P++){let V=y()*Mt,U=M*Mt+V,X=1.6+y()*y()*5,B=(y()<.5?-1:1)*(xn+3.6+X*1.3+y()*34);Ri(B)-Ri(Si(U))*X<xn+X*1.3||A.push({m:jr(M*20+P+400,xm[qu(y()*4)],.15/X),x:zt(U)+B,z:-V,s:X,r:y()*6})}for(let P=0;P<5;P++){let V=(P+.2+y()*.6)*Mt/5,U=M*Mt+V,X=.7+y()*.9,B=(y()-.5)*2*(P%2?9:3.6);fm(U,B)||(N.push({m:jr(M*9+P+900,c,.06/X,f),x:zt(U)+B,z:-V,s:X,r:y()*6,y:.012}),l.push({s:U,o:B,r:X}))}let F=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let P=0;P<14;P++)L(F[(P*3+M)%8],P%2?1:-1,P<9?12:24,P<9?24:56,.88,1.2,P<9?2.9:3.6,1);for(let P=0;P<2;P++)L("toadstool",P%2?1:-1,13.5,30,.6,1.25,3);for(let P=0;P<8;P++)L("tuft",G(),12.2,38,.8,1.4,1.5);for(let P=0;P<5;P++)L("clover",G(),11.5,24,.75,1.25,1.4,1.4);M%2&&L("ladybird",G(),12,15.5,1.1,1.5,1.4);for(let P=0;P<16;P++){let V=b()*Mt,U=M*Mt+V,X=G()*(xn+.5+b()*b()*5.5),B=.14+b()*.26;p.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][qu(b()*3)],x:zt(U)+X,y:B*.25,z:-V,s:B,r:b()*6,room:0})}a.push(cf(s,{k:M,under:n,mats:r,models:e,kinds:g,shadows:Gu,blue:o,items:p,dark:E,pads:A,humps:I,wet:N,ground:P=>ul(M,P,fM,!1)}))}_r(0);let d=Mi(8),x=new dt,_=18,S=2*lf,h=(M,b,y)=>{let p=[],E=[],A=[],I=[];for(let L=0;L<=4;L++){let F=M+(b-M)*L/4;[[y-2,.2],[y-1.4,0],[y+1.4,0],[y+2,-.6]].forEach(([P,V],U)=>{if(p.push(fl(F)*268,P,-pl(F)*268),E.push(-fl(F)*120,-V*127,pl(F)*120,90),A.push(248,239,225,U?235:190),L&&U){let X=L*4+U,B=X-4;I.push(B-1,X-1,B,B,X-1,X)}})}return{n:p.length/3,pos:new Float32Array(p),nrm:new Int8Array(E),col:new Uint8Array(A),idx:new Uint16Array(I)}};for(let M=0;M<_;M++){let b=S/_,y=-b/2,p=b/2,E=[{m:h(y,p,13)},{m:h(y,p,27)}];for(let I=0;I<6;I++){let N=y+(I+.5)/6*(p-y);E.push({m:e.picket,x:fl(N)*266,z:-pl(N)*266,y:-4+d()*1.2,s:1.95+d()*.1,r:-N+(d()-.5)*.06})}for(let I=0;I<2;I++){let N=y+(I+.5)/2*(p-y),G=238+I%2*11,L=1.85+d()*.45;E.push({m:e.hedge,x:fl(N)*G,z:-pl(N)*G,y:1+d()*2,s:L,r:-N+(d()<.5?lf:0)+(d()-.5)*.12,tint:.92+d()*.1})}let A=new at(Ot(Zn(E)),r.back);A.renderOrder=-9,A.rotation.y=-(M+.5)*b,x.add(A)}let u=[];for(let M=0;M<11;M++){let b=M/11*6.283+d()*.3,y=(M%3?36:54)+d()*20;u.push({m:e[M%2?"cloud1":"cloud2"],x:fl(b)*275,y,z:-pl(b)*275,s:1.5+d()*1,r:-b})}let v=new at(Ot(Zn(u)),tt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));v.frustumCulled=!1,v.renderOrder=-8.9;let w=dl(gm,r.ground);return s.add(x,v,w),uf({root:s,under:n,mats:r,chunks:a,pools:l,back:x,clouds:v,plain:w})}function uf({root:i,under:e,mats:t,chunks:n,pools:s,back:r,clouds:o,plain:a,sky:l=null,lod:[c,f,g,d,x]=[54,150,330,-240,-370]}){let _=!1,S=!1,h=.35,u=[null,null];return{root:i,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(v){S=v,r.visible=o.visible=!v,l&&v&&(l.visible=!1)},rainy(v){for(let w of n)w.pool.visible=_||v;l&&(l.visible=_||!v)},update(v,w,M,b=!1,y=!1){let p=b?380:130,E=b?d:-Mt-40,A=b?x:-Mt-18;for(let I=0;I<n.length;I++){let N=y?v-(I+1)*Mt:I*Mt-v;N-=qu((N+p)/Qt)*Qt;let G=n[I],L=N>140||N<E-60?2:N>50||N<E?1:0;G.g.position.z=y?N+Mt-v:-(v+N),G.g.visible=_||(S?N<Qr+8&&N>A:N<g&&N>A),G.detail.forEach((F,P)=>{F.visible=_||P===L}),G.halves.forEach((F,P)=>{let V=N+(y?1-P:P)*Mt/2,U=V>f||V<E-60?2:V>c||V<E?1:0,X=V>A+Mt/2;if(U!==F.use){let q=mm(U,F.use);F.melt=null,V>0&&Ri(U-F.use)===1&&(u[q]&&(u[q].melt=null),u[q]=F,F.melt={p:q,t:M}),F.use=U}let B=F.melt?(M-F.melt.t)/h:1;if((_||!(B>=0&&B<1))&&(F.melt=null),F.forEach((q,ne)=>{q.visible=_||ne===U&&X,_||(q.material=t.stuff)}),F.melt){let q=F.melt.p,ne=dM(U===q?B:1-B,.01,.99);[0,1].forEach(he=>{let Te=F[q+he];Te.visible=X,Te.material=t.melt[q*2+he],Te.material.uniforms.uMelt.value=he?-ne:ne})}})}r.position.set(w.x*.85,0,w.z),a.position.x=w.x,a.position.z=w.z,o.position.copy(r.position),o.rotation.y=M*.002,l&&l.position.copy(r.position)},showAll(v){_=v,v&&n[0].halves[0].forEach((w,M)=>{w.material=t.melt[M]}),v&&(r.visible=o.visible=!0),l&&v&&(l.visible=!0);for(let w of n)w.pool.visible=v;for(let w of[...n.map(M=>M.g),r])w.traverse(M=>{M.frustumCulled=!v})}}}var{sin:pi,cos:vr,abs:io,max:vM,floor:Yu,PI:df,hypot:vm}=Math,yM=bn("#4d8a5c"),MM=[yM,bn("#b0705f"),bn("#965a50"),bn("#c98b74")],SM=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(bn),bM=[75,62,52,44,37,31,25,20,15,10.5],so=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],gl=[{at:205},{at:685}],ro=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],ff=13.8,wM=[35,70,104,228,318,408,432],$u=(i,e)=>{let t=io(((i-e)%Qt+Qt)%Qt);return Math.min(t,Qt-t)},EM=Ks+ff+3,hf=(i,e)=>$u(i,xr)<14&&e>2&&e<15||$u(i,EM)<25&&io(e)<14||so.some(t=>$u(i,t.at)<6&&io(e)<20)||ro.some(t=>$u(i,t.at)<7&&e*t.side>0&&io(e)<26),TM={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function AM(i,e,t,n){let s=Mi(i*6151+7),r=[2,3].map(_=>[_,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],a=[],l=[],c=[],f=[],g=e.map(_=>_*.86);o.forEach(([_,S,h],u)=>{for(let v=0;v<=t;v++){let w=v/t*df*2,M=_*(1+.05*vr(6*w)+r.reduce((y,[p,E,A])=>y+A*pi(p*w+E),0)),b=vm(1,h);if(a.push(vr(w)*M,S*n,pi(w)*M*.87),l.push(vr(w)*h/b*127,127/b,pi(w)*h/b*127,127),c.push(...u||t<10?e:g,u||t<10?255:170),u&&v<t){let y=u*(t+1)+v,p=y-t-1;f.push(p,y,p+1,p+1,y,y+1)}}});let d=a.length/3,x=(o.length-1)*(t+1);a.push(0,n*1.25,0),l.push(0,127,0,127),c.push(...e,255);for(let _=0;_<t;_++)f.push(x+_,d,x+_+1);return{n:d+1,pos:new Float32Array(a),nrm:new Int8Array(l),col:new Uint8Array(c),idx:new Uint16Array(f)}}function ym(i,e,t){_r(2);let n=hl(),s=new dt;i.add(s);let r={ground:tt({ground:!0,lump:.5}),floor:tt({ground:!0,tracks:!0,lump:.5}),dunes:tt({round:!0,lump:.55,freq:.085}),stuff:tt({lump:.5,freq:.24}),back:tt({backdrop:!0,round:!0,lump:.6,freq:.02,haze:.26}),shade:Nn(t,.6),melt:[0,1,2,3].map(()=>tt({lump:.5,freq:.24,melt:!0}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=tt({ground:!0,lump:.4}),a=[],l=[],c=bn("#3f7fcc"),f=bn("#86a8ea"),g={};for(let w of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let M of["","Far","Dot"]){let b=TM[w];g[w+M]=b?b.slice(1).map(y=>cs(e[w+M],b[0],y)):[e[w+M]]}for(let w of["","Far","Dot"])g["garland"+w]=g["garland"+w].map(M=>{let b=M.nrm.slice();for(let y=3;y<b.length;y+=4)b[y]=-vM(1,b[y]);return{...M,nrm:b}});for(let w=0;w<Qt/Mt;w++){let M=Mi(5200+w*97),b=Mi(1700+w*149),y=[],p=[],E=[],A=()=>M()<.5?-1:1,I=(P,V,U,X,B,q,ne,he)=>{for(let Te=0;Te<14;Te++){let J=M()*Mt,_e=w*Mt+J,Ee=V*(U+(X-U)*Math.pow(M(),1.3)),Ue=B+(q-B)*M(),ee=zt(_e)+Ee,Se=-J,me=ne*Ue;if(!(hf(_e,Ee)||io(Ee)-io(Si(_e))*2<U-.5||y.some(ae=>vm(ae.x-ee,ae.z-Se)<me+ae.room))){y.push({n:P,away:io(Ee)>24,v:Yu(M()*g[P].length),x:ee,z:Se,s:Ue,r:he===void 0?M()*6.28:(M()-.5)*he,tint:.95+M()*.08,room:me*.6}),p.push({name:P,x:ee,z:Se,s:Ue});return}}};for(let P of[-1,1])for(let V=0;V<12;V++){let U=(V+.5+(P>0?.25:-.1))*5,X=w*Mt+U,B=P*(11.6+.25*pi(V*2.1+w)),q=.98+.26*pi(V*1.9+w*2+P);hf(X,B)||(y.push({n:"scute",v:0,x:zt(X)+B,z:-U,s:q,r:-Math.atan(Si(X))+.1*pi(V*3.3),tint:.96+.06*pi(V*2.7),room:.7}),p.push({name:"scute",x:zt(X)+B,z:-U,s:q}))}let N=P=>{let V=[],U=P==="Dot"?3:P?4:5,X=P==="Dot"?5:P?6:12;for(let B=0;B<18;B++)for(let q of[-1,1])for(let ne=0;ne<U;ne++){let he=Mi(w*5e3+B*40+ne*2+(q>0?1:0)+3),Te=(B+.25+ne%2*.5)*Mt/18,J=w*Mt+Te,_e=1.72+.2*he(),Ee=q*(7.5+ne*3.15+.2*he());V.push({m:AM(B*31+ne*7+w,SM[Yu(he()*5)],X,.17/_e),x:zt(J)+Ee,z:-Te,s:_e,r:(he()-.5)*.3})}return V};for(let P=0;P<5;P++){let V=(P+.2+b()*.6)*Mt/5,U=w*Mt+V,X=.7+b()*.9,B=(b()-.5)*2*3.6;hf(U,B)||(E.push({m:jr(w*9+P+1100,c,.06/X,f),x:zt(U)+B,z:-V,s:X,r:b()*6,y:.012}),l.push({s:U,o:B,r:X}))}let G=(P,V,U,X,B,q=0,ne=!0)=>{let he=zt(V)+U,Te=-(V-w*Mt);y.push({n:P,away:!1,v:0,x:he,z:Te,s:X,r:B-Math.atan(Si(V)),tint:.95+M()*.08,room:q}),ne&&p.push({name:P,x:he,z:Te,s:X})},L=wM.filter(P=>Yu(P/Mt)===w);for(let P of L){G("garland",P,0,1,0,0,!1);for(let V of[-1,1])G("fig",P,V*(15.4+.4*pi(P)),1.12+.08*pi(P*V),V+P,2.6)}for(let P of[-1,1])for(let V=0;V<7;V++){let U=w*Mt+(V+.5)*Mt/7;G("thicket",U,P*(21.8+.9*pi(V*2.4+w+P)),1.04+.16*pi(V*1.7+w*3+P),-P*df/2+.12*pi(V*3.1),0)}let F=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let P=0;P<12-L.length*2;P++)I(F[(P*2+w)%7],P%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let P=0;P<4;P++)I(["fig","fanpalm","fig"][P%3],P%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let P=0;P<6;P++)I("bigleaf",P%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let P=0;P<4;P++)I("hibiscus",P%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let P=0;P<8;P++)I("fern",A(),13,18.5,.8,1.35,1.1);for(let P=0;P<14;P++){let V=M()*Mt,U=w*Mt+V,X=A()*(xn+.4+M()*M()*4.5),B=.14+M()*.22;y.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][Yu(M()*3)],x:zt(U)+X,y:B*.25,z:-V,s:B,r:M()*6,room:0})}a.push(cf(s,{k:w,under:n,mats:r,models:e,kinds:g,shadows:al,blue:o,items:y,dark:p,pads:N,wet:E,cut:4,ground:P=>ul(w,P,MM,!1,bM)}))}_r(0);let d=Mi(15),x=new dt;for(let w=0;w<12;w++){let M=w/12*2*df+d()*.2-.3,b=.85+d()*.4,y=new at(Ot(e["ridge"+(1+w%2)]),r.back);y.position.set(pi(M)*262,-3,-vr(M)*262),y.rotation.y=-M,y.scale.setScalar(b),y.renderOrder=-9,x.add(y)}let _=[],S=[];for(let w=0;w<9;w++){let M=w/9*6.283+d()*.3,b=(w%3?34:56)+d()*18;_.push({m:e[w%2?"cloud1":"cloud2"],x:pi(M)*285,y:b,z:-vr(M)*285,s:1.2+d()*.8,r:-M,tint:1})}for(let w of _)w.m={...w.m,col:w.m.col.map((M,b)=>M*[.93,.7,.9,1][b&3])};for(let w=0;w<64;w++){let M=w*2.39996,b=.055+.62*Math.pow(d(),1.5),y=330;S.push({m:e.star,x:pi(M)*vr(b)*y,y:pi(b)*y,z:-vr(M)*vr(b)*y,s:1.5+d()*1.7,r:-M})}let h=new at(Ot(Zn(_)),tt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));h.frustumCulled=!1,h.renderOrder=-8.9;let u=new at(Ot(Zn(S)),tt({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));u.frustumCulled=!1,u.renderOrder=-9.6;let v=dl(bn("#3f7d63"),r.ground);return v.position.y=-2.4,s.add(x,h,u,v),uf({root:s,under:n,mats:r,chunks:a,pools:l,back:x,clouds:h,plain:v,sky:u,lod:[32,98,262,-70,-262]})}var la=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],oo=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],lo=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Ci={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},ca=Object.values(Ci).filter(i=>i.m).map(i=>i.m),Mm=i=>Object.values(Ci).find(e=>e.m===i)||{},oa={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},ao={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},aa={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},ua=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),mf=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Ls=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),pf=i=>i[0]<<16|i[1]<<8|i[2],RM=(i,e)=>Ls(i).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function gf(i){let e={},t=new Map,n=d=>e[d]||(e[d]=Ot(i[d])),s={},r=56,o=.76,a=d=>Math.floor((d/o+1)*r/2),l=d=>{if(s[d])return s[d];let{pos:x,idx:_}=i[d],S=s[d]=new Float32Array(r*r).fill(9);for(let h=0;h<_.length;h+=3){let[u,v,w]=[_[h]*3,_[h+1]*3,_[h+2]*3],M=(y,p)=>Math.hypot(x[y]-x[p],x[y+2]-x[p+2]),b=Math.min(24,Math.ceil(Math.max(M(u,v),M(v,w),M(w,u))/(o/r)));for(let y=0;y<=b;y++)for(let p=0;p<=b-y;p++){let E=y/b,A=p/b,I=1-E-A,N=a(x[u]*I+x[v]*E+x[w]*A),G=a(x[u+2]*I+x[v+2]*E+x[w+2]*A);N>=0&&G>=0&&N<r&&G<r&&(S[G*r+N]=Math.min(S[G*r+N],x[u+1]*I+x[v+1]*E+x[w+1]*A))}}return S},c={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},f=(d,x)=>{let _=`${d}<${x}`;if(e[_])return e[_];let S=i[d.slice(0,-3)],h=S.pos.slice(),[u,v,w]=c[x],M=d==="hairBunHat"?1:d==="hairMohawkHat"?.56:v;for(let b=0;b<h.length;b+=3){let y=h[b+1],p=Math.hypot(h[b],h[b+2]);if(!(y<=u))if(p<M){let E=Math.min(1,w/p);h[b]*=E,h[b+2]*=E,h[b+1]=Math.min(y,u+.05)}else h[b+1]=u+.09*Math.tanh((y-u)/.09)}return e[_]=Ot({...S,pos:h})},g=(d,x)=>{if(c[x])return f(d,x);let _=`${d}<${x}`;if(e[_])return e[_];let S=l(x),h=i[d].pos.slice();for(let u=0;u<h.length;u+=3){let v=a(h[u]*1.015),w=a(h[u+2]*1.015);if(v<0||w<0||v>=r||w>=r)continue;let M=9;for(let b=-1;b<2;b++)for(let y=-1;y<2;y++)v+b>=0&&w+y>=0&&v+b<r&&w+y<r&&(M=Math.min(M,S[(w+y)*r+v+b]));h[u+1]=Math.min(h[u+1],M-.012)}return e[_]=Ot({...i[d],pos:h})};return{get(d,x,_){let S=x?Object.keys(x):[];if(!S.length)return n(d);let h=d+JSON.stringify(x)+(_||""),u=t.get(h);if(u)return u;let v=_?g(d,_):n(d),w=new Map(S.map(b=>[pf(Ls(Ps[b])),x[b]])),M=new Uint8Array(i[c[_]?d.slice(0,-3):d].col);for(let b=0;b<M.length;b+=4){let y=w.get(M[b]<<16|M[b+1]<<8|M[b+2]);y&&(M[b]=y[0],M[b+1]=y[1],M[b+2]=y[2])}return u=new ei,u.setAttribute("position",v.attributes.position),u.setAttribute("nrm",v.attributes.nrm),u.setAttribute("col",new Cn(M,4,!0)),u.setIndex(v.index),u.boundingSphere=v.boundingSphere,t.set(h,u),u}}}var Zu=(i,e)=>{let t={};for(let n in i.paint||{})t[n]=Ls(Ps[i.paint[n]]);if(e)for(let n in i.dye||{})t[n]=RM(e,i.dye[n]);return t},Ju=(i,e)=>{let t=Ci[e.hat];return t&&t.m?i.get(t.m,Zu(t,lo[e.dye])):null};function xl(i,e,{seated:t=!1}={}){let n=new dt,s=new dt,r=new dt,o=new dt,a=h=>{let u=new at(i.get("face"),e);return u.frustumCulled=!1,h.add(u),u},l=a(n);n.add(s);let c=a(s);s.add(r,o),r.position.y=.98;let f=a(r),g=a(r),d=a(r),x=a(o),_=[-1,1].map(h=>{let u=a(s);return u.position.set(h*.27,.9,0),u});l.visible=!t,g.scale.set(1.015,1,1.015);let S={root:n,chest:s,head:r,legs:l,arms:_,back:o,hat:d,look:null,kind:null,wear(h,u){S.look=h;let v=ao[h.top]||ao.tee,w=aa[h.legs]||aa.pants,M=lo[h.dye],b=Zu(v,M),y=Ls(la[h.skin]);c.geometry=i.get(v.m,b),l.geometry=i.get(w.m,w.bare?{...Zu(w,M),skin:y}:Zu(w,M));let[p,E]=v.arm,A=I=>b[I]||Ls(Ps[I]);_.forEach(I=>{I.geometry=i.get("arm",{shirt:A(p),skin:E?A(E):y})}),f.geometry=i.get("face",{skin:y,cheek:y.map((I,N)=>Math.round(I*[.98,.76,.83][N]))}),S.kind=v.back||null,x.visible=!!v.back&&!t,x.visible&&(x.geometry=i.get("back"+v.back[0].toUpperCase()+v.back.slice(1),v.back==="cape"?{}:b),o.position.set(...em[v.back])),S.setHat(u?null:Ju(i,h),(Ci[h.hat]||{}).over,(Ci[h.hat]||{}).m)},air(h,u){if(!d.visible)return;let v=h>.02;if(d.position.y=.66*h+(v?.025*Math.sin(u*3)*h:0),d.rotation.set(.1*h,0,.1*h*Math.sin(u*2.1)),v===S.up)return;S.up=v;let w=oa[S.look.hair],M=v?null:(Ci[S.look.hat]||{}).over;g.visible=!!w&&M!=="all",g.visible&&(g.geometry=i.get(M==="top"?w+"Hat":w,{hair:Ls(oo[S.look.tint])},M==="top"&&Ci[S.look.hat].m))},setHat(h,u,v){S.up=!1,d.visible=!!h,h&&(d.geometry=h);let w=oa[S.look.hair],M=h?u:null;if(g.visible=!!w&&M!=="all",g.visible&&(g.geometry=i.get(M==="top"?w+"Hat":w,{hair:Ls(oo[S.look.tint])},M==="top"&&v)),t&&h&&S.open)d.scale.y=1,d.position.y=0;else if(t&&h){let b=h.boundingBox||(h.computeBoundingBox(),h.boundingBox),y=b.max.y>.76?.31/(b.max.y-.45):1;d.scale.y=y,d.position.y=.45*(1-y)}},sway(h,u){x.visible&&(S.kind==="cape"?o.rotation.set(-.02-u*.022-.05*Math.sin(h*9),0,.03*Math.sin(h*5)):S.kind!=="pack"?o.rotation.set(.05*Math.sin(h*7),.28*Math.sin(h*5),0):o.rotation.set(0,0,0))}};return S}var Ii=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(i=>({id:i})),co=100,_l=20,us=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function Sm(i,e){let t=(a,l)=>{let c=i.get(a),f=pf(Ls(Ps[l])),g=e[a].col,d=[],x=[],_=c.index.array;for(let S=0;S<_.length;S+=3){let h=_[S]*4;(pf([g[h],g[h+1],g[h+2]])===f?d:x).push(_[S],_[S+1],_[S+2])}return[d,x].map(S=>{let h=new ei;for(let u of["position","nrm","col"])h.setAttribute(u,c.attributes[u]);return h.setIndex(S),h})},[n,s]=t("uteFront","teal"),[r,o]=t("uteBack","tray");return{panels:n,front:s,tray:r,back:o}}function bm(){let i=["teal","tray"].map(t=>{let n=tt({lump:.45,freq:.36,paint:!0});return n.userData.own=Ls(Ps[t]).map(s=>s/255),n}),e=t=>{let n=us.find(r=>r.id===t)||us[0],s=Ls(n.c).map(r=>r/255);i.forEach((r,o)=>{let a=o===1&&!n.kind,l=a?r.userData.own:s;r.uniforms.uTint.value.set(...l.map((c,f)=>(c/r.userData.own[f])**2)),r.uniforms.uKind.value=a?0:n.kind||0})};return e("teal"),{mats:i,set:e}}var wm="outback-treasure-hunt",xf=()=>11+Math.floor(Math.random()*2),_f=()=>21+Math.floor(Math.random()*14),je={coins:0,owned:[],looks:mf.map(i=>({...i})),ute:"teal",dry:4,mist:xf(),ride:_f(),won:[],toys:[],bare:1,found:0,place:0},yr=(i,e)=>Number.isInteger(i)&&i>=0&&i<e?i:0,CM=(i,e)=>{i=i&&typeof i=="object"?i:{};let t=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:e[n];return{hat:t("hat",Ci),hair:t("hair",oa),top:t("top",ao),legs:t("legs",aa),skin:yr(i.skin,la.length),tint:yr(i.tint,oo.length),dye:i.dye===void 0?e.dye:yr(i.dye,lo.length)}};try{let i=JSON.parse(localStorage.getItem(wm));if(i&&typeof i=="object"){je.coins=Number.isInteger(i.coins)&&i.coins>=0?Math.min(i.coins,co):0;let e=[...ua,...us].filter(n=>n.price).map(n=>n.id);je.owned=Array.isArray(i.owned)?e.filter(n=>i.owned.includes(n)):[],je.found=yr(i.found,3),je.place=yr(i.place,je.found+1),i.dry!==void 0&&(je.dry=yr(i.dry,6)),Number.isInteger(i.mist)&&(je.mist=yr(i.mist,13)),Number.isInteger(i.ride)&&(je.ride=yr(i.ride,36));let t=n=>Array.isArray(n)?Ii.map(s=>s.id).filter(s=>n.includes(s)):[];je.won=t(i.won),je.toys=i.bare===1?t(i.toys).filter(n=>je.won.includes(n)):[],je.looks=mf.map((n,s)=>CM(Array.isArray(i.looks)?i.looks[s]:null,n)),us.some(n=>n.id===i.ute&&(!n.price||je.owned.includes(n.id)))&&(je.ute=i.ute)}}catch{}var Ku=0,uo=()=>{clearTimeout(Ku),Ku=0;try{localStorage.setItem(wm,JSON.stringify(je))}catch{}},Mr=()=>{Ku||(Ku=setTimeout(uo,1500))};addEventListener("pagehide",uo);document.addEventListener("visibilitychange",()=>{document.hidden&&uo()});var qt,Qs,ha;function da(){if(qt){qt.state==="suspended"&&qt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;qt=new i,Qs=qt.createGain(),Qs.gain.value=.5,Qs.connect(qt.destination);let e=qt.createOscillator(),t=qt.createOscillator(),n=qt.createBiquadFilter(),s=qt.createGain(),r=qt.createOscillator(),o=qt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(n),t.connect(n),n.connect(s),s.connect(Qs),e.start(),t.start(),r.start(),ha={o1:e,o2:t,g:s,putt:r,pg:o}}function vf(i,e){if(!qt)return;let t=qt.currentTime;ha.g.gain.setTargetAtTime(i?.075:0,t,.2),ha.pg.gain.setTargetAtTime(i?.025:0,t,.2),ha.o1.frequency.setTargetAtTime(50+e*16,t,.12),ha.o2.frequency.setTargetAtTime(100+e*32,t,.12),ha.putt.frequency.setTargetAtTime(12+e*5,t,.12)}function kt(i,e,t,n,s="sine",r=1){if(!qt)return;let o=qt.currentTime+e,a=qt.createOscillator(),l=qt.createGain();a.type=s,a.frequency.setValueAtTime(i,o),r!==1&&a.frequency.exponentialRampToValueAtTime(i*r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(Qs),a.start(o),a.stop(o+t+.02)}var IM=[523,587,659,784,880,1047,1175,1319,1568,1760],ju=i=>{let e=IM[i%10];kt(e,0,.12,.3,"triangle"),kt(e*1.5,.07,.35,.28,"triangle"),kt(e*3,.07,.25,.06)},br=()=>kt(260,0,.12,.16,"sine",2.2),qi=()=>kt(150,0,.12,.2,"sine",.6),js=()=>{kt(420,0,.09,.3,"triangle",1.5),kt(840,.06,.16,.2,"triangle")},fo=()=>[523,659,784,1047,784,1047,1319].forEach((i,e)=>{kt(i,.18+e*.1,e===6?.6:.16,.24,"triangle"),kt(i/2,.18+e*.1,.16,.12,"square")}),Em=i=>{qt&&(i?qt.suspend():qt.resume())},Qu,ho,yf=()=>{if(!Qu){Qu=qt.createBuffer(1,qt.sampleRate,qt.sampleRate);let e=Qu.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=qt.createBufferSource();return i.buffer=Qu,i.loop=!0,i};function vl(i){if(!qt||!ho&&i<.01)return;if(!ho){let n=yf(),s=qt.createBiquadFilter(),r=qt.createBiquadFilter(),o=qt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,n.connect(r),r.connect(s),s.connect(o),o.connect(Qs),n.start(),ho={g:o,v:0}}if(Math.abs(i-ho.v)<.02&&(i>0||ho.v===0))return;ho.v=i;let e=ho.g.gain,t=qt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(i*.055,t,.4),i>0&&e.setTargetAtTime(i*.016,t+4,2.5)}function Tm(i=1){if(!qt)return;let e=qt.currentTime,t=yf(),n=qt.createBiquadFilter(),s=qt.createGain();t.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),e+r)),t.connect(n),n.connect(s),s.connect(Qs),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Jn(i,e,t,n,s,r=1){if(!qt)return;let o=qt.currentTime+i,a=yf(),l=qt.createBiquadFilter(),c=qt.createGain();l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(t,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(c),c.connect(Qs),a.start(o,Math.random()*.5),a.stop(o+e+.02)}var eh=()=>{Jn(0,.7,.5,1800,500,.7),Jn(.08,.5,.25,3500,1200,.8)},Mf=()=>{kt(150,0,.55,.3,"sawtooth",.7),kt(226,.02,.5,.14,"triangle",.7)},Sf=()=>{Jn(0,.12,.7,900,300,2),kt(120,0,.14,.4,"triangle",.5),Jn(.14,.08,.4,700,300,2)},bf=()=>{for(let i=0;i<4;i++)Jn(.45+i*.32,.12,.35,650,350,2)},wf=()=>{for(let i=0;i<6;i++)Jn(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},fa=()=>{Jn(0,.25,.4,400,1500,3),kt(180,.02,.2,.35,"sine",2.6),kt(520,.2,.12,.25,"triangle",1.5)},po=()=>{kt(440,0,.16,.22,"triangle",.8),kt(330,.15,.3,.22,"triangle",.7)},Am=i=>{for(let e=0;e<i;e++)kt(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},th=i=>{for(let e=0;e<i;e++)kt(1100-e*60,e*.11,.12,.2,"triangle");kt(1320,i*.11+.05,.4,.25,"triangle"),kt(1980,i*.11+.05,.35,.12)},nh=()=>{kt(190,0,.6,.12,"sawtooth",1.7),Jn(0,.5,.12,500,900,6)},ih=()=>[1047,1319,1568,2093,2637,3136].forEach((i,e)=>kt(i,.35+e*.07,.5,.13)),sh=()=>{kt(300,0,1.1,.25,"triangle",4),kt(303,0,1.1,.15,"sine",4)},Rm=i=>{kt(i?74:86,0,.13,.42,"sine",.55),Jn(0,.06,.1,420,200,1)},Cm=()=>{for(let i=0;i<11;i++)kt(170+i*9,i*.085,.07,.1+i*.018,"triangle",.7)},Im=()=>{Jn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((i,e)=>kt(i,.04+e*.055,.5,.15,"triangle"))},Sr;function yl(i){if(!(!qt||!Sr&&i<.02)){if(!Sr){let e=qt.createOscillator(),t=qt.createOscillator(),n=qt.createGain(),s=qt.createBiquadFilter(),r=qt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,n.gain.value=9,t.connect(n),n.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(Qs),e.start(),t.start(),Sr={o:e,g:r,v:0}}Math.abs(i-Sr.v)<.015&&(i>0||Sr.v===0)||(Sr.v=i,Sr.g.gain.setTargetAtTime(i*.075,qt.currentTime,.08),Sr.o.frequency.setTargetAtTime(118+i*52,qt.currentTime,.1))}}var Pm=()=>{kt(190,0,.5,.16,"sawtooth",1.9),kt(196,.02,.5,.12,"triangle",1.9)},pa=()=>[620,740,660,800,700,900].forEach((i,e)=>kt(i,.18+e*.075,.09,.14,"triangle",1.25)),Ml=()=>{kt(120,0,.4,.26,"sawtooth",1.8),kt(300,.3,.22,.2,"triangle",.6),kt(180,.46,.25,.22,"triangle",1.7)},Lm=()=>kt(900,0,.75,.2,"triangle",.3),Ef=()=>kt(330,0,.22,.24,"triangle",2.1),Dm=()=>{Jn(0,.07,.6,1600,500,1),kt(700,0,.09,.3,"triangle",.4)},rh=()=>{kt(380,0,.35,.2,"sine",1.9),Jn(0,.2,.12,900,2200,1)},oh=()=>{bf(),kt(294,.5,.28,.22,"triangle",1.25),kt(392,.85,.5,.24,"triangle",.85)},Nm=()=>{Jn(0,.9,.35,1500,420,1.6),kt(250,0,.6,.12,"sawtooth",.6)},er=()=>{kt(210,0,.32,.3,"triangle",2.4),kt(330,.16,.22,.2,"sine",1.7)},Tf=(i,e)=>{if(i){Jn(0,2.5,.2*e,130,240,2.5);for(let t=0;t<12;t++)kt(50+t*1.2,.15+t*.17,.15,.15*e,"sawtooth",.85)}else Jn(0,1.7,.14*e,640,230,1.2),kt(420,.1,1.2,.025*e,"sine",.6)},Um=i=>{Jn(0,.5+.1*i,.1+.07*i,380+90*i,800+260*i,2.2),kt(130+26*i,0,.45+.1*i,.07+.035*i,"sawtooth",1.45)},Fm=()=>{Jn(0,.1,.45,2600,3800,1.5),Jn(.1,1.5,.75,1500,210,.7),kt(210,.1,.55,.3,"sawtooth",.4),kt(105,.12,.7,.3,"triangle",.45)},Af=i=>Jn(0,.45,.34*i,300,1500,1.1),Om=()=>{Jn(0,.07,.7,1500,900,.9),kt(520,.05,.12,.2,"triangle",1.6)},Bm=()=>{kt(150,0,.7,.13,"sawtooth",1.9),kt(230,.55,.3,.16,"triangle",1.5)},Rf=()=>{kt(880,0,.12,.2,"triangle",1.3),kt(1320,.11,.4,.22,"triangle")};var{min:PM,max:Yi,abs:Ds,sin:vn,cos:Cf,exp:Pf,floor:km,atan2:LM,PI:mi}=Math,Ns=(i,e,t)=>i<e?e:i>t?t:i,ga=(i,e,t)=>i+(e-i)*t,If=(i,e)=>1-Pf(-i*e),wr=i=>(i=Ns(i,0,1),i*i*(3-2*i)),mo=(i=0,e=0,t=0)=>new ie(i,e,t);function zm({scene:i,M:e,blob:t,G:n,act:s,X:r,Z:o,seen:a,camera:l,next:c,onward:f,met:g}){let d=new dt;i.add(d);let x=tt({lump:.55,freq:.45,round:!0}),_=tt({lump:.4,freq:.6,round:!0}),S=(ke,xe,Pe)=>{let et=new at(ke,xe);return et.frustumCulled=!1,Pe.add(et),et},h=new Hn(1,1);h.rotateX(-mi/2);let u=ke=>{let xe=S(h,Nn(t,ke),d);return xe.renderOrder=-3,xe.position.y=.07,xe},v=1.3,w=4.5,M=new dt;M.rotation.order="YXZ",M.scale.setScalar(v),d.add(M),S(Ot(e.beeBody),x,M);let b=Ot(e.beeWing),y=[0,1].map(ke=>{let xe=S(b,_,M);return xe.position.set(ke?-.42:.42,.74,0),xe}),p=u(.95),E=mo(),A=mo(),I=mo(),N=mo(),G=mo(),L=null;function F(ke,xe){let Pe=n.mode==="title",et=Pe?to[0]:c(to,30);if(M.visible=p.visible=!!et&&(Pe||Ds(et.at-n.run)<a()),!M.visible)return L=null,0;(!L||L.b!==et)&&(L={b:et,lock:null,how:null,t:0,said:!1},E.set(r(et.at)+et.side*7,5,o(et.at+1))),I.copy(E);let Ut=et.side,ct=et.at-n.run,W=(ct-w)/Yi(n.speed,4),Yt=3.5,gt=mi,Bt=0,Ae=0;if(Pe)N.set(.64+.03*vn(xe*.7),.36+.05*vn(xe*1.9),.5).unproject(l).sub(l.position).normalize().multiplyScalar(17).add(l.position),N.distanceTo(E)>8&&E.copy(N),Yt=7,gt=LM(E.x-l.position.x,E.z-l.position.z)+.35*vn(xe*.8),Bt=.14*vn(xe*2.6);else if(L.how){let oe=L.t+=ke;if(L.how==="fed"&&oe<2.6){let ce=oe-L.wait,Re=Yi(n.run+9,et.at-14);N.set(r(Re)+Ut*3.2+(ce>0?1.7*vn(ce*5.2):0),4.4+(ce>0?1.4*(1-Cf(ce*5.2)):0),o(Re)),Yt=ce>0?9:6,Bt=ce>0?.4*vn(ce*11):0}else if(L.how==="hit"&&oe<1.9){let ce=wr(oe/.7),Re=n.run+w+.2+8.3*ce;N.set(r(Re)+ga(L.lock,n.o*.4+3.4*vn(oe*4.4),ce),2+2.8*wr(oe/.45)+.6*ce*vn(oe*8),o(Re+1.5*ce*Cf(oe*4.4))),Yt=60,Bt=.55*vn(oe*4.4+1.5)}else if(L.how==="miss"&&oe<.8){let ce=L.lock-n.o;N.set(r(et.at)+L.lock+(ce<0?-1:1)*Yi(0,2.75-Ds(ce)),1.15,o(et.at)),Yt=14,gt=mi+oe*9,Bt=.4*vn(oe*20)}else N.set(r(Yi(et.at,n.run+16))+Ut*26,15,o(Yi(et.at,n.run+16))),Yt=1.7,gt=Ut>0?-mi/2:mi/2}else if(n.riding||!f()||g.has(et)){L.lock=null,L.said=!1;let oe=wr((26-ct)/14);N.set(r(et.at)+Ut*ga(6.6,4.6,oe)+.6*vn(xe*3),5+.5*oe+.4*vn(xe*2.3),o(et.at+1)),Bt=.3*oe*vn(xe*7)}else if(W>2.5)N.set(r(et.at)+Ut*(6.4+.9*vn(xe*.9)),5+.45*vn(xe*2),o(et.at+1));else if(W>.95){L.said||(L.said=!0,Pm());let oe=wr((2.5-W)/.9);N.set(r(et.at)+ga(Ut*6.4,n.o*.7+Ut*1.6,oe),5.2+1.7*oe+.25*vn(xe*9),o(et.at+1)),Yt=5,Bt=.28*oe*vn(xe*13),Ae=-.25*oe}else{L.lock===null&&(L.lock=Ns(n.o+n.vo*.12,-6.5,6.5),G.copy(E),G.z-=o(et.at));let oe=Ns((.95-W)/.95,0,1),ce=oe*oe*(2.2-1.2*oe);if(N.set(ga(G.x,r(et.at)+L.lock,wr(oe*1.15)),ga(G.y,2,ce),o(et.at)+ga(G.z,0,oe)),Yt=60,Ae=-.75*vn(PM(1,oe*1.2)*mi),ct<w+.1){let Re=Ds(n.o-L.lock)<2.3?"hit":"miss";g.add(et),L.how=Re,L.t=0,Re==="hit"?(s.spill(),s.hop(3),n.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(N.set(r(et.at)+L.lock,.3,o(et.at)),7),qi(),s.count("beemiss")),N.copy(E)}}E.lerp(N,If(Yt,ke));let $t=Ns((E.x-I.x)/Yi(ke,.001)*.05,-.6,.6);M.position.copy(E);let rt=(gt-M.rotation.y)%(2*mi);rt>mi&&(rt-=2*mi),rt<-mi&&(rt+=2*mi);let ut=If(8,ke);M.rotation.y+=rt*ut,M.rotation.z+=(Bt+$t-M.rotation.z)*ut,M.rotation.x+=(Ae-M.rotation.x)*ut;let D=.3+.62*vn(xe*47);y[0].rotation.z=D,y[1].rotation.z=mi-D;let R=E.y/Ln[1],Y=Ns(4.4-E.y*.3,1.6,3.8);return p.position.x=E.x-Ln[0]*R*.5,p.position.z=E.z-Ln[2]*R*.5,p.scale.set(Y,1,Y),Pe?0:Ns(1.15-Ds(ct)/34,0,1)*(L.lock!==null&&!L.how?1.4:1)}let P=8,V=1.16,U=1.12,X=new dt;d.add(X);let B=["#f58cc2","#a67be2","#5ea9ee"].map(ke=>Ot(cs(e.grubSeg,"grub",ke))),q=S(Ot(cs(e.grubHead,"grub","#f58cc2")),_,X),ne=(ke,xe,Pe)=>{let et=new zi(ke,xe,Pe);return et.frustumCulled=!1,X.add(et),et};q.rotation.order="YXZ";let he=B.map(ke=>ne(ke,_,3)),Te=ne(h,Nn(t,.8),P+1),J=Array.from({length:P+1},(ke,xe)=>({row:xe?he[xe%3]:null,at:km((xe-1)/3),sq:0,v:0,x:0,y:0})),_e=new hn,Ee=new Un,Ue=mo(),ee=mo(0,1,0);Te.renderOrder=-3,he.forEach((ke,xe)=>{ke.count=J.filter(Pe=>Pe.row===ke).length});let Se=null,me=.7;function ae(ke,xe){let Pe=n.mode==="title",et=Pe?null:c(no,24);if(X.visible=!!et&&Ds(et.at-n.run)<a(),!X.visible){Se=null;return}if(!Se||Se.g!==et){Se={g:et,o:-8.5,over:null,t:0,shy:0,f:n.f};for(let Y of J)Y.sq=Y.v=0}let Ut=et.dir,ct=(n.run-et.at)*n.f,W=-ct/Yi(n.speed,4);Se.f!==n.f&&!(n.turn>0)&&(Se.f=n.f,Ds(ct)>5&&(Se.over=null,Se.t=0));let Yt=no.indexOf(et),gt=0;n.f<0?gt=ct>8||Se.o>me+.4?1.6:0:ct<-9?gt=Ns((me-Se.o)/Yi(W-.7,.15),0,2.4):ct>8&&(gt=1.6),Se.o+=gt*ke,Se.over===null&&ct>-4.6&&(Se.over=!n.riding&&Ut*n.o<Se.o+2&&Ut*n.o>Se.o-11,Se.over||s.count("dodge")),Se.over&&Se.t===0?ct<-2.2?(n.y=Yi(n.y,.75*wr((ct+4.6)/2.4)),n.vy=0,n.nose=.42):(Se.t=.001,n.y=Yi(n.y,.75),n.vy=6.6,n.nose=0,s.party(1.1),er(),pa(),s.count("bounce")):Se.t>0&&(Se.t+=ke);let Bt=Se.over===!1&&ct>-8&&ct<5?Yi(0,Se.o+2.1-Ut*n.o):0;Se.shy+=(Bt-Se.shy)*If(14,ke);let Ae=xe*5.2,$t=Ns(gt,0,1),rt=Se.t>0?Pf(-Se.t*1.6):0,ut=o(et.at),D=r(et.at);J.forEach((Y,oe)=>{let ce=Se.o-Se.shy*Pf(-oe*.5)-(oe?1.36+(oe-1)*V:0)-.1*vn(Ae-oe*.8)*$t,Re=D+Ut*ce,Le=Se.over&&ct>-3.4&&ct<2.8&&Ds(Ut*ce-n.o)<1.7?.42*wr((ct+3.4)/1.6):0;Y.v+=((Le-Y.sq)*260-Y.v*11)*ke,Y.sq+=Y.v*ke;let re=Ns(Y.sq,-.25,.5),Q=ut+.45*vn(oe*.75+.6)*(oe?1:0),Oe=.16*Yi(0,vn(Ae-oe*.8))*$t+rt*.3*Ds(vn(Se.t*13-oe*.7));Y.x=Re,Y.y=Oe,Ue.set(U*(1+re*.55),U*(1-re),U*(1+re*.55)),Y.row?Y.row.setMatrixAt(Y.at,_e.compose(A.set(Re,Oe,Q),Ee.setFromAxisAngle(ee,-Ut*mi/2),Ue)):(q.position.set(Re,Oe,Q),q.scale.copy(Ue)),Te.setMatrixAt(oe,_e.compose(A.set(Re-.35,.07,Q-.2),Ee.identity(),Ue.set(oe?2.5:2.9,1,oe?2.4:2.8)))});for(let Y of[...he,Te])Y.instanceMatrix.needsUpdate=!0;let R=wr((ct+24)/12)*(ct<6?1:0);q.rotation.y=-Ut*mi/2*(1-R)+-Ut*mi*.92*R,q.rotation.x=.1*vn(xe*2.3)*$t,q.rotation.z=rt*.25*vn(Se.t*12),!(!n.riding||ct<-3||ct>3||Se.t)&&(Se.t=.001,pa())}let m=58,Je=["#f58cc2","#5ea9ee","#ffb04a"].map(ke=>Ot(cs(e.flutter,"flutter",ke))),$e=Ot(e.flutterBody),Nt=[0,1,2].map(ke=>{let xe=new dt,Pe=[0,1].map(()=>S(Je[ke%3],_,xe));return S($e,_,xe),xe.rotation.order="YXZ",d.add(xe),Pe[0].position.x=.05,Pe[1].position.x=-.05,{g:xe,w:Pe,shade:u(.6)}}),yt=(ke,xe)=>{let Pe=vn(ke*91.7+xe*47.3)*9301.7;return Pe-km(Pe)};function Vt(ke,xe){let Pe=n.mode==="title"||n.back?130:8,et=Math.ceil((n.s-Pe)/m),Ut=vt.uWet.value>0;Nt.forEach((ct,W)=>{let Yt=et+((W-et)%3+3)%3,gt=(Yt%11+11)%11,Bt=Yt*m;if(ct.g.visible=ct.shade.visible=!Ut&&Ds(Bt-n.s)<a(),!ct.g.visible)return;let Ae=xe*.7+gt*2,$t=Yt%2?1:-1,rt=zt(Bt)+$t*(8.6+1.2*yt(gt,1))+1.7*vn(Ae),ut=3.4+1.6*yt(gt,2)+.7*vn(Ae*2.1)+.12*vn(xe*15+W),D=-Bt+1.7*Cf(Ae*.8),R=.95*Ds(vn(xe*8.5+W*1.3))+.12;ct.g.position.set(rt,ut,D),ct.g.rotation.set(.5,Ae*.6+gt,.2*vn(Ae)),ct.g.scale.setScalar(1.15),ct.w[0].rotation.z=R,ct.w[1].rotation.z=mi-R,ct.shade.position.set(rt-Ln[0]*ut*.6,.07,D-Ln[2]*ut*.6),ct.shade.scale.set(1.5,1,1.5)})}return{root:d,step(ke,xe){let Pe=F(ke,xe);ae(ke,xe),Vt(ke,xe),yl(Pe)},fresh(){L=Se=null,yl(0)},hungry(ke){let xe=L&&!L.how&&!g.has(L.b)&&M.visible?L.b:null,Pe=xe?(xe.at-n.run-w)/Yi(n.speed,4):9;return Pe<ke&&Pe>.12?xe:null},feed(ke){L.how="fed",L.t=0,L.wait=ke},mouth(ke){return ke.set(E.x,E.y-.5,E.z)},shift(ke){E.z+=ke},drift(ke){return no.forEach((xe,Pe)=>{let et=xe.at-n.run;et<34&&et>-5&&(ke=n.plan.grub===Pe?Ns(ke,-1,0)*xe.dir:xe.dir*5.6)}),to.forEach(xe=>{let Pe=xe.at-n.run;Pe<24&&Pe>-3&&(ke=0)}),ke},showAll(ke){for(let xe of d.children)xe.visible=ke},test:{get fly(){return L},get walk(){return Se},bee:M,parts:J,p:E}}}var{min:go,max:bi,abs:Pi,sin:mn,cos:Us,exp:Df,floor:Lf,atan2:Hm,PI:Er,random:Kn,hypot:Vm}=Math,ah=Qt*2+Ks,Fs=(i,e,t)=>i<e?e:i>t?t:i,Tr=(i,e,t)=>i+(e-i)*t,hs=(i,e)=>1-Df(-i*e),ds=i=>(i=Fs(i,0,1),i*i*(3-2*i)),Ar=(i=0,e=0,t=0)=>new ie(i,e,t),Nf=2.1;function Gm({scene:i,M:e,blob:t,sheet:n,geo:s,G:r,act:o,X:a,Z:l,seen:c,camera:f,next:g,onward:d,met:x}){let _=new dt;i.add(_);let S=tt({lump:.42,freq:.55,round:!0}),h=tt({lump:.5,freq:.13,round:!0}),u=(z,ve,se)=>{let Ie=new at(typeof z=="string"?Ot(e[z]):z,ve);return Ie.frustumCulled=!1,se.add(Ie),Ie},v=new Hn(1,1);v.rotateX(-Er/2);let w=(z,ve,se,Ie=_)=>{let Ke=new zi(z,ve,se);return Ke.frustumCulled=!1,Ie.add(Ke),Ke},M=z=>{let ve=al[z],se=12,Ie=new Hn(ve*2,ve*2,se,se),Ke=Object.keys(al).indexOf(z),st=Ie.attributes.uv;Ie.rotateX(-Er/2);for(let Rt=0;Rt<st.count;Rt++)st.setXY(Rt,(Ke%4+st.getX(Rt))/4,(3-Lf(Ke/4)+st.getY(Rt))/4);let ht=u(Ie,Nn(n,.6),_);return ht.position.y=.06,ht.renderOrder=-4,ht},b=new hn,y=new Un,p=new Ti,E=Ar(),A=Ar(),I=Ar(),N=()=>r.mode==="collect"||r.mode==="both",G=(z,ve)=>{let se=mn(z*91.7+ve*47.3)*9301.7;return se-Lf(se)},L=(z,ve,se,Ie,Ke,st,ht=0,Rt=0,Ve=0)=>z.setMatrixAt(ve,b.compose(A.set(se,Ie,Ke),y.setFromEuler(p.set(ht,Rt,Ve)),E.set(st,st,st))),F=44,P=["#46a04a","#7dc84c"].map(z=>w(Ot(cs(e.jungleLeaf,"jungle",z)),S,F/2)),V=Array.from({length:F},()=>({t:9,life:1}));function U(z,ve,se,Ie,Ke,st,ht=0){for(let Rt of V){if(!z)break;if(Rt.t<Rt.life)continue;z--;let Ve=Kn()*6.283;Object.assign(Rt,{t:0,life:1.1+Kn()*.8,x:ve+(Kn()-.5)*Ke,y:se+(Kn()-.5)*Ke*.6,z:Ie+(Kn()-.5)*2,vx:Us(Ve)*st,vy:st*(.3+Kn()*.7),vz:mn(Ve)*st+ht,r:Kn()*6,w:(Kn()-.5)*12,k:.32+Kn()*.3,fall:ht?1.5:7})}}function X(z){let ve=[0,0];V.forEach((se,Ie)=>{if(se.t+=z,se.t>=se.life)return;se.vy-=se.fall*z,se.vx*=Df(-.8*z),se.x+=se.vx*z,se.y=bi(.1,se.y+se.vy*z),se.z+=se.vz*z,se.r+=se.w*z;let Ke=Ie%2;L(P[Ke],ve[Ke]++,se.x,se.y,se.z,se.k*go(1,se.t*8,(se.life-se.t)*4),se.r,se.r*.7,se.r*.4)}),P.forEach((se,Ie)=>{se.count=ve[Ie],se.visible=ve[Ie]>0,se.instanceMatrix.needsUpdate=!0})}let B={p:0,swell:0,wind:0},q=null;function ne(z){let ve=B.p%1;B.p+=z/6.8;let se=B.p%1,Ie=se<.42?ds(se/.42):1-ds((se-.5)/.42),Ke=ah-r.run,st=r.mode==="title"?.35:ds((170-Ke)/95),ht=r.mode==="title"?.35:.35+.65*ds((190-Ke)/150);!(q&&q.big>0)&&Ae.wake<.2&&(se<ve&&Tf(!0,ht),ve<.5&&se>=.5&&Tf(!1,ht));let Rt=q?q.big:0;B.swell+=(Rt-B.swell)*hs(Rt>B.swell?3:9,z),B.wind+=((q?q.wind:0)-B.wind)*hs(q&&q.wind>0?14:3,z),vt.uHeave.value.set((.75+1.75*Ie)*(1-.8*st)+1.5*B.swell,0,.0028,B.wind*(1+.13*mn(vt.uTime.value*11)))}let he=1.12,Te=-1.7,J=(z,ve)=>{let se=new dt,Ie=new dt;_.add(se),se.scale.setScalar(z),se.add(Ie),u(Ot(ve?ve(e.walker):e.walker),S,Ie);let Ke=new dt;Ke.position.set(0,2.9,.93),Ie.add(Ke);let st=u("walkerEyes",S,Ke),ht=u("walkerLids",S,Ke),Rt=[-.5,.5].map(k=>{let le=u("walkerLeg",S,se);return le.position.x=k,le}),Ve=[-1,1].map(k=>{let le=u(Ot(ve?ve(e.walkerArm):e.walkerArm),S,Ie);return le.position.set(k*.82,2.95,.15),le.rotation.y=k<0?Er:0,le});return{g:se,body:Ie,eyes:st,lids:ht,legs:Rt,arms:Ve,size:z,shade:M("walker"),up:0,vu:0,eye:0,raise:[0,0]}},_e=z=>{let ve=z.col.slice();for(let se=0;se<ve.length;se+=4){let[Ie,Ke,st]=[ve[se],ve[se+1],ve[se+2]];if(Ke>Ie*1.15&&Ke>110){let ht=Fs((Ie-40)/75,0,1);ve[se]=Tr(214,255,ht),ve[se+1]=Tr(96,146,ht),ve[se+2]=Tr(190,214,ht)}}return{...z,col:ve}},Ee=J(he,null),Ue=J(.52,_e),ee=null,Se=new dt,me=tt({lump:.5,freq:.62,glow:.1});_.add(Se),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([z,ve,se],Ie)=>{let Ke=u(s.coin,me,Se);Ke.position.set(z,ve,se),Ke.rotation.z=[0,.35,-.35][Ie]});let ae=0;function m(z,ve,se,Ie,Ke,st,ht,Rt,Ve,k,le){z.vu+=(((Rt?1:0)-z.up)*150-z.vu*11)*Ve,z.up+=z.vu*Ve,z.eye+=((Rt?1:0)-z.eye)*hs(11,Ve);let ue=Fs(z.vu*.035,-.12,.12),ye=mn(k*.9+z.size*9)>.988;z.g.position.set(ve,Ie,se),z.g.rotation.y=Ke,z.body.position.y=z.up+.1*Pi(mn(ht))*st,z.body.rotation.z=.09*mn(ht)*st+.02*mn(k*1.1),z.body.scale.set(1-ue*.5,1+ue,1-ue*.5),z.eyes.visible=z.eye>.15&&!ye,z.eyes.scale.set(1,bi(.12,z.eye),1),z.lids.visible=!z.eyes.visible,z.legs.forEach((Ge,Ze)=>{let lt=ht+Ze*Er;Ge.position.y=z.up+bi(0,Us(lt))*.22*st,Ge.rotation.x=mn(lt)*.55*st,Ge.visible=z.up>.05}),z.arms.forEach((Ge,Ze)=>{let lt=le&&le[0]===(Ze?1:-1)?le[1]:0;z.raise[Ze]+=(lt-z.raise[Ze])*hs(12,Ve),Ge.rotation.z=-1.25+.25*mn(ht+Ze*Er)*st+z.raise[Ze]}),z.shade.position.set(ve,.06,se),z.shade.scale.setScalar(z.size*(1-go(.5,Ie*.08)))}function Je(z,ve){let se=r.mode==="title"?null:g(so,26),Ie=!!se&&Pi(se.at-r.run)<c();for(let _t of[Ee,Ue])_t.g.visible=_t.shade.visible=Ie;if(!Ie){ee=null,ae=0,Se.visible=!1;return}if(!ee||ee.g!==se){ee={g:se,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let _t of[Ee,Ue])_t.up=_t.vu=_t.eye=0}let Ke=se.dir,st=(r.run-se.at)*r.f,ht=-st/bi(r.speed,4),Rt=st>-54||ee.said;Rt&&!ee.said&&(ee.said=!0,Bm()),ee.f!==r.f&&!(r.turn>0)&&(ee.f=r.f,Pi(st)>7&&(ee.how=null,ee.five=!1));let Ve=0;ee.how==="bump"?Ve=Fs((ee.aside-ee.o)*9,-15,15):Ee.up>.8&&(Ve=r.f<0||st>6?ee.o<12.5?2.4:0:st<-6.5?Fs((Te-ee.o)/bi(ht-.6,.15),0,3.6):0),ee.o+=Ve*z,ee.stride+=(2+go(9,Pi(Ve))*2.2)*z*(Pi(Ve)>.05?1:0);let k=Ke*r.o,le=k>ee.o+2.3||k<ee.o-5.6,ue=d()&&!r.riding&&(!x.has(se)||ee.five);ee.calm=bi(0,(ee.calm||0)-z),!ee.how&&st>-5&&(ee.how="pass",le&&ue&&!ee.five&&o.count("dodge")),!N()&&ee.how==="pass"&&le&&ue&&!ee.five&&st<-1&&(ee.five=!0,x.add(se)),Rt&&[[0,0,r.riding?2.7:2.15],[-3.5,1.1,r.riding?2.3:1.7]].forEach(([_t,C,H])=>{let te=k-(ee.o+_t),$=-3.6-C*r.f-(r.riding?.6:0),K=te<0?-1:1;if(!(Pi(te)>=H||ee.y>2||st<$||st>2.4)){if(st>-1.6){r.o+=Ke*K*(H-Pi(te))*hs(16,z),r.vo*Ke*K<0&&(r.vo=0);return}ee.calm>0||(ee.calm=.7,ee.how="bump",ee.five=!1,ee.aside=r.f<0?bi(ee.o,k+8):go(ee.o-2,k-4.6),ee.vy=7.5,Ee.vu-=7,Ue.vu-=7,o.bump(),U(16,a(se.at)+Ke*ee.o,4.6,l(se.at)+1.5*r.f,4,4),x.has(se)||o.spill(),x.add(se),pa(),o.count("bump"))}}),(ee.vy||ee.y>0)&&(ee.vy-=25*z,ee.y+=ee.vy*z,ee.y<=0&&(ee.y=ee.vy=0,Ee.vu-=5,Ue.vu-=5,qi())),ee.five&&!ee.done&&st>-.8&&(ee.done=!0,o.hand(I),U(9,I.x,I.y,I.z,.8,3.4),Om(),o.treat(Se.position,3),o.party(1.1),o.count("five"),Ee.vu+=6,Ue.vu+=7);let ye=Fs(Pi(Ve),0,1),Ge=ds((st+26)/16)*(st<5?1:0),Ze=Ke*Tr(.95,.12,Ge)*(ye||Ge?1:.3),lt=Rt&&Ee.up>.6&&st<1.6&&!r.riding&&d()&&ee.how!=="bump",Ct=lt?[Ke,ee.five&&st>-3.4?.36:1.15+.12*mn(ve*8)]:st>0&&st<14?[Ke,1.7+.35*mn(ve*9)]:null,fe=a(se.at)+Ke*ee.o,be=l(se.at);m(Ee,fe,be,ee.y,Ze,ye,ee.stride,Rt,z,ve,Ct);let xt=lt&&!ee.done&&(ee.five||!x.has(se));if(ae+=((xt?1:0)-ae)*hs(xt?9:30,z),Se.visible=ae>.03,Se.visible){let _t=Ee.arms[Ke>0?1:0];_t.updateWorldMatrix(!0,!1),_t.localToWorld(Se.position.set(2,1.25,0)),Se.position.y+=.35,Se.position.z+=.65,Se.rotation.set(0,.5*mn(ve*2.2),.05*mn(ve*3)),Se.scale.setScalar(1.5*ae)}let pt=ee.o-3.5,At=ee.o>-10.9?ye:0;m(Ue,a(se.at)+Ke*pt,be+1.1,ee.y*.8+.22*Pi(mn(ee.stride*1.9))*At,Ze,At,ee.stride*1.9,Rt&&st>-48,z,ve+1,st>-20&&st<14?[Ke,1.6+.4*mn(ve*11)]:null)}let $e=[Ar(),Ar(),Ar(),Ar()],Nt=new dt;_.add(Nt),u("crocTail",tt({lump:.5,freq:.3,round:!0,neck:$e}),Nt);let yt=9,Vt=w(v,Nn(t,.62),yt);Vt.renderOrder=-3;let ke=17.5,xe=null,Pe=Ar();function et(z,ve){let se=r.mode==="title"?null:g(ro,26),Ie=!!se&&Pi(se.at-r.run)<c();if(Nt.visible=Vt.visible=Ie,!Ie){xe=null;return}(!xe||xe.q!==se)&&(xe={q:se,how:null,phi:1.1,h:1.2,jump:!1,n:0});let Ke=se.side,st=(r.run-se.at)*r.f,ht=-st/bi(r.speed,4),Rt=d()&&!xe.how&&!x.has(se),Ve=.55,k=17.8;xe.jump&&Rt&&o.hang(ht);let le=(xe.how?-1:1)*(1.1+.1*mn(ve*1.3)),ue=1.1+.45*mn(ve*1.9),ye=4,Ge=3.2,Ze=Ke*r.o>-1.7;if(Rt&&ht<3.6&&ht>Ve){let be=(3.6-ht)*2.75;le=1-.42*(.5-.5*Us(be)),ue=5+.5*mn(be),Ge=6.4,ye=7;let xt=Lf(be/Er);xt>xe.n&&(xe.n=xt,xt%2&&Af(.5))}else if((Rt||xe.how)&&ht<=Ve&&ht>-Ve){xe.sung||(xe.sung=!0,Af(1));let be=(Ve-ht)/(2*Ve);le=Tr(1,-1,ds(be)),ue=Tr(4.4,r.riding?.9:N()&&(Ze||xe.jump)?2.75:1.35,ds(be*2.6)),Ge=4.6,ye=40}Rt&&r.riding&&ht<.36&&(xe.leap||(xe.leap=!0,o.hop(6.6))),Rt&&ht<.03&&(x.add(se),r.riding?xe.how="over":xe.jump?(xe.how="over",o.mateHead(I),o.treat(I.setY(I.y-1),3),o.party(1.2),o.count("over")):Ze?(xe.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,er(),sh(),o.count("swish")):(xe.how="miss",o.count("missed")));let lt=hs(ye,z);xe.phi+=(le-xe.phi)*lt,xe.h+=(ue-xe.h)*lt,xe.arch=(xe.arch??Ge)+(Ge-(xe.arch??Ge))*hs(ye,z);let Ct=xe.phi,fe=.1*mn(ve*2.1);Nt.position.set(a(se.at)+Ke*ke,0,l(se.at)),Nt.rotation.y=Ke*Er/2,$e[0].set(0,-.2,0),$e[1].set(Ke*mn(Ct*.35)*k*.3,xe.arch,-Us(Ct*.35)*k*.3),$e[2].set(Ke*mn(Ct*.75+fe)*k*.72,xe.arch*.75+xe.h*.4,-Us(Ct*.75+fe)*k*.72),$e[3].set(Ke*mn(Ct)*k,xe.h,-Us(Ct)*k);for(let be=0;be<yt;be++){let xt=(be+.5)/yt,pt=1-xt;Pe.set(0,0,0).addScaledVector($e[0],pt*pt*pt).addScaledVector($e[1],3*pt*pt*xt).addScaledVector($e[2],3*pt*xt*xt).addScaledVector($e[3],xt*xt*xt);let At=Nt.position.x+Ke*Pe.z,_t=Nt.position.z-Ke*Pe.x,C=Pe.y/Ln[1],H=Tr(4.2,2,xt)*(1+Pe.y*.05);Vt.setMatrixAt(be,b.compose(A.set(At-Ln[0]*C*.6,.075,_t-Ln[2]*C*.6),y.identity(),E.set(H,1,H)))}Vt.instanceMatrix.needsUpdate=!0}let Ut=new dt;_.add(Ut);let ct=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([z,ve,se])=>{let Ie=u("curl",tt({lump:.4,freq:.6,round:!0,glow:.16}),Ut);return Ie.position.set(z,ve,0),Ie.scale.setScalar(se),Ie}),W=u(v,Nn(t,.7),_);W.renderOrder=-3,W.position.y=.07;let Yt=u(s.hatBush,S,_),gt={t:9};function Bt(z,ve){let se=r.mode==="title"?null:g(gl,24);if(Yt.visible=gt.t<2,Yt.visible){let k=gt.t+=z,le=go(1,k/1.7);Yt.position.set(gt.x+gt.s*4.5*le,gt.y+5.5*k-2.2*k*k,gt.z+(4+9*k)*k),Yt.rotation.set(k*5,k*7,k*3),Yt.scale.setScalar(go(1,(2-k)*4))}if(!se||Pi(se.at-r.run)>110){q=null,Ut.visible=W.visible=!1;return}(!q||q.q!==se)&&(q={q:se,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let Ie=q,Ke=(se.at-r.run)/bi(r.speed,4);if(d()&&!Ie.how&&!x.has(se)){for(let[k,le,ue]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])Ke<le&&Ie.n<k&&(Ie.n=k,Ie.big=ue,Ie.wind=-.35*k,Um(k));Ke<1.55&&Ie.n===3&&(Ie.n=4,Ie.big=0,Ie.wind=1.5,Ie.t=0,r.quake=1,Fm(),re.wake=3,Ie.lock=Fs(r.o+r.vo*.15,-6,6)),Ie.n<4&&Ie.n>1&&Kn()<z*9*Ie.n&&U(1,a(r.run+8)+(Kn()-.5)*22,2+Kn()*4,l(r.run+4+Kn()*16),1,.6,-13),Ie.n===4&&Ke<.02&&(Ie.how=r.riding?"pass":Pi(r.o-Ie.lock)>2.7?"miss":Ie.held?"held":"blown",x.add(se),Ie.how==="held"?(o.mateHead(I),o.treat(I.setY(I.y+.8),3),o.party(1.2),pa(),o.count("held")):Ie.how==="blown"?(o.mateHead(I),r.shock=1.4,o.slow(5,.9),U(8,I.x,I.y,I.z,2,3),po(),r.hat?(Yt.geometry=s[r.hat],Object.assign(gt,{t:0,x:I.x,y:I.y,z:I.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!Ie.how&&Ie.n<4&&(Ie.n=0,Ie.big=Ie.wind=0);if(Ie.n===4&&(Ie.t+=z,Ie.wind=1.5*Df(-bi(0,Ie.t-.9)*2.4),Ie.t<1.5)){for(let k=0;k<2;k++)if(Kn()<.55){let le=34+Kn()*14;U(1,a(r.run+le)+(Kn()-.5)*26,1+Kn()*5,l(r.run+le),1,1.2,30+Kn()*10)}}let ht=Ie.n===4?Ie.how?Ie.t0=(Ie.t0??0)-z*34:Ke*(bi(r.speed,4)+24):99;if(Ut.visible=W.visible=Ie.n===4&&ht>-22&&ht<60&&Ie.lock!==null,!Ut.visible)return;let Rt=r.run+ht,Ve=go(1,Ie.t*5);Ut.position.set(a(Rt)+Ie.lock,1.75+.15*mn(ve*17),l(Rt)),Ut.scale.setScalar(1.25*Ve),ct.forEach((k,le)=>{k.rotation.z=-ve*(9+le*2)+le}),W.position.x=Ut.position.x,W.position.z=Ut.position.z,W.scale.set(5*Ve,1,3.4*Ve),Kn()<z*26&&U(1,Ut.position.x,1.6,Ut.position.z,3,2,20)}let Ae={wake:0,look:[0,0],lids:[.42,.42]},$t=new dt;_.add($t);let rt=u("crocFace",h,$t),ut=u("crocFaceFar",h,$t),D=M("crocFace"),R=.46,Y=tt({lump:.18,freq:.3,round:!0,glow:.06}),oe=[-5.1,5.1].map(z=>{let ve=new dt;ve.position.set(z,6.7,-4.6),$t.add(ve);let se=u("crocEye",Y,ve),Ie=u("crocLid",h,ve);return se.rotation.order="YXZ",{g:ve,ball:se,lid:Ie,open:0,v:0}}),ce=w(Ot(e.zed),tt({lump:.4,freq:.6,round:!0,glow:.22}),3);function Re(z,ve){let se=ah-r.run,Ie=r.mode!=="title"&&se<c();if($t.visible=D.visible=ce.visible=Ie,!Ie){Ae.wake=0;return}let Ke=a(ah),st=l(ah)-ff,ht=r.chestT||0,Rt=r.stage;rt.visible=se<90,ut.visible=!rt.visible,$t.position.set(Ke,0,st),D.position.set(Ke,.06,st),$t.scale.set(1,1+.018*mn(B.p*2*Er-.6),1);let Ve=0,k=0;if(Rt==="go")Ve=se<46&&se>27?.34:0;else if(Rt==="chest")Ve=ht>2&&ht%4>2.9?.3:0;else if(Rt==="open")Ve=ht<.8?0:1,ht>2.05&&ht<2.4&&(Ve=0),ht>.8&&ht<.8+z*1.5&&nh(),ht>2.05&&ht<2.05+z*1.5&&Rf();else if(Rt==="end"){let ue=(ht+.6)%5;Ve=ue>4.4&&ue<4.7?0:.85,ue>4.4&&ue-z<=4.4&&Rf()}else Rt==="leap"&&(Ve=ht<2.7?1:0,k=ht<2.6?1:0);let le=Rt==="open"?ht>.7:Rt==="end"||Rt==="leap"&&ht<2.7;Ae.wake+=((le?1:0)-Ae.wake)*hs(5,z),Rt==="open"&&ht>.6&&!Ae.told&&(Ae.told=!0,re.wake=6),Rt==="go"&&(Ae.told=!1),I.set(a(r.run)+r.o,1.6,l(r.run)),oe.forEach((ue,ye)=>{let Ge=ye?Ve:k;ue.v+=((Ge-ue.open)*190-ue.v*22)*z,ue.open+=ue.v*z,ue.lid.rotation.x=Tr(R,-.72,Fs(ue.open,0,1.1));let Ze=I.x-(Ke+ue.g.position.x),lt=I.y-6.7,Ct=I.z-(st-4.6),fe=Fs(Hm(Ze,Ct),-.45,.45),be=Fs(-Hm(lt,Vm(Ze,Ct)),-.2,.26),xt=hs(6,z);ue.ball.rotation.y+=(fe-ue.ball.rotation.y)*xt,ue.ball.rotation.x+=(be-ue.ball.rotation.x)*xt});for(let ue=0;ue<3;ue++){let ye=(ve/5.4+ue/3)%1,Ge=ds(ye*5)*ds((1-ye)*4)*(1-Ae.wake)*(.8+1.7*ye);L(ce,ue,Ke+8.6+3.2*ye+.7*mn(ye*9+ue),9.4+9*ye,st-3+2*ye,Ge,0,.25*mn(ve+ue),.22*mn(ve*1.4+ue*2))}ce.instanceMatrix.needsUpdate=!0}let Le=tt({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),re={wake:0,next:9,flick:0},Q=new dt;_.add(Q);let Oe=["moonCat","moonShut","moonOpen","moonTail"].map(z=>{let ve=u(z,Le,Q);return ve.renderOrder=-9.5,ve}),[,Ye,O,pe]=Oe;pe.position.set(2.7,-4,-.6);let De=[.05,.088,4.9],ze=[-1.925,.034,3.3];Q.rotation.order="YXZ";function We(z,ve){Q.visible=vt.uStorm.value<.3&&!vt.uMist.value,vt.uMoon.value=Q.visible?1:0;let[se,Ie,Ke]=r.mode==="title"?ze:De;I.set(mn(se)*Us(Ie),mn(Ie),-Us(se)*Us(Ie)),vt.uSunDir.value.copy(I),Q.position.copy(f.position).addScaledVector(I,300),Q.rotation.set(Ie,-se,0),Q.scale.setScalar(Ke),re.wake=bi(0,re.wake-z),(re.next-=z)<0&&(re.next=13+Kn()*10,re.wake=bi(re.wake,1.8));let st=re.wake>0;re.flick+=((st?1:0)-re.flick)*hs(4,z),O.visible=st,Ye.visible=!st,pe.rotation.z=.16*re.flick*mn(ve*2.6)}let He=24,ft=3.4,ge=w(Ot(e.crumbFar),tt({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),He);function St(z){if(ge.visible=vt.uWet.value===0,!ge.visible)return;let ve=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/ft);for(let se=0;se<He;se++){let Ie=ve+((se-ve)%He+He)%He,Ke=(Ie%141+141)%141,st=Ie*ft,ht=z*(.5+.3*G(Ke,3))+Ke,Rt=zt(st)+(Ke%2?1:-1)*(6.4+5*G(Ke,1))+1.3*mn(ht),Ve=ds((Pi(st-r.s)<72?72-Pi(st-r.s):0)/14)*ds((Vm(Rt-f.position.x,-st-f.position.z)-4)/4);L(ge,se,Rt,1.2+2.6*G(Ke,2)+.6*mn(ht*1.7),-st+1.2*Us(ht*.9),(.2+.09*mn(z*2.2+Ke*2))*Ve)}ge.instanceMatrix.needsUpdate=!0}function Qe(){if(!d()||r.stage!=="go"||!N()||r.riding)return null;let z=bi(r.speed,4);if(xe&&!xe.how&&!xe.jump&&!x.has(xe.q)&&Nt.visible){let ve=(xe.q.at-r.run)/z;if(ve<1.7&&ve>.08&&xe.q.side*r.o>-2.4)return{kind:"jump",tb:ve}}if(q&&!q.how&&!q.held&&!x.has(q.q)&&q.n>2)return{kind:"hold"};if(ee&&!ee.how&&!ee.five&&!x.has(ee.g)){let ve=r.run-ee.g.at,se=-ve/z;if(se<2.2&&se>.1&&ee.g.dir*r.o>ee.o+2.3)return{kind:"five"}}return null}function Xe(){let z=Qe();return z?(o.count("fed"),z.kind==="jump"?(xe.jump=!0,o.leap(bi(0,z.tb-.45)),"jump"):z.kind==="hold"?(q.held=!0,Ml(),"hold"):(ee.five=!0,x.add(ee.g),rh(),"five")):!1}return{root:_,step(z,ve){ne(z),Je(z,ve),et(z,ve),Bt(z,ve),Re(z,ve),We(z,ve),St(ve),X(z)},fresh(){ee=xe=q=null,gt.t=9,Yt.visible=!1;for(let z of V)z.t=9;for(let z of oe)z.open=z.v=0;Ae.wake=0,re.wake=0,B.swell=B.wind=0,_.visible=r.place===2,r.place!==2&&(vt.uHeave.value.set(0,0,0,0),vt.uSunDir.value.copy(ll),vt.uMoon.value=0)},shift(z){for(let ve of V)ve.z+=z;gt.z+=z},meal:Qe,press:Xe,get five(){let z=Qe();return z&&z.kind==="five"||ee&&ee.five&&r.run-ee.g.at<.8?-ee.g.dir:0},get holding(){return!!q&&q.held&&!q.how},drift(z){return so.forEach(ve=>{let se=ve.at-r.run;se<36&&se>-5&&(z=ve.dir*1.5)}),ro.forEach(ve=>{let se=ve.at-r.run;se<32&&se>-4&&(z=ve.side*1.2)}),gl.forEach(ve=>{let se=ve.at-r.run;se<30&&se>-4&&(z=0)}),z},coinAt(z){let ve=so.find(Ie=>z>Ie.at-28&&z<Ie.at+10);if(ve)return ve.dir*3.6;let se=ro.find(Ie=>z>Ie.at-28&&z<Ie.at+9);return se?-se.side*3.6:0},showAll(z){for(let ve of _.children)ve.visible=z;z&&(_.visible=O.visible=Ye.visible=!0)},test:{get walk(){return ee},get lash(){return xe},get blow(){return q},face:Ae,moon:re,mum:Ee,kid:Ue,tail:Nt,head:$t,eyes:oe,cat:Q,lungs:B,leaves:V,puff:Ut,hat:Yt}}}var Wn=Qt*2+Ks,_o=[{at:eo,side:-1},{at:eo+Qt,side:1}],Cr=[{at:Ai,sharks:1},{at:Ai+Qt,sharks:2}],xa=[{at:xr},{at:xr+Qt}];var Uf=i=>i.place?[]:Cr,Wm=Wn-8.5,lh=1.7,Xm=1,DM=8.5,Sl=2.5,qm=5,{min:tr,max:Gn,abs:On,sin:Pt,cos:xo,exp:Zm,atan2:NM,asin:UM,floor:ch,PI:Qn,random:Li,sign:FM}=Math,ri=(i,e,t)=>i<e?e:i>t?t:i,Rr=(i,e,t)=>i+(e-i)*t,Os=(i,e)=>1-Zm(-i*e),Di=i=>(i=ri(i,0,1),i*i*(3-2*i)),Bn=(i=0,e=0,t=0)=>new ie(i,e,t),Ym=[[_o[0],{..._o[0],at:eo-Qt}],[Cr[0],{...Cr[0],at:Ai-Qt}]],$m=(i,e,t)=>i<e&&i>-t,bl=()=>vt.uMist.value?Qr+12:290;function Jm({scene:i,M:e,geo:t,bigShadow:n,greenShadow:s,wildShadow:r,blob:o,G:a,ptr:l,camera:c,act:f}){let g=(k,le,ue)=>{let ye=new at(t[k]||(t[k]=Ot(e[k])),le);return ye.frustumCulled=!1,ue.add(ye),ye},d=(k,le=1,ue=ol,ye=n,Ge=2)=>{let Ze=ue[k]*le,lt=new Hn(Ze*2,Ze*2),Ct=Object.keys(ue).indexOf(k),fe=lt.attributes.uv;lt.rotateX(-Qn/2);for(let xt=0;xt<4;xt++)fe.setXY(xt,(Ct%4+fe.getX(xt))/4,(Ge-1-ch(Ct/4)+fe.getY(xt))/Ge);let be=new at(lt,Nn(ye,.66));return be.position.y=.06,be.renderOrder=-4,be.frustumCulled=!1,i.add(be),be},x=(k,le)=>a.back?k.findLast(ue=>ue.at<a.run+le):k.find(ue=>a.run<ue.at+le),_=k=>On(k.at-a.run)<bl(),S=()=>a.f>0&&!(a.turn>0),h=new Set,u=k=>zt(a.s+k-a.run),v=k=>-(a.s+k-a.run),w=tt({lump:.5,freq:.2,round:!0}),M=tt({lump:.4,freq:.6,round:!0}),b=(k,le,ue,ye,Ge,Ze,lt)=>{let Ct=new dt,fe=new dt,be=[Bn(),Bn(),Bn(),Bn()];i.add(Ct),g(k,w,Ct),g(le,tt({lump:.5,freq:.2,round:!0,neck:be}),Ct),fe.rotation.order="YXZ",fe.scale.setScalar(Ze),Ct.add(fe),g(ue,M,fe);let xt=g(ye,M,fe),pt=g("hatBush",M,fe);return xt.position.set(...Ge),pt.visible=!1,{root:Ct,head:fe,jaw:xt,snack:pt,bend:be,shades:lt}},y=d("snapPot",1,Gu,s,4),p=[b("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[d("dinoLeft"),d("dinoRight")]),b("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[y,y])],E=new Hn(1,1);E.rotateX(-Qn/2);let A=new at(E,Nn(o,.85));A.renderOrder=-3,A.frustumCulled=!1,i.add(A);let I=Bn(),N=Bn(),G=Bn(),L=Bn(),F=Bn(),P=null;function V(k,le){if(a.place>1){for(let wt of p){wt.root.visible=!1;for(let we of wt.shades)we.visible=!1}A.visible=!1,P=null;return}let ue=a.place===1,ye=p[a.place],Ge=ye.root,Ze=ye.head,{jaw:lt,snack:Ct,bend:fe}=ye,be=p[1-a.place];be.root.visible=!1;for(let wt of be.shades)wt.visible=!1;let xt=a.mode==="title",pt=xt?Ym[0].find(wt=>$m(wt.at-a.run,80,bl())):x(_o,34);Ge.visible=!!pt&&_(pt);let At=!xt&&!a.riding&&S()&&!(pt&&h.has(pt));if(ye.shades.forEach((wt,we)=>{wt.visible=Ge.visible&&(ue||(pt.side<0?we===0:we===1))}),A.visible=Ge.visible,!Ge.visible){P=null;return}let _t=pt.side,C=u(pt.at)+_t*10.6,H=v(pt.at+2.6),te=u(pt.at);(!P||P.d!==pt)&&(P={d:pt,t:99,how:null,lock:null},I.set(te+_t*6.5,7.2,v(pt.at-1)),Ct.visible=!1),Ge.position.set(C,ue?0:.06*Pt(le*1.7),H),Ge.rotation.y=j0[_t>0?0:1],ye.shades.forEach(wt=>{wt.position.x=C,wt.position.z=H});let $=(pt.at+1.3-a.run)/Gn(a.speed,4);f.mateHead(F);let K=3,Fe=ue?.16+.14*Gn(0,Pt(le*2.2)):.08+.05*Pt(le*2),Ce=ue?.1*Pt(le*1.6):0;if(N.set(te+_t*(6.2+.7*Pt(le*.9)),7.1+.35*Pt(le*1.3),v(pt.at-1)),G.copy(F),!xt&&a.riding){let wt=Di((26-(pt.at-a.run))/14)*Di((a.run-pt.at+24)/6+1);$<2.6&&!P.said&&(P.said=!0,(ue?Ml:Mf)()),G.set(u(a.run+3)+a.o,4,v(a.run+3)),N.lerp(L.set(te+_t*Gn(4.4,_t*a.o+2.6),4.9+.25*Pt(le*5),v(pt.at-1)),wt),K=4.5,Fe+=.3*wt*On(Pt(le*6)),Ce=.12*wt*Pt(le*7)}else if(!At&&!P.how)P.lock=null,P.said=!1,!xt&&On(pt.at-a.run)<30&&(Fe+=.12*Gn(0,Pt(le*5)),Ce+=.1*Pt(le*3));else if(!P.how){let wt=we=>_t*ri(_t*we,0,4.5);if($<2.7&&$>.72)P.said||(P.said=!0,(ue?Ml:Mf)()),N.set(te+wt(a.o)+_t*.5,5.3+.2*Pt(le*6),v(pt.at-.6)),K=4.5,Fe=.35+.15*Pt(le*7);else if($<=.72){P.lock===null&&(P.lock=wt(a.o+a.vo*.12),P.rear=0),P.rear+=k,Fe=.85;let we=On(a.o-P.lock),Jt=ue&&a.hat?we<2.9?"hat":"miss":we<1.3?"hit":we<2.9&&a.hat?"hat":"miss";$>.42?(N.set(te+P.lock+_t*.8,6.4,v(pt.at-.2)),K=9):(K=13,$>.14||Jt==="miss"?N.set(te+P.lock,Jt==="miss"?1.9:4.6,v(pt.at)-.5):(N.copy(F),N.x+=_t*.5,N.y+=Jt==="hat"?1.75:2,N.z-=.7),G.set(N.x,N.y-3,N.z+1.2)),Jt==="hat"&&$<.26&&I.lerp(L.copy(F).add(U[a.place]),Di(1-$/.26)),$<.09&&Jt==="hat"&&(Fe=.1),$<=0&&X(pt,Jt)}}if(P.how){P.t+=k;let wt=P.t;if(P.how==="hat"&&wt<2.3){N.set(te+_t*Rr(1.5,3.2,Di(wt)),Rr(4.2,5.4,Di(wt*1.4)),v(tr(pt.at+5.5,a.run+1.5+wt*1.6))),K=6,G.copy(c.position),Fe=wt<.35?.1:.25+.25*Pt(wt*20),Ce=.12*Pt(wt*10);let we=wt<1.6?1-ch(Gn(0,wt-.4)/.32)*.16:Gn(0,1-(wt-1.6)*5);Ct.visible=we>.02,Ct.scale.setScalar(Gn(we,.01));let Jt=-1.15+.2*Pt(wt*20),sn=.8*we;Ct.position.set(0,-.2-sn*xo(Jt),-1.75-.35*we-sn*Pt(Jt)),Ct.rotation.set(Jt,0,0)}else if(P.how==="fed"&&wt<3.6){let we=wt-P.wait;N.set(te+_t*4.2,5.1+(we>0?.25*Pt(we*9):0),v(pt.at+.4)),K=7,G.copy(we<0&&z?z.p:F),Fe=we<0?.95:we<.18?.06:we<2?.22+.24*Pt(we*20):.16,Ce=we>2?.22*Pt(we*10):.06*Pt(we*10),we>=0&&!P.ate&&(P.ate=!0,f.treat(I,3),f.party(1.2));let Jt=we<0?0:1-ch(Gn(0,we-.25)/.36)*.24;Ct.visible=Jt>.05,Ct.scale.setScalar(Gn(Jt,.01)*1.05),Ct.position.set(0,-.14,-1.42),Ct.rotation.set(.1,0,.1*Pt(we*20))}else P.how==="miss"&&wt<1.2?(N.set(te+P.lock+_t*.4*Di(wt*2),wt<.45?1.8:3.4,v(pt.at)-.5),K=8,G.set(N.x,wt<.45?-1.5:1.5,N.z+2),Ce=wt>.45?.5*Pt(wt*24):0,Fe=.05+(wt>.45?.2:0)):P.how==="hit"&&wt<1.2?(N.set(te+_t*3,5.6,v(pt.at+2)),K=7,Fe=.2+.2*On(Pt(wt*14))):Ct.visible=!1}I.lerp(N,Os(K,k)),I.y=Gn(I.y,.7),Ge.updateMatrixWorld(),L.copy(I),Ge.worldToLocal(L),Ze.position.copy(L);let Be=L.x,qe=L.y,mt=L.z;L.copy(G),Ge.worldToLocal(L),L.x-=Be,L.y-=qe,L.z-=mt,L.normalize();let bt=ri(NM(-L.x,-L.z),-1.5,1.5)*.8,Ft=ri(UM(ri(L.y,-1,1)),-1.2,.4),ot=Os(10,k);Ze.rotation.y+=(bt+Ce-Ze.rotation.y)*ot,Ze.rotation.x+=(Ft-Ze.rotation.x)*ot,Ze.rotation.z=Ce*.6,lt.rotation.x+=(-Fe-lt.rotation.x)*Os(22,k),fe[0].set(0,ue?2.7:3.55,ue?0:.1),fe[3].set(Be,qe,mt);let Zt=Ze.rotation.y,_n=Ze.rotation.x;fe[2].set(Be+Pt(Zt)*2.2*xo(_n),qe+Gn(.5,-Pt(_n)*2.4+.5),mt+xo(Zt)*2.2*xo(_n)),ue?fe[1].set(Be*.05+.35*Pt(le*1.3),7.2,mt*.05):fe[1].set(Be*.12,Gn(6.6,Rr(6.6,qe+.6,.35)),-2.9);let en=I.y/Ln[1]*.6,rn=ri(3.8-I.y*.2,1.8,3.6);A.position.set(I.x-Ln[0]*en,.07,I.z-Ln[2]*en),A.scale.set(rn,1,rn)}let U=[Bn(0,1.75,-.7),Bn(0,1.75,-.7)];function X(k,le){h.add(k),P.how=le,P.t=0,Sf(),le==="hat"?(p[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,f.slow(2.6,1.9),bf(),f.count("hat")):le==="hit"?(f.hop(5),a.shock=1.2,f.slow(6,.7),f.spill(),f.count("hit")):(f.puffs(L.set(u(k.at)+P.lock,.3,v(k.at)),9),qi(),f.count("miss"))}let B=-3.4,q=tt({lump:.6,freq:.5,round:!0}),ne=tt({lump:.5,freq:.35,round:!0}),he=[0,1].map(()=>{let k=new dt;g("shark",ne,k),i.add(k);let le=g("foam",q,i);return k.rotation.order="YXZ",{g:k,f:le,o:4,dir:1,y:B,vy:0,v:0,turn:-Qn/2,pitch:0,froth:0,duck:null,duckT:0}}),Te=2.25,J=1.75,_e=.02,Ee=-.16,Ue=null,ee=new Set;function Se(k,le){if(a.place){for(let fe of he)fe.g.visible&&(fe.g.visible=fe.f.visible=!1,fe.y=B,fe.vy=fe.froth=fe.pitch=0,fe.duck=null);return!1}let ue=a.mode==="title",ye=ue?Ym[1].find(fe=>$m(fe.at-a.run,100,170)):x(Cr,26),Ge=Cr.indexOf(ye),Ze=ye&&On(ye.at-a.run)<100,lt=ye&&h.has(ye)?ye.side||1:0,Ct=!1;if(he.forEach((fe,be)=>{if(fe.g.visible=!!Ze&&be<ye.sharks,fe.f.visible=fe.g.visible,!fe.g.visible){fe.y=B,fe.vy=fe.froth=fe.pitch=0,fe.duck=null;return}let xt=ye.sharks>1?be?1.7:-5.6:-5.2,pt=ye.sharks>1?be?5.6:-1.7:5.2,At=(ye.at-a.run)*a.f,_t=Ue&&Ue.k===fe,C=Rr(xt,pt,.5+.5*Pt(le*.8+be*2.2)),H=3.4;At<-3&&(C=ri(C,xt,pt)),lt?(C=lt*(ye.sharks>1&&lt>0==(be===0)?5.2:7.9),H=7.5):!ue&&At<40&&At>-1&&(a.mode==="collect"?C=a.plan.cut===Ge&&be===0?ri(a.o,xt,pt):ye.sharks>1?be?pt:xt:a.dodge>0?xt+1:pt-1:(C=ri(a.o,xt,pt),H=ye.sharks>1?2:2.4));let te=ri((C-fe.o)*3,-H,H);fe.v+=(te-fe.v)*Os(5,k),_t||(fe.o+=fe.v*k),On(fe.v)>.7&&(fe.dir=FM(fe.v)),!ue&&!fe.duck&&!(lt&&On(fe.o-a.o)>2.7)&&At>-2&&(At<9||(At-2.6)/Gn(a.speed,4)<1.15)?(fe.duck=ye,fe.duckT=0):fe.duck&&(fe.duck!==ye||At<-12||lt&&On(fe.o-a.o)>3.2)&&(fe.duck=null);let $=ye.at,K=0,Fe=fe.y;if(_t){let Ft=Ue.t;K=Di((Ft-.12)/.6)*(1-Di((Ft-1.6)/.55)),fe.y=Rr(B,Ee+.05*Pt(Ft*21),K),fe.vy=0,$=a.run+_e,fe.dir=1,fe.turn=-Qn/2,fe.v=0,fe.o=a.o-.2+.45*K*Pt(Ft*10.5)}else{let Ft=fe.duckT;fe.duck&&(fe.duckT+=k);let ot=fe.duck?Ft<.18?-.6:B:lt?-1+.8*On(Pt(le*5+be*1.4)):-1.45+.65*Pt(le*3.2+be*2.6);fe.vy+=((ot-fe.y)*42-13*fe.vy)*k,fe.y+=fe.vy*k}let Ce=-2.75,Be=u($)+fe.o;(Fe-Ce)*(fe.y-Ce)<0&&f.drops(L.set(Be,.2,v($)),9,2.4),fe.pitch+=(ri((fe.y-Fe)/Gn(k,.001)*.1,-.55,.4)+K*(.07+.045*Pt(Ue?Ue.t*10.5+1.2:0))-fe.pitch)*Os(9,k);let qe=fe.dir>0?-Qn/2:Qn/2;fe.turn+=ri((qe-fe.turn)*6,-4.5,4.5)*k,fe.g.position.set(Be,fe.y,v($)),fe.g.rotation.set(fe.pitch,fe.turn+(_t?0:.12*Pt(le*7+be)),_t?0:.08*Pt(le*3.1));let mt=_t?K>.1?1:0:fe.duck?fe.duckT<.3?1.15:At>4.5?.55:0:1;fe.froth+=(mt-fe.froth)*Os(_t?7:9,k);let bt=fe.froth;if(fe.f.visible=bt>.02,fe.f.position.set(Be,.06,v($)),fe.f.rotation.y=fe.turn,fe.f.scale.set(bt*(1+.08*Pt(le*9)),bt*(1+.25*Pt(le*7+be)),bt*(1+.05*Pt(le*8+1))),fe.drip=(fe.drip||0)-k,fe.drip<0&&fe.y>-2.2&&(fe.drip=.07,f.drops(L.set(Be+(Li()-.5)*1.4,.15,v($)+(Li()-.5)*.5),1,1.6,!0)),!ue&&!Ue&&!ee.has(Ge)&&S()&&a.run>=ye.at-.25&&be===ye.sharks-1){ee.add(Ge);let Ft=!lt&&a.run<ye.at+3&&he.slice(0,ye.sharks).find(ot=>On(ot.o-a.o)<1.65);Ft&&!a.riding?(Ue={k:Ft,t:0},wf(),f.slow(1.3,2.4),a.shock=2.6,f.count("cut")):f.count("swim")}}),ye&&On(ye.at-a.run)<10&&(Ct=!0),Ue){let fe=Ue.t;Ue.t+=k;let be=Ue.t;for(let xt of[.65,1.1,1.55])fe<xt&&be>=xt&&wf();fe<.7&&be>=.7&&f.spill(),fe<Te&&be>=Te&&fa(),a.gap=be<Te?J*Di((be-.02)/.3)+.03*Pt(be*40):J*(1-Di((be-Te)/.16))-.14*Pt(ri((be-Te-.16)/.3,0,1)*Qn),fe<Te+.16&&be>=Te+.16&&(f.hop(3.6),f.drops(L.set(u(a.run)+a.o,.3,v(a.run)),14,4)),be>Te+.6&&(Ue=null,a.gap=0)}return Ct}let me=new dt;i.add(me),g("stall",tt({lump:.45,freq:.4,round:!0}),me).scale.setScalar(Xm);let ae=d("stall",Xm),m=1.382,Je=-.16,$e=new WeakMap,Nt=["hatBush","hatCow"],yt=(k,le)=>{if($e.has(k))return $e.get(k);let ue=k.attributes.position,ye=xo(Je),Ge=Pt(Je),Ze=9,lt=-9,Ct=0;for(let be of new Set(k.index.array)){let xt=ue.getX(be),pt=ue.getY(be),At=ue.getZ(be);if(lt=Gn(lt,pt),Ct=Gn(Ct,On(xt),On(At)),!(le&&Math.hypot(xt,At)<.62))for(let _t of[Qn-.2,Qn,Qn+.2])Ze=tr(Ze,pt*ye-(At*xo(_t)-xt*Pt(_t))*Ge)}let fe={low:Ze,wide:Ct,mid:(Ze+lt)/2,up:ri(.98-(lt-Ze),.05,.3)};return $e.set(k,fe),fe},Vt=new WeakMap,ke=k=>{let le=t[k];if(k!=="hatPirate")return le;if(Vt.has(le))return Vt.get(le);let ue=le.attributes.position,ye=le.attributes.col,Ge=le.index.array,Ze=fe=>ue.getY(fe)<.53&&ye.getX(fe)<.32&&ye.getY(fe)<.32,lt=[];for(let fe=0;fe<Ge.length;fe+=3)Ze(Ge[fe])&&Ze(Ge[fe+1])&&Ze(Ge[fe+2])||lt.push(Ge[fe],Ge[fe+1],Ge[fe+2]);let Ct=le.clone();return Ct.setIndex(lt),Vt.set(le,Ct),Ct},xe=ca.slice(0,3).map((k,le)=>{let ue=g(k,M,me);ue.renderOrder=2;let ye=new at(E,Nn(o,.62));return ye.renderOrder=1,ye.frustumCulled=!1,me.add(ye),{n:k,m:ue,dark:ye,up:0,x:(le-1)*1.42}}),Pe=null,et=null,Ut=()=>{let k=xe.map(ue=>ue.n),le=ca.filter(ue=>!k.includes(ue)&&ue!==a.hat);xe.forEach(ue=>{ue.n=le.splice(ch(Li()*le.length),1)[0]})},ct=g("hatBush",M,i);ct.visible=!1;function W(k,le){let ue=x(xa,30);if(ue!==et&&(et=ue,ue&&Ut()),me.visible=ae.visible=a.mode!=="title"&&!!ue&&_(ue),!me.visible)return;me.position.set(u(ue.at)+DM,0,v(ue.at)),ae.position.x=me.position.x,ae.position.z=me.position.z,a.stage==="go"&&a.lost&&!Pe&&S()&&ue.at+1-a.run<.4&&ue.at+1-a.run>-3&&(Pe={q:ue,t:0,pick:1,done:-1},a.stage="shop",document.body.classList.add("shop"),f.price(tr(qm,je.coins)));let ye=Pe&&Pe.done<0;if(Pe&&(Pe.t+=k),ye&&l.seen){let Ge=Yt();Ge>=0&&(Pe.pick=Ge)}if(xe.forEach((Ge,Ze)=>{let lt=ye&&Pe.pick===Ze;Ge.up+=((lt?1:0)-Ge.up)*Os(12,k);let Ct=yt(Ge.m.geometry=ke(Ge.n),Nt.includes(Ge.n));Ge.low=m-Ct.low,Ge.mid=Ct.mid;let fe=Ct.wide*2.5*(1-.35*Ge.up);Ge.dark.position.set(Ge.x+.05,m+.01,.1),Ge.dark.scale.set(fe,1,fe*.9),Ge.dark.visible=Ge.m.visible=!(Pe&&Pe.done>=0&&Pe.pick===Ze),Ge.m.position.set(Ge.x,Ge.low+Ge.up*Ct.up*(1+.45*On(Pt(le*5))),.12+Ge.up*.4),Ge.m.rotation.set(Je,Qn+Rr(.2*Pt(le+Ze),.55*Pt(le*3),Ge.up),0)}),Pe&&Pe.done>=0){let Ge=Pe.done;Pe.done+=k;let Ze=ri((Pe.done-.35)/.7,0,1);f.mateHead(F,!0);let lt=xe[Pe.pick];Ze<1?(ct.visible=!0,L.set(me.position.x+lt.x,1.3,me.position.z+.12).lerp(F,Di(Ze)),L.y+=Pt(Ze*Qn)*2.6,ct.position.copy(L),ct.rotation.set(0,Qn+Di(Ze)*Qn*5,0)):(ct.visible=!1,a.hat||(a.hat=lt.n,a.lost=!1,f.party(1.4),ju(6))),Pe.done>1.9&&(Pe=null,a.stage="go",document.body.classList.remove("shop"))}}let Yt=()=>{let k=-1,le=.34;return xe.forEach((ue,ye)=>{ue.m.getWorldPosition(L),L.y+=(ue.mid||.6)+ra(L.x,L.z,c.position),L.project(c);let Ge=Math.hypot((L.x-l.x)*c.aspect,L.y-l.y);Ge<le&&(le=Ge,k=ye)}),k},gt=new dt,Bt=new dt;i.add(gt),gt.scale.setScalar(lh),gt.add(Bt),Bt.position.set(0,1.4,-1);let Ae=g("chestBase",tt({lump:.45,freq:.5,round:!0}),gt);Ae.geometry.computeBoundingBox();let $t=Ae.geometry.boundingBox.max.x*lh,rt=Ae.geometry.boundingBox.max.z*lh;g("chestLid",tt({lump:.45,freq:.5,round:!0}),Bt);let ut=d("chest",lh),D=["#46a04a","#7dbb3c","#2f8a6b"],R=[["flowerPink","flowerPurple","flowerBlue"].map(k=>Ot(e[k])),D.map(k=>Ot(cs(e.jungleLeaf,"jungle",k))),[0,1,2].map(()=>Ot(e.lamb))],Y=9,oe=9,ce=R[0].map(k=>{let le=new zi(k,tt({lump:.4,freq:.8,glow:.05}),oe);return le.frustumCulled=!1,i.add(le),le}),Re=[],Le=(k,le)=>{if(a.place<2)return 0;let ue=Gn(On(k)/5.4,le/2.9);return Nf*(1-Di((ue-.82)/.26))},re=9,Q={t:0,lid:0,vl:0,hopT:9},Oe=new hn,Ye=new Un,O=new Ti,pe=Bn();function De(k,le){for(let ue=0;ue<k;ue++)Re.push({yaw:Qn+(Li()-.5)*2.4,x:(Li()-.5)*2.6,y:2.4+a.high,z:(Li()-.5)*1.2,vx:(Li()-.5)*8,vy:le+Li()*4.5,vz:(Li()-.35)*6,r:Li()*6,w:(Li()-.5)*9,k:(.55+Li()*.45)*(a.place>1?1.5:1),t:0});for(;Re.length>oe*3;)Re.shift()}function ze(k,le){let ue=a.mode!=="title"&&Wn-a.run<bl();if(gt.visible=ut.visible=ue,ce.forEach(be=>{be.visible=ue&&Re.length>0}),!ue)return;a.stage==="gone"&&f.travel();let ye=u(Wn),Ge=v(Wn);Q.t+=k,Q.hopT+=k,re+=k,a.chestT=Q.t;let Ze=a.place===2;a.stage==="go"&&a.run>=Wm-.4&&(a.stage="chest",Q.t=0,document.body.classList.add("chest"),ih());let lt=0,Ct=0,fe=0;if(a.stage==="chest"){let be=Q.t%1.5;Ct=be<.5?.45*Pt(be/.5*Qn):0,fe=be<.5?.05*Pt(be*38):0,lt=be<.5?.12*Pt(be/.5*Qn):0}if(a.stage==="open"&&(lt=1.95,Q.t>(Ze?3.3:1.5)&&(a.stage="end",Q.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),f.ended())),a.stage==="end"&&(lt=1.95),a.stage==="leap"&&(lt=Q.t>Sl+.05?0:1.95,Q.t>Sl*.6&&!Q.stuck&&(Q.stuck=!0,fa(),f.party(.9)),Q.t>Sl+.05&&!Q.shut&&(Q.shut=!0,Q.hopT=0,qi(),ih(),De(Ze?3:12,5)),Q.t>Sl+1.4)){a.stage="gone";return}Q.hopT<.45&&(Ct=.7*Pt(Q.hopT/.45*Qn),fe=.07*Pt(Q.hopT*40)),Q.vl+=((lt-Q.lid)*160-Q.vl*13)*k,Q.lid=Gn(0,Q.lid+Q.vl*k),Bt.rotation.x=-Q.lid,gt.position.set(ye,Ct+a.high,Ge),gt.rotation.z=fe,ut.position.set(ye,.06+a.high,Ge),ut.scale.setScalar(Ze?.62:1),Re.forEach(be=>{be.t+=k;let xt=Le(be.x,be.z)+(Ze?0:.16);Ze&&be.y<=xt+.01&&be.vy<=0&&Li()<k*.55&&(be.vy=3.4,be.turn=(Li()-.5)*2),be.turn&&(be.yaw+=be.turn*k*2,be.y<=xt&&(be.turn=0)),(be.y>xt||be.vy>0)&&(be.vy-=12*k,be.x+=be.vx*k,be.y+=be.vy*k,be.z+=be.vz*k,be.r+=be.w*k,be.y<xt&&(be.y=xt,be.vy=be.vy<-3?-be.vy*.35:0,be.vx*=.5,be.vz*=.5,be.vy||(be.vx=be.vz=0)))}),Re.forEach((be,xt)=>{if(be.vy>0)return;let pt=.8*be.k,At=Os(7,k);for(let H=0;H<xt;H++){let te=Re[H];if(te.vy>0)continue;let $=be.x-te.x,K=be.z-te.z,Fe=pt+.8*te.k,Ce=Math.hypot($,K)||.01;if(Ce>=Fe)continue;let Be=(Fe-Ce)/Ce*.5*At;$=($||.01)*Be,K*=Be,be.x+=$,be.z+=K,te.x-=$,te.z-=K}let _t=$t+pt-On(be.x),C=rt+pt-On(be.z);if(_t>0&&C>0&&(_t<C?be.x+=(be.x<0?-_t:_t)*At*1.6:be.z+=(be.z<0?-C:C)*At*1.6),Ze&&a.stage!=="leap"){let H=be.x-a.o,te=be.z-(Wn-a.run),$=1.3+pt-On(H),K=3+pt-On(te);$>0&&K>0&&(be.x+=(H<0?-$:$)*At*1.6)}}),ce.forEach((be,xt)=>{for(let pt=0;pt<oe;pt++){let At=Re[pt*3+xt];if(!At)Oe.makeScale(0,0,0);else{let _t=Ze?At.landed=At.landed||At.y<Le(At.x,At.z)+.02:At.y<=.17?1:0;At.flat=(At.flat||0)+(_t-(At.flat||0))*Os(8,k),Oe.compose(L.set(ye+At.x,At.y,Ge+At.z),Ze?Ye.setFromEuler(O.set(Pt(At.r)*.9*(1-At.flat),At.yaw,xo(At.r)*.9*(1-At.flat))):Ye.setFromEuler(O.set(-1.35*At.flat,0,At.r)),pe.setScalar(At.k*tr(1,At.t*6)))}be.setMatrixAt(pt,Oe)}be.instanceMatrix.needsUpdate=!0})}let We=[[Bn(4.4,8.4,24),Bn(0,3.5,-4)],[Bn(7.4,7,8.5),Bn(3.9,5.7,-18)],[Bn(7.6,8.4,30),Bn(-.6,4.3,-2)]],He={on:!1,p:Bn(),l:Bn()},ft=0,ge=zm({scene:i,M:e,blob:o,G:a,act:f,X:u,Z:v,seen:bl,camera:c,next:x,onward:S,met:h}),St=Gm({scene:i,M:e,blob:o,sheet:r,geo:t,G:a,act:f,X:u,Z:v,seen:bl,camera:c,next:x,onward:S,met:h}),Qe={snag:g("snag",M,i),fish:g("fish",M,i),flower:g("flowerPink",M,i)},Xe=3.2;for(let k in Qe)Qe[k].visible=!1;let z=null,ve=0,se=null,Ie=Bn(),Ke=Bn(),st=()=>{if(a.place>1||!S()||a.stage!=="go"||a.mode!=="collect"&&a.mode!=="both"||a.riding||Ue||z)return null;let k=Gn(a.speed,4),le=P&&!P.how&&!h.has(P.d)&&p[a.place].root.visible?P.d:null,ue=le?(le.at+1.3-a.run)/k:9;if(ue<Xe&&ue>.1)return{food:"snag",long:tr(.55,Gn(.12,ue*.7)),who:le};if(a.place){let Ze=ge.hungry(Xe);return Ze?{food:"flower",long:.5,who:Ze}:null}let ye=Cr.find(Ze=>a.run<Ze.at),Ge=ye?(ye.at-a.run)/k:9;return ye&&!h.has(ye)&&Ge<Xe+.4&&Ge>.35?{food:"fish",long:.75,who:ye}:null};function ht(){if(a.place>1)return St.press();let k=st();return k?(f.hand(Ie),z={...k,t:0,from:Ie.clone(),p:Ie.clone(),done:!1},h.add(k.who),rh(),f.count("fed"),k.food==="snag"?(P.how="fed",P.t=0,P.ate=!1,P.wait=k.long,p[a.place].snack.geometry=t.snag):k.food==="flower"?ge.feed(k.long):k.who.side=a.o>0?-1:1,!0):!1}function Rt(k,le){let ue=st();ve+=((ue?1:0)-ve)*Os(14,k),a.hold=!!ue,a.five=a.place>1?St.five:0,a.brace=a.place>1&&St.holding,ue&&(se=ue.food);for(let lt in Qe)Qe[lt].visible=!1;if(f.hand(Ie),se&&ve>.03&&!z){let lt=Qe[se];lt.visible=!0,lt.scale.setScalar(.72*ve),lt.position.set(Ie.x,Ie.y+(se==="flower"?.5:se==="fish"?.42:.22)*ve+.06*Pt(le*9),Ie.z),lt.rotation.set(se==="fish"?1.2:0,se==="fish"?0:.3,(se==="fish"?.35:.16)*Pt(le*(se==="fish"?24:9)))}if(!z)return;let ye=Qe[z.food],Ge=p[a.place].head;z.t+=k;let Ze=tr(1,z.t/z.long);z.food==="snag"?(N.set(0,-.14,-1.42),Ge.updateWorldMatrix(!0,!1),Ge.localToWorld(N)):z.food==="flower"?ge.mouth(N):N.set(u(z.who.at)+z.who.side*7,.1,v(z.who.at)),z.done||(Ke.copy(z.p),z.p.lerpVectors(z.from,N,Ze),z.p.y+=Pt(Ze*Qn)*(z.food==="fish"?3:1.5),ye.visible=!0,ye.scale.setScalar(Rr(.72,1.05,Ze)),ye.position.copy(z.p),ye.rotation.set(z.t*9,z.food==="fish"?Qn/2*-z.who.side:0,0)),Ze>=1&&!z.done&&(z.done=!0,z.food==="snag"?(Sf(),oh()):z.food==="fish"?(eh(),oh(),f.drops(N,16,4),f.treat(L.copy(N).setY(1),3),f.party(1.2)):(oh(),f.treat(N,3),f.party(1.2))),z.done&&z.food==="flower"&&ge.root.visible&&z.t<5?(ye.visible=!0,ye.scale.setScalar(1),ye.position.copy(N),ye.position.y-=.35,ye.rotation.set(.5,0,.3*Pt(le*6))):z.done&&(z=null)}function Ve(k){if(a.stage==="shop"&&Pe&&Pe.done<0&&Pe.t>.5){if(k){let ue=Yt();if(ue<0)return!0;Pe.pick=ue}let le=tr(qm,je.coins);return Pe.done=0,ct.geometry=t[xe[Pe.pick].n],f.pay(le,L.set(me.position.x,2.4,me.position.z)),th(le),f.price(0),!0}return a.stage==="chest"&&Q.t>.4?(a.stage="open",Q.t=0,Q.vl=6,nh(),ih(),fo(),De(a.place>1?Y:oe*3,6),f.burst(L.set(u(Wn),2.6+a.high,v(Wn)),26,6),f.party(2),!0):(a.stage==="open"&&(re=0),a.stage!=="go")}return{press:Ve,skipShop(){Pe&&Pe.done<0&&(Pe=null,a.stage="go",document.body.classList.remove("shop"),f.price(0))},pick(k){Pe&&Pe.done<0&&(l.seen=!1,Pe.pick=ri(Pe.pick+k,0,2),br())},fresh(){ce.forEach((k,le)=>{k.geometry=R[a.place][le]}),a.high=a.place>1?Nf:0,ge.root.visible=a.place===1,ge.fresh(),St.fresh(),h.clear(),z=null,ve=0,se=null,a.hold=!1;for(let k in Qe)Qe[k].visible=!1;P=null,Ue=null,ee.clear(),Pe=et=null,ct.visible=p[0].snack.visible=p[1].snack.visible=!1,Re.length=0,Q={t:0,lid:0,vl:0,hopT:9};for(let k of he)k.o=4,k.y=B,k.v=k.vy=k.froth=k.pitch=0,k.duck=null;a.gap=0},speed(k){if(a.stage!=="go")return 0;if(a.f<0)return k;let le=ue=>{let ye=ue-a.run;ye>-3&&(k=tr(k,Gn(ye*1.5,.8)))};if(a.lost)for(let ue of xa)a.run<ue.at+1.5&&le(ue.at+1.2);return a.run>Wn-60&&le(Wm+.2),k},edge(k){let le=8.8,ue=(ye,Ge,Ze)=>{let lt=On(ye-a.run)-Ge;lt<28&&(le=tr(le,Rr(Ze,8.8,Di(ri(lt/28,0,1)))))};for(let ye of xa)k>0&&ue(ye.at,5,5);if(a.place<2)for(let ye of _o)ye.side===k&&ue(ye.at,9,7.2);for(let ye of Uf(a))ue(ye.at,9,7.2);return le},drift(k){if(a.f<0)return k;if(a.run>Wn-45)return 0;if(a.lost){for(let le of xa)if(On(le.at-6-a.run)<16)return 3.3}return a.mode!=="collect"?k:a.place>1?St.drift(k):(_o.forEach(le=>{le.at-a.run<36&&a.run<le.at+3&&(k=-le.side*2)}),a.place?ge.drift(k):(Cr.forEach((le,ue)=>{let ye=le.at-a.run;ye<40&&ye>-4&&(ye>38&&(a.dodge=he[0].o>0?-1:1),k=a.plan.cut===ue?he[0].o:le.sharks>1?0:3.3*a.dodge)}),k))},get lookAtStall(){return!!Pe},get friend(){return a.f>0&&a.place<2&&p[a.place].root.visible&&I.z<v(a.run-6)?I:null},get cutting(){return!!Ue},coinAt(k){if(a.place>1)return St.coinAt(k);let le=_o.find(ye=>k>ye.at-30&&k<ye.at+10);if(le)return-le.side*3.3;if(!a.place)return 0;let ue=no.find(ye=>k>ye.at-26&&k<ye.at+9);return ue?ue.dir*4.4:0},get hungry(){return!!(a.place>1?St.meal():st())},feed:ht,shift(k){I.z+=k,ge.shift(k),St.shift(k),z&&(z.from.z+=k,z.p.z+=k)},busy(k){return(a.place>1?[...so,...ro,...gl]:[..._o,...a.place?to:Cr]).some(le=>k>le.at-42&&k<le.at+14)},step(k,le){ft=k,Rt(k,le),V(k,le),a.place===1&&ge.step(k,le),a.place===2&&St.step(k,le);let ue=Se(k,le);return W(k,le),ze(k,le),ue},leap(){return a.stage==="leap"?ri(Q.t/Sl,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&Q.t>.4&&re>.7},poke(){re=0},dive(){this.choosing&&(a.stage="leap",Q.t=0,document.body.classList.remove("end"),document.body.classList.add("chest"),sh())},camera(k,le){if(Pe)return k.set(u(Pe.q.at)+5.9,3.1,v(Pe.q.at)+7.6),le.set(u(Pe.q.at)+6.5,1.95,v(Pe.q.at)),!0;if(Ue&&Ue.t<Te+.15)return k.set(u(a.run)+a.o+8.2,4.2,v(a.run)+6.2),le.set(u(a.run)+a.o-.3,1.2,v(a.run)+.2),!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place>1){let ue=u(Wn),ye=v(Wn),Ge=a.stage==="end"?We[2]:a.stage==="open"&&Q.t>.75&&Q.t<2.85?We[1]:We[0],Ze=He.on?1-Zm(-3.4*ft):1;return He.on=!0,He.p.lerp(Ge[0],Ze),He.l.lerp(Ge[1],Ze),k.set(ue,0,ye).add(He.p),le.set(ue,0,ye).add(He.l),!0}if(He.on=!1,a.stage!=="go"&&a.stage!=="shop"){let ue=u(Wn),ye=v(Wn);return a.stage==="end"?(k.set(ue+11.6,6,ye+20.6),le.set(ue-1.3,1.5,ye+3.4)):(k.set(ue+9.6,5,ye+16.2),le.set(ue-1.2,2.3,ye+3)),!0}return!1},hint(k){return a.stage==="chest"&&Q.t>1?(k.set(u(Wn)+.4,1.2+a.high,v(Wn)+1.6),!0):Pe&&Pe.done<0&&Pe.t>2.5&&!l.seen?(xe[Pe.pick].m.getWorldPosition(k),k.y+=.4,!0):!1},showAll(k){ge.showAll(k),St.showAll(k),k&&(ge.root.visible=!0);for(let le of[A,...p.flatMap(ue=>[ue.root,ue.snack,...ue.shades]),...he.flatMap(ue=>[ue.g,ue.f]),me,ae,ct,...Object.values(Qe),gt,ut,...ce])le.visible=k;k&&Re.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},test:{sharks:he,critters:ge,wild:St,met:h,FOOD:Qe,hp:I,SIP:U,BEASTS:p,get toss(){return z},get bite(){return P},get shop(){return Pe},get chest(){return Q},petals:Re,hats:xe}}}var{sin:gi,cos:Km,max:Qm,min:OM,abs:jm,exp:BM,PI:_a}=Math,wl=(i=0,e=0,t=0)=>new ie(i,e,t),El=(i,e)=>1-BM(-i*e),Tl=(i,e,t)=>i+(e-i)*t,eg=.55,Ff={mate:[0,2.76,.86],driver:[0,2.66,-.22]},kM=[[-1,-.9],[1,-.9],[-1,2],[1,2]],zM=[0,.5,.55,.05];function tg(i){let e=new dt,t=new dt,n=new dt,s=new dt,r=[wl(),wl(),wl(),wl()],o=tt({lump:.5,freq:.2,round:!0}),a=tt({lump:.4,freq:.6,round:!0}),l=(u,v,w)=>{let M=new at(i.get(u),v);return M.frustumCulled=!1,w.add(M),M};e.add(t,s),t.scale.setScalar(eg),t.add(n),l("rideBody",o,n),l("dinoNeck",tt({lump:.5,freq:.2,round:!0,neck:r}),n);let c=new dt;c.rotation.order="YXZ",n.add(c),l("dinoHead",a,c);let f=l("dinoJaw",a,c);f.position.y=-.08;let g=kM.map(([u,v])=>{let w=new dt;return w.position.set(u,3,v),l("rideLeg",o,w),t.add(w),w}),d=l("saddle",tt({lump:.4,freq:.5,round:!0}),s),x=wl(0,8.3,-4.9),_=0,S=0,h=0;return e.visible=!1,{root:e,deck:s,head:c,colour(u){d.geometry=i.get("saddle",{blanket:u})},step(u,v,{speed:w,steer:M,up:b,shock:y,party:p,look:E,dive:A=0,low:I=!1}){let N=OM(1,w/9),G=w>.4?.9+N*1.75:0,L=Math.floor(_*2);_+=G*u;let F=.12+.46*N,P=b>.4;g.forEach((ne,he)=>{let Te=(_+zM[he])*2*_a,J=P?he<2?Tl(.75,1.5,A):-.75:G?gi(Te)*F:0;ne.rotation.x+=(J-ne.rotation.x)*El(P?9:30,u),ne.position.y=3+(P||!G?0:Qm(0,Km(Te))*.42*N)});let V=G?jm(gi(_*2*_a+.6)):0,U=V*.34*N+.05*gi(v*2.1);n.position.y=U,n.rotation.set(G?.035*N*gi(_*4*_a):0,0,.03*N*gi(_*2*_a)),s.position.y=U*eg,s.rotation.set(n.rotation.x*.8,0,n.rotation.z*.8);let X=.55*gi(v*.7)*Qm(0,gi(v*.23)),B=E!==null?E:-M*1.5+X;h+=(B-h)*El(4,u),x.x+=(-gi(h)*2.6-x.x)*El(5,u),x.y+=((y?9:(I?6.6:8.3)+.35*gi(_*4*_a)*N+.15*gi(v*1.4))-x.y)*El(8,u),x.z=Tl(I?-5.3:-4.9,-4.2,jm(gi(h))),A&&(x.x*=1-A,x.y=Tl(x.y,3.7,A),x.z=Tl(x.z,-7.2,A),h*=1-A),c.position.copy(x);let q=y?.35:-.12+.1*gi(_*4*_a+1)*N;return c.rotation.set(q,h*.9,.06*gi(v*1.9)),S+=((y||p?.55+.2*gi(v*14):.1+.05*gi(v*2.4))-S)*El(14,u),f.rotation.x=-S,r[0].set(0,3.55,.1),r[3].copy(x),r[2].set(x.x+gi(h)*1.9,x.y+.7*(1-A),x.z+Km(h)*2.2),r[1].set(x.x*.12,Tl(I?5.9:6.6,3.7,A),-2.7),G&&!P&&Math.floor(_*2)!==L}}}var{sin:Bs,exp:HM,max:VM,min:GM,PI:WM}=Math;function ng(i,e,t){let n=tt({lump:.4,freq:.7,round:!0}),s={},r=(u,v,w=[0,0,0])=>{let M=new at(i.get(u),n);return M.position.set(...w),M.frustumCulled=!1,v.add(M),M},o=(u,v,w=[0,0,0])=>{let M=new dt;return M.position.set(...w),M.visible=!1,v.add(M),s[u]={g:M,at:w,t:9},M};r("toySurf",o("surf",e)),r("toyDuck",o("duck",e)),r("toyTeddy",o("teddy",e)),r("toyHorns",o("horns",e)),r("toyPuss",o("cat",e)),r("toySunnies",o("sunnies",e)),r("toyGarland",o("flowers",t));let a=o("dog",t,[.5,1.07,1.72]),l=r("pup",a),c=r("pupHead",a,[0,.78,-.06]),f=r("pupTail",a,[0,.2,.33]);a.rotation.y=-.25;let g=o("flag",t,[-1,2.44,.14]);r("toyFlag",g);let d=o("balloons",t,[-1.08,1.5,2.5]);r("balloons",d);let x=o("pinwheel",t,[.96,2.44,.14]);r("pinStick",x);let _=r("pinWheel",x,[0,.9,.07]),S=o("rockets",t);r("toyRockets",S);let h=[-1.36,1.36].map(u=>r("flame",S,[u,1.18,2.1]));return{show(u){for(let{id:v}of Ii)s[v].g.visible=u.includes(v)},pop(u){let v=s[u];v.g.visible=!0,v.t=0},step(u,v,w,M,b){let y=GM(1,w/9),p=.2+.8*y;for(let{id:E}of Ii){let A=s[E];if(A.t>1.2)continue;A.t+=u;let I=A.t>1.2?1:VM(.01,1-HM(-A.t*6)*Math.cos(A.t*15)*1);A.g.scale.setScalar(I),A.g.position.set(A.at[0],A.at[1]+(A.at[1]?0:(1-I)*1.5),A.at[2])}a.visible&&(c.rotation.set(.1*Bs(v*2.3),b*.8,.1*Bs(v*1.3)),f.rotation.z=.7*Bs(v*13),l.rotation.z=-M*.25,a.position.y=s.dog.at[1]+.03*Math.abs(Bs(v*9))*y),g.visible&&g.rotation.set(.1*p+.05*Bs(v*7),.35*Bs(v*6)*p,.07*Bs(v*5)-M*.4),d.visible&&d.rotation.set(.32*p+.08*Bs(v*2.7),0,.12*Bs(v*2.1)-M*.6+.12),x.visible&&(_.rotation.z-=u*(1.2+w*1.1)),S.visible&&h.forEach((E,A)=>{E.scale.set(1,1,.45+.75*y+.18*Bs(v*31+A*2)),E.rotation.z=Math.floor(v*12+A)*1.3%(WM*2)})}}}var XM=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],vo=(i,e)=>{let t=String(e);i.dataset.n!==t&&(i.dataset.n=t,i.setAttribute("aria-label",t),i.setAttribute("role","img"),i.replaceChildren(...[...t].map(n=>{let s=document.createElement("i"),r=XM[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var ci=i=>document.getElementById(i),{sin:ui,cos:uh,PI:yo,min:hh,max:ig,exp:rg,abs:sg}=Math,Of=(i,e)=>1-rg(-i*e),dh=["hat","hair","top","legs"],qM={hat:Ci,hair:oa,top:ao,legs:aa};function og({kit:i,near:e,blob:t,shadowMap:n,ute:s,paint:r,toys:o,onDone:a,onCoins:l,worn:c}){let f=new Gr,g=new ai(17,16/9,1,200),d=ci("builder"),x=new at(new Hn(2,2),new Vn({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:vt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));x.renderOrder=-10,x.frustumCulled=!1,f.add(x);let _=tt({lump:.4,freq:.7,round:!0}),S=xl(e,_),h=new at(i.get("stand"),tt({lump:.4,freq:.4,round:!0}));f.add(S.root,h);let u=new Hn(1,1);u.rotateX(-yo/2);let v=new at(u,Nn(t,.8));v.position.y=.012,v.renderOrder=-4,h.renderOrder=-8,f.add(v);let w=new za(3.7,40);w.rotateX(-yo/2);{let me=w.attributes.position,ae=Zs.ute;for(let m=0;m<me.count;m++)w.attributes.uv.setXY(m,(me.getX(m)/ae+1)/8,1-(me.getZ(m)/ae+1)/8)}let M=new at(w,Nn(n,.8));M.renderOrder=-4,f.add(M);let b=new ie(0,-1,0),y=new ie,p=new Un,E=new ie,A={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},I=(me,ae)=>{let m=document.createElement("div");m.innerHTML=me;let Je=m.firstElementChild;return ae.appendChild(Je),Je},N=dh.flatMap((me,ae)=>[-1,1].map(m=>{let Je=I(`<button class="arr r${ae} ${m<0?"l":""}" aria-label="${m<0?"previous":"next"} ${me}"><img src="${d.dataset.arrow}" alt=""></button>`,d);return Je.onclick=()=>_e(me,m),Je}));dh.forEach((me,ae)=>{let m=I(`<img class="what r${ae}" src="${d.dataset[me]}" alt="">`,d);m.onclick=()=>_e(me,1)});let G=Array.from({length:12},(me,ae)=>{let m=I('<button class="tile"><i></i><span></span></button>',ci("shelf"));return m.onclick=()=>Ue(ae),m}),F=["skin","tint","dye"].map(me=>{let ae=ci("pot-"+me);return ae.onclick=()=>ee(me),ae}).map(me=>{let ae=me.querySelector("canvas"),m=ae.getContext("2d"),Je=new Image,$e="#fff",Nt=()=>{if(!Je.naturalWidth)return;let[yt,Vt]=[ae.width,ae.height];m.globalCompositeOperation="source-over",m.clearRect(0,0,yt,Vt),m.drawImage(Je,0,0,yt,Vt),m.globalCompositeOperation="multiply",m.fillStyle=$e,m.fillRect(0,0,yt,Vt),m.globalCompositeOperation="destination-in",m.drawImage(Je,0,0,yt,Vt)};return Je.onload=Nt,Je.src=ae.dataset.pot,yt=>{yt!==$e&&($e=yt,Nt())}}),P=[0,1,2].map(me=>{let ae=ci("who"+me);return ae.onclick=()=>{A.who!==me&&(q(),he(me),js())},ae});ci("done").onclick=()=>{q(),ne(),a()},ci("buy").onclick=Se,ci("tabpaint").onclick=()=>V(!1),ci("tabtoys").onclick=()=>V(!0);let V=me=>{A.box!==me&&(q(),A.box=me,A.back=!1,js(),Te())},U=me=>!me.price||je.owned.includes(me.id),X=me=>ua.find(ae=>ae.id===me&&!U(ae)),B=()=>A.who===2?us.find(me=>me.id===A.ute&&!U(me)):A.look&&["hat","top","legs"].map(me=>X(A.look[me])).find(Boolean);function q(){if(A.who===2)B()&&(A.ute=je.ute),je.ute=A.ute,r.set(A.ute);else if(A.look){for(let me of["hat","top","legs"])X(A.look[me])&&(A.look[me]=A.before[me]);je.looks[A.who]=A.look}}let ne=()=>uo();function he(me){A.who=me,A.ute=je.ute,A.back=!1,me<2?(A.look={...je.looks[me]},A.before={...A.look},S.wear(A.look)):A.look=null,S.root.visible=me<2,s.visible=me===2,A.pop=0,d.classList.toggle("car",me===2),P.forEach((ae,m)=>ae.classList.toggle("on",m===me)),Te()}function Te(){let me=A.who===2?us:ua,ae=B(),m=A.who===2&&A.box;if(ci("tabpaint").classList.toggle("on",!A.box),ci("tabtoys").classList.toggle("on",A.box),G.forEach((Je,$e)=>{if(Je.classList.toggle("toy",m),Je.classList.toggle("shut",m&&!je.won.includes(Ii[$e].id)),m){let{id:ke}=Ii[$e],xe=je.won.includes(ke),Pe=xe?$e:12;Je.firstChild.style.backgroundPosition=`${Pe%7*100/6}% ${Math.floor(Pe/7)*100}%, center`,Je.classList.toggle("on",xe&&c().includes(ke)),Je.lastChild.textContent="",delete Je.lastChild.dataset.n,Je.setAttribute("aria-label",xe?ke:"a present still to win");return}let Nt=me[$e],yt=$e+(A.who===2?12:0),Vt=A.who===2?A.ute===Nt.id:dh.every(ke=>ke==="hair"||A.look[ke]===Nt.wear[ke]);Je.firstChild.style.backgroundPosition=`${yt%6*20}% ${Math.floor(yt/6)*100/3}%`,Je.classList.toggle("on",Vt),U(Nt)?(Je.lastChild.textContent="",delete Je.lastChild.dataset.n):vo(Je.lastChild,Nt.price),Je.setAttribute("aria-label",Nt.id)}),A.look){let Je=ao[A.look.top],$e=Ps[Object.keys(Je.dye)[0]];[la[A.look.skin],oo[A.look.tint],lo[A.look.dye]||$e].forEach((Nt,yt)=>F[yt](Nt))}ci("buy").style.display=ae?"":"none",ae&&(vo(ci("cost2"),ae.price),ci("buy").classList.toggle("poor",je.coins<ae.price)),vo(ci("jar"),je.coins),ci("heap2").style.transform=`translateY(${(100-96*hh(1,je.coins/co)**.9).toFixed(1)}%)`}let J=()=>{A.look?S.wear(A.look):r.set(A.ute),A.pop=0,Te()};function _e(me,ae){{let m=Object.keys(qM[me]).filter($e=>!X($e)),Je=m.indexOf(A.look[me]);A.look[me]=m[(Je+ae+m.length)%m.length]}A.air=me==="hair"?4:0,br(),J()}let Ee=["dog","flag","balloons","pinwheel","rockets","flowers"];function Ue(me){if(A.who===2&&A.box){let{id:ae}=Ii[me];if(!je.won.includes(ae)){qi();let Je=G[me];Je.classList.remove("no"),Je.offsetWidth,Je.classList.add("no");return}let m=c().indexOf(ae);for(let Je of new Set([je.toys,c()])){let $e=Je.indexOf(ae);m<0&&$e<0?Je.push(ae):m>=0&&$e>=0&&Je.splice($e,1)}o.show(c()),A.back=Ee.includes(ae),m<0?(o.pop(ae),er()):br(),uo(),A.pop=0,Te();return}if(A.who===2){let ae=us[me];if(A.ute===ae.id&&!U(ae))return Se();A.ute=ae.id}else{let ae=ua[me];if(!U(ae)&&dh.every(m=>m==="hair"||A.look[m]===ae.wear[m]))return Se();Object.assign(A.look,ae.wear,{dye:me?0:A.look.dye})}A.air=0,fa(),J()}function ee(me){let ae={skin:la,tint:oo,dye:lo}[me].length;A.air=me==="tint"?4:0,me==="tint"&&A.look.hair==="bald"?A.look.hair="short":A.look[me]=(A.look[me]+1)%ae,fa(),J()}function Se(){let me=B();if(!me)return;let ae=m=>{m.classList.remove("no"),m.offsetWidth,m.classList.add("no")};if(je.coins<me.price){po(),ae(ci("buy")),ae(ci("jar").parentNode);return}je.coins-=me.price,je.owned.push(me.id),l(),th(hh(8,me.price)),fo(),A.party=2.2,A.pop=0,q(),uo(),Te()}return{S:A,scene:f,camera:g,redress(){A.look&&S.wear(A.look)},open(me=0){A.on=!0,A.t=0,A.air=A.up=0,A.home=s.parent,f.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let ae of s.children)ae.position.z=0,ae.rotation.x=0;document.body.classList.add("build"),he(me)},close(){A.on=!1,A.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(me){A.t+=me,A.pop+=me,A.party=ig(0,A.party-me);let ae=A.t,m=A.who===2,Je=innerHeight,$e=hh(Je/100,innerWidth/178),Nt=m?8.4:3.3,yt=m?28.7:11.3;vt.uTime.value=ae;let Vt=A.pop<.55?ui(A.pop/.55*yo):0,ke=A.pop<.9?.1*ui(A.pop*16)*rg(-A.pop*4):0;if(m)s.position.y=.22*Vt+(A.party>0?.2*sg(ui(ae*9)):0),s.scale.set(1-ke*.3,1+ke*.7,1-ke*.3),A.turn+=((A.back?1.75:0)-A.turn)*Of(3.5,me),o.step(me,ae,3,0,.6*ui(ae*.8));else{let Ae=hh(1,A.pop/.75),$t=(1-(1-Ae)*(1-Ae))*yo*2,rt=A.party>0;S.root.rotation.y=yo+.35+.42*ui(ae*.6)+(A.pop<.75?$t:0),S.root.position.y=.24*Vt+(rt?.18*sg(ui(ae*9)):0),S.root.scale.set(1-ke*.5,1+ke,1-ke*.5),S.head.rotation.set(0,.1*ui(ae*.9),.05*ui(ae*1.7)),S.legs.rotation.y=0,S.sway(ae,3+4*Vt),A.air=ig(0,A.air-me),A.up+=((A.air>0?1:0)-A.up)*Of(A.air>0?9:12,me),!A.air&&A.up<.02&&(A.up=0),S.air(A.up,ae),S.arms.forEach((ut,D)=>{let R=D?1:-1;rt||A.pop<.5?y.set(R*(.6+.2*ui(ae*16)),1,.1):D&&ae%9<1.6?y.set(.7+.3*ui(ae*9),1,-.15):y.set(R*.62,-.8+.05*ui(ae*2.2),-.05),p.setFromUnitVectors(b,y.normalize()),ut.quaternion.slerp(p,Of(12,me))})}let xe=m?3.75:.86;h.scale.set(xe,m?1.6:1,xe),v.scale.set(1.35,1,1.35),v.position.y=.014,v.visible=!m,M.visible=m,M.position.set(-Ln[0]*s.position.y*.6,.03,-Ln[2]*s.position.y*.6);let Pe=m?yo+.8+A.turn+(.55-.1*A.turn)*ui(ae*.45):.35,et=43.5/100*Nt,Ut=m?.3:.12,ct=uh(Pe),W=m?ui(Pe):-ui(Pe),Yt=m?-ui(Pe):ui(Pe),gt=uh(Pe),Bt=m?1.75:1.3;g.aspect=innerWidth/Je,g.fov=2*Math.atan(Nt/2*(Je/(100*$e))/yt)*180/yo,g.near=yt*.7,g.far=yt*1.5,g.updateProjectionMatrix(),x.material.uniforms.a.value=g.aspect,E.set(ct*et,Bt,W*et),g.position.set(E.x+Yt*yt*uh(Ut),Bt+ui(Ut)*yt,E.z+gt*yt*uh(Ut)),g.lookAt(E)}}}var{min:OT,max:YM,sin:Al,cos:ag,random:Ir}=Math,$M=i=>i<0?0:i>1?1:i,fh=i=>(i=$M(i),i*i*(3-2*i)),Qi=(...i)=>new ie(...i),lg={uSunC:Qi(.56,.52,.54),uSkyC:Qi(.46,.48,.58),uGndC:Qi(.36,.25,.22),uRimC:Qi(.34,.33,.42),uFogC:Kr("#ad948f")},kf={uSunC:Qi(.5,.46,.45),uSkyC:Qi(.6,.59,.62),uGndC:Qi(.46,.39,.36),uRimC:Qi(.4,.38,.4),uFogC:Kr("#dccdbb")},cg=Xi[0].light,ZM=kf.uFogC,ug=40;function Bf(i,e,t){let n=Ot(i),s=new Xa;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("nrm",n.attributes.nrm),s.instanceCount=e;let r=new Float32Array(e*4),o=11;for(let l=0;l<r.length;l++)o=o*16807%2147483647,r[l]=l%4===3?((l-3)/4+.5)/e:o/2147483647;s.setAttribute("seed",new Xr(r,4));let a=new at(s,new Vn({uniforms:{uTime:vt.uTime,uL:vt.uL,uSunC:vt.uSunC,uSkyC:vt.uSkyC,uGndC:vt.uGndC,uFogC:vt.uFogC,uDent:vt.uDent,uBend:vt.uBend,uHeave:vt.uHeave,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${Wu}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${ug}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(vec3(0.055, 0.21, 0.44), vec3(0.13, 0.36, 0.58), shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return a.frustumCulled=!1,a.visible=!1,a}function hg({scene:i,M:e,world:t,camera:n}){let s=(U,X,B,q)=>`float big = fract(seed.x * 53.0); vec2 q = ${U===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${U}.0 - cameraPosition.x, ${U}.0) - ${U/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${X}.0 - uTime * (14.0 + 5.0 * big), ${X}.0);
    float k = smoothstep(${B}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${q}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=Bf(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Bf(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),a=Bf(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${ug}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),l=new dt,c=tt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),f=[],g=7,d=()=>(g=g*16807%2147483647)/2147483647;for(let[U,X,B,q]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let ne=-1.75+d()*.1;ne<1.75;ne+=q*(.85+.3*d())){let he=U+d()*14,Te=X+(d()-.5)*5;f.push({m:e[d()<.5?"cloud1Far":"cloud2Far"],x:Al(ne)*he,y:Te,z:-ag(ne)*he,s:B*(.85+.4*d()),r:-ne+(d()-.5)*.5,tint:.8+d()*.2})}let x=new at(Ot(Zn(f)),c);x.frustumCulled=!1;let _={uDown:{value:0}},S=["bolt1","bolt2"].map(U=>new at(Ot(e[U]),new Vn({uniforms:_,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),h=[r,o,a],u=new dt;u.add(...S),u.visible=!1,l.add(x,u),l.visible=!1,i.add(...h,l);for(let U of S)U.frustumCulled=!1;S.forEach(U=>{U.renderOrder=-8.4}),x.renderOrder=-8.3,a.renderOrder=-2,r.renderOrder=o.renderOrder=8;let v=12,w=6,M=tt({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),b=new zi(Ot(e.cloud1Far),M,v);b.frustumCulled=!1,b.visible=!1,i.add(b);let y=new hn,p=Qi(),E=Qi(),A=new Un,I=Qi(0,1,0),N=(U,X)=>{let B=Al(U*127.1+X*311.7)*43758.5;return B-Math.floor(B)},G=U=>{let X=Math.floor(-n.position.z/w)-1;for(let B=0;B<v;B++){let q=X+B,ne=(q%80+80)%80,he=q%2?1:-1,Te=q*w,J=he*(11+9*N(ne,1))+1.8*Al(U*.16+ne),_e=.22+.13*N(ne,2);b.setMatrixAt(B,y.compose(p.set(zt(Te)+J,_e*3.1+.2*Al(U*.3+ne*2)+ef(zt(Te)+J,-Te,n.position),-Te),A.setFromAxisAngle(I,N(ne,3)*6.28),E.set(_e*1.15,_e*1.45,_e*1.5)))}b.instanceMatrix.needsUpdate=!0},L=Qi(),F={kind:"sun",cloud:0,wet:0,mist:0,next:0,flash:9,boom:0},P=(U,X,B,q=0)=>{for(let Te in lg)vt[Te].value.lerpVectors(cg[Te],lg[Te],U),q&&vt[Te].value.lerp(kf[Te],q);vt.uMist.value=q,vt.uSkyC.value.addScalar(X*.3),vt.uSunC.value.addScalar(X*.16),vt.uStorm.value=U,vt.uFlash.value=X,vt.uShade.value=(1-.55*U)*(1-.45*q),vt.uWet.value=B,c.uniforms.uGlow.value=.03+.22*X;let ne=1-.3*B;t.ground.uniforms.uTint.value.set(ne,ne*.99,1-.24*B);let he=1-.5*U;t.clouds.uniforms.uTint.value.set(he,he,he*1.04)},V=U=>{F.kind=U,F.mist=U==="fog"?1:0,F.wet=U==="rain"||U==="storm"?1:0,F.cloud=F.wet?U==="storm"?1:.78:0,F.next=3,F.flash=9,F.boom=0,t.rainy(F.wet>0),t.foggy(F.mist>0)};return{S:F,plan(U,X){if(!U)return V("sun");let B=he=>je[he]>0?(je[he]--,!1):!X,q=B("dry");B("mist")?(je.mist=xf(),V("fog")):q?(je.dry=Ir()<.5?4:5,V(Ir()<.55?"rain":"storm")):V("sun"),Mr()},go(U){cg=Xi[U].light,kf.uFogC=Xi[U].mist||ZM,vt.uSky.value=Xi[U].sky},force:V,clear(){P(0,0,0),vl(0)},step(U){if(F.flash+=U,F.kind==="storm"&&(F.next-=U)<=0){F.next=8+Ir()*7,F.flash=0,F.boom=.9+Ir()*.9,n.getWorldDirection(L);let he=Math.atan2(L.x,-L.z)+(Ir()-.5)*.75,Te=36,J=176,_e=Te*(1.15+Ir()*.3),Ee=Ir()<.5;u.position.set(Al(he)*J,-.075*J,-ag(he)*J),u.rotation.y=-he,u.scale.set(Ir()<.5?-_e:_e,Te+.075*J-1,_e),S.forEach((Ue,ee)=>{Ue.visible=ee===0===Ee})}F.boom>0&&(F.boom-=U)<=0&&Tm(.9);let X=F.flash,B=X<.12?fh(X/.12):Math.exp(-(X-.12)*4.2);_.uDown.value=fh(X/.13)*(X<.5?1.1:YM(0,1.1*(1-fh((X-.5)/.3)))),P(fh(F.cloud),X<2?B:0,F.wet,F.mist),b.visible=F.mist>0,F.mist&&G(vt.uTime.value);let q=F.wet>0,ne=F.kind==="storm"?1:q?.7:0;for(let he of h)he.visible=q,he.material.uniforms.uRain.value=ne;vl(ne),l.visible=q,q&&l.position.set(n.position.x,0,n.position.z),u.visible=X<1.6},get wet(){return F.wet},get rain(){return r},showAll(U){for(let X of[...h,b,l,u,...S])X.visible=U}}}var Tt=i=>document.getElementById(i),zf=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${23}`,{min:kn,max:Xn,abs:jt,sin:Dt,cos:xi,exp:va,atan2:Rl,floor:Pr,PI:jn,hypot:ph,random:Tn}=Math,yn=(i,e,t)=>i<e?e:i>t?t:i,Fn=(i,e,t)=>i+(e-i)*t,Ni=(i,e)=>1-va(-i*e),Ui=(i=0,e=0,t=0)=>new ie(i,e,t);window.addEventListener("error",i=>{Tt("stats").textContent=`problem: ${i.message} \xB7 v${23}`});window.addEventListener("unhandledrejection",i=>{Tt("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${23}`});async function JM(){let i=Tt("view"),e;try{e=new ku({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{Tt("loading").classList.add("no"),Tt("stats").textContent=`no 3D \xB7 v${23} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Vr,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new Gr,n=new ai(46,16/9,.5,700);vt.uTex.value=tm(),vt.uDent.value=nm(),vt.uBend.value=jd;let s=T=>new Promise((j,de)=>new Ga().load(zf(T),j,void 0,()=>de(new Error(T)))),r=async T=>{if(window.ASSETS)return Xu(Uint8Array.from(atob(window.ASSETS[T].split(",")[1]),de=>de.charCodeAt(0)).buffer);let j=await fetch(zf(T));if(!j.ok)throw new Error(`${T} ${j.status}`);return Xu(await j.arrayBuffer())},[o,a,l,c,f,g,d]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),s("shadows.png"),s("shadows2.png"),s("shadows3.png"),s("shadows4.png")]),x={...o,...a,...l},_={};for(let T of["coin","coinFar","puff","loon"])_[T]=Ot(x[T]);let S=gf(x);for(let T of ca)_[T]=S.get(T);let h=[hm(t,x,c),_m(t,x,g),ym(t,x,d)],u=h[0];t.add(om());let v=hg({scene:t,M:x,camera:n,world:{get ground(){return u.ground},get clouds(){return u.clouds},rainy:T=>u.rainy(T),foggy:T=>u.foggy(T)}}),w=tt({lump:.45,freq:.36,round:!0}),M=tt({lump:.4,freq:.7,round:!0}),b=new dt;b.name="ute",t.add(b);let y=Sm(S,x),p=bm();p.set(je.ute);let E=[["panels","front"],["tray","back"]].map((T,j)=>{let de=new dt,Ne=new dt;return Ne.add(new at(y[T[0]],p.mats[j]),new at(y[T[1]],w)),de.add(Ne),b.add(de),{g:de,shell:Ne}}),A=E[1].shell,I=Q0.map(([T,j,de],Ne)=>{let Me=new dt,nt=new at(S.get("wheel"),M);return Me.position.set(T,j,de),Me.add(nt),E[Ne<2?0:1].g.add(Me),{hub:Me,w:nt,x:T,y:j,z:de,up:0}}),N={y:0,pitch:0,roll:0},G=(T,j,de)=>{let Ne=0;for(let Me of[-.24,0,.24,de])for(let nt of[-.11,.11])Ne=Xn(Ne,u.under.at(Me-j,T+nt-zt(Me-j))-(jt(Me)===.24?.05:0));return Ne},L=(T,j,de,Ne,Me)=>{let nt=xi(de),It=Dt(de),Et=m.speed*.045*(xi(m.spin)<0?-1:1);for(let Dn of I){let Nr=Ne*G(T+Dn.x*nt+Dn.z*It,j-Dn.x*It+Dn.z*nt,Et);Dn.up+=(Nr-Dn.up)*Ni(Nr>Dn.up?30:12,Me)}let[Kt,fn,nn,wn]=I.map(Dn=>Dn.up),wi=(fn-Kt+wn-nn)/4/.93,Ei=(nn+wn-Kt-fn)/2/3.06,ji=(Kt+fn+nn+wn)/4+.25*Ei;N.y=ji,N.roll=.6*wi,N.pitch=-.6*Ei;for(let Dn of I)Dn.hub.position.y=Dn.y+yn(Dn.up-ji-.6*(wi*Dn.x+Ei*Dn.z),-.14,.14)},F=null,P=!1,V={get:(T,j)=>(P&&F?F:S).get(T,j)},U=xl(V,M),{root:X,chest:B,head:q,arms:ne}=U;X.position.set(...Vu),A.add(X);let he=[.74,.7,.72],Te=tt({lump:.4,freq:.7,round:!0,tint:he}),J=xl(S,Te,{seated:!0}),_e=ng(S,E[0].shell,A),Ee=tg(S);b.add(Ee.root);let Ue,ee=Vu,Se=!1,me=()=>m.mode==="title"?je.toys:m.toys,ae=T=>{Se=T,E.forEach(j=>{j.g.visible=!T}),Ee.root.visible=T,ee=T?Ff.mate:Vu,(T?Ee.deck:A).add(X),(T?Ee.deck:E[0].shell).add(J.root),X.position.set(...ee),J.root.position.set(...T?Ff.driver:[.44,.85,-.5]),J.root.scale.setScalar(T?1:.82),Te.uniforms.uTint.value.set(...T?[1,1,1]:he),J.open=T,J.look&&J.wear(J.look)},m={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Si(20),puffT:0,face:.5,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0};ae(!1);let Je=T=>{if(T=T&&!!F,T!==P){P=T;for(let j of ca)_[j]=V.get(j);_.mine=Ju(V,je.looks[0]),U.wear(je.looks[0]),Ue=void 0}},$e=()=>{_.mine=Ju(V,je.looks[0]),U.wear(je.looks[0]),J.wear(je.looks[1]),J.arms.forEach((j,de)=>{let Ne=de?1:-1;j.quaternion.setFromUnitVectors(Ui(0,-1,0),Ui(-Ne*.06,-.16,-1).normalize())}),p.set(je.ute),_e.show(me());let T=us.find(j=>j.id===je.ute);Ee.colour([1,3,5].map(j=>parseInt((T.id==="rainbow"?"#f07db0":T.c).slice(j,j+2),16))),Ue=void 0};$e();let Nt=(()=>{let T=new Hn(Zs.ute*2,Zs.ute*2);T.rotateX(-jn/2);let j=T.attributes.uv;for(let Ne=0;Ne<4;Ne++)j.setXY(Ne,j.getX(Ne)/4,.75+j.getY(Ne)/4);let de=new at(T,Nn(c,.66));return de.position.y=.055,de.renderOrder=-3,de.material.depthTest=!1,de.frustumCulled=!1,t.add(de),de})(),yt=(()=>{let T=ol.ride,j=new Hn(T*2,T*2),de=Object.keys(ol).indexOf("ride"),Ne=j.attributes.uv;j.rotateX(-jn/2);for(let nt=0;nt<4;nt++)Ne.setXY(nt,(de%4+Ne.getX(nt))/4,(1-Pr(de/4)+Ne.getY(nt))/2);let Me=new at(j,Nn(f,.66));return Me.position.y=.055,Me.renderOrder=-3,Me.material.depthTest=!1,Me.frustumCulled=!1,Me.visible=!1,t.add(Me),Me})(),Vt=new at(S.get("gift"),M);Vt.visible=!1,b.add(Vt);for(let T of[b])T.traverse(j=>{j.frustumCulled=!1});let ke=14,xe=48,Pe=56,et=40,Ut=56,ct=(T,j,de)=>{let Ne=new zi(T,j,de);return Ne.frustumCulled=!1,Ne.instanceMatrix.setUsage(Rd),t.add(Ne),Ne},W=ct(_.coin,tt({lump:.5,freq:.62,glow:.07}),xe),Yt=ct(_.coinFar,W.material,xe),gt=tt({lump:.4,freq:.4,round:!0}),Bt=[null,[150,104,214],[84,156,226]].map(T=>ct(T?S.get("loon",{pink:T}):_.loon,gt,6)),Ae=ct(_.puff,tt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),Pe),$t=ct(Ot(x.crumb),tt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),et),rt=(()=>{let j=new Uint8Array(4096);for(let Ne=0;Ne<1024;Ne++){let Me=ph(Ne%32-15.5,Pr(Ne/32)-15.5)/15.5;j[Ne*4]=255*yn(1-Me,0,1)**1.3*1,j[Ne*4+3]=255}let de=new os(j,32,32);return de.magFilter=de.minFilter=zn,de.needsUpdate=!0,de})(),ut=new Hn(1,1);ut.rotateX(-jn/2);let D=ct(ut,Nn(rt,.7),xe);D.position.y=.07,D.renderOrder=-3,D.material.depthTest=!1;let R=ct(Ot(x.crumb),tt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),Ut),Y=[],oe=[],ce=[],Re=[];for(let T=0;T<Ut;T++)Re.push({t:9,life:1});for(let T=0;T<Pe;T++)oe.push({t:9,life:1});for(let T=0;T<et;T++)ce.push({t:9,life:1});m.hat=_.mine?"mine":null;let Le={x:0,y:0,seen:!1},re={l:0,r:0},Q=T=>Object.assign(T,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,gone:!!T.extra}),Oe=T=>m.s+T.run-m.run,Ye=T=>(T.run-m.run)*m.f,O=T=>T.kind==="high"||T.kind==="loon";function pe(){Y.length=0;for(let Me=0;Me<ke;Me++)Y.push(Q({extra:!0,i:Me,run:0,o:0,y:1.35}));if(m.mode==="title")return;let T=ee[1]+3.5,j=(Me,nt,It,Et)=>Y.push(Q({i:Y.length,run:Me,o:nt,y:It,kind:Et})),de=(Me,nt=Me)=>!Uf(m).some(It=>Me<It.at+13&&nt>It.at-13)&&!xa.some(It=>Me<It.at+8&&nt>It.at-8),Ne=(Me,nt)=>Lt.coinAt(Me)||3.4*Dt(nt*.95)+.9*Dt(nt*2.3);for(let Me=34,nt=0,It=0;Me<Wn-26;nt++){if(!de(Me)){Me+=3,nt--;continue}if(m.mode==="drive"){j(Me,Ne(Me,nt),1.35,"road"),Me+=17;continue}let Et="ccaccl"[It%6],Kt=!Lt.busy(Me)&&de(Me,Me+6);if(It++,Et==="a"&&Kt){let fn=m.mode==="both"?yn(Ne(Me,nt),-2.2,2.2):0;[-.2,.15,-.2].forEach((nn,wn)=>j(Me+wn*2.7,fn+.25*(wn-1),T+nn,"high")),Me+=5.4+14}else Et==="l"&&Kt?(j(Me,m.mode==="both"?yn(Ne(Me,nt),-2.2,2.2):.3*Dt(nt),T+1.15,"loon"),Me+=15):m.mode==="both"?(j(Me,Ne(Me,nt),1.35,"road"),Me+=14):(j(Me,(nt%2?1:-1)*(3.3+2.9*jt(Dt(nt*1.7))),1.9+1.7*jt(Dt(nt*2.9+1)),"side"),Me+=13)}}function De(T){m.place=T,_r(T),u=h[T],h.forEach(Ne=>{Ne.root.visible=Ne===u}),v.go(T),Ae.material.uniforms.uTint.value.set(...Xi[T].dust);let j=document.documentElement.classList,de=(T+1)%(je.found+1);h.forEach((Ne,Me)=>{j.toggle("in"+Me,Me===T),j.toggle("go"+Me,Me===de)}),j.toggle("found",je.found>0)}function ze(T,j=!1){let{hat:de,lost:Ne}=m,Me=j&&m.place<h.length-1;j&&(je.place=Me?m.place+1:0,je.found=Xn(je.found,je.place),Mr()),De(je.place),m.paused=!1,m.mode=T,m.stage="go",document.body.className=T;let nt=T!=="title",It=Me?Se:m.next==="ride"||je.ride===0;Me||(m.rode=m.next==="ride",nt&&!It&&je.ride--),It!==Se&&ae(It),m.riding=It,m.gift&&(m.gift=null,Vt.visible=!1),Tt("prize").className="",Tt("counter").classList.remove("full"),pt(),Me||(m.toys=[...je.toys]),_e.show(me()),Object.assign(m,{s:nt?0:20,run:nt?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,brace:!1,chestT:0,target:null,hat:_.mine?"mine":null,lost:!1,view:nt?1:0,speed:nt?2:8,tally:{},plan:{hat:Tn()<.6?0:1,cut:Tn()<.4?0:1,bee:Pr(Tn()*3),grub:Pr(Tn()*3)}}),Me&&Object.assign(m,{hat:de,lost:Ne}),j&&(Object.assign(m,{y:10.5,vy:-1,party:1.6}),Lm()),m.camYaw=Si(m.s),nt&&m.next&&!It?v.force(m.next):v.plan(nt,It),nt&&(m.next=null,xt());for(let Et of[oe,ce,Re])for(let Kt of Et)Kt.t=9;Lt&&Lt.fresh(),ge.price(0),Ve.t=-1,Ve.long=k,Ce.pad=null,ft(Me?m.count:0,!0),pe(),en.fresh(),Le.x=0,Le.seen=!1,Ke=null,b.visible=!0}let We=(T,j,de)=>{T.style.transform=`translateY(${(100-96*kn(1,j/de)**.9).toFixed(1)}%)`},He=T=>{je.coins=yn(je.coins+T,0,co),Mr(),We(Tt("heap2"),je.coins,co)},ft=(T,j)=>{m.count=T,m.gift&&m.gift.t<1.3&&(T=_l),vo(Tt("count"),T),We(Tt("heap"),T,_l);let de=Tt("counter");de.classList.remove("bump"),de.offsetWidth,T&&!j&&de.classList.add("bump")},ge={travel(){_t(()=>ze(m.mode,!0),!0)},mateHead(T,j){q.updateWorldMatrix(!0,!1),T.set(0,j?0:.3,0).applyMatrix4(q.matrixWorld)},leap(T){Ve.t=0,Ve.got=!0,Ve.kind=0,Ve.long=yn(T+k/2,k,1.9),Ef(),ge.count("jump")},hang(T){Ve.t>=0&&(Ve.long=Xn(Ve.long,Ve.t+T+k/2))},bump(){m.bump=14,m.speed=0,m.vy=3.4,m.y=Xn(m.y,.01),m.nose=.1,m.shock=.9,er()},slow(T,j){m.slowV=T,m.slowT=j},hop(T){m.vy=T,m.y=Xn(m.y,.01)},party(T){m.party=T},count(T){m.tally[T]=(m.tally[T]||0)+1},price(T){Tt("price").style.display=T?"":"none",vo(Tt("cost"),T)},spill(){let T=kn(5,m.count);if(!T){po();return}let j=0;ge.mateHead(Rn);for(let de of St(T))Object.assign(Q(de),{gone:!1,run:m.run+14+j*5,o:yn(m.o*.5+(j%2?1:-1)*(.6+Tn()*2.4),-4,4),y:1.35,drop:0,wait:j*.05,from:Rn.clone()}),j++;ft(m.count-j),He(-j),po(),Am(j)},pay(T,j){let de=0;ge.mateHead(Rn);for(let Ne of St(T))Object.assign(Q(Ne),{gone:!1,pay:0,wait:de*.11,from:Rn.clone(),to:j.clone()}),de++;ft(Xn(0,m.count-T)),He(-T)},treat(T,j){let de=0;for(let Ne of St(j))Object.assign(Q(Ne),{gone:!1,run:m.run,fly:0,dur:.45+de*.16,from:Ui(T.x+(de-(j-1)/2)*.5,T.y+.3*(de%2),T.z)}),de++},puffs(T,j){for(let de of oe){if(!j)break;if(de.t<de.life)continue;j--;let Ne=Tn()*6.283;Object.assign(de,{t:0,life:.7+Tn()*.4,x:T.x+xi(Ne)*.4,y:.25,z:T.z+Dt(Ne)*.4,vx:xi(Ne)*3,vy:.8+Tn(),vz:Dt(Ne)*3,size:.45+Tn()*.4,r:Tn()*6})}},drops(T,j,de,Ne){for(let Me of Re){if(!j)break;if(Me.t<Me.life)continue;j--;let nt=Tn()*6.283,It=.4+Tn()*.6;Object.assign(Me,{t:0,life:Ne?.45:.8,x:T.x,y:T.y,z:T.z,vx:xi(nt)*de*It,vz:Dt(nt)*de*It,vy:(Ne?1.6:3)+Tn()*de,size:(Ne?.1:.16)+Tn()*.14})}},burst:(...T)=>se(...T),hand:T=>T.copy(dn),ended(){let T=Tt("won");T.innerHTML="",m.toys.forEach(j=>{let de=Ii.findIndex(Me=>Me.id===j),Ne=document.createElement("i");Ne.style.backgroundPosition=`${de%7*100/6}% ${Pr(de/7)*100}%`,T.appendChild(Ne)}),Tt("end").classList.toggle("loot",m.toys.length>0)}},St=T=>{let j=Y.filter(de=>de.extra&&de.fly<0&&de.pay<0&&de.drop>=1);return[...j.filter(de=>de.gone),...j.filter(de=>!de.gone&&Ye(de)<-14)].slice(0,T)};function Qe(T,j){if(T.gone||T.fly>=0||T.drop<1)return;let de=Oe(T);if(O(T)&&ge.count("high"),T.kind==="loon"){T.gone=!0,qn.set(zt(de)+T.o,T.y,-de),se(qn,16,5),Dm(),ge.treat(qn.setY(T.y-1.2),2),ge.count("pop");return}T.fly=0,T.dur=0,T.from=Ui(zt(de)+T.o,T.y,-de),m.grab=.45,m.target=T,j||br()}function Xe(){let T=Ii.map(nt=>nt.id),j=T.filter(nt=>!m.toys.includes(nt)),de=j.filter(nt=>!je.won.includes(nt)),Ne=de.length&&Tn()<.6?de:j.length?j:T,Me=Ne[Pr(Tn()*Ne.length)];je.won.includes(Me)||je.won.push(Me),m.toys.includes(Me)||m.toys.push(Me),m.gift={id:Me,t:0},ft(Xn(0,m.count-_l),!0),Mr(),Cm(),Tt("counter").classList.add("full")}function z(T,j){let de=m.gift;if(!de)return;let Ne=de.t;de.t+=T;let Me=de.t,nt=Se?5.6:3.7,It=Et=>Ne<Et&&Me>=Et;if(It(1.3)&&(Tt("counter").classList.remove("full"),ft(m.count,!0),ge.party(3.2)),Vt.visible=Me>1&&Me<2.5,Vt.visible){let Et=kn(1,(Me-1)/.45),Kt=Xn(0,Me-1.45),fn=.22*va(-Kt*6)*xi(Kt*24)*(Me>1.45?1:0),nn=Me>2.25?1+(Me-2.25)*1.6:1;Vt.position.set(0,Fn(nt+7,nt,Et*Et),.6),Vt.scale.set(nn*(1+fn*.6),nn*(1-fn),nn*(1+fn*.6)),Vt.rotation.set(0,.5,Me>1.6?.13*Dt((Me-1.6)*34)*kn(1,(Me-1.6)*2):0)}if(It(1.45)&&qi(),It(2.5)){Vt.getWorldPosition(Rn),ge.burst(Rn.clone(),40,8),Im(),fo(),_e.show(me()),_e.pop(de.id);let Et=Ii.findIndex(Kt=>Kt.id===de.id);Tt("prize").firstElementChild.style.backgroundPosition=`${Et%7*100/6}% ${Pr(Et/7)*100}%`,Tt("prize").className="on"}It(2.7)&&er(),Me>5.4&&(Tt("prize").className="",m.gift=null)}function ve(T,j){ft(m.count+1),He(1),ju(m.count-1),T.gone=!0,se(j,7,3),m.count>=_l&&!m.gift?Xe():m.count%10===0&&(m.party=2.2,fo(),se(j,26,6))}function se(T,j,de){for(let Ne of ce){if(!j)break;if(Ne.t<Ne.life)continue;j--;let Me=Tn()*6.283,nt=Tn();Ne.t=0,Ne.life=.6+Tn()*.5,Ne.x=T.x,Ne.y=T.y,Ne.z=T.z,Ne.vx=xi(Me)*de*nt,Ne.vz=Dt(Me)*de*nt-m.speed*m.f*.8,Ne.vy=2+Tn()*de,Ne.size=.12+Tn()*.14}}let Ie=()=>{let T=null,j=1,de=Ui(),Ne=n.aspect;for(let Me of Y){if(Me.gone||Me.fly>=0||Me.drop<1)continue;let nt=Ye(Me),It=Oe(Me);if(nt>(v.S.mist?40:62)||nt<-9||(de.set(zt(It)+Me.o,Me.y+ra(zt(It)+Me.o,-It,n.position),-It).project(n),de.z>1||jt(de.x)>1.1))continue;let Et=ph(n.position.x-zt(It)-Me.o,n.position.z+It),Kt=.6/(Et*.4245),fn=ph((de.x-Le.x)*Ne,de.y-Le.y)/Xn(.17,Kt*1.7);fn<j&&(j=fn,T=Me)}return T},Ke=null,st="remote",ht=T=>{st="remote",Le.x=T.clientX/innerWidth*2-1,Le.y=1-T.clientY/innerHeight*2,Le.seen=Le.steer=!0,re.l=re.r=0},Rt=window.PointerEvent?"pointer":"mouse";addEventListener(Rt+"move",ht,{passive:!0}),addEventListener(Rt+"down",T=>{ht(T),da(),!(we.S.on||m.paused)&&(T.target.closest&&T.target.closest("button")||Lt.press(!0)||ue("pointer"))});let Ve={t:-1,kind:3,land:9,got:!1},k=.9,le=1.55;function ue(T){if(!(m.mode==="title"||m.stage!=="go"||m.paused||we.S.on||m.tapBy!==T&&m.time-m.tapped<.3)){if(m.tapped=m.time,m.tapBy=T,Lt.feed(dn)){m.grab=.35,m.target=null;return}if(T==="pointer"&&m.mode==="collect"){let j=Ie();if(j&&!O(j)){Qe(j);return}}Ve.t<0&&(Ve.t=0,Ve.got=!1,Ve.long=k,Ve.kind=(Ve.kind+1)%4,Ef(),ge.count("jump"))}}let ye=1.5,Ge=()=>Y.some(T=>!T.gone&&T.fly<0&&Ye(T)<-5&&Ye(T)>-170),Ze=()=>m.mode!=="title"&&m.stage==="go"&&!m.paused&&!(m.turn>0)&&m.y<.2&&m.run<Wn-58&&!Lt.cutting&&(m.f<0||m.run>14),lt=()=>{m.turn>0||(m.asked=1.6,Ct())},Ct=()=>{if(Ze()){let T=m.f>0;m.asked=0,fe(),m.roam=T&&!Ge()?7:0}};function fe(){Ze()&&(m.turn=ye,m.from0=m.spin,m.swing=m.o*m.f>0?1:-1,Le.steer=!1,Le.x=0,Nm(),ge.count("turn"))}Tt("turn").onclick=()=>{lt(),Tt("turn").blur()};let be="",xt=()=>{Tt("about").textContent=m.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",ride:"dinosaur ride"}[m.next]}`:be};Tt("corner").onclick=()=>{if(m.mode!=="title"||At)return;let T=[null,"fog","rain","storm","ride"];m.next=T[(T.indexOf(m.next||null)+1)%T.length],da(),js(),xt();let j=m.next==="ride"||je.ride===0;j!==Se&&(ae(j),m.riding=j)};let pt=()=>{let T=m.mode!=="title"&&Ce.on;Tt("tip").className=T?"on":"",m.tip=T?8:0},At=!1,_t=(T,j)=>{At||(At=!0,j||(da(),js(),T!=="title"&&C()),Tt("wipe").className="on",setTimeout(()=>{typeof T=="function"?T():ze(T),setTimeout(()=>{Tt("wipe").className="",At=!1},90)},230))},C=()=>{try{if(!document.fullscreenElement){let T=document.documentElement.requestFullscreen();T&&T.catch(()=>{})}}catch{}};Tt("drive").onclick=()=>_t("drive"),Tt("collect").onclick=()=>_t("collect"),Tt("both").onclick=()=>_t("both"),Tt("build").onclick=Tt("me").onclick=()=>_t(()=>we.open(m.mode==="drive"?1:0)),Tt("home").onclick=()=>_t("title"),Tt("again").onclick=()=>{Lt.choosing?_t(m.mode):Lt.poke()},Tt("next").onclick=()=>{if(!Lt.choosing||At){Lt.poke();return}js(),Lt.dive(),Tt("next").blur()},Tt("place").onclick=()=>_t(()=>{je.place=(je.place+1)%(je.found+1),Mr(),ze("title")}),Tt("pads").onclick=()=>{da(),js(),setTimeout(()=>{location.href=`pads.html?v=${23}`},150)};let H={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},te=()=>we.S.on||m.paused||m.mode==="title"||m.stage==="end",$=()=>{vf(!1,0),vl(0),yl(0)},K=T=>{T===!!m.paused||T&&(At||we.S.on||m.mode==="title"||m.stage==="end")||(m.paused=T,document.body.classList.toggle("paused",T),T?($(),re.l=re.r=0):(Le.seen=!1,document.activeElement&&document.activeElement.blur()),js())};Tt("onward").onclick=()=>K(!1),Tt("home3").onclick=()=>_t("title"),Tt("halt").onclick=()=>K(!0),Tt("me3").onclick=Tt("me").onclick,addEventListener("keydown",T=>{let j=H[T.key];if(T.key==="Enter"&&!te()&&!(document.activeElement&&document.activeElement.closest("button"))&&!T.repeat){T.preventDefault(),Lt.press(!1)||ue("key");return}if(j){if(j[1]>0&&!te()&&!T.repeat&&!(Ce.on&&jt(Ce.y)>.3)&&lt(),T.preventDefault(),te()){st="pad",T.repeat||Fe(...j);return}j[0]&&(j[0]<0?re.l=1:re.r=1,T.repeat||Lt.pick(j[0]))}});function Fe(T,j){let de=document.activeElement,Ne=[...document.querySelectorAll("button")].filter(fn=>fn.offsetWidth&&getComputedStyle(fn).visibility!=="hidden"),Me=fn=>{let nn=fn.getBoundingClientRect();return[nn.left+nn.width/2,nn.top+nn.height/2]};if(!Ne.includes(de)){(we.S.on?Tt("shelf").firstChild:m.paused?Tt("onward"):m.stage==="end"?Tt("next"):T>0?Tt("collect"):Tt("drive")).focus({focusVisible:!0});return}let[nt,It]=Me(de),Et=null,Kt=1e9;for(let fn of Ne){if(fn===de)continue;let[nn,wn]=Me(fn),wi=(nn-nt)*T+(wn-It)*j,Ei=jt((nn-nt)*j)+jt((wn-It)*T);if(wi<8||Ei>wi*2.2)continue;let ji=wi*(Ei<(T?de.offsetHeight:de.offsetWidth)*.4?.4:1)+Ei*1.8;ji<Kt&&(Kt=ji,Et=fn)}Et&&(Et.focus({focusVisible:!0}),br())}let Ce={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,pad:null,pull:0},Be=()=>{let T=document.activeElement&&document.activeElement.closest("button");return T&&T.offsetWidth&&getComputedStyle(T).visibility!=="hidden"?T:null},qe=!1,mt=()=>{let T=st==="pad"&&te();if(T!==qe&&(qe=T,document.documentElement.classList.toggle("steer",T)),T&&!At&&!Be()){let j=we.S.on?Tt("shelf").firstChild:m.paused?Tt("onward"):m.stage==="end"?Tt("next"):Tt("drive");j&&j.focus({focusVisible:!0})}};function bt(T){if(mt(),(Ce.wait-=T)>0)return;let j=null,de=0,Ne=0,Me=!1,nt=!1;try{for(let nn of navigator.getGamepads?navigator.getGamepads():[])if(nn&&nn.connected&&nn.axes.length>1&&nn.buttons.length){let wn=Dn=>!!(nn.buttons[Dn]&&nn.buttons[Dn].pressed),wi=(wn(15)?1:0)-(wn(14)?1:0)||nn.axes[0],Ei=(wn(13)?1:0)-(wn(12)?1:0)||nn.axes[1];j=nn;let ji=m.mode==="both"&&!te();ji&&Ce.pad===null&&(jt(wi)>.5||jt(Ei)>.5)&&(Ce.pad=nn.index),(!ji||Ce.pad===null||Ce.pad===nn.index)&&(jt(wi)>jt(de)&&(de=wi),jt(Ei)>jt(Ne)&&(Ne=Ei)),Me=Me||wn(0)||wn(1)||wn(2)||wn(3),nt=nt||wn(8)||wn(9)||wn(16)||wn(17)||wn(4)&&wn(5)}}catch{j=null}if(!!j!==Ce.on&&(Ce.on=!!j,document.documentElement.classList.toggle("pad",Ce.on),pt()),!j){Ce.wait=.5,Ce.x=Ce.y=0,Ce.pad=null;return}Ce.y=Ne;let It=st==="pad";(Me||nt||jt(de)>.5||jt(Ne)>.5)&&(st="pad"),Ce.x=jt(de)<.15?0:(de-.15*Math.sign(de))/.85;let Et=jt(Ne)>jt(de)&&jt(Ne)>.6?Math.sign(Ne):0,Kt=Et?0:de>.6?1:de<-.6?-1:0,fn=(Kt||Et)&&(Kt!==Ce.side||Et!==Ce.tilt);if(fn?Ce.again=.45:(Kt||Et)&&te()&&(Ce.again-=T)<=0&&(Ce.again=.17,fn=!0),fn&&(te()?It&&Be()&&Fe(Kt,Et):Kt&&m.stage!=="go"&&Lt.pick(Kt)),Ce.side=Kt,Ce.tilt=Et,Ne>.5&&Ne>jt(de)*.85&&!te()){let nn=Ce.pull;Ce.pull+=T,nn<.13&&Ce.pull>=.13&&lt()}else Ne<.35&&(Ce.pull=0);if(Me&&!Ce.down)if(da(),te()){let nn=Be();nn&&qe&&nn.click()}else Lt.press(!1)||ue("pad");Ce.down=Me,nt&&!Ce.back&&(we.S.on?Tt("done").click():m.stage==="end"?_t("title"):K(!m.paused)),Ce.back=nt,mt()}addEventListener("keyup",T=>{T.key==="ArrowLeft"&&(re.l=0),T.key==="ArrowRight"&&(re.r=0)}),addEventListener("contextmenu",T=>T.preventDefault());let Ft=[720,810,900,1080],ot=[24,25,30,48,50,60,72,75,90,100,120,144,165],Zt=+new URLSearchParams(location.search).get("q")||0,_n=!1,en={size:Ft.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,rn())},to(T){this.size=T,this.slow=this.sum=this.good=0,this.skip=1,rn()},tick(T,j=0){if(!this.t0){this.t0=this.last=T;return}this.gaps.push(T-this.last),this.last=T,this.work+=j,this.n++;let de=T-this.t0;if(de<1e3)return;this.fps=this.n*1e3/de;let Ne=this.work/this.n,Me=this.gaps.sort((Et,Kt)=>Et-Kt),nt=1e3/Me[Pr(Me.length*.25)],It=ot.find(Et=>jt(Et-nt)<Et*.03);this.hz=It||Math.round(nt),this.n=0,this.t0=T,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!Zt&&!_n&&this.judge(this.fps)),Tt("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${Ne.toFixed(1)} \xB7 v${23}`},judge(T){this.hold--;let j=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let de=this.trial;if(de.sum+=T,++de.n<2)return;this.trial=null,de.sum/2>de.before+2.5?(this.need=kn(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=kn(600,this.wait*4),this.to(de.from))}else T<j*.9?(this.good=0,this.sum+=T,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Xn(0,this.size-(this.size===Ft.length-1?2:1))))):(this.slow=this.sum=0,T>j*.95&&++this.good>=this.need&&this.size<Ft.length-1&&this.to(this.size+1))}};function rn(){let T=innerWidth/innerHeight,j=Math.round(innerHeight*(devicePixelRatio||1)),de=Zt||kn(_n?1440:Ft[en.size],j);e.setSize(Math.round(de*T),de,!1),n.aspect=T,n.fov=T<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",rn),rn(),document.addEventListener("visibilitychange",()=>{Em(document.hidden),en.n=0,en.t0=0,en.work=0,en.gaps.length=0,en.skip=2});let we=og({kit:S,near:{get:(T,j,de)=>(F||S).get(T,j,de)},blob:rt,shadowMap:c,ute:b,paint:p,toys:_e,worn:me,onCoins:()=>He(0),onDone:()=>_t(()=>{let T=we.S.hatWas,j=je.looks[0];we.close(),_n=!1,Jt&&(Jt.dispose(),Jt=null),en.fresh(),rn(),$e();let de=j.hat+j.dye;((m.mode==="title"||!m.lost)&&(m.hat==="mine"||!m.hat)||de!==T)&&(m.hat=_.mine?"mine":null,m.lost=!1,Lt.skipShop()),ft(m.count,!0),Se!==m.riding&&ae(m.riding),m.paused&&(bo(1e-4),$()),Le.seen=!1,re.l=re.r=0,mh=performance.now()})}),Jt=null,sn=new at(new Hn(2,2),new Vn({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));sn.frustumCulled=!1,we.paint=()=>{let T=i.width,j=i.height;Jt?(Jt.width!==T||Jt.height!==j)&&Jt.setSize(T,j):(Jt=new vi(T,j,{samples:4,minFilter:In,magFilter:In}),e.properties.get(Jt).__useRenderToTexture=!1),e.setRenderTarget(Jt),e.render(we.scene,we.camera),e.setRenderTarget(null),sn.material.uniforms.map.value=Jt.texture,e.render(sn,we.camera)};let fs=we.open;we.open=T=>{we.S.hatWas=je.looks[0].hat+je.looks[0].dye,$(),v.clear(),vt.uHeave.value.set(0,0,0,0),vt.uSunDir.value.copy(ll),Se&&ae(!1),yt.visible=!1,fs(T),_n=!0,en.fresh(),rn()};let Lt=Jm({scene:t,M:x,geo:_,bigShadow:f,greenShadow:g,wildShadow:d,blob:rt,G:m,ptr:Le,camera:n,act:ge}),So=new hn,ps=new Un,ms=new Un,un=new Ti,Rn=Ui(),Fi=Ui(),dn=Ui(),on=Ui(),$i=Ui(0,-1,0),ks=Ui(),Hf=Ui(),Vf=Ui(),qn=Ui(),Lr=(T,j,de,Ne,Me,nt,It,Et,Kt=0,fn=0,nn=0)=>{T.setMatrixAt(j,So.compose(Rn.set(de,Ne,Me),ps.setFromEuler(un.set(Kt,fn,nn)),Fi.set(nt,It,Et)))},Dr=T=>(T=yn(T,0,1),T*T*(3-2*T)),dg=T=>{let j=yn((T-.6)/.2,0,1),de=Dt(j*jn);return{along:Dr(T/.46),y:T<.3?5.7*Dt(T/.3*jn/2):T<.6?Fn(5.7,2.3,((T-.3)/.3)**2):T<.8?2.3+.1*Dt(j*38)*de:Fn(2.3,-5.2,((T-.8)/.2)**2),pitch:T<.14?.5*Dr(T/.14):Fn(.5,-jn/2,Dr((T-.14)/.38)),roll:.13*Dt(j*32)*de}},Gf=.5;function bo(T){m.time+=T,vt.uTime.value=m.time,bt(T);let j=m.mode!=="title",de=m.mode==="drive"||m.mode==="both",Ne=Lt.leap(),Me=m.mode==="drive"?13:m.mode==="both"?10:m.mode==="collect"?8.5:8;m.slowT=Xn(0,m.slowT-T),m.shock=Xn(0,m.shock-T),m.wet&&(Me=kn(Me,8.5)),m.slowT>0&&(Me=kn(Me,m.slowV));let nt=Me;j&&(Me=Lt.speed(Me));let It=m.turn>0;It&&(Me=kn(Me,4.2)),m.speed+=(Me-m.speed)*Ni(m.slowT>0||Me<nt?7:1.7,T),Me===0&&m.speed<.05&&(m.speed=0),m.bump>0&&(m.speed=0,m.bump=m.bump<.6?0:m.bump*va(-4.6*T),m.bump||(m.nose=0)),Ne>=0&&(m.speed=0);let Et=Ne>=0?dg(Ne):null;Et?m.from||(m.from={o:m.o,run:m.run}):m.from=null,Et&&(m.vo=0,m.o=Fn(m.from.o,0,Et.along));let Kt=1.2*Dt(m.time*.5),fn=null;de&&(m.mode==="drive"&&(re.l||re.r)&&m.stage==="go"&&(Le.x=yn(Le.x+(re.r-re.l)*T*1.4,-.75,.75),Le.seen=Le.steer=!0),Ce.x?(fn=m.f*Math.sign(Ce.x)*Math.pow(jt(Ce.x),1.4),Kt=m.o+fn*3,Le.steer=!1):m.mode==="drive"&&Le.seen&&Le.steer!==!1?Kt=m.f*Le.x*n.aspect*.4245*10.5/(1-Gf):(Kt=Ce.on?m.o:0,Ce.on&&(fn=0)),Kt=yn(Kt,-Lt.edge(-1),Lt.edge(1)));let nn=Kt;j&&(Kt=Lt.drift(Kt));let wn=de&&m.stage==="go"&&Kt===nn,wi=Math.sign(m.vo),Ei=j&&wn?v.wet:0,ji=wi&&m.o*wi>Lt.edge(wi)-.6?1:1-.62*Ei,Dn;if(wn&&fn!==null){let Z=yn(fn*6.5,(-Lt.edge(-1)-m.o)*3,(Lt.edge(1)-m.o)*3);Dn=(Z-m.vo)*(jt(Z)<jt(m.vo)?8:5)*ji,m.skid=Z-m.vo}else{let Z=wn?4.4:de&&m.stage==="go"?6.5:2.4,Gt=(Kt-m.o)*Z/2;Dn=((wn?yn(Gt,-7.5,7.5):Gt)-m.vo)*2*Z*ji,m.skid=yn(Gt,-7.5,7.5)-m.vo}let Nr=m.f;It&&(m.turn=Xn(0,m.turn-T),m.spin=m.from0+m.swing*jn*Dr(1-m.turn/ye),Nr=xi(m.spin),m.f=Nr<0?-1:1,Dn=0,m.skid=0,m.vo=-Dt(m.spin)*m.speed,Kt=m.o,!m.turn&&jt(m.spin)>4&&(m.look-=m.spin,m.spin=0)),m.asked>0&&(m.asked-=T,Ct()),m.look+=(m.spin-m.look)*Ni(It?3.2:4.5,T),m.back=j&&xi(m.look)<0,m.f<0&&!It&&(m.run<14||!Y.some(Z=>!Z.gone&&Ye(Z)>-3&&Ye(Z)<170)&&!((m.roam-=T)>0))?(m.done1=(m.done1||0)+T)>.35&&(m.done1=0,fe()):m.done1=0,m.drift+=(yn(m.skid*m.f*.055,-.26,.26)*Ei-m.drift)*Ni(6,T),m.vo=yn(m.vo+Dn*T,-11,11),m.stage==="go"||Ne>=0?m.o+=m.vo*T:m.vo=0;{let Z=(m.speed*Nr-m.bump*m.f)*T;m.s+=Z,m.run+=Z}let Zf=m.s>Qt?1:m.s<0?-1:0;if(Zf){let Z=Zf*Qt;m.s-=Z,j||(m.run-=Z);for(let Gt of Y)Gt.from&&(Gt.from.z+=Z),Gt.to&&(Gt.to.z+=Z);for(let Gt of[oe,ce,Re])for(let gn of Gt)gn.z+=Z;Lt.shift(Z)}(m.y>0||m.vy>0)&&(m.vy-=17*T,m.y+=m.vy*T,m.y<=0&&(m.y=0,m.vy<-2.4?(m.vy*=-.38,m.y=.01,qi(),jt(m.o)<xn&&!m.wet&&ge.puffs(qn.set(zt(m.s)+m.o,0,-m.s+1),5)):m.vy=0));let Jf=Si(m.s),ya=zt(m.s)+m.o,Ur=-m.s,fg=Rl(Jf*Xn(m.speed,1)+(It?0:m.f*m.vo),Xn(m.speed,1));m.yaw+=(fg-m.yaw)*Ni(16,T),m.steer+=((It?-.55*m.swing:yn(m.f*(Kt-m.o)*.16+(Si(m.s+6*m.f)-Jf)*1.2,-.55,.55))-m.steer)*Ni(18,T),m.lean+=((It?.08*m.swing*Dt(jn*m.turn/ye):yn(-Dn*m.f*.0016,-.09,.09))-m.lean)*Ni(9,T);let Kf=jt(m.o)<xn-.6,gh=Kf?.012:.03,En=m.time,Cl=Et?Et.y+m.high*Et.along:m.y,Il=Et?Ur-Et.along*(Wn-1.5-m.from.run):Ur,Pl=Et?Fn(ya,zt(m.s+Wn-m.run),Et.along):ya;b.visible=Ne<1,m.whirl=Xn(0,m.whirl-T);let wo=(m.spin-m.yaw-m.drift+4*jn*(m.whirl>0?Dr(1-m.whirl/1.5):0))*(Et?1-Et.along:1);L(Pl,Il,wo,Et?1-Et.along:1,T),b.position.set(Pl,Cl+N.y,Il),Et?b.rotation.set(Et.pitch,wo,Et.roll,"YXZ"):(m.tilt+=((m.y>.02?m.nose:0)-m.tilt)*Ni(11,T),b.rotation.set(yn(m.vy*.02,-.12,.12)+m.tilt+(Se?0:N.pitch),wo,Se?0:N.roll,"YXZ")),Nt.position.set(Pl-Ln[0]*Cl*.6,.055,Il-Ln[2]*Cl*.6),Nt.rotation.y=yt.rotation.y=wo-(xi(m.spin)<0?jn:0),yt.position.copy(Nt.position),Nt.visible=Ne<.36&&!Se,yt.visible=Ne<.36&&Se;let xh=kn(1,m.speed/6),pg=gh*(Dt(En*21)+Dt(En*33.7))*xh+.006*Dt(En*40)+.012;for(let Z of E)Z.shell.rotation.set(gh*.35*Dt(En*17)*xh,0,-m.lean+gh*.4*Dt(En*13.3)*xh),Z.shell.position.y=pg+.9*jt(Z.shell.rotation.z)+1.7*jt(Z.shell.rotation.x);if(E[0].g.position.z=-m.gap,E[1].g.position.z=m.gap*.85,E[0].g.rotation.x=yn(m.gap,-.2,1.3)*.14,E[1].g.rotation.x=-yn(m.gap,-.2,1.3)*.12,b.scale.z=m.gap<0?1+m.gap:1,m.wheel-=m.speed*T/.52,I.forEach((Z,Gt)=>{Z.w.rotation.x=m.wheel,Z.hub.rotation.y=Gt<2?-m.steer:0}),Se){let Z=Lt.friend,Gt=null;if(Z){let gn=Rl(-(Z.x-Pl),-(Z.z-Il));Gt=yn(Rl(Dt(gn-wo),xi(gn-wo)),-1.25,1.25)}Ee.root.rotation.z=-m.lean*1.2,Ee.root.position.y=Et?-.9*Et.along:0,Ee.step(T,En,{speed:m.speed,steer:m.steer,up:Cl,shock:m.shock>0,party:m.party>0,look:Gt,dive:Et?Et.along:0,low:!j})&&j&&Rm(m.foot=!m.foot),!m.rode&&m.run>240&&j&&(m.rode=!0,je.ride=_f(),Mr())}else _e.step(T,En,m.speed,m.steer,yn(-m.face,-1.2,1.2));z(T,En),m.tip>0&&(m.tip-=T)<=0&&(Tt("tip").className="");let Eo=m.grab>0&&m.target?m.target:null,Qf=1e9;if(!Eo&&j)for(let Z of Y){let Gt=Ye(Z);!Z.gone&&Z.fly<0&&Z.pay<0&&Z.drop>=1&&Gt>-2&&Gt<26&&Gt<Qf&&(Qf=Gt,Eo=Z)}m.grab=Xn(0,m.grab-T),m.party=Xn(0,m.party-T),b.updateMatrixWorld();let To=.35*Dt(En*.6),Ll=0,Ma=0,mg=0;if(Eo){let Z=Oe(Eo);on.set(zt(Z)+Eo.o,Eo.y,-Z),X.worldToLocal(on),To=yn(Rl(on.x,-on.z+1.5)*1.15,-1.7,1.7),Ma=yn(1-(ph(on.x,on.z)-3)/14,.25,1),Ll=yn((on.y-1)*.12,0,.5)}m.mode==="title"&&(To=Dt(En*.7)*.5),Lt.lookAtStall?(To=1.25,Ll=.15,Ma=0):(m.stage==="chest"||m.stage==="open"||m.stage==="end")&&(To=0,Ma=0),m.party>0&&(To=m.party>.5?jn-.35:0),Je(m.stage==="shop"),m.hat!==Ue&&(Ue=m.hat,U.setHat(m.hat?_[m.hat]:null,m.hat==="mine"?(Ci[je.looks[0].hat]||{}).over:Mm(m.hat).over,m.hat==="mine"?(Ci[je.looks[0].hat]||{}).m:m.hat)),U.sway(En,m.speed*.5),J.head.rotation.y=yn(-m.steer*.7,-.4,.4),m.face+=(To-m.face)*Ni(m.party?7:8,T),B.rotation.y=-m.face,q.rotation.set(-Ll*.6,0,.05*Dt(En*3)),U.legs.rotation.y=-m.face*.75;let jf=0,Fr=0;Ve.t>=0&&(Ve.t+=T,Fr=kn(1,Ve.t/Ve.long),jf=(le+.9*(Ve.long-k))*(1-Math.pow(jt(2*Fr-1),2+2.4*(Ve.long-k))),Fr>=1&&(Ve.t=-1,Ve.land=0,qi())),Ve.land+=T,(m.party>0||m.stage!=="go")&&(Ve.land=9);let _h=Ve.t>=0&&Ve.kind===1?-2*jn*Dr((Fr-.12)/.72):0,gg=Ve.t>=0&&Ve.kind===2?2*jn*Dr((Fr-.08)/.8):0,ep=Ve.t>=0&&Ve.kind===3?Dt(Fr*jn):0,vh=Ve.t>=0?-.1*Dt(kn(1,Fr*3)*jn)-.2*ep:Ve.land<.6?.2*va(-Ve.land*7)*xi(Ve.land*22):0;X.rotation.set(_h,gg,.35*ep*Dt(En*20)),X.scale.set(1+vh*.5,1-vh,1+vh*.5),X.position.z=ee[2]-1*Dt(_h),X.position.y=ee[1]+jf+1*(1-xi(_h))+(m.party>0&&Ve.t<0?jt(Dt(En*9))*.28:0)+(Se?0:Xn(0,A.position.y));let Dl=m.grab>0;ne.forEach((Z,Gt)=>{let gn=Gt?1:-1,Yn=Gt===1;mg=Yn,m.shock>0?on.set(gn*(.35+.1*Dt(En*30)),1,-.1):Ve.t>=0?on.set(gn*(Ve.kind===0?1.1:Ve.kind===3?.25:.45),Ve.kind===3?.2:1,Ve.kind===3?-.9:-.1):m.brace?on.set(gn*.16,1,.02):m.five===gn?on.set(gn*.95,.85+.12*Dt(En*9),-.35):m.hold&&Yn?on.set(.42+.22*Dt(En*9),1,-.25):m.party>0?on.set(gn*(.55+.25*Dt(En*16)),1,.1):m.mode==="title"&&Yn?on.set(.75+.35*Dt(En*7),1,-.2):Yn&&(Ma>0||Dl)?on.set(.25,Fn(-.1,.75,Dl?1:Ma)+Ll,Dl?-1.1:-.75):on.set(gn*.85,-.75+.08*Dt(En*5),.15),ms.setFromUnitVectors($i,on.normalize()),Z.quaternion.slerp(ms,Ni(Dl?26:9,T))}),ne[1].updateWorldMatrix(!0,!1),dn.set(0,-.55,0).applyMatrix4(ne[1].matrixWorld),Ke=m.mode==="collect"&&Le.seen&&m.stage==="go"?Ie():null;let yh=m.camYaw-m.look,xg=It||jt(m.spin-m.look)>.3,Mh=[0,0,0],Zi=0,tp=0,np=0;if(Y.forEach(Z=>{if(Z.gone)return;let Gt=Ye(Z);if(Z.fly<0&&Z.pay<0&&Z.drop>=1&&(Gt>95||Gt<(xg?-95:-12)))return;let gn=Oe(Z),Yn=zt(gn)+Z.o,gs=Z.y+.12*Dt(En*2.6+Z.i),es=-gn,ii=1,Ro=.55*Dt(En*2.1+Z.i*.8);if(Z.pay>=0){Z.wait-=T,Z.wait<0&&(Z.pay+=T/.55);let oi=kn(1,Z.pay);Yn=Fn(Z.from.x,Z.to.x,oi),gs=Fn(Z.from.y,Z.to.y,oi)+Dt(oi*jn)*1.6,es=Fn(Z.from.z,Z.to.z,oi),ii=Z.pay>0?.75:0,Ro=oi*10,Z.pay>=1&&(Z.pay=-1,Z.gone=!0,ii=0)}else if(Z.drop<1){Z.wait-=T,Z.wait<0&&(Z.drop=kn(1,Z.drop+T/.75));let oi=Z.drop;Yn=Fn(Z.from.x,Yn,oi),es=Fn(Z.from.z,es,oi),gs=Fn(Z.from.y,Z.y,oi)+Dt(oi*jn)*3,ii=Z.wait<0?kn(1,oi*8):0,Ro=oi*12}else if(Z.fly<0){let oi=Ve.t>=0&&m.stage==="go";(O(Z)?oi&&jt(Gt)<3.2&&jt(Z.o-m.o)<4.2:de&&m.stage==="go"&&jt(Gt-.6)<2.3&&jt(Z.o-m.o)<2.7)?Qe(Z,!0):oi&&m.mode==="collect"&&!O(Z)&&!Ve.got&&Gt>-3&&Gt<10&&(Ve.got=!0,Qe(Z)),Z.big+=((Z===Ke?1.4:m.mode==="collect"?1.12:1)-Z.big)*Ni(14,T),ii=m.mode==="title"?0:Z.big*yn((95-jt(Gt))/15,0,1)}if(Z.fly>=0){let oi=Z.from.distanceTo(dn);Z.dur=Z.dur&&Z.fly>0?Z.dur:yn(oi*.018,.2,.5),Z.fly+=T/Z.dur;let Sa=kn(1,Z.fly),Bl=Sa*Sa*(3-2*Sa);Yn=Fn(Z.from.x,dn.x,Bl),gs=Fn(Z.from.y,dn.y+.35,Bl)+Dt(Sa*jn)*.8,es=Fn(Z.from.z,dn.z,Bl),ii=Fn(Z.big,.55,Bl),Ro=Sa*9,m.grab=Xn(m.grab,.1),m.target=Z,Z.fly>=1&&(Z.fly=-1,Z.dur=0,ve(Z,dn),ii=0)}let ap=.22*Dt(Z.i*2.3),lp=1+.045*Dt(Z.i*3.7);if(ii<.01||Z.gone||Zi>=xe)return;let bg=Zi++,Th=Z.i%3;Z.kind==="loon"?Mh[Th]<6&&Lr(Bt[Th],Mh[Th]++,Yn,gs,es,ii,ii,ii,.05*Dt(En*1.7+Z.i),Ro*.6-yh,.1*Dt(En*1.3+Z.i*2)):Z.fly<0&&jt(Gt)>24?Lr(Yt,np++,Yn,gs,es,ii,ii*lp,ii,0,-yh+Ro,ap):Lr(W,tp++,Yn,gs,es,ii,ii*lp,ii,0,-yh+Ro,ap);let cp=gs/Ln[1];Lr(D,bg,Yn-Ln[0]*cp,0,es-Ln[2]*cp,1.5*ii,1,1.15*ii)}),Bt.forEach((Z,Gt)=>{Z.count=Mh[Gt],Z.instanceMatrix.needsUpdate=!0}),D.count=Zi,W.count=tp,Yt.count=np,Yt.instanceMatrix.needsUpdate=W.instanceMatrix.needsUpdate=D.instanceMatrix.needsUpdate=!0,m.puffT-=T,m.puffT<=0&&v.wet>.35&&!m.wet&&m.speed>3&&m.y<.1&&Ne<0){m.puffT=.11-.07*kn(1,jt(m.drift)*4),m.side=!m.side;let Z=m.side?1:-1;ge.drops(qn.set(ya+Z*1,.12,Ur+1.7*m.f),1,.9,!0)}if(m.puffT<=0&&Kf&&!m.wet&&m.speed>1&&m.y<.1&&Ne<0){m.puffT=(It?.14:.34)/m.speed,m.side=!m.side;let Z=oe.find(Gt=>Gt.t>=Gt.life);if(Z){let Gt=m.side?1:-1,gn=xi(m.yaw-m.spin),Yn=Dt(m.yaw-m.spin),gs=Gt*.98,es=1.75+Tn()*.3;Object.assign(Z,{t:0,life:.75+Tn()*.5,x:ya+gs*gn-es*Yn,y:.16,z:Ur+es*gn+gs*Yn,vx:Gt*(.9+Tn()*1.9)+m.vo*.4,vy:.5+Tn()*1,vz:-m.speed*Nr*.8,size:.3+Tn()*.32,r:Tn()*6})}}Zi=0,oe.forEach(Z=>{if(Z.t+=T,Z.t>=Z.life)return;let Gt=Zi++,gn=Z.t/Z.life,Yn=Z.size*kn(1,gn*5)*(.45+gn*1.5)*kn(1,(1-gn)*2.2);Z.vz*=va(-1.5*T),Z.vx*=va(-1.2*T),Z.x+=Z.vx*T,Z.y+=Z.vy*T,Z.z+=Z.vz*T,Lr(Ae,Gt,Z.x,Z.y,Z.z,Yn,Yn*.86,Yn,Z.r+gn*1.5,Z.r,gn)}),Ae.count=Zi,Ae.instanceMatrix.needsUpdate=!0,Zi=0,ce.forEach(Z=>{if(Z.t+=T,Z.t>=Z.life)return;let Gt=Zi++;Z.vy-=9*T,Z.x+=Z.vx*T,Z.y+=Z.vy*T,Z.z+=Z.vz*T;let gn=Z.size*kn(1,(1-Z.t/Z.life)*3);Lr($t,Gt,Z.x,Z.y,Z.z,gn*1.25,gn*(.75+Gt%3*.15),gn,Z.t*7,Z.t*5,Gt)}),$t.count=Zi,$t.instanceMatrix.needsUpdate=!0,Zi=0,Re.forEach(Z=>{if(Z.t+=T,Z.t>=Z.life||Z.y<0){Z.t=9;return}let Gt=Zi++;Z.vy-=12*T,Z.x+=Z.vx*T,Z.y+=Z.vy*T,Z.z+=Z.vz*T;let gn=Z.size*kn(1,(1-Z.t/Z.life)*3);Lr(R,Gt,Z.x,Z.y,Z.z,gn,gn*1.25,gn,Z.t*4,0,0)}),R.count=Zi,R.instanceMatrix.needsUpdate=!0;let Sh=Lt.step(T,En);if(Sh&&!m.wet&&j&&eh(),m.wet=Sh,Sh&&m.speed>1&&(m.sprayT=(m.sprayT||0)-T)<0){m.sprayT=.045,m.side=!m.side;let Z=m.side?1:-1;ge.drops(qn.set(ya+Z*1.05,.15,Ur+(Tn()-.4)*3),1,1.8)}let _g=(m.place<2?1:j?.55:0)*Rl(m.f*(zt(m.s+16*m.f)-zt(m.s)),16);m.camYaw+=(_g-m.camYaw)*Ni(3,T),m.view+=((j?1:0)-m.view)*Ni(2.6,T),jt(m.view-(j?1:0))<.002&&(m.view=j?1:0);let nr=m.view,Ao=Se?1:0,vg=Fn(jn+.86+(m.place===2?0:.1*Dt(En*.25)),0,nr),ip=Fn(10.4+2.6*Ao,9.3+2.4*Ao,nr)+Dt(nr*jn)*2.5,yg=Fn(2.3+.5*Ao,4.7+2.1*Ao,nr),Mg=Fn(1,Gf,nr),sp=zt(m.s)+Mg*m.o,bh=m.camYaw-m.look,rp=bh+vg;n.position.set(sp-Dt(rp)*ip,yg+.8*Dt(m.look)**2,Ur+xi(rp)*ip);let op=Fn(0,7,nr);ks.set(sp+Dt(bh)*op,Fn(.1+1.1*Ao,1.15+.3*Ao,nr),Ur-xi(bh)*op),n.lookAt(ks);let wh=j&&Lt.camera(Hf,Vf);if(m.peek+=((wh?1:0)-m.peek)*Ni(Lt.cutting?6:wh?2.6:3.2,T),!wh&&m.peek<.003&&(m.peek=0),m.peek>0){let Z=m.peek*m.peek*(3-2*m.peek);n.position.lerp(Hf,Z),ks.lerp(Vf,Z)}m.place===2&&(m.quake=Xn(0,m.quake-T*1.6),n.position.y+=cl(n.position.z)+.1*m.quake*Dt(En*38),ks.y+=cl(ks.z)+.55*nr*(1-m.peek)),n.lookAt(ks),n.updateMatrixWorld();let Nl=Tt("hint"),Ul=j&&Lt.hint(qn);Ul&&(qn.y+=ra(qn.x,qn.z,n.position),qn.project(n),Nl.style.transform=`translate(${((qn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-qn.y)/2*innerHeight).toFixed(1)}px)`),Ul!==Nl.on&&(Nl.on=Ul,Nl.style.display=Ul?"block":"none");let Sg=m.mode==="collect"||m.mode==="both",Fl=j&&Sg&&m.stage==="go"&&m.f>0&&!It&&Ve.t<0&&(Lt.hungry||(m.tally.high||0)<5&&Y.some(Z=>!Z.gone&&O(Z)&&Z.fly<0&&Ye(Z)>-1&&Ye(Z)<9&&jt(Z.o-m.o)<4.2)),Ol=Tt("tap");Fl&&(ge.mateHead(qn),qn.y+=ra(qn.x,qn.z,n.position),qn.project(n),Ol.style.transform=`translate(${((qn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-qn.y)/2*innerHeight).toFixed(1)}px)`),Fl!==Ol.on&&(Ol.on=Fl,Ol.className=Fl?"on":"");let Eh=j&&m.stage==="go"&&m.run<Wn-58&&!Lt.cutting&&(m.f<0||It||m.run>14&&Ge());Eh!==m.able&&(m.able=Eh,document.body.classList.toggle("turnable",Eh)),u.update(m.s,n.position,En,!j,m.back),v.step(T),vf(j&&Ne<0&&!Se,yn(jt(m.vo)/8,0,1))}for(let T of h)T.showAll(!0);ae(!0),Ee.colour([24,154,148]),Vt.visible=!0,_e.show(Ii.map(T=>T.id)),bo(.016),E.forEach(T=>{T.g.visible=!0}),yt.visible=Vt.visible=!0,Lt.showAll(!0),v.showAll(!0);for(let T of[W,Yt,D,...Bt,Ae,$t,R])T.count=1;e.compile(t,n),e.render(t,n),fs(0),we.step(.016),b.visible=!0,e.compile(we.scene,we.camera),we.paint(),we.close(),Jt.dispose(),Jt=null,v.showAll(!1),m.riding=je.ride===0,ae(m.riding),Vt.visible=!1,$e(),He(0),ft(0,!0),bo(.016);for(let T of h)T.showAll(!1);Lt.showAll(!1),De(je.place),m.camYaw=Si(m.s),Lt.fresh(),v.force("sun"),bo(.016),document.body.className="title",Tt("loading").remove();let mh=performance.now(),Wf=0;window.ASSETS||fetch(zf("people.bin")).then(T=>T.ok?T.arrayBuffer():Promise.reject(T.status)).then(T=>{F=gf(Xu(T)),we.redress()}).catch(()=>{});function Xf(T){requestAnimationFrame(Xf);let j=yn((T-mh)/1e3,.001,.05);mh=T;let de=performance.now();en.tick(T,Wf),we.S.on?(bt(j),we.step(j),we.paint()):m.paused?(bt(j),e.render(t,n)):(bo(j),e.render(t,n)),Wf=performance.now()-de}requestAnimationFrame(Xf);let qf=e.getContext(),Yf=qf.getExtension("WEBGL_debug_renderer_info"),$f=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);be=`${$f?"Chromium "+$f[1]:"browser ?"} \xB7 ${Yf?qf.getParameter(Yf.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,xt(),window.__game={heave:cl,ute:b,roadX:zt,settle:De,lands:h,mount:ae,ride:Ee,toys:_e,spring:Ve,tap:ue,turnRound:fe,layCoins:pe,grabCoin:Qe,coinS:Oe,ahead:Ye,full:Xe,gift:Vt,about:xt,get riding(){return Se},G:m,coins:Y,renderer:e,stats:en,ptr:Le,camera:n,step:bo,scene:t,level:Lt,go:ze,act:ge,choose:_t,stick:Ce,builder:we,saved:je,dress:$e,buddy:U,driver:J,weather:v},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(T=>T.json()).then(({version:T})=>{T!==23&&new URLSearchParams(location.search).get("v")!==String(T)&&location.replace(`?v=${T}`)}).catch(()=>{})}JM();})();
