/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var Hf=0,_h=1,Vf=2;var ma=1,Gf=2,So=3,Qs=0,Yn=1,us=2,Tr=0,bo=1,vh=2,yh=3,Mh=4,dc=5;var Ar=100,Wf=101,Xf=102,qf=103,Yf=104,ga=200,fc=201,pc=202,$f=203,Sh=204,bh=205,Zf=206,Jf=207,Kf=208,Qf=209,jf=210,tp=211,ep=212,np=213,ip=214,Dl=0,Ul=1,Fl=2,po=3,Ol=4,Bl=5,zl=6,kl=7,wh=0,sp=1,rp=2,hs=0,Eh=1,Th=2,Ah=3,Rh=4,Ch=5,Ph=6,Ih=7;var Lh=300,Is=301,js=302,xa=303,_a=304,Ys=1e3,ss=1001,Hl=1002,on=1003,mc=1004;var Nh=1005;var bn=1006,op=1007;var ds=1008;var yi=1009,Dh=1010,Uh=1011,wo=1012,gc=1013,qi=1014,Mi=1015,Yi=1016,xc=1017,_c=1018,Rr=1020,Fh=35902,Oh=35899,Bh=1021,zh=1022,ci=1023,os=1026,fs=1027,vc=1028,yc=1029,tr=1030,Mc=1031;var Sc=1033,va=33776,ya=33777,Ma=33778,Sa=33779,bc=35840,wc=35841,Ec=35842,Tc=35843,Ac=36196,Rc=37492,Cc=37496,Pc=37488,Ic=37489,ba=37490,Lc=37491,Nc=37808,Dc=37809,Uc=37810,Fc=37811,Oc=37812,Bc=37813,zc=37814,kc=37815,Hc=37816,Vc=37817,Gc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,$c=36494,Zc=36495,Jc=36283,Kc=36284,wa=36285,Qc=36286;var Qo=2300,Vl=2301,Il=2302,dh=2303,fh=2400,ph=2401,mh=2402;var ap=3200;var kh=0,lp=1,Ls="",_i="srgb",Mr="srgb-linear",jo="linear",Ze="srgb";var Ll=7680;var cp=519,up=512,hp=513,dp=514,Hh=515,fp=516,pp=517,Vh=518,Gh=519,mp=35044,Wh=35048;var Xh="300 es",Ii=2e3,ta=2001;function v0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var y0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(y0.Float16Array=Float16Array);function M0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gp(){let i=mo("canvas");return i.style.display="block",i}var pf={},go=null;function qh(...i){let t="THREE."+i.shift();go?go("log",t,...i):console.log(t,...i)}function xp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xe(...i){i=xp(i);let t="THREE."+i.shift();if(go)go("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function me(...i){i=xp(i);let t="THREE."+i.shift();if(go)go("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function rs(...i){let t=i.join(" ");t in pf||(pf[t]=!0,xe(...i))}function _p(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vp={[Dl]:Dl,[Fl]:zl,[Ol]:Ol,[po]:Bl,[Ul]:Ul,[zl]:Fl,[kl]:kl,[Bl]:po},as=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gu=Math.PI/180,Gl=180/Math.PI;function Ea(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[e&63|128]+ti[e>>8&255]+"-"+ti[e>>16&255]+ti[e>>24&255]+ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function S0(i,t){return(i%t+t)%t}function Wu(i,t,e){return(1-e)*i+e*t}function jc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function b0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function w0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Qh=class Qh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qh.prototype.isVector2=!0;var ze=Qh,wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],m=n[s+3],d=r[o+0],x=r[o+1],_=r[o+2],v=r[o+3];if(m!==v||l!==d||c!==x||f!==_){let h=l*d+c*x+f*_+m*v;h<0&&(d=-d,x=-x,_=-_,v=-v,h=-h);let u=1-a;if(h<.9995){let S=Math.acos(h),C=Math.sin(S);u=Math.sin(u*S)/C,a=Math.sin(a*S)/C,l=l*u+d*a,c=c*u+x*a,f=f*u+_*a,m=m*u+v*a}else{l=l*u+d*a,c=c*u+x*a,f=f*u+_*a,m=m*u+v*a;let S=1/Math.sqrt(l*l+c*c+f*f+m*m);l*=S,c*=S,f*=S,m*=S}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],m=r[o],d=r[o+1],x=r[o+2],_=r[o+3];return t[e]=a*_+f*m+l*x-c*d,t[e+1]=l*_+f*d+c*m-a*x,t[e+2]=c*_+f*x+a*d-l*m,t[e+3]=f*_-a*m-l*d-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),m=a(r/2),d=l(n/2),x=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*f*m+c*x*_,this._y=c*x*m-d*f*_,this._z=c*f*_+d*x*m,this._w=c*f*m-d*x*_;break;case"YXZ":this._x=d*f*m+c*x*_,this._y=c*x*m-d*f*_,this._z=c*f*_-d*x*m,this._w=c*f*m+d*x*_;break;case"ZXY":this._x=d*f*m-c*x*_,this._y=c*x*m+d*f*_,this._z=c*f*_+d*x*m,this._w=c*f*m-d*x*_;break;case"ZYX":this._x=d*f*m-c*x*_,this._y=c*x*m+d*f*_,this._z=c*f*_-d*x*m,this._w=c*f*m+d*x*_;break;case"YZX":this._x=d*f*m+c*x*_,this._y=c*x*m+d*f*_,this._z=c*f*_-d*x*m,this._w=c*f*m-d*x*_;break;case"XZY":this._x=d*f*m-c*x*_,this._y=c*x*m-d*f*_,this._z=c*f*_+d*x*m,this._w=c*f*m+d*x*_;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],m=e[10],d=n+a+m;if(d>0){let x=.5/Math.sqrt(d+1);this._w=.25/x,this._x=(f-l)*x,this._y=(r-c)*x,this._z=(o-s)*x}else if(n>a&&n>m){let x=2*Math.sqrt(1+n-a-m);this._w=(f-l)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+c)/x}else if(a>m){let x=2*Math.sqrt(1+a-n-m);this._w=(r-c)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(l+f)/x}else{let x=2*Math.sqrt(1+m-n-a);this._w=(o-s)/x,this._x=(r+c)/x,this._y=(l+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jh=class jh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+l*c+o*m-a*f,this.y=n+l*f+a*c-r*m,this.z=s+l*m+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xu.copy(this).projectOnVector(t),this.sub(Xu)}reflect(t){return this.sub(Xu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jh.prototype.isVector3=!0;var it=jh,Xu=new it,mf=new wn,td=class td{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],m=n[7],d=n[2],x=n[5],_=n[8],v=s[0],h=s[3],u=s[6],S=s[1],C=s[4],E=s[7],w=s[2],y=s[5],g=s[8];return r[0]=o*v+a*S+l*w,r[3]=o*h+a*C+l*y,r[6]=o*u+a*E+l*g,r[1]=c*v+f*S+m*w,r[4]=c*h+f*C+m*y,r[7]=c*u+f*E+m*g,r[2]=d*v+x*S+_*w,r[5]=d*h+x*C+_*y,r[8]=d*u+x*E+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=f*o-a*c,d=a*l-f*r,x=c*r-o*l,_=e*m+n*d+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=m*v,t[1]=(s*c-f*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=x*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qu.makeScale(t,e)),this}rotate(t){return rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qu.makeRotation(-t)),this}translate(t,e){return rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};td.prototype.isMatrix3=!0;var ye=td,qu=new ye,gf=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let i={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ze&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ze&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ls?jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mr]:{primaries:t,whitePoint:n,transfer:jo,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:t,whitePoint:n,transfer:Ze,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),i}var Oe=E0();function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kr,Wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Kr===void 0&&(Kr=mo("canvas")),Kr.width=t.width,Kr.height=t.height;let s=Kr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Kr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cs(e[n]/255)*255):e[n]=Cs(e[n]);return{data:e,width:t.width,height:t.height}}else return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},T0=0,xo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Ea(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yu(s[o].image)):r.push(Yu(s[o]))}else r=Yu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}var A0=0,$u=new it,ai=class i extends as{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ss,s=ss,r=bn,o=ds,a=ci,l=yi,c=i.DEFAULT_ANISOTROPY,f=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Ea(),this.name="",this.source=new xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($u).x}get height(){return this.source.getSize($u).y}get depth(){return this.source.getSize($u).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ys:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ys:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Lh;ai.DEFAULT_ANISOTROPY=1;var ed=class ed{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Be(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],m=l[8],d=l[1],x=l[5],_=l[9],v=l[2],h=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(m-v)<.01&&Math.abs(_-h)<.01){if(Math.abs(f+d)<.1&&Math.abs(m+v)<.1&&Math.abs(_+h)<.1&&Math.abs(c+x+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,E=(x+1)/2,w=(u+1)/2,y=(f+d)/4,g=(m+v)/4,A=(_+h)/4;return C>E&&C>w?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=y/n,r=g/n):E>w?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=y/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=A/r),this.set(n,s,r,e),this}let S=Math.sqrt((h-_)*(h-_)+(m-v)*(m-v)+(d-f)*(d-f));return Math.abs(S)<.001&&(S=1),this.x=(h-_)/S,this.y=(m-v)/S,this.z=(d-f)/S,this.w=Math.acos((c+x+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this.w=Be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this.w=Be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ed.prototype.isVector4=!0;var dn=ed,Xl=class extends as{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new dn(0,0,t,e),this.scissorTest=!1,this.viewport=new dn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new xo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ea=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ql=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var hc=class hc{constructor(t,e,n,s,r,o,a,l,c,f,m,d,x,_,v,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,m,d,x,_,v,h)}set(t,e,n,s,r,o,a,l,c,f,m,d,x,_,v,h){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=m,u[14]=d,u[3]=x,u[7]=_,u[11]=v,u[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qr.setFromMatrixColumn(t,0).length(),r=1/Qr.setFromMatrixColumn(t,1).length(),o=1/Qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let d=o*f,x=o*m,_=a*f,v=a*m;e[0]=l*f,e[4]=-l*m,e[8]=c,e[1]=x+_*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=_+x*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*f,x=l*m,_=c*f,v=c*m;e[0]=d+v*a,e[4]=_*a-x,e[8]=o*c,e[1]=o*m,e[5]=o*f,e[9]=-a,e[2]=x*a-_,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*f,x=l*m,_=c*f,v=c*m;e[0]=d-v*a,e[4]=-o*m,e[8]=_+x*a,e[1]=x+_*a,e[5]=o*f,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*f,x=o*m,_=a*f,v=a*m;e[0]=l*f,e[4]=_*c-x,e[8]=d*c+v,e[1]=l*m,e[5]=v*c+d,e[9]=x*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,x=o*c,_=a*l,v=a*c;e[0]=l*f,e[4]=v-d*m,e[8]=_*m+x,e[1]=m,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=x*m+_,e[10]=d-v*m}else if(t.order==="XZY"){let d=o*l,x=o*c,_=a*l,v=a*c;e[0]=l*f,e[4]=-m,e[8]=c*f,e[1]=d*m+v,e[5]=o*f,e[9]=x*m-_,e[2]=_*m-x,e[6]=a*f,e[10]=v*m+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R0,t,C0)}lookAt(t,e,n){let s=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Gs.crossVectors(n,gi),Gs.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Gs.crossVectors(n,gi)),Gs.normalize(),rl.crossVectors(gi,Gs),s[0]=Gs.x,s[4]=rl.x,s[8]=gi.x,s[1]=Gs.y,s[5]=rl.y,s[9]=gi.y,s[2]=Gs.z,s[6]=rl.z,s[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],m=n[5],d=n[9],x=n[13],_=n[2],v=n[6],h=n[10],u=n[14],S=n[3],C=n[7],E=n[11],w=n[15],y=s[0],g=s[4],A=s[8],M=s[12],P=s[1],L=s[5],D=s[9],N=s[13],U=s[2],V=s[6],tt=s[10],z=s[14],Y=s[3],G=s[7],H=s[11],et=s[15];return r[0]=o*y+a*P+l*U+c*Y,r[4]=o*g+a*L+l*V+c*G,r[8]=o*A+a*D+l*tt+c*H,r[12]=o*M+a*N+l*z+c*et,r[1]=f*y+m*P+d*U+x*Y,r[5]=f*g+m*L+d*V+x*G,r[9]=f*A+m*D+d*tt+x*H,r[13]=f*M+m*N+d*z+x*et,r[2]=_*y+v*P+h*U+u*Y,r[6]=_*g+v*L+h*V+u*G,r[10]=_*A+v*D+h*tt+u*H,r[14]=_*M+v*N+h*z+u*et,r[3]=S*y+C*P+E*U+w*Y,r[7]=S*g+C*L+E*V+w*G,r[11]=S*A+C*D+E*tt+w*H,r[15]=S*M+C*N+E*z+w*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],m=t[6],d=t[10],x=t[14],_=t[3],v=t[7],h=t[11],u=t[15],S=l*x-c*d,C=a*x-c*m,E=a*d-l*m,w=o*x-c*f,y=o*d-l*f,g=o*m-a*f;return e*(v*S-h*C+u*E)-n*(_*S-h*w+u*y)+s*(_*C-v*w+u*g)-r*(_*E-v*y+h*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=t[9],d=t[10],x=t[11],_=t[12],v=t[13],h=t[14],u=t[15],S=e*a-n*o,C=e*l-s*o,E=e*c-r*o,w=n*l-s*a,y=n*c-r*a,g=s*c-r*l,A=f*v-m*_,M=f*h-d*_,P=f*u-x*_,L=m*h-d*v,D=m*u-x*v,N=d*u-x*h,U=S*N-C*D+E*L+w*P-y*M+g*A;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return t[0]=(a*N-l*D+c*L)*V,t[1]=(s*D-n*N-r*L)*V,t[2]=(v*g-h*y+u*w)*V,t[3]=(d*y-m*g-x*w)*V,t[4]=(l*P-o*N-c*M)*V,t[5]=(e*N-s*P+r*M)*V,t[6]=(h*E-_*g-u*C)*V,t[7]=(f*g-d*E+x*C)*V,t[8]=(o*D-a*P+c*A)*V,t[9]=(n*P-e*D-r*A)*V,t[10]=(_*y-v*E+u*S)*V,t[11]=(m*E-f*y-x*S)*V,t[12]=(a*M-o*L-l*A)*V,t[13]=(e*L-n*M+s*A)*V,t[14]=(v*C-_*w-h*S)*V,t[15]=(f*w-m*C+d*S)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,m=a+a,d=r*c,x=r*f,_=r*m,v=o*f,h=o*m,u=a*m,S=l*c,C=l*f,E=l*m,w=n.x,y=n.y,g=n.z;return s[0]=(1-(v+u))*w,s[1]=(x+E)*w,s[2]=(_-C)*w,s[3]=0,s[4]=(x-E)*y,s[5]=(1-(d+u))*y,s[6]=(h+S)*y,s[7]=0,s[8]=(_+C)*g,s[9]=(h-S)*g,s[10]=(1-(d+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Qr.set(s[0],s[1],s[2]).length(),a=Qr.set(s[4],s[5],s[6]).length(),l=Qr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zi.copy(this);let c=1/o,f=1/a,m=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=f,zi.elements[5]*=f,zi.elements[6]*=f,zi.elements[8]*=m,zi.elements[9]*=m,zi.elements[10]*=m,e.setFromRotationMatrix(zi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Ii,l=!1){let c=this.elements,f=2*r/(e-t),m=2*r/(n-s),d=(e+t)/(e-t),x=(n+s)/(n-s),_,v;if(l)_=r/(o-r),v=o*r/(o-r);else if(a===Ii)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ta)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=m,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ii,l=!1){let c=this.elements,f=2/(e-t),m=2/(n-s),d=-(e+t)/(e-t),x=-(n+s)/(n-s),_,v;if(l)_=1/(o-r),v=o/(o-r);else if(a===Ii)_=-2/(o-r),v=-(o+r)/(o-r);else if(a===ta)_=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=m,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};hc.prototype.isMatrix4=!0;var We=hc,Qr=new it,zi=new We,R0=new it(0,0,0),C0=new it(1,1,1),Gs=new it,rl=new it,gi=new it,_f=new We,vf=new wn,Li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],m=s[2],d=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,x),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _f.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_f,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vf.setFromEuler(this),this.setFromQuaternion(vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},P0=0,yf=new it,jr=new wn,ws=new We,ol=new it,qo=new it,I0=new it,L0=new wn,Mf=new it(1,0,0),Sf=new it(0,1,0),bf=new it(0,0,1),wf={type:"added"},N0={type:"removed"},to={type:"childadded",child:null},Zu={type:"childremoved",child:null},Ju=!0,Ku=!0,ls=class i extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new Li,n=new wn,s=new it(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new ye}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=Ju,this.matrixWorldAutoUpdate=Ku,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(Mf,t)}rotateY(t){return this.rotateOnAxis(Sf,t)}rotateZ(t){return this.rotateOnAxis(bf,t)}translateOnAxis(t,e){return yf.copy(t).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mf,t)}translateY(t){return this.translateOnAxis(Sf,t)}translateZ(t){return this.translateOnAxis(bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ol.copy(t):ol.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(qo,ol,this.up):ws.lookAt(ol,qo,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(ws),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wf),to.child=t,this.dispatchEvent(to),to.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),Zu.child=t,this.dispatchEvent(Zu),Zu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wf),to.child=t,this.dispatchEvent(to),to.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,I0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,L0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),m=o(t.shapes),d=o(t.skeletons),x=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ju}static set DEFAULT_MATRIX_AUTO_UPDATE(t){rs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ju=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ku}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){rs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ku=t}};ls.DEFAULT_UP=new it(0,1,0);var de=class extends ls{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let h=e.getJointPose(v,n),u=this._getHandJoint(c,v);h!==null&&(u.matrix.fromArray(h.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=h.radius),u.visible=h!==null}let f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],d=f.position.distanceTo(m.position),x=.02,_=.005;c.inputState.pinching&&d>x+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=x-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Qu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_i){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=S0(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qu(o,r,t+1/3),this.g=Qu(o,r,t),this.b=Qu(o,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=_i){function n(r){r!==void 0&&parseFloat(r)<1&&xe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:xe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_i){let n=yp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=fo(t.r),this.g=fo(t.g),this.b=fo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_i){return Oe.workingToColorSpace(ei.copy(this),t),Math.round(Be(ei.r*255,0,255))*65536+Math.round(Be(ei.g*255,0,255))*256+Math.round(Be(ei.b*255,0,255))}getHexString(t=_i){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(ei.copy(this),e);let n=ei.r,s=ei.g,r=ei.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=f<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(ei.copy(this),e),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=_i){Oe.workingToColorSpace(ei.copy(this),t);let e=ei.r,n=ei.g,s=ei.b;return t!==_i?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(gr),ki.s===0&&(ki.h=gr.h),gr.s===0&&(gr.h=ki.h);let n=Wu(ki.h,gr.h,e),s=Wu(ki.s,gr.s,e),r=Wu(ki.l,gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new Xe;Xe.NAMES=yp;var Sr=class extends ls{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hi=new it,Es=new it,ju=new it,Ts=new it,eo=new it,no=new it,Ef=new it,th=new it,eh=new it,nh=new it,ih=new dn,sh=new dn,rh=new dn,ia=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hi.subVectors(t,e),s.cross(Hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hi.subVectors(s,e),Es.subVectors(n,e),ju.subVectors(t,e);let o=Hi.dot(Hi),a=Hi.dot(Es),l=Hi.dot(ju),c=Es.dot(Es),f=Es.dot(ju),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let d=1/m,x=(c*l-a*f)*d,_=(o*f-a*l)*d;return r.set(1-x-_,_,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(o,Ts.y),l.addScaledVector(a,Ts.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(t,e),sh.fromBufferAttribute(t,n),rh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ih,r.x),o.addScaledVector(sh,r.y),o.addScaledVector(rh,r.z),o}static isFrontFacing(t,e,n,s){return Hi.subVectors(n,e),Es.subVectors(t,e),Hi.cross(Es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Hi.cross(Es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;eo.subVectors(s,n),no.subVectors(r,n),th.subVectors(t,n);let l=eo.dot(th),c=no.dot(th);if(l<=0&&c<=0)return e.copy(n);eh.subVectors(t,s);let f=eo.dot(eh),m=no.dot(eh);if(f>=0&&m<=f)return e.copy(s);let d=l*m-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(n).addScaledVector(eo,o);nh.subVectors(t,r);let x=eo.dot(nh),_=no.dot(nh);if(_>=0&&x<=_)return e.copy(r);let v=x*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(no,a);let h=f*_-x*m;if(h<=0&&m-f>=0&&x-_>=0)return Ef.subVectors(r,s),a=(m-f)/(m-f+(x-_)),e.copy(s).addScaledVector(Ef,a);let u=1/(h+v+d);return o=v*u,a=d*u,e.copy(n).addScaledVector(eo,o).addScaledVector(no,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cs=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vi):Vi.fromBufferAttribute(r,o),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),al.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),al.copy(n.boundingBox)),al.applyMatrix4(t.matrixWorld),this.union(al)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Yo),ll.subVectors(this.max,Yo),io.subVectors(t.a,Yo),so.subVectors(t.b,Yo),ro.subVectors(t.c,Yo),!oh(U0,io,so,ro,ll)))return!1;Ws.subVectors(so,io),Xs.subVectors(ro,so),xr.subVectors(io,ro);let e=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-xr.z,xr.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,xr.z,0,-xr.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-xr.y,xr.x,0];return oh(e,io,so,ro,ll)?(cl.crossVectors(Ws,Xs),e=[cl.x,cl.y,cl.z],oh(e,io,so,ro,ll)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(As),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},As=[new it,new it,new it,new it,new it,new it,new it,new it],Vi=new it,al=new cs,io=new it,so=new it,ro=new it,Ws=new it,Xs=new it,xr=new it,Yo=new it,ll=new it,cl=new it,_r=new it,U0=[1,0,0,0,1,0,0,0,1];function oh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_r.fromArray(i,r);let a=s.x*Math.abs(_r.x)+s.y*Math.abs(_r.y)+s.z*Math.abs(_r.z),l=t.dot(_r),c=e.dot(_r),f=n.dot(_r);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var In=new it,ul=new ze,F0=0,_n=class extends as{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mp,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=t!==void 0?Yh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ul.fromBufferAttribute(this,e),ul.applyMatrix3(t),this.setXY(e,ul.x,ul.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix3(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):b0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):w0(t,this.array)}};var sa=class extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ra=class extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var zn=class extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}},O0=new cs,$o=new it,ah=new it,$s=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):O0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$o.subVectors(t,this.center);let e=$o.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($o,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($o.copy(t.center).add(ah)),this.expandByPoint($o.copy(t.center).sub(ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},B0=0,Pi=new We,lh=new ls,oo=new it,xi=new cs,Zo=new cs,ns=new it,hl=new it,dl=new it,kn=class i extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(v0(t)?ra:sa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,n){return Pi.makeTranslation(t,e,n),this.applyMatrix4(Pi),this}scale(t,e,n){return Pi.makeScale(t,e,n),this.applyMatrix4(Pi),this}lookAt(t){return lh.lookAt(t),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(hl.addVectors(this.boundingBox.min,xi.min),dl.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(hl),this.boundingBox.expandByPoint(dl)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(hl.addVectors(xi.min,Zo.min),dl.addVectors(xi.max,Zo.max),xi.expandByPoint(hl),xi.expandByPoint(dl)):(xi.expandByPoint(Zo.min),xi.expandByPoint(Zo.max))}xi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ns.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ns));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)ns.fromBufferAttribute(a,c),l&&(oo.fromBufferAttribute(t,c),ns.add(oo)),s=Math.max(s,n.distanceToSquared(ns))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new it,l[M]=new it;let f=new it,m=new it,d=new it,x=new ze,_=new ze,v=new ze,h=new it,u=new it;function S(M,P,L){c[M]=c[P]=c[L]=1,f.fromBufferAttribute(n,M),m.fromBufferAttribute(n,P),d.fromBufferAttribute(n,L),x.fromBufferAttribute(r,M),_.fromBufferAttribute(r,P),v.fromBufferAttribute(r,L),m.sub(f),d.sub(f),_.sub(x),v.sub(x);let D=1/(_.x*v.y-v.x*_.y);isFinite(D)&&(h.copy(m).multiplyScalar(v.y).addScaledVector(d,-_.y).multiplyScalar(D),u.copy(d).multiplyScalar(_.x).addScaledVector(m,-v.x).multiplyScalar(D),a[M].add(h),a[P].add(h),a[L].add(h),l[M].add(u),l[P].add(u),l[L].add(u))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let M=0,P=C.length;M<P;++M){let L=C[M],D=L.start,N=L.count;for(let U=D,V=Math.min(t.count,D+N);U<V;U+=3)S(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let E=new it,w=new it,y=new it,g=new it;function A(M){y.fromBufferAttribute(s,M),g.copy(y);let P=a[M];E.copy(P),E.sub(y.multiplyScalar(y.dot(P))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),w.crossVectors(g,P);let D=w.dot(l[M])<0?-1:1;o.setXYZW(M,E.x,E.y,E.z,D)}for(let M=0,P=n.count;M<P;++M)c[M]&&A(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,x=n.count;d<x;d++)n.setXYZ(d,0,0,0);let s=new it,r=new it,o=new it,a=new it,l=new it,c=new it,f=new it,m=new it;if(t)for(let d=0,x=t.count;d<x;d+=3){let _=t.getX(d+0),v=t.getX(d+1),h=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,h),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,h),a.add(f),l.add(f),c.add(f),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let d=0,x=e.count;d<x;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ns.fromBufferAttribute(t,e),ns.normalize(),t.setXYZ(e,ns.x,ns.y,ns.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,m=a.normalized,d=new c.constructor(l.length*f),x=0,_=0;for(let v=0,h=l.length;v<h;v++){a.isInterleavedBufferAttribute?x=l[v]*a.data.stride+a.offset:x=l[v]*f;for(let u=0;u<f;u++)d[_++]=c[x++]}return new _n(d,f,m)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,m=c.length;f<m;f++){let d=c[f],x=t(d,n);l.push(x)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let m=0,d=c.length;m<d;m++){let x=c[m];f.push(x.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],m=r[c];for(let d=0,x=m.length;d<x;d++)f.push(m[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ch=new it,z0=new it,k0=new ye,Gi=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ch.subVectors(n,e).cross(z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||k0.getNormalMatrix(t),s=this.coplanarPoint(ch).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},H0=0,br=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ea(),this.name="",this.type="Material",this.blending=bo,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=bh,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){xe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Rs=new it,uh=new it,fl=new it,pl=new it,Yl=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rs.copy(this.origin).addScaledVector(this.direction,e),Rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uh.copy(t).add(e).multiplyScalar(.5),fl.copy(e).sub(t).normalize(),pl.copy(this.origin).sub(uh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fl),a=pl.dot(this.direction),l=-pl.dot(fl),c=pl.lengthSq(),f=Math.abs(1-o*o),m,d,x,_;if(f>0)if(m=o*l-a,d=o*a-l,_=r*f,m>=0)if(d>=-_)if(d<=_){let v=1/f;m*=v,d*=v,x=m*(m+o*d+2*a)+d*(o*m+d+2*l)+c}else d=r,m=Math.max(0,-(o*d+a)),x=-m*m+d*(d+2*l)+c;else d=-r,m=Math.max(0,-(o*d+a)),x=-m*m+d*(d+2*l)+c;else d<=-_?(m=Math.max(0,-(-o*r+a)),d=m>0?-r:Math.min(Math.max(-r,-l),r),x=-m*m+d*(d+2*l)+c):d<=_?(m=0,d=Math.min(Math.max(-r,-l),r),x=d*(d+2*l)+c):(m=Math.max(0,-(o*r+a)),d=m>0?r:Math.min(Math.max(-r,-l),r),x=-m*m+d*(d+2*l)+c);else d=o>0?-r:r,m=Math.max(0,-(o*d+a)),x=-m*m+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(uh).addScaledVector(fl,d),x}intersectSphere(t,e){if(t.radius<0)return null;Rs.subVectors(t.center,this.origin);let n=Rs.dot(this.direction),s=Rs.dot(Rs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-d.z)*m,l=(t.max.z-d.z)*m):(a=(t.max.z-d.z)*m,l=(t.min.z-d.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,m=t.x-o.x,d=t.y-o.y,x=t.z-o.z,_=e.x-o.x,v=e.y-o.y,h=e.z-o.z,u=n.x-o.x,S=n.y-o.y,C=n.z-o.z,E=Math.abs(l),w=Math.abs(c),y=Math.abs(f),g,A,M,P,L,D,N,U,V,tt,z,Y;if(E>=w&&E>=y?(M=l,D=m,V=_,Y=u,l>=0?(g=c,A=f,P=d,L=x,N=v,U=h,tt=S,z=C):(g=f,A=c,P=x,L=d,N=h,U=v,tt=C,z=S)):w>=y?(M=c,D=d,V=v,Y=S,c>=0?(g=f,A=l,P=x,L=m,N=h,U=_,tt=C,z=u):(g=l,A=f,P=m,L=x,N=_,U=h,tt=u,z=C)):(M=f,D=x,V=h,Y=C,f>=0?(g=l,A=c,P=m,L=d,N=_,U=v,tt=u,z=S):(g=c,A=l,P=d,L=m,N=v,U=_,tt=S,z=u)),M===0)return null;let G=g/M,H=A/M,et=1/M,ht=P-G*D,Et=L-H*D,q=N-G*V,ot=U-H*V,gt=tt-G*Y,p=z-H*Y,St=gt*ot-p*q,_t=ht*p-Et*gt,xt=q*Et-ot*ht;if(s){if(St<0||_t<0||xt<0)return null}else if((St<0||_t<0||xt<0)&&(St>0||_t>0||xt>0))return null;let lt=St+_t+xt;if(lt===0)return null;let st=et*(St*D+_t*V+xt*Y);return(lt>0?st<0:st>0)?null:this.at(st/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$l=class extends br{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tf=new We,vr=new Yl,ml=new $s,Af=new it,gl=new it,xl=new it,_l=new it,Rf=new it,Cf=new it,Pf=new it,vl=new ze,yl=new ze,Ml=new ze,hh=new dn,Sl=new dn,If=new it,bl=new it,te=class extends ls{constructor(t=new kn,e=new $l){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Sl.setScalar(0);for(let c=0,f=o.length;c<f;c++){let m=l[c];m!==0&&(hh.fromBufferAttribute(o[c],e),a?Sl.addScaledVector(hh,m):Sl.addScaledVector(hh.sub(n),m))}n.add(Sl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(r),vr.copy(t.ray).recast(t.near),!(ml.containsPoint(vr.origin)===!1&&(vr.intersectSphere(ml,Af)===null||vr.origin.distanceToSquared(Af)>(t.far-t.near)**2))&&(Tf.copy(r).invert(),vr.copy(t.ray).applyMatrix4(Tf),!(n.boundingBox!==null&&vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,d=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=d.length;_<v;_++){let h=d[_],u=o[h.materialIndex],S=Math.max(h.start,x.start),C=Math.min(a.count,Math.min(h.start+h.count,x.start+x.count));for(let E=S,w=C;E<w;E+=3){let y=a.getX(E),g=a.getX(E+1),A=a.getX(E+2);s=wl(this,u,t,n,c,f,m,y,g,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),v=Math.min(a.count,x.start+x.count);for(let h=_,u=v;h<u;h+=3){let S=a.getX(h),C=a.getX(h+1),E=a.getX(h+2);s=wl(this,o,t,n,c,f,m,S,C,E),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=d.length;_<v;_++){let h=d[_],u=o[h.materialIndex],S=Math.max(h.start,x.start),C=Math.min(l.count,Math.min(h.start+h.count,x.start+x.count));for(let E=S,w=C;E<w;E+=3){let y=E,g=E+1,A=E+2;s=wl(this,u,t,n,c,f,m,y,g,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),v=Math.min(l.count,x.start+x.count);for(let h=_,u=v;h<u;h+=3){let S=h,C=h+1,E=h+2;s=wl(this,o,t,n,c,f,m,S,C,E),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}}};function V0(i,t,e,n,s,r,o,a){let l;if(t.side===Yn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Qs,a),l===null)return null;bl.copy(a),bl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(bl);return c<e.near||c>e.far?null:{distance:c,point:bl.clone(),object:i}}function wl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,gl),i.getVertexAttribute("position",l,xl),i.getVertexAttribute("position",c,_l);let f=V0(i,t,e,n,gl,xl,_l,If);if(f){let m=new it;ia.getBarycoord(If,gl,xl,_l,m),s&&(i.getVertexAttribute("uv",a,vl),i.getVertexAttribute("uv",l,yl),i.getVertexAttribute("uv",c,Ml),f.uv=new ze().addScaledVector(vl,m.x).addScaledVector(yl,m.y).addScaledVector(Ml,m.z)),r&&(i.getVertexAttribute("uv1",a,vl),i.getVertexAttribute("uv1",l,yl),i.getVertexAttribute("uv1",c,Ml),f.uv1=new ze().addScaledVector(vl,m.x).addScaledVector(yl,m.y).addScaledVector(Ml,m.z)),o&&(i.getVertexAttribute("normal",a,Rf),i.getVertexAttribute("normal",l,Cf),i.getVertexAttribute("normal",c,Pf),f.normal=new it().addScaledVector(Rf,m.x).addScaledVector(Cf,m.y).addScaledVector(Pf,m.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new it,materialIndex:0};ia.getNormal(gl,xl,_l,d.normal),f.face=d,f.barycoord=m}return f}var Wi=class extends ai{constructor(t=null,e=1,n=1,s,r,o,a,l,c=on,f=on,m,d){super(null,o,a,l,c,f,s,r,m,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends _n{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ao=new We,Lf=new We,El=[],Nf=new cs,G0=new We,Jo=new te,Ko=new $s,Xi=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,G0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ao),Nf.copy(t.boundingBox).applyMatrix4(ao),this.boundingBox.union(Nf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ao),Ko.copy(t.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(Ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),t.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ao),Lf.multiplyMatrices(n,ao),Jo.matrixWorld=Lf,Jo.raycast(t,El);for(let o=0,a=El.length;o<a;o++){let l=El[o];l.instanceId=r,l.object=this,e.push(l)}El.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(s*this.count),s,this.count,vc,Mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},yr=new $s,W0=new ze(.5,.5),Tl=new it,Er=class{constructor(t=new Gi,e=new Gi,n=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ii,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],m=r[5],d=r[6],x=r[7],_=r[8],v=r[9],h=r[10],u=r[11],S=r[12],C=r[13],E=r[14],w=r[15];if(s[0].setComponents(c-o,x-f,u-_,w-S).normalize(),s[1].setComponents(c+o,x+f,u+_,w+S).normalize(),s[2].setComponents(c+a,x+m,u+v,w+C).normalize(),s[3].setComponents(c-a,x-m,u-v,w-C).normalize(),n)s[4].setComponents(l,d,h,E).normalize(),s[5].setComponents(c-l,x-d,u-h,w-E).normalize();else if(s[4].setComponents(c-l,x-d,u-h,w-E).normalize(),e===Ii)s[5].setComponents(c+l,x+d,u+h,w+E).normalize();else if(e===ta)s[5].setComponents(l,d,h,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(t){yr.center.set(0,0,0);let e=W0.distanceTo(t.center);return yr.radius=.7071067811865476+e,yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Tl.x=s.normal.x>0?t.max.x:t.min.x,Tl.y=s.normal.y>0?t.max.y:t.min.y,Tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Df=new We,Zl=class i{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Er),n[s].setFromProjectionMatrix(Df,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Er),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var oa=class extends ai{constructor(t=[],e=Is,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ps=class extends ai{constructor(t,e,n=qi,s,r,o,a=on,l=on,c,f=os,m=1){if(f!==os&&f!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:m};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},aa=class extends Ps{constructor(t,e=qi,n=Is,s,r,o=on,a=on,l,c=os){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},la=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vo=class i extends kn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],m=[],d=0,x=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new zn(c,3)),this.setAttribute("normal",new zn(f,3)),this.setAttribute("uv",new zn(m,2));function _(v,h,u,S,C,E,w,y,g,A,M){let P=E/g,L=w/A,D=E/2,N=w/2,U=y/2,V=g+1,tt=A+1,z=0,Y=0,G=new it;for(let H=0;H<tt;H++){let et=H*L-N;for(let ht=0;ht<V;ht++){let Et=ht*P-D;G[v]=Et*S,G[h]=et*C,G[u]=U,c.push(G.x,G.y,G.z),G[v]=0,G[h]=0,G[u]=y>0?1:-1,f.push(G.x,G.y,G.z),m.push(ht/g),m.push(1-H/A),z+=1}}for(let H=0;H<A;H++)for(let et=0;et<g;et++){let ht=d+et+V*H,Et=d+et+V*(H+1),q=d+(et+1)+V*(H+1),ot=d+(et+1)+V*H;l.push(ht,Et,ot),l.push(Et,q,ot),Y+=6}a.addGroup(x,Y,M),x+=Y,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ca=class i extends kn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new it,f=new ze;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,d=3;m<=e;m++,d+=3){let x=n+m/e*s;c.x=t*Math.cos(x),c.y=t*Math.sin(x),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,l.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new zn(o,3)),this.setAttribute("normal",new zn(a,3)),this.setAttribute("uv",new zn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Hn=class i extends kn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,m=t/a,d=e/l,x=[],_=[],v=[],h=[];for(let u=0;u<f;u++){let S=u*d-o;for(let C=0;C<c;C++){let E=C*m-r;_.push(E,-S,0),v.push(0,0,1),h.push(C/a),h.push(1-u/l)}}for(let u=0;u<l;u++)for(let S=0;S<a;S++){let C=S+c*u,E=S+c*(u+1),w=S+1+c*(u+1),y=S+1+c*u;x.push(C,E,y),x.push(E,w,y)}this.setIndex(x),this.setAttribute("position",new zn(_,3)),this.setAttribute("normal",new zn(v,3)),this.setAttribute("uv",new zn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ua=class i extends kn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],m=new it,d=new it,x=[],_=[],v=[],h=[];for(let u=0;u<=n;u++){let S=[],C=u/n,E=o+C*a,w=t*Math.cos(E),y=Math.sqrt(t*t-w*w),g=0;u===0&&o===0?g=.5/e:u===n&&l===Math.PI&&(g=-.5/e);for(let A=0;A<=e;A++){let M=A/e,P=s+M*r;m.x=-y*Math.cos(P),m.y=w,m.z=y*Math.sin(P),_.push(m.x,m.y,m.z),d.copy(m).normalize(),v.push(d.x,d.y,d.z),h.push(M+g,1-C),S.push(c++)}f.push(S)}for(let u=0;u<n;u++)for(let S=0;S<e;S++){let C=f[u][S+1],E=f[u][S],w=f[u+1][S],y=f[u+1][S+1];(u!==0||o>0)&&x.push(C,E,y),(u!==n-1||l<Math.PI)&&x.push(E,w,y)}this.setIndex(x),this.setAttribute("position",new zn(_,3)),this.setAttribute("normal",new zn(v,3)),this.setAttribute("uv",new zn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Uf(s))s.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ni(i){let t={};for(let e=0;e<i.length;e++){let n=Cr(i[e]);for(let s in n)t[s]=n[s]}return t}function Uf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function X0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $h(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var Mp={clone:Cr,merge:ni},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends br{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cr(t.uniforms),this.uniformsGroups=X0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new it().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jl=class extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Kl=class extends br{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ql=class extends br{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Al(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jl=class extends Zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ph:r=t,a=2*e-n;break;case mh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ph:o=t,l=2*n-e;break;case mh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,x=this._weightNext,_=(n-e)/(s-e),v=_*_,h=v*_,u=-d*h+2*d*v-d*_,S=(1+d)*h+(-1.5-2*d)*v+(-.5+d)*_+1,C=(-1-x)*h+(1.5+x)*v+.5*_,E=x*h-x*v;for(let w=0;w!==a;++w)r[w]=u*o[f+w]+S*o[c+w]+C*o[l+w]+E*o[m+w];return r}},tc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),m=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*m+o[l+d]*f;return r}},ec=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nc=class extends Zs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,m=this.outTangents;if(!f||!m){let _=(n-e)/(s-e),v=1-_;for(let h=0;h!==a;++h)r[h]=o[c+h]*v+o[l+h]*_;return r}let d=a*2,x=t-1;for(let _=0;_!==a;++_){let v=o[c+_],h=o[l+_],u=x*d+_*2,S=m[u],C=m[u+1],E=t*d+_*2,w=f[E],y=f[E+1],g=Z0(n,e,S,w,s);r[_]=Sp(g,v,C,y,h)}return r}};function Sp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Z0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Sp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=$0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lo(e,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lo(t.times,Array),values:lo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Al(t.settings)&&(n.settings={inTangents:lo(t.settings.inTangents,Array),outTangents:lo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qo:e=this.InterpolantFactoryMethodDiscrete;break;case Vl:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break;case dh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return Vl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Al(this.settings)&&(Ff(this.settings.inTangents,t),Ff(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Al(this.settings)&&(Of(this.settings.inTangents,t),Of(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(me("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){me("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){me("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&M0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){me("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*n,d=m-n,x=m+n;for(let _=0;_!==n;++_){let v=e[m+_];if(v!==e[d+_]||v!==e[x+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,d=o*n;for(let x=0;x!==n;++x)e[d+x]=e[m+x]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ff(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Of(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=Vl;var Js=class extends vi{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Qo;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}};ic.prototype.ValueTypeName="color";var sc=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}};sc.prototype.ValueTypeName="number";var rc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ha=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends vi{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=Qo;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}};oc.prototype.ValueTypeName="vector";var Nl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Bf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Bf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ac=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return c.push(f,m),this},this.removeHandler=function(f){let m=c.indexOf(f);return m!==-1&&c.splice(m,2),this},this.getHandler=function(f){for(let m=0,d=c.length;m<d;m+=2){let x=c[m],_=c[m+1];if(x.global&&(x.lastIndex=0),x.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bp=new ac,yo=class{constructor(t){this.manager=t!==void 0?t:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=new WeakMap,lc=class extends yo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Nl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let m=co.get(o);m===void 0&&(m=[],co.set(o,m)),m.push({onLoad:e,onError:s})}return o}let a=mo("img");function l(){f(),e&&e(this);let m=co.get(this)||[];for(let d=0;d<m.length;d++){let x=m[d];x.onLoad&&x.onLoad(this)}co.delete(this),r.manager.itemEnd(t)}function c(m){f(),s&&s(m),Nl.remove(`image:${t}`);let d=co.get(this)||[];for(let x=0;x<d.length;x++){let _=d[x];_.onError&&_.onError(m)}co.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Nl.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var da=class extends yo{constructor(t){super(t)}load(t,e,n,s){let r=new ai,o=new lc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Rl=new it,Cl=new wn,is=new it,fa=class extends ls{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rl,Cl,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,is.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Rl,Cl,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,is.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qs=new it,zf=new ze,kf=new ze,qn=class extends fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(Gu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qs.x,qs.y).multiplyScalar(-t/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qs.x,qs.y).multiplyScalar(-t/qs.z)}getViewSize(t,e){return this.getViewBounds(t,zf,kf),e.subVectors(kf,zf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cc=class extends fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var pa=class extends kn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var uo=-90,ho=1,Mo=class extends ls{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(uo,ho,t,e);s.layers=this.layers,this.add(s);let r=new qn(uo,ho,t,e);r.layers=this.layers,this.add(r);let o=new qn(uo,ho,t,e);o.layers=this.layers,this.add(o);let a=new qn(uo,ho,t,e);a.layers=this.layers,this.add(a);let l=new qn(uo,ho,t,e);l.layers=this.layers,this.add(l);let c=new qn(uo,ho,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,m=t.getRenderTarget(),d=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;t.isWebGLRenderer===!0?h=t.state.buffers.depth.getReversed():h=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,d,x),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},uc=class extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zh="\\[\\]\\.:\\/",J0=new RegExp("["+Zh+"]","g"),Jh="[^"+Zh+"]",K0="[^"+Zh.replace("\\.","")+"]",Q0=/((?:WC+[\/:])*)/.source.replace("WC",Jh),j0=/(WCOD+)?/.source.replace("WCOD",K0),tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),ng=new RegExp("^"+Q0+j0+tg+eg+"$"),ig=["material","materials","bones","map"],Pl=["__proto__","constructor","prototype"],gh=class{constructor(t,e,n){let s=n||hn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},hn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(J0,"")}static parseTrackName(t){let e=ng.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ig.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pl.includes(n)||Pl.includes(e.objectIndex)||Pl.includes(s)||Pl.includes(r)){me("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;me("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){me("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=gh;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k1=new Float32Array(1);var nd=class nd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};nd.prototype.isMatrix2=!0;var xh=nd;function Kh(i,t,e,n){let s=sg(n);switch(e){case Bh:return i*t;case vc:return i*t/s.components*s.byteLength;case yc:return i*t/s.components*s.byteLength;case tr:return i*t*2/s.components*s.byteLength;case Mc:return i*t*2/s.components*s.byteLength;case zh:return i*t*3/s.components*s.byteLength;case ci:return i*t*4/s.components*s.byteLength;case Sc:return i*t*4/s.components*s.byteLength;case va:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:case Tc:return Math.max(i,16)*Math.max(t,8)/4;case bc:case Ec:return Math.max(i,8)*Math.max(t,8)/2;case Ac:case Rc:case Pc:case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cc:case ba:case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yc:case $c:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wa:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sg(i){switch(i){case yi:case Dh:return{byteLength:1,components:1};case wo:case Uh:case Yi:return{byteLength:2,components:1};case xc:case _c:return{byteLength:2,components:4};case qi:case gc:case Mi:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function og(i){let t=new WeakMap;function e(l,c){let f=l.array,m=l.usage,d=f.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,f,m),l.onUploadCallback();let _;if(f instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)_=i.HALF_FLOAT;else if(f instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=i.SHORT;else if(f instanceof Uint32Array)_=i.UNSIGNED_INT;else if(f instanceof Int32Array)_=i.INT;else if(f instanceof Int8Array)_=i.BYTE;else if(f instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){let m=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,m);else{d.sort(s);let x=0;for(let _=1;_<d.length;_++){let v=d[x],h=d[_];h.start<=v.start+v.count+1?v.count=Math.max(v.count,h.start+h.count-v.start):(++x,d[x]=h)}d.length=x+1;for(let _=0,v=d.length;_<v;_++){let h=d[_];i.bufferSubData(f,h.start*m.BYTES_PER_ELEMENT,m,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Mg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qg=`#ifdef USE_ANISOTROPY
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
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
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
#endif`,sx=`uniform sampler2D dfgLUT;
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
}`,rx=`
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gx=`#if defined( USE_POINTS_UV )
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
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`#ifdef USE_MORPHTARGETS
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
#endif`,bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cx=`#ifdef USE_NORMALMAP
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
#endif`,Px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xx=`float getShadowMask() {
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
}`,qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,$x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform float backgroundBlurriness;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,p_=`#define DISTANCE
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
}`,m_=`#define DISTANCE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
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
}`,v_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,M_=`uniform vec3 diffuse;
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
}`,S_=`#define LAMBERT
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
}`,b_=`#define LAMBERT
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
}`,w_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,T_=`#define NORMAL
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
}`,A_=`#define NORMAL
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
}`,R_=`#define PHONG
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
}`,C_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,I_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,N_=`#define TOON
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
}`,D_=`uniform float size;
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
}`,U_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,O_=`uniform vec3 color;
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
}`,B_=`uniform float rotation;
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
}`,z_=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:ag,alphahash_pars_fragment:lg,alphamap_fragment:cg,alphamap_pars_fragment:ug,alphatest_fragment:hg,alphatest_pars_fragment:dg,aomap_fragment:fg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:xg,beginnormal_vertex:_g,bsdfs:vg,iridescence_fragment:yg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Eg,color_fragment:Tg,color_pars_fragment:Ag,color_pars_vertex:Rg,color_vertex:Cg,common:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:Ng,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ug,colorspace_fragment:Fg,colorspace_pars_fragment:Og,envmap_fragment:Bg,envmap_common_pars_fragment:zg,envmap_pars_fragment:kg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:Qg,envmap_vertex:Vg,fog_vertex:Gg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:qg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:$g,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Kg,lights_toon_fragment:jg,lights_toon_pars_fragment:tx,lights_phong_fragment:ex,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ox,lights_fragment_end:ax,lightprobes_pars_fragment:lx,logdepthbuf_fragment:cx,logdepthbuf_pars_fragment:ux,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:dx,map_fragment:fx,map_pars_fragment:px,map_particle_fragment:mx,map_particle_pars_fragment:gx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:_x,morphinstance_vertex:vx,morphcolor_vertex:yx,morphnormal_vertex:Mx,morphtarget_pars_vertex:Sx,morphtarget_vertex:bx,normal_fragment_begin:wx,normal_fragment_maps:Ex,normal_pars_fragment:Tx,normal_pars_vertex:Ax,normal_vertex:Rx,normalmap_pars_fragment:Cx,clearcoat_normal_fragment_begin:Px,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Lx,iridescence_pars_fragment:Nx,opaque_fragment:Dx,packing:Ux,premultiplied_alpha_fragment:Fx,project_vertex:Ox,dithering_fragment:Bx,dithering_pars_fragment:zx,roughnessmap_fragment:kx,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:Vx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Wx,shadowmask_pars_fragment:Xx,skinbase_vertex:qx,skinning_pars_vertex:Yx,skinning_vertex:$x,skinnormal_vertex:Zx,specularmap_fragment:Jx,specularmap_pars_fragment:Kx,tonemapping_fragment:Qx,tonemapping_pars_fragment:jx,transmission_fragment:t_,transmission_pars_fragment:e_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:r_,background_vert:o_,background_frag:a_,backgroundCube_vert:l_,backgroundCube_frag:c_,cube_vert:u_,cube_frag:h_,depth_vert:d_,depth_frag:f_,distance_vert:p_,distance_frag:m_,equirect_vert:g_,equirect_frag:x_,linedashed_vert:__,linedashed_frag:v_,meshbasic_vert:y_,meshbasic_frag:M_,meshlambert_vert:S_,meshlambert_frag:b_,meshmatcap_vert:w_,meshmatcap_frag:E_,meshnormal_vert:T_,meshnormal_frag:A_,meshphong_vert:R_,meshphong_frag:C_,meshphysical_vert:P_,meshphysical_frag:I_,meshtoon_vert:L_,meshtoon_frag:N_,points_vert:D_,points_frag:U_,shadow_vert:F_,shadow_frag:O_,sprite_vert:B_,sprite_frag:z_},Ra=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vo(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:Tr});r.uniforms.tEquirect.value=e;let o=new te(s,r),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=bn),new Mo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},nu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mo(1,10,null),this._boxMesh=new te(new vo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Is||t.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function iu(i,t,e){return new Ra(i,{minFilter:ds,generateMipmaps:t,type:Yi,colorSpace:Mr,depthBuffer:e})}function To(i,t,e){return new En({name:i,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:e,side:Yn,blending:Tr,depthTest:!1,depthWrite:!1})}function wp(i){return To(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ep(i){return To(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var k_=256,Tp=256,H_=512,rd=class{constructor(t){this._cubeMapGenerator=new nu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(jc(6/r),16),k_),a=Math.min(2*o,Tp),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=iu(o,!1,!1),n.texture.minFilter=bn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=V_());let d=this._blurMaterial.uniforms;return d.envMap.value=m.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(m.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Is||t.mapping===js?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(jc(s),Tp),H_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=iu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function V_(){return To("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var zt={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},ms={basic:{uniforms:ni([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:ni([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:ni([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:ni([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:ni([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:ni([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:ni([zt.points,zt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:ni([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:ni([zt.common,zt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:ni([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:ni([zt.sprite,zt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:ni([zt.common,zt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:ni([zt.lights,zt.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};ms.physical={uniforms:ni([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var tu={r:0,b:0,g:0},G_=new We,qp=new ye;qp.set(-1,0,0,0,1,0,0,0,1);function W_(i,t,e,n,s,r){let o=new Xe(0),a=s===!0?0:1,l,c,f=null,m=0,d=null,x=new WeakMap,_=null;function v(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let g=y.mapping;(g===Is||g===js||g===xa||g===_a)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=h(w):y=t.get(y)}return y}function h(w){let y=w.background,g=x.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},x.set(w,g));let A=w.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==A){let M=y.image;if(!(M&&(y.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;_===null&&(_=new rd(i)),g.renderTarget=_.fromTexture(y,A,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=A}return g.renderTarget.texture}function u(w){let y=!1,g=v(w);g===null?C(o,a):g&&g.isColor&&(C(g,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(w,y){let g=v(y);g&&g.isCubeTexture?(c===void 0&&(c=new te(new vo(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Cr(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,M,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qp),c.material.toneMapped=Oe.getTransfer(g.colorSpace)!==Ze,(f!==g||m!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=g,m=g.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new te(new Hn(2,2),new En({name:"BackgroundMaterial",uniforms:Cr(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(g.colorSpace)!==Ze,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||m!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=g,m=g.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function C(w,y){w.getRGB(tu,$h(i)),e.buffers.color.setClear(tu.r,tu.g,tu.b,y,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),a=y,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,C(o,a)},render:u,addToRenderList:S,dispose:E}}function X_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,D,N,U,V){let tt=!1,z=m(L,U,N,D);r!==z&&(r=z,c(r.object)),tt=x(L,U,N,V),tt&&_(L,U,N,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,E(L,D,N,U),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function m(L,D,N,U){let V=U.wireframe===!0,tt=n[D.id];tt===void 0&&(tt={},n[D.id]=tt);let z=L.isInstancedMesh===!0?L.id:0,Y=tt[z];Y===void 0&&(Y={},tt[z]=Y);let G=Y[N.id];G===void 0&&(G={},Y[N.id]=G);let H=G[V];return H===void 0&&(H=d(l()),G[V]=H),H}function d(L){let D=[],N=[],U=[];for(let V=0;V<e;V++)D[V]=0,N[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:U,object:L,attributes:{},index:null}}function x(L,D,N,U){let V=r.attributes,tt=D.attributes,z=0,Y=N.getAttributes();for(let G in Y)if(Y[G].location>=0){let et=V[G],ht=tt[G];if(ht===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ht=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ht=L.instanceColor)),et===void 0||et.attribute!==ht||ht&&et.data!==ht.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function _(L,D,N,U){let V={},tt=D.attributes,z=0,Y=N.getAttributes();for(let G in Y)if(Y[G].location>=0){let et=tt[G];et===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(et=L.instanceColor));let ht={};ht.attribute=et,et&&et.data&&(ht.data=et.data),V[G]=ht,z++}r.attributes=V,r.attributesNum=z,r.index=U}function v(){let L=r.newAttributes;for(let D=0,N=L.length;D<N;D++)L[D]=0}function h(L){u(L,0)}function u(L,D){let N=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;N[L]=1,U[L]===0&&(i.enableVertexAttribArray(L),U[L]=1),V[L]!==D&&(i.vertexAttribDivisor(L,D),V[L]=D)}function S(){let L=r.newAttributes,D=r.enabledAttributes;for(let N=0,U=D.length;N<U;N++)D[N]!==L[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function C(L,D,N,U,V,tt,z){z===!0?i.vertexAttribIPointer(L,D,N,V,tt):i.vertexAttribPointer(L,D,N,U,V,tt)}function E(L,D,N,U){v();let V=U.attributes,tt=N.getAttributes(),z=D.defaultAttributeValues;for(let Y in tt){let G=tt[Y];if(G.location>=0){let H=V[Y];if(H===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),H!==void 0){let et=H.normalized,ht=H.itemSize,Et=t.get(H);if(Et===void 0)continue;let q=Et.buffer,ot=Et.type,gt=Et.bytesPerElement,p=ot===i.INT||ot===i.UNSIGNED_INT||H.gpuType===gc;if(H.isInterleavedBufferAttribute){let St=H.data,_t=St.isInterleavedBuffer===!0?St.stride:St.itemSize,xt=H.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)u(G.location+lt,St.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let lt=0;lt<G.locationSize;lt++)h(G.location+lt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let lt=0;lt<G.locationSize;lt++)C(G.location+lt,ht/G.locationSize,ot,et,_t*gt,(xt+ht/G.locationSize*lt)*gt,p)}else{if(H.isInstancedBufferAttribute){for(let St=0;St<G.locationSize;St++)u(G.location+St,H.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let St=0;St<G.locationSize;St++)h(G.location+St);i.bindBuffer(i.ARRAY_BUFFER,q);for(let St=0;St<G.locationSize;St++)C(G.location+St,ht/G.locationSize,ot,et,ht*gt,ht/G.locationSize*St*gt,p)}}else if(z!==void 0){let et=z[Y];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(G.location,et);break;case 3:i.vertexAttrib3fv(G.location,et);break;case 4:i.vertexAttrib4fv(G.location,et);break;default:i.vertexAttrib1fv(G.location,et)}}}}S()}function w(){M();for(let L in n){let D=n[L];for(let N in D){let U=D[N];for(let V in U){let tt=U[V];for(let z in tt)f(tt[z].object),delete tt[z];delete U[V]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let N in D){let U=D[N];for(let V in U){let tt=U[V];for(let z in tt)f(tt[z].object),delete tt[z];delete U[V]}}delete n[L.id]}function g(L){for(let D in n){let N=n[D];for(let U in N){let V=N[U];if(V[L.id]===void 0)continue;let tt=V[L.id];for(let z in tt)f(tt[z].object),delete tt[z];delete V[L.id]}}}function A(L){for(let D in n){let N=n[D],U=L.isInstancedMesh===!0?L.id:0,V=N[U];if(V!==void 0){for(let tt in V){let z=V[tt];for(let Y in z)f(z[Y].object),delete z[Y];delete V[tt]}delete N[U],Object.keys(N).length===0&&delete n[D]}}}function M(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:A,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:h,disableUnusedAttributes:S}}function q_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let x=0;x<f;x++)d+=c[x];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Y_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ci&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let A=g===Yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==yi&&g!==Mi&&!A&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(xe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:E,maxSamples:w,samples:y}}function $_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gi,a=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let x=m.length!==0||d||n!==0||s;return s=d,n=m.length,x},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){e=f(m,d,0)},this.setState=function(m,d,x){let _=m.clippingPlanes,v=m.clipIntersection,h=m.clipShadows,u=i.get(m);if(!s||_===null||_.length===0||r&&!h)r?f(null):c();else{let S=r?0:n,C=S*4,E=u.clippingState||null;l.value=E,E=f(_,d,C,x);for(let w=0;w!==C;++w)E[w]=e[w];u.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,d,x,_){let v=m!==null?m.length:0,h=null;if(v!==0){if(h=l.value,_!==!0||h===null){let u=x+v*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(h===null||h.length<u)&&(h=new Float32Array(u));for(let C=0,E=x;C!==v;++C,E+=4)o.copy(m[C]).applyMatrix4(S,a),o.normal.toArray(h,E),h[E+3]=o.constant}l.value=h,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,h}}var Ap=256,Z_=3,J_=20,Yp=256,$p=16,K_=3,Q_=new it,j_=new Xe,su=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Q_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,d=l.autoClearColor,x=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(j_));let h=new Mo(n,s,f);return h.position.copy(a),h.update(l,t),l.autoClear=m,l.autoClearColor=d,l.autoClearDepth=x,l.autoClearStencil=_,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ap,jc(t))}_fromTexture(t,e){t.mapping===Is||t.mapping===js?this._setSize(t.image.length===0?Ap:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=iu(t,!1,!1),n=Math.log2(t)-Z_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=iu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tv(),this._integrationMaterial=ev());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$p);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-K_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Yp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=nv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function tv(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yp}u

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
	`)}function ev(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$p}},`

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
	`)}function nv(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J_}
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
	`)}function iv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,x=!1){return d==null?null:x?o(d):r(d)}function r(d){if(d&&d.isTexture){let x=d.mapping;if(x===xa||x===_a)if(t.has(d)){let _=t.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let v=new Ra(_.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let x=d.mapping,_=x===xa||x===_a,v=x===Is||x===js;if(_||v){let h=e.get(d),u=h!==void 0?h.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new su(i)),h=_?n.fromEquirectangular(d,h):n.fromCubemap(d,h),h.texture.pmremVersion=d.pmremVersion,e.set(d,h),h.texture;if(h!==void 0)return h.texture;{let S=d.image;return _&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new su(i)),h=_?n.fromEquirectangular(d):n.fromCubemap(d),h.texture.pmremVersion=d.pmremVersion,e.set(d,h),d.addEventListener("dispose",f),h.texture):null}}}return d}function a(d,x){return x===xa?d.mapping=Is:x===_a&&(d.mapping=js),d}function l(d){let x=0,_=6;for(let v=0;v<_;v++)d[v]!==void 0&&x++;return x===_}function c(d){let x=d.target;x.removeEventListener("dispose",c);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function f(d){let x=d.target;x.removeEventListener("dispose",f);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function sv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&rs("WebGLRenderer: "+n+" extension not supported."),s}}}function rv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let h in _.attributes)t.remove(_.attributes[h]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function f(_){let v=_.attributes;for(let h in v)t.update(v[h],i.ARRAY_BUFFER)}function m(_){let v=_.index,h=_.attributes.position,u=0;if(h===void 0)return;let S=v!==null?v.count:h.count-1,C=h.count>=65535?ra:sa,E=new C(Math.ceil(S/3)*6,1),w=E.array;if(v!==null){let g=v.array;u=v.version;for(let A=0,M=0;A<S;A+=3){let P=g[A+0],L=g[A+1],D=g[A+2];w[M++]=P,w[M++]=L,w[M++]=L,w[M++]=D,w[M++]=D,w[M++]=P}}else{u=h.version;for(let g=0,A=0;g<S;g+=3){let M=g+0,P=g+1,L=g+2;w[A++]=M,w[A++]=P,w[A++]=P,w[A++]=L,w[A++]=L,w[A++]=M}}E.version=u;let y=r.get(_);y&&t.remove(y),r.set(_,E)}function d(_){let v=r.get(_);if(v){let h=_.index;h!==null&&v.version<h.version&&m(_)}else m(_);return r.get(_)}function x(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:d,dispose:x}}function ov(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,d){i.drawElements(n,d,r,m*o),e.update(d,n,1)}function c(m,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,m*o,x),e.update(d,n,x))}function f(m,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,x);let v=0;for(let h=0;h<x;h++)v+=d[h];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function av(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:me("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lv(i,t,e){let n=new WeakMap,s=new dn;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==m){let M=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let x=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],C=0;x===!0&&(C=1),_===!0&&(C=2),v===!0&&(C=3);let E=a.attributes.position.count*C,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let y=new Float32Array(E*w*4*m),g=new ea(y,E,w,m);g.type=Mi,g.needsUpdate=!0;let A=C*4;for(let P=0;P<m;P++){let L=h[P],D=u[P],N=S[P],U=E*w*4*P;for(let V=0;V<L.count;V++){let tt=V*A;x===!0&&(s.fromBufferAttribute(L,V),y[U+tt+0]=s.x,y[U+tt+1]=s.y,y[U+tt+2]=s.z,y[U+tt+3]=0),_===!0&&(s.fromBufferAttribute(D,V),y[U+tt+4]=s.x,y[U+tt+5]=s.y,y[U+tt+6]=s.z,y[U+tt+7]=0),v===!0&&(s.fromBufferAttribute(N,V),y[U+tt+8]=s.x,y[U+tt+9]=s.y,y[U+tt+10]=s.z,y[U+tt+11]=N.itemSize===4?s.w:1)}}d={count:m,texture:g,size:new ze(E,w)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let v=0;v<c.length;v++)x+=c[v];let _=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function cv(i,t,e,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,m=c.geometry,d=t.get(c,m);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==f&&(x.update(),r.set(x,f))}return d}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var uv={[Eh]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[Ph]:"AGX_TONE_MAPPING",[Ih]:"NEUTRAL_TONE_MAPPING",[Ch]:"CUSTOM_TONE_MAPPING"};function hv(i,t,e,n,s,r){let o=new li(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new kn;f.setAttribute("position",new zn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new zn([0,2,0,0,2,0],2));let m=new Jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new te(f,m),x=new cc(-1,1,1,-1,0,1),_=null,v=null,h=!1,u,S=null,C=[],E=!1,w=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),l!==null&&l.setSize(y,g);for(let A=0;A<C.length;A++){let M=C[A];M.setSize&&M.setSize(y,g)}},this.setEffects=function(y){C=y,E=C.length>0&&C[0].isRenderPass===!0;let g=o.width,A=o.height;C.length>0&&a===null&&(a=new li(g,A,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),l=new li(g,A,{type:Yi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&C.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ps(g,A),r===!0&&(c.format=fs,c.type=Rr)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<C.length;P++){let L=C[P];L.setSize&&L.setSize(g,A),M&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,g){if(h||y.toneMapping===hs&&C.length===0)return!1;if(S=g,g!==null){let A=g.width,M=g.height;(o.width!==A||o.height!==M)&&this.setSize(A,M)}return E===!1&&y.setRenderTarget(o),u=y.toneMapping,y.toneMapping=hs,!0},this.hasRenderPass=function(){return E},this.end=function(y){y.toneMapping=u,h=!0;let g=performance.now(),A=(g-w)/1e3;w=g;let M=o,P=a;for(let L=0;L<C.length;L++){let D=C[L];D.enabled!==!1&&(D.render(y,P,M,A),D.needsSwap!==!1&&(M=P,P=P===a?l:a))}if(_!==y.outputColorSpace||v!==y.toneMapping){_=y.outputColorSpace,v=y.toneMapping,m.defines={},Oe.getTransfer(_)===Ze&&(m.defines.SRGB_TRANSFER="");let L=uv[v];L&&(m.defines[L]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=M.texture,y.setRenderTarget(S),y.render(d,x),S=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),m.dispose()}}var Zp=new ai,Jp=new Ps(1,1),Kp=new aa(1),Qp=new ea,jp=new ql,tm=new oa,Rp=[],Cp=[],Pp=new Float32Array(16),Ip=new Float32Array(9),Lp=new Float32Array(4);function Ao(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rp[s];if(r===void 0&&(r=new Float32Array(s),Rp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ou(i,t){let e=Cp[t];e===void 0&&(e=new Int32Array(t),Cp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2fv(this.addr,t),Un(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Dn(e,t))return;i.uniform3fv(this.addr,t),Un(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4fv(this.addr,t),Un(e,t)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,n))return;Lp.set(n),i.uniformMatrix2fv(this.addr,!1,Lp),Un(e,n)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,n))return;Ip.set(n),i.uniformMatrix3fv(this.addr,!1,Ip),Un(e,n)}}function _v(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,n))return;Pp.set(n),i.uniformMatrix4fv(this.addr,!1,Pp),Un(e,n)}}function vv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2iv(this.addr,t),Un(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;i.uniform3iv(this.addr,t),Un(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4iv(this.addr,t),Un(e,t)}}function bv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2uiv(this.addr,t),Un(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;i.uniform3uiv(this.addr,t),Un(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4uiv(this.addr,t),Un(e,t)}}function au(i){return i.version===0&&(i.compareFunction=Gh,i.needsUpdate=!0),i}function Av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=au(Jp):r=Zp,e.setTexture2D(t||r,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jp,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=au(Kp):r=tm,e.setTextureCube(t||r,s)}function Pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qp,s)}function Iv(i){switch(i){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return _v;case 5124:case 35670:return vv;case 35667:case 35671:return yv;case 35668:case 35672:return Mv;case 35669:case 35673:return Sv;case 5125:return bv;case 36294:return wv;case 36295:return Ev;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Lv(i,t){i.uniform1fv(this.addr,t)}function Nv(i,t){let e=Ao(t,this.size,2);i.uniform2fv(this.addr,e)}function Dv(i,t){let e=Ao(t,this.size,3);i.uniform3fv(this.addr,e)}function Uv(i,t){let e=Ao(t,this.size,4);i.uniform4fv(this.addr,e)}function Fv(i,t){let e=Ao(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ov(i,t){let e=Ao(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bv(i,t){let e=Ao(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zv(i,t){i.uniform1iv(this.addr,t)}function kv(i,t){i.uniform2iv(this.addr,t)}function Hv(i,t){i.uniform3iv(this.addr,t)}function Vv(i,t){i.uniform4iv(this.addr,t)}function Gv(i,t){i.uniform1uiv(this.addr,t)}function Wv(i,t){i.uniform2uiv(this.addr,t)}function Xv(i,t){i.uniform3uiv(this.addr,t)}function qv(i,t){i.uniform4uiv(this.addr,t)}function Yv(i,t,e){let n=this.cache,s=t.length,r=ou(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=au(Jp):o=Zp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function $v(i,t,e){let n=this.cache,s=t.length,r=ou(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jp,r[o])}function Zv(i,t,e){let n=this.cache,s=t.length,r=ou(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=au(Kp):o=tm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Jv(i,t,e){let n=this.cache,s=t.length,r=ou(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qp,r[o])}function Kv(i){switch(i){case 5126:return Lv;case 35664:return Nv;case 35665:return Dv;case 35666:return Uv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return zv;case 35667:case 35671:return kv;case 35668:case 35672:return Hv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Jv}}var od=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}},ad=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kv(e.type)}},ld=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function Np(i,t){i.seq.push(t),i.map[t.id]=t}function Qv(i,t,e){let n=i.name,s=n.length;for(id.lastIndex=0;;){let r=id.exec(n),o=id.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Np(e,c===void 0?new od(a,i,t):new ad(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new ld(a),Np(e,m)),e=m}}}var Eo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Qv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Dp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var jv=37297,ty=0;function ey(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Up=new ye;function ny(i){Oe._getMatrix(Up,Oe.workingColorSpace,i);let t=`mat3( ${Up.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(i)){case jo:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ey(i.getShaderSource(t),a)}else return r}function iy(i,t){let e=ny(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sy={[Eh]:"Linear",[Th]:"Reinhard",[Ah]:"Cineon",[Rh]:"ACESFilmic",[Ph]:"AgX",[Ih]:"Neutral",[Ch]:"Custom"};function ry(i,t){let e=sy[t];return e===void 0?(xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eu=new it;function oy(){Oe.getLuminanceCoefficients(eu);let i=eu.x.toFixed(4),t=eu.y.toFixed(4),e=eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ay(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function ly(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Aa(i){return i!==""}function Op(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(i){return i.replace(uy,hy)}function hy(i,t){let e=Ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cd(e)}var dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zp(i){return i.replace(dy,fy)}function fy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kp(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var py={[ma]:"SHADOWMAP_TYPE_PCF",[So]:"SHADOWMAP_TYPE_VSM"};function my(i){return py[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gy={[js]:"ENVMAP_MODE_REFRACTION"};function xy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _y={[wh]:"ENVMAP_BLENDING_MULTIPLY",[sp]:"ENVMAP_BLENDING_MIX",[rp]:"ENVMAP_BLENDING_ADD"};function vy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_y[i.combine]||"ENVMAP_BLENDING_NONE"}function yy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=my(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=xy(e),m=vy(e),d=ay(e),x=ly(r),_=s.createProgram(),v,h,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Aa).join(`
`),v.length>0&&(v+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Aa).join(`
`),h.length>0&&(h+=`
`)):(v=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),h=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?Ce.tonemapping_pars_fragment:"",e.toneMapping!==hs?ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,iy("linearToOutputTexel",e.outputColorSpace),oy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),o=cd(o),o=Op(o,e),o=Bp(o,e),a=cd(a),a=Op(a,e),a=Bp(a,e),o=zp(o),a=zp(a),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,h=["#define varying in",e.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let S=u+v+o,C=u+h+a,E=Dp(s,s.VERTEX_SHADER,S),w=Dp(s,s.FRAGMENT_SHADER,C);s.attachShader(_,E),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function y(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",D=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(w)||"",U=L.trim(),V=D.trim(),tt=N.trim(),z=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,w);else{let G=Fp(s,E,"vertex"),H=Fp(s,w,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+G+`
`+H)}else U!==""?xe("WebGLProgram: Program Info Log:",U):(V===""||tt==="")&&(Y=!1);Y&&(P.diagnostics={runnable:z,programLog:U,vertexShader:{log:V,prefix:v},fragmentShader:{log:tt,prefix:h}})}s.deleteShader(E),s.deleteShader(w),g=new Eo(s,_),A=cy(s,_)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let A;this.getAttributes=function(){return A===void 0&&y(this),A};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,jv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ty++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var My=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hd(t),e.set(t,n)),n}},hd=class{constructor(t){this.id=My++,this.code=t,this.usedTimes=0}};function Sy(i){return i===tr||i===ba||i===wa}function by(i,t,e,n,s,r){let o=new na,a=new ud,l=new Set,c=[],f=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,A,M,P,L,D){let N=P.fog,U=L.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,tt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=t.get(g.envMap||V,tt),Y=d[g.type],G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&xe("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let H=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,et=H!==void 0?H.length:0,ht=0;U.morphAttributes.position!==void 0&&(ht=1),U.morphAttributes.normal!==void 0&&(ht=2),U.morphAttributes.color!==void 0&&(ht=3);let Et,q,ot,gt;if(Y){let bt=ms[Y];Et=bt.vertexShader,q=bt.fragmentShader}else{Et=g.vertexShader,q=g.fragmentShader;let bt=a.getVertexShaderStage(g),Vt=a.getFragmentShaderStage(g);a.update(g,bt,Vt),ot=bt.id,gt=Vt.id}let p=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),_t=L.isInstancedMesh===!0,xt=L.isBatchedMesh===!0,lt=!!g.map,st=!!g.matcap,Nt=!!z,Gt=Nt&&z.isPMREMTexture===!0,_e=!!g.aoMap,jt=!!g.lightMap,Ne=!!g.bumpMap&&g.wireframe===!1,Tt=!!g.normalMap,Lt=!!g.displacementMap,qt=!!g.emissiveMap,Ot=!!g.metalnessMap,Ae=!!g.roughnessMap,re=g.anisotropy>0,k=g.clearcoat>0,De=g.diffuseRoughness>0,oe=g.dispersion>0,ue=g.retroreflectivity>0,pt=g.iridescence>0,ve=g.sheen>0,Ht=g.transmission>0,Jt=re&&!!g.anisotropyMap,I=k&&!!g.clearcoatMap,b=k&&!!g.clearcoatNormalMap,W=k&&!!g.clearcoatRoughnessMap,rt=De&&!!g.diffuseRoughnessMap,at=pt&&!!g.iridescenceMap,wt=pt&&!!g.iridescenceThicknessMap,vt=ve&&!!g.sheenColorMap,ft=ve&&!!g.sheenRoughnessMap,ct=!!g.specularMap,Rt=!!g.specularColorMap,Yt=!!g.specularIntensityMap,O=Ht&&!!g.transmissionMap,dt=Ht&&!!g.thicknessMap,Mt=!!g.gradientMap,Pt=!!g.alphaMap,B=g.alphaTest>0,Z=!!g.alphaHash,mt=!!g.extensions,$=hs;g.toneMapped&&(p===null||p.isXRRenderTarget===!0)&&($=i.toneMapping);let It=Gt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,At={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:Et,fragmentShader:q,defines:g.defines,customVertexShaderID:ot,customFragmentShaderID:gt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:xt,batchingColor:xt&&L._colorsTexture!==null,instancing:_t,instancingColor:_t&&L.instanceColor!==null,instancingMorph:_t&&L.morphTexture!==null,outputColorSpace:p===null?i.outputColorSpace:p.isXRRenderTarget===!0?p.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:lt,matcap:st,envMap:Nt,envMapMode:Nt&&z.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?It.length-1:null,envMapSize:Gt?It[0].width:null,aoMap:_e,lightMap:jt,bumpMap:Ne,normalMap:Tt,displacementMap:Lt,emissiveMap:qt,normalMapObjectSpace:Tt&&g.normalMapType===lp,normalMapTangentSpace:Tt&&g.normalMapType===kh,packedNormalMap:Tt&&g.normalMapType===kh&&Sy(g.normalMap.format),metalnessMap:Ot,roughnessMap:Ae,anisotropy:re,anisotropyMap:Jt,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:De,diffuseRoughnessMap:rt,dispersion:oe,retroreflection:ue,iridescence:pt,iridescenceMap:at,iridescenceThicknessMap:wt,sheen:ve,sheenColorMap:vt,sheenRoughnessMap:ft,specularMap:ct,specularColorMap:Rt,specularIntensityMap:Yt,transmission:Ht,transmissionMap:O,thicknessMap:dt,gradientMap:Mt,opaque:g.transparent===!1&&g.blending===bo&&g.alphaToCoverage===!1,alphaMap:Pt,alphaTest:B,alphaHash:Z,combine:g.combine,mapUv:lt&&x(g.map.channel),aoMapUv:_e&&x(g.aoMap.channel),lightMapUv:jt&&x(g.lightMap.channel),bumpMapUv:Ne&&x(g.bumpMap.channel),normalMapUv:Tt&&x(g.normalMap.channel),displacementMapUv:Lt&&x(g.displacementMap.channel),emissiveMapUv:qt&&x(g.emissiveMap.channel),metalnessMapUv:Ot&&x(g.metalnessMap.channel),roughnessMapUv:Ae&&x(g.roughnessMap.channel),anisotropyMapUv:Jt&&x(g.anisotropyMap.channel),clearcoatMapUv:I&&x(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&x(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&x(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&x(g.diffuseRoughnessMap.channel),iridescenceMapUv:at&&x(g.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&x(g.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(g.sheenColorMap.channel),sheenRoughnessMapUv:ft&&x(g.sheenRoughnessMap.channel),specularMapUv:ct&&x(g.specularMap.channel),specularColorMapUv:Rt&&x(g.specularColorMap.channel),specularIntensityMapUv:Yt&&x(g.specularIntensityMap.channel),transmissionMapUv:O&&x(g.transmissionMap.channel),thicknessMapUv:dt&&x(g.thicknessMap.channel),alphaMapUv:Pt&&x(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Tt||re),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(lt||Pt),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&Tt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:St,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ht,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:$,decodeVideoTexture:lt&&g.map.isVideoTexture===!0&&Oe.getTransfer(g.map.colorSpace)===Ze,decodeVideoTextureEmissive:qt&&g.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(g.emissiveMap.colorSpace)===Ze,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===us,flipSided:g.side===Yn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:mt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&g.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function v(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let M in g.defines)A.push(M),A.push(g.defines[M]);return g.isRawShaderMaterial===!1&&(h(A,g),u(A,g)),A.push(g.customProgramCacheKey),A.join()}function h(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapPMREM),g.push(A.envMapMaxLod),g.push(A.envMapSize),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.diffuseRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbeGrids),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function u(g,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function S(g){let A=d[g.type],M;if(A){let P=ms[A];M=Mp.clone(P.uniforms)}else M=g.uniforms;return M}function C(g,A){let M=f.get(A);return M!==void 0?++M.usedTimes:(M=new yy(i,A,g,s),c.push(M),f.set(A,M)),M}function E(g){if(--g.usedTimes===0){let A=c.indexOf(g);c[A]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function y(){a.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:S,acquireProgram:C,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:y}}function wy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ey(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let x=0;return d.isInstancedMesh&&(x+=2),d.isSkinnedMesh&&(x+=1),x}function a(d,x,_,v,h,u){let S=i[t];return S===void 0?(S={id:d.id,object:d,geometry:x,material:_,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:h,group:u},i[t]=S):(S.id=d.id,S.object=d,S.geometry=x,S.material=_,S.materialVariant=o(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=h,S.group=u),t++,S}function l(d,x,_,v,h,u,S){S.reversedDepth===!0&&(h=-h);let C=a(d,x,_,v,h,u);_.transmission>0?n.push(C):_.transparent===!0?s.push(C):e.push(C)}function c(d,x,_,v,h,u){let S=a(d,x,_,v,h,u);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function f(d,x){e.length>1&&e.sort(d||Ey),n.length>1&&n.sort(x||Hp),s.length>1&&s.sort(x||Hp)}function m(){for(let d=t,x=i.length;d<x;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:f}}function Ty(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Vp,i.set(n,[o])):s>=r.length?(o=new Vp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ay(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new Xe};break;case"SpotLight":e={position:new it,direction:new it,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":e={color:new Xe,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function Ry(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cy=0;function Py(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Iy(i){let t=new Ay,e=Ry(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new it,r=new We,o=new We;function a(c){let f=0,m=0,d=0,x=0,_=0,v=0,h=0,u=0,S=0,C=0,E=0,w=0,y=0,g=0,A=0,M=0;c.sort(Py);for(let L=0,D=c.length;L<D;L++){let N=c[L],U=N.color,V=N.intensity,tt=N.distance,z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===tr?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=U.r*V,m+=U.g*V,d+=U.b*V;else if(N.isSunLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,H=e.get(N);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[_]=H,n.sunShadowMap[_]=z;let et=G.getViewportCount();for(let ht=0;ht<et;ht++)n.sunShadowMatrix[v+ht]=G.getMatrix(ht),n.sunShadowCascade[v+ht]=G._cascadeData[ht];v+=et,_++}n.sun[x]=Y,x++}else if(N.isDirectionalLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,H=e.get(N);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.directionalShadow[h]=H,n.directionalShadowMap[h]=z,n.directionalShadowMatrix[h]=N.shadow.matrix,w++}n.directional[h]=Y,h++}else if(N.isSpotLight){let Y=t.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(U).multiplyScalar(V),Y.distance=tt,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[S]=Y;let G=N.shadow;if(N.map&&(n.spotLightMap[A]=N.map,A++,G.updateMatrices(N),N.castShadow&&M++),n.spotLightMatrix[S]=G.matrix,N.castShadow){let H=e.get(N);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.spotShadow[S]=H,n.spotShadowMap[S]=z,g++}S++}else if(N.isRectAreaLight){let Y=t.get(N);Y.color.copy(U).multiplyScalar(V),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[C]=Y,C++}else if(N.isPointLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){let G=N.shadow,H=e.get(N);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,n.pointShadow[u]=H,n.pointShadowMap[u]=z,n.pointShadowMatrix[u]=N.shadow.matrix,y++}n.point[u]=Y,u++}else if(N.isHemisphereLight){let Y=t.get(N);Y.skyColor.copy(N.color).multiplyScalar(V),Y.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[E]=Y,E++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=d;let P=n.hash;(P.sunLength!==x||P.directionalLength!==h||P.pointLength!==u||P.spotLength!==S||P.rectAreaLength!==C||P.hemiLength!==E||P.numSunShadows!==_||P.numDirectionalShadows!==w||P.numPointShadows!==y||P.numSpotShadows!==g||P.numSpotMaps!==A)&&(n.sun.length=x,n.directional.length=h,n.spot.length=S,n.rectArea.length=C,n.point.length=u,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,P.sunLength=x,P.directionalLength=h,P.pointLength=u,P.spotLength=S,P.rectAreaLength=C,P.hemiLength=E,P.numSunShadows=_,P.numDirectionalShadows=w,P.numPointShadows=y,P.numSpotShadows=g,P.numSpotMaps=A,n.version=Cy++)}function l(c,f){let m=0,d=0,x=0,_=0,v=0,h=0,u=f.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let E=c[S];if(E.isSunLight){let w=n.sun[m];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(u),m++}else if(E.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(u),d++}else if(E.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(u),w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(u),_++}else if(E.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(u),o.identity(),r.copy(E.matrixWorld),r.premultiply(u),o.extractRotation(r),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(E.isPointLight){let w=n.point[x];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(u),x++}else if(E.isHemisphereLight){let w=n.hemi[h];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(u),h++}}}return{setup:a,setupView:l,state:n}}function Gp(i){let t=new Iy(i),e=[],n=[],s=[];function r(m){f.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function l(){t.setup(e),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function c(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ly(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gp(i),t.set(s,[a])):r>=o.length?(a=new Gp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`,Uy=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],Fy=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],Wp=new We,Ta=new it,sd=new it;function Oy(i,t,e){let n=new Er,s=new ze,r=new ze,o=new dn,a=new Kl,l=new Ql,c={},f=e.maxTextureSize,m={[Qs]:Yn,[Yn]:Qs,[us]:us},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Ny,fragmentShader:Dy}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let _=new kn;_.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new te(_,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let u=this.type;this.render=function(y,g,A){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||y.length===0)return;this.type===Gf&&(xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ma);let M=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Tr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=u!==this.type;N&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=y.length;U<V;U++){let tt=y[U],z=tt.shadow;if(z===void 0){xe("WebGLShadowMap:",tt,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===So){if(tt.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new li(s.x,s.y,{format:tr,type:Yi,minFilter:bn,magFilter:bn,generateMipmaps:!1}),z.map.texture.name=tt.name+".shadowMap",z.map.depthTexture=new Ps(s.x,s.y,Mi),z.map.depthTexture.name=tt.name+".shadowMapDepth",z.map.depthTexture.format=os,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on}else tt.isPointLight?(z.map=new Ra(s.x),z.map.depthTexture=new aa(s.x,qi)):(z.map=new li(s.x,s.y),z.map.depthTexture=new Ps(s.x,s.y,qi)),z.map.depthTexture.name=tt.name+".shadowMap",z.map.depthTexture.format=os,this.type===ma?(z.map.depthTexture.compareFunction=G?Vh:Hh,z.map.depthTexture.minFilter=bn,z.map.depthTexture.magFilter=bn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let H=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();tt.isPointLight!==!0&&z.updateMatrices(tt,A);let et=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:A.layers;for(let ht=0;ht<H;ht++){let Et=z.getCamera(ht);if(tt.isPointLight){let q=z.camera,ot=z.matrix,gt=tt.distance||q.far;gt!==q.far&&(q.far=gt,q.updateProjectionMatrix()),Ta.setFromMatrixPosition(tt.matrixWorld),q.position.copy(Ta),sd.copy(q.position),sd.add(Uy[ht]),q.up.copy(Fy[ht]),q.lookAt(sd),q.updateMatrixWorld(),ot.makeTranslation(-Ta.x,-Ta.y,-Ta.z),Wp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Wp,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(z.map),i.clear());let q=z.getViewport(ht);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),D.viewport(o)}n=z.getFrustum(ht),E(g,A,Et,tt,et,this.type)}z.isPointLightShadow!==!0&&this.type===So&&S(z,A),z.needsUpdate=!1}u=this.type,h.needsUpdate=!1,i.setRenderTarget(M,P,L)};function S(y,g){let A=t.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,x.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),y.mapPass===null?y.mapPass=new li(s.x,s.y,{format:tr,type:Yi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,A,d,v,null),x.uniforms.shadow_pass.value=y.mapPass.texture,x.uniforms.resolution.value.set(y.map.width,y.map.height),x.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,A,x,v,null)}function C(y,g,A,M){let P=null,L=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)P=L;else if(P=A.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=P.uuid,N=g.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let V=U[N];V===void 0&&(V=P.clone(),U[N]=V,g.addEventListener("dispose",w)),P=V}if(P.visible=g.visible,P.wireframe=g.wireframe,M===So?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:m[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let D=i.properties.get(P);D.light=A}return P}function E(y,g,A,M,P,L){if(y.visible===!1)return;if(y.layers.test(P)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===So)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);let U=t.update(y),V=y.material;if(Array.isArray(V)){let tt=U.groups;for(let z=0,Y=tt.length;z<Y;z++){let G=tt[z],H=V[G.materialIndex];if(H&&H.visible){let et=C(y,H,M,L);y.onBeforeShadow(i,y,g,A,U,et,G),i.renderBufferDirect(A,null,U,et,y,G),y.onAfterShadow(i,y,g,A,U,et,G)}}}else if(V.visible){let tt=C(y,V,M,L);y.onBeforeShadow(i,y,g,A,U,tt,null),i.renderBufferDirect(A,null,U,tt,y,null),y.onAfterShadow(i,y,g,A,U,tt,null)}}let N=y.children;for(let U=0,V=N.length;U<V;U++)E(N[U],g,A,M,P,L)}function w(y){y.target.removeEventListener("dispose",w);for(let A in c){let M=c[A],P=y.target.uuid;P in M&&(M[P].dispose(),delete M[P])}}}function By(i,t){function e(){let O=!1,dt=new dn,Mt=null,Pt=new dn(0,0,0,0);return{setMask:function(B){Mt!==B&&!O&&(i.colorMask(B,B,B,B),Mt=B)},setLocked:function(B){O=B},setClear:function(B,Z,mt,$,It){It===!0&&(B*=$,Z*=$,mt*=$),dt.set(B,Z,mt,$),Pt.equals(dt)===!1&&(i.clearColor(B,Z,mt,$),Pt.copy(dt))},reset:function(){O=!1,Mt=null,Pt.set(-1,0,0,0)}}}function n(){let O=!1,dt=!1,Mt=null,Pt=null,B=null;return{setReversed:function(Z){if(dt!==Z){let mt=t.get("EXT_clip_control");Z?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),dt=Z;let $=B;B=null,this.setClear($)}},getReversed:function(){return dt},setTest:function(Z){Z?St(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(Z){Mt!==Z&&!O&&(i.depthMask(Z),Mt=Z)},setFunc:function(Z){if(dt&&(Z=vp[Z]),Pt!==Z){switch(Z){case Dl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Fl:i.depthFunc(i.LESS);break;case po:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case zl:i.depthFunc(i.GREATER);break;case kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=Z}},setLocked:function(Z){O=Z},setClear:function(Z){B!==Z&&(B=Z,dt&&(Z=1-Z),i.clearDepth(Z))},reset:function(){O=!1,Mt=null,Pt=null,B=null,dt=!1}}}function s(){let O=!1,dt=null,Mt=null,Pt=null,B=null,Z=null,mt=null,$=null,It=null;return{setTest:function(At){O||(At?St(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(At){dt!==At&&!O&&(i.stencilMask(At),dt=At)},setFunc:function(At,bt,Vt){(Mt!==At||Pt!==bt||B!==Vt)&&(i.stencilFunc(At,bt,Vt),Mt=At,Pt=bt,B=Vt)},setOp:function(At,bt,Vt){(Z!==At||mt!==bt||$!==Vt)&&(i.stencilOp(At,bt,Vt),Z=At,mt=bt,$=Vt)},setLocked:function(At){O=At},setClear:function(At){It!==At&&(i.clearStencil(At),It=At)},reset:function(){O=!1,dt=null,Mt=null,Pt=null,B=null,Z=null,mt=null,$=null,It=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,f={},m={},d={},x=new WeakMap,_=[],v=null,h=!1,u=null,S=null,C=null,E=null,w=null,y=null,g=null,A=new Xe(0,0,0),M=0,P=!1,L=null,D=null,N=null,U=null,V=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=Y>=2);let H=null,et={},ht=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),q=new dn().fromArray(ht),ot=new dn().fromArray(Et);function gt(O,dt,Mt,Pt){let B=new Uint8Array(4),Z=i.createTexture();i.bindTexture(O,Z),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<Mt;mt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,B):i.texImage2D(dt+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,B);return Z}let p={};p[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),p[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),p[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),p[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(i.DEPTH_TEST),o.setFunc(po),Tt(!1),Lt(_h),St(i.CULL_FACE),jt(Tr);function St(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function _t(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function xt(O,dt){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===dt&&d[i.READ_FRAMEBUFFER]===dt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,dt),d[i.DRAW_FRAMEBUFFER]=dt,d[i.READ_FRAMEBUFFER]=dt,!0):d[O]===dt?!1:(i.bindFramebuffer(O,dt),d[O]=dt,!0)}function lt(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function st(O,dt){let Mt=_,Pt=!1;if(O){Mt=x.get(dt),Mt===void 0&&(Mt=[],x.set(dt,Mt));let B=O.textures;if(Mt.length!==B.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,mt=B.length;Z<mt;Z++)Mt[Z]=i.COLOR_ATTACHMENT0+Z;Mt.length=B.length,Pt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(Mt)}function Nt(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let Gt={[Ar]:i.FUNC_ADD,[Wf]:i.FUNC_SUBTRACT,[Xf]:i.FUNC_REVERSE_SUBTRACT};Gt[qf]=i.MIN,Gt[Yf]=i.MAX;let _e={[ga]:i.ZERO,[fc]:i.ONE,[pc]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[jf]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[$f]:i.ONE_MINUS_SRC_COLOR,[bh]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[Jf]:i.ONE_MINUS_DST_ALPHA,[tp]:i.CONSTANT_COLOR,[ep]:i.ONE_MINUS_CONSTANT_COLOR,[np]:i.CONSTANT_ALPHA,[ip]:i.ONE_MINUS_CONSTANT_ALPHA};function jt(O,dt,Mt,Pt,B,Z,mt,$,It,At){if(O===Tr){h===!0&&(_t(i.BLEND),h=!1);return}if(h===!1&&(St(i.BLEND),h=!0),O!==dc){if(O!==u||At!==P){if((S!==Ar||w!==Ar)&&(i.blendEquation(i.FUNC_ADD),S=Ar,w=Ar),At)switch(O){case bo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vh:i.blendFunc(i.ONE,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:me("WebGLState: Invalid blending: ",O);break}else switch(O){case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yh:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",O);break}C=null,E=null,y=null,g=null,A.set(0,0,0),M=0,u=O,P=At}return}B=B||dt,Z=Z||Mt,mt=mt||Pt,(dt!==S||B!==w)&&(i.blendEquationSeparate(Gt[dt],Gt[B]),S=dt,w=B),(Mt!==C||Pt!==E||Z!==y||mt!==g)&&(i.blendFuncSeparate(_e[Mt],_e[Pt],_e[Z],_e[mt]),C=Mt,E=Pt,y=Z,g=mt),($.equals(A)===!1||It!==M)&&(i.blendColor($.r,$.g,$.b,It),A.copy($),M=It),u=O,P=!1}function Ne(O,dt){O.side===us?_t(i.CULL_FACE):St(i.CULL_FACE);let Mt=O.side===Yn;dt&&(Mt=!Mt),Tt(Mt),O.blending===bo&&O.transparent===!1?jt(Tr):jt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Pt=O.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ot(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}function Lt(O){O!==Hf?(St(i.CULL_FACE),O!==D&&(O===_h?i.cullFace(i.BACK):O===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),D=O}function qt(O){O!==N&&(z&&i.lineWidth(O),N=O)}function Ot(O,dt,Mt){O?(St(i.POLYGON_OFFSET_FILL),(U!==dt||V!==Mt)&&(U=dt,V=Mt,o.getReversed()&&(dt=-dt,Mt=-Mt),i.polygonOffset(dt,Mt))):_t(i.POLYGON_OFFSET_FILL)}function Ae(O){O?St(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function re(O){O===void 0&&(O=i.TEXTURE0+tt-1),H!==O&&(i.activeTexture(O),H=O)}function k(O,dt,Mt){Mt===void 0&&(H===null?Mt=i.TEXTURE0+tt-1:Mt=H);let Pt=et[Mt];Pt===void 0&&(Pt={type:void 0,texture:void 0},et[Mt]=Pt),(Pt.type!==O||Pt.texture!==dt)&&(H!==Mt&&(i.activeTexture(Mt),H=Mt),i.bindTexture(O,dt||p[O]),Pt.type=O,Pt.texture=dt)}function De(){let O=et[H];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(O){me("WebGLState:",O)}}function ue(){try{i.compressedTexImage3D(...arguments)}catch(O){me("WebGLState:",O)}}function pt(){try{i.texSubImage2D(...arguments)}catch(O){me("WebGLState:",O)}}function ve(){try{i.texSubImage3D(...arguments)}catch(O){me("WebGLState:",O)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(O){me("WebGLState:",O)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){me("WebGLState:",O)}}function I(){try{i.texStorage2D(...arguments)}catch(O){me("WebGLState:",O)}}function b(){try{i.texStorage3D(...arguments)}catch(O){me("WebGLState:",O)}}function W(){try{i.texImage2D(...arguments)}catch(O){me("WebGLState:",O)}}function rt(){try{i.texImage3D(...arguments)}catch(O){me("WebGLState:",O)}}function at(O){return m[O]!==void 0?m[O]:i.getParameter(O)}function wt(O,dt){m[O]!==dt&&(i.pixelStorei(O,dt),m[O]=dt)}function vt(O){q.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),q.copy(O))}function ft(O){ot.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ot.copy(O))}function ct(O,dt){let Mt=c.get(dt);Mt===void 0&&(Mt=new WeakMap,c.set(dt,Mt));let Pt=Mt.get(O);Pt===void 0&&(Pt=i.getUniformBlockIndex(dt,O.name),i.uniformBlockBinding(dt,Pt,Pt),Mt.set(O,Pt))}function Rt(O,dt,Mt){let B=c.get(dt).get(O);l[B]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,B,Mt),l[B]=Mt)}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},H=null,et={},d={},l={},x=new WeakMap,_=[],v=null,h=!1,u=null,S=null,C=null,E=null,w=null,y=null,g=null,A=new Xe(0,0,0),M=0,P=!1,L=null,D=null,N=null,U=null,V=null,q.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:_t,bindFramebuffer:xt,getBoundFramebuffer:lt,drawBuffers:st,useProgram:Nt,setBlending:jt,setMaterial:Ne,setFlipSided:Tt,setCullFace:Lt,setLineWidth:qt,setPolygonOffset:Ot,setScissorTest:Ae,activeTexture:re,bindTexture:k,unbindTexture:De,compressedTexImage2D:oe,compressedTexImage3D:ue,texImage2D:W,texImage3D:rt,pixelStorei:wt,getParameter:at,updateUBOMapping:ct,uniformBlockBinding:Rt,texStorage2D:I,texStorage3D:b,texSubImage2D:pt,texSubImage3D:ve,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Jt,scissor:vt,viewport:ft,reset:Yt}}function zy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,f=new WeakMap,m=new Set,d,x=new WeakMap,_=new Set,v=new FinalizationRegistry(I=>_.delete(I)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(I,b){return h?new OffscreenCanvas(I,b):mo("canvas")}function S(I,b,W){let rt=1,at=Jt(I);if((at.width>W||at.height>W)&&(rt=W/Math.max(at.width,at.height)),rt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let wt=Math.floor(rt*at.width),vt=Math.floor(rt*at.height);d===void 0&&(d=u(wt,vt));let ft=b?u(wt,vt):d;return ft.width=wt,ft.height=vt,ft.getContext("2d").drawImage(I,0,0,wt,vt),xe("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+wt+"x"+vt+")."),ft}else return"data"in I&&xe("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function C(I){return I.type===Mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function E(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,b,W,rt,at,wt=!1){if(I!==null){if(i[I]!==void 0)return i[I];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let vt;rt&&(vt=t.get("EXT_texture_norm16"),vt||xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=b;if(b===i.RED&&(W===i.FLOAT&&(ft=i.R32F),W===i.HALF_FLOAT&&(ft=i.R16F),W===i.UNSIGNED_BYTE&&(ft=i.R8),W===i.UNSIGNED_SHORT&&vt&&(ft=vt.R16_EXT),W===i.SHORT&&vt&&(ft=vt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ft=i.R8UI),W===i.UNSIGNED_SHORT&&(ft=i.R16UI),W===i.UNSIGNED_INT&&(ft=i.R32UI),W===i.BYTE&&(ft=i.R8I),W===i.SHORT&&(ft=i.R16I),W===i.INT&&(ft=i.R32I)),b===i.RG&&(W===i.FLOAT&&(ft=i.RG32F),W===i.HALF_FLOAT&&(ft=i.RG16F),W===i.UNSIGNED_BYTE&&(ft=i.RG8),W===i.UNSIGNED_SHORT&&vt&&(ft=vt.RG16_EXT),W===i.SHORT&&vt&&(ft=vt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ft=i.RG8UI),W===i.UNSIGNED_SHORT&&(ft=i.RG16UI),W===i.UNSIGNED_INT&&(ft=i.RG32UI),W===i.BYTE&&(ft=i.RG8I),W===i.SHORT&&(ft=i.RG16I),W===i.INT&&(ft=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),W===i.UNSIGNED_INT&&(ft=i.RGB32UI),W===i.BYTE&&(ft=i.RGB8I),W===i.SHORT&&(ft=i.RGB16I),W===i.INT&&(ft=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),W===i.UNSIGNED_INT&&(ft=i.RGBA32UI),W===i.BYTE&&(ft=i.RGBA8I),W===i.SHORT&&(ft=i.RGBA16I),W===i.INT&&(ft=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&vt&&(ft=vt.RGB16_EXT),W===i.SHORT&&vt&&(ft=vt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),b===i.RGBA){let ct=wt?jo:Oe.getTransfer(at);W===i.FLOAT&&(ft=i.RGBA32F),W===i.HALF_FLOAT&&(ft=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ft=ct===Ze?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&vt&&(ft=vt.RGBA16_EXT),W===i.SHORT&&vt&&(ft=vt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function g(I,b){let W;return I?b===null||b===qi||b===Rr?W=i.DEPTH24_STENCIL8:b===Mi?W=i.DEPTH32F_STENCIL8:b===wo&&(W=i.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qi||b===Rr?W=i.DEPTH_COMPONENT24:b===Mi?W=i.DEPTH_COMPONENT32F:b===wo&&(W=i.DEPTH_COMPONENT16),W}function A(I,b){return C(I)===!0||I.isFramebufferTexture&&I.minFilter!==on&&I.minFilter!==bn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function M(I){let b=new WeakRef(I);n.get(I).__ref=b,_.add(b),v.register(I,b,b)}function P(I){let b=n.get(I).__ref;b!==void 0&&(_.delete(b),v.unregister(b))}function L(I){N(I.target)}function D(I){U(I.target)}function N(I){I.removeEventListener("dispose",L),P(I),tt(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&m.delete(I)}function U(I){I.removeEventListener("dispose",D),P(I),Y(I)}function V(){for(let I of _){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?U(b):N(b))}_.clear(),m.clear()}function tt(I){let b=n.get(I);if(b.__webglInit===void 0)return;let W=I.source,rt=x.get(W);if(rt){let at=rt[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&z(I),Object.keys(rt).length===0&&x.delete(W)}n.remove(I)}function z(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let W=I.source,rt=x.get(W);delete rt[b.__cacheKey],o.memory.textures--}function Y(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&N(W),I.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(b.__webglFramebuffer[at]))for(let wt=0;wt<b.__webglFramebuffer[at].length;wt++)i.deleteFramebuffer(b.__webglFramebuffer[at][wt]);else i.deleteFramebuffer(b.__webglFramebuffer[at]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[at])}else{if(Array.isArray(b.__webglFramebuffer))for(let at=0;at<b.__webglFramebuffer.length;at++)i.deleteFramebuffer(b.__webglFramebuffer[at]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let at=0;at<b.__webglColorRenderbuffer.length;at++)b.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[at]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let rt=I.textures;for(let at=0,wt=rt.length;at<wt;at++){let vt=n.get(rt[at]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(rt[at])}n.remove(I)}let G=0;function H(){G=0}function et(){return G}function ht(I){G=I}function Et(){let I=G;return I>=s.maxTextures&&xe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,I}function q(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function ot(I,b){let W=n.get(I);if(I.isVideoTexture&&ve(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let rt=I.image;if(rt===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)xe("WebGLRenderer: Texture marked for update but image is incomplete");else{jt(W,I,b);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function gt(I,b){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){jt(W,I,b);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function p(I,b){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){jt(W,I,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function St(I,b){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Ne(W,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let _t={[Ys]:i.REPEAT,[ss]:i.CLAMP_TO_EDGE,[Hl]:i.MIRRORED_REPEAT},xt={[on]:i.NEAREST,[mc]:i.NEAREST_MIPMAP_NEAREST,[Nh]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[op]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},lt={[up]:i.NEVER,[Gh]:i.ALWAYS,[hp]:i.LESS,[Hh]:i.LEQUAL,[dp]:i.EQUAL,[Vh]:i.GEQUAL,[fp]:i.GREATER,[pp]:i.NOTEQUAL};function st(I,b){let W=b.magFilter,rt=b.minFilter;if(b.type===Mi&&b.format!==os&&b.format!==fs&&t.has("OES_texture_float_linear")===!1&&((W!==on||rt!==on&&rt!==mc)&&rs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=on,rt=rt!==on&&rt!==bn&&b.mipmaps.length>0?mc:on),i.texParameteri(I,i.TEXTURE_WRAP_S,_t[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,_t[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,_t[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,xt[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,xt[rt]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===on||b.minFilter!==Nh&&b.minFilter!==ds||b.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Nt(I,b){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",L),M(b));let rt=b.source,at=x.get(rt);at===void 0&&(at={},x.set(rt,at));let wt=q(b);if(wt!==I.__cacheKey){at[wt]===void 0&&(at[wt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),at[wt].usedTimes++;let vt=at[I.__cacheKey];vt!==void 0&&(at[I.__cacheKey].usedTimes--,vt.usedTimes===0&&z(b)),I.__cacheKey=wt,I.__webglTexture=at[wt].texture}return W}function Gt(I,b,W){return Math.floor(Math.floor(I/W)/b)}function _e(I,b,W,rt){let wt=I.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,rt,b.data);else{wt.sort((Yt,O)=>Yt.start-O.start);let vt=0;for(let Yt=1;Yt<wt.length;Yt++){let O=wt[vt],dt=wt[Yt],Mt=O.start+O.count,Pt=Gt(dt.start,b.width,4),B=Gt(O.start,b.width,4);dt.start<=Mt+1&&Pt===B&&Gt(dt.start+dt.count-1,b.width,4)===Pt?O.count=Math.max(O.count,dt.start+dt.count-O.start):(++vt,wt[vt]=dt)}wt.length=vt+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Yt=0,O=wt.length;Yt<O;Yt++){let dt=wt[Yt],Mt=Math.floor(dt.start/4),Pt=Math.ceil(dt.count/4),B=Mt%b.width,Z=Math.floor(Mt/b.width),mt=Pt,$=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,B),e.pixelStorei(i.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(i.TEXTURE_2D,0,B,Z,mt,$,W,rt,b.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function jt(I,b,W){let rt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(rt=i.TEXTURE_3D);let at=Nt(I,b),wt=b.source;e.bindTexture(rt,I.__webglTexture,i.TEXTURE0+W);let vt=n.get(wt);if(wt.version!==vt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let $=Oe.getPrimaries(Oe.workingColorSpace),It=b.colorSpace===Ls?null:Oe.getPrimaries(b.colorSpace),At=b.colorSpace===Ls||$===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ct=S(b.image,!1,s.maxTextureSize);ct=Ht(b,ct);let Rt=r.convert(b.format,b.colorSpace),Yt=r.convert(b.type),O=y(b.internalFormat,Rt,Yt,b.normalized,b.colorSpace,b.isVideoTexture);st(rt,b);let dt,Mt=b.mipmaps,Pt=b.isVideoTexture!==!0,B=vt.__version===void 0||at===!0,Z=wt.dataReady,mt=A(b,ct);if(b.isDepthTexture)O=g(b.format===fs,b.type),B&&(Pt?e.texStorage2D(i.TEXTURE_2D,1,O,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,O,ct.width,ct.height,0,Rt,Yt,null));else if(b.isDataTexture)if(Mt.length>0){Pt&&B&&e.texStorage2D(i.TEXTURE_2D,mt,O,Mt[0].width,Mt[0].height);for(let $=0,It=Mt.length;$<It;$++)dt=Mt[$],Pt?Z&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,dt.width,dt.height,Rt,Yt,dt.data):e.texImage2D(i.TEXTURE_2D,$,O,dt.width,dt.height,0,Rt,Yt,dt.data);b.generateMipmaps=!1}else Pt?(B&&e.texStorage2D(i.TEXTURE_2D,mt,O,ct.width,ct.height),Z&&_e(b,ct,Rt,Yt)):e.texImage2D(i.TEXTURE_2D,0,O,ct.width,ct.height,0,Rt,Yt,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Pt&&B&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,O,Mt[0].width,Mt[0].height,ct.depth);for(let $=0,It=Mt.length;$<It;$++)if(dt=Mt[$],b.format!==ci)if(Rt!==null)if(Pt){if(Z)if(b.layerUpdates.size>0){let At=Kh(dt.width,dt.height,b.format,b.type);for(let bt of b.layerUpdates){let Vt=dt.data.subarray(bt*At/dt.data.BYTES_PER_ELEMENT,(bt+1)*At/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,bt,dt.width,dt.height,1,Rt,Vt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,dt.width,dt.height,ct.depth,Rt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,O,dt.width,dt.height,ct.depth,0,dt.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?Z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,dt.width,dt.height,ct.depth,Rt,Yt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,O,dt.width,dt.height,ct.depth,0,Rt,Yt,dt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Pt&&B&&e.texStorage2D(i.TEXTURE_2D,mt,O,Mt[0].width,Mt[0].height);for(let $=0,It=Mt.length;$<It;$++)dt=Mt[$],b.format!==ci?Rt!==null?Pt?Z&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,dt.width,dt.height,Rt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,O,dt.width,dt.height,0,dt.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?Z&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,dt.width,dt.height,Rt,Yt,dt.data):e.texImage2D(i.TEXTURE_2D,$,O,dt.width,dt.height,0,Rt,Yt,dt.data)}else if(b.isDataArrayTexture)if(Pt){if(B&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,O,ct.width,ct.height,ct.depth),Z)if(b.layerUpdates.size>0){let $=Kh(ct.width,ct.height,b.format,b.type);for(let It of b.layerUpdates){let At=ct.data.subarray(It*$/ct.data.BYTES_PER_ELEMENT,(It+1)*$/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,ct.width,ct.height,1,Rt,Yt,At)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Rt,Yt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,ct.width,ct.height,ct.depth,0,Rt,Yt,ct.data);else if(b.isData3DTexture)Pt?(B&&e.texStorage3D(i.TEXTURE_3D,mt,O,ct.width,ct.height,ct.depth),Z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Rt,Yt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,O,ct.width,ct.height,ct.depth,0,Rt,Yt,ct.data);else if(b.isFramebufferTexture){if(B)if(Pt)e.texStorage2D(i.TEXTURE_2D,mt,O,ct.width,ct.height);else{let $=ct.width,It=ct.height;for(let At=0;At<mt;At++)e.texImage2D(i.TEXTURE_2D,At,O,$,It,0,Rt,Yt,null),$>>=1,It>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let $=i.canvas;if($.getAttribute("content")!=="drawable"&&$.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==$){$.appendChild(ct),m.add(b),$.onpaint=Vt=>{let Q=Vt.changedElements;for(let ie of m)Q.includes(ie.image)&&(ie.needsUpdate=!0)},$.requestPaint();return}let It;try{It=$.getElementImageDefaultSize(ct)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;$.requestPaint();return}let At=Math.ceil(It.width),bt=Math.ceil(It.height);if(At===0||bt===0)return;(B||I.__width!==At||I.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=At,I.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:At,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(Pt&&B){let $=Jt(Mt[0]);e.texStorage2D(i.TEXTURE_2D,mt,O,$.width,$.height)}for(let $=0,It=Mt.length;$<It;$++)dt=Mt[$],Pt?Z&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Rt,Yt,dt):e.texImage2D(i.TEXTURE_2D,$,O,Rt,Yt,dt);b.generateMipmaps=!1}else if(Pt){if(B){let $=Jt(ct);e.texStorage2D(i.TEXTURE_2D,mt,O,$.width,$.height)}Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Yt,ct)}else e.texImage2D(i.TEXTURE_2D,0,O,Rt,Yt,ct);C(b)&&b.mipmapsAutoUpdate===!0&&E(rt),vt.__version=wt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Ne(I,b,W){if(b.image.length!==6)return;let rt=Nt(I,b),at=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let wt=n.get(at);if(at.version!==wt.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);let vt=Oe.getPrimaries(Oe.workingColorSpace),ft=b.colorSpace===Ls?null:Oe.getPrimaries(b.colorSpace),ct=b.colorSpace===Ls||vt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Rt=b.isCompressedTexture||b.image[0].isCompressedTexture,Yt=b.image[0]&&b.image[0].isDataTexture,O=[];for(let bt=0;bt<6;bt++)!Rt&&!Yt?O[bt]=S(b.image[bt],!0,s.maxCubemapSize):O[bt]=Yt?b.image[bt].image:b.image[bt],O[bt]=Ht(b,O[bt]);let dt=O[0],Mt=r.convert(b.format,b.colorSpace),Pt=r.convert(b.type),B=y(b.internalFormat,Mt,Pt,b.normalized,b.colorSpace),Z=b.isVideoTexture!==!0,mt=wt.__version===void 0||rt===!0,$=at.dataReady,It=A(b,dt);st(i.TEXTURE_CUBE_MAP,b);let At;if(b.isDepthTexture){if(B=g(b.format===fs,b.type),mt)if(Z)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,B,dt.width,dt.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,B,dt.width,dt.height,0,Mt,Pt,null)}else if(Rt){Z&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,B,dt.width,dt.height);for(let bt=0;bt<6;bt++){At=O[bt].mipmaps;for(let Vt=0;Vt<At.length;Vt++){let Q=At[Vt];b.format!==ci?Mt!==null?Z?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Vt,0,0,Q.width,Q.height,Mt,Q.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Vt,B,Q.width,Q.height,0,Q.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Vt,0,0,Q.width,Q.height,Mt,Pt,Q.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Vt,B,Q.width,Q.height,0,Mt,Pt,Q.data)}}}else{if(At=b.mipmaps,Z&&mt){At.length>0&&It++;let bt=Jt(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,B,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Yt){Z?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,O[bt].width,O[bt].height,Mt,Pt,O[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,B,O[bt].width,O[bt].height,0,Mt,Pt,O[bt].data);for(let Vt=0;Vt<At.length;Vt++){let ie=At[Vt].image[bt].image;Z?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Vt+1,0,0,ie.width,ie.height,Mt,Pt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Vt+1,B,ie.width,ie.height,0,Mt,Pt,ie.data)}}else{Z?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Mt,Pt,O[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,B,Mt,Pt,O[bt]);for(let Vt=0;Vt<At.length;Vt++){let Q=At[Vt];Z?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Vt+1,0,0,Mt,Pt,Q.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Vt+1,B,Mt,Pt,Q.image[bt])}}}C(b)&&b.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),wt.__version=at.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Tt(I,b,W,rt,at,wt){let vt=r.convert(W.format,W.colorSpace),ft=r.convert(W.type),ct=y(W.internalFormat,vt,ft,W.normalized,W.colorSpace),Rt=n.get(b),Yt=n.get(W);if(Yt.__renderTarget=b,!Rt.__hasExternalTextures){let O=Math.max(1,b.width>>wt),dt=Math.max(1,b.height>>wt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,wt,ct,O,dt,b.depth,0,vt,ft,null):e.texImage2D(at,wt,ct,O,dt,0,vt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,at,Yt.__webglTexture,0,ue(b)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,at,Yt.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(I,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let rt=b.depthTexture,at=rt&&rt.isDepthTexture?rt.type:null,wt=g(b.stencilBuffer,at),vt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(b),wt,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(b),wt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,wt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,I)}else{let rt=b.textures;for(let at=0;at<rt.length;at++){let wt=rt[at],vt=r.convert(wt.format,wt.colorSpace),ft=r.convert(wt.type),ct=y(wt.internalFormat,vt,ft,wt.normalized,wt.colorSpace);pt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(b),ct,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(b),ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ct,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(I,b,W){let rt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(b.depthTexture);at.__renderTarget=b;let wt=rt?b.depthTexture.image[0]:b.depthTexture.image;(!at.__webglTexture||wt.width!==b.width||wt.height!==b.height)&&(wt.width=b.width,wt.height=b.height,b.depthTexture.needsUpdate=!0),rt?St(b.depthTexture,0):ot(b.depthTexture,0);let vt=at.__webglTexture,ft=ue(b),ct=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Rt=b.depthTexture.format===fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===os)pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ct,vt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ct,vt,0);else if(b.depthTexture.format===fs)pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ct,vt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ct,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(I){let b=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let rt=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),rt){let at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,rt.removeEventListener("dispose",at)};rt.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=rt}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let rt=0;rt<6;rt++)qt(b.__webglFramebuffer[rt],I,rt);else I.texture.mipmaps.length>0?qt(b.__webglFramebuffer[0],I,0):qt(b.__webglFramebuffer,I,0);else if(W){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]===void 0)b.__webglDepthbuffer[rt]=i.createRenderbuffer(),Lt(b.__webglDepthbuffer[rt],I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,wt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Lt(b.__webglDepthbuffer,I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(I,b,W){let rt=n.get(I);b!==void 0&&Tt(rt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ot(I)}function re(I){let b=I.texture,W=n.get(I),rt=n.get(b);I.addEventListener("dispose",D),M(I);let at=I.textures,wt=I.isWebGLCubeRenderTarget===!0,vt=at.length>1;if(vt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=b.version,o.memory.textures++),wt){W.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(b.mipmaps.length>0){W.__webglFramebuffer[ft]=[];for(let ct=0;ct<b.mipmaps.length;ct++)W.__webglFramebuffer[ft][ct]=i.createFramebuffer()}else W.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let ft=0;ft<b.mipmaps.length;ft++)W.__webglFramebuffer[ft]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(vt)for(let ft=0,ct=at.length;ft<ct;ft++){let Rt=n.get(at[ft]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&pt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ft=0;ft<at.length;ft++){let ct=at[ft];W.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ft]);let Rt=r.convert(ct.format,ct.colorSpace),Yt=r.convert(ct.type),O=y(ct.internalFormat,Rt,Yt,ct.normalized,ct.colorSpace,I.isXRRenderTarget===!0),dt=ue(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,O,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,W.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),st(i.TEXTURE_CUBE_MAP,b);for(let ft=0;ft<6;ft++)if(b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)Tt(W.__webglFramebuffer[ft][ct],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ct);else Tt(W.__webglFramebuffer[ft],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);C(b)?E(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let ft=0,ct=at.length;ft<ct;ft++){let Rt=at[ft],Yt=n.get(Rt),O=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Yt.__webglTexture),st(O,Rt),Tt(W.__webglFramebuffer,I,Rt,i.COLOR_ATTACHMENT0+ft,O,0),C(Rt)&&E(O)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,rt.__webglTexture),st(ft,b),b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)Tt(W.__webglFramebuffer[ct],I,b,i.COLOR_ATTACHMENT0,ft,ct);else Tt(W.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,ft,0);C(b)?E(ft):b.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Ot(I)}function k(I){let b=I.textures;for(let W=0,rt=b.length;W<rt;W++){let at=b[W];if(C(at)&&at.mipmapsAutoUpdate===!0){let wt=w(I),vt=n.get(at).__webglTexture;e.bindTexture(wt,vt),E(wt),e.unbindTexture()}}}let De=[];function oe(I){if(I.samples>0){if(pt(I)===!1){let b=I.textures,W=I.width,rt=I.height,at=i.COLOR_BUFFER_BIT,wt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(I),ft=b.length>1;if(ft)for(let Rt=0;Rt<b.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Rt=0;Rt<b.length;Rt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Rt]);let Yt=n.get(b[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,W,rt,0,0,W,rt,at,i.NEAREST),l===!0&&(De.length=0,De.push(i.COLOR_ATTACHMENT0+Rt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&De.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Rt=0;Rt<b.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Rt]);let Yt=n.get(b[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ue(I){return Math.min(s.maxSamples,I.samples)}function pt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ve(I){let b=o.render.frame;f.get(I)!==b&&(f.set(I,b),I.update())}function Ht(I,b){let W=I.colorSpace,rt=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Mr&&W!==Ls&&(Oe.getTransfer(W)===Ze?(rt!==ci||at!==yi)&&xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",W)),b}function Jt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=H,this.getTextureUnits=et,this.setTextureUnits=ht,this.setTexture2D=ot,this.setTexture2DArray=gt,this.setTexture3D=p,this.setTextureCube=St,this.rebindTextures=Ae,this.setupRenderTarget=re,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=pt,this.dispose=V}function ky(i,t){function e(n,s=Ls){let r,o=Oe.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===wo)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===Yi)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===zh)return i.RGB;if(n===ci)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===vc)return i.RED;if(n===yc)return i.RED_INTEGER;if(n===tr)return i.RG;if(n===Mc)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===va||n===ya||n===Ma||n===Sa)if(o===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===wc||n===Ec||n===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===ba||n===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ac||n===Rc)return o===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pc)return r.COMPRESSED_R11_EAC;if(n===Ic)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===Lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nc||n===Dc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yc||n===$c||n===Zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yc)return o===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===Kc||n===wa||n===Qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vy=`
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

}`,dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new la(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:Hy,fragmentShader:Vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fd=class extends as{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,m=null,d=null,x=null,_=null,v=typeof XRWebGLBinding<"u",h=new dd,u={},S=e.getContextAttributes(),C=null,E=null,w=[],y=[],g=new ze,A=null,M=null,P=new qn;P.viewport=new dn;let L=new qn;L.viewport=new dn;let D=[P,L],N=new uc,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ot=w[q];return ot===void 0&&(ot=new _o,w[q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(q){let ot=w[q];return ot===void 0&&(ot=new _o,w[q]=ot),ot.getGripSpace()},this.getHand=function(q){let ot=w[q];return ot===void 0&&(ot=new _o,w[q]=ot),ot.getHandSpace()};function tt(q){let ot=y.indexOf(q.inputSource);if(ot===-1)return;let gt=w[ot];gt!==void 0&&(gt.update(q.inputSource,q.frame,c||o),gt.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<w.length;q++){let ot=y[q];ot!==null&&(y[q]=null,w[q].disconnect(ot))}U=null,V=null,h.reset();for(let q in u)delete u[q];if(t.setRenderTarget(C),x=null,d=null,m=null,s=null,E=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(g.width,g.height,!1),M!==null){let q=M.camera;q.fov=M.fov,q.zoom=M.zoom,q.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:x},this.getBinding=function(){return m===null&&v&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),S.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,p=null,St=null;S.depth&&(St=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=S.stencil?fs:os,p=S.stencil?Rr:qi);let _t={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new li(d.textureWidth,d.textureHeight,{format:ci,type:yi,depthTexture:new Ps(d.textureWidth,d.textureHeight,p,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),E=new li(x.framebufferWidth,x.framebufferHeight,{format:ci,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function Y(q){for(let ot=0;ot<q.removed.length;ot++){let gt=q.removed[ot],p=y.indexOf(gt);p>=0&&(y[p]=null,w[p].disconnect(gt))}for(let ot=0;ot<q.added.length;ot++){let gt=q.added[ot],p=y.indexOf(gt);if(p===-1){for(let _t=0;_t<w.length;_t++)if(_t>=y.length){y.push(gt),p=_t;break}else if(y[_t]===null){y[_t]=gt,p=_t;break}if(p===-1)break}let St=w[p];St&&St.connect(gt)}}function G(q,ot){ot===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ot.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ot=q.near,gt=q.far;h.texture!==null&&(h.depthNear>0&&(ot=h.depthNear),h.depthFar>0&&(gt=h.depthFar)),N.near=L.near=P.near=ot,N.far=L.far=P.far=gt,(U!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,V=N.far),N.layers.mask=q.layers.mask|6,P.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let p=q.parent,St=N.cameras;G(N,p);for(let _t=0;_t<St.length;_t++)G(St[_t],p);N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),M===null&&q.isPerspectiveCamera&&(M={camera:q,fov:q.fov,zoom:q.zoom}),H(q,N,p)};function H(q,ot,gt){gt===null?q.matrix.copy(ot.matrixWorld):(q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(ot.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ot.projectionMatrix),q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Gl*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&x===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=q)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(N)},this.getCameraTexture=function(q){return u[q]};let et=null;function ht(q,ot){if(f=ot.getViewerPose(c||o),_=ot,f!==null){let gt=f.views;x!==null&&(t.setRenderTargetFramebuffer(E,x.framebuffer),t.setRenderTarget(E));let p=!1;gt.length!==N.cameras.length&&(N.cameras.length=0,p=!0);for(let lt=0;lt<gt.length;lt++){let st=gt[lt],Nt=null;if(x!==null)Nt=x.getViewport(st);else{let _e=m.getViewSubImage(d,st);Nt=_e.viewport,lt===0&&(t.setRenderTargetTextures(E,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(E))}let Gt=D[lt];Gt===void 0&&(Gt=new qn,Gt.layers.enable(lt),Gt.viewport=new dn,D[lt]=Gt),Gt.matrix.fromArray(st.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(st.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),lt===0&&(N.matrix.copy(Gt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),p===!0&&N.cameras.push(Gt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){m=n.getBinding();let lt=m.getDepthInformation(gt[0]);lt&&lt.isValid&&lt.texture&&h.init(lt,s.renderState)}if(St&&St.includes("camera-access")&&v){t.state.unbindTexture(),m=n.getBinding();for(let lt=0;lt<gt.length;lt++){let st=gt[lt].camera;if(st){let Nt=u[st];Nt||(Nt=new la,u[st]=Nt);let Gt=m.getCameraImage(st);Nt.sourceTexture=Gt}}}}for(let gt=0;gt<w.length;gt++){let p=y[gt],St=w[gt];p!==null&&St!==void 0&&St.update(p,ot,c||o)}et&&et(q,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),_=null}let Et=new Xp;Et.setAnimationLoop(ht),this.setAnimationLoop=function(q){et=q},this.dispose=function(){}}},Gy=new We,em=new ye;em.set(-1,0,0,0,1,0,0,0,1);function Wy(i,t){function e(h,u){h.matrixAutoUpdate===!0&&h.updateMatrix(),u.value.copy(h.matrix)}function n(h,u){u.color.getRGB(h.fogColor.value,$h(i)),u.isFog?(h.fogNear.value=u.near,h.fogFar.value=u.far):u.isFogExp2&&(h.fogDensity.value=u.density)}function s(h,u,S,C,E){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(h,u):u.isMeshLambertMaterial?(r(h,u),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(h,u),m(h,u)):u.isMeshPhongMaterial?(r(h,u),f(h,u),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(h,u),d(h,u),u.isMeshPhysicalMaterial&&x(h,u,E)):u.isMeshMatcapMaterial?(r(h,u),_(h,u)):u.isMeshDepthMaterial?r(h,u):u.isMeshDistanceMaterial?(r(h,u),v(h,u)):u.isMeshNormalMaterial?r(h,u):u.isLineBasicMaterial?(o(h,u),u.isLineDashedMaterial&&a(h,u)):u.isPointsMaterial?l(h,u,S,C):u.isSpriteMaterial?c(h,u):u.isShadowMaterial?(h.color.value.copy(u.color),h.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(h,u){h.opacity.value=u.opacity,u.color&&h.diffuse.value.copy(u.color),u.emissive&&h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(h.map.value=u.map,e(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.bumpMap&&(h.bumpMap.value=u.bumpMap,e(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===Yn&&(h.bumpScale.value*=-1)),u.normalMap&&(h.normalMap.value=u.normalMap,e(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===Yn&&h.normalScale.value.negate()),u.displacementMap&&(h.displacementMap.value=u.displacementMap,e(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias),u.emissiveMap&&(h.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,h.emissiveMapTransform)),u.specularMap&&(h.specularMap.value=u.specularMap,e(u.specularMap,h.specularMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest);let S=t.get(u),C=S.envMap,E=S.envMapRotation;C&&(h.envMap.value=C,h.envMapRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(em),h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio),u.lightMap&&(h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,h.lightMapTransform)),u.aoMap&&(h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,h.aoMapTransform))}function o(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,e(u.map,h.mapTransform))}function a(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function l(h,u,S,C){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*S,h.scale.value=C*.5,u.map&&(h.map.value=u.map,e(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function c(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,e(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function f(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)}function m(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)}function d(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)}function x(h,u,S){h.ior.value=u.ior,u.diffuseRoughness>0&&(h.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Yn&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.retroreflectivity>0&&(h.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=S.texture,h.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,h.specularIntensityMapTransform))}function _(h,u){u.matcap&&(h.matcap.value=u.matcap)}function v(h,u){let S=t.get(u).light;h.referencePosition.value.setFromMatrixPosition(S.matrixWorld),h.nearDistance.value=S.shadow.camera.near,h.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xy(i,t,e,n){let s={},r={};function o(S,C){let E=C.program;n.uniformBlockBinding(S,E,s[S.id])}function a(S,C){let E=s[S.id];E===void 0&&(_(S),E=l(S),s[S.id]=E,S.addEventListener("dispose",h));let w=C.program;n.updateUBOMapping(S,w);let y=t.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){let C=i.createBuffer(),E=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(S){let C=s[S.id],E=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let y=0,g=E.length;y<g;y++){let A=E[y];if(Array.isArray(A))for(let M=0,P=A.length;M<P;M++)f(A[M],y,M,w);else f(A,y,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,C,E,w){if(d(S,C,E,w)===!0){let y=S.__offset,g=S.value;if(Array.isArray(g)){let A=0;for(let M=0;M<g.length;M++){let P=g[M],L=v(P,!0);m(P,S.__data,A),A+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else m(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,S.__data)}}function m(S,C,E){typeof S=="number"||typeof S=="boolean"?C[E]=S:S.isMatrix3?(C[E]=S.elements[0],C[E+1]=S.elements[1],C[E+2]=S.elements[2],C[E+3]=0,C[E+4]=S.elements[3],C[E+5]=S.elements[4],C[E+6]=S.elements[5],C[E+7]=0,C[E+8]=S.elements[6],C[E+9]=S.elements[7],C[E+10]=S.elements[8],C[E+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-E),E):S.toArray(C,E)}function d(S,C,E,w){let y=S.value,g=C+"_"+E;if(Array.isArray(y)){w[g]===void 0&&(w[g]=[]);let A=w[g],M=!1;for(let P=0;P<y.length;P++)x(y[P],A,P)===!0&&(M=!0);return M}return x(y,w,g)}function x(S,C,E){if(C[E]===void 0)return typeof S=="number"||typeof S=="boolean"?C[E]=S:ArrayBuffer.isView(S)?C[E]=S.slice():C[E]=S.clone(),!0;{let w=C[E];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return C[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function _(S){let C=S.uniforms,E=0,w=16;for(let g=0,A=C.length;g<A;g++){let M=Array.isArray(C[g])?C[g]:[C[g]];for(let P=0,L=M.length;P<L;P++){let D=M[P],N=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(C[g])||Array.isArray(D.value),V=E;for(let z=0,Y=N.length;z<Y;z++){let G=N[z],H=v(G,U),et=E%w,ht=et%H.boundary,Et=et+ht;E+=ht,Et!==0&&w-Et<H.storage&&(E+=w-Et),z===0&&(V=E),E+=H.storage}let tt=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new tt((E-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}let y=E%w;return y>0&&(E+=w-y),S.__size=E,S.__cache={},this}function v(S,C){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):xe("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function h(S){let C=S.target;C.removeEventListener("dispose",h),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function u(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:u}}var qy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function Yy(){return ps===null&&(ps=new Wi(qy,16,16,tr,Yi),ps.name="DFG_LUT",ps.minFilter=bn,ps.magFilter=bn,ps.wrapS=ss,ps.wrapT=ss,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var ru=class{constructor(t={}){let{canvas:e=gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:x=yi}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let v=x,h=new Set([Sc,Mc,yc]),u=new Set([yi,qi,wo,Rr,xc,_c]),S=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,g=[],A=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,D=null,N=null,U=null,V=null;this._outputColorSpace=_i;let tt=0,z=0,Y=null,G=-1,H=null,et=new dn,ht=new dn,Et=null,q=new Xe(0),ot=0,gt=e.width,p=e.height,St=1,_t=null,xt=null,lt=new dn(0,0,gt,p),st=new dn(0,0,gt,p),Nt=!1,Gt=new Er,_e=new Zl,jt=!1,Ne=!1,Tt=new We,Lt=new it,qt=new dn,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function re(){return Y===null?St:1}let k=n;function De(R,F){return e.getContext(R,F)}let oe,ue,pt,ve,Ht,Jt,I,b,W,rt,at,wt,vt,ft,ct,Rt,Yt,O,dt,Mt,Pt,B,Z;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",bt,!1),k===null){let F="webgl2";if(k=De(F,R),k===null)throw De(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(R){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),me("WebGLRenderer: "+R.message),R}function mt(){oe=new sv(k),oe.init(),Pt=new ky(k,oe),ue=new Y_(k,oe,t,Pt),pt=new By(k,oe),ue.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),N=k.createFramebuffer(),U=k.createFramebuffer(),V=k.createFramebuffer(),ve=new av(k),Ht=new wy,Jt=new zy(k,oe,pt,Ht,ue,Pt,ve),I=new iv(P),b=new og(k),B=new X_(k,b),W=new rv(k,b,ve,B),rt=new cv(k,W,b,B,ve),O=new lv(k,ue,Jt),ct=new $_(Ht),at=new by(P,I,oe,ue,B,ct),wt=new Wy(P,Ht),vt=new Ty,ft=new Ly(oe),Yt=new W_(P,I,pt,rt,_,l),Rt=new Oy(P,rt,ue),Z=new Xy(k,ve,ue,pt),dt=new q_(k,oe,ve),Mt=new ov(k,oe,ve),ve.programs=at.programs,P.capabilities=ue,P.extensions=oe,P.properties=Ht,P.renderLists=vt,P.shadowMap=Rt,P.state=pt,P.info=ve}v!==yi&&(M=new hv(v,e.width,e.height,a,s,r));let $=new fd(P,k);this.xr=$,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=oe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=oe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(R){R===void 0||R===St||(St=R,this.setSize(gt,p,!1))},this.getSize=function(R){return R.set(gt,p)},this.setSize=function(R,F,K=!0){if($.isPresenting){xe("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=R,p=F,e.width=Math.floor(R*St),e.height=Math.floor(F*St),K===!0&&(e.style.width=R+"px",e.style.height=F+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(gt*St,p*St).floor()},this.setDrawingBufferSize=function(R,F,K){gt=R,p=F,St=K,e.width=Math.floor(R*K),e.height=Math.floor(F*K),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,F)},this.setEffects=function(R){if(v===yi){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let F=0;F<R.length;F++)if(R[F].isOutputPass===!0){xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(et)},this.getViewport=function(R){return R.copy(lt)},this.setViewport=function(R,F,K,J){R.isVector4?lt.set(R.x,R.y,R.z,R.w):lt.set(R,F,K,J),pt.viewport(et.copy(lt).multiplyScalar(re()).round())},this.getScissor=function(R){return R.copy(st)},this.setScissor=function(R,F,K,J){R.isVector4?st.set(R.x,R.y,R.z,R.w):st.set(R,F,K,J),pt.scissor(ht.copy(st).multiplyScalar(re()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(R){pt.setScissorTest(Nt=R)},this.setOpaqueSort=function(R){_t=R},this.setTransparentSort=function(R){xt=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(R=!0,F=!0,K=!0){let J=0;if(R){let nt=!1;if(Y!==null){let Ft=Y.texture.format;nt=h.has(Ft)}if(nt){let Ft=Y.texture.type,$t=u.has(Ft),Dt=Yt.getClearColor(),Ut=Yt.getClearAlpha(),ee=Dt.r,pe=Dt.g,Qt=Dt.b;$t?(S[0]=ee,S[1]=pe,S[2]=Qt,S[3]=Ut,k.clearBufferuiv(k.COLOR,0,S)):(C[0]=ee,C[1]=pe,C[2]=Qt,C[3]=Ut,k.clearBufferiv(k.COLOR,0,C))}else J|=k.COLOR_BUFFER_BIT}F&&(J|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(J|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&k.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),M!==null&&M.dispose(),Yt.dispose(),vt.dispose(),ft.dispose(),Jt.dispose(),Ht.dispose(),I.dispose(),rt.dispose(),W.dispose(),B.dispose(),Z.dispose(),at.dispose(),$.dispose(),$.removeEventListener("sessionstart",ke),$.removeEventListener("sessionend",Rn),fn.stop()};function It(R){R.preventDefault(),qh("WebGLRenderer: Context Lost."),L=!0}function At(){qh("WebGLRenderer: Context Restored."),L=!1;let R=ve.autoReset,F=Rt.enabled,K=Rt.autoUpdate,J=Rt.needsUpdate,nt=Rt.type;mt(),ve.autoReset=R,Rt.enabled=F,Rt.autoUpdate=K,Rt.needsUpdate=J,Rt.type=nt}function bt(R){me("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Vt(R){let F=R.target;F.removeEventListener("dispose",Vt),Q(F)}function Q(R){ie(R),Ht.remove(R)}function ie(R){let F=Ht.get(R).programs;F!==void 0&&(F.forEach(function(K){at.releaseProgram(K)}),(R.isShaderMaterial||R.isNodeMaterial)&&at.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,K,J,nt,Ft){F===null&&(F=Ot);let $t=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Dt=Ti(R,F,K,J,nt);pt.setMaterial(J,$t);let Ut=K.index,ee=1;if(J.wireframe===!0){if(Ut=W.getWireframeAttribute(K),Ut===void 0)return;ee=2}let pe=K.drawRange,Qt=K.attributes.position,kt=pe.start*ee,Ee=(pe.start+pe.count)*ee;Ft!==null&&(kt=Math.max(kt,Ft.start*ee),Ee=Math.min(Ee,(Ft.start+Ft.count)*ee)),Ut!==null?(kt=Math.max(kt,0),Ee=Math.min(Ee,Ut.count)):Qt!=null&&(kt=Math.max(kt,0),Ee=Math.min(Ee,Qt.count));let ln=Ee-kt;if(ln<0||ln===1/0)return;B.setup(nt,J,Dt,K,Ut);let Kt,Ke=dt;if(Ut!==null&&(Kt=b.get(Ut),Ke=Mt,Ke.setIndex(Kt)),nt.isMesh)J.wireframe===!0?(pt.setLineWidth(J.wireframeLinewidth*re()),Ke.setMode(k.LINES)):Ke.setMode(k.TRIANGLES);else if(nt.isLine){let On=J.linewidth;On===void 0&&(On=1),pt.setLineWidth(On*re()),nt.isLineSegments?Ke.setMode(k.LINES):nt.isLineLoop?Ke.setMode(k.LINE_LOOP):Ke.setMode(k.LINE_STRIP)}else nt.isPoints?Ke.setMode(k.POINTS):nt.isSprite&&Ke.setMode(k.TRIANGLES);if(nt.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Ke.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let On=nt._multiDrawStarts,Zt=nt._multiDrawCounts,Wn=nt._multiDrawCount,Ie=Ut?b.get(Ut).bytesPerElement:1,bs=Ht.get(J).currentProgram.getUniforms();for(let cn=0;cn<Wn;cn++)bs.setValue(k,"_gl_DrawID",cn),Ke.render(On[cn]/Ie,Zt[cn])}else if(nt.isInstancedMesh)Ke.renderInstances(kt,ln,nt.count);else if(K.isInstancedBufferGeometry){let On=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Zt=Math.min(K.instanceCount,On);Ke.renderInstances(kt,ln,Zt)}else Ke.render(kt,ln)};function Wt(R,F,K,J){D!==null&&R.isNodeMaterial&&D.setObject(J,R),jt===!0&&ct.setState(R,K,!1),R.transparent===!0&&R.side===us&&R.forceSinglePass===!1?(R.side=Yn,R.needsUpdate=!0,an(R,F,J),R.side=Qs,R.needsUpdate=!0,an(R,F,J),R.side=us):an(R,F,J)}this.compile=function(R,F,K=null){K===null&&(K=R),D!==null&&D.renderStart(R,F,K),y=ft.get(K),y.init(F),A.push(y),K.traverseVisible(function(nt){nt.isLight&&nt.layers.test(F.layers)&&(y.pushLight(nt),nt.castShadow&&y.pushShadow(nt))}),R!==K&&R.traverseVisible(function(nt){nt.isLight&&nt.layers.test(F.layers)&&(y.pushLight(nt),nt.castShadow&&y.pushShadow(nt))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),Ne=this.localClippingEnabled,jt=ct.init(this.clippingPlanes,Ne),jt===!0&&ct.setGlobalState(this.clippingPlanes,F),D!==null&&Rt.render(y.state.shadowsArray,K,F);let J=new Set;return R.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Ft=nt.material;if(Ft)if(Array.isArray(Ft))for(let $t=0;$t<Ft.length;$t++){let Dt=Ft[$t];Wt(Dt,K,F,nt),J.add(Dt)}else Wt(Ft,K,F,nt),J.add(Ft)}),y=A.pop(),D!==null&&D.renderEnd(),J},this.compileAsync=function(R,F,K=null){let J=this.compile(R,F,K);return new Promise(nt=>{function Ft(){if(J.forEach(function($t){let Ut=Ht.get($t).currentProgram;(Ut===void 0||Ut.isReady())&&J.delete($t)}),J.size===0){nt(R);return}setTimeout(Ft,10)}oe.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let ne=null;function yn(R){ne&&ne(R)}function ke(){fn.stop()}function Rn(){fn.start()}let fn=new Xp;fn.setAnimationLoop(yn),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(R){ne=R,$.setAnimationLoop(R),R===null?fn.stop():fn.start()},$.addEventListener("sessionstart",ke),$.addEventListener("sessionend",Rn),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(R,F);let K=$.enabled===!0&&$.isPresenting===!0,J=M!==null&&(Y===null||K)&&M.begin(P,Y);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,F,Y),y=ft.get(R,A.length),y.init(F),y.state.textureUnits=Jt.getTextureUnits(),A.push(y),Tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?_e.setFromArrayCamera(F):Gt.setFromProjectionMatrix(Tt,Ii,F.reversedDepth),Ne=this.localClippingEnabled,jt=ct.init(this.clippingPlanes,Ne),w=vt.get(R,g.length),w.init(),g.push(w),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){let $t=P.xr.getDepthSensingMesh();$t!==null&&pn($t,F,-1/0,P.sortObjects)}pn(R,F,0,P.sortObjects),w.finish(),D!==null&&D.updateLights(y.state.lightsArray),P.sortObjects===!0&&w.sort(_t,xt),Ae=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ae&&Yt.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),jt===!0&&ct.beginShadows();let nt=y.state.shadowsArray;if(Rt.render(nt,R,F),jt===!0&&ct.endShadows(),(J&&M.hasRenderPass())===!1){let $t=w.opaque,Dt=w.transmissive;if(y.setupLights(),F.isArrayCamera){let Ut=F.cameras;if(Dt.length>0)for(let ee=0,pe=Ut.length;ee<pe;ee++){let Qt=Ut[ee];mn($t,Dt,R,Qt)}Ae&&Yt.render(R);for(let ee=0,pe=Ut.length;ee<pe;ee++){let Qt=Ut[ee];qe(w,R,Qt,Qt.viewport)}}else Dt.length>0&&mn($t,Dt,R,F),Ae&&Yt.render(R),qe(w,R,F)}Y!==null&&z===0&&(Jt.updateMultisampleRenderTarget(Y),Jt.updateRenderTargetMipmap(Y)),J&&M.end(P),R.isScene===!0&&R.onAfterRender(P,R,F),B.resetDefaultState(),G=-1,H=null,A.pop(),A.length>0?(y=A[A.length-1],Jt.setTextureUnits(y.state.textureUnits),jt===!0&&ct.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,D!==null&&D.renderEnd()};function pn(R,F,K,J){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let $t=F.isArrayCamera?_e:Gt;if(!R.frustumCulled||R.intersectsFrustum($t)){J&&qt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);let Dt=rt.update(R),Ut=R.material;Ut.visible&&w.push(R,Dt,Ut,K,qt.z,null,F)}}else if(R.isMesh||R.isLine||R.isPoints){let $t=F.isArrayCamera?_e:Gt;if(!R.frustumCulled||R.intersectsFrustum($t)){let Dt=rt.update(R),Ut=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),qt.copy(R.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),qt.copy(Dt.boundingSphere.center)),qt.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ut)){let ee=Dt.groups;for(let pe=0,Qt=ee.length;pe<Qt;pe++){let kt=ee[pe],Ee=Ut[kt.materialIndex];Ee&&Ee.visible&&w.push(R,Dt,Ee,K,qt.z,kt,F)}}else Ut.visible&&w.push(R,Dt,Ut,K,qt.z,null,F)}}}let Ft=R.children;for(let $t=0,Dt=Ft.length;$t<Dt;$t++)pn(Ft[$t],F,K,J)}function qe(R,F,K,J){let{opaque:nt,transmissive:Ft,transparent:$t}=R;y.setupLightsView(K),jt===!0&&ct.setGlobalState(P.clippingPlanes,K),J&&pt.viewport(et.copy(J)),nt.length>0&&en(nt,F,K),Ft.length>0&&en(Ft,F,K),$t.length>0&&en($t,F,K),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function mn(R,F,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[J.id]===void 0){let kt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[J.id]=new li(1,1,{generateMipmaps:!0,type:kt?Yi:yi,minFilter:ds,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let Ft=y.state.transmissionRenderTarget[J.id],$t=J.viewport||et;Ft.setSize($t.z*P.transmissionResolutionScale,$t.w*P.transmissionResolutionScale);let Dt=P.getRenderTarget(),Ut=P.getActiveCubeFace(),ee=P.getActiveMipmapLevel();P.setRenderTarget(Ft),P.getClearColor(q),ot=P.getClearAlpha(),ot<1&&P.setClearColor(16777215,.5),P.clear(),Ae&&Yt.render(K);let pe=P.toneMapping;P.toneMapping=hs;let Qt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),y.setupLightsView(J),jt===!0&&ct.setGlobalState(P.clippingPlanes,J),en(R,K,J),Jt.updateMultisampleRenderTarget(Ft),Jt.updateRenderTargetMipmap(Ft),oe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Ee=0,ln=F.length;Ee<ln;Ee++){let Kt=F[Ee],{object:Ke,geometry:On,material:Zt,group:Wn}=Kt;if(Zt.side===us&&Ke.layers.test(J.layers)){let Ie=Zt.side;Zt.side=Yn,Zt.needsUpdate=!0,Nn(Ke,K,J,On,Zt,Wn),Zt.side=Ie,Zt.needsUpdate=!0,kt=!0}}kt===!0&&(Jt.updateMultisampleRenderTarget(Ft),Jt.updateRenderTargetMipmap(Ft))}P.setRenderTarget(Dt,Ut,ee),P.setClearColor(q,ot),Qt!==void 0&&(J.viewport=Qt),P.toneMapping=pe}function en(R,F,K){let J=F.isScene===!0?F.overrideMaterial:null;for(let nt=0,Ft=R.length;nt<Ft;nt++){let $t=R[nt],{object:Dt,geometry:Ut,group:ee}=$t,pe=$t.material;pe.allowOverride===!0&&J!==null&&(pe=J),Dt.layers.test(K.layers)&&Nn(Dt,F,K,Ut,pe,ee)}}function Nn(R,F,K,J,nt,Ft){D!==null&&nt.isNodeMaterial&&D.setObject(R,nt),R.onBeforeRender(P,F,K,J,nt,Ft),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),nt.onBeforeRender(P,F,K,J,R,Ft),nt.transparent===!0&&nt.side===us&&nt.forceSinglePass===!1?(nt.side=Yn,nt.needsUpdate=!0,P.renderBufferDirect(K,F,J,nt,R,Ft),nt.side=Qs,nt.needsUpdate=!0,P.renderBufferDirect(K,F,J,nt,R,Ft),nt.side=us):P.renderBufferDirect(K,F,J,nt,R,Ft),R.onAfterRender(P,F,K,J,nt,Ft)}function Mn(R){let F=0;for(let K of R)K.texture!==null&&F++;return F}function an(R,F,K){F.isScene!==!0&&(F=Ot);let J=Ht.get(R),nt=y.state.lights,Ft=y.state.shadowsArray,$t=nt.state.version,Dt=at.getParameters(R,nt.state,Ft,F,K,y.state.lightProbeGridArray),Ut=at.getProgramCacheKey(Dt),ee=J.programs;J.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?F.environment:null,J.fog=F.fog;let pe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;J.envMap=I.get(R.envMap||J.environment,pe),J.envMapRotation=J.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,ee===void 0&&(R.addEventListener("dispose",Vt),ee=new Map,J.programs=ee,J.programVariants=new Map);let Qt=ee.get(Ut);if(Qt!==void 0){if(J.currentProgram===Qt&&J.lightsStateVersion===$t)return gn(R,Dt),Qt}else Dt.uniforms=at.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,K,Dt),R.onBeforeCompile(Dt,P),Qt=at.acquireProgram(Dt,Ut),ee.set(Ut,Qt),J.uniforms=Dt.uniforms;let kt=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=ct.uniform),gn(R,Dt),J.needsLights=zs(R),J.lightsStateVersion=$t,J.needsLights&&(kt.ambientLightColor.value=nt.state.ambient,kt.sunLights.value=nt.state.sun,kt.sunLightShadows.value=nt.state.sunShadow,kt.directionalLights.value=nt.state.directional,kt.directionalLightShadows.value=nt.state.directionalShadow,kt.spotLights.value=nt.state.spot,kt.spotLightShadows.value=nt.state.spotShadow,kt.rectAreaLights.value=nt.state.rectArea,kt.ltc_1.value=nt.state.rectAreaLTC1,kt.ltc_2.value=nt.state.rectAreaLTC2,kt.pointLights.value=nt.state.point,kt.pointLightShadows.value=nt.state.pointShadow,kt.hemisphereLights.value=nt.state.hemi,kt.sunShadowMatrix.value=nt.state.sunShadowMatrix,kt.sunShadowCascade.value=nt.state.sunShadowCascade,kt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,kt.spotLightMatrix.value=nt.state.spotLightMatrix,kt.spotLightMap.value=nt.state.spotLightMap,kt.pointShadowMatrix.value=nt.state.pointShadowMatrix),J.numLightProbeGrids=Mn(y.state.lightProbeGridArray),J.currentProgram=Qt,J.uniformsList=null,Qt}function Qi(R,F,K,J,nt){let Ft=Ht.get(R),$t=Ft.currentProgram.id+","+J+","+nt,Dt=Ft.programVariants.get($t);return Dt===void 0?(Dt=an(R,F,K),Ft.programVariants.set($t,Dt)):(Ft.currentProgram=Dt,Ft.uniformsList=null,Ft.outputColorSpace=J,Ft.toneMapping=nt),Dt}function Fi(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=Eo.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function gn(R,F){let K=Ht.get(R);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function Ti(R,F,K,J,nt){F.isScene!==!0&&(F=Ot),Jt.resetTextureUnits();let Ft=F.fog,$t=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?F.environment:null,Dt=Y===null?P.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Oe.workingColorSpace,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ee=I.get(J.envMap||$t,Ut),pe=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Qt=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),kt=!!K.morphAttributes.position,Ee=!!K.morphAttributes.normal,ln=!!K.morphAttributes.color,Kt=hs;J.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Kt=P.toneMapping);let Ke=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,On=Ke!==void 0?Ke.length:0,Zt=Ht.get(J),Wn=y.state.lights;if(jt===!0&&(Ne===!0||R!==H)){let Ge=R===H&&J.id===G;ct.setState(J,R,Ge)}let Ie=!1,bs=!1;J.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Wn.state.version||nt.isBatchedMesh&&Zt.batching===!1||!nt.isBatchedMesh&&Zt.batching===!0||nt.isBatchedMesh&&Zt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Zt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Zt.instancing===!1||!nt.isInstancedMesh&&Zt.instancing===!0||nt.isSkinnedMesh&&Zt.skinning===!1||!nt.isSkinnedMesh&&Zt.skinning===!0||nt.isInstancedMesh&&Zt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Zt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Zt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Zt.instancingMorph===!1&&nt.morphTexture!==null||Zt.envMap!==ee||J.fog===!0&&Zt.fog!==Ft||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==ct.numPlanes||Zt.numIntersection!==ct.numIntersection)||Zt.vertexAlphas!==pe||Zt.vertexTangents!==Qt||Zt.morphTargets!==kt||Zt.morphNormals!==Ee||Zt.morphColors!==ln||Zt.morphTargetsCount!==On||Zt.numLightProbeGrids!==Mn(y.state.lightProbeGridArray)?Ie=!0:(Zt.outputColorSpace!==Dt||Zt.toneMapping!==Kt)&&(bs=!0):(Ie=!0,Zt.__version=J.version);let cn=Zt.currentProgram;(Ie===!0||bs===!0)&&(cn=bs===!0?Qi(J,F,nt,Dt,Kt):an(J,F,nt),D&&J.isNodeMaterial&&D.onUpdateProgram(J,cn,Zt));let Cn=!1,ji=!1,Ai=!1,Fe=cn.getUniforms(),Sn=Zt.uniforms;if(pt.useProgram(cn.program)&&(Cn=!0,ji=!0,Ai=!0),J.id!==G&&(G=J.id,ji=!0),Cn||H!==R){pt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Fe.setValue(k,"projectionMatrix",R.projectionMatrix),Fe.setValue(k,"viewMatrix",R.matrixWorldInverse);let sn=Fe.map.cameraPosition;sn!==void 0&&sn.setValue(k,Lt.setFromMatrixPosition(R.matrixWorld)),ue.logarithmicDepthBuffer&&Fe.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Fe.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),H!==R&&(H=R,ji=!0,Ai=!0)}if(Zt.needsLights&&(Wn.state.sunShadowMap.length>0&&Fe.setValue(k,"sunShadowMap",Wn.state.sunShadowMap,Jt),Wn.state.directionalShadowMap.length>0&&Fe.setValue(k,"directionalShadowMap",Wn.state.directionalShadowMap,Jt),Wn.state.spotShadowMap.length>0&&Fe.setValue(k,"spotShadowMap",Wn.state.spotShadowMap,Jt),Wn.state.pointShadowMap.length>0&&Fe.setValue(k,"pointShadowMap",Wn.state.pointShadowMap,Jt)),nt.isSkinnedMesh){Fe.setOptional(k,nt,"bindMatrix"),Fe.setOptional(k,nt,"bindMatrixInverse");let Ge=nt.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Fe.setValue(k,"boneTexture",Ge.boneTexture,Jt))}nt.isBatchedMesh&&(Fe.setOptional(k,nt,"batchingTexture"),Fe.setValue(k,"batchingTexture",nt._matricesTexture,Jt),Fe.setOptional(k,nt,"batchingIdTexture"),Fe.setValue(k,"batchingIdTexture",nt._indirectTexture,Jt),Fe.setOptional(k,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Fe.setValue(k,"batchingColorTexture",nt._colorsTexture,Jt));let nn=K.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&O.update(nt,K,cn),(ji||Zt.receiveShadow!==nt.receiveShadow)&&(Zt.receiveShadow=nt.receiveShadow,Fe.setValue(k,"receiveShadow",nt.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&F.environment!==null&&(Sn.envMapIntensity.value=F.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=Yy()),ji){if(Fe.setValue(k,"toneMappingExposure",P.toneMappingExposure),Zt.needsLights&&Bs(Sn,Ai),Ft&&J.fog===!0&&wt.refreshFogUniforms(Sn,Ft),wt.refreshMaterialUniforms(Sn,J,St,p,y.state.transmissionRenderTarget[R.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Ge=E,sn=0;for(let Ri of y.state.lightProbeGridArray)Ri.texture!==null&&(Ge.textures[sn]=Ri.texture,Ge.min[sn]=Ri.boundingBox.min,Ge.max[sn]=Ri.boundingBox.max,Ge.resolution[sn]=Ri.resolution,Ge.intensity[sn]=Ri.intensity,sn++);for(let Ri in Ge)Ge[Ri].length=sn;Sn.probesSH.value=Ge.textures,Sn.probesMin.value=Ge.min,Sn.probesMax.value=Ge.max,Sn.probesResolution.value=Ge.resolution,Sn.probesIntensity.value=Ge.intensity}Eo.upload(k,Fi(Zt),Sn,Jt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Eo.upload(k,Fi(Zt),Sn,Jt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Fe.setValue(k,"center",nt.center),Fe.setValue(k,"modelViewMatrix",nt.modelViewMatrix),Fe.setValue(k,"normalMatrix",nt.normalMatrix),Fe.setValue(k,"modelMatrix",nt.matrixWorld),J.uniformsGroups!==void 0){let Ge=J.uniformsGroups;for(let sn=0,Ri=Ge.length;sn<Ri;sn++){let ko=Ge[sn];Z.update(ko,cn),Z.bind(ko,cn)}}return cn}function Bs(R,F){R.ambientLightColor.needsUpdate=F,R.sunLights.needsUpdate=F,R.sunLightShadows.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function zs(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(R,F,K){let J=Ht.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ht.get(R.texture).__webglTexture=F,Ht.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,F){let K=Ht.get(R);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,K=0){Y=R,tt=F,z=K;let J=null,nt=!1,Ft=!1;if(R){let Dt=Ht.get(R);if(Dt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(k.FRAMEBUFFER,Dt.__webglFramebuffer),et.copy(R.viewport),ht.copy(R.scissor),Et=R.scissorTest,pt.viewport(et),pt.scissor(ht),pt.setScissorTest(Et),G=-1;return}else if(Dt.__webglFramebuffer===void 0)Jt.setupRenderTarget(R);else if(Dt.__hasExternalTextures)Jt.rebindTextures(R,Ht.get(R.texture).__webglTexture,Ht.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let pe=R.depthTexture;if(Dt.__boundDepthTexture!==pe){if(pe!==null&&Ht.has(pe)&&(R.width!==pe.image.width||R.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(R)}}let Ut=R.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Ft=!0);let ee=Ht.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ee[F])?J=ee[F][K]:J=ee[F],nt=!0):R.samples>0&&Jt.useMultisampledRTT(R)===!1?J=Ht.get(R).__webglMultisampledFramebuffer:Array.isArray(ee)?J=ee[K]:J=ee,et.copy(R.viewport),ht.copy(R.scissor),Et=R.scissorTest}else et.copy(lt).multiplyScalar(St).round(),ht.copy(st).multiplyScalar(St).round(),Et=Nt;if(K!==0&&(J=N),pt.bindFramebuffer(k.FRAMEBUFFER,J)&&pt.drawBuffers(R,J),pt.viewport(et),pt.scissor(ht),pt.setScissorTest(Et),nt){let Dt=Ht.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Dt.__webglTexture,K)}else if(Ft){let Dt=F;for(let Ut=0;Ut<R.textures.length;Ut++){let ee=Ht.get(R.textures[Ut]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ut,ee.__webglTexture,K,Dt)}}else if(R!==null&&K!==0){let Dt=Ht.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Dt.__webglTexture,K)}G=-1};function Se(R){let F=Ht.get(R);return(F.__readFormat!==R.format||F.__readType!==R.type)&&(F.__readFormat=R.format,F.__readType=R.type,F.__formatReadable=ue.textureFormatReadable(R.format),F.__typeReadable=ue.textureTypeReadable(R.type)),F}this.readRenderTargetPixels=function(R,F,K,J,nt,Ft,$t,Dt=0){if(!(R&&R.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$t!==void 0&&(Ut=Ut[$t]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let ee=pt.getBoundFramebuffer(k.READ_FRAMEBUFFER);pt.bindFramebuffer(k.READ_FRAMEBUFFER,Ut);try{let pe=R.textures[Dt],Qt=pe.format,kt=pe.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Dt);let Ee=Se(pe);if(Ee.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-J&&K>=0&&K<=R.height-nt&&k.readPixels(F,K,J,nt,Pt.convert(Qt),Pt.convert(kt),Ft)}finally{pt.bindFramebuffer(k.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(R,F,K,J,nt,Ft,$t,Dt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$t!==void 0&&(Ut=Ut[$t]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(F>=0&&F<=R.width-J&&K>=0&&K<=R.height-nt){let ee=pt.getBoundFramebuffer(k.READ_FRAMEBUFFER);pt.bindFramebuffer(k.READ_FRAMEBUFFER,Ut);let pe=R.textures[Dt],Qt=pe.format,kt=pe.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Dt);let Ee=Se(pe);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ln),k.bufferData(k.PIXEL_PACK_BUFFER,Ft.byteLength,k.STREAM_READ),k.readPixels(F,K,J,nt,Pt.convert(Qt),Pt.convert(kt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(k.READ_FRAMEBUFFER,ee);let Kt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await _p(k,Kt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ln),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ft),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ln),k.deleteSync(Kt),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,F=null,K=0){let J=Math.pow(2,-K),nt=Math.floor(R.image.width*J),Ft=Math.floor(R.image.height*J),$t=F!==null?F.x:0,Dt=F!==null?F.y:0;Jt.setTexture2D(R,0),pt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,$t,Dt,nt,Ft),pt.unbindTexture()},this.copyTextureToTexture=function(R,F,K=null,J=null,nt=0,Ft=0){let $t,Dt,Ut,ee,pe,Qt,kt,Ee,ln,Kt=R.isCompressedTexture?R.mipmaps[Ft]:R.image;if(K!==null)$t=K.max.x-K.min.x,Dt=K.max.y-K.min.y,Ut=K.isBox3?K.max.z-K.min.z:1,ee=K.min.x,pe=K.min.y,Qt=K.isBox3?K.min.z:0;else{let Fe=Math.pow(2,-nt);$t=Math.floor(R.width*Fe),Dt=Math.floor(R.height*Fe),R.isDataArrayTexture?Ut=Kt.depth:R.isData3DTexture?Ut=Math.floor(Kt.depth*Fe):Ut=1,ee=0,pe=0,Qt=0}J!==null?(kt=J.x,Ee=J.y,ln=J.z):(kt=0,Ee=0,ln=0);let Ke=Pt.convert(F.format),On=Pt.convert(F.type),Zt;F.isData3DTexture?(Jt.setTexture3D(F,0),Zt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Jt.setTexture2DArray(F,0),Zt=k.TEXTURE_2D_ARRAY):(Jt.setTexture2D(F,0),Zt=k.TEXTURE_2D),pt.activeTexture(k.TEXTURE0),pt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),pt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pt.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let Wn=pt.getParameter(k.UNPACK_ROW_LENGTH),Ie=pt.getParameter(k.UNPACK_IMAGE_HEIGHT),bs=pt.getParameter(k.UNPACK_SKIP_PIXELS),cn=pt.getParameter(k.UNPACK_SKIP_ROWS),Cn=pt.getParameter(k.UNPACK_SKIP_IMAGES);pt.pixelStorei(k.UNPACK_ROW_LENGTH,Kt.width),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Kt.height),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,ee),pt.pixelStorei(k.UNPACK_SKIP_ROWS,pe),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,Qt);let ji=R.isDataArrayTexture||R.isData3DTexture,Ai=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){let Fe=Ht.get(R),Sn=Ht.get(F),nn=Ht.get(Fe.__renderTarget),Ge=Ht.get(Sn.__renderTarget);pt.bindFramebuffer(k.READ_FRAMEBUFFER,nn.__webglFramebuffer),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let sn=0;sn<Ut;sn++)ji&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ht.get(R).__webglTexture,nt,Qt+sn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ht.get(F).__webglTexture,Ft,ln+sn)),k.blitFramebuffer(ee,pe,ee+$t,pe+Dt,kt,Ee,kt+$t,Ee+Dt,k.DEPTH_BUFFER_BIT,k.NEAREST);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(nt!==0||R.isRenderTargetTexture||Ht.has(R)){let Fe=Ht.get(R),Sn=Ht.get(F);pt.bindFramebuffer(k.READ_FRAMEBUFFER,U),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let nn=0;nn<Ut;nn++)ji?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.__webglTexture,nt,Qt+nn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Fe.__webglTexture,nt),Ai?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Sn.__webglTexture,Ft,ln+nn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Sn.__webglTexture,Ft),nt!==0?k.blitFramebuffer(ee,pe,ee+$t,pe+Dt,kt,Ee,kt+$t,Ee+Dt,k.COLOR_BUFFER_BIT,k.NEAREST):Ai?k.copyTexSubImage3D(Zt,Ft,kt,Ee,ln+nn,ee,pe,$t,Dt):k.copyTexSubImage2D(Zt,Ft,kt,Ee,ee,pe,$t,Dt);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ai?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Zt,Ft,kt,Ee,ln,$t,Dt,Ut,Ke,On,Kt.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Zt,Ft,kt,Ee,ln,Kt.width,Kt.height,Ut,Ke,Kt.data):k.texSubImage3D(Zt,Ft,kt,Ee,ln,$t,Dt,Ut,Ke,On,Kt):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ft,kt,Ee,$t,Dt,Ke,On,Kt.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ft,kt,Ee,Kt.width,Kt.height,Ke,Kt.data):k.texSubImage2D(k.TEXTURE_2D,Ft,kt,Ee,$t,Dt,Ke,On,Kt);pt.pixelStorei(k.UNPACK_ROW_LENGTH,Wn),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ie),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,bs),pt.pixelStorei(k.UNPACK_SKIP_ROWS,cn),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,Cn),Ft===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Zt),pt.unbindTexture()},this.initRenderTarget=function(R){Ht.get(R).__webglFramebuffer===void 0&&Jt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Jt.setTextureCube(R,0):R.isData3DTexture?Jt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Jt.setTexture2DArray(R,0):Jt.setTexture2D(R,0),pt.unbindTexture()},this.resetState=function(){tt=0,z=0,Y=null,pt.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var Tn=[.6101936608636911,.7086119932610606,.3543059966305303],nm=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],lu=[-.42,1.06,1.3],Ns={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},Ca={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2},Pa={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5},im=[2.073639537722758,-2.073639537722758],sm={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},gs={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#b87a45",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#2a2026",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#f3e3c4",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#74ab3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#ffcd2a",wattleLeaf:"#86a86c",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#4aa3cc",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2"};var Ia=i=>{let t=[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255);return new it(t[0]*t[0],t[1]*t[1],t[2]*t[2])};var $y=new it(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),Zy="#f2b067",Ln=(...i)=>new it(...i),Ni=[{sky:[Ln(.957,.694,.396),Ln(.892,.7,.462),Ln(.725,.69,.625),Ln(.44,.655,.735),Ln(.285,.615,.755),Ln(1,.885,.63)],light:{uSunC:Ln(1.12,.9,.66),uSkyC:Ln(.4,.42,.56),uGndC:Ln(.46,.24,.16),uRimC:Ln(1,.55,.22),uFogC:Ia(Zy)},dust:[.8,.29,.12]},{sky:[Ln(.985,.8,.765),Ln(.955,.795,.8),Ln(.825,.79,.86),Ln(.555,.745,.9),Ln(.36,.665,.88),Ln(1,.945,.84)],light:{uSunC:Ln(1.1,.97,.8),uSkyC:Ln(.44,.47,.6),uGndC:Ln(.3,.34,.17),uRimC:Ln(.95,.66,.46),uFogC:Ia("#f3cbbd")},dust:[.5,.25,.12]}],be={uL:{value:new it(...Tn)},uSunDir:{value:$y},uSunC:{value:Ni[0].light.uSunC.clone()},uSkyC:{value:Ni[0].light.uSkyC.clone()},uGndC:{value:Ni[0].light.uGndC.clone()},uRimC:{value:Ni[0].light.uRimC.clone()},uFogC:{value:Ni[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uWet:{value:0},uMist:{value:0},uSky:{value:Ni[0].sky}};function rm(){let t=new Uint8Array(262144),e=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let l=0;l<4096;l++)s=s*16807%2147483647,n[l]=s/2147483647;let r=(l,c,f)=>n[l*57+c*911+f*1733+l*c%13*71&4095],o=new Float32Array(256*256*4);for(let[l,c]of e)for(let f=0;f<256;f++){let m=f/256*l,d=Math.floor(m),x=(d+1)%l,_=m-d;_=_*_*(3-2*_);for(let v=0;v<256;v++){let h=v/256*l,u=Math.floor(h),S=(u+1)%l,C=h-u;C=C*C*(3-2*C);for(let E=0;E<4;E++){let w=r(u,d,E+l),y=r(S,d,E+l),g=r(u,x,E+l),A=r(S,x,E+l),M=w+(y-w)*C;o[(f*256+v)*4+E]+=c*(M+(g+(A-g)*C-M)*_)}}}for(let l=0;l<o.length;l++)t[l]=Math.max(0,Math.min(255,o[l]*255));let a=new Wi(t,256,256,ci);return a.wrapS=a.wrapT=Ys,a.magFilter=bn,a.minFilter=ds,a.generateMipmaps=!0,a.anisotropy=2,a.needsUpdate=!0,a}var pd=i=>i<0?0:i>1?1:i*i*(3-2*i);function om(){let e=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,a=(v,h,u)=>{let S=Float32Array.from({length:h*h},o);for(let C=0;C<512;C++){let E=C/512*h,w=E|0,y=(w+1)%h,g=E-w;g=g*g*(3-2*g);for(let A=0;A<512;A++){let M=A/512*h,P=M|0,L=(P+1)%h,D=M-P;D=D*D*(3-2*D);let N=S[w*h+P],U=S[w*h+L],V=S[y*h+P],tt=S[y*h+L],z=N+(U-N)*D;v[C*512+A]+=u*(z+(V+(tt-V)*D-z)*g-.5)}}};a(n,5,.75),a(n,13,.45),a(e,7,9),a(e,19,2.2);let l=Array.from({length:6},()=>o()*9);for(let v=0;v<120;v++){let h=o()*6.283,u=Math.cos(h),S=Math.sin(h),C=v%9===2,E=C?48+o()*30:24+o()*30,w=C?19+o()*9:E*(.6+o()*.3),y=Math.floor(o()*512),g=Math.floor(o()*512),A=2.3+o()*2.4,M=(o()-.5)*2.6,P=o()*9,L=v%11===3,D=Math.ceil(E*1.35),N=e[g*512+y];for(let U=-D;U<=D;U++)for(let V=-D;V<=D;V++){let tt=(V*u+U*S)/E,z=(U*u-V*S)/w,Y=1+.1*Math.sin(Math.atan2(z,tt)*2+P)+.06*Math.sin(Math.atan2(z,tt)*3+P*2),G=Math.sqrt(tt*tt+z*z)/Y;if(G>1.34)continue;let H=(g+U&511)*512+(y+V&511),et=pd((1.12-G)/.62)*.82,ht=Math.exp(-(G-1.06)*(G-1.06)*26);e[H]+=(N-A*(1-G*G*.8)+M*tt-e[H])*et+.42*ht,L&&G<.7&&(e[H]+=.17*pd((.7-G)/.4)*Math.sin(U*1.15+5*Math.exp(-V*V/160)+Math.sin(V*.2+l[v%6])*1.4)*pd(.5+.7*Math.sin(V*.31+P)+.6*Math.sin(U*.23+P*2)))}}for(let v=0;v<16;v++){let h=o()*512,u=o()*512,S=o()*6.283,C=(o()-.5)*.12,E=7+o()*16;for(let w=0;w<E;w++){S+=C,h+=Math.cos(S),u+=Math.sin(S);let y=Math.sin((w+.5)/E*Math.PI);for(let g=-4;g<=4;g++)for(let A=-4;A<=4;A++){let M=Math.round(h)+A-h,P=Math.round(u)+g-u,L=M*M+P*P;e[(Math.round(u)+g&511)*512+(Math.round(h)+A&511)]-=.16*y*Math.exp(-L/2.6)}}}a(e,59,.4),a(e,101,.16);let c=v=>v/(1+Math.abs(v)*1.7),f=v=>Math.max(0,Math.min(255,Math.round(v*255)));for(let v=0;v<512;v++)for(let h=0;h<512;h++){let u=v*512+h,S=e[v*512+(h+1&511)]-e[v*512+(h-1&511)],C=e[(v+1&511)*512+h]-e[(v-1&511)*512+h];s[u*4]=f(.5+c(S*.44)),s[u*4+1]=f(.5+c(C*.44)),s[u*4+2]=f(.55+e[u]*.045),s[u*4+3]=f(.5+n[u])}let m=new Wi(s,512,512,ci);m.wrapS=m.wrapT=Ys,m.magFilter=bn,m.minFilter=ds,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0;let d=512/4,x=new Uint8Array(d*d*4);for(let v=0;v<d;v++)for(let h=0;h<d;h++)for(let u=0;u<4;u++){let S=0;for(let C=-2;C<6;C++)for(let E=-2;E<6;E++)S+=s[((v*4+C&511)*512+(h*4+E&511))*4+u];x[(v*d+h)*4+u]=Math.round(S/64)}let _=new Wi(x,d,d,ci);return _.wrapS=_.wrapT=Ys,_.magFilter=_.minFilter=bn,_.needsUpdate=!0,be.uSoft.value=_,m}var am=25,md=36e-5,lm=(i,t,e)=>md*Math.max(0,Math.hypot(i-e.x,t-e.z)-am)**2,Pr=44,cm=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${Pr}.0, d)); }`,cu=`uniform float uBend; vec3 bend(vec3 w) { float d = max(distance(w.xz, cameraPosition.xz) - ${am}.0, 0.0); w.y -= uBend * d * d; return w; }`,Jy=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${cm}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${cu}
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
    w.xyz = bend(w.xyz);
  #endif
  vV = cameraPosition - w.xyz;
  #ifdef BACKDROP
    float fog = max(uHaze + 0.22 * uStorm, uMist);
  #else
    float fog = smoothstep(60.0, 260.0, length(vV)) * (0.10 + 0.34 * uStorm); fog = max(fog, murk(length(vV))); // hardly any haze: clay keeps its colour however far away it is
  #endif
  vS = vec3(col.a, nrm.w, fog);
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
}`,Ky=`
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
}`;function ce({tint:i=[1,1,1],lump:t=.5,freq:e=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:a=!1,round:l=a,backdrop:c=!1,up:f=!1,haze:m=.3,tracks:d=!1,foam:x=!1,melt:_=!1}={}){let v=new En({vertexShader:Jy,fragmentShader:Ky,defines:{},uniforms:{...be,uTint:{value:new it(...i)},uLump:{value:t},uFreq:{value:e},uGlow:{value:n},uHaze:{value:m}}});return(s||r)&&(v.defines.GROUND=1),r&&(v.defines.WATER=1),o&&(v.defines.NECK=1,v.uniforms.uP={value:o}),a&&(v.defines.PAINT=1,v.uniforms.uKind={value:0}),l&&(v.defines.ROUND=1),c&&(v.defines.BACKDROP=1),f&&(v.defines.UP=1),d&&(v.defines.TRACKS=1),x&&(v.defines.FOAM=1),_&&(v.defines.MELT=1,v.uniforms.uMelt={value:1}),v}function $n(i,t=.62){return new En({blending:dc,blendSrc:ga,blendDst:pc,blendSrcAlpha:ga,blendDstAlpha:fc,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:t},uShade:be.uShade,uBend:be.uBend,uMist:be.uMist},vertexShader:`varying vec3 vT; ${cu} ${cm} void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), vec3(0.36, 0.15, 0.27), texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function um(){let i=new te(new ua(1,48,18,0,Math.PI*2,0,Math.PI*.53),new En({side:Yn,depthWrite:!1,uniforms:{uSoft:be.uSoft,uSunDir:be.uSunDir,uFogC:be.uFogC,uStorm:be.uStorm,uFlash:be.uFlash,uMist:be.uMist,uSky:be.uSky},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
      vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; varying vec2 vT; uniform vec3 uSunDir, uFogC; uniform float uStorm, uFlash, uMist; uniform vec3 uSky[6]; uniform sampler2D uSoft;
      void main(){
        vec3 d = vD; vec4 t = texture2D(uSoft, vT);
        float y = max(d.y + (t.a - 0.5) * 0.026 + (t.z - 0.55) * 0.012, 0.0);
        vec3 c = mix(uSky[0], uSky[1], smoothstep(0.0, 0.07, y));
        c = mix(c, uSky[2], smoothstep(0.05, 0.14, y));
        c = mix(c, uSky[3], smoothstep(0.115, 0.215, y));
        c = mix(c, uSky[4], smoothstep(0.20, 0.40, y));
        float s = 0.5 + 0.5 * dot(d, uSunDir); s *= s; s *= s * s; c = mix(c, uSky[5], s * (1.0 - 0.62 * smoothstep(0.02, 0.55, y))); // no sun, just a warm glow painted on the side the light comes from
        c = mix(c, mix(sqrt(uFogC), vec3(0.36, 0.39, 0.49), smoothstep(0.0, 0.30, y)), uStorm * 0.94) + uFlash * vec3(0.20, 0.19, 0.24); // clouds over; lightning glows softly
        c = mix(c, sqrt(uFogC) * (1.0 + smoothstep(0.03, 0.30, y) * (0.09 * s - 0.09 + (t.a - 0.5) * 0.20)), uMist); float still = 1.0 - uMist * (1.0 - smoothstep(0.10, 0.35, y)); // no brush marks low down in fog, where the land melts into it
        c *= 1.0 + (dot(vec2(0.5) - t.xy, vec2(-0.5, 0.86)) * 0.11 + (t.z - 0.55) * 0.05) * still;
        gl_FragColor = vec4(c, 1.0);
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function uu(i){let t=new Uint32Array(i,0,1)[0],e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s={};for(let r in e){let o=e[r],a=new Int16Array(i,n+o.p,o.n*4),l=new Float32Array(o.n*3),c=o.s/32767;for(let f=0;f<o.n;f++)l[f*3]=a[f*4]*c,l[f*3+1]=a[f*4+1]*c,l[f*3+2]=a[f*4+2]*c;s[r]={n:o.n,pos:l,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function Re(i){let t=new kn;return t.setAttribute("position",new _n(i.pos,3)),t.setAttribute("nrm",new _n(i.nrm,4,!0)),t.setAttribute("col",new _n(i.col,4,!0)),t.setIndex(new _n(i.idx,1)),t.computeBoundingSphere(),t}function Zn(i){let t=0,e=0;for(let o of i)t+=o.m.n,e+=o.m.idx.length;let n={n:t,pos:new Float32Array(t*3),nrm:new Int8Array(t*4),col:new Uint8Array(t*4),idx:t>65535?new Uint32Array(e):new Uint16Array(e)},s=0,r=0;for(let{m:o,x:a=0,y:l=0,z:c=0,s:f=1,r:m=0,tint:d=1}of i){let x=Math.cos(m)*f,_=Math.sin(m)*f,v=Math.cos(m),h=Math.sin(m);for(let u=0;u<o.n;u++){let S=s+u,C=o.pos[u*3],E=o.pos[u*3+2],w=o.nrm[u*4],y=o.nrm[u*4+2];n.pos[S*3]=C*x+E*_+a,n.pos[S*3+1]=o.pos[u*3+1]*f+l,n.pos[S*3+2]=E*x-C*_+c,n.nrm[S*4]=w*v+y*h,n.nrm[S*4+1]=o.nrm[u*4+1],n.nrm[S*4+2]=y*v-w*h,n.nrm[S*4+3]=o.nrm[u*4+3];for(let g=0;g<3;g++)n.col[S*4+g]=Math.min(255,o.col[u*4+g]*d);n.col[S*4+3]=o.col[u*4+3]}for(let u=0;u<o.idx.length;u++)n.idx[r+u]=o.idx[u]+s;s+=o.n,r+=o.idx.length}return n}var Ve=480,we=60,Je=4.7,ui=450,dm=8,Ir=205,Ro=275,Na=160,hm=(i,t)=>(i=(i%Ve+Ve)%Ve,Math.abs(i-ui)<17||Math.abs(i-Ir)<17&&Math.abs(t)<24||Math.abs(i-Ro)<14&&t>2&&t<15||Math.abs(i-Na)<14&&Math.abs(t)<9),Ds=Math.PI*2/Ve,fm=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]]],[er,nr]=fm[0],Da=i=>{[er,nr]=fm[i]},Ue=i=>er[0]*Math.sin(er[1]*Ds*i+er[2])+nr[0]*Math.sin(nr[1]*Ds*i+nr[2]),Zi=i=>er[0]*er[1]*Ds*Math.cos(er[1]*Ds*i+er[2])+nr[0]*nr[1]*Ds*Math.cos(nr[1]*Ds*i+nr[2]),Us=i=>()=>(i=i*16807%2147483647,i/2147483647),vd=(i,t)=>.22*Math.sin(Ds*17*i+t)+.14*Math.sin(Ds*41*i+t*2.3)+.075*Math.sin(Ds*97*i+t*5.1),An=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),yd=An("#ff9d5c"),pm=An("#c45f40"),Qy=An("#ad4f36"),jy=An("#db7a50"),t1=[yd,pm,Qy,jy];function Md(i,t,[e,n,s,r]=t1,o=!0){let a=[[-75,0,0,e],[-52,0,0,e],[-32,0,0,e],[-14,0,0,e],[-Je-.16,0,.15,e,1],[-Je-.03,.02,1.1,e,1],[-Je,.05,1.5,r,1],[-Je+.14,.13,.55,r,1],[-Je+.36,.15,-.1,n,1],[-Je+.68,.07,-.32,n,1],[-Je+1.15,0,-.04,n,1],[-1.62,.02,.1,n],[-1.42,.02,-.55,n,0,.3],[-1.28,0,-.2,s,0,1],[-.68,0,.2,s,0,1],[-.54,.02,.55,n,0,.3],[-.34,.02,-.1,n],[.34,.02,.1,n],[.54,.02,-.55,n,0,.3],[.68,0,-.2,s,0,1],[1.28,0,.2,s,0,1],[1.42,.02,.55,n,0,.3],[1.62,.02,-.1,n],[Je-1.15,0,.04,n,2],[Je-.68,.07,.32,n,2],[Je-.36,.15,.1,n,2],[Je-.14,.13,-.55,r,2],[Je,.05,-1.5,r,2],[Je+.03,.02,-1.1,e,2],[Je+.16,0,-.15,e,2],[14,0,0,e],[32,0,0,e],[52,0,0,e],[75,0,0,e]],l=(t+1)*a.length,c=new Float32Array(l*3),f=new Int8Array(l*4),m=new Uint8Array(l*4),d=[],x=0;for(let _=0;_<=t;_++)for(let v=0;v<a.length;v++,x++){let h=i*we+_/t*we,[u,S,C,E,w,y=0]=a[v],g=o?Math.min(1,Math.max(0,(Math.abs((h%Ve+Ve)%Ve-ui)-9.6)/3)):1,A=S*g,M=C*g;c.set([Ue(h)+u+(w?vd(h,w):0),A,-_/t*we],x*3);let P=Math.hypot(M,1);if(f.set([-M/P*127,127/P,0,127-32*y],x*4),m.set([E[0],E[1],E[2],255],x*4),_<t&&v<a.length-1){let L=x,D=x+a.length;d.push(L,L+1,D,D,L+1,D+1)}}return{n:l,pos:c,nrm:f,col:m,idx:new Uint16Array(d)}}var gd=i=>ui+6*Math.sin(i*.03)*Math.min(1,Math.abs(i)/14),xd=i=>dm+1.4*Math.sin(i*.06+1)*Math.min(1,Math.abs(i)/10);function e1(i){let t=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,Je+.01,Je,3,1.5],e=[...t.map(h=>-h),0,...t.slice().reverse()],n=An("#c98350"),s=An("#9c4a30"),r=An("#3f9fd8"),o=An("#2f86c6"),a=gd,l=xd,c=[],f=[],m=[],d=[],x=(h,u,S,C,E)=>{let w=Math.abs(u)<Je+.1&&Math.abs(u)>Je-.1;c.push(Ue(h)+u+(w?vd(h,u<0?1:2):0),S,-(h-420));let y=Math.hypot(1,C);f.push(0,127/y,C/y*127,127),m.push(...E,255)},_=h=>{let u=c.length/3;h.forEach((S,C)=>e.forEach((E,w)=>{if(S(E),C&&w){let y=u+C*e.length+w,g=y-e.length,A=c[y*3+2]<c[g*3+2];d.push(...A?[g-1,g,y-1,g,y,y-1]:[g-1,y-1,g,g,y-1,y])}}))},v=h=>Math.abs(h)<=Je;if(i)_([-1,-.6,0,.6,1].map(h=>u=>x(a(u)+h*(l(u)-.1),u,.075,0,Math.abs(h)===1?r:o)));else for(let h of[-1,1])_([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([u,S,C],E)=>w=>x(a(w)+h*(l(w)+u),w,S<0?S:S*(v(w)?.45:1),C*h*(v(w)?.5:1),v(w)?E>2?s:pm:E>2?n:yd)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(f),col:new Uint8Array(m),idx:new Uint16Array(d)}}function _d(i,t,e,n,s,r){let o=(e+1)*n,a={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(e*(n-1)*6)},l=An(s),c=An(r),f=(m,d)=>{let x=Math.min(1,Math.max(0,m/e)),_=i(x),v=i(Math.min(1,x+.01)),h=i(Math.max(0,x-.01)),u=v[0]-h[0],S=v[1]-h[1],C=Math.hypot(u,S)||1,E=-.25+d/(n-1)*(Math.PI+.5),w=t(x,E);return[_[0]-S/C*Math.cos(E)*w,Math.sin(E)*w*.82,_[1]+u/C*Math.cos(E)*w]};for(let m=0,d=0,x=0;m<=e;m++)for(let _=0;_<n;_++,d++){let v=f(m,_),h=f(Math.max(0,m-.3),_),u=f(Math.min(e,m+.3),_),S=f(m,_-.3),C=f(m,_+.3),E=u.map((M,P)=>M-h[P]),w=C.map((M,P)=>M-S[P]),y=[E[1]*w[2]-E[2]*w[1],E[2]*w[0]-E[0]*w[2],E[0]*w[1]-E[1]*w[0]],g=Math.hypot(...y)||1;y=y.map(M=>M/g),y[1]<0&&_>0&&_<n-1&&(y=y.map(M=>-M));let A=Math.min(1,Math.max(0,1.15-v[1]/(t(.5,1.5)*.6)));a.pos.set(v,d*3),a.nrm.set([y[0]*127,y[1]*127,y[2]*127,127-A*45],d*4),a.col.set([...l.map((M,P)=>M+(c[P]-M)*A),255-A*105],d*4),m&&_&&(a.idx.set([d-n-1,d-1,d-n,d-n,d-1,d],x),x+=6)}return a}function n1(){let i=Us(77),t=[];for(let e=0;e<4;e++)for(let n=-64+i()*5;n<64;n+=6.4+i()*3.6){let s=gd(n)+((e-1.5)/1.9+(i()-.5)*.12)*(xd(n)-.6),r=1.5+i()*1.5,o=i()*9,a=(i()-.5)*.22,l=.2+i()*.1,c=Math.abs(n)<36,f=m=>.3*Math.sin((m*2-1)*2.4+o);for(let m of[0,1]){let d=r*(m?.78:1),x=m?-.3-l*.5:0;t.push({m:_d(_=>[-Math.cos(_*Math.PI)*d+x*.7,f(.5-.5*Math.cos(_*Math.PI))+x],(_,v)=>l*(m?1.05:1)*Math.sqrt(Math.sin(_*Math.PI))*(1-.25*Math.cos(_*Math.PI)**2)*(1+.13*Math.sin(_*9+o)+.08*Math.sin(_*17+v*2+o))+.004,c?11:7,c?6:5,m?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:Ue(s)+n,y:.075,z:-(s-420),r:a})}}for(let e of[-1,1])t.push({m:_d(n=>{let s=-66+n*132,r=gd(s)+e*(xd(s)+.04+.07*Math.sin(s*1.7+e));return[Ue(r)+s,-(r-420)]},(n,s)=>{let r=-66+n*132;return .25*(1+.16*Math.sin(r*2.1+e)+.12*Math.sin(r*3.3+e*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Zn(t)}function i1(){let i=[];for(let t of[-1,1])for(let e of[-1,1]){let n=dm+.35,s=15,r=_d(o=>{let a=ui+e*s1(n,s,o);return[Ue(a)+t*(Je-.3)+vd(a,t<0?1:2),-(a-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+t+e)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;i.push({m:r,y:-.13})}return i}var s1=(i,t,e)=>i+(t-i)*e;function La(i,t,e,n=t){let s=Us(i*7919+13),r=[2,3,5].map(_=>[_,s()*6.283,.13/Math.sqrt(_)*(.6+.8*s())]),o=18,a=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],l=[],c=[],f=[],m=[];a.forEach(([_,v,h],u)=>{for(let S=0;S<=o;S++){let C=S/o*Math.PI*2,E=_*r.reduce((y,[g,A,M])=>y+M*Math.sin(g*C+A),1),w=Math.hypot(1,h);if(l.push(Math.cos(C)*E,v*e,Math.sin(C)*E*.8),c.push(Math.cos(C)*h/w*127,127/w,Math.sin(C)*h/w*127,127),f.push(...u<2?n:t,u?255:190),u&&S<o){let y=u*(o+1)+S,g=y-o-1;m.push(g,y,g+1,g+1,y,y+1)}}});let d=l.length/3,x=(a.length-1)*(o+1);l.push(0,e*.92,0),c.push(0,127,0,127),f.push(...t,255);for(let _=0;_<o;_++)m.push(x+_,d,x+_+1);return{n:d+1,pos:new Float32Array(l),nrm:new Int8Array(c),col:new Uint8Array(f),idx:new Uint16Array(m)}}function Sd(i,t,e=Ns){let n=i.length,s=new Float32Array(n*12),r=new Float32Array(n*8),o=new Uint16Array(n*6);i.forEach(({name:l,x:c,z:f,s:m},d)=>{let x=e[l]*m,_=t.indexOf(l),v=_%4/4,h=1-(_>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([u,S],C)=>{s.set([c+u*x,.02,f+S*x],(d*4+C)*3),r.set([v+(u+1)/8,h-(S+1)/8],(d*4+C)*2)}),o.set([0,2,1,0,3,2].map(u=>u+d*4),d*6)});let a=new kn;return a.setAttribute("position",new _n(s,3)),a.setAttribute("uv",new _n(r,2)),a.setIndex(new _n(o,1)),a.computeBoundingSphere(),a}function bd(i,t){let n=[],s=[],r=[],o=[],a=[30,50,70,90,110,130,155,190,240,320];a.forEach((c,f)=>{for(let m=0;m<=40;m++){let d=m/40*Math.PI*2;if(n.push(Math.sin(d)*c,-.3,-Math.cos(d)*c),s.push(0,127,0,127),r.push(...i,255),f<a.length-1&&m<40){let x=f*41+m,_=x+40+1;o.push(x,x+1,_,_,x+1,_+1)}}});let l=new te(Re({pos:new Float32Array(n),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),t);return l.frustumCulled=!1,l.renderOrder=-8,l}function mm(i,t,e){let n={ground:ce({ground:!0,lump:.5}),floor:ce({ground:!0,tracks:!0,lump:.5}),dunes:ce({round:!0,lump:.55,freq:.085}),stuff:ce({lump:.5,freq:.24}),back:ce({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:ce({foam:!0,round:!0,lump:.6,freq:.3}),shade:$n(e,.6)};n.shade.depthTest=!1,n.dunes.uniforms.uTint=n.floor.uniforms.uTint=n.ground.uniforms.uTint;let s=new de;i.add(s);let r=ce({water:!0,lump:.5}),o=ce({ground:!0,lump:.4}),a=Object.keys(Ns),l=[],c=[],f=null,m=An("#3f97cc"),d=An("#7cc3e6");for(let w=0;w<Ve/we;w++){let y=Us(1e3+w*77),g=[],A=[],M=[],P=[],L=[],D=Us(500+w*131),N=(H,et,ht,Et,q,ot,gt=.25)=>{for(let p=0;p<12;p++){let St=y()*we,_t=w*we+St,xt=et*(ht+(Et-ht)*Math.pow(y(),1.4)),lt=q+(ot-q)*y(),st=Ue(_t)+xt,Nt=-St,Gt=(H.startsWith("gum")?5.5:1.6)*lt;if(!(hm(_t,xt)||Math.abs(xt)-Math.abs(Zi(_t))*2<ht-.5||g.some(_e=>Math.hypot(_e.x-st,_e.z-Nt)<Gt+_e.room))){g.push({n:H,x:st,z:Nt,s:lt,r:(y()-.5)*gt*2,tint:.94+y()*.1,room:Gt*.6}),Ns[H]&&A.push({name:H,x:st,z:Nt,s:lt});return}}},U=()=>y()<.5?-1:1,V=H=>H[Math.floor(y()*H.length)];for(let H of[-1,1])if(D()<.75){let et=D()*we,ht=w*we+et,Et=H*(34+D()*22),q=.8+D()*.6;if(Math.abs((ht%Ve+Ve)%Ve-ui)<32)continue;let ot=Ue(ht)+Et;g.push({x:ot,z:-et,room:11*q}),P.push({x:ot,z:-et,s:q,r:(D()-.5)*.9}),A.push({name:"dune",x:ot,z:-et,s:q})}for(let H=0;H<13;H++){let et=D()*we,ht=w*we+et,Et=1.6+D()*D()*5,q=D()<.5?-1:1,ot=q*(Je+3.6+Et*1.3+D()*34);if(Math.abs((ht%Ve+Ve)%Ve-ui)<14+Et*1.3||Math.abs(ot)-Math.abs(Zi(ht))*Et<Je+Et*1.3)continue;let gt=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(D()*4)];M.push({m:La(w*20+H,gt,.15/Et),x:Ue(ht)+ot,z:-et,s:Et,r:D()*6})}for(let H=0;H<5;H++){let et=(H+.2+D()*.6)*we/5,ht=w*we+et,Et=.7+D()*.9,q=(D()-.5)*2*(H%2?9:3.6);hm(ht,q)||(L.push({m:La(w*9+H+700,m,.06/Et,d),x:Ue(ht)+q,z:-et,s:Et,r:D()*6,y:.012}),c.push({s:ht,o:q,r:Et}))}for(let H=0;H<6;H++)N(V(["gum1","gum2","gum3"]),H%2?1:-1,12,52,.85,1.2);for(let H=0;H<13;H++)N("spinifex",U(),11,34,.8,1.45,3);for(let H=0;H<4;H++)N(V(["rock1","rock2"]),H%2?1:-1,12.8,28,.7,1.7);N("mound",U(),13,26,.9,1.3);for(let H=0;H<26;H++){let et=y()*we,ht=w*we+et,Et=U(),q=Et*(Je+.5+y()*y()*6.5),ot=.12+y()*.24,gt=y()<.5?[205,98,62]:[240,188,138];Math.abs(ht-ui)<13||g.push({n:"crumb",c:gt,x:Ue(ht)+q,y:ot*.25,z:-et,s:ot,r:y()*6,room:0})}let tt=new de,z=["","Far"].map(H=>{let et=new de,ht=new te(Re(Zn([{m:Md(w,H?24:60)},...M,...w===Math.floor(ui/we)?i1():[]])),n.floor);if(ht.renderOrder=-7,et.add(ht,new te(Re(Zn(g.filter(Et=>Et.n).map(({n:Et,c:q,...ot})=>{let gt=t[Et+H];return{...ot,m:q?{...gt,col:gt.col.map((p,St)=>(St&3)===3?p:q[St&3])}:gt}}))),n.stuff)),P.length){let Et=new te(Re(Zn(P.map(q=>({...q,m:t["dune"+H]})))),n.dunes);Et.renderOrder=-1,et.add(Et)}return tt.add(et),et}),Y=new te(Sd(A,a),n.shade);if(Y.renderOrder=-4,tt.add(Y),w===Math.floor(ui/we)&&(f=new te(Re(n1()),n.foam),f.frustumCulled=!1,tt.add(f)),w===Math.floor(ui/we))for(let H of[!1,!0]){let et=new te(Re(e1(H)),H?r:n.ground);et.renderOrder=H?-5:-6,tt.add(et)}let G=new te(Re(Zn(L)),o);G.renderOrder=-5,G.visible=!1,tt.add(G),s.add(tt),l.push({g:tt,detail:z,pool:G})}let x=Us(5),_=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([w,y,g])=>_.push({m:t["hill"+y],x:Math.sin(w)*265,z:-Math.cos(w)*265,y:5,s:g,r:-w}));let v=new de;for(let w of _){let y=new te(Re(Zn([w])),n.back);y.renderOrder=-9,v.add(y)}let h=[];for(let w=0;w<11;w++){let y=w/11*6.283+x()*.3-.2,g=(w%3?30:48)+x()*20;h.push({m:t[w%2?"cloud1":"cloud2"],x:Math.sin(y)*270,y:g,z:-Math.cos(y)*270,s:1.5+x()*1,r:-y})}let u=new te(Re(Zn(h)),ce({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));u.frustumCulled=!1;let S=bd(yd,n.ground),C=!1,E=!1;return u.renderOrder=-9,s.add(v,u,S),{root:s,ground:n.ground,clouds:u.material,pools:c,foggy(w){E=w,v.visible=u.visible=!w},rainy(w){for(let y of l)y.pool.visible=C||w},update(w,y,g,A=!1,M=!1){let P=A?380:130,L=A?-240:-we-40,D=A?-360:-we-18;for(let U=0;U<l.length;U++){let V=M?w-(U+1)*we:U*we-w;V-=Math.floor((V+P)/Ve)*Ve;let tt=l[U],z=V>62||V<L;tt.g.position.z=M?V+we-w:-(w+V),tt.g.visible=C||(E?V<Pr+8&&V>D:V<300&&V>D),tt.detail[0].visible=C||!z,tt.detail[1].visible=C||z}let N=f.parent.position.z-y.z;f.visible=C||(A||M?N>-62&&N<220:N>-220&&N<62),v.position.set(y.x*.85,0,y.z),S.position.set(y.x,0,y.z),u.position.copy(v.position),u.rotation.y=g*.002},showAll(w){C=w,w&&(v.visible=u.visible=!0);for(let y of l)y.pool.visible=w;for(let y of l)y.g.traverse(g=>{g.frustumCulled=!w})}}}var{sin:Ua,cos:Fa,abs:hi,min:vm,max:r1,floor:hu,PI:wd,hypot:gm}=Math,o1=(i,t,e)=>r1(t,vm(e,i)),ym=An("#8cc04c"),a1=[ym,An("#a86d47"),An("#93593a"),An("#c18a5c")],xm=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],Lr=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],Nr=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],Oa=(i,t)=>{let e=hi(((i-t)%Ve+Ve)%Ve);return Math.min(e,Ve-e)},_m=(i,t)=>Oa(i,Ir)<17&&hi(t)<24||Oa(i,Ro)<14&&t>2&&t<15||Oa(i,Na)<14&&hi(t)<9||Nr.some(e=>Oa(i,e.at)<5&&hi(t)<19)||Lr.some(e=>Oa(i,e.at)<7&&hi(t)<14),Dr=(i,t,e)=>{let n=An(gs[t]),s=An(e),r=i.col.slice();for(let o=0;o<r.length;o+=4)hi(r[o]-n[0])+hi(r[o+1]-n[1])+hi(r[o+2]-n[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...i,col:r}},l1="#f37fb4",c1="#a67be2",u1="#5ea9ee",h1=24,d1=54,f1=150,p1={bloom:["petal",l1,c1,u1,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]};function Mm(i,t,e){Da(1);let n=new de;i.add(n);let s={ground:ce({ground:!0,lump:.5}),floor:ce({ground:!0,tracks:!0,lump:.5}),dunes:ce({round:!0,lump:.55,freq:.085}),stuff:ce({lump:.5,freq:.24}),back:ce({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:$n(e,.6),melt:[0,1,2,3].map(()=>ce({lump:.5,freq:.24,melt:!0}))};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=ce({ground:!0,lump:.4}),o=Object.keys(Pa),a=[],l=[],c=An("#3f97cc"),f=An("#7cc3e6"),m={};for(let M of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let P of["","Far","Dot"]){let L=p1[M];m[M+P]=L?L.slice(1).map(D=>Dr(t[M+P],L[0],D)):[t[M+P]]}let d=(M,P)=>({...M,col:M.col.map((L,D)=>(D&3)===3?L:P[D&3])});for(let M=0;M<Ve/we;M++){let P=Us(3100+M*91),L=Us(900+M*137),D=[],N=[],U=[],V=[],tt=[],z=()=>P()<.5?-1:1,Y=(ot,gt,p,St,_t,xt,lt,st)=>{for(let Nt=0;Nt<14;Nt++){let Gt=P()*we,_e=M*we+Gt,jt=gt*(p+(St-p)*Math.pow(P(),1.35)),Ne=_t+(xt-_t)*P(),Tt=Ue(_e)+jt,Lt=-Gt,qt=lt*Ne;if(!(_m(_e,jt)||hi(jt)-hi(Zi(_e))*2<p-.5||D.some(Ot=>gm(Ot.x-Tt,Ot.z-Lt)<qt+Ot.room))){D.push({n:ot,away:hi(jt)>h1,v:hu(P()*m[ot].length),x:Tt,z:Lt,s:Ne,r:st===void 0?P()*6.28:(P()-.5)*st+(P()<.3?wd:0),tint:.95+P()*.08,room:qt*.6}),N.push({name:ot,x:Tt,z:Lt,s:Ne});return}}};if(M===5){let ot=M*we+26,gt=-23,p=Ue(ot)+gt;D.push({n:"can",v:0,x:p,z:-26,s:1.5,r:.5,tint:1,room:8}),N.push({name:"can",x:p,z:-26,s:1.5})}for(let ot of[-1,1])if(L()<.8){let gt=L()*we,p=M*we+gt,St=ot*(36+L()*22),_t=.8+L()*.6,xt=Ue(p)+St;if(D.some(lt=>gm(lt.x-xt,lt.z+gt)<18))continue;V.push({x:xt,z:-gt,s:_t,r:(L()-.5)*.9,tint:.97+L()*.06}),D.push({x:xt,z:-gt,room:10*_t})}for(let ot=0;ot<13;ot++){let gt=L()*we,p=M*we+gt,St=1.6+L()*L()*5,_t=(L()<.5?-1:1)*(Je+3.6+St*1.3+L()*34);hi(_t)-hi(Zi(p))*St<Je+St*1.3||U.push({m:La(M*20+ot+400,xm[hu(L()*4)],.15/St),x:Ue(p)+_t,z:-gt,s:St,r:L()*6})}for(let ot=0;ot<5;ot++){let gt=(ot+.2+L()*.6)*we/5,p=M*we+gt,St=.7+L()*.9,_t=(L()-.5)*2*(ot%2?9:3.6);_m(p,_t)||(tt.push({m:La(M*9+ot+900,c,.06/St,f),x:Ue(p)+_t,z:-gt,s:St,r:L()*6,y:.012}),l.push({s:p,o:_t,r:St}))}let G=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let ot=0;ot<14;ot++)Y(G[(ot*3+M)%8],ot%2?1:-1,ot<9?12:24,ot<9?24:56,.88,1.2,ot<9?2.9:3.6,1);for(let ot=0;ot<2;ot++)Y("toadstool",ot%2?1:-1,13.5,30,.6,1.25,3);for(let ot=0;ot<8;ot++)Y("tuft",z(),12.2,38,.8,1.4,1.5);for(let ot=0;ot<5;ot++)Y("clover",z(),11.5,24,.75,1.25,1.4,1.4);M%2&&Y("ladybird",z(),12,15.5,1.1,1.5,1.4);for(let ot=0;ot<16;ot++){let gt=P()*we,p=M*we+gt,St=z()*(Je+.5+P()*P()*5.5),_t=.14+P()*.26;D.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][hu(P()*3)],x:Ue(p)+St,y:_t*.25,z:-gt,s:_t,r:P()*6,room:0})}let H=new de,et=["","Far","Dot"].map(ot=>{let gt=ot&&"Far",p=new de,St=new te(Re(Zn([{m:Md(M,ot?24:60,a1,!1)},...U])),s.floor);if(St.renderOrder=-7,p.add(St),V.length){let _t=new te(Re(Zn(V.map(xt=>({...xt,m:d(t["dune"+gt],xm[1])})))),s.dunes);_t.renderOrder=-1,p.add(_t)}return H.add(p),p}),ht=[0,1].map(ot=>["","Far","Dot"].map(gt=>{let p=new te(Re(Zn(D.filter(St=>St.n&&-St.z>=we/2==!!ot).map(({n:St,c:_t,v:xt,away:lt,...st})=>({...st,m:_t?d(t[St+(gt&&"Far")],_t):m[St+(gt||(lt?"Far":""))][xt]})))),s.stuff);return H.add(p),p})),Et=new te(Sd(N,o,Pa),s.shade);Et.renderOrder=-4,H.add(Et);let q=new te(Re(Zn(tt)),r);q.renderOrder=-5,q.visible=!1,H.add(q),n.add(H),a.push({g:H,detail:et,halves:ht,pool:q})}Da(0);let x=Us(8),_=new de,v=18,h=2*wd,u=(M,P,L)=>{let D=[],N=[],U=[],V=[];for(let Y=0;Y<=4;Y++){let G=M+(P-M)*Y/4;[[L-2,.2],[L-1.4,0],[L+1.4,0],[L+2,-.6]].forEach(([H,et],ht)=>{if(D.push(Ua(G)*268,H,-Fa(G)*268),N.push(-Ua(G)*120,-et*127,Fa(G)*120,90),U.push(248,239,225,ht?235:190),Y&&ht){let Et=Y*4+ht,q=Et-4;V.push(q-1,Et-1,q,q,Et-1,Et)}})}return{n:D.length/3,pos:new Float32Array(D),nrm:new Int8Array(N),col:new Uint8Array(U),idx:new Uint16Array(V)}};for(let M=0;M<v;M++){let P=h/v,L=-P/2,D=P/2,N=[{m:u(L,D,13)},{m:u(L,D,27)}];for(let V=0;V<6;V++){let tt=L+(V+.5)/6*(D-L);N.push({m:t.picket,x:Ua(tt)*266,z:-Fa(tt)*266,y:-4+x()*1.2,s:1.95+x()*.1,r:-tt+(x()-.5)*.06})}for(let V=0;V<2;V++){let tt=L+(V+.5)/2*(D-L),z=238+V%2*11,Y=1.85+x()*.45;N.push({m:t.hedge,x:Ua(tt)*z,z:-Fa(tt)*z,y:1+x()*2,s:Y,r:-tt+(x()<.5?wd:0)+(x()-.5)*.12,tint:.92+x()*.1})}let U=new te(Re(Zn(N)),s.back);U.renderOrder=-9,U.rotation.y=-(M+.5)*P,_.add(U)}let S=[];for(let M=0;M<11;M++){let P=M/11*6.283+x()*.3,L=(M%3?36:54)+x()*20;S.push({m:t[M%2?"cloud1":"cloud2"],x:Ua(P)*275,y:L,z:-Fa(P)*275,s:1.5+x()*1,r:-P})}let C=new te(Re(Zn(S)),ce({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));C.frustumCulled=!1,C.renderOrder=-8.9;let E=bd(ym,s.ground);n.add(_,C,E);let w=!1,y=!1,g=.35,A=[null,null];return{root:n,ground:s.ground,clouds:C.material,pools:l,foggy(M){y=M,_.visible=C.visible=!M},rainy(M){for(let P of a)P.pool.visible=w||M},update(M,P,L,D=!1,N=!1){let U=D?380:130,V=D?-240:-we-40,tt=D?-370:-we-18;for(let z=0;z<a.length;z++){let Y=N?M-(z+1)*we:z*we-M;Y-=hu((Y+U)/Ve)*Ve;let G=a[z],H=Y>140||Y<V-60?2:Y>50||Y<V?1:0;G.g.position.z=N?Y+we-M:-(M+Y),G.g.visible=w||(y?Y<Pr+8&&Y>tt:Y<330&&Y>tt),G.detail.forEach((et,ht)=>{et.visible=w||ht===H}),G.halves.forEach((et,ht)=>{let Et=Y+(N?1-ht:ht)*we/2,q=Et>f1||Et<V-60?2:Et>d1||Et<V?1:0,ot=Et>tt+we/2;if(q!==et.use){let p=vm(q,et.use);et.melt=null,Et>0&&hi(q-et.use)===1&&(A[p]&&(A[p].melt=null),A[p]=et,et.melt={p,t:L}),et.use=q}let gt=et.melt?(L-et.melt.t)/g:1;if((w||!(gt>=0&&gt<1))&&(et.melt=null),et.forEach((p,St)=>{p.visible=w||St===q&&ot,w||(p.material=s.stuff)}),et.melt){let p=et.melt.p,St=o1(q===p?gt:1-gt,.01,.99);[0,1].forEach(_t=>{let xt=et[p+_t];xt.visible=ot,xt.material=s.melt[p*2+_t],xt.material.uniforms.uMelt.value=_t?-St:St})}})}_.position.set(P.x*.85,0,P.z),E.position.set(P.x,0,P.z),C.position.copy(_.position),C.rotation.y=L*.002},showAll(M){w=M,M&&a[0].halves[0].forEach((P,L)=>{P.material=s.melt[L]}),M&&(_.visible=C.visible=!0);for(let P of a)P.pool.visible=M;for(let P of[...a.map(L=>L.g),_])P.traverse(L=>{L.frustumCulled=!M})}}}var Io=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],Ur=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],Or=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Di={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},Co={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},Fr={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},Po={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},Lo=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),Td=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],xs=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),Ed=i=>i[0]<<16|i[1]<<8|i[2],m1=(i,t)=>xs(i).map(e=>Math.round(t>1?e+(255-e)*(t-1):e*t));function Ad(i){let t={},e=new Map,n=d=>t[d]||(t[d]=Re(i[d])),s={},r=56,o=.76,a=d=>Math.floor((d/o+1)*r/2),l=d=>{if(s[d])return s[d];let{pos:x,idx:_}=i[d],v=s[d]=new Float32Array(r*r).fill(9);for(let h=0;h<_.length;h+=3){let[u,S,C]=[_[h]*3,_[h+1]*3,_[h+2]*3],E=(y,g)=>Math.hypot(x[y]-x[g],x[y+2]-x[g+2]),w=Math.min(24,Math.ceil(Math.max(E(u,S),E(S,C),E(C,u))/(o/r)));for(let y=0;y<=w;y++)for(let g=0;g<=w-y;g++){let A=y/w,M=g/w,P=1-A-M,L=a(x[u]*P+x[S]*A+x[C]*M),D=a(x[u+2]*P+x[S+2]*A+x[C+2]*M);L>=0&&D>=0&&L<r&&D<r&&(v[D*r+L]=Math.min(v[D*r+L],x[u+1]*P+x[S+1]*A+x[C+1]*M))}}return v},c={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},f=(d,x)=>{let _=`${d}<${x}`;if(t[_])return t[_];let v=i[d.slice(0,-3)],h=v.pos.slice(),[u,S,C]=c[x],E=d==="hairBunHat"?1:d==="hairMohawkHat"?.56:S;for(let w=0;w<h.length;w+=3){let y=h[w+1],g=Math.hypot(h[w],h[w+2]);if(!(y<=u))if(g<E){let A=Math.min(1,C/g);h[w]*=A,h[w+2]*=A,h[w+1]=Math.min(y,u+.05)}else h[w+1]=u+.09*Math.tanh((y-u)/.09)}return t[_]=Re({...v,pos:h})},m=(d,x)=>{if(c[x])return f(d,x);let _=`${d}<${x}`;if(t[_])return t[_];let v=l(x),h=i[d].pos.slice();for(let u=0;u<h.length;u+=3){let S=a(h[u]*1.015),C=a(h[u+2]*1.015);if(S<0||C<0||S>=r||C>=r)continue;let E=9;for(let w=-1;w<2;w++)for(let y=-1;y<2;y++)S+w>=0&&C+y>=0&&S+w<r&&C+y<r&&(E=Math.min(E,v[(C+y)*r+S+w]));h[u+1]=Math.min(h[u+1],E-.012)}return t[_]=Re({...i[d],pos:h})};return{get(d,x,_){let v=x?Object.keys(x):[];if(!v.length)return n(d);let h=d+JSON.stringify(x)+(_||""),u=e.get(h);if(u)return u;let S=_?m(d,_):n(d),C=new Map(v.map(w=>[Ed(xs(gs[w])),x[w]])),E=new Uint8Array(i[c[_]?d.slice(0,-3):d].col);for(let w=0;w<E.length;w+=4){let y=C.get(E[w]<<16|E[w+1]<<8|E[w+2]);y&&(E[w]=y[0],E[w+1]=y[1],E[w+2]=y[2])}return u=new kn,u.setAttribute("position",S.attributes.position),u.setAttribute("nrm",S.attributes.nrm),u.setAttribute("col",new _n(E,4,!0)),u.setIndex(S.index),u.boundingSphere=S.boundingSphere,e.set(h,u),u}}}var du=(i,t)=>{let e={};for(let n in i.paint||{})e[n]=xs(gs[i.paint[n]]);if(t)for(let n in i.dye||{})e[n]=m1(t,i.dye[n]);return e},fu=(i,t)=>{let e=Di[t.hat];return e&&e.m?i.get(e.m,du(e,Or[t.dye])):null};function Ba(i,t,{seated:e=!1}={}){let n=new de,s=new de,r=new de,o=new de,a=h=>{let u=new te(i.get("face"),t);return u.frustumCulled=!1,h.add(u),u},l=a(n);n.add(s);let c=a(s);s.add(r,o),r.position.y=.98;let f=a(r),m=a(r),d=a(r),x=a(o),_=[-1,1].map(h=>{let u=a(s);return u.position.set(h*.27,.9,0),u});l.visible=!e,m.scale.set(1.015,1,1.015);let v={root:n,chest:s,head:r,legs:l,arms:_,back:o,hat:d,look:null,kind:null,wear(h,u){v.look=h;let S=Fr[h.top]||Fr.tee,C=Po[h.legs]||Po.pants,E=Or[h.dye],w=du(S,E),y=xs(Io[h.skin]);c.geometry=i.get(S.m,w),l.geometry=i.get(C.m,C.bare?{...du(C,E),skin:y}:du(C,E));let[g,A]=S.arm,M=P=>w[P]||xs(gs[P]);_.forEach(P=>{P.geometry=i.get("arm",{shirt:M(g),skin:A?M(A):y})}),f.geometry=i.get("face",{skin:y,cheek:y.map((P,L)=>Math.round(P*[.98,.76,.83][L]))}),v.kind=S.back||null,x.visible=!!S.back&&!e,x.visible&&(x.geometry=i.get("back"+S.back[0].toUpperCase()+S.back.slice(1),S.back==="cape"?{}:w),o.position.set(...sm[S.back])),v.setHat(u?null:fu(i,h),(Di[h.hat]||{}).over,(Di[h.hat]||{}).m)},air(h,u){if(!d.visible)return;let S=h>.02;if(d.position.y=.66*h+(S?.025*Math.sin(u*3)*h:0),d.rotation.set(.1*h,0,.1*h*Math.sin(u*2.1)),S===v.up)return;v.up=S;let C=Co[v.look.hair],E=S?null:(Di[v.look.hat]||{}).over;m.visible=!!C&&E!=="all",m.visible&&(m.geometry=i.get(E==="top"?C+"Hat":C,{hair:xs(Ur[v.look.tint])},E==="top"&&Di[v.look.hat].m))},setHat(h,u,S){v.up=!1,d.visible=!!h,h&&(d.geometry=h);let C=Co[v.look.hair],E=h?u:null;if(m.visible=!!C&&E!=="all",m.visible&&(m.geometry=i.get(E==="top"?C+"Hat":C,{hair:xs(Ur[v.look.tint])},E==="top"&&S)),e&&h&&v.open)d.scale.y=1,d.position.y=0;else if(e&&h){let w=h.boundingBox||(h.computeBoundingBox(),h.boundingBox),y=w.max.y>.76?.31/(w.max.y-.45):1;d.scale.y=y,d.position.y=.45*(1-y)}},sway(h,u){x.visible&&(v.kind==="cape"?o.rotation.set(-.02-u*.022-.05*Math.sin(h*9),0,.03*Math.sin(h*5)):v.kind!=="pack"?o.rotation.set(.05*Math.sin(h*7),.28*Math.sin(h*5),0):o.rotation.set(0,0,0))}};return v}var di=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(i=>({id:i})),Br=100,za=20,Ji=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function Sm(i,t){let e=(a,l)=>{let c=i.get(a),f=Ed(xs(gs[l])),m=t[a].col,d=[],x=[],_=c.index.array;for(let v=0;v<_.length;v+=3){let h=_[v]*4;(Ed([m[h],m[h+1],m[h+2]])===f?d:x).push(_[v],_[v+1],_[v+2])}return[d,x].map(v=>{let h=new kn;for(let u of["position","nrm","col"])h.setAttribute(u,c.attributes[u]);return h.setIndex(v),h})},[n,s]=e("uteFront","teal"),[r,o]=e("uteBack","tray");return{panels:n,front:s,tray:r,back:o}}function bm(){let i=["teal","tray"].map(e=>{let n=ce({lump:.45,freq:.36,paint:!0});return n.userData.own=xs(gs[e]).map(s=>s/255),n}),t=e=>{let n=Ji.find(r=>r.id===e)||Ji[0],s=xs(n.c).map(r=>r/255);i.forEach((r,o)=>{let a=o===1&&!n.kind,l=a?r.userData.own:s;r.uniforms.uTint.value.set(...l.map((c,f)=>(c/r.userData.own[f])**2)),r.uniforms.uKind.value=a?0:n.kind||0})};return t("teal"),{mats:i,set:t}}var wm="outback-treasure-hunt",Rd=()=>11+Math.floor(Math.random()*2),Cd=()=>21+Math.floor(Math.random()*14),Bt={coins:0,owned:[],looks:Td.map(i=>({...i})),ute:"teal",dry:4,mist:Rd(),ride:Cd(),won:[],toys:[],bare:1,found:0,place:0},ir=(i,t)=>Number.isInteger(i)&&i>=0&&i<t?i:0,g1=(i,t)=>{i=i&&typeof i=="object"?i:{};let e=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:t[n];return{hat:e("hat",Di),hair:e("hair",Co),top:e("top",Fr),legs:e("legs",Po),skin:ir(i.skin,Io.length),tint:ir(i.tint,Ur.length),dye:i.dye===void 0?t.dye:ir(i.dye,Or.length)}};try{let i=JSON.parse(localStorage.getItem(wm));if(i&&typeof i=="object"){Bt.coins=Number.isInteger(i.coins)&&i.coins>=0?Math.min(i.coins,Br):0;let t=[...Lo,...Ji].filter(n=>n.price).map(n=>n.id);Bt.owned=Array.isArray(i.owned)?t.filter(n=>i.owned.includes(n)):[],Bt.found=ir(i.found,2),Bt.place=ir(i.place,Bt.found+1),i.dry!==void 0&&(Bt.dry=ir(i.dry,6)),Number.isInteger(i.mist)&&(Bt.mist=ir(i.mist,13)),Number.isInteger(i.ride)&&(Bt.ride=ir(i.ride,36));let e=n=>Array.isArray(n)?di.map(s=>s.id).filter(s=>n.includes(s)):[];Bt.won=e(i.won),Bt.toys=i.bare===1?e(i.toys).filter(n=>Bt.won.includes(n)):[],Bt.looks=Td.map((n,s)=>g1(Array.isArray(i.looks)?i.looks[s]:null,n)),Ji.some(n=>n.id===i.ute&&(!n.price||Bt.owned.includes(n.id)))&&(Bt.ute=i.ute)}}catch{}var pu=0,zr=()=>{clearTimeout(pu),pu=0;try{localStorage.setItem(wm,JSON.stringify(Bt))}catch{}},sr=()=>{pu||(pu=setTimeout(zr,1500))};addEventListener("pagehide",zr);document.addEventListener("visibilitychange",()=>{document.hidden&&zr()});var Me,Fs,No;function Do(){if(Me){Me.state==="suspended"&&Me.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Me=new i,Fs=Me.createGain(),Fs.gain.value=.5,Fs.connect(Me.destination);let t=Me.createOscillator(),e=Me.createOscillator(),n=Me.createBiquadFilter(),s=Me.createGain(),r=Me.createOscillator(),o=Me.createGain();t.type="sawtooth",t.frequency.value=52,e.type="triangle",e.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),t.connect(n),e.connect(n),n.connect(s),s.connect(Fs),t.start(),e.start(),r.start(),No={o1:t,o2:e,g:s,putt:r,pg:o}}function Pd(i,t){if(!Me)return;let e=Me.currentTime;No.g.gain.setTargetAtTime(i?.075:0,e,.2),No.pg.gain.setTargetAtTime(i?.025:0,e,.2),No.o1.frequency.setTargetAtTime(50+t*16,e,.12),No.o2.frequency.setTargetAtTime(100+t*32,e,.12),No.putt.frequency.setTargetAtTime(12+t*5,e,.12)}function Te(i,t,e,n,s="sine",r=1){if(!Me)return;let o=Me.currentTime+t,a=Me.createOscillator(),l=Me.createGain();a.type=s,a.frequency.setValueAtTime(i,o),r!==1&&a.frequency.exponentialRampToValueAtTime(i*r,o+e),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(Fs),a.start(o),a.stop(o+e+.02)}var x1=[523,587,659,784,880,1047,1175,1319,1568,1760],gu=i=>{let t=x1[i%10];Te(t,0,.12,.3,"triangle"),Te(t*1.5,.07,.35,.28,"triangle"),Te(t*3,.07,.25,.06)},or=()=>Te(260,0,.12,.16,"sine",2.2),Ki=()=>Te(150,0,.12,.2,"sine",.6),Os=()=>{Te(420,0,.09,.3,"triangle",1.5),Te(840,.06,.16,.2,"triangle")},Hr=()=>[523,659,784,1047,784,1047,1319].forEach((i,t)=>{Te(i,.18+t*.1,t===6?.6:.16,.24,"triangle"),Te(i/2,.18+t*.1,.16,.12,"square")}),Em=i=>{Me&&(i?Me.suspend():Me.resume())},mu,kr,Id=()=>{if(!mu){mu=Me.createBuffer(1,Me.sampleRate,Me.sampleRate);let t=mu.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}let i=Me.createBufferSource();return i.buffer=mu,i.loop=!0,i};function ka(i){if(!(!Me||!kr&&i<.01)){if(!kr){let t=Id(),e=Me.createBiquadFilter(),n=Me.createBiquadFilter(),s=Me.createGain();n.type="highpass",n.frequency.value=700,e.type="lowpass",e.frequency.value=4200,s.gain.value=0,t.connect(n),n.connect(e),e.connect(s),s.connect(Fs),t.start(),kr={g:s,v:0}}Math.abs(i-kr.v)<.02&&(i>0||kr.v===0)||(kr.v=i,kr.g.gain.setTargetAtTime(i*.13,Me.currentTime,.25))}}function Tm(i=1){if(!Me)return;let t=Me.currentTime,e=Id(),n=Me.createBiquadFilter(),s=Me.createGain();e.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,t),n.frequency.exponentialRampToValueAtTime(90,t+3),s.gain.setValueAtTime(1e-4,t),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),t+r)),e.connect(n),n.connect(s),s.connect(Fs),e.start(t,Math.random()*.5),e.stop(t+3.4)}function Si(i,t,e,n,s,r=1){if(!Me)return;let o=Me.currentTime+i,a=Id(),l=Me.createBiquadFilter(),c=Me.createGain();l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(s,o+t),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(e,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(c),c.connect(Fs),a.start(o,Math.random()*.5),a.stop(o+t+.02)}var xu=()=>{Si(0,.7,.5,1800,500,.7),Si(.08,.5,.25,3500,1200,.8)},Ld=()=>{Te(150,0,.55,.3,"sawtooth",.7),Te(226,.02,.5,.14,"triangle",.7)},Nd=()=>{Si(0,.12,.7,900,300,2),Te(120,0,.14,.4,"triangle",.5),Si(.14,.08,.4,700,300,2)},Dd=()=>{for(let i=0;i<4;i++)Si(.45+i*.32,.12,.35,650,350,2)},Ud=()=>{for(let i=0;i<6;i++)Si(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},Uo=()=>{Si(0,.25,.4,400,1500,3),Te(180,.02,.2,.35,"sine",2.6),Te(520,.2,.12,.25,"triangle",1.5)},Ha=()=>{Te(440,0,.16,.22,"triangle",.8),Te(330,.15,.3,.22,"triangle",.7)},Am=i=>{for(let t=0;t<i;t++)Te(1500+t*379%900,.06+t*.07,.14,.12,"triangle")},_u=i=>{for(let t=0;t<i;t++)Te(1100-t*60,t*.11,.12,.2,"triangle");Te(1320,i*.11+.05,.4,.25,"triangle"),Te(1980,i*.11+.05,.35,.12)},Rm=()=>{Te(190,0,.6,.12,"sawtooth",1.7),Si(0,.5,.12,500,900,6)},vu=()=>[1047,1319,1568,2093,2637,3136].forEach((i,t)=>Te(i,.35+t*.07,.5,.13)),Cm=()=>{Te(300,0,1.1,.25,"triangle",4),Te(303,0,1.1,.15,"sine",4)},Pm=i=>{Te(i?74:86,0,.13,.42,"sine",.55),Si(0,.06,.1,420,200,1)},Im=()=>{for(let i=0;i<11;i++)Te(170+i*9,i*.085,.07,.1+i*.018,"triangle",.7)},Lm=()=>{Si(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((i,t)=>Te(i,.04+t*.055,.5,.15,"triangle"))},rr;function Va(i){if(!(!Me||!rr&&i<.02)){if(!rr){let t=Me.createOscillator(),e=Me.createOscillator(),n=Me.createGain(),s=Me.createBiquadFilter(),r=Me.createGain();t.type="sawtooth",t.frequency.value=128,e.frequency.value=7,n.gain.value=9,e.connect(n),n.connect(t.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,t.connect(s),s.connect(r),r.connect(Fs),t.start(),e.start(),rr={o:t,g:r,v:0}}Math.abs(i-rr.v)<.015&&(i>0||rr.v===0)||(rr.v=i,rr.g.gain.setTargetAtTime(i*.075,Me.currentTime,.08),rr.o.frequency.setTargetAtTime(118+i*52,Me.currentTime,.1))}}var Nm=()=>{Te(190,0,.5,.16,"sawtooth",1.9),Te(196,.02,.5,.12,"triangle",1.9)},Fd=()=>[620,740,660,800,700,900].forEach((i,t)=>Te(i,.18+t*.075,.09,.14,"triangle",1.25)),Od=()=>{Te(120,0,.4,.26,"sawtooth",1.8),Te(300,.3,.22,.2,"triangle",.6),Te(180,.46,.25,.22,"triangle",1.7)},Dm=()=>Te(900,0,.75,.2,"triangle",.3),Um=()=>Te(330,0,.22,.24,"triangle",2.1),Fm=()=>{Si(0,.07,.6,1600,500,1),Te(700,0,.09,.3,"triangle",.4)},Om=()=>{Te(380,0,.35,.2,"sine",1.9),Si(0,.2,.12,900,2200,1)},yu=()=>{Dd(),Te(294,.5,.28,.22,"triangle",1.25),Te(392,.85,.5,.24,"triangle",.85)},Bm=()=>{Si(0,.9,.35,1500,420,1.6),Te(250,0,.6,.12,"sawtooth",.6)},Fo=()=>{Te(210,0,.32,.3,"triangle",2.4),Te(330,.16,.22,.2,"sine",1.7)};var{min:_1,max:bi,abs:_s,sin:Ye,cos:Bd,exp:kd,floor:zm,atan2:v1,PI:ii}=Math,vs=(i,t,e)=>i<t?t:i>e?e:i,Oo=(i,t,e)=>i+(t-i)*e,zd=(i,t)=>1-kd(-i*t),ar=i=>(i=vs(i,0,1),i*i*(3-2*i)),Vr=(i=0,t=0,e=0)=>new it(i,t,e);function km({scene:i,M:t,blob:e,G:n,act:s,X:r,Z:o,seen:a,camera:l,next:c,onward:f,met:m}){let d=new de;i.add(d);let x=ce({lump:.55,freq:.45,round:!0}),_=ce({lump:.4,freq:.6,round:!0}),v=(Tt,Lt,qt)=>{let Ot=new te(Tt,Lt);return Ot.frustumCulled=!1,qt.add(Ot),Ot},h=new Hn(1,1);h.rotateX(-ii/2);let u=Tt=>{let Lt=v(h,$n(e,Tt),d);return Lt.renderOrder=-3,Lt.position.y=.07,Lt},S=1.3,C=4.5,E=new de;E.rotation.order="YXZ",E.scale.setScalar(S),d.add(E),v(Re(t.beeBody),x,E);let w=Re(t.beeWing),y=[0,1].map(Tt=>{let Lt=v(w,_,E);return Lt.position.set(Tt?-.42:.42,.74,0),Lt}),g=u(.95),A=Vr(),M=Vr(),P=Vr(),L=Vr(),D=Vr(),N=null;function U(Tt,Lt){let qt=n.mode==="title",Ot=qt?Lr[0]:c(Lr,30);if(E.visible=g.visible=!!Ot&&(qt||_s(Ot.at-n.run)<a()),!E.visible)return N=null,0;(!N||N.b!==Ot)&&(N={b:Ot,lock:null,how:null,t:0,said:!1},A.set(r(Ot.at)+Ot.side*7,5,o(Ot.at+1))),P.copy(A);let Ae=Ot.side,re=Ot.at-n.run,k=(re-C)/bi(n.speed,4),De=3.5,oe=ii,ue=0,pt=0;if(qt)L.set(.64+.03*Ye(Lt*.7),.36+.05*Ye(Lt*1.9),.5).unproject(l).sub(l.position).normalize().multiplyScalar(17).add(l.position),L.distanceTo(A)>8&&A.copy(L),De=7,oe=v1(A.x-l.position.x,A.z-l.position.z)+.35*Ye(Lt*.8),ue=.14*Ye(Lt*2.6);else if(N.how){let rt=N.t+=Tt;if(N.how==="fed"&&rt<2.6){let at=rt-N.wait,wt=bi(n.run+9,Ot.at-14);L.set(r(wt)+Ae*3.2+(at>0?1.7*Ye(at*5.2):0),4.4+(at>0?1.4*(1-Bd(at*5.2)):0),o(wt)),De=at>0?9:6,ue=at>0?.4*Ye(at*11):0}else if(N.how==="hit"&&rt<1.9){let at=ar(rt/.7),wt=n.run+C+.2+8.3*at;L.set(r(wt)+Oo(N.lock,n.o*.4+3.4*Ye(rt*4.4),at),2+2.8*ar(rt/.45)+.6*at*Ye(rt*8),o(wt+1.5*at*Bd(rt*4.4))),De=60,ue=.55*Ye(rt*4.4+1.5)}else if(N.how==="miss"&&rt<.8){let at=N.lock-n.o;L.set(r(Ot.at)+N.lock+(at<0?-1:1)*bi(0,2.75-_s(at)),1.15,o(Ot.at)),De=14,oe=ii+rt*9,ue=.4*Ye(rt*20)}else L.set(r(bi(Ot.at,n.run+16))+Ae*26,15,o(bi(Ot.at,n.run+16))),De=1.7,oe=Ae>0?-ii/2:ii/2}else if(n.riding||!f()||m.has(Ot)){N.lock=null,N.said=!1;let rt=ar((26-re)/14);L.set(r(Ot.at)+Ae*Oo(6.6,4.6,rt)+.6*Ye(Lt*3),5+.5*rt+.4*Ye(Lt*2.3),o(Ot.at+1)),ue=.3*rt*Ye(Lt*7)}else if(k>2.5)L.set(r(Ot.at)+Ae*(6.4+.9*Ye(Lt*.9)),5+.45*Ye(Lt*2),o(Ot.at+1));else if(k>.95){N.said||(N.said=!0,Nm());let rt=ar((2.5-k)/.9);L.set(r(Ot.at)+Oo(Ae*6.4,n.o*.7+Ae*1.6,rt),5.2+1.7*rt+.25*Ye(Lt*9),o(Ot.at+1)),De=5,ue=.28*rt*Ye(Lt*13),pt=-.25*rt}else{N.lock===null&&(N.lock=vs(n.o+n.vo*.12,-6.5,6.5),D.copy(A),D.z-=o(Ot.at));let rt=vs((.95-k)/.95,0,1),at=rt*rt*(2.2-1.2*rt);if(L.set(Oo(D.x,r(Ot.at)+N.lock,ar(rt*1.15)),Oo(D.y,2,at),o(Ot.at)+Oo(D.z,0,rt)),De=60,pt=-.75*Ye(_1(1,rt*1.2)*ii),re<C+.1){let wt=_s(n.o-N.lock)<2.3?"hit":"miss";m.add(Ot),N.how=wt,N.t=0,wt==="hit"?(s.spill(),s.hop(3),n.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(L.set(r(Ot.at)+N.lock,.3,o(Ot.at)),7),Ki(),s.count("beemiss")),L.copy(A)}}A.lerp(L,zd(De,Tt));let ve=vs((A.x-P.x)/bi(Tt,.001)*.05,-.6,.6);E.position.copy(A);let Ht=(oe-E.rotation.y)%(2*ii);Ht>ii&&(Ht-=2*ii),Ht<-ii&&(Ht+=2*ii);let Jt=zd(8,Tt);E.rotation.y+=Ht*Jt,E.rotation.z+=(ue+ve-E.rotation.z)*Jt,E.rotation.x+=(pt-E.rotation.x)*Jt;let I=.3+.62*Ye(Lt*47);y[0].rotation.z=I,y[1].rotation.z=ii-I;let b=A.y/Tn[1],W=vs(4.4-A.y*.3,1.6,3.8);return g.position.x=A.x-Tn[0]*b*.5,g.position.z=A.z-Tn[2]*b*.5,g.scale.set(W,1,W),qt?0:vs(1.15-_s(re)/34,0,1)*(N.lock!==null&&!N.how?1.4:1)}let V=8,tt=1.16,z=1.12,Y=new de;d.add(Y);let G=["#f58cc2","#a67be2","#5ea9ee"].map(Tt=>Re(Dr(t.grubSeg,"grub",Tt))),H=v(Re(Dr(t.grubHead,"grub","#f58cc2")),_,Y),et=(Tt,Lt,qt)=>{let Ot=new Xi(Tt,Lt,qt);return Ot.frustumCulled=!1,Y.add(Ot),Ot};H.rotation.order="YXZ";let ht=G.map(Tt=>et(Tt,_,3)),Et=et(h,$n(e,.8),V+1),q=Array.from({length:V+1},(Tt,Lt)=>({row:Lt?ht[Lt%3]:null,at:zm((Lt-1)/3),sq:0,v:0,x:0,y:0})),ot=new We,gt=new wn,p=Vr(),St=Vr(0,1,0);Et.renderOrder=-3,ht.forEach((Tt,Lt)=>{Tt.count=q.filter(qt=>qt.row===Tt).length});let _t=null,xt=.7;function lt(Tt,Lt){let qt=n.mode==="title",Ot=qt?null:c(Nr,24);if(Y.visible=!!Ot&&_s(Ot.at-n.run)<a(),!Y.visible){_t=null;return}if(!_t||_t.g!==Ot){_t={g:Ot,o:-8.5,over:null,t:0,shy:0,f:n.f};for(let W of q)W.sq=W.v=0}let Ae=Ot.dir,re=(n.run-Ot.at)*n.f,k=-re/bi(n.speed,4);_t.f!==n.f&&!(n.turn>0)&&(_t.f=n.f,_s(re)>5&&(_t.over=null,_t.t=0));let De=Nr.indexOf(Ot),oe=0;n.f<0?oe=re>8||_t.o>xt+.4?1.6:0:re<-9?oe=vs((xt-_t.o)/bi(k-.7,.15),0,2.4):re>8&&(oe=1.6),_t.o+=oe*Tt,_t.over===null&&re>-4.6&&(_t.over=!n.riding&&Ae*n.o<_t.o+2&&Ae*n.o>_t.o-11,_t.over||s.count("dodge")),_t.over&&_t.t===0?re<-2.2?(n.y=bi(n.y,.75*ar((re+4.6)/2.4)),n.vy=0,n.nose=.42):(_t.t=.001,n.y=bi(n.y,.75),n.vy=6.6,n.nose=0,s.party(1.1),Fo(),Fd(),s.count("bounce")):_t.t>0&&(_t.t+=Tt);let ue=_t.over===!1&&re>-8&&re<5?bi(0,_t.o+2.1-Ae*n.o):0;_t.shy+=(ue-_t.shy)*zd(14,Tt);let pt=Lt*5.2,ve=vs(oe,0,1),Ht=_t.t>0?kd(-_t.t*1.6):0,Jt=o(Ot.at),I=r(Ot.at);q.forEach((W,rt)=>{let at=_t.o-_t.shy*kd(-rt*.5)-(rt?1.36+(rt-1)*tt:0)-.1*Ye(pt-rt*.8)*ve,wt=I+Ae*at,vt=_t.over&&re>-3.4&&re<2.8&&_s(Ae*at-n.o)<1.7?.42*ar((re+3.4)/1.6):0;W.v+=((vt-W.sq)*260-W.v*11)*Tt,W.sq+=W.v*Tt;let ft=vs(W.sq,-.25,.5),ct=Jt+.45*Ye(rt*.75+.6)*(rt?1:0),Rt=.16*bi(0,Ye(pt-rt*.8))*ve+Ht*.3*_s(Ye(_t.t*13-rt*.7));W.x=wt,W.y=Rt,p.set(z*(1+ft*.55),z*(1-ft),z*(1+ft*.55)),W.row?W.row.setMatrixAt(W.at,ot.compose(M.set(wt,Rt,ct),gt.setFromAxisAngle(St,-Ae*ii/2),p)):(H.position.set(wt,Rt,ct),H.scale.copy(p)),Et.setMatrixAt(rt,ot.compose(M.set(wt-.35,.07,ct-.2),gt.identity(),p.set(rt?2.5:2.9,1,rt?2.4:2.8)))});for(let W of[...ht,Et])W.instanceMatrix.needsUpdate=!0;let b=ar((re+24)/12)*(re<6?1:0);H.rotation.y=-Ae*ii/2*(1-b)+-Ae*ii*.92*b,H.rotation.x=.1*Ye(Lt*2.3)*ve,H.rotation.z=Ht*.25*Ye(_t.t*12),!(!n.riding||re<-3||re>3||_t.t)&&(_t.t=.001,Fd())}let st=58,Nt=["#f58cc2","#5ea9ee","#ffb04a"].map(Tt=>Re(Dr(t.flutter,"flutter",Tt))),Gt=Re(t.flutterBody),_e=[0,1,2].map(Tt=>{let Lt=new de,qt=[0,1].map(()=>v(Nt[Tt%3],_,Lt));return v(Gt,_,Lt),Lt.rotation.order="YXZ",d.add(Lt),qt[0].position.x=.05,qt[1].position.x=-.05,{g:Lt,w:qt,shade:u(.6)}}),jt=(Tt,Lt)=>{let qt=Ye(Tt*91.7+Lt*47.3)*9301.7;return qt-zm(qt)};function Ne(Tt,Lt){let qt=n.mode==="title"||n.back?130:8,Ot=Math.ceil((n.s-qt)/st),Ae=be.uWet.value>0;_e.forEach((re,k)=>{let De=Ot+((k-Ot)%3+3)%3,oe=(De%11+11)%11,ue=De*st;if(re.g.visible=re.shade.visible=!Ae&&_s(ue-n.s)<a(),!re.g.visible)return;let pt=Lt*.7+oe*2,ve=De%2?1:-1,Ht=Ue(ue)+ve*(8.6+1.2*jt(oe,1))+1.7*Ye(pt),Jt=3.4+1.6*jt(oe,2)+.7*Ye(pt*2.1)+.12*Ye(Lt*15+k),I=-ue+1.7*Bd(pt*.8),b=.95*_s(Ye(Lt*8.5+k*1.3))+.12;re.g.position.set(Ht,Jt,I),re.g.rotation.set(.5,pt*.6+oe,.2*Ye(pt)),re.g.scale.setScalar(1.15),re.w[0].rotation.z=b,re.w[1].rotation.z=ii-b,re.shade.position.set(Ht-Tn[0]*Jt*.6,.07,I-Tn[2]*Jt*.6),re.shade.scale.set(1.5,1,1.5)})}return{root:d,step(Tt,Lt){let qt=U(Tt,Lt);lt(Tt,Lt),Ne(Tt,Lt),Va(qt)},fresh(){N=_t=null,Va(0)},hungry(Tt){let Lt=N&&!N.how&&!m.has(N.b)&&E.visible?N.b:null,qt=Lt?(Lt.at-n.run-C)/bi(n.speed,4):9;return qt<Tt&&qt>.12?Lt:null},feed(Tt){N.how="fed",N.t=0,N.wait=Tt},mouth(Tt){return Tt.set(A.x,A.y-.5,A.z)},shift(Tt){A.z+=Tt},drift(Tt){return Nr.forEach((Lt,qt)=>{let Ot=Lt.at-n.run;Ot<34&&Ot>-5&&(Tt=n.plan.grub===qt?vs(Tt,-1,0)*Lt.dir:Lt.dir*5.6)}),Lr.forEach(Lt=>{let qt=Lt.at-n.run;qt<24&&qt>-3&&(Tt=0)}),Tt},showAll(Tt){for(let Lt of d.children)Lt.visible=Tt},test:{get fly(){return N},get walk(){return _t},bee:E,parts:q,p:A}}}var Gn=Ve*2+Na,hr=[{at:Ir,side:-1},{at:Ir+Ve,side:1}],ur=[{at:ui,sharks:1},{at:ui+Ve,sharks:2}],Bo=[{at:Ro},{at:Ro+Ve}],y1=["hatBush","hatCap","hatPink"];var Vd=i=>i.place?[]:ur,Hm=Gn-8.5,Mu=1.7,Vm=1,M1=8.5,Wa=2.5,Gm=5,{min:lr,max:Vn,abs:Jn,sin:he,cos:Su,exp:S1,atan2:b1,asin:w1,floor:Hd,PI:si,random:ys,sign:E1}=Math,Kn=(i,t,e)=>i<t?t:i>e?e:i,cr=(i,t,e)=>i+(t-i)*e,Ms=(i,t)=>1-S1(-i*t),wi=i=>(i=Kn(i,0,1),i*i*(3-2*i)),fi=(i=0,t=0,e=0)=>new it(i,t,e),Wm=[[hr[0],{...hr[0],at:Ir-Ve}],[ur[0],{...ur[0],at:ui-Ve}]],Xm=(i,t,e)=>i<t&&i>-e,bu=()=>be.uMist.value?Pr+12:290;function qm({scene:i,M:t,geo:e,bigShadow:n,greenShadow:s,blob:r,G:o,ptr:a,camera:l,act:c}){let f=(B,Z,mt)=>{let $=new te(e[B]||(e[B]=Re(t[B])),Z);return $.frustumCulled=!1,mt.add($),$},m=(B,Z=1,mt=Ca,$=n,It=2)=>{let At=mt[B]*Z,bt=new Hn(At*2,At*2),Vt=Object.keys(mt).indexOf(B),Q=bt.attributes.uv;bt.rotateX(-si/2);for(let Wt=0;Wt<4;Wt++)Q.setXY(Wt,(Vt%4+Q.getX(Wt))/4,(It-1-Hd(Vt/4)+Q.getY(Wt))/It);let ie=new te(bt,$n($,.66));return ie.position.y=.06,ie.renderOrder=-4,ie.frustumCulled=!1,i.add(ie),ie},d=(B,Z)=>o.back?B.findLast(mt=>mt.at<o.run+Z):B.find(mt=>o.run<mt.at+Z),x=B=>Jn(B.at-o.run)<bu(),_=()=>o.f>0&&!(o.turn>0),v=new Set,h=B=>Ue(o.s+B-o.run),u=B=>-(o.s+B-o.run),S=ce({lump:.5,freq:.2,round:!0}),C=ce({lump:.4,freq:.6,round:!0}),E=(B,Z,mt,$,It,At,bt)=>{let Vt=new de,Q=new de,ie=[fi(),fi(),fi(),fi()];i.add(Vt),f(B,S,Vt),f(Z,ce({lump:.5,freq:.2,round:!0,neck:ie}),Vt),Q.rotation.order="YXZ",Q.scale.setScalar(At),Vt.add(Q),f(mt,C,Q);let Wt=f($,C,Q),ne=f("hatBush",C,Q);return Wt.position.set(...It),ne.visible=!1,{root:Vt,head:Q,jaw:Wt,snack:ne,bend:ie,shades:bt}},w=m("snapPot",1,Pa,s,4),y=[E("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[m("dinoLeft"),m("dinoRight")]),E("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[w,w])],g=new Hn(1,1);g.rotateX(-si/2);let A=new te(g,$n(r,.85));A.renderOrder=-3,A.frustumCulled=!1,i.add(A);let M=fi(),P=fi(),L=fi(),D=fi(),N=fi(),U=null;function V(B,Z){let mt=o.place===1,$=y[o.place],It=$.root,At=$.head,{jaw:bt,snack:Vt,bend:Q}=$,ie=y[1-o.place];ie.root.visible=!1;for(let F of ie.shades)F.visible=!1;let Wt=o.mode==="title",ne=Wt?Wm[0].find(F=>Xm(F.at-o.run,80,bu())):d(hr,34);It.visible=!!ne&&x(ne);let yn=!Wt&&!o.riding&&_()&&!(ne&&v.has(ne));if($.shades.forEach((F,K)=>{F.visible=It.visible&&(mt||(ne.side<0?K===0:K===1))}),A.visible=It.visible,!It.visible){U=null;return}let ke=ne.side,Rn=h(ne.at)+ke*10.6,fn=u(ne.at+2.6),pn=h(ne.at);(!U||U.d!==ne)&&(U={d:ne,t:99,how:null,lock:null},M.set(pn+ke*6.5,7.2,u(ne.at-1)),Vt.visible=!1),It.position.set(Rn,mt?0:.06*he(Z*1.7),fn),It.rotation.y=im[ke>0?0:1],$.shades.forEach(F=>{F.position.x=Rn,F.position.z=fn});let qe=(ne.at+1.3-o.run)/Vn(o.speed,4);c.mateHead(N);let mn=3,en=mt?.16+.14*Vn(0,he(Z*2.2)):.08+.05*he(Z*2),Nn=mt?.1*he(Z*1.6):0;if(P.set(pn+ke*(6.2+.7*he(Z*.9)),7.1+.35*he(Z*1.3),u(ne.at-1)),L.copy(N),!Wt&&o.riding){let F=wi((26-(ne.at-o.run))/14)*wi((o.run-ne.at+24)/6+1);qe<2.6&&!U.said&&(U.said=!0,(mt?Od:Ld)()),L.set(h(o.run+3)+o.o,4,u(o.run+3)),P.lerp(D.set(pn+ke*Vn(4.4,ke*o.o+2.6),4.9+.25*he(Z*5),u(ne.at-1)),F),mn=4.5,en+=.3*F*Jn(he(Z*6)),Nn=.12*F*he(Z*7)}else if(!yn&&!U.how)U.lock=null,U.said=!1,!Wt&&Jn(ne.at-o.run)<30&&(en+=.12*Vn(0,he(Z*5)),Nn+=.1*he(Z*3));else if(!U.how){let F=K=>ke*Kn(ke*K,0,4.5);if(qe<2.7&&qe>.72)U.said||(U.said=!0,(mt?Od:Ld)()),P.set(pn+F(o.o)+ke*.5,5.3+.2*he(Z*6),u(ne.at-.6)),mn=4.5,en=.35+.15*he(Z*7);else if(qe<=.72){U.lock===null&&(U.lock=F(o.o+o.vo*.12),U.rear=0),U.rear+=B,en=.85;let K=Jn(o.o-U.lock),J=mt&&o.hat?K<2.9?"hat":"miss":K<1.3?"hit":K<2.9&&o.hat?"hat":"miss";qe>.42?(P.set(pn+U.lock+ke*.8,6.4,u(ne.at-.2)),mn=9):(mn=13,qe>.14||J==="miss"?P.set(pn+U.lock,J==="miss"?1.9:4.6,u(ne.at)-.5):(P.copy(N),P.x+=ke*.5,P.y+=J==="hat"?1.75:2,P.z-=.7),L.set(P.x,P.y-3,P.z+1.2)),J==="hat"&&qe<.26&&M.lerp(D.copy(N).add(tt[o.place]),wi(1-qe/.26)),qe<.09&&J==="hat"&&(en=.1),qe<=0&&z(ne,J)}}if(U.how){U.t+=B;let F=U.t;if(U.how==="hat"&&F<2.3){P.set(pn+ke*cr(1.5,3.2,wi(F)),cr(4.2,5.4,wi(F*1.4)),u(lr(ne.at+5.5,o.run+1.5+F*1.6))),mn=6,L.copy(l.position),en=F<.35?.1:.25+.25*he(F*20),Nn=.12*he(F*10);let K=F<1.6?1-Hd(Vn(0,F-.4)/.32)*.16:Vn(0,1-(F-1.6)*5);Vt.visible=K>.02,Vt.scale.setScalar(Vn(K,.01));let J=-1.15+.2*he(F*20),nt=.8*K;Vt.position.set(0,-.2-nt*Su(J),-1.75-.35*K-nt*he(J)),Vt.rotation.set(J,0,0)}else if(U.how==="fed"&&F<3.6){let K=F-U.wait;P.set(pn+ke*4.2,5.1+(K>0?.25*he(K*9):0),u(ne.at+.4)),mn=7,L.copy(K<0&&vt?vt.p:N),en=K<0?.95:K<.18?.06:K<2?.22+.24*he(K*20):.16,Nn=K>2?.22*he(K*10):.06*he(K*10),K>=0&&!U.ate&&(U.ate=!0,c.treat(M,3),c.party(1.2));let J=K<0?0:1-Hd(Vn(0,K-.25)/.36)*.24;Vt.visible=J>.05,Vt.scale.setScalar(Vn(J,.01)*1.05),Vt.position.set(0,-.14,-1.42),Vt.rotation.set(.1,0,.1*he(K*20))}else U.how==="miss"&&F<1.2?(P.set(pn+U.lock+ke*.4*wi(F*2),F<.45?1.8:3.4,u(ne.at)-.5),mn=8,L.set(P.x,F<.45?-1.5:1.5,P.z+2),Nn=F>.45?.5*he(F*24):0,en=.05+(F>.45?.2:0)):U.how==="hit"&&F<1.2?(P.set(pn+ke*3,5.6,u(ne.at+2)),mn=7,en=.2+.2*Jn(he(F*14))):Vt.visible=!1}M.lerp(P,Ms(mn,B)),M.y=Vn(M.y,.7),It.updateMatrixWorld(),D.copy(M),It.worldToLocal(D),At.position.copy(D);let Mn=D.x,an=D.y,Qi=D.z;D.copy(L),It.worldToLocal(D),D.x-=Mn,D.y-=an,D.z-=Qi,D.normalize();let Fi=Kn(b1(-D.x,-D.z),-1.5,1.5)*.8,gn=Kn(w1(Kn(D.y,-1,1)),-1.2,.4),Ti=Ms(10,B);At.rotation.y+=(Fi+Nn-At.rotation.y)*Ti,At.rotation.x+=(gn-At.rotation.x)*Ti,At.rotation.z=Nn*.6,bt.rotation.x+=(-en-bt.rotation.x)*Ms(22,B),Q[0].set(0,mt?2.7:3.55,mt?0:.1),Q[3].set(Mn,an,Qi);let Bs=At.rotation.y,zs=At.rotation.x;Q[2].set(Mn+he(Bs)*2.2*Su(zs),an+Vn(.5,-he(zs)*2.4+.5),Qi+Su(Bs)*2.2*Su(zs)),mt?Q[1].set(Mn*.05+.35*he(Z*1.3),7.2,Qi*.05):Q[1].set(Mn*.12,Vn(6.6,cr(6.6,an+.6,.35)),-2.9);let Se=M.y/Tn[1]*.6,R=Kn(3.8-M.y*.2,1.8,3.6);A.position.set(M.x-Tn[0]*Se,.07,M.z-Tn[2]*Se),A.scale.set(R,1,R)}let tt=[fi(0,1.75,-.7),fi(0,1.75,-.7)];function z(B,Z){v.add(B),U.how=Z,U.t=0,Nd(),Z==="hat"?(y[o.place].snack.geometry=e[o.hat],o.hat=null,o.lost=!0,o.shock=2,c.slow(2.6,1.9),Dd(),c.count("hat")):Z==="hit"?(c.hop(5),o.shock=1.2,c.slow(6,.7),c.spill(),c.count("hit")):(c.puffs(D.set(h(B.at)+U.lock,.3,u(B.at)),9),Ki(),c.count("miss"))}let Y=-3.4,G=ce({lump:.6,freq:.5,round:!0}),H=ce({lump:.5,freq:.35,round:!0}),et=[0,1].map(()=>{let B=new de;f("shark",H,B),i.add(B);let Z=f("foam",G,i);return B.rotation.order="YXZ",{g:B,f:Z,o:4,dir:1,y:Y,vy:0,v:0,turn:-si/2,pitch:0,froth:0,duck:null,duckT:0}}),ht=2.25,Et=1.75,q=.02,ot=-.16,gt=null,p=new Set;function St(B,Z){if(o.place){for(let Q of et)Q.g.visible&&(Q.g.visible=Q.f.visible=!1,Q.y=Y,Q.vy=Q.froth=Q.pitch=0,Q.duck=null);return!1}let mt=o.mode==="title",$=mt?Wm[1].find(Q=>Xm(Q.at-o.run,100,170)):d(ur,26),It=ur.indexOf($),At=$&&Jn($.at-o.run)<100,bt=$&&v.has($)?$.side||1:0,Vt=!1;if(et.forEach((Q,ie)=>{if(Q.g.visible=!!At&&ie<$.sharks,Q.f.visible=Q.g.visible,!Q.g.visible){Q.y=Y,Q.vy=Q.froth=Q.pitch=0,Q.duck=null;return}let Wt=$.sharks>1?ie?1.7:-5.6:-5.2,ne=$.sharks>1?ie?5.6:-1.7:5.2,yn=($.at-o.run)*o.f,ke=gt&&gt.k===Q,Rn=cr(Wt,ne,.5+.5*he(Z*.8+ie*2.2)),fn=3.4;yn<-3&&(Rn=Kn(Rn,Wt,ne)),bt?(Rn=bt*($.sharks>1&&bt>0==(ie===0)?5.2:7.9),fn=7.5):!mt&&yn<40&&yn>-1&&(o.mode==="collect"?Rn=o.plan.cut===It&&ie===0?Kn(o.o,Wt,ne):$.sharks>1?ie?ne:Wt:o.dodge>0?Wt+1:ne-1:(Rn=Kn(o.o,Wt,ne),fn=$.sharks>1?2:2.4));let pn=Kn((Rn-Q.o)*3,-fn,fn);Q.v+=(pn-Q.v)*Ms(5,B),ke||(Q.o+=Q.v*B),Jn(Q.v)>.7&&(Q.dir=E1(Q.v)),!mt&&!Q.duck&&!(bt&&Jn(Q.o-o.o)>2.7)&&yn>-2&&(yn<9||(yn-2.6)/Vn(o.speed,4)<1.15)?(Q.duck=$,Q.duckT=0):Q.duck&&(Q.duck!==$||yn<-12||bt&&Jn(Q.o-o.o)>3.2)&&(Q.duck=null);let qe=$.at,mn=0,en=Q.y;if(ke){let gn=gt.t;mn=wi((gn-.12)/.6)*(1-wi((gn-1.6)/.55)),Q.y=cr(Y,ot+.05*he(gn*21),mn),Q.vy=0,qe=o.run+q,Q.dir=1,Q.turn=-si/2,Q.v=0,Q.o=o.o-.2+.45*mn*he(gn*10.5)}else{let gn=Q.duckT;Q.duck&&(Q.duckT+=B);let Ti=Q.duck?gn<.18?-.6:Y:bt?-1+.8*Jn(he(Z*5+ie*1.4)):-1.45+.65*he(Z*3.2+ie*2.6);Q.vy+=((Ti-Q.y)*42-13*Q.vy)*B,Q.y+=Q.vy*B}let Nn=-2.75,Mn=h(qe)+Q.o;(en-Nn)*(Q.y-Nn)<0&&c.drops(D.set(Mn,.2,u(qe)),9,2.4),Q.pitch+=(Kn((Q.y-en)/Vn(B,.001)*.1,-.55,.4)+mn*(.07+.045*he(gt?gt.t*10.5+1.2:0))-Q.pitch)*Ms(9,B);let an=Q.dir>0?-si/2:si/2;Q.turn+=Kn((an-Q.turn)*6,-4.5,4.5)*B,Q.g.position.set(Mn,Q.y,u(qe)),Q.g.rotation.set(Q.pitch,Q.turn+(ke?0:.12*he(Z*7+ie)),ke?0:.08*he(Z*3.1));let Qi=ke?mn>.1?1:0:Q.duck?Q.duckT<.3?1.15:yn>4.5?.55:0:1;Q.froth+=(Qi-Q.froth)*Ms(ke?7:9,B);let Fi=Q.froth;if(Q.f.visible=Fi>.02,Q.f.position.set(Mn,.06,u(qe)),Q.f.rotation.y=Q.turn,Q.f.scale.set(Fi*(1+.08*he(Z*9)),Fi*(1+.25*he(Z*7+ie)),Fi*(1+.05*he(Z*8+1))),Q.drip=(Q.drip||0)-B,Q.drip<0&&Q.y>-2.2&&(Q.drip=.07,c.drops(D.set(Mn+(ys()-.5)*1.4,.15,u(qe)+(ys()-.5)*.5),1,1.6,!0)),!mt&&!gt&&!p.has(It)&&_()&&o.run>=$.at-.25&&ie===$.sharks-1){p.add(It);let gn=!bt&&o.run<$.at+3&&et.slice(0,$.sharks).find(Ti=>Jn(Ti.o-o.o)<1.65);gn&&!o.riding?(gt={k:gn,t:0},Ud(),c.slow(1.3,2.4),o.shock=2.6,c.count("cut")):c.count("swim")}}),$&&Jn($.at-o.run)<10&&(Vt=!0),gt){let Q=gt.t;gt.t+=B;let ie=gt.t;for(let Wt of[.65,1.1,1.55])Q<Wt&&ie>=Wt&&Ud();Q<.7&&ie>=.7&&c.spill(),Q<ht&&ie>=ht&&Uo(),o.gap=ie<ht?Et*wi((ie-.02)/.3)+.03*he(ie*40):Et*(1-wi((ie-ht)/.16))-.14*he(Kn((ie-ht-.16)/.3,0,1)*si),Q<ht+.16&&ie>=ht+.16&&(c.hop(3.6),c.drops(D.set(h(o.run)+o.o,.3,u(o.run)),14,4)),ie>ht+.6&&(gt=null,o.gap=0)}return Vt}let _t=new de;i.add(_t),f("stall",ce({lump:.45,freq:.4,round:!0}),_t).scale.setScalar(Vm);let xt=m("stall",Vm),lt=y1.map((B,Z)=>{let mt=f(B,C,_t);return{n:B,m:mt,up:0,x:(Z-1)*1.42}}),st=null,Nt=f("hatBush",C,i);Nt.visible=!1;function Gt(B,Z){let mt=d(Bo,30);if(_t.visible=xt.visible=o.mode!=="title"&&!!mt&&x(mt),!_t.visible)return;_t.position.set(h(mt.at)+M1,0,u(mt.at)),xt.position.x=_t.position.x,xt.position.z=_t.position.z,o.stage==="go"&&o.lost&&!st&&_()&&mt.at+1-o.run<.4&&mt.at+1-o.run>-3&&(st={q:mt,t:0,pick:1,done:-1},o.stage="shop",document.body.classList.add("shop"),c.price(lr(Gm,Bt.coins)));let $=st&&st.done<0;if(st&&(st.t+=B),$&&a.seen){let It=_e();It>=0&&(st.pick=It)}if(lt.forEach((It,At)=>{let bt=$&&st.pick===At;It.up+=((bt?1:0)-It.up)*Ms(12,B),It.m.geometry=e[It.n],It.m.visible=!(st&&st.done>=0&&st.pick===At),It.m.position.set(It.x,.91+It.up*(.3+.14*Jn(he(Z*5))),.12),It.m.rotation.set(-.16,si+cr(.2*he(Z+At),.55*he(Z*3),It.up),0)}),st&&st.done>=0){let It=st.done;st.done+=B;let At=Kn((st.done-.35)/.7,0,1);c.mateHead(N,!0);let bt=lt[st.pick];At<1?(Nt.visible=!0,D.set(_t.position.x+bt.x,1.3,_t.position.z+.12).lerp(N,wi(At)),D.y+=he(At*si)*2.6,Nt.position.copy(D),Nt.rotation.set(0,si+wi(At)*si*5,0)):(Nt.visible=!1,o.hat||(o.hat=bt.n,o.lost=!1,c.party(1.4),gu(6))),st.done>1.9&&(st=null,o.stage="go",document.body.classList.remove("shop"))}}let _e=()=>{let B=-1,Z=.34;return lt.forEach((mt,$)=>{mt.m.getWorldPosition(D),D.y+=.62,D.project(l);let It=Math.hypot((D.x-a.x)*l.aspect,D.y-a.y);It<Z&&(Z=It,B=$)}),B},jt=new de,Ne=new de;i.add(jt),jt.scale.setScalar(Mu),jt.add(Ne),Ne.position.set(0,1.4,-1);let Tt=f("chestBase",ce({lump:.45,freq:.5,round:!0}),jt);Tt.geometry.computeBoundingBox();let Lt=Tt.geometry.boundingBox.max.x*Mu,qt=Tt.geometry.boundingBox.max.z*Mu;f("chestLid",ce({lump:.45,freq:.5,round:!0}),Ne);let Ot=m("chest",Mu),Ae=["#46a04a","#7dbb3c","#2f8a6b"],re=[["flowerPink","flowerPurple","flowerBlue"].map(B=>Re(t[B])),Ae.map(B=>Re(Dr(t.jungleLeaf,"jungle",B)))],k=9,De=re[0].map(B=>{let Z=new Xi(B,ce({lump:.4,freq:.8,glow:.05}),k);return Z.frustumCulled=!1,i.add(Z),Z}),oe=[],ue=9,pt={t:0,lid:0,vl:0,hopT:9},ve=new We,Ht=new wn,Jt=new Li,I=fi();function b(B,Z){for(let mt=0;mt<B;mt++)oe.push({x:(ys()-.5)*2.6,y:2.4,z:(ys()-.5)*1.2,vx:(ys()-.5)*8,vy:Z+ys()*4.5,vz:(ys()-.35)*6,r:ys()*6,w:(ys()-.5)*9,k:.55+ys()*.45,t:0});for(;oe.length>k*3;)oe.shift()}function W(B,Z){let mt=o.mode!=="title"&&Gn-o.run<bu();if(jt.visible=Ot.visible=mt,De.forEach(Q=>{Q.visible=mt&&oe.length>0}),!mt)return;o.stage==="gone"&&c.travel();let $=h(Gn),It=u(Gn);pt.t+=B,pt.hopT+=B,ue+=B,o.stage==="go"&&o.run>=Hm-.4&&(o.stage="chest",pt.t=0,document.body.classList.add("chest"),vu());let At=0,bt=0,Vt=0;if(o.stage==="chest"){let Q=pt.t%1.5;bt=Q<.5?.45*he(Q/.5*si):0,Vt=Q<.5?.05*he(Q*38):0,At=Q<.5?.12*he(Q/.5*si):0}if(o.stage==="open"&&(At=1.95,pt.t>1.5&&(o.stage="end",pt.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),c.ended())),o.stage==="end"&&(At=1.95),o.stage==="leap"&&(At=pt.t>Wa+.05?0:1.95,pt.t>Wa*.6&&!pt.stuck&&(pt.stuck=!0,Uo(),c.party(.9)),pt.t>Wa+.05&&!pt.shut&&(pt.shut=!0,pt.hopT=0,Ki(),vu(),b(12,5)),pt.t>Wa+1.4)){o.stage="gone";return}pt.hopT<.45&&(bt=.7*he(pt.hopT/.45*si),Vt=.07*he(pt.hopT*40)),pt.vl+=((At-pt.lid)*160-pt.vl*13)*B,pt.lid=Vn(0,pt.lid+pt.vl*B),Ne.rotation.x=-pt.lid,jt.position.set($,bt,It),jt.rotation.z=Vt,Ot.position.x=$,Ot.position.z=It,oe.forEach(Q=>{Q.t+=B;let ie=.16;(Q.y>ie||Q.vy>0)&&(Q.vy-=12*B,Q.x+=Q.vx*B,Q.y+=Q.vy*B,Q.z+=Q.vz*B,Q.r+=Q.w*B,Q.y<ie&&(Q.y=ie,Q.vy=Q.vy<-3?-Q.vy*.35:0,Q.vx*=.5,Q.vz*=.5,Q.vy||(Q.vx=Q.vz=0)))}),oe.forEach((Q,ie)=>{if(Q.vy>0)return;let Wt=.8*Q.k,ne=Ms(7,B);for(let Rn=0;Rn<ie;Rn++){let fn=oe[Rn];if(fn.vy>0)continue;let pn=Q.x-fn.x,qe=Q.z-fn.z,mn=Wt+.8*fn.k,en=Math.hypot(pn,qe)||.01;if(en>=mn)continue;let Nn=(mn-en)/en*.5*ne;pn=(pn||.01)*Nn,qe*=Nn,Q.x+=pn,Q.z+=qe,fn.x-=pn,fn.z-=qe}let yn=Lt+Wt-Jn(Q.x),ke=qt+Wt-Jn(Q.z);yn>0&&ke>0&&(yn<ke?Q.x+=(Q.x<0?-yn:yn)*ne*1.6:Q.z+=(Q.z<0?-ke:ke)*ne*1.6)}),De.forEach((Q,ie)=>{for(let Wt=0;Wt<k;Wt++){let ne=oe[Wt*3+ie];if(!ne)ve.makeScale(0,0,0);else{let yn=ne.y<=.17?1:0;ne.flat=(ne.flat||0)+(yn-(ne.flat||0))*Ms(8,B),ve.compose(D.set($+ne.x,ne.y,It+ne.z),Ht.setFromEuler(Jt.set(-1.35*ne.flat,0,ne.r)),I.setScalar(ne.k*lr(1,ne.t*6)))}Q.setMatrixAt(Wt,ve)}Q.instanceMatrix.needsUpdate=!0})}let rt=km({scene:i,M:t,blob:r,G:o,act:c,X:h,Z:u,seen:bu,camera:l,next:d,onward:_,met:v}),at={snag:f("snag",C,i),fish:f("fish",C,i),flower:f("flowerPink",C,i)},wt=3.2;for(let B in at)at[B].visible=!1;let vt=null,ft=0,ct=null,Rt=fi(),Yt=fi(),O=()=>{if(!_()||o.stage!=="go"||o.mode!=="collect"&&o.mode!=="both"||o.riding||gt||vt)return null;let B=Vn(o.speed,4),Z=U&&!U.how&&!v.has(U.d)&&y[o.place].root.visible?U.d:null,mt=Z?(Z.at+1.3-o.run)/B:9;if(mt<wt&&mt>.1)return{food:"snag",long:lr(.55,Vn(.12,mt*.7)),who:Z};if(o.place){let At=rt.hungry(wt);return At?{food:"flower",long:.5,who:At}:null}let $=ur.find(At=>o.run<At.at),It=$?($.at-o.run)/B:9;return $&&!v.has($)&&It<wt+.4&&It>.35?{food:"fish",long:.75,who:$}:null};function dt(){let B=O();return B?(c.hand(Rt),vt={...B,t:0,from:Rt.clone(),p:Rt.clone(),done:!1},v.add(B.who),Om(),c.count("fed"),B.food==="snag"?(U.how="fed",U.t=0,U.ate=!1,U.wait=B.long,y[o.place].snack.geometry=e.snag):B.food==="flower"?rt.feed(B.long):B.who.side=o.o>0?-1:1,!0):!1}function Mt(B,Z){let mt=O();ft+=((mt?1:0)-ft)*Ms(14,B),o.hold=!!mt,mt&&(ct=mt.food);for(let bt in at)at[bt].visible=!1;if(c.hand(Rt),ct&&ft>.03&&!vt){let bt=at[ct];bt.visible=!0,bt.scale.setScalar(.72*ft),bt.position.set(Rt.x,Rt.y+(ct==="flower"?.5:ct==="fish"?.42:.22)*ft+.06*he(Z*9),Rt.z),bt.rotation.set(ct==="fish"?1.2:0,ct==="fish"?0:.3,(ct==="fish"?.35:.16)*he(Z*(ct==="fish"?24:9)))}if(!vt)return;let $=at[vt.food],It=y[o.place].head;vt.t+=B;let At=lr(1,vt.t/vt.long);vt.food==="snag"?(P.set(0,-.14,-1.42),It.updateWorldMatrix(!0,!1),It.localToWorld(P)):vt.food==="flower"?rt.mouth(P):P.set(h(vt.who.at)+vt.who.side*7,.1,u(vt.who.at)),vt.done||(Yt.copy(vt.p),vt.p.lerpVectors(vt.from,P,At),vt.p.y+=he(At*si)*(vt.food==="fish"?3:1.5),$.visible=!0,$.scale.setScalar(cr(.72,1.05,At)),$.position.copy(vt.p),$.rotation.set(vt.t*9,vt.food==="fish"?si/2*-vt.who.side:0,0)),At>=1&&!vt.done&&(vt.done=!0,vt.food==="snag"?(Nd(),yu()):vt.food==="fish"?(xu(),yu(),c.drops(P,16,4),c.treat(D.copy(P).setY(1),3),c.party(1.2)):(yu(),c.treat(P,3),c.party(1.2))),vt.done&&vt.food==="flower"&&rt.root.visible&&vt.t<5?($.visible=!0,$.scale.setScalar(1),$.position.copy(P),$.position.y-=.35,$.rotation.set(.5,0,.3*he(Z*6))):vt.done&&(vt=null)}function Pt(B){if(o.stage==="shop"&&st&&st.done<0&&st.t>.5){if(B){let mt=_e();if(mt<0)return!0;st.pick=mt}let Z=lr(Gm,Bt.coins);return st.done=0,Nt.geometry=e[lt[st.pick].n],c.pay(Z,D.set(_t.position.x,2.4,_t.position.z)),_u(Z),c.price(0),!0}return o.stage==="chest"&&pt.t>.4?(o.stage="open",pt.t=0,pt.vl=6,Rm(),vu(),Hr(),b(k*3,6),c.burst(D.set(h(Gn),2.6,u(Gn)),26,6),c.party(2),!0):(o.stage==="open"&&(ue=0),o.stage!=="go")}return{press:Pt,skipShop(){st&&st.done<0&&(st=null,o.stage="go",document.body.classList.remove("shop"),c.price(0))},pick(B){st&&st.done<0&&(a.seen=!1,st.pick=Kn(st.pick+B,0,2),or())},fresh(){De.forEach((B,Z)=>{B.geometry=re[o.place][Z]}),rt.root.visible=o.place===1,rt.fresh(),v.clear(),vt=null,ft=0,ct=null,o.hold=!1;for(let B in at)at[B].visible=!1;U=null,gt=null,p.clear(),st=null,Nt.visible=y[0].snack.visible=y[1].snack.visible=!1,oe.length=0,pt={t:0,lid:0,vl:0,hopT:9};for(let B of et)B.o=4,B.y=Y,B.v=B.vy=B.froth=B.pitch=0,B.duck=null;o.gap=0},speed(B){if(o.stage!=="go")return 0;if(o.f<0)return B;let Z=mt=>{let $=mt-o.run;$>-3&&(B=lr(B,Vn($*1.5,.8)))};if(o.lost)for(let mt of Bo)o.run<mt.at+1.5&&Z(mt.at+1.2);return o.run>Gn-60&&Z(Hm+.2),B},edge(B){let Z=8.8,mt=($,It,At)=>{let bt=Jn($-o.run)-It;bt<28&&(Z=lr(Z,cr(At,8.8,wi(Kn(bt/28,0,1)))))};for(let $ of Bo)B>0&&mt($.at,5,5);for(let $ of hr)$.side===B&&mt($.at,9,7.2);for(let $ of Vd(o))mt($.at,9,7.2);return Z},drift(B){if(o.f<0)return B;if(o.run>Gn-45)return 0;if(o.lost){for(let Z of Bo)if(Jn(Z.at-6-o.run)<16)return 3.3}return o.mode!=="collect"?B:(hr.forEach(Z=>{Z.at-o.run<36&&o.run<Z.at+3&&(B=-Z.side*2)}),o.place?rt.drift(B):(ur.forEach((Z,mt)=>{let $=Z.at-o.run;$<40&&$>-4&&($>38&&(o.dodge=et[0].o>0?-1:1),B=o.plan.cut===mt?et[0].o:Z.sharks>1?0:3.3*o.dodge)}),B))},get lookAtStall(){return!!st},get friend(){return o.f>0&&y[o.place].root.visible&&M.z<u(o.run-6)?M:null},get cutting(){return!!gt},coinAt(B){if(!o.place)return 0;let Z=Nr.find(mt=>B>mt.at-26&&B<mt.at+9);return Z?Z.dir*4.4:0},get hungry(){return!!O()},feed:dt,shift(B){M.z+=B,rt.shift(B),vt&&(vt.from.z+=B,vt.p.z+=B)},busy(B){return[...hr,...o.place?Lr:ur].some(Z=>B>Z.at-42&&B<Z.at+14)},step(B,Z){Mt(B,Z),V(B,Z),o.place&&rt.step(B,Z);let mt=St(B,Z);return Gt(B,Z),W(B,Z),mt},leap(){return o.stage==="leap"?Kn(pt.t/Wa,0,1):o.stage==="gone"?1:-1},get choosing(){return o.stage==="end"&&pt.t>.4&&ue>.7},poke(){ue=0},dive(){this.choosing&&(o.stage="leap",pt.t=0,document.body.classList.remove("end"),document.body.classList.add("chest"),Cm())},camera(B,Z){if(st)return B.set(h(st.q.at)+5.9,3.1,u(st.q.at)+7.6),Z.set(h(st.q.at)+6.5,1.95,u(st.q.at)),!0;if(gt&&gt.t<ht+.15)return B.set(h(o.run)+o.o+8.2,4.2,u(o.run)+6.2),Z.set(h(o.run)+o.o-.3,1.2,u(o.run)+.2),!0;if(o.stage!=="go"&&o.stage!=="shop"){let mt=h(Gn),$=u(Gn);return o.stage==="end"?(B.set(mt+11.6,6,$+20.6),Z.set(mt-1.3,1.5,$+3.4)):(B.set(mt+9.6,5,$+16.2),Z.set(mt-1.2,2.3,$+3)),!0}return!1},hint(B){return o.stage==="chest"&&pt.t>1?(B.set(h(Gn)+.4,1.2,u(Gn)+1.6),!0):st&&st.done<0&&st.t>2.5&&!a.seen?(lt[st.pick].m.getWorldPosition(B),B.y+=.4,!0):!1},showAll(B){rt.showAll(B),B&&(rt.root.visible=!0);for(let Z of[A,...y.flatMap(mt=>[mt.root,mt.snack,...mt.shades]),...et.flatMap(mt=>[mt.g,mt.f]),_t,xt,Nt,...Object.values(at),jt,Ot,...De])Z.visible=B;B&&oe.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},test:{sharks:et,critters:rt,met:v,FOOD:at,hp:M,SIP:tt,BEASTS:y,get toss(){return vt},get bite(){return U},get shop(){return st},get chest(){return pt},petals:oe,hats:lt}}}var{sin:ri,cos:Ym,max:$m,min:T1,abs:Zm,exp:A1,PI:zo}=Math,Xa=(i=0,t=0,e=0)=>new it(i,t,e),qa=(i,t)=>1-A1(-i*t),Ya=(i,t,e)=>i+(t-i)*e,Jm=.55,Gd={mate:[0,2.76,.86],driver:[0,2.66,-.22]},R1=[[-1,-.9],[1,-.9],[-1,2],[1,2]],C1=[0,.5,.55,.05];function Km(i){let t=new de,e=new de,n=new de,s=new de,r=[Xa(),Xa(),Xa(),Xa()],o=ce({lump:.5,freq:.2,round:!0}),a=ce({lump:.4,freq:.6,round:!0}),l=(u,S,C)=>{let E=new te(i.get(u),S);return E.frustumCulled=!1,C.add(E),E};t.add(e,s),e.scale.setScalar(Jm),e.add(n),l("rideBody",o,n),l("dinoNeck",ce({lump:.5,freq:.2,round:!0,neck:r}),n);let c=new de;c.rotation.order="YXZ",n.add(c),l("dinoHead",a,c);let f=l("dinoJaw",a,c);f.position.y=-.08;let m=R1.map(([u,S])=>{let C=new de;return C.position.set(u,3,S),l("rideLeg",o,C),e.add(C),C}),d=l("saddle",ce({lump:.4,freq:.5,round:!0}),s),x=Xa(0,8.3,-4.9),_=0,v=0,h=0;return t.visible=!1,{root:t,deck:s,head:c,colour(u){d.geometry=i.get("saddle",{blanket:u})},step(u,S,{speed:C,steer:E,up:w,shock:y,party:g,look:A,dive:M=0,low:P=!1}){let L=T1(1,C/9),D=C>.4?.9+L*1.75:0,N=Math.floor(_*2);_+=D*u;let U=.12+.46*L,V=w>.4;m.forEach((et,ht)=>{let Et=(_+C1[ht])*2*zo,q=V?ht<2?Ya(.75,1.5,M):-.75:D?ri(Et)*U:0;et.rotation.x+=(q-et.rotation.x)*qa(V?9:30,u),et.position.y=3+(V||!D?0:$m(0,Ym(Et))*.42*L)});let tt=D?Zm(ri(_*2*zo+.6)):0,z=tt*.34*L+.05*ri(S*2.1);n.position.y=z,n.rotation.set(D?.035*L*ri(_*4*zo):0,0,.03*L*ri(_*2*zo)),s.position.y=z*Jm,s.rotation.set(n.rotation.x*.8,0,n.rotation.z*.8);let Y=.55*ri(S*.7)*$m(0,ri(S*.23)),G=A!==null?A:-E*1.5+Y;h+=(G-h)*qa(4,u),x.x+=(-ri(h)*2.6-x.x)*qa(5,u),x.y+=((y?9:(P?6.6:8.3)+.35*ri(_*4*zo)*L+.15*ri(S*1.4))-x.y)*qa(8,u),x.z=Ya(P?-5.3:-4.9,-4.2,Zm(ri(h))),M&&(x.x*=1-M,x.y=Ya(x.y,3.7,M),x.z=Ya(x.z,-7.2,M),h*=1-M),c.position.copy(x);let H=y?.35:-.12+.1*ri(_*4*zo+1)*L;return c.rotation.set(H,h*.9,.06*ri(S*1.9)),v+=((y||g?.55+.2*ri(S*14):.1+.05*ri(S*2.4))-v)*qa(14,u),f.rotation.x=-v,r[0].set(0,3.55,.1),r[3].copy(x),r[2].set(x.x+ri(h)*1.9,x.y+.7*(1-M),x.z+Ym(h)*2.2),r[1].set(x.x*.12,Ya(P?5.9:6.6,3.7,M),-2.7),D&&!V&&Math.floor(_*2)!==N}}}var{sin:Ss,exp:P1,max:I1,min:L1,PI:N1}=Math;function Qm(i,t,e){let n=ce({lump:.4,freq:.7,round:!0}),s={},r=(u,S,C=[0,0,0])=>{let E=new te(i.get(u),n);return E.position.set(...C),E.frustumCulled=!1,S.add(E),E},o=(u,S,C=[0,0,0])=>{let E=new de;return E.position.set(...C),E.visible=!1,S.add(E),s[u]={g:E,at:C,t:9},E};r("toySurf",o("surf",t)),r("toyDuck",o("duck",t)),r("toyTeddy",o("teddy",t)),r("toyHorns",o("horns",t)),r("toyPuss",o("cat",t)),r("toySunnies",o("sunnies",t)),r("toyGarland",o("flowers",e));let a=o("dog",e,[.5,1.07,1.72]),l=r("pup",a),c=r("pupHead",a,[0,.78,-.06]),f=r("pupTail",a,[0,.2,.33]);a.rotation.y=-.25;let m=o("flag",e,[-1,2.44,.14]);r("toyFlag",m);let d=o("balloons",e,[-1.08,1.5,2.5]);r("balloons",d);let x=o("pinwheel",e,[.96,2.44,.14]);r("pinStick",x);let _=r("pinWheel",x,[0,.9,.07]),v=o("rockets",e);r("toyRockets",v);let h=[-1.36,1.36].map(u=>r("flame",v,[u,1.18,2.1]));return{show(u){for(let{id:S}of di)s[S].g.visible=u.includes(S)},pop(u){let S=s[u];S.g.visible=!0,S.t=0},step(u,S,C,E,w){let y=L1(1,C/9),g=.2+.8*y;for(let{id:A}of di){let M=s[A];if(M.t>1.2)continue;M.t+=u;let P=M.t>1.2?1:I1(.01,1-P1(-M.t*6)*Math.cos(M.t*15)*1);M.g.scale.setScalar(P),M.g.position.set(M.at[0],M.at[1]+(M.at[1]?0:(1-P)*1.5),M.at[2])}a.visible&&(c.rotation.set(.1*Ss(S*2.3),w*.8,.1*Ss(S*1.3)),f.rotation.z=.7*Ss(S*13),l.rotation.z=-E*.25,a.position.y=s.dog.at[1]+.03*Math.abs(Ss(S*9))*y),m.visible&&m.rotation.set(.1*g+.05*Ss(S*7),.35*Ss(S*6)*g,.07*Ss(S*5)-E*.4),d.visible&&d.rotation.set(.32*g+.08*Ss(S*2.7),0,.12*Ss(S*2.1)-E*.6+.12),x.visible&&(_.rotation.z-=u*(1.2+C*1.1)),v.visible&&h.forEach((A,M)=>{A.scale.set(1,1,.45+.75*y+.18*Ss(S*31+M*2)),A.rotation.z=Math.floor(S*12+M)*1.3%(N1*2)})}}}var D1=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],Gr=(i,t)=>{let e=String(t);i.dataset.n!==e&&(i.dataset.n=e,i.setAttribute("aria-label",e),i.setAttribute("role","img"),i.replaceChildren(...[...e].map(n=>{let s=document.createElement("i"),r=D1[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var Qn=i=>document.getElementById(i),{sin:jn,cos:wu,PI:Wr,min:Eu,max:jm,exp:e0,abs:t0}=Math,Wd=(i,t)=>1-e0(-i*t),Tu=["hat","hair","top","legs"],U1={hat:Di,hair:Co,top:Fr,legs:Po};function n0({kit:i,near:t,blob:e,shadowMap:n,ute:s,paint:r,toys:o,onDone:a,onCoins:l,worn:c}){let f=new Sr,m=new qn(17,16/9,1,200),d=Qn("builder"),x=new te(new Hn(2,2),new En({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:be.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));x.renderOrder=-10,x.frustumCulled=!1,f.add(x);let _=ce({lump:.4,freq:.7,round:!0}),v=Ba(t,_),h=new te(i.get("stand"),ce({lump:.4,freq:.4,round:!0}));f.add(v.root,h);let u=new Hn(1,1);u.rotateX(-Wr/2);let S=new te(u,$n(e,.8));S.position.y=.012,S.renderOrder=-4,h.renderOrder=-8,f.add(S);let C=new ca(3.7,40);C.rotateX(-Wr/2);{let xt=C.attributes.position,lt=Ns.ute;for(let st=0;st<xt.count;st++)C.attributes.uv.setXY(st,(xt.getX(st)/lt+1)/8,1-(xt.getZ(st)/lt+1)/8)}let E=new te(C,$n(n,.8));E.renderOrder=-4,f.add(E);let w=new it(0,-1,0),y=new it,g=new wn,A=new it,M={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},P=(xt,lt)=>{let st=document.createElement("div");st.innerHTML=xt;let Nt=st.firstElementChild;return lt.appendChild(Nt),Nt},L=Tu.flatMap((xt,lt)=>[-1,1].map(st=>{let Nt=P(`<button class="arr r${lt} ${st<0?"l":""}" aria-label="${st<0?"previous":"next"} ${xt}"><img src="${d.dataset.arrow}" alt=""></button>`,d);return Nt.onclick=()=>ot(xt,st),Nt}));Tu.forEach((xt,lt)=>{let st=P(`<img class="what r${lt}" src="${d.dataset[xt]}" alt="">`,d);st.onclick=()=>ot(xt,1)});let D=Array.from({length:12},(xt,lt)=>{let st=P('<button class="tile"><i></i><span></span></button>',Qn("shelf"));return st.onclick=()=>p(lt),st}),U=["skin","tint","dye"].map(xt=>{let lt=Qn("pot-"+xt);return lt.onclick=()=>St(xt),lt}).map(xt=>{let lt=xt.querySelector("canvas"),st=lt.getContext("2d"),Nt=new Image,Gt="#fff",_e=()=>{if(!Nt.naturalWidth)return;let[jt,Ne]=[lt.width,lt.height];st.globalCompositeOperation="source-over",st.clearRect(0,0,jt,Ne),st.drawImage(Nt,0,0,jt,Ne),st.globalCompositeOperation="multiply",st.fillStyle=Gt,st.fillRect(0,0,jt,Ne),st.globalCompositeOperation="destination-in",st.drawImage(Nt,0,0,jt,Ne)};return Nt.onload=_e,Nt.src=lt.dataset.pot,jt=>{jt!==Gt&&(Gt=jt,_e())}}),V=[0,1,2].map(xt=>{let lt=Qn("who"+xt);return lt.onclick=()=>{M.who!==xt&&(H(),ht(xt),Os())},lt});Qn("done").onclick=()=>{H(),et(),a()},Qn("buy").onclick=_t,Qn("tabpaint").onclick=()=>tt(!1),Qn("tabtoys").onclick=()=>tt(!0);let tt=xt=>{M.box!==xt&&(H(),M.box=xt,M.back=!1,Os(),Et())},z=xt=>!xt.price||Bt.owned.includes(xt.id),Y=xt=>Lo.find(lt=>lt.id===xt&&!z(lt)),G=()=>M.who===2?Ji.find(xt=>xt.id===M.ute&&!z(xt)):M.look&&["hat","top","legs"].map(xt=>Y(M.look[xt])).find(Boolean);function H(){if(M.who===2)G()&&(M.ute=Bt.ute),Bt.ute=M.ute,r.set(M.ute);else if(M.look){for(let xt of["hat","top","legs"])Y(M.look[xt])&&(M.look[xt]=M.before[xt]);Bt.looks[M.who]=M.look}}let et=()=>zr();function ht(xt){M.who=xt,M.ute=Bt.ute,M.back=!1,xt<2?(M.look={...Bt.looks[xt]},M.before={...M.look},v.wear(M.look)):M.look=null,v.root.visible=xt<2,s.visible=xt===2,M.pop=0,d.classList.toggle("car",xt===2),V.forEach((lt,st)=>lt.classList.toggle("on",st===xt)),Et()}function Et(){let xt=M.who===2?Ji:Lo,lt=G(),st=M.who===2&&M.box;if(Qn("tabpaint").classList.toggle("on",!M.box),Qn("tabtoys").classList.toggle("on",M.box),D.forEach((Nt,Gt)=>{if(Nt.classList.toggle("toy",st),Nt.classList.toggle("shut",st&&!Bt.won.includes(di[Gt].id)),st){let{id:Tt}=di[Gt],Lt=Bt.won.includes(Tt),qt=Lt?Gt:12;Nt.firstChild.style.backgroundPosition=`${qt%7*100/6}% ${Math.floor(qt/7)*100}%, center`,Nt.classList.toggle("on",Lt&&c().includes(Tt)),Nt.lastChild.textContent="",delete Nt.lastChild.dataset.n,Nt.setAttribute("aria-label",Lt?Tt:"a present still to win");return}let _e=xt[Gt],jt=Gt+(M.who===2?12:0),Ne=M.who===2?M.ute===_e.id:Tu.every(Tt=>Tt==="hair"||M.look[Tt]===_e.wear[Tt]);Nt.firstChild.style.backgroundPosition=`${jt%6*20}% ${Math.floor(jt/6)*100/3}%`,Nt.classList.toggle("on",Ne),z(_e)?(Nt.lastChild.textContent="",delete Nt.lastChild.dataset.n):Gr(Nt.lastChild,_e.price),Nt.setAttribute("aria-label",_e.id)}),M.look){let Nt=Fr[M.look.top],Gt=gs[Object.keys(Nt.dye)[0]];[Io[M.look.skin],Ur[M.look.tint],Or[M.look.dye]||Gt].forEach((_e,jt)=>U[jt](_e))}Qn("buy").style.display=lt?"":"none",lt&&(Gr(Qn("cost2"),lt.price),Qn("buy").classList.toggle("poor",Bt.coins<lt.price)),Gr(Qn("jar"),Bt.coins),Qn("heap2").style.transform=`translateY(${(100-96*Eu(1,Bt.coins/Br)**.9).toFixed(1)}%)`}let q=()=>{M.look?v.wear(M.look):r.set(M.ute),M.pop=0,Et()};function ot(xt,lt){{let st=Object.keys(U1[xt]).filter(Gt=>!Y(Gt)),Nt=st.indexOf(M.look[xt]);M.look[xt]=st[(Nt+lt+st.length)%st.length]}M.air=xt==="hair"?4:0,or(),q()}let gt=["dog","flag","balloons","pinwheel","rockets","flowers"];function p(xt){if(M.who===2&&M.box){let{id:lt}=di[xt];if(!Bt.won.includes(lt)){Ki();let Nt=D[xt];Nt.classList.remove("no"),Nt.offsetWidth,Nt.classList.add("no");return}let st=c().indexOf(lt);for(let Nt of new Set([Bt.toys,c()])){let Gt=Nt.indexOf(lt);st<0&&Gt<0?Nt.push(lt):st>=0&&Gt>=0&&Nt.splice(Gt,1)}o.show(c()),M.back=gt.includes(lt),st<0?(o.pop(lt),Fo()):or(),zr(),M.pop=0,Et();return}if(M.who===2){let lt=Ji[xt];if(M.ute===lt.id&&!z(lt))return _t();M.ute=lt.id}else{let lt=Lo[xt];if(!z(lt)&&Tu.every(st=>st==="hair"||M.look[st]===lt.wear[st]))return _t();Object.assign(M.look,lt.wear,{dye:xt?0:M.look.dye})}M.air=0,Uo(),q()}function St(xt){let lt={skin:Io,tint:Ur,dye:Or}[xt].length;M.air=xt==="tint"?4:0,xt==="tint"&&M.look.hair==="bald"?M.look.hair="short":M.look[xt]=(M.look[xt]+1)%lt,Uo(),q()}function _t(){let xt=G();if(!xt)return;let lt=st=>{st.classList.remove("no"),st.offsetWidth,st.classList.add("no")};if(Bt.coins<xt.price){Ha(),lt(Qn("buy")),lt(Qn("jar").parentNode);return}Bt.coins-=xt.price,Bt.owned.push(xt.id),l(),_u(Eu(8,xt.price)),Hr(),M.party=2.2,M.pop=0,H(),zr(),Et()}return{S:M,scene:f,camera:m,redress(){M.look&&v.wear(M.look)},open(xt=0){M.on=!0,M.t=0,M.air=M.up=0,M.home=s.parent,f.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let lt of s.children)lt.position.z=0,lt.rotation.x=0;document.body.classList.add("build"),ht(xt)},close(){M.on=!1,M.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(xt){M.t+=xt,M.pop+=xt,M.party=jm(0,M.party-xt);let lt=M.t,st=M.who===2,Nt=innerHeight,Gt=Eu(Nt/100,innerWidth/178),_e=st?8.4:3.3,jt=st?28.7:11.3;be.uTime.value=lt;let Ne=M.pop<.55?jn(M.pop/.55*Wr):0,Tt=M.pop<.9?.1*jn(M.pop*16)*e0(-M.pop*4):0;if(st)s.position.y=.22*Ne+(M.party>0?.2*t0(jn(lt*9)):0),s.scale.set(1-Tt*.3,1+Tt*.7,1-Tt*.3),M.turn+=((M.back?1.75:0)-M.turn)*Wd(3.5,xt),o.step(xt,lt,3,0,.6*jn(lt*.8));else{let pt=Eu(1,M.pop/.75),ve=(1-(1-pt)*(1-pt))*Wr*2,Ht=M.party>0;v.root.rotation.y=Wr+.35+.42*jn(lt*.6)+(M.pop<.75?ve:0),v.root.position.y=.24*Ne+(Ht?.18*t0(jn(lt*9)):0),v.root.scale.set(1-Tt*.5,1+Tt,1-Tt*.5),v.head.rotation.set(0,.1*jn(lt*.9),.05*jn(lt*1.7)),v.legs.rotation.y=0,v.sway(lt,3+4*Ne),M.air=jm(0,M.air-xt),M.up+=((M.air>0?1:0)-M.up)*Wd(M.air>0?9:12,xt),!M.air&&M.up<.02&&(M.up=0),v.air(M.up,lt),v.arms.forEach((Jt,I)=>{let b=I?1:-1;Ht||M.pop<.5?y.set(b*(.6+.2*jn(lt*16)),1,.1):I&&lt%9<1.6?y.set(.7+.3*jn(lt*9),1,-.15):y.set(b*.62,-.8+.05*jn(lt*2.2),-.05),g.setFromUnitVectors(w,y.normalize()),Jt.quaternion.slerp(g,Wd(12,xt))})}let Lt=st?3.75:.86;h.scale.set(Lt,st?1.6:1,Lt),S.scale.set(1.35,1,1.35),S.position.y=.014,S.visible=!st,E.visible=st,E.position.set(-Tn[0]*s.position.y*.6,.03,-Tn[2]*s.position.y*.6);let qt=st?Wr+.8+M.turn+(.55-.1*M.turn)*jn(lt*.45):.35,Ot=43.5/100*_e,Ae=st?.3:.12,re=wu(qt),k=st?jn(qt):-jn(qt),De=st?-jn(qt):jn(qt),oe=wu(qt),ue=st?1.75:1.3;m.aspect=innerWidth/Nt,m.fov=2*Math.atan(_e/2*(Nt/(100*Gt))/jt)*180/Wr,m.near=jt*.7,m.far=jt*1.5,m.updateProjectionMatrix(),x.material.uniforms.a.value=m.aspect,A.set(re*Ot,ue,k*Ot),m.position.set(A.x+De*jt*wu(Ae),ue+jn(Ae)*jt,A.z+oe*jt*wu(Ae)),m.lookAt(A)}}}var{min:dE,max:F1,sin:$a,cos:i0,random:dr}=Math,O1=i=>i<0?0:i>1?1:i,Au=i=>(i=O1(i),i*i*(3-2*i)),Ui=(...i)=>new it(...i),s0={uSunC:Ui(.56,.52,.54),uSkyC:Ui(.46,.48,.58),uGndC:Ui(.36,.25,.22),uRimC:Ui(.34,.33,.42),uFogC:Ia("#ad948f")},B1={uSunC:Ui(.5,.46,.45),uSkyC:Ui(.6,.59,.62),uGndC:Ui(.46,.39,.36),uRimC:Ui(.4,.38,.4),uFogC:Ia("#dccdbb")},r0=Ni[0].light,o0=40;function Xd(i,t,e){let n=Re(i),s=new pa;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("nrm",n.attributes.nrm),s.instanceCount=t;let r=new Float32Array(t*4),o=11;for(let l=0;l<r.length;l++)o=o*16807%2147483647,r[l]=l%4===3?((l-3)/4+.5)/t:o/2147483647;s.setAttribute("seed",new wr(r,4));let a=new te(s,new En({uniforms:{uTime:be.uTime,uL:be.uL,uSunC:be.uSunC,uSkyC:be.uSkyC,uGndC:be.uGndC,uFogC:be.uFogC,uDent:be.uDent,uBend:be.uBend,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${cu}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${o0}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${e} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(vec3(0.055, 0.21, 0.44), vec3(0.13, 0.36, 0.58), shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return a.frustumCulled=!1,a.visible=!1,a}function a0({scene:i,M:t,world:e,camera:n}){let s=(z,Y,G,H)=>`float big = fract(seed.x * 53.0); vec2 q = ${z===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${z}.0 - cameraPosition.x, ${z}.0) - ${z/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${Y}.0 - uTime * (14.0 + 5.0 * big), ${Y}.0);
    float k = smoothstep(${G}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${H}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=Xd(t.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Xd(t.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),a=Xd(t.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${o0}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),l=new de,c=ce({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),f=[],m=7,d=()=>(m=m*16807%2147483647)/2147483647;for(let[z,Y,G,H]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let et=-1.75+d()*.1;et<1.75;et+=H*(.85+.3*d())){let ht=z+d()*14,Et=Y+(d()-.5)*5;f.push({m:t[d()<.5?"cloud1Far":"cloud2Far"],x:$a(et)*ht,y:Et,z:-i0(et)*ht,s:G*(.85+.4*d()),r:-et+(d()-.5)*.5,tint:.8+d()*.2})}let x=new te(Re(Zn(f)),c);x.frustumCulled=!1;let _={uDown:{value:0}},v=["bolt1","bolt2"].map(z=>new te(Re(t[z]),new En({uniforms:_,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),h=[r,o,a],u=new de;u.add(...v),u.visible=!1,l.add(x,u),l.visible=!1,i.add(...h,l);for(let z of v)z.frustumCulled=!1;v.forEach(z=>{z.renderOrder=-8.4}),x.renderOrder=-8.3,a.renderOrder=-2,r.renderOrder=o.renderOrder=8;let S=12,C=6,E=ce({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),w=new Xi(Re(t.cloud1Far),E,S);w.frustumCulled=!1,w.visible=!1,i.add(w);let y=new We,g=Ui(),A=Ui(),M=new wn,P=Ui(0,1,0),L=(z,Y)=>{let G=$a(z*127.1+Y*311.7)*43758.5;return G-Math.floor(G)},D=z=>{let Y=Math.floor(-n.position.z/C)-1;for(let G=0;G<S;G++){let H=Y+G,et=(H%80+80)%80,ht=H%2?1:-1,Et=H*C,q=ht*(11+9*L(et,1))+1.8*$a(z*.16+et),ot=.22+.13*L(et,2);w.setMatrixAt(G,y.compose(g.set(Ue(Et)+q,ot*3.1+.2*$a(z*.3+et*2),-Et),M.setFromAxisAngle(P,L(et,3)*6.28),A.set(ot*1.15,ot*1.45,ot*1.5)))}w.instanceMatrix.needsUpdate=!0},N=Ui(),U={kind:"sun",cloud:0,wet:0,mist:0,next:0,flash:9,boom:0},V=(z,Y,G,H=0)=>{for(let Et in s0)be[Et].value.lerpVectors(r0[Et],s0[Et],z),H&&be[Et].value.lerp(B1[Et],H);be.uMist.value=H,be.uSkyC.value.addScalar(Y*.3),be.uSunC.value.addScalar(Y*.16),be.uStorm.value=z,be.uFlash.value=Y,be.uShade.value=(1-.55*z)*(1-.45*H),be.uWet.value=G,c.uniforms.uGlow.value=.03+.22*Y;let et=1-.3*G;e.ground.uniforms.uTint.value.set(et,et*.99,1-.24*G);let ht=1-.5*z;e.clouds.uniforms.uTint.value.set(ht,ht,ht*1.04)},tt=z=>{U.kind=z,U.mist=z==="fog"?1:0,U.wet=z==="rain"||z==="storm"?1:0,U.cloud=U.wet?z==="storm"?1:.78:0,U.next=3,U.flash=9,U.boom=0,e.rainy(U.wet>0),e.foggy(U.mist>0)};return{S:U,plan(z,Y){if(!z)return tt("sun");let G=ht=>Bt[ht]>0?(Bt[ht]--,!1):!Y,H=G("dry");G("mist")?(Bt.mist=Rd(),tt("fog")):H?(Bt.dry=dr()<.5?4:5,tt(dr()<.55?"rain":"storm")):tt("sun"),sr()},go(z){r0=Ni[z].light,be.uSky.value=Ni[z].sky},force:tt,clear(){V(0,0,0),ka(0)},step(z){if(U.flash+=z,U.kind==="storm"&&(U.next-=z)<=0){U.next=8+dr()*7,U.flash=0,U.boom=.9+dr()*.9,n.getWorldDirection(N);let ht=Math.atan2(N.x,-N.z)+(dr()-.5)*.75,Et=36,q=176,ot=Et*(1.15+dr()*.3),gt=dr()<.5;u.position.set($a(ht)*q,-.075*q,-i0(ht)*q),u.rotation.y=-ht,u.scale.set(dr()<.5?-ot:ot,Et+.075*q-1,ot),v.forEach((p,St)=>{p.visible=St===0===gt})}U.boom>0&&(U.boom-=z)<=0&&Tm(.9);let Y=U.flash,G=Y<.12?Au(Y/.12):Math.exp(-(Y-.12)*4.2);_.uDown.value=Au(Y/.13)*(Y<.5?1.1:F1(0,1.1*(1-Au((Y-.5)/.3)))),V(Au(U.cloud),Y<2?G:0,U.wet,U.mist),w.visible=U.mist>0,U.mist&&D(be.uTime.value);let H=U.wet>0,et=U.kind==="storm"?1:H?.7:0;for(let ht of h)ht.visible=H,ht.material.uniforms.uRain.value=et;ka(et),l.visible=H,H&&l.position.set(n.position.x,0,n.position.z),u.visible=Y<1.6},get wet(){return U.wet},get rain(){return r},showAll(z){for(let Y of[...h,w,l,u,...v])Y.visible=z}}}var se=i=>document.getElementById(i),qd=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${16}`,{min:vn,max:oi,abs:Pe,sin:fe,cos:pi,exp:Ja,atan2:Za,floor:fr,PI:Fn,hypot:Ru,random:tn}=Math,je=(i,t,e)=>i<t?t:i>e?e:i,xn=(i,t,e)=>i+(t-i)*e,Ei=(i,t)=>1-Ja(-i*t),mi=(i=0,t=0,e=0)=>new it(i,t,e);window.addEventListener("error",i=>{se("stats").textContent=`problem: ${i.message} \xB7 v${16}`});window.addEventListener("unhandledrejection",i=>{se("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${16}`});async function z1(){let i=se("view"),t;try{t=new ru({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{se("loading").classList.add("no"),se("stats").textContent=`no 3D \xB7 v${16} \xB7 ${navigator.userAgent}`;return}t.outputColorSpace=Mr,t.setPixelRatio(1),t.setClearColor(15771752,1);let e=new Sr,n=new qn(46,16/9,.5,700);be.uTex.value=rm(),be.uDent.value=om(),be.uBend.value=md;let s=T=>new Promise((j,ut)=>new da().load(qd(T),j,void 0,()=>ut(new Error(T)))),r=async T=>{if(window.ASSETS)return uu(Uint8Array.from(atob(window.ASSETS[T].split(",")[1]),ut=>ut.charCodeAt(0)).buffer);let j=await fetch(qd(T));if(!j.ok)throw new Error(`${T} ${j.status}`);return uu(await j.arrayBuffer())},[o,a,l,c,f]=await Promise.all([r("models.bin"),r("garden.bin"),s("shadows.png"),s("shadows2.png"),s("shadows3.png")]),m={...o,...a},d={};for(let T of["coin","coinFar","puff","loon"])d[T]=Re(m[T]);let x=Ad(m);for(let T of["hatBush","hatCap","hatPink"])d[T]=x.get(T);let _=[mm(e,m,l),Mm(e,m,f)],v=_[0];e.add(um());let h=a0({scene:e,M:m,camera:n,world:{get ground(){return v.ground},get clouds(){return v.clouds},rainy:T=>v.rainy(T),foggy:T=>v.foggy(T)}}),u=ce({lump:.45,freq:.36,round:!0}),S=ce({lump:.4,freq:.7,round:!0}),C=new de;C.name="ute",e.add(C);let E=Sm(x,m),w=bm();w.set(Bt.ute);let y=[["panels","front"],["tray","back"]].map((T,j)=>{let ut=new de,Ct=new de;return Ct.add(new te(E[T[0]],w.mats[j]),new te(E[T[1]],u)),ut.add(Ct),C.add(ut),{g:ut,shell:Ct}}),g=y[1].shell,A=nm.map(([T,j,ut],Ct)=>{let yt=new de,Xt=new te(x.get("wheel"),S);return yt.position.set(T,j,ut),yt.add(Xt),y[Ct<2?0:1].g.add(yt),{hub:yt,w:Xt}}),M=null,P=!1,L={get:(T,j)=>(P&&M?M:x).get(T,j)},D=Ba(L,S),{root:N,chest:U,head:V,arms:tt}=D;N.position.set(...lu),g.add(N);let z=[.74,.7,.72],Y=ce({lump:.4,freq:.7,round:!0,tint:z}),G=Ba(x,Y,{seated:!0}),H=Qm(x,y[0].shell,g),et=Km(x);C.add(et.root);let ht,Et=lu,q=!1,ot=()=>p.mode==="title"?Bt.toys:p.toys,gt=T=>{q=T,y.forEach(j=>{j.g.visible=!T}),et.root.visible=T,Et=T?Gd.mate:lu,(T?et.deck:g).add(N),(T?et.deck:y[0].shell).add(G.root),N.position.set(...Et),G.root.position.set(...T?Gd.driver:[.44,.85,-.5]),G.root.scale.setScalar(T?1:.82),Y.uniforms.uTint.value.set(...T?[1,1,1]:z),G.open=T,G.look&&G.wear(G.look)},p={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Zi(20),puffT:0,face:.5,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9};gt(!1);let St=T=>{if(T=T&&!!M,T!==P){P=T;for(let j of["hatBush","hatCap","hatPink"])d[j]=L.get(j);d.mine=fu(L,Bt.looks[0]),D.wear(Bt.looks[0]),ht=void 0}},_t=()=>{d.mine=fu(L,Bt.looks[0]),D.wear(Bt.looks[0]),G.wear(Bt.looks[1]),G.arms.forEach((j,ut)=>{let Ct=ut?1:-1;j.quaternion.setFromUnitVectors(mi(0,-1,0),mi(-Ct*.06,-.16,-1).normalize())}),w.set(Bt.ute),H.show(ot());let T=Ji.find(j=>j.id===Bt.ute);et.colour([1,3,5].map(j=>parseInt((T.id==="rainbow"?"#f07db0":T.c).slice(j,j+2),16))),ht=void 0};_t();let xt=(()=>{let T=new Hn(Ns.ute*2,Ns.ute*2);T.rotateX(-Fn/2);let j=T.attributes.uv;for(let Ct=0;Ct<4;Ct++)j.setXY(Ct,j.getX(Ct)/4,.75+j.getY(Ct)/4);let ut=new te(T,$n(l,.66));return ut.position.y=.055,ut.renderOrder=-3,ut.material.depthTest=!1,ut.frustumCulled=!1,e.add(ut),ut})(),lt=(()=>{let T=Ca.ride,j=new Hn(T*2,T*2),ut=Object.keys(Ca).indexOf("ride"),Ct=j.attributes.uv;j.rotateX(-Fn/2);for(let Xt=0;Xt<4;Xt++)Ct.setXY(Xt,(ut%4+Ct.getX(Xt))/4,(1-fr(ut/4)+Ct.getY(Xt))/2);let yt=new te(j,$n(c,.66));return yt.position.y=.055,yt.renderOrder=-3,yt.material.depthTest=!1,yt.frustumCulled=!1,yt.visible=!1,e.add(yt),yt})(),st=new te(x.get("gift"),S);st.visible=!1,C.add(st);for(let T of[C])T.traverse(j=>{j.frustumCulled=!1});let Nt=14,Gt=48,_e=56,jt=40,Ne=56,Tt=(T,j,ut)=>{let Ct=new Xi(T,j,ut);return Ct.frustumCulled=!1,Ct.instanceMatrix.setUsage(Wh),e.add(Ct),Ct},Lt=Tt(d.coin,ce({lump:.5,freq:.62,glow:.07}),Gt),qt=Tt(d.coinFar,Lt.material,Gt),Ot=ce({lump:.4,freq:.4,round:!0}),Ae=[null,[150,104,214],[84,156,226]].map(T=>Tt(T?x.get("loon",{pink:T}):d.loon,Ot,6)),re=Tt(d.puff,ce({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),_e),k=Tt(Re(m.crumb),ce({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),jt),De=(()=>{let j=new Uint8Array(4096);for(let Ct=0;Ct<1024;Ct++){let yt=Ru(Ct%32-15.5,fr(Ct/32)-15.5)/15.5;j[Ct*4]=255*je(1-yt,0,1)**1.3*1,j[Ct*4+3]=255}let ut=new Wi(j,32,32);return ut.magFilter=ut.minFilter=bn,ut.needsUpdate=!0,ut})(),oe=new Hn(1,1);oe.rotateX(-Fn/2);let ue=Tt(oe,$n(De,.7),Gt);ue.position.y=.07,ue.renderOrder=-3,ue.material.depthTest=!1;let pt=Tt(Re(m.crumb),ce({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),Ne),ve=[],Ht=[],Jt=[],I=[];for(let T=0;T<Ne;T++)I.push({t:9,life:1});for(let T=0;T<_e;T++)Ht.push({t:9,life:1});for(let T=0;T<jt;T++)Jt.push({t:9,life:1});p.hat=d.mine?"mine":null;let b={x:0,y:0,seen:!1},W={l:0,r:0},rt=T=>Object.assign(T,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,gone:!!T.extra}),at=T=>p.s+T.run-p.run,wt=T=>(T.run-p.run)*p.f,vt=T=>T.kind==="high"||T.kind==="loon";function ft(){ve.length=0;for(let yt=0;yt<Nt;yt++)ve.push(rt({extra:!0,i:yt,run:0,o:0,y:1.35}));if(p.mode==="title")return;let T=Et[1]+3.5,j=(yt,Xt,le,ae)=>ve.push(rt({i:ve.length,run:yt,o:Xt,y:le,kind:ae})),ut=(yt,Xt=yt)=>!Vd(p).some(le=>yt<le.at+13&&Xt>le.at-13)&&!Bo.some(le=>yt<le.at+8&&Xt>le.at-8),Ct=(yt,Xt)=>{let le=hr.find(ae=>yt>ae.at-30&&yt<ae.at+10);return le?-le.side*3.3:Kt.coinAt(yt)||3.4*fe(Xt*.95)+.9*fe(Xt*2.3)};for(let yt=34,Xt=0,le=0;yt<Gn-26;Xt++){if(!ut(yt)){yt+=3,Xt--;continue}if(p.mode==="drive"){j(yt,Ct(yt,Xt),1.35,"road"),yt+=17;continue}let ae="ccaccl"[le%6],Le=!Kt.busy(yt)&&ut(yt,yt+6);if(le++,ae==="a"&&Le){let $e=p.mode==="both"?je(Ct(yt,Xt),-2.2,2.2):0;[-.2,.15,-.2].forEach((He,un)=>j(yt+un*2.7,$e+.25*(un-1),T+He,"high")),yt+=5.4+14}else ae==="l"&&Le?(j(yt,p.mode==="both"?je(Ct(yt,Xt),-2.2,2.2):.3*fe(Xt),T+1.15,"loon"),yt+=15):p.mode==="both"?(j(yt,Ct(yt,Xt),1.35,"road"),yt+=14):(j(yt,(Xt%2?1:-1)*(3.3+2.9*Pe(fe(Xt*1.7))),1.9+1.7*Pe(fe(Xt*2.9+1)),"side"),yt+=13)}}function ct(T){p.place=T,Da(T),v=_[T],_.forEach(ut=>{ut.root.visible=ut===v}),h.go(T),re.material.uniforms.uTint.value.set(...Ni[T].dust);let j=document.documentElement.classList;j.toggle("garden",T===1),j.toggle("found",Bt.found>0)}function Rt(T,j=!1){let{hat:ut,lost:Ct}=p,yt=j&&p.place<_.length-1;j&&(Bt.place=yt?p.place+1:0,Bt.found=oi(Bt.found,Bt.place),sr()),ct(Bt.place),p.paused=!1,p.mode=T,p.stage="go",document.body.className=T;let Xt=T!=="title",le=yt?q:p.next==="ride"||Bt.ride===0;yt||(p.rode=p.next==="ride",Xt&&!le&&Bt.ride--),le!==q&&gt(le),p.riding=le,p.gift&&(p.gift=null,st.visible=!1),se("prize").className="",se("counter").classList.remove("full"),Nn(),yt||(p.toys=[...Bt.toys]),H.show(ot()),Object.assign(p,{s:Xt?0:20,run:Xt?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,target:null,hat:d.mine?"mine":null,lost:!1,view:Xt?1:0,speed:Xt?2:8,tally:{},plan:{hat:tn()<.6?0:1,cut:tn()<.4?0:1,bee:fr(tn()*3),grub:fr(tn()*3)}}),yt&&Object.assign(p,{hat:ut,lost:Ct}),j&&(Object.assign(p,{y:10.5,vy:-1,party:1.6}),Dm()),p.camYaw=Zi(p.s),Xt&&p.next&&!le?h.force(p.next):h.plan(Xt,le),Xt&&(p.next=null,en());for(let ae of[Ht,Jt,I])for(let Le of ae)Le.t=9;Kt&&Kt.fresh(),Mt.price(0),Wt.t=-1,Se.pad=null,dt(yt?p.count:0,!0),ft(),Ut.fresh(),b.x=0,b.seen=!1,bt=null,C.visible=!0}let Yt=(T,j,ut)=>{T.style.transform=`translateY(${(100-96*vn(1,j/ut)**.9).toFixed(1)}%)`},O=T=>{Bt.coins=je(Bt.coins+T,0,Br),sr(),Yt(se("heap2"),Bt.coins,Br)},dt=(T,j)=>{p.count=T,p.gift&&p.gift.t<1.3&&(T=za),Gr(se("count"),T),Yt(se("heap"),T,za);let ut=se("counter");ut.classList.remove("bump"),ut.offsetWidth,T&&!j&&ut.classList.add("bump")},Mt={travel(){an(()=>Rt(p.mode,!0),!0)},mateHead(T,j){V.updateWorldMatrix(!0,!1),T.set(0,j?0:.3,0).applyMatrix4(V.matrixWorld)},slow(T,j){p.slowV=T,p.slowT=j},hop(T){p.vy=T,p.y=oi(p.y,.01)},party(T){p.party=T},count(T){p.tally[T]=(p.tally[T]||0)+1},price(T){se("price").style.display=T?"":"none",Gr(se("cost"),T)},spill(){let T=vn(5,p.count);if(!T){Ha();return}let j=0;Mt.mateHead(Ie);for(let ut of Pt(T))Object.assign(rt(ut),{gone:!1,run:p.run+14+j*5,o:je(p.o*.5+(j%2?1:-1)*(.6+tn()*2.4),-4,4),y:1.35,drop:0,wait:j*.05,from:Ie.clone()}),j++;dt(p.count-j),O(-j),Ha(),Am(j)},pay(T,j){let ut=0;Mt.mateHead(Ie);for(let Ct of Pt(T))Object.assign(rt(Ct),{gone:!1,pay:0,wait:ut*.11,from:Ie.clone(),to:j.clone()}),ut++;dt(oi(0,p.count-T)),O(-T)},treat(T,j){let ut=0;for(let Ct of Pt(j))Object.assign(rt(Ct),{gone:!1,run:p.run,fly:0,dur:.45+ut*.16,from:mi(T.x+(ut-(j-1)/2)*.5,T.y+.3*(ut%2),T.z)}),ut++},puffs(T,j){for(let ut of Ht){if(!j)break;if(ut.t<ut.life)continue;j--;let Ct=tn()*6.283;Object.assign(ut,{t:0,life:.7+tn()*.4,x:T.x+pi(Ct)*.4,y:.25,z:T.z+fe(Ct)*.4,vx:pi(Ct)*3,vy:.8+tn(),vz:fe(Ct)*3,size:.45+tn()*.4,r:tn()*6})}},drops(T,j,ut,Ct){for(let yt of I){if(!j)break;if(yt.t<yt.life)continue;j--;let Xt=tn()*6.283,le=.4+tn()*.6;Object.assign(yt,{t:0,life:Ct?.45:.8,x:T.x,y:T.y,z:T.z,vx:pi(Xt)*ut*le,vz:fe(Xt)*ut*le,vy:(Ct?1.6:3)+tn()*ut,size:(Ct?.1:.16)+tn()*.14})}},burst:(...T)=>It(...T),hand:T=>T.copy(cn),ended(){let T=se("won");T.innerHTML="",p.toys.forEach(j=>{let ut=di.findIndex(yt=>yt.id===j),Ct=document.createElement("i");Ct.style.backgroundPosition=`${ut%7*100/6}% ${fr(ut/7)*100}%`,T.appendChild(Ct)}),se("end").classList.toggle("loot",p.toys.length>0)}},Pt=T=>{let j=ve.filter(ut=>ut.extra&&ut.fly<0&&ut.pay<0&&ut.drop>=1);return[...j.filter(ut=>ut.gone),...j.filter(ut=>!ut.gone&&wt(ut)<-14)].slice(0,T)};function B(T,j){if(T.gone||T.fly>=0||T.drop<1)return;let ut=at(T);if(vt(T)&&Mt.count("high"),T.kind==="loon"){T.gone=!0,nn.set(Ue(ut)+T.o,T.y,-ut),It(nn,16,5),Fm(),Mt.treat(nn.setY(T.y-1.2),2),Mt.count("pop");return}T.fly=0,T.dur=0,T.from=mi(Ue(ut)+T.o,T.y,-ut),p.grab=.45,p.target=T,j||or()}function Z(){let T=di.map(Xt=>Xt.id),j=T.filter(Xt=>!p.toys.includes(Xt)),ut=j.filter(Xt=>!Bt.won.includes(Xt)),Ct=ut.length&&tn()<.6?ut:j.length?j:T,yt=Ct[fr(tn()*Ct.length)];Bt.won.includes(yt)||Bt.won.push(yt),p.toys.includes(yt)||p.toys.push(yt),p.gift={id:yt,t:0},dt(oi(0,p.count-za),!0),sr(),Im(),se("counter").classList.add("full")}function mt(T,j){let ut=p.gift;if(!ut)return;let Ct=ut.t;ut.t+=T;let yt=ut.t,Xt=q?5.6:3.7,le=ae=>Ct<ae&&yt>=ae;if(le(1.3)&&(se("counter").classList.remove("full"),dt(p.count,!0),Mt.party(3.2)),st.visible=yt>1&&yt<2.5,st.visible){let ae=vn(1,(yt-1)/.45),Le=oi(0,yt-1.45),$e=.22*Ja(-Le*6)*pi(Le*24)*(yt>1.45?1:0),He=yt>2.25?1+(yt-2.25)*1.6:1;st.position.set(0,xn(Xt+7,Xt,ae*ae),.6),st.scale.set(He*(1+$e*.6),He*(1-$e),He*(1+$e*.6)),st.rotation.set(0,.5,yt>1.6?.13*fe((yt-1.6)*34)*vn(1,(yt-1.6)*2):0)}if(le(1.45)&&Ki(),le(2.5)){st.getWorldPosition(Ie),Mt.burst(Ie.clone(),40,8),Lm(),Hr(),H.show(ot()),H.pop(ut.id);let ae=di.findIndex(Le=>Le.id===ut.id);se("prize").firstElementChild.style.backgroundPosition=`${ae%7*100/6}% ${fr(ae/7)*100}%`,se("prize").className="on"}le(2.7)&&Fo(),yt>5.4&&(se("prize").className="",p.gift=null)}function $(T,j){dt(p.count+1),O(1),gu(p.count-1),T.gone=!0,It(j,7,3),p.count>=za&&!p.gift?Z():p.count%10===0&&(p.party=2.2,Hr(),It(j,26,6))}function It(T,j,ut){for(let Ct of Jt){if(!j)break;if(Ct.t<Ct.life)continue;j--;let yt=tn()*6.283,Xt=tn();Ct.t=0,Ct.life=.6+tn()*.5,Ct.x=T.x,Ct.y=T.y,Ct.z=T.z,Ct.vx=pi(yt)*ut*Xt,Ct.vz=fe(yt)*ut*Xt-p.speed*p.f*.8,Ct.vy=2+tn()*ut,Ct.size=.12+tn()*.14}}let At=()=>{let T=null,j=1,ut=mi(),Ct=n.aspect;for(let yt of ve){if(yt.gone||yt.fly>=0||yt.drop<1)continue;let Xt=wt(yt),le=at(yt);if(Xt>(h.S.mist?40:62)||Xt<-9||(ut.set(Ue(le)+yt.o,yt.y-lm(Ue(le)+yt.o,-le,n.position),-le).project(n),ut.z>1||Pe(ut.x)>1.1))continue;let ae=Ru(n.position.x-Ue(le)-yt.o,n.position.z+le),Le=.6/(ae*.4245),$e=Ru((ut.x-b.x)*Ct,ut.y-b.y)/oi(.17,Le*1.7);$e<j&&(j=$e,T=yt)}return T},bt=null,Vt="remote",Q=T=>{Vt="remote",b.x=T.clientX/innerWidth*2-1,b.y=1-T.clientY/innerHeight*2,b.seen=b.steer=!0,W.l=W.r=0},ie=window.PointerEvent?"pointer":"mouse";addEventListener(ie+"move",Q,{passive:!0}),addEventListener(ie+"down",T=>{Q(T),Do(),!(Qt.S.on||p.paused)&&(T.target.closest&&T.target.closest("button")||Kt.press(!0)||ke("pointer"))});let Wt={t:-1,kind:3,land:9,got:!1},ne=.9,yn=1.55;function ke(T){if(!(p.mode==="title"||p.stage!=="go"||p.paused||Qt.S.on||p.tapBy!==T&&p.time-p.tapped<.3)){if(p.tapped=p.time,p.tapBy=T,Kt.feed(cn)){p.grab=.35,p.target=null;return}if(T==="pointer"&&p.mode==="collect"){let j=At();if(j&&!vt(j)){B(j);return}}Wt.t<0&&(Wt.t=0,Wt.got=!1,Wt.kind=(Wt.kind+1)%4,Um(),Mt.count("jump"))}}let Rn=1.5,fn=()=>ve.some(T=>!T.gone&&T.fly<0&&wt(T)<-5&&wt(T)>-170),pn=()=>p.mode!=="title"&&p.stage==="go"&&!p.paused&&!(p.turn>0)&&p.y<.2&&p.run<Gn-58&&!Kt.cutting&&(p.f<0||p.run>14);function qe(){pn()&&(p.turn=Rn,p.from0=p.spin,p.swing=p.o*p.f>0?1:-1,b.steer=!1,b.x=0,Bm(),Mt.count("turn"))}se("turn").onclick=()=>{qe(),se("turn").blur()};let mn="",en=()=>{se("about").textContent=p.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",ride:"dinosaur ride"}[p.next]}`:mn};se("corner").onclick=()=>{if(p.mode!=="title"||Mn)return;let T=[null,"fog","rain","storm","ride"];p.next=T[(T.indexOf(p.next||null)+1)%T.length],Do(),Os(),en();let j=p.next==="ride"||Bt.ride===0;j!==q&&(gt(j),p.riding=j)};let Nn=()=>{let T=p.mode!=="title"&&Se.on;se("tip").className=T?"on":"",p.tip=T?8:0},Mn=!1,an=(T,j)=>{Mn||(Mn=!0,j||(Do(),Os(),T!=="title"&&Qi()),se("wipe").className="on",setTimeout(()=>{typeof T=="function"?T():Rt(T),setTimeout(()=>{se("wipe").className="",Mn=!1},90)},230))},Qi=()=>{try{if(!document.fullscreenElement){let T=document.documentElement.requestFullscreen();T&&T.catch(()=>{})}}catch{}};se("drive").onclick=()=>an("drive"),se("collect").onclick=()=>an("collect"),se("both").onclick=()=>an("both"),se("build").onclick=se("me").onclick=()=>an(()=>Qt.open(p.mode==="drive"?1:0)),se("home").onclick=()=>an("title"),se("again").onclick=()=>{Kt.choosing?an(p.mode):Kt.poke()},se("next").onclick=()=>{if(!Kt.choosing||Mn){Kt.poke();return}Os(),Kt.dive(),se("next").blur()},se("place").onclick=()=>an(()=>{Bt.place=Bt.place?0:Bt.found,sr(),Rt("title")}),se("pads").onclick=()=>{Do(),Os(),setTimeout(()=>{location.href=`pads.html?v=${16}`},150)};let Fi={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},gn=()=>Qt.S.on||p.paused||p.mode==="title"||p.stage==="end",Ti=()=>{Pd(!1,0),ka(0),Va(0)},Bs=T=>{T===!!p.paused||T&&(Mn||Qt.S.on||p.mode==="title"||p.stage==="end")||(p.paused=T,document.body.classList.toggle("paused",T),T?(Ti(),W.l=W.r=0):(b.seen=!1,document.activeElement&&document.activeElement.blur()),Os())};se("onward").onclick=()=>Bs(!1),se("home3").onclick=()=>an("title"),se("halt").onclick=()=>Bs(!0),se("me3").onclick=se("me").onclick,addEventListener("keydown",T=>{let j=Fi[T.key];if(T.key==="Enter"&&!gn()&&!(document.activeElement&&document.activeElement.closest("button"))&&!T.repeat){T.preventDefault(),Kt.press(!1)||ke("key");return}if(j){if(j[1]>0&&!gn()&&!T.repeat&&!(Se.on&&Pe(Se.y)>.3)&&qe(),T.preventDefault(),gn()){Vt="pad",T.repeat||zs(...j);return}j[0]&&(j[0]<0?W.l=1:W.r=1,T.repeat||Kt.pick(j[0]))}});function zs(T,j){let ut=document.activeElement,Ct=[...document.querySelectorAll("button")].filter($e=>$e.offsetWidth&&getComputedStyle($e).visibility!=="hidden"),yt=$e=>{let He=$e.getBoundingClientRect();return[He.left+He.width/2,He.top+He.height/2]};if(!Ct.includes(ut)){(Qt.S.on?se("shelf").firstChild:p.paused?se("onward"):p.stage==="end"?se("next"):T>0?se("collect"):se("drive")).focus({focusVisible:!0});return}let[Xt,le]=yt(ut),ae=null,Le=1e9;for(let $e of Ct){if($e===ut)continue;let[He,un]=yt($e),Oi=(He-Xt)*T+(un-le)*j,ts=Pe((He-Xt)*j)+Pe((un-le)*T);if(Oi<8||ts>Oi*2.2)continue;let ks=Oi*(ts<(T?ut.offsetHeight:ut.offsetWidth)*.4?.4:1)+ts*1.8;ks<Le&&(Le=ks,ae=$e)}ae&&(ae.focus({focusVisible:!0}),or())}let Se={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,pad:null,pull:0},R=()=>{let T=document.activeElement&&document.activeElement.closest("button");return T&&T.offsetWidth&&getComputedStyle(T).visibility!=="hidden"?T:null},F=!1,K=()=>{let T=Vt==="pad"&&gn();if(T!==F&&(F=T,document.documentElement.classList.toggle("steer",T)),T&&!Mn&&!R()){let j=Qt.S.on?se("shelf").firstChild:p.paused?se("onward"):p.stage==="end"?se("next"):se("drive");j&&j.focus({focusVisible:!0})}};function J(T){if(K(),(Se.wait-=T)>0)return;let j=null,ut=0,Ct=0,yt=!1,Xt=!1;try{for(let He of navigator.getGamepads?navigator.getGamepads():[])if(He&&He.connected&&He.axes.length>1&&He.buttons.length){let un=Hs=>!!(He.buttons[Hs]&&He.buttons[Hs].pressed),Oi=(un(15)?1:0)-(un(14)?1:0)||He.axes[0],ts=(un(13)?1:0)-(un(12)?1:0)||He.axes[1];j=He;let ks=p.mode==="both"&&!gn();ks&&Se.pad===null&&(Pe(Oi)>.5||Pe(ts)>.5)&&(Se.pad=He.index),(!ks||Se.pad===null||Se.pad===He.index)&&(Pe(Oi)>Pe(ut)&&(ut=Oi),Pe(ts)>Pe(Ct)&&(Ct=ts)),yt=yt||un(0)||un(1)||un(2)||un(3),Xt=Xt||un(8)||un(9)||un(16)||un(17)||un(4)&&un(5)}}catch{j=null}if(!!j!==Se.on&&(Se.on=!!j,document.documentElement.classList.toggle("pad",Se.on),Nn()),!j){Se.wait=.5,Se.x=Se.y=0,Se.pad=null;return}Se.y=Ct;let le=Vt==="pad";(yt||Xt||Pe(ut)>.5||Pe(Ct)>.5)&&(Vt="pad"),Se.x=Pe(ut)<.15?0:(ut-.15*Math.sign(ut))/.85;let ae=Pe(Ct)>Pe(ut)&&Pe(Ct)>.6?Math.sign(Ct):0,Le=ae?0:ut>.6?1:ut<-.6?-1:0,$e=(Le||ae)&&(Le!==Se.side||ae!==Se.tilt);if($e?Se.again=.45:(Le||ae)&&gn()&&(Se.again-=T)<=0&&(Se.again=.17,$e=!0),$e&&(gn()?le&&R()&&zs(Le,ae):Le&&p.stage!=="go"&&Kt.pick(Le)),Se.side=Le,Se.tilt=ae,Ct>.7&&Pe(ut)<.5&&!gn()){let He=Se.pull;Se.pull+=T,He<.22&&Se.pull>=.22&&qe()}else Ct<.4&&(Se.pull=0);if(yt&&!Se.down)if(Do(),gn()){let He=R();He&&F&&He.click()}else Kt.press(!1)||ke("pad");Se.down=yt,Xt&&!Se.back&&(Qt.S.on?se("done").click():p.stage==="end"?an("title"):Bs(!p.paused)),Se.back=Xt,K()}addEventListener("keyup",T=>{T.key==="ArrowLeft"&&(W.l=0),T.key==="ArrowRight"&&(W.r=0)}),addEventListener("contextmenu",T=>T.preventDefault());let nt=[720,810,900,1080],Ft=[24,25,30,48,50,60,72,75,90,100,120,144,165],$t=+new URLSearchParams(location.search).get("q")||0,Dt=!1,Ut={size:nt.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,ee())},to(T){this.size=T,this.slow=this.sum=this.good=0,this.skip=1,ee()},tick(T,j=0){if(!this.t0){this.t0=this.last=T;return}this.gaps.push(T-this.last),this.last=T,this.work+=j,this.n++;let ut=T-this.t0;if(ut<1e3)return;this.fps=this.n*1e3/ut;let Ct=this.work/this.n,yt=this.gaps.sort((ae,Le)=>ae-Le),Xt=1e3/yt[fr(yt.length*.25)],le=Ft.find(ae=>Pe(ae-Xt)<ae*.03);this.hz=le||Math.round(Xt),this.n=0,this.t0=T,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!$t&&!Dt&&this.judge(this.fps)),se("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${Ct.toFixed(1)} \xB7 v${16}`},judge(T){this.hold--;let j=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let ut=this.trial;if(ut.sum+=T,++ut.n<2)return;this.trial=null,ut.sum/2>ut.before+2.5?(this.need=vn(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=vn(600,this.wait*4),this.to(ut.from))}else T<j*.9?(this.good=0,this.sum+=T,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(oi(0,this.size-(this.size===nt.length-1?2:1))))):(this.slow=this.sum=0,T>j*.95&&++this.good>=this.need&&this.size<nt.length-1&&this.to(this.size+1))}};function ee(){let T=innerWidth/innerHeight,j=Math.round(innerHeight*(devicePixelRatio||1)),ut=$t||vn(Dt?1440:nt[Ut.size],j);t.setSize(Math.round(ut*T),ut,!1),n.aspect=T,n.fov=T<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",ee),ee(),document.addEventListener("visibilitychange",()=>{Em(document.hidden),Ut.n=0,Ut.t0=0,Ut.work=0,Ut.gaps.length=0,Ut.skip=2});let Qt=n0({kit:x,near:{get:(T,j,ut)=>(M||x).get(T,j,ut)},blob:De,shadowMap:l,ute:C,paint:w,toys:H,worn:ot,onCoins:()=>O(0),onDone:()=>an(()=>{let T=Qt.S.hatWas,j=Bt.looks[0];Qt.close(),Dt=!1,kt&&(kt.dispose(),kt=null),Ut.fresh(),ee(),_t();let ut=j.hat+j.dye;((p.mode==="title"||!p.lost)&&(p.hat==="mine"||!p.hat)||ut!==T)&&(p.hat=d.mine?"mine":null,p.lost=!1,Kt.skipShop()),dt(p.count,!0),q!==p.riding&&gt(p.riding),p.paused&&(qr(1e-4),Ti()),b.seen=!1,W.l=W.r=0,Cu=performance.now()})}),kt=null,Ee=new te(new Hn(2,2),new En({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));Ee.frustumCulled=!1,Qt.paint=()=>{let T=i.width,j=i.height;kt?(kt.width!==T||kt.height!==j)&&kt.setSize(T,j):(kt=new li(T,j,{samples:4,minFilter:on,magFilter:on}),t.properties.get(kt).__useRenderToTexture=!1),t.setRenderTarget(kt),t.render(Qt.scene,Qt.camera),t.setRenderTarget(null),Ee.material.uniforms.map.value=kt.texture,t.render(Ee,Qt.camera)};let ln=Qt.open;Qt.open=T=>{Qt.S.hatWas=Bt.looks[0].hat+Bt.looks[0].dye,Ti(),h.clear(),q&&gt(!1),lt.visible=!1,ln(T),Dt=!0,Ut.fresh(),ee()};let Kt=qm({scene:e,M:m,geo:d,bigShadow:c,greenShadow:f,blob:De,G:p,ptr:b,camera:n,act:Mt}),Ke=new We,On=new wn,Zt=new wn,Wn=new Li,Ie=mi(),bs=mi(),cn=mi(),Cn=mi(),ji=mi(0,-1,0),Ai=mi(),Fe=mi(),Sn=mi(),nn=mi(),Ge=(T,j,ut,Ct,yt,Xt,le,ae,Le=0,$e=0,He=0)=>{T.setMatrixAt(j,Ke.compose(Ie.set(ut,Ct,yt),On.setFromEuler(Wn.set(Le,$e,He)),bs.set(Xt,le,ae)))},sn=T=>(T=je(T,0,1),T*T*(3-2*T)),Ri=T=>{let j=je((T-.6)/.2,0,1),ut=fe(j*Fn);return{along:sn(T/.46),y:T<.3?5.7*fe(T/.3*Fn/2):T<.6?xn(5.7,2.3,((T-.3)/.3)**2):T<.8?2.3+.1*fe(j*38)*ut:xn(2.3,-5.2,((T-.8)/.2)**2),pitch:T<.14?.5*sn(T/.14):xn(.5,-Fn/2,sn((T-.14)/.38)),roll:.13*fe(j*32)*ut}},ko=.5;function qr(T){p.time+=T,be.uTime.value=p.time,J(T);let j=p.mode!=="title",ut=p.mode==="drive"||p.mode==="both",Ct=Kt.leap(),yt=p.mode==="drive"?13:p.mode==="both"?10:p.mode==="collect"?8.5:8;p.slowT=oi(0,p.slowT-T),p.shock=oi(0,p.shock-T),p.wet&&(yt=vn(yt,8.5)),p.slowT>0&&(yt=vn(yt,p.slowV));let Xt=yt;j&&(yt=Kt.speed(yt));let le=p.turn>0;le&&(yt=vn(yt,4.2)),p.speed+=(yt-p.speed)*Ei(p.slowT>0||yt<Xt?7:1.7,T),yt===0&&p.speed<.05&&(p.speed=0),Ct>=0&&(p.speed=0);let ae=Ct>=0?Ri(Ct):null;ae?p.from||(p.from={o:p.o,run:p.run}):p.from=null,ae&&(p.vo=0,p.o=xn(p.from.o,0,ae.along));let Le=1.2*fe(p.time*.5),$e=null;ut&&(p.mode==="drive"&&(W.l||W.r)&&p.stage==="go"&&(b.x=je(b.x+(W.r-W.l)*T*1.4,-.75,.75),b.seen=b.steer=!0),Se.x?($e=p.f*Math.sign(Se.x)*Math.pow(Pe(Se.x),1.4),Le=p.o+$e*3,b.steer=!1):p.mode==="drive"&&b.seen&&b.steer!==!1?Le=p.f*b.x*n.aspect*.4245*10.5/(1-ko):(Le=Se.on?p.o:0,Se.on&&($e=0)),Le=je(Le,-Kt.edge(-1),Kt.edge(1)));let He=Le;j&&(Le=Kt.drift(Le));let un=ut&&p.stage==="go"&&Le===He,Oi=Math.sign(p.vo),ts=j&&un?h.wet:0,ks=Oi&&p.o*Oi>Kt.edge(Oi)-.6?1:1-.62*ts,Hs;if(un&&$e!==null){let X=je($e*6.5,(-Kt.edge(-1)-p.o)*3,(Kt.edge(1)-p.o)*3);Hs=(X-p.vo)*(Pe(X)<Pe(p.vo)?8:5)*ks,p.skid=X-p.vo}else{let X=un?4.4:ut&&p.stage==="go"?6.5:2.4,ge=(Le-p.o)*X/2;Hs=((un?je(ge,-7.5,7.5):ge)-p.vo)*2*X*ks,p.skid=je(ge,-7.5,7.5)-p.vo}let Ho=p.f;le&&(p.turn=oi(0,p.turn-T),p.spin=p.from0+p.swing*Fn*sn(1-p.turn/Rn),Ho=pi(p.spin),p.f=Ho<0?-1:1,Hs=0,p.skid=0,p.vo=-fe(p.spin)*p.speed,Le=p.o,!p.turn&&Pe(p.spin)>4&&(p.look-=p.spin,p.spin=0)),p.look+=(p.spin-p.look)*Ei(le?3.2:4.5,T),p.back=j&&pi(p.look)<0,p.f<0&&!le&&(p.run<14||!ve.some(X=>!X.gone&&wt(X)>-3&&wt(X)<170))?(p.done1=(p.done1||0)+T)>.35&&(p.done1=0,qe()):p.done1=0,p.drift+=(je(p.skid*p.f*.055,-.26,.26)*ts-p.drift)*Ei(6,T),p.vo=je(p.vo+Hs*T,-11,11),p.stage==="go"||Ct>=0?p.o+=p.vo*T:p.vo=0,p.s+=p.speed*Ho*T,p.run+=p.speed*Ho*T;let Qd=p.s>Ve?1:p.s<0?-1:0;if(Qd){let X=Qd*Ve;p.s-=X,j||(p.run-=X);for(let ge of ve)ge.from&&(ge.from.z+=X),ge.to&&(ge.to.z+=X);for(let ge of[Ht,Jt,I])for(let Qe of ge)Qe.z+=X;Kt.shift(X)}(p.y>0||p.vy>0)&&(p.vy-=17*T,p.y+=p.vy*T,p.y<=0&&(p.y=0,p.vy<-2.4?(p.vy*=-.38,p.y=.01,Ki(),Pe(p.o)<Je&&!p.wet&&Mt.puffs(nn.set(Ue(p.s)+p.o,0,-p.s+1),5)):p.vy=0));let jd=Zi(p.s),Vo=Ue(p.s)+p.o,pr=-p.s,l0=Za(jd*oi(p.speed,1)+(le?0:p.f*p.vo),oi(p.speed,1));p.yaw+=(l0-p.yaw)*Ei(16,T),p.steer+=((le?-.55*p.swing:je(p.f*(Le-p.o)*.16+(Zi(p.s+6*p.f)-jd)*1.2,-.55,.55))-p.steer)*Ei(18,T),p.lean+=((le?.08*p.swing*fe(Fn*p.turn/Rn):je(-Hs*p.f*.0016,-.09,.09))-p.lean)*Ei(9,T);let tf=Pe(p.o)<Je-.6,Pu=tf?.012:.03,rn=p.time,Ka=ae?ae.y:p.y,Iu=ae?pr-ae.along*(Gn-1.5-p.from.run):pr,Lu=ae?xn(Vo,Ue(p.s+Gn-p.run),ae.along):Vo;C.visible=Ct<1;let Go=(p.spin-p.yaw-p.drift)*(ae?1-ae.along:1);C.position.set(Lu,Ka,Iu),ae?C.rotation.set(ae.pitch,Go,ae.roll,"YXZ"):(p.tilt+=((p.y>.02?p.nose:0)-p.tilt)*Ei(11,T),C.rotation.set(je(p.vy*.02,-.12,.12)+p.tilt,Go,0,"YXZ")),xt.position.set(Lu-Tn[0]*Ka*.6,.055,Iu-Tn[2]*Ka*.6),xt.rotation.y=lt.rotation.y=Go-(pi(p.spin)<0?Fn:0),lt.position.copy(xt.position),xt.visible=Ct<.36&&!q,lt.visible=Ct<.36&&q;let Nu=vn(1,p.speed/6),c0=Pu*(fe(rn*21)+fe(rn*33.7))*Nu+.006*fe(rn*40)+.012;for(let X of y)X.shell.rotation.set(Pu*.35*fe(rn*17)*Nu,0,-p.lean+Pu*.4*fe(rn*13.3)*Nu),X.shell.position.y=c0+.9*Pe(X.shell.rotation.z)+1.7*Pe(X.shell.rotation.x);if(y[0].g.position.z=-p.gap,y[1].g.position.z=p.gap*.85,y[0].g.rotation.x=je(p.gap,-.2,1.3)*.14,y[1].g.rotation.x=-je(p.gap,-.2,1.3)*.12,C.scale.z=p.gap<0?1+p.gap:1,p.wheel-=p.speed*T/.52,A.forEach((X,ge)=>{X.w.rotation.x=p.wheel,X.hub.rotation.y=ge<2?-p.steer:0}),q){let X=Kt.friend,ge=null;if(X){let Qe=Za(-(X.x-Lu),-(X.z-Iu));ge=je(Za(fe(Qe-Go),pi(Qe-Go)),-1.25,1.25)}et.root.rotation.z=-p.lean*1.2,et.root.position.y=ae?-.9*ae.along:0,et.step(T,rn,{speed:p.speed,steer:p.steer,up:Ka,shock:p.shock>0,party:p.party>0,look:ge,dive:ae?ae.along:0,low:!j})&&j&&Pm(p.foot=!p.foot),!p.rode&&p.run>240&&j&&(p.rode=!0,Bt.ride=Cd(),sr())}else H.step(T,rn,p.speed,p.steer,je(-p.face,-1.2,1.2));mt(T,rn),p.tip>0&&(p.tip-=T)<=0&&(se("tip").className="");let Yr=p.grab>0&&p.target?p.target:null,ef=1e9;if(!Yr&&j)for(let X of ve){let ge=wt(X);!X.gone&&X.fly<0&&X.pay<0&&X.drop>=1&&ge>-2&&ge<26&&ge<ef&&(ef=ge,Yr=X)}p.grab=oi(0,p.grab-T),p.party=oi(0,p.party-T),C.updateMatrixWorld();let $r=.35*fe(rn*.6),Qa=0,Wo=0,u0=0;if(Yr){let X=at(Yr);Cn.set(Ue(X)+Yr.o,Yr.y,-X),N.worldToLocal(Cn),$r=je(Za(Cn.x,-Cn.z+1.5)*1.15,-1.7,1.7),Wo=je(1-(Ru(Cn.x,Cn.z)-3)/14,.25,1),Qa=je((Cn.y-1)*.12,0,.5)}p.mode==="title"&&($r=fe(rn*.7)*.5),Kt.lookAtStall?($r=1.25,Qa=.15,Wo=0):(p.stage==="chest"||p.stage==="open"||p.stage==="end")&&($r=0,Wo=0),p.party>0&&($r=p.party>.5?Fn-.35:0),St(p.stage==="shop"),p.hat!==ht&&(ht=p.hat,D.setHat(p.hat?d[p.hat]:null,p.hat==="mine"?(Di[Bt.looks[0].hat]||{}).over:"top",p.hat==="mine"?(Di[Bt.looks[0].hat]||{}).m:p.hat)),D.sway(rn,p.speed*.5),G.head.rotation.y=je(-p.steer*.7,-.4,.4),p.face+=($r-p.face)*Ei(p.party?7:8,T),U.rotation.y=-p.face,V.rotation.set(-Qa*.6,0,.05*fe(rn*3)),D.legs.rotation.y=-p.face*.75;let nf=0,Vs=0;Wt.t>=0&&(Wt.t+=T,Vs=vn(1,Wt.t/ne),nf=yn*4*Vs*(1-Vs),Vs>=1&&(Wt.t=-1,Wt.land=0,Ki())),Wt.land+=T,(p.party>0||p.stage!=="go")&&(Wt.land=9);let Du=Wt.t>=0&&Wt.kind===1?-2*Fn*sn((Vs-.12)/.72):0,h0=Wt.t>=0&&Wt.kind===2?2*Fn*sn((Vs-.08)/.8):0,sf=Wt.t>=0&&Wt.kind===3?fe(Vs*Fn):0,Uu=Wt.t>=0?-.1*fe(vn(1,Vs*3)*Fn)-.2*sf:Wt.land<.6?.2*Ja(-Wt.land*7)*pi(Wt.land*22):0;N.rotation.set(Du,h0,.35*sf*fe(rn*20)),N.scale.set(1+Uu*.5,1-Uu,1+Uu*.5),N.position.z=Et[2]-1*fe(Du),N.position.y=Et[1]+nf+1*(1-pi(Du))+(p.party>0&&Wt.t<0?Pe(fe(rn*9))*.28:0)+(q?0:oi(0,g.position.y));let ja=p.grab>0;tt.forEach((X,ge)=>{let Qe=ge?1:-1,Pn=ge===1;u0=Pn,p.shock>0?Cn.set(Qe*(.35+.1*fe(rn*30)),1,-.1):Wt.t>=0?Cn.set(Qe*(Wt.kind===0?1.1:Wt.kind===3?.25:.45),Wt.kind===3?.2:1,Wt.kind===3?-.9:-.1):p.hold&&Pn?Cn.set(.42+.22*fe(rn*9),1,-.25):p.party>0?Cn.set(Qe*(.55+.25*fe(rn*16)),1,.1):p.mode==="title"&&Pn?Cn.set(.75+.35*fe(rn*7),1,-.2):Pn&&(Wo>0||ja)?Cn.set(.25,xn(-.1,.75,ja?1:Wo)+Qa,ja?-1.1:-.75):Cn.set(Qe*.85,-.75+.08*fe(rn*5),.15),Zt.setFromUnitVectors(ji,Cn.normalize()),X.quaternion.slerp(Zt,Ei(ja?26:9,T))}),tt[1].updateWorldMatrix(!0,!1),cn.set(0,-.55,0).applyMatrix4(tt[1].matrixWorld),bt=p.mode==="collect"&&b.seen&&p.stage==="go"?At():null;let Fu=p.camYaw-p.look,d0=le||Pe(p.spin-p.look)>.3,Ou=[0,0,0],Ci=0,rf=0,of=0;if(ve.forEach(X=>{if(X.gone)return;let ge=wt(X);if(X.fly<0&&X.pay<0&&X.drop>=1&&(ge>95||ge<(d0?-95:-12)))return;let Qe=at(X),Pn=Ue(Qe)+X.o,es=X.y+.12*fe(rn*2.6+X.i),Bi=-Qe,Bn=1,Jr=.55*fe(rn*2.1+X.i*.8);if(X.pay>=0){X.wait-=T,X.wait<0&&(X.pay+=T/.55);let Xn=vn(1,X.pay);Pn=xn(X.from.x,X.to.x,Xn),es=xn(X.from.y,X.to.y,Xn)+fe(Xn*Fn)*1.6,Bi=xn(X.from.z,X.to.z,Xn),Bn=X.pay>0?.75:0,Jr=Xn*10,X.pay>=1&&(X.pay=-1,X.gone=!0,Bn=0)}else if(X.drop<1){X.wait-=T,X.wait<0&&(X.drop=vn(1,X.drop+T/.75));let Xn=X.drop;Pn=xn(X.from.x,Pn,Xn),Bi=xn(X.from.z,Bi,Xn),es=xn(X.from.y,X.y,Xn)+fe(Xn*Fn)*3,Bn=X.wait<0?vn(1,Xn*8):0,Jr=Xn*12}else if(X.fly<0){let Xn=Wt.t>=0&&p.stage==="go";(vt(X)?Xn&&Pe(ge)<3.2&&Pe(X.o-p.o)<4.2:ut&&p.stage==="go"&&Pe(ge-.6)<2.3&&Pe(X.o-p.o)<2.7)?B(X,!0):Xn&&p.mode==="collect"&&!vt(X)&&!Wt.got&&ge>-3&&ge<10&&(Wt.got=!0,B(X)),X.big+=((X===bt?1.4:p.mode==="collect"?1.12:1)-X.big)*Ei(14,T),Bn=p.mode==="title"?0:X.big*je((95-Pe(ge))/15,0,1)}if(X.fly>=0){let Xn=X.from.distanceTo(cn);X.dur=X.dur&&X.fly>0?X.dur:je(Xn*.018,.2,.5),X.fly+=T/X.dur;let Xo=vn(1,X.fly),sl=Xo*Xo*(3-2*Xo);Pn=xn(X.from.x,cn.x,sl),es=xn(X.from.y,cn.y+.35,sl)+fe(Xo*Fn)*.8,Bi=xn(X.from.z,cn.z,sl),Bn=xn(X.big,.55,sl),Jr=Xo*9,p.grab=oi(p.grab,.1),p.target=X,X.fly>=1&&(X.fly=-1,X.dur=0,$(X,cn),Bn=0)}let hf=.22*fe(X.i*2.3),df=1+.045*fe(X.i*3.7);if(Bn<.01||X.gone||Ci>=Gt)return;let _0=Ci++,Vu=X.i%3;X.kind==="loon"?Ou[Vu]<6&&Ge(Ae[Vu],Ou[Vu]++,Pn,es,Bi,Bn,Bn,Bn,.05*fe(rn*1.7+X.i),Jr*.6-Fu,.1*fe(rn*1.3+X.i*2)):X.fly<0&&Pe(ge)>24?Ge(qt,of++,Pn,es,Bi,Bn,Bn*df,Bn,0,-Fu+Jr,hf):Ge(Lt,rf++,Pn,es,Bi,Bn,Bn*df,Bn,0,-Fu+Jr,hf);let ff=es/Tn[1];Ge(ue,_0,Pn-Tn[0]*ff,0,Bi-Tn[2]*ff,1.5*Bn,1,1.15*Bn)}),Ae.forEach((X,ge)=>{X.count=Ou[ge],X.instanceMatrix.needsUpdate=!0}),ue.count=Ci,Lt.count=rf,qt.count=of,qt.instanceMatrix.needsUpdate=Lt.instanceMatrix.needsUpdate=ue.instanceMatrix.needsUpdate=!0,p.puffT-=T,p.puffT<=0&&h.wet>.35&&!p.wet&&p.speed>3&&p.y<.1&&Ct<0){p.puffT=.11-.07*vn(1,Pe(p.drift)*4),p.side=!p.side;let X=p.side?1:-1;Mt.drops(nn.set(Vo+X*1,.12,pr+1.7*p.f),1,.9,!0)}if(p.puffT<=0&&tf&&!p.wet&&p.speed>1&&p.y<.1&&Ct<0){p.puffT=(le?.14:.34)/p.speed,p.side=!p.side;let X=Ht.find(ge=>ge.t>=ge.life);if(X){let ge=p.side?1:-1,Qe=pi(p.yaw-p.spin),Pn=fe(p.yaw-p.spin),es=ge*.98,Bi=1.75+tn()*.3;Object.assign(X,{t:0,life:.75+tn()*.5,x:Vo+es*Qe-Bi*Pn,y:.16,z:pr+Bi*Qe+es*Pn,vx:ge*(.9+tn()*1.9)+p.vo*.4,vy:.5+tn()*1,vz:-p.speed*Ho*.8,size:.3+tn()*.32,r:tn()*6})}}Ci=0,Ht.forEach(X=>{if(X.t+=T,X.t>=X.life)return;let ge=Ci++,Qe=X.t/X.life,Pn=X.size*vn(1,Qe*5)*(.45+Qe*1.5)*vn(1,(1-Qe)*2.2);X.vz*=Ja(-1.5*T),X.vx*=Ja(-1.2*T),X.x+=X.vx*T,X.y+=X.vy*T,X.z+=X.vz*T,Ge(re,ge,X.x,X.y,X.z,Pn,Pn*.86,Pn,X.r+Qe*1.5,X.r,Qe)}),re.count=Ci,re.instanceMatrix.needsUpdate=!0,Ci=0,Jt.forEach(X=>{if(X.t+=T,X.t>=X.life)return;let ge=Ci++;X.vy-=9*T,X.x+=X.vx*T,X.y+=X.vy*T,X.z+=X.vz*T;let Qe=X.size*vn(1,(1-X.t/X.life)*3);Ge(k,ge,X.x,X.y,X.z,Qe*1.25,Qe*(.75+ge%3*.15),Qe,X.t*7,X.t*5,ge)}),k.count=Ci,k.instanceMatrix.needsUpdate=!0,Ci=0,I.forEach(X=>{if(X.t+=T,X.t>=X.life||X.y<0){X.t=9;return}let ge=Ci++;X.vy-=12*T,X.x+=X.vx*T,X.y+=X.vy*T,X.z+=X.vz*T;let Qe=X.size*vn(1,(1-X.t/X.life)*3);Ge(pt,ge,X.x,X.y,X.z,Qe,Qe*1.25,Qe,X.t*4,0,0)}),pt.count=Ci,pt.instanceMatrix.needsUpdate=!0;let Bu=Kt.step(T,rn);if(Bu&&!p.wet&&j&&xu(),p.wet=Bu,Bu&&p.speed>1&&(p.sprayT=(p.sprayT||0)-T)<0){p.sprayT=.045,p.side=!p.side;let X=p.side?1:-1;Mt.drops(nn.set(Vo+X*1.05,.15,pr+(tn()-.4)*3),1,1.8)}let f0=Za(p.f*(Ue(p.s+16*p.f)-Ue(p.s)),16);p.camYaw+=(f0-p.camYaw)*Ei(3,T),p.view+=((j?1:0)-p.view)*Ei(2.6,T),Pe(p.view-(j?1:0))<.002&&(p.view=j?1:0);let mr=p.view,Zr=q?1:0,p0=xn(Fn+.86+.1*fe(rn*.25),0,mr),af=xn(10.4+2.6*Zr,9.3+2.4*Zr,mr)+fe(mr*Fn)*2.5,m0=xn(2.3+.5*Zr,4.7+2.1*Zr,mr),g0=xn(1,ko,mr),lf=Ue(p.s)+g0*p.o,zu=p.camYaw-p.look,cf=zu+p0;n.position.set(lf-fe(cf)*af,m0+.8*fe(p.look)**2,pr+pi(cf)*af);let uf=xn(0,7,mr);Ai.set(lf+fe(zu)*uf,xn(.1+1.1*Zr,1.15+.3*Zr,mr),pr-pi(zu)*uf),n.lookAt(Ai);let ku=j&&Kt.camera(Fe,Sn);if(p.peek+=((ku?1:0)-p.peek)*Ei(Kt.cutting?6:ku?2.6:3.2,T),!ku&&p.peek<.003&&(p.peek=0),p.peek>0){let X=p.peek*p.peek*(3-2*p.peek);n.position.lerp(Fe,X),Ai.lerp(Sn,X)}n.lookAt(Ai),n.updateMatrixWorld();let tl=se("hint"),el=j&&Kt.hint(nn);el&&(nn.project(n),tl.style.transform=`translate(${((nn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-nn.y)/2*innerHeight).toFixed(1)}px)`),el!==tl.on&&(tl.on=el,tl.style.display=el?"block":"none");let x0=p.mode==="collect"||p.mode==="both",nl=j&&x0&&p.stage==="go"&&p.f>0&&!le&&Wt.t<0&&(Kt.hungry||(p.tally.high||0)<5&&ve.some(X=>!X.gone&&vt(X)&&X.fly<0&&wt(X)>-1&&wt(X)<9&&Pe(X.o-p.o)<4.2)),il=se("tap");nl&&(Mt.mateHead(nn),nn.project(n),il.style.transform=`translate(${((nn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-nn.y)/2*innerHeight).toFixed(1)}px)`),nl!==il.on&&(il.on=nl,il.className=nl?"on":"");let Hu=j&&p.stage==="go"&&p.run<Gn-58&&!Kt.cutting&&(p.f<0||le||p.run>14&&fn());Hu!==p.able&&(p.able=Hu,document.body.classList.toggle("turnable",Hu)),v.update(p.s,n.position,rn,!j,p.back),h.step(T),Pd(j&&Ct<0&&!q,je(Pe(p.vo)/8,0,1))}for(let T of _)T.showAll(!0);gt(!0),et.colour([24,154,148]),st.visible=!0,H.show(di.map(T=>T.id)),qr(.016),y.forEach(T=>{T.g.visible=!0}),lt.visible=st.visible=!0,Kt.showAll(!0),h.showAll(!0);for(let T of[Lt,qt,ue,...Ae,re,k,pt])T.count=1;t.compile(e,n),t.render(e,n),ln(0),Qt.step(.016),C.visible=!0,t.compile(Qt.scene,Qt.camera),Qt.paint(),Qt.close(),kt.dispose(),kt=null,h.showAll(!1),p.riding=Bt.ride===0,gt(p.riding),st.visible=!1,_t(),O(0),dt(0,!0),qr(.016);for(let T of _)T.showAll(!1);Kt.showAll(!1),ct(Bt.place),p.camYaw=Zi(p.s),Kt.fresh(),h.force("sun"),qr(.016),document.body.className="title",se("loading").remove();let Cu=performance.now(),Yd=0;window.ASSETS||fetch(qd("people.bin")).then(T=>T.ok?T.arrayBuffer():Promise.reject(T.status)).then(T=>{M=Ad(uu(T)),Qt.redress()}).catch(()=>{});function $d(T){requestAnimationFrame($d);let j=je((T-Cu)/1e3,.001,.05);Cu=T;let ut=performance.now();Ut.tick(T,Yd),Qt.S.on?(J(j),Qt.step(j),Qt.paint()):p.paused?(J(j),t.render(e,n)):(qr(j),t.render(e,n)),Yd=performance.now()-ut}requestAnimationFrame($d);let Zd=t.getContext(),Jd=Zd.getExtension("WEBGL_debug_renderer_info"),Kd=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);mn=`${Kd?"Chromium "+Kd[1]:"browser ?"} \xB7 ${Jd?Zd.getParameter(Jd.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,en(),window.__game={settle:ct,lands:_,mount:gt,ride:et,toys:H,spring:Wt,tap:ke,turnRound:qe,layCoins:ft,grabCoin:B,coinS:at,ahead:wt,full:Z,gift:st,about:en,get riding(){return q},G:p,coins:ve,renderer:t,stats:Ut,ptr:b,camera:n,step:qr,scene:e,level:Kt,go:Rt,act:Mt,choose:an,stick:Se,builder:Qt,saved:Bt,dress:_t,buddy:D,driver:G,weather:h},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(T=>T.json()).then(({version:T})=>{T!==16&&new URLSearchParams(location.search).get("v")!==String(T)&&location.replace(`?v=${T}`)}).catch(()=>{})}z1();})();
